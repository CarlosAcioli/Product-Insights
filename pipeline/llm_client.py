"""Acesso ao Gemini. Todo detalhe específico do provedor fica NESTE arquivo.

Se a API mudar, só aqui precisamos mexer. Os imports do SDK são preguiçosos
para que o restante do projeto (e os testes) funcione sem o SDK instalado.
"""
import time

from pipeline import config

CODIGOS_TRANSITORIOS = {408, 429, 500, 502, 503, 504}


class ErroConfiguracao(Exception):
    """Falta chave, modelo ou pacote."""


class ErroLLM(Exception):
    """Falha ao obter resposta do modelo (após tentativas)."""


def com_retry(funcao, max_tentativas=None, espera_base=None, dormir=time.sleep):
    """Executa `funcao`; repete com espera exponencial só em erros transitórios."""
    max_tentativas = max_tentativas or config.MAX_TENTATIVAS_API
    espera_base = config.ESPERA_BASE_API_S if espera_base is None else espera_base
    for tentativa in range(1, max_tentativas + 1):
        try:
            return funcao()
        except Exception as e:  # noqa: BLE001 - classificamos abaixo
            codigo = getattr(e, "code", None) or getattr(e, "status_code", None)
            transitorio = codigo in CODIGOS_TRANSITORIOS or isinstance(
                e, (TimeoutError, ConnectionError))
            if not transitorio:
                raise ErroLLM(_mensagem_erro(e, codigo)) from e
            if tentativa == max_tentativas:
                raise ErroLLM(
                    f"Falha após {max_tentativas} tentativas "
                    f"(código {codigo}): {e}") from e
            dormir(espera_base * (2 ** (tentativa - 1)))


def _mensagem_erro(e: Exception, codigo) -> str:
    if codigo in (400, 401, 403):
        return (f"Erro {codigo}: confira a GEMINI_API_KEY no .env e se a chave "
                f"tem acesso ao modelo escolhido. Detalhe: {e}")
    if codigo == 404:
        return (f"Erro 404: o modelo informado não existe ou não está disponível "
                f"para a sua chave. Rode 'python -m pipeline.listar_modelos'. Detalhe: {e}")
    return f"Erro ao chamar o modelo (código {codigo}): {e}"


class GeminiClient:
    def __init__(self, api_key: str, modelo: str):
        try:
            from google import genai
        except ImportError as e:
            raise ErroConfiguracao(
                "Pacote 'google-genai' não instalado. Rode: pip install -r requirements.txt"
            ) from e
        self.modelo = modelo
        self._client = genai.Client(api_key=api_key)

    def gerar_json(self, sistema: str, prompt: str, schema_model) -> str:
        """Pede resposta JSON aderente ao schema Pydantic. Devolve o texto bruto."""
        from google.genai import types

        def chamada():
            resposta = self._client.models.generate_content(
                model=self.modelo,
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=sistema,
                    response_mime_type="application/json",
                    response_schema=schema_model,
                    temperature=0.0,
                ),
            )
            texto = getattr(resposta, "text", None)
            if not texto:
                raise ValueError("Resposta vazia do modelo (possível bloqueio de segurança).")
            return texto

        return com_retry(chamada)


def criar_cliente() -> GeminiClient:
    config.carregar_env()
    chave = config.env("GEMINI_API_KEY")
    modelo = config.env("GEMINI_LLM_MODEL")
    if not chave:
        raise ErroConfiguracao(
            "GEMINI_API_KEY não encontrada. Copie .env.example para .env e preencha a chave.")
    if not modelo:
        raise ErroConfiguracao(
            "GEMINI_LLM_MODEL não definido no .env. Rode "
            "'python -m pipeline.listar_modelos' e escolha um modelo de texto.")
    return GeminiClient(chave, modelo)


class GeminiEmbedder:
    """Gera embeddings (vetores) de textos com o Gemini."""

    def __init__(self, api_key: str, modelo: str, dimensao: int | None = None,
                 task_type: str | None = "CLUSTERING"):
        try:
            from google import genai
        except ImportError as e:
            raise ErroConfiguracao(
                "Pacote 'google-genai' não instalado. Rode: pip install -r requirements.txt"
            ) from e
        self.modelo = modelo
        self.dimensao = dimensao
        self.task_type = task_type
        self._client = genai.Client(api_key=api_key)

    def embutir(self, textos: list[str]) -> list[list[float]]:
        from google.genai import types

        argumentos = {}
        if self.task_type:
            argumentos["task_type"] = self.task_type
        if self.dimensao:
            argumentos["output_dimensionality"] = self.dimensao

        def chamada():
            r = self._client.models.embed_content(
                model=self.modelo, contents=textos,
                config=types.EmbedContentConfig(**argumentos))
            return [list(e.values) for e in r.embeddings]

        vetores = com_retry(chamada)
        if len(vetores) != len(textos):
            raise ErroLLM(f"O modelo devolveu {len(vetores)} vetores para {len(textos)} textos.")
        return vetores


def criar_embedder() -> GeminiEmbedder:
    config.carregar_env()
    chave = config.env("GEMINI_API_KEY")
    modelo = config.env("GEMINI_EMBED_MODEL")
    if not chave:
        raise ErroConfiguracao(
            "GEMINI_API_KEY não encontrada. Copie .env.example para .env e preencha a chave.")
    if not modelo:
        raise ErroConfiguracao(
            "GEMINI_EMBED_MODEL não definido no .env. Rode "
            "'python -m pipeline.listar_modelos' e escolha um modelo de embedding.")
    dim = config.env("EMBED_DIM")
    task = config.env("EMBED_TASK_TYPE", "CLUSTERING")
    if task and task.upper() == "NENHUM":
        task = None
    return GeminiEmbedder(chave, modelo, int(dim) if dim else None, task)

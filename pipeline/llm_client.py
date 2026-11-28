"""Acesso ao Gemini. Todo detalhe específico do provedor fica NESTE arquivo.

Se a API mudar, só aqui precisamos mexer. Os imports do SDK são preguiçosos
para que o restante do projeto (e os testes) funcione sem o SDK instalado.
"""
import re
import time

from pipeline import config

CODIGOS_TRANSITORIOS = {408, 429, 500, 502, 503, 504}


class ErroConfiguracao(Exception):
    """Falta chave, modelo ou pacote."""


class ErroLLM(Exception):
    """Falha ao obter resposta do modelo (após tentativas)."""


class ErroCota(ErroLLM):
    """Cota diária do plano gratuito esgotada: esperar alguns segundos não resolve."""


def _espera_sugerida_s(e: Exception) -> float | None:
    m = re.search(r"retryDelay'?\"?\s*:\s*'?\"?(\d+(?:\.\d+)?)s", str(e))
    return float(m.group(1)) if m else None


def _cota_diaria_esgotada(e: Exception) -> bool:
    msg = str(e)
    if "PerDay" in msg or "per day" in msg.lower():
        return True
    espera = _espera_sugerida_s(e)
    return espera is not None and espera > 300


def com_retry(funcao, max_tentativas=None, espera_base=None, dormir=time.sleep):
    """Executa `funcao`; repete com espera exponencial só em erros transitórios."""
    max_tentativas = max_tentativas or config.MAX_TENTATIVAS_API
    espera_base = config.ESPERA_BASE_API_S if espera_base is None else espera_base
    for tentativa in range(1, max_tentativas + 1):
        try:
            return funcao()
        except Exception as e:  # noqa: BLE001 - classificamos abaixo
            codigo = getattr(e, "code", None) or getattr(e, "status_code", None)
            if codigo == 429 and _cota_diaria_esgotada(e):
                espera = _espera_sugerida_s(e)
                quando = f"daqui a cerca de {espera / 3600:.0f} h" if espera else "mais tarde"
                raise ErroCota(
                    "Cota diária do plano gratuito esgotada para este modelo (erro 429). Esperar "
                    f"alguns segundos não resolve: tente de novo {quando}, use outro modelo no .env "
                    "ou ative o faturamento. O que já foi gerado está salvo em cache.") from e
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


def criar_cliente(variavel_modelo: str = "GEMINI_LLM_MODEL") -> GeminiClient:
    """Usa o modelo da variável pedida; se estiver vazia, cai para GEMINI_LLM_MODEL."""
    config.carregar_env()
    chave = config.env("GEMINI_API_KEY")
    modelo = config.env(variavel_modelo) or config.env("GEMINI_LLM_MODEL")
    if not chave:
        raise ErroConfiguracao(
            "GEMINI_API_KEY não encontrada. Copie .env.example para .env e preencha a chave.")
    if not modelo:
        raise ErroConfiguracao(
            "GEMINI_LLM_MODEL não definido no .env. Rode "
            "'python -m pipeline.listar_modelos' e escolha um modelo de texto.")
    return GeminiClient(chave, modelo)


class GeminiEmbedder:
    """Gera embeddings (vetores) de textos com o Gemini.

    Observação: os modelos 'gemini-embedding-2*' tratam uma lista de textos como
    PARTES DE UM ÚNICO documento e devolvem UM vetor agregado. Para ter um vetor por
    relato, este cliente detecta isso e passa a enviar um texto por requisição.
    """

    def __init__(self, api_key: str, modelo: str, dimensao: int | None = None,
                 task_type: str | None = "CLUSTERING", prefixo: str = "",
                 dormir=time.sleep):
        try:
            from google import genai
        except ImportError as e:
            raise ErroConfiguracao(
                "Pacote 'google-genai' não instalado. Rode: pip install -r requirements.txt"
            ) from e
        self.modelo = modelo
        self.dimensao = dimensao
        self.task_type = task_type
        self.prefixo = prefixo
        self._um_a_um = False
        self._dormir = dormir
        self._client = genai.Client(api_key=api_key)

    def _embutir_lista(self, textos: list[str]) -> list[list[float]]:
        """Uma chamada à API. Cada texto vai embrulhado em seu próprio 'Content'."""
        from google.genai import types

        argumentos = {}
        if self.task_type:
            argumentos["task_type"] = self.task_type
        if self.dimensao:
            argumentos["output_dimensionality"] = self.dimensao
        contents = [types.Content(parts=[types.Part(text=t)]) for t in textos]

        def chamada():
            r = self._client.models.embed_content(
                model=self.modelo, contents=contents,
                config=types.EmbedContentConfig(**argumentos))
            return [list(e.values) for e in r.embeddings]

        return com_retry(chamada)

    def embutir(self, textos: list[str]) -> list[list[float]]:
        textos = [self.prefixo + t for t in textos]
        if not self._um_a_um:
            vetores = self._embutir_lista(textos)
            if len(vetores) == len(textos):
                return vetores
            self._um_a_um = True  # o modelo agregou os textos: pede um por vez daqui em diante
        vetores = []
        for t in textos:
            v = self._embutir_lista([t])
            if len(v) != 1:
                raise ErroLLM(f"O modelo devolveu {len(v)} vetores para 1 texto.")
            vetores.append(v[0])
            self._dormir(config.PAUSA_ENTRE_TEXTOS_S)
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
    versao2 = "embedding-2" in modelo.lower()

    # gemini-embedding-2 NÃO aceita task_type; a tarefa vai como prefixo no texto.
    task = None if versao2 else config.env("EMBED_TASK_TYPE", "CLUSTERING")
    if task and task.upper() == "NENHUM":
        task = None

    prefixo = config.env("EMBED_PREFIXO", "task: clustering | query: " if versao2 else "")
    if prefixo and prefixo.upper() == "NENHUM":
        prefixo = ""
    return GeminiEmbedder(chave, modelo, int(dim) if dim else None, task, prefixo)

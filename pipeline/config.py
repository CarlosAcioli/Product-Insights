"""Configurações centrais do pipeline (caminhos, versões de prompt, parâmetros)."""
import os
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DADOS = RAIZ / "data"
CSV_FEEDBACKS = DADOS / "feedbacks_ficticios.csv"
CACHE_DIR = DADOS / "cache"
CACHE_EXTRACAO_DIR = CACHE_DIR / "extracao"
PROCESSADO_DIR = DADOS / "processed"
EXTRACOES_JSON = PROCESSADO_DIR / "extracoes.json"

# Mudar esta versão invalida o cache (as respostas são refeitas).
VERSAO_PROMPT_EXTRACAO = "extracao-v1"

PAUSA_ENTRE_CHAMADAS_S = 1.5    # respeita limites da camada gratuita
MAX_TENTATIVAS_API = 4          # tentativas para erros transitórios (429, 5xx)
ESPERA_BASE_API_S = 5.0         # espera exponencial: 5s, 10s, 20s...
MAX_TENTATIVAS_VALIDACAO = 2    # chamadas por relato se a resposta for inválida


def carregar_env() -> None:
    """Lê o arquivo .env (se existir e se python-dotenv estiver instalado)."""
    try:
        from dotenv import load_dotenv
    except ImportError:
        return
    load_dotenv(RAIZ / ".env")


def env(nome: str, padrao: str | None = None) -> str | None:
    valor = os.getenv(nome, padrao)
    return valor.strip() if isinstance(valor, str) and valor.strip() else padrao


# ---------------- Etapa 3: embeddings e agrupamento ----------------
EMBEDDINGS_CACHE = CACHE_DIR / "embeddings.json"
AGRUPAMENTO_JSON = PROCESSADO_DIR / "agrupamento.json"

LOTE_EMBEDDINGS = 20            # textos por requisição de embedding
PAUSA_EMBEDDINGS_S = 2.0
PAUSA_ENTRE_TEXTOS_S = 0.7      # usada quando o modelo exige 1 texto por requisição
PAUSA_EMBEDDING_INDIVIDUAL_S = 0.6  # entre textos, se o modelo exigir um por vez

# PRELIMINARES: ajustar com `python -m pipeline.ajustar_agrupamento` olhando os grupos.
BASE_AGRUPAMENTO = "problema"   # "problema" (descrição extraída) ou "original"
CENTRALIZAR_EMBEDDINGS = True   # remove o componente comum a todos os vetores
LIMIAR_AGRUPAMENTO = 0.85       # distância de cosseno máxima para unir relatos (escolhido na etapa 3)
TAMANHO_MINIMO_GRUPO = 3        # grupos menores viram "sem padrão"
MIN_USUARIOS_PADRAO = 3         # abaixo disso o grupo recebe aviso de evidência fraca


# ---------------- Etapa 3c: nomeação dos padrões ----------------
PADROES_JSON = PROCESSADO_DIR / "padroes.json"
CACHE_NOMEACAO_DIR = CACHE_DIR / "nomeacao"
VERSAO_PROMPT_NOMEACAO = "nomeacao-v1"

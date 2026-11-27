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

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


# ---------------- Etapa 4: padrões finais e priorização ----------------
PRIORIZACAO_JSON = PROCESSADO_DIR / "priorizacao.json"

# Divisão controlada de grupos mistos: só divide se a IA apontou subtemas e pelo menos
# MIN_SUBTEMAS_PARA_DIVIDIR deles têm MIN_RELATOS_SUBTEMA relatos ou mais.
MIN_RELATOS_SUBTEMA = 4
MIN_SUBTEMAS_PARA_DIVIDIR = 2

# Pesos ILUSTRATIVOS (a soma deve ser 1.0). O avaliador pode alterá-los na interface.
PESOS = {
    "alcance": 0.30,
    "severidade": 0.25,
    "tendencia": 0.20,
    "etapa": 0.15,
    "confianca": 0.10,
}
# Valor numérico de cada nível de severidade relatada (0 a 1)
SEVERIDADE_VALOR = {"baixa": 0.2, "media": 0.6, "alta": 1.0}
# Importância ILUSTRATIVA de cada etapa da jornada (0 a 1)
ETAPA_PESO = {
    "comissao_e_pagamento": 1.0,
    "venda_e_atribuicao": 0.9,
    "geracao_e_divulgacao_do_link": 0.8,
    "acompanhamento_de_desempenho": 0.8,
    "cadastro_do_produto": 0.7,
    "descoberta_e_inscricao_de_creators": 0.6,
    "suporte_e_atendimento": 0.5,
    "outra_ou_indefinida": 0.3,
}
TENDENCIA_JANELA_DIAS = 45          # recente = últimos 45 dias; anterior = 45 dias antes
LIMITE_MAIORIA_ELOGIO = 0.5         # >= 50% de elogios: padrão positivo, fora do ranking
# Como a confiança nas evidências é composta (soma 1.0)
PESOS_CONFIANCA = {"usuarios": 0.40, "canais": 0.20, "coerencia": 0.25, "extracao": 0.15}
USUARIOS_PARA_CONFIANCA_MAXIMA = 5
CANAIS_PARA_CONFIANCA_MAXIMA = 3
FATOR_PADRAO_MISTO = 0.4            # componente de coerência quando a IA marcou o grupo como misto

# ---------------- Calibração da confiança (olhando os 12 padrões desta base) ----------------
# Os limites ficam nos espaços vazios entre os valores observados (0.69/0.70 e 0.85/1.00).
# Com dados reais, recalibrar.
CONFIANCA_ALTA = 0.90
CONFIANCA_MEDIA = 0.75

# ---------------- Etapa 5 e 6: evidências e análise com IA ----------------
EVIDENCIAS_JSON = PROCESSADO_DIR / "evidencias.json"
ANALISES_JSON = PROCESSADO_DIR / "analises.json"
CACHE_ANALISE_DIR = CACHE_DIR / "analise"
VERSAO_PROMPT_ANALISE = "analise-v1"
MAX_CONTRAPONTOS = 5
USUARIOS_MINIMOS_PARA_EVIDENCIA_FORTE = 5


# ---------------- Exportação para o site estático ----------------
SITE_DATA_DIR = RAIZ / "docs" / "data"   # "docs/" é a pasta que o GitHub Pages publica

"""Contratos JSON (Pydantic) da extração estruturada de cada feedback."""
from typing import Literal, Optional, get_args

from pydantic import BaseModel, Field, field_validator, model_validator

TipoRelato = Literal["problema", "duvida", "sugestao", "elogio", "outro"]
Persona = Literal["creator", "marca", "produtor", "indefinida"]
Severidade = Literal["baixa", "media", "alta", "nao_aplicavel"]

# Etapas da jornada: seguem o fluxo descrito no briefing da YouShop.
# NÃO são categorias de problema: os problemas são descobertos depois,
# por embeddings + clustering.
EtapaJornada = Literal[
    "cadastro_do_produto",                  # inclui definir a comissão
    "descoberta_e_inscricao_de_creators",   # escolher produto, inscrever, aprovar
    "geracao_e_divulgacao_do_link",
    "acompanhamento_de_desempenho",         # cliques, resultados, relatórios
    "venda_e_atribuicao",                   # venda concluída, cancelamento, estorno
    "comissao_e_pagamento",
    "suporte_e_atendimento",
    "outra_ou_indefinida",
]

ETAPAS = list(get_args(EtapaJornada))
TIPOS = list(get_args(TipoRelato))


class ExtracaoFeedback(BaseModel):
    tipo_relato: TipoRelato = Field(
        description="problema, duvida, sugestao, elogio ou outro.")
    persona: Persona = Field(
        description="Persona deduzida SOMENTE do texto; 'indefinida' se não estiver claro.")
    etapa_jornada: EtapaJornada = Field(
        description="Etapa da jornada a que o relato se refere.")
    problema_relatado: Optional[str] = Field(
        default=None, description="O que o usuário relata, em uma frase neutra. null se não houver problema.")
    dor: Optional[str] = Field(
        default=None, description="A dificuldade ou frustração expressa. null se não houver.")
    severidade: Severidade = Field(
        description="Gravidade DESCRITA no relato (não a frequência).")
    justificativa_severidade: Optional[str] = Field(
        default=None, description="Por que essa severidade, com base no texto.")
    impacto_possivel: Optional[str] = Field(
        default=None, description="Efeito para o usuário, só se declarado ou claro no texto; senão null.")
    evidencias: list[str] = Field(
        min_length=1, max_length=3,
        description="Trechos copiados LITERALMENTE do relato.")

    @field_validator("problema_relatado", "dor", "justificativa_severidade",
                     "impacto_possivel", mode="before")
    @classmethod
    def _vazio_vira_none(cls, v):
        if v is None:
            return None
        if isinstance(v, str) and v.strip().lower() in ("", "null", "none", "n/a"):
            return None
        return v.strip() if isinstance(v, str) else v

    @model_validator(mode="after")
    def _coerencia(self):
        if self.tipo_relato in ("problema", "duvida"):
            if not self.problema_relatado:
                raise ValueError("problema_relatado é obrigatório para problema/dúvida.")
            if self.severidade == "nao_aplicavel":
                raise ValueError("severidade não pode ser 'nao_aplicavel' para problema/dúvida.")
        if self.tipo_relato == "elogio" and self.severidade != "nao_aplicavel":
            raise ValueError("elogio deve ter severidade 'nao_aplicavel'.")
        return self



class SubtemaPadrao(BaseModel):
    descricao: str = Field(description="O que este subconjunto de relatos tem em comum.")
    feedback_ids: list[str] = Field(
        min_length=1, description="IDs (do grupo) que pertencem a este subtema.")


class NomePadrao(BaseModel):
    nome: str = Field(
        min_length=3, max_length=90,
        description="Nome curto e neutro do problema (até ~12 palavras), sem causas.")
    descricao: str = Field(
        description="1 ou 2 frases sobre o que os relatos mostram, sem inventar nada.")
    coerente: bool = Field(
        description="true se TODOS os relatos tratam do mesmo problema ou tema.")
    subtemas: list[SubtemaPadrao] = Field(
        default_factory=list, max_length=4,
        description="Preencha quando coerente=false ou houver subproblemas claros.")
    observacao: Optional[str] = Field(
        default=None, description="Limitação ou ponto de atenção sobre o grupo, se houver.")



class EvidenciaCitada(BaseModel):
    feedback_id: str = Field(description="ID de um relato DO PADRÃO.")
    trecho: str = Field(description="Trecho copiado LITERALMENTE desse relato.")


class Experimento(BaseModel):
    tipo: str = Field(description="Ex.: teste A/B, entrevistas, protótipo, análise dos dados de uso.")
    descricao: str = Field(description="O que será feito, onde no produto e como.")
    publico: str = Field(description="Quem participa do experimento.")
    duracao_sugerida: str = Field(description="Duração sugerida.")
    criterio_de_decisao: str = Field(description="O que precisa acontecer para validar ou descartar.")


class MetricaSucesso(BaseModel):
    nome: str
    definicao: str = Field(description="Como é medida, de forma verificável.")
    direcao: Literal["aumentar", "reduzir"]
    observacao_baseline: str = Field(
        description="Declare que o valor atual não é conhecido pelos relatos e deve ser medido antes.")


class AnaliseProduto(BaseModel):
    resumo_problema: str
    evidencias: list[EvidenciaCitada] = Field(min_length=2, max_length=6)
    possiveis_causas: list[str] = Field(
        min_length=1, max_length=4, description="Hipóteses a investigar, nunca causas comprovadas.")
    hipotese_produto: str
    recomendacao: str
    experimento: Experimento
    metrica_sucesso: MetricaSucesso
    limitacoes: list[str] = Field(min_length=1, max_length=6)

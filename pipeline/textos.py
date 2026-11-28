"""Escolhe QUAL texto de cada relato vai para o embedding (Python puro).

- "original": o relato como o usuário escreveu.
- "problema": a descrição neutra do problema extraída na etapa 2 (campo
  problema_relatado). Ela troca o vocabulário e o tom de cada pessoa por uma frase
  padronizada, o que deixa o agrupamento mais sensível ao SIGNIFICADO do que ao estilo.
  Relatos sem problema extraído (ex.: elogios) voltam ao texto original.

A rastreabilidade não muda: o agrupamento só decide quais relatos andam juntos; as
evidências mostradas continuam sendo os textos originais.
"""
import json
from pathlib import Path

from pipeline import config

MODOS = ("original", "problema")


def carregar_extracoes(caminho: Path = config.EXTRACOES_JSON) -> dict[str, dict]:
    if not Path(caminho).exists():
        return {}
    registros = json.loads(Path(caminho).read_text(encoding="utf-8"))
    return {r["feedback_id"]: r for r in registros}


def texto_para_agrupar(fb: dict, registro: dict | None, modo: str) -> tuple[str, str]:
    """Devolve (texto, origem), com origem 'original' ou 'extraido'."""
    if modo == "problema" and registro and registro.get("extracao"):
        descricao = registro["extracao"].get("problema_relatado")
        if descricao:
            return descricao, "extraido"
    return fb["texto"], "original"


def preparar_textos(feedbacks: list[dict], modo: str, extracoes: dict[str, dict]) -> list[dict]:
    """Cópias dos feedbacks com 'texto' trocado pelo texto a ser vetorizado."""
    if modo not in MODOS:
        raise ValueError(f"modo inválido: {modo!r} (use {MODOS})")
    saida = []
    for fb in feedbacks:
        texto, origem = texto_para_agrupar(fb, extracoes.get(fb["feedback_id"]), modo)
        saida.append({**fb, "texto": texto, "_origem": origem})
    return saida


def resumo_base(base: list[dict]) -> str:
    n_ext = sum(1 for b in base if b["_origem"] == "extraido")
    return (f"Base do agrupamento: {n_ext} relatos pela descrição extraída, "
            f"{len(base) - n_ext} pelo texto original.")

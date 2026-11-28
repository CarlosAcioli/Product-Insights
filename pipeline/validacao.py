"""Validações em Python puro (sem dependências externas).

São a segunda linha de defesa contra invenção da IA: o que o modelo devolve
só é aceito se puder ser conferido contra o texto original.
"""
import re
import unicodedata

ASPAS = "\"'“”‘’«»`"


def normalizar(texto: str) -> str:
    """Minúsculas, Unicode NFC, espaços colapsados, sem aspas nas pontas."""
    t = unicodedata.normalize("NFC", texto).casefold()
    t = re.sub(r"\s+", " ", t).strip()
    return t.strip(ASPAS + " ")


def validar_evidencias(texto_original: str, evidencias: list[str]) -> list[str]:
    """Cada evidência precisa ser um trecho LITERAL do relato. Devolve erros."""
    erros = []
    base = normalizar(texto_original)
    if not evidencias:
        return ["Nenhuma evidência informada."]
    for ev in evidencias:
        if not ev or not ev.strip():
            erros.append("Evidência vazia.")
            continue
        if "..." in ev or "…" in ev:
            erros.append(f"Evidência com reticências (não literal): {ev!r}")
            continue
        if normalizar(ev) not in base:
            erros.append(f"Evidência não encontrada no texto original: {ev!r}")
    return erros


def comparar_persona(declarada: str, inferida: str) -> str | None:
    """Aviso (não erro) quando a persona inferida do texto difere da base."""
    if inferida == "indefinida" or inferida == declarada:
        return None
    return (f"Persona inferida do texto ({inferida}) difere da declarada na base "
            f"({declarada}). Mantida a declarada.")


def validar_nomeacao(ids_do_grupo: set[str], nome: str, ids_por_subtema: list[list[str]]) -> list[str]:
    """A IA só pode citar IDs que pertencem ao grupo; nada de IDs inventados."""
    erros = []
    if not nome or not nome.strip():
        erros.append("Nome vazio.")
    vistos = set()
    for i, ids in enumerate(ids_por_subtema, start=1):
        fora = [x for x in ids if x not in ids_do_grupo]
        if fora:
            erros.append(f"Subtema {i} cita IDs que não pertencem ao grupo: {fora}")
        repetidos = [x for x in ids if x in vistos]
        if repetidos:
            erros.append(f"Subtema {i} repete IDs já usados em outro subtema: {repetidos}")
        vistos.update(ids)
    return erros

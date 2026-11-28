"""Etapa 4a: padrões finais = grupos do agrupamento + divisão controlada dos grupos mistos.

Um grupo marcado como 'misto' pela IA só é dividido quando pelo menos dois dos seus
subtemas são grandes (config). Os relatos de subtemas pequenos ou fora de qualquer
subtema ficam como "sem padrão" (com a origem registrada). Assim, um problema grave e
específico (ex.: desconto de comissão) não fica escondido dentro de um grupo amplo.

Python puro: nenhuma chamada de IA nesta etapa.
"""
from collections import Counter

from pipeline import config


def _padrao(pid, nome, descricao, coerente, ids, observacao, pai, status):
    return {"padrao_id": pid, "nome": nome, "descricao": descricao, "coerente": coerente,
            "feedback_ids": list(ids), "observacao": observacao, "padrao_pai": pai,
            "origem": status}


def refinar(padroes_json: dict, min_subtema: int = config.MIN_RELATOS_SUBTEMA,
            min_subtemas: int = config.MIN_SUBTEMAS_PARA_DIVIDIR) -> dict:
    finais = []
    sem_padrao = [{"feedback_id": i, "origem": "agrupamento"} for i in padroes_json["sem_padrao"]]
    for g in padroes_json["padroes"]:
        pid, ids, n = g["padrao_id"], list(g["feedback_ids"]), g.get("nomeacao")
        if not n:
            finais.append(_padrao(pid, f"Padrão {pid} (sem nome validado)", "", False, ids,
                                  "A nomeação por IA não passou na validação.", None, "sem_nome"))
            continue
        grandes = sorted((s for s in n["subtemas"] if len(s["feedback_ids"]) >= min_subtema),
                         key=lambda s: -len(s["feedback_ids"]))
        if not n["coerente"] and len(grandes) >= min_subtemas:
            usados = set()
            for k, s in enumerate(grandes, start=1):
                finais.append(_padrao(
                    f"{pid}.{k}", s["descricao"], f"Subtema do padrão {pid}: {n['nome']}", True,
                    s["feedback_ids"], f"Dividido do padrão {pid}, apontado como misto pela IA.",
                    pid, "dividido"))
                usados.update(s["feedback_ids"])
            sem_padrao += [{"feedback_id": i, "origem": f"remanescente de {pid}"}
                           for i in ids if i not in usados]
        else:
            finais.append(_padrao(pid, n["nome"], n["descricao"], n["coerente"], ids,
                                  n.get("observacao"), None, "original"))
    return {"padroes": finais, "sem_padrao": sem_padrao}


def estatisticas(padrao: dict, fb_por_id: dict, extracoes: dict) -> dict:
    """Números do padrão, todos calculados em código a partir dos relatos."""
    ids = padrao["feedback_ids"]
    membros = [fb_por_id[i] for i in ids]
    exts = [(extracoes.get(i) or {}).get("extracao") for i in ids]
    validas = [e for e in exts if e]
    return {
        "total_feedbacks": len(ids),
        "usuarios_distintos": len({m["user_id"] for m in membros}),
        "personas": dict(Counter(m["persona"] for m in membros)),
        "canais": dict(Counter(m["canal"] for m in membros)),
        "feedbacks_por_mes": dict(sorted(Counter(m["data"][:7] for m in membros).items())),
        "data_inicio": min(m["data"] for m in membros),
        "data_fim": max(m["data"] for m in membros),
        "datas": sorted(m["data"] for m in membros),
        "tipo_relato": dict(Counter(e["tipo_relato"] for e in validas)),
        "severidade": dict(Counter(e["severidade"] for e in validas)),
        "etapa_jornada": dict(Counter(e["etapa_jornada"] for e in validas)),
        "com_extracao": len(validas),
    }

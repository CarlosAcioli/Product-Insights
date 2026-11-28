"""Etapa 5: dossiê de evidências de cada padrão (Python puro, sem IA).

Separa o que é FATO (calculado dos relatos), o que é PADRÃO (nome e descrição sugeridos
pela IA) e o que ainda é HIPÓTESE (preenchido só na análise). Toda informação é
rastreável até os relatos originais, e IDs inexistentes geram erro.
"""
from collections import Counter

from pipeline import config


def etapa_predominante(stats: dict) -> str | None:
    etapas = stats["etapa_jornada"]
    return max(etapas, key=etapas.get) if etapas else None


def _relato(fb: dict, reg: dict | None) -> dict:
    ext = (reg or {}).get("extracao") or {}
    return {
        "feedback_id": fb["feedback_id"], "user_id": fb["user_id"], "persona": fb["persona"],
        "canal": fb["canal"], "data": fb["data"], "texto": fb["texto"],
        "tipo_relato": ext.get("tipo_relato"), "severidade": ext.get("severidade"),
        "etapa_jornada": ext.get("etapa_jornada"),
        "problema_relatado": ext.get("problema_relatado"),
        "trechos_extraidos": ext.get("evidencias", []),
    }


def achar_contrapontos(padrao: dict, fb_por_id: dict, extracoes: dict,
                       limite: int = config.MAX_CONTRAPONTOS) -> list[str]:
    """Relatos positivos sobre a MESMA etapa e de personas do padrão, fora do padrão.
    Servem para mostrar que nem todos os usuários têm o problema."""
    etapa = etapa_predominante(padrao["estatisticas"])
    if not etapa or etapa == "outra_ou_indefinida":
        return []
    ids, personas = set(padrao["feedback_ids"]), set(padrao["estatisticas"]["personas"])
    achados = []
    for fid in sorted(extracoes):
        ext = extracoes[fid].get("extracao")
        if fid in ids or not ext or fid not in fb_por_id:
            continue
        if (ext["tipo_relato"] == "elogio" and ext["etapa_jornada"] == etapa
                and fb_por_id[fid]["persona"] in personas):
            achados.append(fid)
    return achados[:limite]


def limitacoes_automaticas(padrao: dict, fb_por_id: dict, contrapontos: list[str]) -> list[str]:
    s, ids = padrao["estatisticas"], padrao["feedback_ids"]
    out = []
    if s["usuarios_distintos"] < config.USUARIOS_MINIMOS_PARA_EVIDENCIA_FORTE:
        out.append(f"Poucos usuários distintos ({s['usuarios_distintos']}): a evidência é frágil.")
    if len(s["canais"]) == 1:
        out.append(f"Todos os relatos vêm de um único canal ({next(iter(s['canais']))}).")
    por_usuario = Counter(fb_por_id[i]["user_id"] for i in ids)
    uid, n = por_usuario.most_common(1)[0]
    if n >= 3:
        out.append(f"O usuário {uid} responde por {n} dos {len(ids)} relatos.")
    meses = s["feedbacks_por_mes"]
    mes, qtd = max(meses.items(), key=lambda kv: kv[1])
    if len(ids) >= 5 and qtd / len(ids) >= 0.7:
        out.append(f"{qtd} dos {len(ids)} relatos ({qtd / len(ids):.0%}) estão concentrados em {mes}; "
                   f"pode refletir um evento pontual.")
    if contrapontos:
        out.append(f"Há {len(contrapontos)} relato(s) positivo(s) sobre a mesma etapa "
                   f"({', '.join(contrapontos)}): nem todos os usuários relatam o problema.")
    if not padrao["coerente"]:
        out.append("A IA apontou este padrão como misto: os relatos podem tratar de assuntos diferentes.")
    if s["com_extracao"] < s["total_feedbacks"]:
        out.append(f"{s['total_feedbacks'] - s['com_extracao']} relato(s) sem extração estruturada.")
    out.append("Base fictícia: não há dados reais de uso nem de desempenho da YouShop.")
    out.append("Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas.")
    return out


def relacionados(padroes: list[dict]) -> dict[str, list[str]]:
    """Padrões que compartilham a mesma etapa predominante (vínculo explicável, sem IA)."""
    por_etapa: dict[str, list[str]] = {}
    for p in padroes:
        etapa = etapa_predominante(p["estatisticas"])
        if etapa and etapa != "outra_ou_indefinida":
            por_etapa.setdefault(etapa, []).append(p["padrao_id"])
    return {p["padrao_id"]: [x for x in por_etapa.get(etapa_predominante(p["estatisticas"]), [])
                              if x != p["padrao_id"]] for p in padroes}


def montar_dossie(padrao: dict, fb_por_id: dict, extracoes: dict, parentes: list[str]) -> dict:
    ausentes = [i for i in padrao["feedback_ids"] if i not in fb_por_id]
    if ausentes:
        raise ValueError(f"Padrão {padrao['padrao_id']} cita IDs inexistentes: {ausentes}")
    contra = achar_contrapontos(padrao, fb_por_id, extracoes)
    s = padrao["estatisticas"]
    return {
        "padrao_id": padrao["padrao_id"],
        "fatos": {
            "total_feedbacks": s["total_feedbacks"], "usuarios_distintos": s["usuarios_distintos"],
            "periodo": [s["data_inicio"], s["data_fim"]], "personas": s["personas"],
            "canais": s["canais"], "feedbacks_por_mes": s["feedbacks_por_mes"],
            "severidade": s["severidade"], "tipo_relato": s["tipo_relato"],
            "etapa_predominante": etapa_predominante(s),
        },
        "padrao": {"nome": padrao["nome"], "descricao": padrao["descricao"],
                   "origem": "nome e descrição sugeridos por IA; precisam de revisão humana"},
        "relatos": [_relato(fb_por_id[i], extracoes.get(i)) for i in sorted(padrao["feedback_ids"])],
        "contrapontos": [_relato(fb_por_id[i], extracoes.get(i)) for i in contra],
        "limitacoes_automaticas": limitacoes_automaticas(padrao, fb_por_id, contra),
        "padroes_relacionados": parentes,
        "ids_validados": True,
    }

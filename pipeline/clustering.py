"""Etapa 3b: agrupamento semântico SEM categorias pré-definidas.

Agrupamento hierárquico (scikit-learn) com limiar de distância de cosseno: o número
de grupos NÃO é fixado; resulta dos dados. Grupos pequenos viram "sem padrão".
"""
from collections import Counter

import numpy as np
from sklearn.cluster import AgglomerativeClustering

from pipeline import config
from pipeline.embeddings import normalizar_linhas


def preparar(X: np.ndarray, centralizar: bool = config.CENTRALIZAR_EMBEDDINGS) -> np.ndarray:
    """Centraliza os vetores (tira a média do conjunto) e normaliza de novo.

    Textos do mesmo domínio (todos falam da mesma plataforma, no mesmo idioma) compartilham
    um componente enorme em comum, e isso deixa TODOS os pares parecidos demais para o
    cosseno. Tirar a média realça só o que diferencia um relato dos outros.
    """
    if not centralizar:
        return X
    return normalizar_linhas(X - X.mean(axis=0, keepdims=True))


def agrupar(X: np.ndarray, limiar: float = config.LIMIAR_AGRUPAMENTO,
            tamanho_minimo: int = config.TAMANHO_MINIMO_GRUPO) -> np.ndarray:
    """Rótulos 0..k-1 (0 = maior grupo); -1 = sem padrão."""
    if len(X) < 2:
        return np.full(len(X), -1)
    modelo = AgglomerativeClustering(
        n_clusters=None, distance_threshold=limiar, metric="cosine", linkage="average")
    brutos = modelo.fit_predict(X)
    tamanhos = Counter(brutos)
    validos = [r for r, n in tamanhos.most_common() if n >= tamanho_minimo]
    novo = {r: i for i, r in enumerate(validos)}  # renumera por tamanho (desc.)
    return np.array([novo.get(r, -1) for r in brutos])


def similaridade_media_pares(Xg: np.ndarray) -> float:
    """Média da similaridade de cosseno entre TODOS os pares do grupo (vetores unitários).

    É a medida que o agrupamento 'average linkage' usa; mais honesta que a distância ao
    centro, que fica alta à toa em grupos pequenos.
    """
    n = len(Xg)
    if n < 2:
        return 1.0
    S = Xg @ Xg.T
    return float((S.sum() - np.trace(S)) / (n * (n - 1)))


def _composicao(membros: list[dict], extracoes: dict | None) -> dict | None:
    if not extracoes:
        return None
    exts = [(extracoes.get(m["feedback_id"]) or {}).get("extracao") for m in membros]
    validas = [e for e in exts if e]
    return {
        "tipo_relato": dict(Counter(e["tipo_relato"] for e in validas)),
        "severidade": dict(Counter(e["severidade"] for e in validas)),
        "etapa_jornada": dict(Counter(e["etapa_jornada"] for e in validas)),
        "sem_extracao": len(exts) - len(validas),
    }


def resumir_grupos(feedbacks: list[dict], X: np.ndarray, rotulos: np.ndarray,
                   min_usuarios: int = config.MIN_USUARIOS_PADRAO,
                   extracoes: dict | None = None) -> dict:
    """Estatísticas por grupo (tudo calculado em código, nada vem de IA)."""
    grupos = []
    for rot in sorted(set(rotulos) - {-1}):
        idx = np.where(rotulos == rot)[0]
        centro = X[idx].mean(axis=0)
        centro = centro / (np.linalg.norm(centro) or 1.0)
        sims = X[idx] @ centro
        ordem = idx[np.argsort(-sims)]
        membros = [feedbacks[i] for i in idx]
        usuarios = {m["user_id"] for m in membros}
        grupo = {
            "padrao_id": f"P-{rot + 1:02d}",
            "total_feedbacks": int(len(idx)),
            "usuarios_distintos": len(usuarios),
            "similaridade_media_pares": round(similaridade_media_pares(X[idx]), 3),
            "personas": dict(Counter(m["persona"] for m in membros)),
            "canais": dict(Counter(m["canal"] for m in membros)),
            "feedbacks_por_mes": dict(sorted(Counter(m["data"][:7] for m in membros).items())),
            "data_inicio": min(m["data"] for m in membros),
            "data_fim": max(m["data"] for m in membros),
            "feedback_ids": sorted(m["feedback_id"] for m in membros),
            "representativos": [feedbacks[i]["feedback_id"] for i in ordem[:3]],
            "aviso_poucos_usuarios": len(usuarios) < min_usuarios,
        }
        comp = _composicao(membros, extracoes)
        if comp:
            grupo["composicao"] = comp
        grupos.append(grupo)
    sem_padrao = [feedbacks[i]["feedback_id"] for i in np.where(rotulos == -1)[0]]
    return {"grupos": grupos, "sem_padrao": sem_padrao}


def pares_mais_proximos(X: np.ndarray, rotulos: np.ndarray, k: int = 5) -> list[tuple[str, str, float]]:
    """Os k pares de padrões com centros mais parecidos (diagnóstico de padrões redundantes)."""
    ids = sorted(set(rotulos) - {-1})
    centros = {}
    for r in ids:
        c = X[rotulos == r].mean(axis=0)
        centros[r] = c / (np.linalg.norm(c) or 1.0)
    pares = [(f"P-{a + 1:02d}", f"P-{b + 1:02d}", float(centros[a] @ centros[b]))
             for i, a in enumerate(ids) for b in ids[i + 1:]]
    return sorted(pares, key=lambda t: -t[2])[:k]

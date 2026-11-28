"""Etapa 3a: embeddings dos relatos (texto ORIGINAL), com cache em disco.

O cache guarda um vetor por (modelo, dimensão, tipo de tarefa, texto): rodar de novo
não gasta cota, e uma interrupção no meio não perde o que já foi gerado.
"""
import hashlib
import json
import time
from pathlib import Path

import numpy as np

from pipeline import config


def normalizar_linhas(matriz: np.ndarray) -> np.ndarray:
    """Cada vetor passa a ter tamanho 1 (necessário p/ comparar por cosseno)."""
    normas = np.linalg.norm(matriz, axis=1, keepdims=True)
    normas[normas == 0] = 1.0
    return matriz / normas


def _chave(texto: str, embedder) -> str:
    base = f"{embedder.modelo}|{getattr(embedder, 'dimensao', None)}|" \
           f"{getattr(embedder, 'task_type', None)}|{texto}"
    return hashlib.sha256(base.encode("utf-8")).hexdigest()[:20]


def _ler_cache(caminho: Path) -> dict:
    if not caminho.exists():
        return {}
    try:
        return json.loads(caminho.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return {}


def _gravar_cache(caminho: Path, cache: dict) -> None:
    caminho.parent.mkdir(parents=True, exist_ok=True)
    caminho.write_text(json.dumps(cache), encoding="utf-8")


def gerar_matriz(embedder, feedbacks: list[dict], caminho_cache: Path = config.EMBEDDINGS_CACHE,
                 lote: int = config.LOTE_EMBEDDINGS, pausa: float = config.PAUSA_EMBEDDINGS_S,
                 dormir=time.sleep, log=print) -> np.ndarray:
    """Devolve matriz (n_relatos x dimensão), normalizada, na ordem de `feedbacks`."""
    cache = _ler_cache(caminho_cache)
    chaves = [_chave(fb["texto"], embedder) for fb in feedbacks]
    faltando = [i for i, c in enumerate(chaves) if c not in cache]
    log(f"Embeddings: {len(feedbacks) - len(faltando)} em cache, {len(faltando)} a gerar.")

    for ini in range(0, len(faltando), lote):
        indices = faltando[ini: ini + lote]
        vetores = embedder.embutir([feedbacks[i]["texto"] for i in indices])
        for i, v in zip(indices, vetores):
            cache[chaves[i]] = v
        _gravar_cache(caminho_cache, cache)  # salva a cada lote
        log(f"  lote {ini // lote + 1}/{-(-len(faltando) // lote)} ok")
        if ini + lote < len(faltando):
            dormir(pausa)

    return normalizar_linhas(np.array([cache[c] for c in chaves], dtype=float))

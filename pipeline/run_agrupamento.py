"""Gera embeddings (com cache) e agrupa os relatos por significado.

    python -m pipeline.run_agrupamento
    python -m pipeline.run_agrupamento --limiar 0.40 --minimo 3
Resultado: data/processed/agrupamento.json
"""
import argparse
import json
import sys
from datetime import datetime, timezone

from pipeline import clustering, config, embeddings, extraction, textos
from pipeline.llm_client import ErroConfiguracao, ErroLLM, criar_embedder


def imprimir_relatorio(feedbacks: list[dict], resultado: dict) -> None:
    por_id = {f["feedback_id"]: f for f in feedbacks}
    grupos = resultado["grupos"]
    print(f"\n{len(grupos)} grupos encontrados | {len(resultado['sem_padrao'])} relatos sem padrão\n")
    for g in grupos:
        aviso = "  [POUCOS USUÁRIOS]" if g["aviso_poucos_usuarios"] else ""
        print(f"{g['padrao_id']}: {g['total_feedbacks']} relatos, "
              f"{g['usuarios_distintos']} usuários, similaridade média {g['similaridade_media_pares']}{aviso}")
        print(f"   personas: {g['personas']} | meses: {g['feedbacks_por_mes']}")
        if "composicao" in g:
            c = g["composicao"]
            print(f"   tipos: {c['tipo_relato']} | severidade: {c['severidade']}")
        for fid in g["representativos"]:
            print(f"   - {fid}: {por_id[fid]['texto'][:110]}")
        print()
    if resultado["sem_padrao"]:
        print("Sem padrão:")
        for fid in resultado["sem_padrao"]:
            print(f"   - {fid}: {por_id[fid]['texto'][:80]}")


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="Embeddings + agrupamento semântico.")
    ap.add_argument("--limiar", type=float, default=config.LIMIAR_AGRUPAMENTO)
    ap.add_argument("--minimo", type=int, default=config.TAMANHO_MINIMO_GRUPO)
    ap.add_argument("--sem-centralizar", action="store_true")
    ap.add_argument("--base", choices=textos.MODOS, default=config.BASE_AGRUPAMENTO)
    args = ap.parse_args(argv)

    try:
        embedder = criar_embedder()
    except ErroConfiguracao as e:
        print(f"Configuração incompleta: {e}")
        return 2

    feedbacks = extraction.carregar_feedbacks()
    extracoes = textos.carregar_extracoes()
    if args.base == "problema" and not extracoes:
        print("data/processed/extracoes.json não encontrado. Rode a extração (etapa 2) "
              "ou use --base original.")
        return 2
    base = textos.preparar_textos(feedbacks, args.base, extracoes)
    print(textos.resumo_base(base))
    try:
        X = embeddings.gerar_matriz(embedder, base)
    except ErroLLM as e:
        print(f"Falha ao gerar embeddings: {e}\nO que já foi gerado ficou salvo; rode de novo.")
        return 1

    X = clustering.preparar(X, not args.sem_centralizar)
    rotulos = clustering.agrupar(X, args.limiar, args.minimo)
    resultado = clustering.resumir_grupos(feedbacks, X, rotulos, extracoes=extracoes or None)
    saida = {
        "parametros": {
            "modelo_embedding": embedder.modelo, "dimensao_vetor": int(X.shape[1]),
            "limiar_distancia_cosseno": args.limiar, "tamanho_minimo_grupo": args.minimo,
            "embeddings_centralizados": not args.sem_centralizar,
            "base_do_agrupamento": args.base,
            "gerado_em": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        },
        **resultado,
    }
    config.AGRUPAMENTO_JSON.parent.mkdir(parents=True, exist_ok=True)
    config.AGRUPAMENTO_JSON.write_text(json.dumps(saida, ensure_ascii=False, indent=2),
                                       encoding="utf-8")
    imprimir_relatorio(feedbacks, resultado)
    print("\nPares de padrões com centros mais parecidos (possíveis padrões redundantes):")
    for a, b, sim in clustering.pares_mais_proximos(X, rotulos):
        print(f"   {a} x {b}: {sim:.3f}")
    print(f"\nSalvo em: {config.AGRUPAMENTO_JSON}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

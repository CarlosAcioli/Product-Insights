"""FERRAMENTA DE AJUSTE (não faz parte do produto): testa vários limiares.

    python -m pipeline.ajustar_agrupamento
    python -m pipeline.ajustar_agrupamento --gabarito            # confere com a referência interna
    python -m pipeline.ajustar_agrupamento --gabarito --detalhe 0.80   # tema a tema, 1 limiar
    python -m pipeline.ajustar_agrupamento --sem-centralizar     # compara sem a centralização
    python -m pipeline.ajustar_agrupamento --base original       # vetoriza o texto bruto

Usa os embeddings já em cache. O flag --gabarito lê data/generation/gabarito_interno.csv
apenas para CONFERIR se a descoberta funcionou; o pipeline normal nunca lê esse arquivo.
"""
import argparse
import csv
import sys
from collections import Counter

import numpy as np
from sklearn.metrics import adjusted_rand_score, silhouette_score

from pipeline import clustering, config, embeddings, extraction, textos
from pipeline.llm_client import ErroConfiguracao, ErroLLM, criar_embedder

GABARITO = config.DADOS / "generation" / "gabarito_interno.csv"


def varrer_limiares(X: np.ndarray, limiares, minimo: int) -> list[dict]:
    linhas = []
    for lim in limiares:
        rot = clustering.agrupar(X, lim, minimo)
        agrup = rot >= 0
        k = len(set(rot[agrup]))
        sil = None
        if k >= 2 and agrup.sum() > k:
            sil = float(silhouette_score(X[agrup], rot[agrup], metric="cosine"))
        tamanhos = Counter(rot[agrup])
        linhas.append({
            "limiar": round(float(lim), 2), "grupos": k,
            "agrupados": int(agrup.sum()), "sem_padrao": int((~agrup).sum()),
            "maior_grupo": max(tamanhos.values()) if tamanhos else 0,
            "silhouette": None if sil is None else round(sil, 3),
            "rotulos": rot,
        })
    return linhas


def carregar_temas(feedbacks: list[dict]) -> list[str]:
    with open(GABARITO, newline="", encoding="utf-8") as f:
        tema = {r["feedback_id"]: r["tema_interno"] for r in csv.DictReader(f)}
    return [tema[fb["feedback_id"]] for fb in feedbacks]


def avaliar_temas(temas: list[str], rotulos: np.ndarray) -> list[dict]:
    """Para cada tema: em qual grupo caiu a maioria, com que cobertura e pureza."""
    saida = []
    for t in sorted(set(temas)):
        idx = [i for i, x in enumerate(temas) if x == t]
        dominante, n = Counter(rotulos[i] for i in idx).most_common(1)[0]
        tam_grupo = int((rotulos == dominante).sum())
        saida.append({
            "tema": t, "relatos": len(idx), "no_grupo": n, "grupo": int(dominante),
            "cobertura": n / len(idx),
            "pureza": (n / tam_grupo) if dominante != -1 else 0.0,
        })
    return saida


def temas_recuperados(avaliacao: list[dict], minimo: float = 0.6) -> int:
    return sum(1 for a in avaliacao
               if a["grupo"] != -1 and a["cobertura"] >= minimo and a["pureza"] >= minimo)


def main(argv=None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--de", type=float, default=0.05)
    ap.add_argument("--ate", type=float, default=1.20)
    ap.add_argument("--passo", type=float, default=0.05)
    ap.add_argument("--minimo", type=int, default=config.TAMANHO_MINIMO_GRUPO)
    ap.add_argument("--gabarito", action="store_true")
    ap.add_argument("--detalhe", type=float, help="mostra tema a tema para este limiar")
    ap.add_argument("--sem-centralizar", action="store_true")
    ap.add_argument("--base", choices=textos.MODOS, default=config.BASE_AGRUPAMENTO,
                    help="texto a vetorizar: 'problema' (descrição extraída) ou 'original'")
    args = ap.parse_args(argv)

    try:
        embedder = criar_embedder()
        feedbacks = extraction.carregar_feedbacks()
        extracoes = textos.carregar_extracoes()
        if args.base == "problema" and not extracoes:
            print("Erro: data/processed/extracoes.json não encontrado. Rode a extração "
                  "(etapa 2) ou use --base original.")
            return 2
        base = textos.preparar_textos(feedbacks, args.base, extracoes)
        print(textos.resumo_base(base))
        X = embeddings.gerar_matriz(embedder, base)
    except (ErroConfiguracao, ErroLLM) as e:
        print(f"Erro: {e}")
        return 2
    X = clustering.preparar(X, not args.sem_centralizar)
    temas = carregar_temas(feedbacks) if (args.gabarito or args.detalhe) else None

    print(f"\nBase: {args.base} | Centralização: {'NÃO' if args.sem_centralizar else 'sim'}")
    cab = f"{'limiar':>7} {'grupos':>7} {'agrupados':>10} {'sem padrão':>11} {'maior':>6} {'silhouette':>11}"
    if temas:
        cab += f" {'ARI':>6} {'temas ok':>9}"
    print(cab)
    for l in varrer_limiares(X, np.arange(args.de, args.ate + 1e-9, args.passo), args.minimo):
        linha = (f"{l['limiar']:>7} {l['grupos']:>7} {l['agrupados']:>10} {l['sem_padrao']:>11} "
                 f"{l['maior_grupo']:>6} {str(l['silhouette']):>11}")
        if temas:
            av = avaliar_temas(temas, l["rotulos"])
            linha += f" {adjusted_rand_score(temas, l['rotulos']):>6.2f} {temas_recuperados(av):>6}/{len(av)}"
        print(linha)

    if args.detalhe is not None:
        rot = clustering.agrupar(X, args.detalhe, args.minimo)
        print(f"\nDetalhe no limiar {args.detalhe} (cobertura = % do tema no grupo dominante; "
              f"pureza = % do grupo que é desse tema):")
        for a in avaliar_temas(temas, rot):
            nome = "sem padrão" if a["grupo"] == -1 else f"P-{a['grupo'] + 1:02d}"
            print(f"   {a['tema']:<22} {a['relatos']:>2} relatos | {nome:<10} "
                  f"cobertura {a['cobertura']:.0%} pureza {a['pureza']:.0%}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

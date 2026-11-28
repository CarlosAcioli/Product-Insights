"""Gera a análise de produto (hipótese, recomendação, experimento, métrica) por padrão.

    python -m pipeline.run_analise                  # todos os padrões elegíveis
    python -m pipeline.run_analise --ids P-03       # só alguns
    python -m pipeline.run_analise --refazer        # ignora o cache
Precisa de: python -m pipeline.run_priorizacao (gera evidencias.json).
Opcional no .env: GEMINI_ANALISE_MODEL (modelo mais forte só para esta etapa).
"""
import argparse
import json
import sys

from pipeline import analise_ia, config
from pipeline.llm_client import ErroConfiguracao, criar_cliente


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="Análise de produto com IA.")
    ap.add_argument("--ids", nargs="+", help="padrao_id a analisar (ex.: P-03 P-01.1)")
    ap.add_argument("--refazer", action="store_true")
    args = ap.parse_args(argv)

    if not config.EVIDENCIAS_JSON.exists() or not config.PRIORIZACAO_JSON.exists():
        print("Arquivos não encontrados. Rode antes: python -m pipeline.run_priorizacao")
        return 2
    try:
        cliente = criar_cliente("GEMINI_ANALISE_MODEL")
    except ErroConfiguracao as e:
        print(f"Configuração incompleta: {e}")
        return 2

    priorizacao = json.loads(config.PRIORIZACAO_JSON.read_text(encoding="utf-8"))
    dossies = json.loads(config.EVIDENCIAS_JSON.read_text(encoding="utf-8"))
    ordem = [p["padrao_id"] for p in priorizacao["padroes"] if p["elegivel"]]  # na ordem do ranking
    if args.ids:
        ordem = [i for i in ordem if i in set(args.ids)]
    print(f"Modelo: {cliente.modelo} | Padrões a analisar: {len(ordem)}")

    registros = analise_ia.analisar_lote(cliente, [dossies[i] for i in ordem], usar_cache=not args.refazer)
    config.ANALISES_JSON.write_text(json.dumps(registros, ensure_ascii=False, indent=2), encoding="utf-8")
    print("\n" + analise_ia.resumo(registros))
    print(f"Salvo em: {config.ANALISES_JSON}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

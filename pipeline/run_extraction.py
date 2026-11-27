"""Executa a extração estruturada.

Exemplos (na raiz do projeto, com o ambiente virtual ativo):
    python -m pipeline.run_extraction --limite 5        # teste rápido
    python -m pipeline.run_extraction                   # todos os 100
    python -m pipeline.run_extraction --ids FB-001 FB-010
    python -m pipeline.run_extraction --refazer         # ignora o cache
"""
import argparse
import sys

from pipeline import config, extraction
from pipeline.llm_client import ErroConfiguracao, criar_cliente


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="Extração estruturada de feedbacks com IA.")
    ap.add_argument("--limite", type=int, help="processa apenas os N primeiros")
    ap.add_argument("--ids", nargs="+", help="processa apenas estes feedback_id")
    ap.add_argument("--refazer", action="store_true", help="ignora o cache")
    args = ap.parse_args(argv)

    try:
        cliente = criar_cliente()
    except ErroConfiguracao as e:
        print(f"Configuração incompleta: {e}")
        return 2

    todos = extraction.carregar_feedbacks()
    alvo = todos
    if args.ids:
        alvo = [f for f in todos if f["feedback_id"] in set(args.ids)]
    if args.limite:
        alvo = alvo[: args.limite]
    print(f"Modelo: {cliente.modelo} | Relatos a processar: {len(alvo)} de {len(todos)}")

    da_rodada = extraction.extrair_lote(cliente, alvo, usar_cache=not args.refazer)
    registros = extraction.consolidar(todos, cliente.modelo, config.CACHE_EXTRACAO_DIR, da_rodada)
    extraction.salvar_consolidado(registros)
    print(extraction.resumo(registros))
    print(f"\nSalvo em: {config.EXTRACOES_JSON}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

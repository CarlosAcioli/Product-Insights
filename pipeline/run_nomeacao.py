"""Nomeia os padrões do agrupamento (precisa de data/processed/agrupamento.json).

    python -m pipeline.run_agrupamento      # antes: gera o agrupamento (limiar escolhido)
    python -m pipeline.run_nomeacao         # depois: dá nome e checa a coerência de cada grupo
    python -m pipeline.run_nomeacao --refazer
Resultado: data/processed/padroes.json
"""
import argparse
import json
import sys

from pipeline import config, extraction, nomear_padroes
from pipeline.llm_client import ErroConfiguracao, criar_cliente


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="Nomeação dos padrões com IA.")
    ap.add_argument("--refazer", action="store_true", help="ignora o cache")
    args = ap.parse_args(argv)

    if not config.AGRUPAMENTO_JSON.exists():
        print("data/processed/agrupamento.json não encontrado. Rode antes: "
              "python -m pipeline.run_agrupamento")
        return 2
    try:
        cliente = criar_cliente()
    except ErroConfiguracao as e:
        print(f"Configuração incompleta: {e}")
        return 2

    agrupamento = json.loads(config.AGRUPAMENTO_JSON.read_text(encoding="utf-8"))
    textos = {f["feedback_id"]: f["texto"] for f in extraction.carregar_feedbacks()}
    grupos = agrupamento["grupos"]
    print(f"Modelo: {cliente.modelo} | Padrões a nomear: {len(grupos)}")

    padroes = nomear_padroes.nomear_lote(cliente, grupos, textos, usar_cache=not args.refazer)
    saida = {"parametros": agrupamento["parametros"], "padroes": padroes,
             "sem_padrao": agrupamento["sem_padrao"]}
    config.PADROES_JSON.write_text(json.dumps(saida, ensure_ascii=False, indent=2), encoding="utf-8")
    print("\n" + nomear_padroes.resumo(padroes))
    print(f"\nSalvo em: {config.PADROES_JSON}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

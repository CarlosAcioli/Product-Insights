"""Monta os padrões finais e calcula a prioridade (sem chamar IA).

    python -m pipeline.run_priorizacao
Entradas: data/processed/padroes.json, extracoes.json e o CSV de feedbacks.
Saída:    data/processed/priorizacao.json
"""
import json
import sys
from datetime import date

from pipeline import config, evidencias, extraction, padroes_finais, scoring, textos


def main() -> int:
    if not config.PADROES_JSON.exists():
        print("data/processed/padroes.json não encontrado. Rode antes: "
              "python -m pipeline.run_agrupamento e python -m pipeline.run_nomeacao")
        return 2
    padroes_json = json.loads(config.PADROES_JSON.read_text(encoding="utf-8"))
    feedbacks = extraction.carregar_feedbacks()
    fb_por_id = {f["feedback_id"]: f for f in feedbacks}
    extracoes = textos.carregar_extracoes()

    refinado = padroes_finais.refinar(padroes_json)
    for p in refinado["padroes"]:
        p["estatisticas"] = padroes_finais.estatisticas(p, fb_por_id, extracoes)
    data_ref = date.fromisoformat(max(f["data"] for f in feedbacks))
    ranking = scoring.pontuar(refinado["padroes"], data_ref)

    saida = {
        "data_referencia": data_ref.isoformat(),
        "dados_ficticios": True,
        "pesos": config.PESOS,
        "total_feedbacks": len(feedbacks),
        "total_usuarios": len({f["user_id"] for f in feedbacks}),
        "padroes": ranking,
        "sem_padrao": refinado["sem_padrao"],
    }
    elegiveis = [p for p in ranking if p["elegivel"]]
    parentes = evidencias.relacionados(elegiveis)
    dossies = {p["padrao_id"]: evidencias.montar_dossie(p, fb_por_id, extracoes, parentes[p["padrao_id"]])
               for p in elegiveis}
    config.EVIDENCIAS_JSON.write_text(json.dumps(dossies, ensure_ascii=False, indent=2), encoding="utf-8")
    config.PRIORIZACAO_JSON.write_text(json.dumps(saida, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"Referência de data: {data_ref} | pesos: {config.PESOS}\n")
    print(f"{'#':>2} {'padrão':<7} {'nome':<46} {'rel':>3} {'usr':>3} {'nota':>5} {'conf.':<6} "
          f"alcance sever. tend. etapa conf.")
    pos = 0
    for p in ranking:
        s = p["estatisticas"]
        if not p["elegivel"]:
            print(f"{'-':>2} {p['padrao_id']:<7} {p['nome'][:46]:<46} {s['total_feedbacks']:>3} "
                  f"{s['usuarios_distintos']:>3}   fora do ranking: {p['motivo_exclusao']}")
            continue
        pos += 1
        c = p["pontuacao"]["criterios"]
        print(f"{pos:>2} {p['padrao_id']:<7} {p['nome'][:46]:<46} {s['total_feedbacks']:>3} "
              f"{s['usuarios_distintos']:>3} {p['pontuacao']['total']:>5} {p['nivel_confianca']:<6} "
              f"{c['alcance']['contribuicao']:>7} {c['severidade']['contribuicao']:>6} "
              f"{c['tendencia']['contribuicao']:>5} {c['etapa']['contribuicao']:>5} "
              f"{c['confianca']['contribuicao']:>5}")
    print(f"\nRelatos sem padrão: {len(refinado['sem_padrao'])}")
    print(f"Salvo em: {config.PRIORIZACAO_JSON} e {config.EVIDENCIAS_JSON}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

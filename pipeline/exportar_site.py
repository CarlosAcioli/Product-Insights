"""Junta tudo que o site precisa em UM arquivo (dados.json e dados.js).

    python -m pipeline.exportar_site
Entradas: priorizacao.json, evidencias.json, analises.json (opcional) e o CSV de relatos.
Saída:    docs/data/dados.json e docs/data/dados.js (window.DADOS = ...).
O site é estático e só LÊ estes dados: nada de IA nem de chave de API em produção.
"""
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

from pipeline import config

DESCRICAO_CRITERIOS = {
    "alcance": "Quantos usuários distintos relataram o problema, em relação ao maior padrão.",
    "severidade": "Gravidade descrita nos relatos (baixa, média ou alta), não a quantidade deles.",
    "tendencia": "Se os relatos aumentaram nos últimos 45 dias em relação aos 45 anteriores.",
    "etapa": "Importância ilustrativa da etapa da jornada afetada (comissão pesa mais que suporte).",
    "confianca": "Qualidade das evidências: usuários, canais, coerência do padrão e extração.",
}
AVISO = ("Protótipo com dados FICTÍCIOS. Os padrões, hipóteses e experimentos não são problemas "
         "reais comprovados da YouShop. A decisão final é do profissional de Produto.")


def _ler(caminho: Path, padrao):
    return json.loads(caminho.read_text(encoding="utf-8")) if caminho.exists() else padrao


def montar_dados(priorizacao: dict, evidencias: dict, analises: list[dict], feedbacks: list[dict]) -> dict:
    analise_por_id = {a["padrao_id"]: a for a in analises}
    fb_por_id = {f["feedback_id"]: f for f in feedbacks}
    padrao_do_relato = {}
    padroes = []
    for p in priorizacao["padroes"]:
        for i in p["feedback_ids"]:
            padrao_do_relato[i] = p["padrao_id"]
        est = {k: v for k, v in p["estatisticas"].items() if k != "datas"}
        dossie = evidencias.get(p["padrao_id"])
        registro = analise_por_id.get(p["padrao_id"])
        padroes.append({
            "padrao_id": p["padrao_id"], "nome": p["nome"], "descricao": p["descricao"],
            "coerente": p["coerente"], "padrao_pai": p.get("padrao_pai"), "origem": p.get("origem"),
            "observacao": p.get("observacao"), "elegivel": p["elegivel"],
            "motivo_exclusao": p["motivo_exclusao"], "nivel_confianca": p["nivel_confianca"],
            "pontuacao": p["pontuacao"], "estatisticas": est,
            "relatos": dossie["relatos"] if dossie else [
                {k: fb_por_id[i][k] for k in ("feedback_id", "user_id", "persona", "canal", "data", "texto")}
                for i in sorted(p["feedback_ids"])],
            "contrapontos": dossie["contrapontos"] if dossie else [],
            "limitacoes_automaticas": dossie["limitacoes_automaticas"] if dossie else [],
            "padroes_relacionados": dossie["padroes_relacionados"] if dossie else [],
            "status_analise": registro["status_analise"] if registro else "nao_gerada",
            "analise": registro["analise"] if registro else None,
            "modelo_analise": registro["meta"]["modelo"] if registro else None,
        })
    sem_padrao = [{**s, "texto": fb_por_id[s["feedback_id"]]["texto"]} for s in priorizacao["sem_padrao"]]
    relatos = [{**{k: f[k] for k in ("feedback_id", "user_id", "persona", "canal", "data", "texto")},
                "padrao_id": padrao_do_relato.get(f["feedback_id"])} for f in feedbacks]
    return {
        "meta": {
            "dados_ficticios": True, "aviso": AVISO,
            "gerado_em": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "data_referencia": priorizacao["data_referencia"],
            "total_feedbacks": priorizacao["total_feedbacks"],
            "total_usuarios": priorizacao["total_usuarios"],
            "total_padroes": len(padroes),
            "total_padroes_priorizados": sum(1 for p in padroes if p["elegivel"]),
            "pesos": priorizacao["pesos"], "descricao_criterios": DESCRICAO_CRITERIOS,
            "importancia_etapas": config.ETAPA_PESO, "valor_severidade": config.SEVERIDADE_VALOR,
        },
        "padroes": padroes, "sem_padrao": sem_padrao, "relatos": relatos,
    }


def main() -> int:
    from pipeline import extraction  # import aqui: montar_dados() não depende de pydantic

    if not config.PRIORIZACAO_JSON.exists():
        print("Rode antes: python -m pipeline.run_priorizacao")
        return 2
    dados = montar_dados(
        json.loads(config.PRIORIZACAO_JSON.read_text(encoding="utf-8")),
        _ler(config.EVIDENCIAS_JSON, {}), _ler(config.ANALISES_JSON, []),
        extraction.carregar_feedbacks())
    config.SITE_DATA_DIR.mkdir(parents=True, exist_ok=True)
    texto = json.dumps(dados, ensure_ascii=False, indent=1)
    (config.SITE_DATA_DIR / "dados.json").write_text(texto, encoding="utf-8")
    (config.SITE_DATA_DIR / "dados.js").write_text(f"window.DADOS = {texto};\n", encoding="utf-8")
    sem = [p["padrao_id"] for p in dados["padroes"] if p["elegivel"] and p["status_analise"] != "ok"]
    print(f"Exportado: {dados['meta']['total_padroes']} padrões, {len(dados['relatos'])} relatos.")
    if sem:
        print(f"Atenção: sem análise validada: {', '.join(sem)} (o site mostrará 'análise não gerada').")
    print(f"Salvo em: {config.SITE_DATA_DIR}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

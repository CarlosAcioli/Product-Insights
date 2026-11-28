import json
import unittest

from pipeline import exportar_site

FBS = [{"feedback_id": f"FB-{i}", "user_id": f"U-{i}", "persona": "creator", "canal": "Ticket de suporte",
        "data": "2026-10-01", "texto": f"texto {i}", "dados_ficticios": "sim"} for i in range(1, 6)]


def padrao(pid, ids, elegivel=True):
    return {"padrao_id": pid, "nome": pid, "descricao": "d", "coerente": True, "padrao_pai": None,
            "origem": "original", "observacao": None, "feedback_ids": ids, "elegivel": elegivel,
            "motivo_exclusao": None if elegivel else "positivo", "nivel_confianca": "alta" if elegivel else None,
            "pontuacao": {"total": 70.0, "criterios": {}} if elegivel else None,
            "estatisticas": {"total_feedbacks": len(ids), "datas": ["2026-10-01"], "usuarios_distintos": len(ids)}}


PRIO = {"data_referencia": "2026-11-20", "total_feedbacks": 5, "total_usuarios": 5,
        "pesos": {"alcance": 1.0}, "sem_padrao": [{"feedback_id": "FB-5", "origem": "agrupamento"}],
        "padroes": [padrao("P-01", ["FB-1", "FB-2"]), padrao("P-02", ["FB-3", "FB-4"], elegivel=False)]}
DOSSIES = {"P-01": {"relatos": [{"feedback_id": "FB-1"}, {"feedback_id": "FB-2"}], "contrapontos": [],
                    "limitacoes_automaticas": ["x"], "padroes_relacionados": ["P-03"]}}
ANALISES = [{"padrao_id": "P-01", "status_analise": "ok", "analise": {"hipotese_produto": "h"},
             "meta": {"modelo": "m"}}]


class TestExportar(unittest.TestCase):
    def setUp(self):
        self.d = exportar_site.montar_dados(PRIO, DOSSIES, ANALISES, FBS)

    def test_meta_marca_dados_ficticios(self):
        self.assertTrue(self.d["meta"]["dados_ficticios"])
        self.assertIn("FICTÍCIOS", self.d["meta"]["aviso"])
        self.assertEqual(self.d["meta"]["total_padroes_priorizados"], 1)

    def test_padrao_elegivel_traz_analise_e_dossie(self):
        p = self.d["padroes"][0]
        self.assertEqual(p["status_analise"], "ok")
        self.assertEqual(p["padroes_relacionados"], ["P-03"])
        self.assertNotIn("datas", p["estatisticas"])

    def test_padrao_fora_do_ranking_continua_listado_sem_analise(self):
        p = self.d["padroes"][1]
        self.assertFalse(p["elegivel"])
        self.assertEqual(p["status_analise"], "nao_gerada")
        self.assertIsNone(p["analise"])
        self.assertEqual([r["feedback_id"] for r in p["relatos"]], ["FB-3", "FB-4"])

    def test_todo_relato_aparece_com_seu_padrao(self):
        mapa = {r["feedback_id"]: r["padrao_id"] for r in self.d["relatos"]}
        self.assertEqual(mapa["FB-1"], "P-01")
        self.assertEqual(mapa["FB-4"], "P-02")
        self.assertIsNone(mapa["FB-5"])
        self.assertEqual(len(mapa), 5)

    def test_sem_padrao_traz_o_texto(self):
        self.assertEqual(self.d["sem_padrao"][0]["texto"], "texto 5")

    def test_json_serializa(self):
        json.dumps(self.d, ensure_ascii=False)


if __name__ == "__main__":
    unittest.main()

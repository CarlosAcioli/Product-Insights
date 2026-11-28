import unittest
from datetime import date

from pipeline import config, padroes_finais, scoring


def padrao_json(pid, nome, ids, coerente, subtemas=()):
    return {"padrao_id": pid, "feedback_ids": ids,
            "nomeacao": {"nome": nome, "descricao": "d", "coerente": coerente, "observacao": None,
                         "subtemas": [{"descricao": d, "feedback_ids": i} for d, i in subtemas]}}


def ids(prefixo, n):
    return [f"{prefixo}-{i}" for i in range(n)]


class TestRefinar(unittest.TestCase):
    def test_divide_quando_dois_subtemas_grandes(self):
        a, b, c = ids("A", 10), ids("B", 6), ids("C", 2)
        g = padrao_json("P-01", "Comissão", a + b + c, False,
                        [("prazos", b), ("descontos", a), ("percentuais", c)])
        r = padroes_finais.refinar({"padroes": [g], "sem_padrao": []})
        self.assertEqual([p["padrao_id"] for p in r["padroes"]], ["P-01.1", "P-01.2"])
        self.assertEqual(r["padroes"][0]["nome"], "descontos")        # maior primeiro
        self.assertEqual(sorted(x["feedback_id"] for x in r["sem_padrao"]), sorted(c))

    def test_nao_divide_com_um_subtema_grande(self):
        g = padrao_json("P-04", "Positivos", ids("A", 7) + ids("B", 3), False,
                        [("gerais", ids("A", 7)), ("paineis", ids("B", 3))])
        r = padroes_finais.refinar({"padroes": [g], "sem_padrao": []})
        self.assertEqual([p["padrao_id"] for p in r["padroes"]], ["P-04"])

    def test_grupo_coerente_nao_e_dividido(self):
        g = padrao_json("P-03", "Links", ids("A", 12), True, [("x", ids("A", 6)), ("y", ids("A", 6))])
        r = padroes_finais.refinar({"padroes": [g], "sem_padrao": []})
        self.assertEqual(len(r["padroes"]), 1)

    def test_nada_se_perde(self):
        a, b = ids("A", 5), ids("B", 5)
        g = padrao_json("P-02", "Gestão", a + b + ["X-1"], False, [("a", a), ("b", b)])
        r = padroes_finais.refinar({"padroes": [g], "sem_padrao": ["S-1"]})
        todos = [i for p in r["padroes"] for i in p["feedback_ids"]] + [s["feedback_id"] for s in r["sem_padrao"]]
        self.assertEqual(sorted(todos), sorted(a + b + ["X-1", "S-1"]))

    def test_sem_nomeacao_mantem_o_padrao(self):
        g = {"padrao_id": "P-09", "feedback_ids": ids("A", 3), "nomeacao": None}
        r = padroes_finais.refinar({"padroes": [g], "sem_padrao": []})
        self.assertIn("sem nome validado", r["padroes"][0]["nome"])


def stats(usuarios=5, sev=None, tipos=None, etapas=None, datas=None, canais=None, total=8, ext=8):
    return {"total_feedbacks": total, "usuarios_distintos": usuarios,
            "severidade": sev or {"media": 4}, "tipo_relato": tipos or {"problema": 4},
            "etapa_jornada": etapas or {"comissao_e_pagamento": 4},
            "datas": datas or ["2026-11-10"] * 4, "canais": canais or {"a": 2, "b": 2, "c": 2},
            "com_extracao": ext}


REF = date(2026, 11, 20)


class TestScoring(unittest.TestCase):
    def test_pesos_somam_um(self):
        scoring.validar_pesos(config.PESOS)
        with self.assertRaises(ValueError):
            scoring.validar_pesos({**config.PESOS, "alcance": 0.9})
        self.assertAlmostEqual(sum(config.PESOS_CONFIANCA.values()), 1.0)

    def test_severidade_nao_depende_da_frequencia(self):
        poucos_graves = stats(sev={"alta": 2})
        muitos_leves = stats(sev={"baixa": 20})
        self.assertGreater(scoring.valor_severidade(poucos_graves)[0],
                           scoring.valor_severidade(muitos_leves)[0])

    def test_tendencia_crescente_estavel_e_queda(self):
        cresc = stats(datas=["2026-11-10"] * 8 + ["2026-09-01"])
        estavel = stats(datas=["2026-11-10"] * 3 + ["2026-09-25"] * 3)
        queda = stats(datas=["2026-11-10"] + ["2026-09-25"] * 8)
        vc, ve, vq = (scoring.valor_tendencia(s, REF)[0] for s in (cresc, estavel, queda))
        self.assertGreater(vc, ve)
        self.assertGreater(ve, vq)
        self.assertAlmostEqual(ve, 0.5, places=1)

    def test_valores_ficam_entre_0_e_1(self):
        s = stats(usuarios=50)
        for v in (scoring.valor_alcance(s, 10)[0], scoring.valor_severidade(s)[0],
                  scoring.valor_tendencia(s, REF)[0], scoring.valor_etapa(s)[0],
                  scoring.valor_confianca(s, True)[0]):
            self.assertTrue(0.0 <= v <= 1.0)

    def test_padrao_misto_tem_menos_confianca(self):
        s = stats()
        self.assertGreater(scoring.valor_confianca(s, True)[0], scoring.valor_confianca(s, False)[0])

    def test_pontuar_exclui_padrao_positivo_e_ordena(self):
        padroes = [
            {"padrao_id": "P-A", "nome": "A", "coerente": True, "estatisticas": stats(usuarios=3)},
            {"padrao_id": "P-B", "nome": "B", "coerente": True,
             "estatisticas": stats(usuarios=10, sev={"alta": 6}, datas=["2026-11-10"] * 8)},
            {"padrao_id": "P-C", "nome": "Positivos", "coerente": False,
             "estatisticas": stats(tipos={"elogio": 9, "sugestao": 2})},
        ]
        r = scoring.pontuar(padroes, REF)
        self.assertEqual([p["padrao_id"] for p in r], ["P-B", "P-A", "P-C"])
        self.assertFalse(r[2]["elegivel"])
        self.assertIsNone(r[2]["pontuacao"])
        crit = r[0]["pontuacao"]["criterios"]
        self.assertAlmostEqual(sum(c["contribuicao"] for c in crit.values()),
                               r[0]["pontuacao"]["total"], places=1)

    def test_pesos_alterados_mudam_o_ranking(self):
        a = {"padrao_id": "P-A", "nome": "A", "coerente": True,
             "estatisticas": stats(usuarios=10, sev={"baixa": 10})}
        b = {"padrao_id": "P-B", "nome": "B", "coerente": True,
             "estatisticas": stats(usuarios=3, sev={"alta": 3})}
        so_alcance = {"alcance": 1.0, "severidade": 0.0, "tendencia": 0.0, "etapa": 0.0, "confianca": 0.0}
        so_sever = {"alcance": 0.0, "severidade": 1.0, "tendencia": 0.0, "etapa": 0.0, "confianca": 0.0}
        self.assertEqual(scoring.pontuar([a, b], REF, so_alcance)[0]["padrao_id"], "P-A")
        self.assertEqual(scoring.pontuar([a, b], REF, so_sever)[0]["padrao_id"], "P-B")


class TestEstatisticas(unittest.TestCase):
    def test_conta_usuarios_distintos_e_extracao(self):
        fb = {f"FB-{i}": {"feedback_id": f"FB-{i}", "user_id": "U-1" if i < 2 else "U-2",
                          "persona": "creator", "canal": "Ticket de suporte", "data": f"2026-10-0{i + 1}"}
              for i in range(3)}
        extr = {"FB-0": {"extracao": {"tipo_relato": "problema", "severidade": "alta",
                                       "etapa_jornada": "suporte_e_atendimento"}}}
        p = {"feedback_ids": ["FB-0", "FB-1", "FB-2"]}
        s = padroes_finais.estatisticas(p, fb, extr)
        self.assertEqual(s["usuarios_distintos"], 2)
        self.assertEqual(s["com_extracao"], 1)
        self.assertEqual(s["data_inicio"], "2026-10-01")


if __name__ == "__main__":
    unittest.main()

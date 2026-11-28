import unittest

from pipeline import evidencias, scoring


def fb(i, user, persona="creator", canal="Ticket de suporte", data="2026-10-10"):
    return {"feedback_id": f"FB-{i}", "user_id": user, "persona": persona, "canal": canal,
            "data": data, "texto": f"texto {i}"}


def ext(tipo="problema", etapa="acompanhamento_de_desempenho", sev="media"):
    return {"extracao": {"tipo_relato": tipo, "etapa_jornada": etapa, "severidade": sev,
                         "problema_relatado": "p", "evidencias": ["x"]}}


def padrao(ids, **sobre):
    s = {"total_feedbacks": len(ids), "usuarios_distintos": 6, "personas": {"creator": len(ids)},
         "canais": {"a": 1, "b": 1, "c": 1}, "feedbacks_por_mes": {"2026-09": 3, "2026-10": 3},
         "etapa_jornada": {"acompanhamento_de_desempenho": len(ids)}, "com_extracao": len(ids),
         "severidade": {"media": len(ids)}, "tipo_relato": {"problema": len(ids)},
         "data_inicio": "2026-09-01", "data_fim": "2026-10-10", "datas": ["2026-10-10"] * len(ids)}
    s.update(sobre.pop("stats", {}))
    return {"padrao_id": "P-03", "nome": "N", "descricao": "D", "coerente": True,
            "feedback_ids": ids, "estatisticas": s, **sobre}


class TestContrapontos(unittest.TestCase):
    def setUp(self):
        self.fbs = {f"FB-{i}": fb(i, f"U-{i}") for i in range(1, 8)}
        self.extr = {f"FB-{i}": ext() for i in range(1, 5)}
        self.extr["FB-5"] = ext("elogio")                                  # mesma etapa
        self.extr["FB-6"] = ext("elogio", etapa="comissao_e_pagamento")    # etapa diferente
        self.extr["FB-7"] = ext("problema")                                # não é elogio
        self.p = padrao([f"FB-{i}" for i in range(1, 5)])

    def test_acha_so_elogio_da_mesma_etapa(self):
        self.assertEqual(evidencias.achar_contrapontos(self.p, self.fbs, self.extr), ["FB-5"])

    def test_persona_diferente_nao_conta(self):
        self.fbs["FB-5"]["persona"] = "marca"
        self.assertEqual(evidencias.achar_contrapontos(self.p, self.fbs, self.extr), [])

    def test_etapa_indefinida_nao_gera_contrapontos(self):
        self.p["estatisticas"]["etapa_jornada"] = {"outra_ou_indefinida": 4}
        self.assertEqual(evidencias.achar_contrapontos(self.p, self.fbs, self.extr), [])


class TestLimitacoes(unittest.TestCase):
    def test_sempre_avisa_que_a_base_e_ficticia(self):
        fbs = {f"FB-{i}": fb(i, f"U-{i}") for i in range(1, 5)}
        lim = evidencias.limitacoes_automaticas(padrao(list(fbs)), fbs, [])
        self.assertTrue(any("fictícia" in x for x in lim))

    def test_detecta_poucos_usuarios_canal_unico_e_usuario_dominante(self):
        fbs = {f"FB-{i}": fb(i, "U-1") for i in range(1, 5)}
        p = padrao(list(fbs), stats={"usuarios_distintos": 1, "canais": {"Ticket de suporte": 4}})
        texto = " ".join(evidencias.limitacoes_automaticas(p, fbs, []))
        self.assertIn("Poucos usuários", texto)
        self.assertIn("único canal", texto)
        self.assertIn("U-1 responde", texto)

    def test_detecta_concentracao_temporal(self):
        fbs = {f"FB-{i}": fb(i, f"U-{i}") for i in range(1, 7)}
        p = padrao(list(fbs), stats={"feedbacks_por_mes": {"2026-10": 6}})
        self.assertIn("concentrados em 2026-10", " ".join(evidencias.limitacoes_automaticas(p, fbs, [])))

    def test_menciona_contrapontos_e_padrao_misto(self):
        fbs = {f"FB-{i}": fb(i, f"U-{i}") for i in range(1, 5)}
        p = padrao(list(fbs), coerente=False)
        texto = " ".join(evidencias.limitacoes_automaticas(p, fbs, ["FB-9"]))
        self.assertIn("FB-9", texto)
        self.assertIn("misto", texto)


class TestDossie(unittest.TestCase):
    def test_id_inexistente_gera_erro(self):
        with self.assertRaises(ValueError):
            evidencias.montar_dossie(padrao(["FB-999"]), {}, {}, [])

    def test_dossie_separa_fatos_padrao_e_limitacoes(self):
        fbs = {f"FB-{i}": fb(i, f"U-{i}") for i in range(1, 5)}
        d = evidencias.montar_dossie(padrao(list(fbs)), fbs, {k: ext() for k in fbs}, ["P-08"])
        self.assertEqual(d["fatos"]["usuarios_distintos"], 6)
        self.assertIn("revisão humana", d["padrao"]["origem"])
        self.assertEqual(d["padroes_relacionados"], ["P-08"])
        self.assertEqual(len(d["relatos"]), 4)
        self.assertEqual(d["relatos"][0]["texto"], "texto 1")


class TestRelacionados(unittest.TestCase):
    def test_mesma_etapa_predominante(self):
        a = padrao(["FB-1"]); a["padrao_id"] = "P-03"
        b = padrao(["FB-2"]); b["padrao_id"] = "P-08"
        c = padrao(["FB-3"], stats={"etapa_jornada": {"comissao_e_pagamento": 1}}); c["padrao_id"] = "P-10"
        r = evidencias.relacionados([a, b, c])
        self.assertEqual(r["P-03"], ["P-08"])
        self.assertEqual(r["P-10"], [])


class TestNivelConfianca(unittest.TestCase):
    def test_limites_calibrados(self):
        self.assertEqual(scoring.nivel_confianca(0.95), "alta")
        self.assertEqual(scoring.nivel_confianca(0.85), "média")
        self.assertEqual(scoring.nivel_confianca(0.70), "baixa")


if __name__ == "__main__":
    unittest.main()

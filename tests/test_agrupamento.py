import tempfile
import unittest
from pathlib import Path

import numpy as np

from pipeline import clustering, embeddings


def blob(base, n, rng, ruido=0.02):
    v = np.tile(base, (n, 1)) + rng.normal(0, ruido, (n, len(base)))
    return embeddings.normalizar_linhas(v)


def base_vetor(i, dim=12):
    v = np.zeros(dim)
    v[i] = 1.0
    return v


class TestAgrupar(unittest.TestCase):
    def setUp(self):
        rng = np.random.default_rng(0)
        # grupo A (6), grupo B (4), grupo C (3), 2 isolados
        self.X = np.vstack([blob(base_vetor(0), 6, rng), blob(base_vetor(1), 4, rng),
                            blob(base_vetor(2), 3, rng),
                            base_vetor(3)[None, :], base_vetor(4)[None, :]])
        self.fb = [{"feedback_id": f"FB-{i + 1:03d}", "user_id": f"U-{i % 5:03d}",
                    "persona": "creator", "canal": "Ticket de suporte",
                    "data": f"2026-10-{i + 1:02d}", "texto": f"t{i}"}
                   for i in range(len(self.X))]

    def test_descobre_grupos_sem_fixar_quantidade(self):
        rot = clustering.agrupar(self.X, 0.3, 3)
        self.assertEqual(len(set(rot) - {-1}), 3)
        self.assertEqual(list(rot[-2:]), [-1, -1])      # isolados = sem padrão

    def test_renumera_por_tamanho(self):
        rot = clustering.agrupar(self.X, 0.3, 3)
        tam = [int((rot == r).sum()) for r in sorted(set(rot) - {-1})]
        self.assertEqual(tam, sorted(tam, reverse=True))
        self.assertEqual(tam[0], 6)

    def test_tamanho_minimo_descarta_grupo_pequeno(self):
        rot = clustering.agrupar(self.X, 0.3, 4)
        self.assertEqual(len(set(rot) - {-1}), 2)       # grupo C (3) vira sem padrão

    def test_resumo_conta_usuarios_distintos(self):
        rot = clustering.agrupar(self.X, 0.3, 3)
        res = clustering.resumir_grupos(self.fb, self.X, rot, min_usuarios=3)
        g = res["grupos"][0]
        self.assertEqual(g["total_feedbacks"], 6)
        self.assertEqual(g["usuarios_distintos"], 5)    # 6 relatos, 5 usuários
        self.assertTrue(set(g["representativos"]) <= set(g["feedback_ids"]))
        self.assertEqual(len(res["sem_padrao"]), 2 + 0)

    def test_aviso_poucos_usuarios(self):
        for f in self.fb:
            f["user_id"] = "U-001"
        rot = clustering.agrupar(self.X, 0.3, 3)
        res = clustering.resumir_grupos(self.fb, self.X, rot, min_usuarios=3)
        self.assertTrue(all(g["aviso_poucos_usuarios"] for g in res["grupos"]))


class EmbedderFalso:
    modelo, dimensao, task_type = "falso", None, "CLUSTERING"

    def __init__(self):
        self.chamadas = []

    def embutir(self, textos):
        self.chamadas.append(len(textos))
        return [[float(len(t)), 1.0, float(sum(map(ord, t)) % 7)] for t in textos]


class TestEmbeddings(unittest.TestCase):
    def setUp(self):
        self.cache = Path(tempfile.mkdtemp()) / "emb.json"
        self.fb = [{"texto": "a" * (i + 1)} for i in range(45)]

    def test_lotes_cache_e_normalizacao(self):
        emb = EmbedderFalso()
        X = embeddings.gerar_matriz(emb, self.fb, self.cache, lote=20, pausa=0,
                                    dormir=lambda s: None, log=lambda *_: None)
        self.assertEqual(emb.chamadas, [20, 20, 5])
        self.assertEqual(X.shape, (45, 3))
        self.assertTrue(np.allclose(np.linalg.norm(X, axis=1), 1.0))
        emb2 = EmbedderFalso()
        X2 = embeddings.gerar_matriz(emb2, self.fb, self.cache, lote=20, pausa=0,
                                     dormir=lambda s: None, log=lambda *_: None)
        self.assertEqual(emb2.chamadas, [])             # tudo veio do cache
        self.assertTrue(np.allclose(X, X2))

    def test_so_gera_o_que_falta(self):
        emb = EmbedderFalso()
        embeddings.gerar_matriz(emb, self.fb[:10], self.cache, lote=20, pausa=0,
                                dormir=lambda s: None, log=lambda *_: None)
        emb2 = EmbedderFalso()
        embeddings.gerar_matriz(emb2, self.fb, self.cache, lote=20, pausa=0,
                                dormir=lambda s: None, log=lambda *_: None)
        self.assertEqual(sum(emb2.chamadas), 35)




class TestCentralizar(unittest.TestCase):
    """Embeddings reais têm um componente comum enorme (mesmo domínio e idioma)."""

    def setUp(self):
        rng = np.random.default_rng(1)
        u = lambda v: v / np.linalg.norm(v)
        comum = u(rng.normal(size=64))
        temas = [u(rng.normal(size=64)) for _ in range(3)]
        self.X = np.array([u(comum * 4 + t + rng.normal(0, 0.15, 64))
                           for t in temas for _ in range(8)])

    def test_sem_centralizar_tudo_vira_um_grupo(self):
        rot = clustering.agrupar(clustering.preparar(self.X, False), 0.5, 3)
        self.assertEqual(len(set(rot) - {-1}), 1)

    def test_centralizado_separa_os_temas(self):
        rot = clustering.agrupar(clustering.preparar(self.X, True), 0.8, 3)
        self.assertEqual(len(set(rot) - {-1}), 3)

    def test_preparar_mantem_vetores_unitarios(self):
        Xc = clustering.preparar(self.X, True)
        self.assertTrue(np.allclose(np.linalg.norm(Xc, axis=1), 1.0))


class TestMetricasDoGrupo(unittest.TestCase):
    def test_similaridade_media_pares(self):
        iguais = embeddings.normalizar_linhas(np.ones((4, 5)))
        self.assertAlmostEqual(clustering.similaridade_media_pares(iguais), 1.0)
        ortogonais = np.eye(4)
        self.assertAlmostEqual(clustering.similaridade_media_pares(ortogonais), 0.0)

    def test_composicao_usa_a_extracao(self):
        X = np.vstack([base_vetor(0)] * 3)
        fb = [{"feedback_id": f"FB-{i}", "user_id": f"U-{i}", "persona": "creator",
               "canal": "Ticket de suporte", "data": "2026-10-01", "texto": "t"} for i in range(3)]
        extr = {
            "FB-0": {"extracao": {"tipo_relato": "problema", "severidade": "alta", "etapa_jornada": "suporte_e_atendimento"}},
            "FB-1": {"extracao": {"tipo_relato": "problema", "severidade": "media", "etapa_jornada": "suporte_e_atendimento"}},
            "FB-2": {"extracao": None},
        }
        res = clustering.resumir_grupos(fb, X, np.array([0, 0, 0]), extracoes=extr)
        comp = res["grupos"][0]["composicao"]
        self.assertEqual(comp["tipo_relato"], {"problema": 2})
        self.assertEqual(comp["sem_extracao"], 1)

    def test_sem_extracoes_nao_gera_composicao(self):
        X = np.vstack([base_vetor(0)] * 3)
        fb = [{"feedback_id": f"FB-{i}", "user_id": f"U-{i}", "persona": "creator",
               "canal": "x", "data": "2026-10-01", "texto": "t"} for i in range(3)]
        res = clustering.resumir_grupos(fb, X, np.array([0, 0, 0]))
        self.assertNotIn("composicao", res["grupos"][0])




class TestParesProximos(unittest.TestCase):
    def test_acha_o_par_mais_parecido(self):
        a = base_vetor(0)
        b = embeddings.normalizar_linhas((base_vetor(0) + 0.3 * base_vetor(1))[None, :])[0]
        c = base_vetor(5)
        X = np.vstack([[a] * 3, [b] * 3, [c] * 3])
        rot = np.array([0, 0, 0, 1, 1, 1, 2, 2, 2])
        pares = clustering.pares_mais_proximos(X, rot, k=3)
        self.assertEqual(pares[0][:2], ("P-01", "P-02"))
        self.assertGreater(pares[0][2], pares[1][2])


if __name__ == "__main__":
    unittest.main()

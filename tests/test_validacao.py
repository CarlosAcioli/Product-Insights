import unittest

from pipeline.llm_client import ErroLLM, com_retry
from pipeline.validacao import comparar_persona, normalizar, validar_evidencias

TEXTO = "Não sei se meu link está funcionando. Postei ontem e não aparece nada."


class TestEvidencias(unittest.TestCase):
    def test_trecho_literal_ok(self):
        self.assertEqual(validar_evidencias(TEXTO, ["Não sei se meu link está funcionando"]), [])

    def test_ignora_caixa_espacos_e_aspas(self):
        self.assertEqual(validar_evidencias(TEXTO, ['"POSTEI  ontem"']), [])

    def test_trecho_inventado_falha(self):
        self.assertTrue(validar_evidencias(TEXTO, ["O link do Instagram não abre"]))

    def test_reticencias_falham(self):
        self.assertTrue(validar_evidencias(TEXTO, ["Não sei se meu link... aparece nada"]))

    def test_lista_vazia_falha(self):
        self.assertTrue(validar_evidencias(TEXTO, []))

    def test_normalizar(self):
        self.assertEqual(normalizar("  “Olá   MUNDO” "), "olá mundo")


class TestPersona(unittest.TestCase):
    def test_indefinida_nao_avisa(self):
        self.assertIsNone(comparar_persona("creator", "indefinida"))

    def test_igual_nao_avisa(self):
        self.assertIsNone(comparar_persona("marca", "marca"))

    def test_diferente_avisa(self):
        self.assertIn("difere", comparar_persona("creator", "marca"))


class _ErroHTTP(Exception):
    def __init__(self, code):
        super().__init__(f"http {code}")
        self.code = code


class TestRetry(unittest.TestCase):
    def test_transitorio_tenta_de_novo(self):
        chamadas, esperas = [], []

        def f():
            chamadas.append(1)
            if len(chamadas) < 3:
                raise _ErroHTTP(429)
            return "ok"

        self.assertEqual(com_retry(f, 4, 1, dormir=esperas.append), "ok")
        self.assertEqual(esperas, [1, 2])

    def test_erro_permanente_nao_repete(self):
        chamadas = []

        def f():
            chamadas.append(1)
            raise _ErroHTTP(403)

        with self.assertRaises(ErroLLM):
            com_retry(f, 4, 1, dormir=lambda s: None)
        self.assertEqual(len(chamadas), 1)

    def test_esgota_tentativas(self):
        with self.assertRaises(ErroLLM):
            com_retry(lambda: (_ for _ in ()).throw(_ErroHTTP(503)), 3, 0, dormir=lambda s: None)




class TestNomeacaoIds(unittest.TestCase):
    GRUPO = {"FB-001", "FB-002", "FB-003"}

    def test_ids_do_grupo_ok(self):
        from pipeline.validacao import validar_nomeacao
        self.assertEqual(validar_nomeacao(self.GRUPO, "Nome", [["FB-001"], ["FB-002", "FB-003"]]), [])

    def test_id_inventado_falha(self):
        from pipeline.validacao import validar_nomeacao
        self.assertTrue(validar_nomeacao(self.GRUPO, "Nome", [["FB-999"]]))

    def test_id_repetido_entre_subtemas_falha(self):
        from pipeline.validacao import validar_nomeacao
        self.assertTrue(validar_nomeacao(self.GRUPO, "Nome", [["FB-001"], ["FB-001"]]))

    def test_nome_vazio_falha(self):
        from pipeline.validacao import validar_nomeacao
        self.assertTrue(validar_nomeacao(self.GRUPO, "  ", []))




class TestAnalise(unittest.TestCase):
    TEXTOS = {"FB-1": "Não sei se meu link está funcionando.", "FB-2": "O painel mostra 0 cliques."}

    def _validar(self, evid, acionaveis=("Adicionar contador de cliques no card de cada link",),
                 causas=("O dado pode demorar a atualizar",)):
        from pipeline.validacao import validar_analise
        return validar_analise(self.TEXTOS, evid, list(acionaveis), list(causas))

    def test_analise_valida(self):
        self.assertEqual(self._validar([("FB-1", "meu link está funcionando"),
                                        ("FB-2", "painel mostra 0 cliques")]), [])

    def test_id_fora_do_padrao(self):
        self.assertTrue(self._validar([("FB-9", "x"), ("FB-1", "meu link")]))

    def test_trecho_inventado(self):
        self.assertTrue(self._validar([("FB-1", "o link do TikTok quebrou"), ("FB-2", "painel")]))

    def test_exige_dois_relatos_diferentes(self):
        self.assertTrue(self._validar([("FB-1", "meu link"), ("FB-1", "não sei se")]))

    def test_recomendacao_generica(self):
        erros = self._validar([("FB-1", "meu link"), ("FB-2", "painel")],
                              acionaveis=("Melhorar a experiência do usuário no painel",))
        self.assertTrue(any("genérico" in e.lower() for e in erros))

    def test_causa_como_certeza(self):
        erros = self._validar([("FB-1", "meu link"), ("FB-2", "painel")],
                              causas=("O problema é causado por falha no rastreamento",))
        self.assertTrue(any("hipótese" in e for e in erros))


class _Erro429(Exception):
    code = 429


class TestCota(unittest.TestCase):
    def test_cota_diaria_falha_na_hora_sem_repetir(self):
        from pipeline.llm_client import ErroCota, com_retry
        chamadas = []

        def f():
            chamadas.append(1)
            raise _Erro429("429 RESOURCE_EXHAUSTED quotaId: GenerateRequestsPerDayPerProjectPerModel-FreeTier "
                           "'retryDelay': '57955s'")

        with self.assertRaises(ErroCota) as ctx:
            com_retry(f, 4, 1, dormir=lambda s: None)
        self.assertEqual(len(chamadas), 1)
        self.assertIn("16 h", str(ctx.exception))

    def test_429_curto_continua_sendo_repetido(self):
        from pipeline.llm_client import com_retry
        chamadas = []

        def f():
            chamadas.append(1)
            if len(chamadas) < 3:
                raise _Erro429("429 per minute 'retryDelay': '20s'")
            return "ok"

        self.assertEqual(com_retry(f, 4, 0, dormir=lambda s: None), "ok")

    def test_erro_de_cota_e_um_erro_llm(self):
        from pipeline.llm_client import ErroCota, ErroLLM
        self.assertTrue(issubclass(ErroCota, ErroLLM))


if __name__ == "__main__":
    unittest.main()

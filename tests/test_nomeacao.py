"""Testes da nomeação com cliente falso. Exigem pydantic; sem ele, são ignorados."""
import json
import tempfile
import unittest
from pathlib import Path

try:
    import pydantic  # noqa: F401
    TEM_PYDANTIC = True
except ImportError:
    TEM_PYDANTIC = False

from pipeline.llm_client import ErroLLM

GRUPO = {"padrao_id": "P-01", "total_feedbacks": 3, "feedback_ids": ["FB-001", "FB-002", "FB-003"]}
TEXTOS = {"FB-001": "Não sei se meu link funciona.", "FB-002": "Painel zerado.",
          "FB-003": "Não vejo cliques."}


def resposta(**sobre):
    base = {"nome": "Creators sem clareza sobre o desempenho dos links",
            "descricao": "Creators dizem não saber se seus links geram cliques.",
            "coerente": True, "subtemas": [], "observacao": None}
    base.update(sobre)
    return json.dumps(base, ensure_ascii=False)


class Falso:
    modelo = "modelo-falso"

    def __init__(self, respostas):
        self.respostas, self.chamadas = list(respostas), 0

    def gerar_json(self, sistema, prompt, schema):
        self.chamadas += 1
        r = self.respostas.pop(0)
        if isinstance(r, Exception):
            raise r
        return r


@unittest.skipUnless(TEM_PYDANTIC, "pydantic não instalado")
class TestNomeacao(unittest.TestCase):
    def setUp(self):
        from pipeline import nomear_padroes
        self.n = nomear_padroes
        self.tmp = Path(tempfile.mkdtemp())

    def test_caminho_feliz(self):
        reg, cache = self.n.nomear_um(Falso([resposta()]), GRUPO, TEXTOS, self.tmp)
        self.assertEqual(reg["status_nomeacao"], "ok")
        self.assertFalse(cache)
        self.assertEqual(reg["padrao_id"], "P-01")          # dados do grupo preservados

    def test_id_inventado_no_subtema_gera_nova_tentativa(self):
        ruim = resposta(coerente=False, subtemas=[{"descricao": "x", "feedback_ids": ["FB-999"]}])
        bom = resposta(coerente=False, subtemas=[{"descricao": "x", "feedback_ids": ["FB-001"]}])
        cli = Falso([ruim, bom])
        reg, _ = self.n.nomear_um(cli, GRUPO, TEXTOS, self.tmp)
        self.assertEqual(reg["status_nomeacao"], "ok")
        self.assertEqual(cli.chamadas, 2)

    def test_id_inventado_persistente_marca_revisar(self):
        ruim = resposta(subtemas=[{"descricao": "x", "feedback_ids": ["FB-999"]}])
        reg, _ = self.n.nomear_um(Falso([ruim, ruim]), GRUPO, TEXTOS, self.tmp)
        self.assertEqual(reg["status_nomeacao"], "revisar")
        self.assertIsNone(reg["nomeacao"])

    def test_json_invalido_marca_revisar(self):
        reg, _ = self.n.nomear_um(Falso(["não é json", "{}"]), GRUPO, TEXTOS, self.tmp)
        self.assertEqual(reg["status_nomeacao"], "revisar")

    def test_erro_de_api_nao_vai_para_cache(self):
        reg, _ = self.n.nomear_um(Falso([ErroLLM("503")]), GRUPO, TEXTOS, self.tmp)
        self.assertEqual(reg["status_nomeacao"], "erro_api")
        self.assertFalse(list(self.tmp.glob("*.json")))

    def test_segunda_chamada_usa_cache(self):
        cli = Falso([resposta()])
        self.n.nomear_um(cli, GRUPO, TEXTOS, self.tmp)
        _, do_cache = self.n.nomear_um(cli, GRUPO, TEXTOS, self.tmp)
        self.assertTrue(do_cache)
        self.assertEqual(cli.chamadas, 1)

    def test_mudar_um_texto_invalida_o_cache(self):
        cli = Falso([resposta(), resposta()])
        self.n.nomear_um(cli, GRUPO, TEXTOS, self.tmp)
        outros = {**TEXTOS, "FB-002": "Outro texto."}
        _, do_cache = self.n.nomear_um(cli, GRUPO, outros, self.tmp)
        self.assertFalse(do_cache)

    def test_lote_para_apos_erros_seguidos(self):
        grupos = [{**GRUPO, "padrao_id": f"P-{i:02d}"} for i in range(1, 6)]
        cli = Falso([ErroLLM("x")] * 5)
        res = self.n.nomear_lote(cli, grupos, TEXTOS, self.tmp, pausa=0,
                                 dormir=lambda s: None, log=lambda *_: None)
        self.assertEqual(len(res), 3)


if __name__ == "__main__":
    unittest.main()

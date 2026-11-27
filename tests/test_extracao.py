"""Testes da extração com um 'cliente falso' (sem chamar a API).
Exigem pydantic instalado; sem ele, são ignorados."""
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

FB = {"feedback_id": "FB-001", "user_id": "U-001", "persona": "creator",
      "canal": "Ticket de suporte", "data": "2026-09-14",
      "texto": "Não sei se as pessoas estão clicando no meu link."}


def resposta(**sobre):
    base = {
        "tipo_relato": "duvida", "persona": "creator",
        "etapa_jornada": "acompanhamento_de_desempenho",
        "problema_relatado": "Creator não sabe se há cliques no link.",
        "dor": "Incerteza sobre o alcance da divulgação.",
        "severidade": "baixa", "justificativa_severidade": None,
        "impacto_possivel": None,
        "evidencias": ["Não sei se as pessoas estão clicando no meu link"],
    }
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
class TestExtracao(unittest.TestCase):
    def setUp(self):
        from pipeline import extraction
        self.ex = extraction
        self.tmp = Path(tempfile.mkdtemp())

    def test_caminho_feliz(self):
        reg, cache = self.ex.extrair_um(Falso([resposta()]), FB, self.tmp)
        self.assertEqual(reg["status"], "ok")
        self.assertFalse(cache)

    def test_evidencia_inventada_gera_nova_tentativa(self):
        ruim = resposta(evidencias=["O link do TikTok não abre"])
        cli = Falso([ruim, resposta()])
        reg, _ = self.ex.extrair_um(cli, FB, self.tmp)
        self.assertEqual(reg["status"], "ok")
        self.assertEqual(cli.chamadas, 2)

    def test_falha_repetida_marca_revisar(self):
        ruim = resposta(evidencias=["trecho inventado"])
        reg, _ = self.ex.extrair_um(Falso([ruim, ruim]), FB, self.tmp)
        self.assertEqual(reg["status"], "revisar")
        self.assertIsNone(reg["extracao"])

    def test_json_invalido_marca_revisar(self):
        reg, _ = self.ex.extrair_um(Falso(["isto não é json", "{}"]), FB, self.tmp)
        self.assertEqual(reg["status"], "revisar")

    def test_erro_de_api_nao_vai_para_cache(self):
        reg, _ = self.ex.extrair_um(Falso([ErroLLM("fora do ar")]), FB, self.tmp)
        self.assertEqual(reg["status"], "erro_api")
        self.assertFalse(list(self.tmp.glob("*.json")))

    def test_segunda_chamada_usa_cache(self):
        cli = Falso([resposta()])
        self.ex.extrair_um(cli, FB, self.tmp)
        reg, do_cache = self.ex.extrair_um(cli, FB, self.tmp)
        self.assertTrue(do_cache)
        self.assertEqual(cli.chamadas, 1)

    def test_persona_diferente_vira_alerta(self):
        reg, _ = self.ex.extrair_um(Falso([resposta(persona="marca")]), FB, self.tmp)
        self.assertEqual(reg["status"], "alerta")

    def test_problema_sem_descricao_e_rejeitado(self):
        ruim = resposta(problema_relatado=None)
        reg, _ = self.ex.extrair_um(Falso([ruim, ruim]), FB, self.tmp)
        self.assertEqual(reg["status"], "revisar")

    def test_elogio_exige_severidade_nao_aplicavel(self):
        ruim = resposta(tipo_relato="elogio", problema_relatado=None, severidade="baixa")
        reg, _ = self.ex.extrair_um(Falso([ruim, ruim]), FB, self.tmp)
        self.assertEqual(reg["status"], "revisar")


if __name__ == "__main__":
    unittest.main()

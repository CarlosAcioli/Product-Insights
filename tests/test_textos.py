import json
import tempfile
import unittest
from pathlib import Path

from pipeline import textos

FB = [{"feedback_id": "FB-001", "texto": "Não sei se as pessoas estão clicando no meu link."},
      {"feedback_id": "FB-002", "texto": "Adorei a plataforma!"},
      {"feedback_id": "FB-003", "texto": "Texto sem extração."}]
EXT = {
    "FB-001": {"extracao": {"problema_relatado": "Creator não sabe se há cliques no link."}},
    "FB-002": {"extracao": {"problema_relatado": None}},   # elogio
    "FB-003": {"extracao": None},                          # extração falhou
}


class TestTextos(unittest.TestCase):
    def test_modo_original_nao_muda_nada(self):
        base = textos.preparar_textos(FB, "original", EXT)
        self.assertEqual([b["texto"] for b in base], [f["texto"] for f in FB])

    def test_modo_problema_usa_descricao_extraida(self):
        base = textos.preparar_textos(FB, "problema", EXT)
        self.assertEqual(base[0]["texto"], "Creator não sabe se há cliques no link.")
        self.assertEqual(base[0]["_origem"], "extraido")

    def test_volta_ao_original_quando_nao_ha_problema_ou_extracao(self):
        base = textos.preparar_textos(FB, "problema", EXT)
        self.assertEqual(base[1]["texto"], FB[1]["texto"])
        self.assertEqual(base[2]["texto"], FB[2]["texto"])
        self.assertEqual({b["_origem"] for b in base[1:]}, {"original"})

    def test_nao_altera_a_lista_original(self):
        textos.preparar_textos(FB, "problema", EXT)
        self.assertNotIn("_origem", FB[0])
        self.assertTrue(FB[0]["texto"].startswith("Não sei"))

    def test_modo_invalido(self):
        with self.assertRaises(ValueError):
            textos.preparar_textos(FB, "xyz", EXT)

    def test_carregar_extracoes_arquivo_ausente(self):
        self.assertEqual(textos.carregar_extracoes(Path(tempfile.mkdtemp()) / "nao.json"), {})

    def test_carregar_extracoes_indexa_por_id(self):
        arq = Path(tempfile.mkdtemp()) / "e.json"
        arq.write_text(json.dumps([{"feedback_id": "FB-009", "extracao": None}]), encoding="utf-8")
        self.assertIn("FB-009", textos.carregar_extracoes(arq))

    def test_resumo(self):
        base = textos.preparar_textos(FB, "problema", EXT)
        self.assertIn("1 relatos pela descrição extraída", textos.resumo_base(base))


if __name__ == "__main__":
    unittest.main()

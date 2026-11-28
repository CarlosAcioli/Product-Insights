"""Testes da análise com cliente falso. Exigem pydantic; sem ele, são ignorados."""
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

DOSSIE = {
    "padrao_id": "P-03",
    "padrao": {"nome": "Links sem clareza", "descricao": "d", "origem": "IA"},
    "fatos": {"total_feedbacks": 2, "usuarios_distintos": 2, "periodo": ["2026-10-01", "2026-10-02"],
              "personas": {"creator": 2}, "canais": {"Ticket de suporte": 2},
              "severidade": {"baixa": 2}, "tipo_relato": {"duvida": 2}},
    "relatos": [
        {"feedback_id": "FB-1", "persona": "creator", "canal": "Ticket de suporte", "data": "2026-10-01",
         "texto": "Não sei se meu link está funcionando."},
        {"feedback_id": "FB-2", "persona": "creator", "canal": "Ticket de suporte", "data": "2026-10-02",
         "texto": "O painel mostra 0 cliques."}],
    "contrapontos": [],
    "limitacoes_automaticas": ["Base fictícia."],
}


def resposta(**sobre):
    base = {
        "resumo_problema": "Creators não sabem se os links geram cliques.",
        "evidencias": [{"feedback_id": "FB-1", "trecho": "meu link está funcionando"},
                       {"feedback_id": "FB-2", "trecho": "O painel mostra 0 cliques"}],
        "possiveis_causas": ["O painel pode não deixar claro quando os dados são atualizados."],
        "hipotese_produto": "Acreditamos que mostrar o contador de cliques em cada link vai reduzir a dúvida, "
                            "porque os relatos pedem esse dado.",
        "recomendacao": "Exibir, no card de cada link do painel do creator, cliques e horário da última atualização.",
        "experimento": {"tipo": "teste A/B", "descricao": "Metade dos creators vê o contador no card do link.",
                        "publico": "Creators ativos", "duracao_sugerida": "3 semanas",
                        "criterio_de_decisao": "Queda nos chamados sobre o tema versus o grupo de controle."},
        "metrica_sucesso": {"nome": "Chamados sobre cliques", "definicao": "Chamados por creator ativo por semana",
                            "direcao": "reduzir", "observacao_baseline": "Valor atual desconhecido; medir antes."},
        "limitacoes": ["Base fictícia."],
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
class TestAnalise(unittest.TestCase):
    def setUp(self):
        from pipeline import analise_ia
        self.a = analise_ia
        self.tmp = Path(tempfile.mkdtemp())

    def test_caminho_feliz(self):
        reg, cache = self.a.analisar_um(Falso([resposta()]), DOSSIE, self.tmp)
        self.assertEqual(reg["status_analise"], "ok")
        self.assertFalse(cache)

    def test_evidencia_inventada_gera_nova_tentativa(self):
        ruim = resposta(evidencias=[{"feedback_id": "FB-1", "trecho": "o TikTok quebrou"},
                                    {"feedback_id": "FB-2", "trecho": "O painel mostra 0 cliques"}])
        cli = Falso([ruim, resposta()])
        reg, _ = self.a.analisar_um(cli, DOSSIE, self.tmp)
        self.assertEqual(reg["status_analise"], "ok")
        self.assertEqual(cli.chamadas, 2)

    def test_recomendacao_generica_marca_revisar(self):
        ruim = resposta(recomendacao="Melhorar a experiência do usuário.")
        reg, _ = self.a.analisar_um(Falso([ruim, ruim]), DOSSIE, self.tmp)
        self.assertEqual(reg["status_analise"], "revisar")
        self.assertIsNone(reg["analise"])

    def test_erro_de_api_nao_vai_para_cache(self):
        reg, _ = self.a.analisar_um(Falso([ErroLLM("503")]), DOSSIE, self.tmp)
        self.assertEqual(reg["status_analise"], "erro_api")
        self.assertFalse(list(self.tmp.glob("*.json")))

    def test_cache(self):
        cli = Falso([resposta()])
        self.a.analisar_um(cli, DOSSIE, self.tmp)
        _, do_cache = self.a.analisar_um(cli, DOSSIE, self.tmp)
        self.assertTrue(do_cache)
        self.assertEqual(cli.chamadas, 1)

    def test_prompt_traz_fatos_e_ids(self):
        p = self.a.montar_prompt(DOSSIE)
        self.assertIn("[FB-1]", p)
        self.assertIn("FATOS CALCULADOS", p)


if __name__ == "__main__":
    unittest.main()

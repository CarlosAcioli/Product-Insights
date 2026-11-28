"""Etapa 6: análise de produto com IA para cada padrão priorizado.

A IA recebe o dossiê (fatos calculados em código + relatos com IDs + contrapontos +
limitações) e devolve causas possíveis, hipótese, recomendação, experimento, métrica e
limitações. Em código validamos a estrutura, que cada evidência citada seja um trecho
literal de um relato DO PADRÃO, que a recomendação não seja genérica e que nenhuma causa
seja apresentada como comprovada. A decisão final continua sendo de quem é de Produto.
"""
import hashlib
import json
import time
from datetime import datetime, timezone
from pathlib import Path

from pydantic import ValidationError

from pipeline import config
from pipeline.llm_client import ErroLLM
from pipeline.schemas import AnaliseProduto
from pipeline.validacao import validar_analise

SISTEMA = """Você é um(a) analista sênior de produto. Recebe UM padrão de feedbacks de usuários da plataforma \
YouShop (marcas e produtores cadastram produtos e definem a comissão; creators se inscrevem, recebem um link \
rastreável, divulgam e recebem comissão pelas vendas). Os relatos são FICTÍCIOS e o objetivo é demonstrar \
um método. Você deve propor uma análise para apoiar a decisão de quem é de Produto.

REGRAS:
1. Trabalhe SOMENTE com o dossiê recebido. Não invente fatos, números, métricas atuais, taxas de conversão ou \
características do sistema que não estejam nos relatos. Use apenas os números da seção FATOS CALCULADOS.
2. 'possiveis_causas' são HIPÓTESES a investigar. Escreva-as no condicional ('pode', 'possivelmente', 'talvez'). \
Nunca afirme que algo é a causa, e não conclua falha técnica (de rastreamento, de sistema etc.) a partir dos relatos.
3. 'evidencias': de 2 a 6 itens, cada um com o ID de um relato DO PADRÃO e um trecho copiado LITERALMENTE desse \
relato (sem alterar palavras, sem reticências). Não cite relatos fora do padrão nem os contrapontos.
4. 'hipotese_produto': no formato 'Acreditamos que [mudança] para [quem] vai [resultado esperado], porque [motivo \
ligado às evidências]'.
5. 'recomendacao': específica e testável: diga O QUE muda, ONDE no produto e PARA QUEM. Proibido ser genérica \
(por exemplo, 'melhorar a experiência do usuário').
6. 'experimento': tipo, descrição, público, duração sugerida e critério de decisão (o que valida ou descarta a \
hipótese). Prefira o experimento mais barato que dê uma resposta.
7. 'metrica_sucesso': nome, definição verificável e direção. Em 'observacao_baseline', diga que o valor atual NÃO \
é conhecido pelos relatos e precisa ser medido antes do experimento. Não invente metas numéricas.
8. 'limitacoes': inclua o que precisa de validação humana, considere as LIMITAÇÕES JÁ IDENTIFICADAS e os \
CONTRAPONTOS (relatos positivos sobre a mesma etapa) e acrescente outras se houver.
9. Escreva em português do Brasil, de forma objetiva."""


def montar_prompt(dossie: dict, erros: list[str] | None = None) -> str:
    f = dossie["fatos"]
    linhas = [
        f"Padrão {dossie['padrao_id']}: {dossie['padrao']['nome']}",
        f"Descrição (sugerida por IA, a validar): {dossie['padrao']['descricao']}",
        "",
        "FATOS CALCULADOS (não altere nem invente outros números):",
        f"- {f['total_feedbacks']} relatos de {f['usuarios_distintos']} usuários distintos, "
        f"de {f['periodo'][0]} a {f['periodo'][1]}",
        f"- Personas: {f['personas']}",
        f"- Canais: {f['canais']}",
        f"- Severidade relatada: {f['severidade']}",
        f"- Tipos de relato: {f['tipo_relato']}",
        "",
        "RELATOS DO PADRÃO:",
    ]
    for r in dossie["relatos"]:
        linhas.append(f"[{r['feedback_id']}] ({r['persona']}, {r['canal']}, {r['data']}) {r['texto']}")
    if dossie["contrapontos"]:
        linhas += ["", "CONTRAPONTOS (positivos sobre a mesma etapa; NÃO fazem parte do padrão):"]
        for r in dossie["contrapontos"]:
            linhas.append(f"[{r['feedback_id']}] ({r['persona']}) {r['texto']}")
    linhas += ["", "LIMITAÇÕES JÁ IDENTIFICADAS EM CÓDIGO:"]
    linhas += [f"- {x}" for x in dossie["limitacoes_automaticas"]]
    prompt = "\n".join(linhas)
    if erros:
        prompt += ("\n\nSua resposta anterior foi rejeitada pelos motivos abaixo. "
                   "Corrija e responda novamente:\n" + "\n".join(f"- {e}" for e in erros))
    return prompt


def chave_cache(dossie: dict, modelo: str) -> str:
    conteudo = json.dumps([(r["feedback_id"], r["texto"]) for r in dossie["relatos"]]
                          + [(r["feedback_id"], r["texto"]) for r in dossie["contrapontos"]],
                          ensure_ascii=False)
    base = f"{config.VERSAO_PROMPT_ANALISE}|{modelo}|{dossie['padrao']['nome']}|{conteudo}"
    return hashlib.sha256(base.encode("utf-8")).hexdigest()[:16]


def _ler_cache(cache_dir: Path, pid: str, chave: str) -> dict | None:
    arq = cache_dir / f"{pid}.json"
    if not arq.exists():
        return None
    try:
        reg = json.loads(arq.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return None
    return reg if reg.get("meta", {}).get("chave") == chave else None


def analisar_um(cliente, dossie: dict, cache_dir: Path = config.CACHE_ANALISE_DIR,
                usar_cache: bool = True,
                max_tentativas: int = config.MAX_TENTATIVAS_VALIDACAO) -> tuple[dict, bool]:
    modelo = getattr(cliente, "modelo", "desconhecido")
    chave = chave_cache(dossie, modelo)
    pid = dossie["padrao_id"]
    if usar_cache:
        em_cache = _ler_cache(cache_dir, pid, chave)
        if em_cache:
            return em_cache, True

    registro = {
        "padrao_id": pid, "nome": dossie["padrao"]["nome"], "analise": None,
        "status_analise": "revisar", "erros_validacao": [],
        "meta": {"modelo": modelo, "versao_prompt": config.VERSAO_PROMPT_ANALISE, "chave": chave,
                 "gerado_em": datetime.now(timezone.utc).isoformat(timespec="seconds")},
    }
    textos = {r["feedback_id"]: r["texto"] for r in dossie["relatos"]}
    erros: list[str] = []
    for _ in range(max_tentativas):
        try:
            bruto = cliente.gerar_json(SISTEMA, montar_prompt(dossie, erros), AnaliseProduto)
        except ErroLLM as e:
            registro["status_analise"] = "erro_api"
            registro["erros_validacao"] = [str(e)]
            return registro, False  # não vai para o cache
        try:
            analise = AnaliseProduto.model_validate_json(bruto)
        except ValidationError as e:
            erros = [f"Estrutura inválida: {err['msg']} (campo {'.'.join(map(str, err['loc'])) or 'raiz'})"
                     for err in e.errors()]
            continue
        erros = validar_analise(
            textos, [(ev.feedback_id, ev.trecho) for ev in analise.evidencias],
            [analise.recomendacao, analise.hipotese_produto, analise.experimento.descricao],
            analise.possiveis_causas)
        if erros:
            continue
        registro["analise"] = analise.model_dump()
        registro["status_analise"] = "ok"
        registro["erros_validacao"] = []
        cache_dir.mkdir(parents=True, exist_ok=True)
        (cache_dir / f"{pid}.json").write_text(
            json.dumps(registro, ensure_ascii=False, indent=2), encoding="utf-8")
        return registro, False

    registro["erros_validacao"] = erros
    return registro, False


def analisar_lote(cliente, dossies: list[dict], cache_dir: Path = config.CACHE_ANALISE_DIR,
                  usar_cache: bool = True, pausa: float = config.PAUSA_ENTRE_CHAMADAS_S,
                  dormir=time.sleep, log=print, max_erros_seguidos: int = 3) -> list[dict]:
    resultados, erros_seguidos = [], 0
    for i, d in enumerate(dossies, start=1):
        t0 = time.perf_counter()
        reg, do_cache = analisar_um(cliente, d, cache_dir, usar_cache)
        resultados.append(reg)
        log(f"[{i}/{len(dossies)}] {d['padrao_id']} -> {reg['status_analise']} "
            f"({'cache' if do_cache else 'IA'}, {time.perf_counter() - t0:.1f}s)")
        for motivo in reg["erros_validacao"]:
            log(f"      motivo: {motivo}")
        erros_seguidos = erros_seguidos + 1 if reg["status_analise"] == "erro_api" else 0
        if erros_seguidos >= max_erros_seguidos:
            log(f"Interrompido: {max_erros_seguidos} erros de API seguidos. Rode de novo "
                "(o cache preserva o que já foi feito).")
            break
        if not do_cache and i < len(dossies):
            dormir(pausa)
    return resultados


def resumo(registros: list[dict]) -> str:
    linhas = []
    for r in registros:
        a = r.get("analise")
        if not a:
            linhas.append(f"{r['padrao_id']} [{r['status_analise']}] sem análise validada")
            continue
        linhas += [f"{r['padrao_id']} {r['nome']}",
                   f"   Hipótese: {a['hipotese_produto']}",
                   f"   Recomendação: {a['recomendacao']}",
                   f"   Experimento ({a['experimento']['tipo']}): {a['experimento']['descricao']}",
                   f"   Métrica: {a['metrica_sucesso']['nome']} ({a['metrica_sucesso']['direcao']})", ""]
    return "\n".join(linhas)

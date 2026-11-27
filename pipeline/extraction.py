"""Etapa 2: extração estruturada de cada feedback com validação rigorosa.

Fluxo por relato:
  LLM (JSON) -> validação Pydantic -> evidências literais? -> avisos -> cache
Falhas de validação geram nova tentativa (informando o erro ao modelo).
Falhas de API NÃO entram no cache, para serem refeitas depois.
"""
import csv
import hashlib
import json
import time
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

from pydantic import ValidationError

from pipeline import config
from pipeline.llm_client import ErroLLM
from pipeline.schemas import ExtracaoFeedback
from pipeline.validacao import comparar_persona, validar_evidencias

SISTEMA = """Você é um analista de pesquisa de produto. Lê relatos de usuários da plataforma YouShop \
(marcas e produtores cadastram produtos e definem a comissão; creators se inscrevem, recebem um link \
rastreável, divulgam e recebem comissão pelas vendas). Os relatos são FICTÍCIOS, usados em um protótipo. \
Sua tarefa é extrair informações estruturadas de UM relato por vez.

REGRAS:
1. Use somente o que está escrito no relato. Não invente fatos, números, causas ou contexto.
2. Se uma informação não estiver no texto, use null (ou 'indefinida' / 'outra_ou_indefinida' nos campos de lista fechada).
3. 'evidencias' deve ter de 1 a 3 trechos copiados LITERALMENTE do relato: sem alterar palavras, sem reticências e sem corrigir erros de digitação.
4. Não conclua causa técnica (falha de sistema, de rastreamento etc.) nem diagnostique. Descreva apenas o que o usuário relata, inclusive quando ele só diz que 'não sabe' algo.
5. 'persona': deduza apenas se o texto deixar claro (creator promove produtos e recebe comissão; marca e produtor cadastram produtos e pagam comissão). Na dúvida, 'indefinida'.
6. 'tipo_relato': problema = descreve dificuldade ou perda; duvida = pergunta ou diz que não entende algo; sugestao = pede uma funcionalidade; elogio = comentário positivo sem problema; outro = não se encaixa.
7. 'severidade' reflete a gravidade DESCRITA no relato, não a frequência: baixa = incômodo ou dúvida sem perda declarada; media = atrapalha o trabalho, gera retrabalho ou incerteza que impede decisões; alta = perda financeira declarada, bloqueio total, ausência de resposta prolongada ou intenção explícita de abandonar a plataforma. Use 'nao_aplicavel' para elogios e sugestões sem dor.
8. 'impacto_possivel' só se o texto declarar ou deixar claro o efeito para o usuário; caso contrário, null.
9. Escreva os campos descritivos em português do Brasil, em frases curtas e neutras."""


def montar_prompt(texto: str, erros_anteriores: list[str] | None = None) -> str:
    prompt = f'Relato:\n"""\n{texto}\n"""'
    if erros_anteriores:
        lista = "\n".join(f"- {e}" for e in erros_anteriores)
        prompt += ("\n\nSua resposta anterior foi rejeitada pelos motivos abaixo. "
                   f"Corrija e responda novamente:\n{lista}")
    return prompt


def carregar_feedbacks(caminho: Path = config.CSV_FEEDBACKS) -> list[dict]:
    with open(caminho, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def chave_cache(texto: str, modelo: str) -> str:
    base = f"{config.VERSAO_PROMPT_EXTRACAO}|{modelo}|{texto}"
    return hashlib.sha256(base.encode("utf-8")).hexdigest()[:16]


def _ler_cache(cache_dir: Path, fid: str, chave: str) -> dict | None:
    arq = cache_dir / f"{fid}.json"
    if not arq.exists():
        return None
    try:
        reg = json.loads(arq.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return None
    return reg if reg.get("meta", {}).get("chave") == chave else None


def _gravar_cache(cache_dir: Path, fid: str, registro: dict) -> None:
    cache_dir.mkdir(parents=True, exist_ok=True)
    (cache_dir / f"{fid}.json").write_text(
        json.dumps(registro, ensure_ascii=False, indent=2), encoding="utf-8")


def _registro_base(fb: dict, modelo: str, chave: str) -> dict:
    return {
        "feedback_id": fb["feedback_id"],
        "user_id": fb["user_id"],
        "persona_declarada": fb["persona"],
        "canal": fb["canal"],
        "data": fb["data"],
        "status": "revisar",
        "avisos": [],
        "erros_validacao": [],
        "extracao": None,
        "meta": {
            "modelo": modelo,
            "versao_prompt": config.VERSAO_PROMPT_EXTRACAO,
            "chave": chave,
            "gerado_em": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        },
    }


def extrair_um(cliente, fb: dict, cache_dir: Path = config.CACHE_EXTRACAO_DIR,
               usar_cache: bool = True,
               max_tentativas: int = config.MAX_TENTATIVAS_VALIDACAO) -> tuple[dict, bool]:
    """Devolve (registro, veio_do_cache)."""
    modelo = getattr(cliente, "modelo", "desconhecido")
    chave = chave_cache(fb["texto"], modelo)
    if usar_cache:
        em_cache = _ler_cache(cache_dir, fb["feedback_id"], chave)
        if em_cache:
            return em_cache, True

    registro = _registro_base(fb, modelo, chave)
    erros: list[str] = []
    for _ in range(max_tentativas):
        try:
            bruto = cliente.gerar_json(SISTEMA, montar_prompt(fb["texto"], erros), ExtracaoFeedback)
        except ErroLLM as e:
            registro["status"] = "erro_api"
            registro["erros_validacao"] = [str(e)]
            return registro, False  # não vai para o cache

        try:
            extracao = ExtracaoFeedback.model_validate_json(bruto)
        except ValidationError as e:
            erros = [f"Estrutura inválida: {err['msg']} (campo {'.'.join(map(str, err['loc'])) or 'raiz'})"
                     for err in e.errors()]
            continue

        erros = validar_evidencias(fb["texto"], extracao.evidencias)
        if erros:
            continue

        avisos = []
        aviso_persona = comparar_persona(fb["persona"], extracao.persona)
        if aviso_persona:
            avisos.append(aviso_persona)
        if extracao.severidade in ("media", "alta") and not extracao.justificativa_severidade:
            avisos.append("Severidade média/alta sem justificativa.")

        registro["extracao"] = extracao.model_dump()
        registro["avisos"] = avisos
        registro["erros_validacao"] = []
        registro["status"] = "alerta" if avisos else "ok"
        _gravar_cache(cache_dir, fb["feedback_id"], registro)
        return registro, False

    registro["erros_validacao"] = erros
    registro["status"] = "revisar"
    return registro, False


def extrair_lote(cliente, feedbacks: list[dict], cache_dir: Path = config.CACHE_EXTRACAO_DIR,
                 usar_cache: bool = True, pausa: float = config.PAUSA_ENTRE_CHAMADAS_S,
                 dormir=time.sleep, log=print, max_erros_seguidos: int = 3) -> dict[str, dict]:
    resultados: dict[str, dict] = {}
    total = len(feedbacks)
    erros_seguidos = 0
    inicio = time.perf_counter()
    for i, fb in enumerate(feedbacks, start=1):
        t0 = time.perf_counter()
        registro, do_cache = extrair_um(cliente, fb, cache_dir, usar_cache)
        resultados[fb["feedback_id"]] = registro
        origem = "cache" if do_cache else "IA"
        log(f"[{i}/{total}] {fb['feedback_id']} -> {registro['status']} "
            f"({origem}, {time.perf_counter() - t0:.1f}s)")
        if registro["status"] in ("erro_api", "revisar"):
            for motivo in registro["erros_validacao"]:
                log(f"      motivo: {motivo}")
        erros_seguidos = erros_seguidos + 1 if registro["status"] == "erro_api" else 0
        if erros_seguidos >= max_erros_seguidos:
            log(f"Interrompido: {max_erros_seguidos} erros de API seguidos. Corrija a causa e "
                "rode de novo (o cache preserva o que já foi feito).")
            break
        if not do_cache and i < total:
            dormir(pausa)
    log(f"Tempo total desta rodada: {(time.perf_counter() - inicio) / 60:.1f} min")
    return resultados


def consolidar(feedbacks: list[dict], modelo: str, cache_dir: Path,
               da_rodada: dict[str, dict]) -> list[dict]:
    """Junta o que está em cache (válido) com o resultado desta rodada, na ordem do CSV."""
    saida = []
    for fb in feedbacks:
        fid = fb["feedback_id"]
        if fid in da_rodada:
            saida.append(da_rodada[fid])
            continue
        reg = _ler_cache(cache_dir, fid, chave_cache(fb["texto"], modelo))
        if reg:
            saida.append(reg)
    return saida


def salvar_consolidado(registros: list[dict], destino: Path = config.EXTRACOES_JSON) -> None:
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_text(json.dumps(registros, ensure_ascii=False, indent=2), encoding="utf-8")


def resumo(registros: list[dict]) -> str:
    linhas = [f"\nRegistros consolidados: {len(registros)}"]
    linhas.append("Status: " + ", ".join(
        f"{k}={v}" for k, v in sorted(Counter(r["status"] for r in registros).items())))
    validos = [r["extracao"] for r in registros if r["extracao"]]
    if validos:
        linhas.append("Tipo de relato: " + ", ".join(
            f"{k}={v}" for k, v in sorted(Counter(e["tipo_relato"] for e in validos).items())))
        linhas.append("Severidade: " + ", ".join(
            f"{k}={v}" for k, v in sorted(Counter(e["severidade"] for e in validos).items())))
        linhas.append("Etapa: " + ", ".join(
            f"{k}={v}" for k, v in sorted(Counter(e["etapa_jornada"] for e in validos).items())))
    problemas = [r for r in registros if r["status"] in ("alerta", "revisar", "erro_api")]
    for r in problemas:
        detalhe = r["avisos"] + r["erros_validacao"]
        linhas.append(f"  - {r['feedback_id']} [{r['status']}]: " + " | ".join(detalhe))
    return "\n".join(linhas)

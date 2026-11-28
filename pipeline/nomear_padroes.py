"""Etapa 3c: dá nome e descrição a cada padrão (grupo) e checa se ele é coerente.

A IA recebe TODOS os relatos do grupo (com IDs) e devolve um JSON. Em código validamos:
estrutura (Pydantic) e que qualquer ID citado pertença ao grupo. O número de grupos,
os membros e todas as estatísticas já vieram do agrupamento: a IA só nomeia e descreve.
"""
import hashlib
import json
import time
from datetime import datetime, timezone
from pathlib import Path

from pydantic import ValidationError

from pipeline import config
from pipeline.llm_client import ErroLLM
from pipeline.schemas import NomePadrao
from pipeline.validacao import validar_nomeacao

SISTEMA = """Você é um analista de pesquisa de produto. Recebe um GRUPO de relatos de usuários da \
plataforma YouShop (marcas e produtores cadastram produtos e definem a comissão; creators se inscrevem, \
recebem um link rastreável, divulgam e recebem comissão pelas vendas). Os relatos são FICTÍCIOS. \
Os relatos foram agrupados automaticamente por similaridade de significado, e o agrupamento pode \
conter erros. Sua tarefa é nomear e descrever o grupo e dizer se ele é coerente.

REGRAS:
1. Use somente o que está nos relatos. Não invente fatos, números, causas ou contexto.
2. 'nome': curto, neutro e específico (até cerca de 12 palavras). Descreva a situação relatada, não a solução e não uma causa. \
Evite nomes genéricos como 'Problemas de experiência'.
3. Não conclua causa técnica (falha de sistema, de rastreamento etc.). Descreva só o que as pessoas relatam.
4. 'coerente' = true apenas se TODOS os relatos tratam do mesmo problema ou tema. Se houver assuntos \
diferentes misturados, use false.
5. Se coerente = false, ou se houver subproblemas claros, liste 'subtemas' (no máximo 4), cada um com \
os IDs exatos dos relatos que o compõem. Use SOMENTE IDs presentes no grupo e não repita um ID em dois subtemas.
6. Se o grupo for majoritariamente de relatos positivos, o nome deve deixar isso claro \
(por exemplo, começando com 'Relatos positivos sobre').
7. 'observacao': registre limitações (por exemplo, relatos que não combinam com o restante). Pode ser null.
8. Escreva em português do Brasil, em frases curtas e neutras."""


def montar_prompt(grupo: dict, textos: dict[str, str], erros: list[str] | None = None) -> str:
    linhas = "\n".join(f"[{fid}] {textos[fid]}" for fid in grupo["feedback_ids"])
    prompt = f"Grupo {grupo['padrao_id']} ({grupo['total_feedbacks']} relatos):\n{linhas}"
    if erros:
        lista = "\n".join(f"- {e}" for e in erros)
        prompt += ("\n\nSua resposta anterior foi rejeitada pelos motivos abaixo. "
                   f"Corrija e responda novamente:\n{lista}")
    return prompt


def chave_cache(grupo: dict, textos: dict[str, str], modelo: str) -> str:
    conteudo = json.dumps([(i, textos[i]) for i in grupo["feedback_ids"]], ensure_ascii=False)
    base = f"{config.VERSAO_PROMPT_NOMEACAO}|{modelo}|{conteudo}"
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


def nomear_um(cliente, grupo: dict, textos: dict[str, str],
              cache_dir: Path = config.CACHE_NOMEACAO_DIR, usar_cache: bool = True,
              max_tentativas: int = config.MAX_TENTATIVAS_VALIDACAO) -> tuple[dict, bool]:
    modelo = getattr(cliente, "modelo", "desconhecido")
    chave = chave_cache(grupo, textos, modelo)
    if usar_cache:
        em_cache = _ler_cache(cache_dir, grupo["padrao_id"], chave)
        if em_cache:
            return em_cache, True

    registro = {
        **grupo, "nomeacao": None, "status_nomeacao": "revisar", "erros_validacao": [],
        "meta": {"modelo": modelo, "versao_prompt": config.VERSAO_PROMPT_NOMEACAO, "chave": chave,
                 "gerado_em": datetime.now(timezone.utc).isoformat(timespec="seconds")},
    }
    ids_grupo = set(grupo["feedback_ids"])
    erros: list[str] = []
    for _ in range(max_tentativas):
        try:
            bruto = cliente.gerar_json(SISTEMA, montar_prompt(grupo, textos, erros), NomePadrao)
        except ErroLLM as e:
            registro["status_nomeacao"] = "erro_api"
            registro["erros_validacao"] = [str(e)]
            return registro, False  # não vai para o cache
        try:
            nome = NomePadrao.model_validate_json(bruto)
        except ValidationError as e:
            erros = [f"Estrutura inválida: {err['msg']} (campo {'.'.join(map(str, err['loc'])) or 'raiz'})"
                     for err in e.errors()]
            continue
        erros = validar_nomeacao(ids_grupo, nome.nome, [s.feedback_ids for s in nome.subtemas])
        if erros:
            continue
        registro["nomeacao"] = nome.model_dump()
        registro["status_nomeacao"] = "ok"
        registro["erros_validacao"] = []
        cache_dir.mkdir(parents=True, exist_ok=True)
        (cache_dir / f"{grupo['padrao_id']}.json").write_text(
            json.dumps(registro, ensure_ascii=False, indent=2), encoding="utf-8")
        return registro, False

    registro["erros_validacao"] = erros
    return registro, False


def nomear_lote(cliente, grupos: list[dict], textos: dict[str, str],
                cache_dir: Path = config.CACHE_NOMEACAO_DIR, usar_cache: bool = True,
                pausa: float = config.PAUSA_ENTRE_CHAMADAS_S, dormir=time.sleep, log=print,
                max_erros_seguidos: int = 3) -> list[dict]:
    resultados, erros_seguidos = [], 0
    for i, g in enumerate(grupos, start=1):
        t0 = time.perf_counter()
        reg, do_cache = nomear_um(cliente, g, textos, cache_dir, usar_cache)
        resultados.append(reg)
        origem = "cache" if do_cache else "IA"
        log(f"[{i}/{len(grupos)}] {g['padrao_id']} -> {reg['status_nomeacao']} "
            f"({origem}, {time.perf_counter() - t0:.1f}s)")
        for motivo in reg["erros_validacao"]:
            log(f"      motivo: {motivo}")
        erros_seguidos = erros_seguidos + 1 if reg["status_nomeacao"] == "erro_api" else 0
        if erros_seguidos >= max_erros_seguidos:
            log(f"Interrompido: {max_erros_seguidos} erros de API seguidos. Rode de novo "
                "(o cache preserva o que já foi feito).")
            break
        if not do_cache and i < len(grupos):
            dormir(pausa)
    return resultados


def resumo(padroes: list[dict]) -> str:
    linhas = []
    for p in padroes:
        n = p.get("nomeacao")
        if n:
            marca = "coerente" if n["coerente"] else "MISTO"
            linhas.append(f"{p['padrao_id']} [{marca}] {n['nome']}")
            linhas.append(f"     {n['descricao']}")
            for s in n["subtemas"]:
                linhas.append(f"     - subtema ({len(s['feedback_ids'])} relatos): {s['descricao']}")
            if n.get("observacao"):
                linhas.append(f"     obs.: {n['observacao']}")
        else:
            linhas.append(f"{p['padrao_id']} [{p['status_nomeacao']}] sem nome validado")
    return "\n".join(linhas)

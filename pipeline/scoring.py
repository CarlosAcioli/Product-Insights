"""Etapa 4b: pontuação de prioridade, 100% em código (a IA não decide nenhum número).

Cada critério vira um valor de 0 a 1 por regra explícita; a nota final é a soma
ponderada (pesos em config.PESOS) vezes 100. A resposta guarda valor, peso e contribuição
de cada critério, para o avaliador entender POR QUE um padrão recebeu aquela nota.
Frequência e gravidade são critérios separados: muitos relatos de baixa gravidade não
viram nota alta de severidade.
"""
from datetime import date, timedelta

from pipeline import config


def validar_pesos(pesos: dict) -> None:
    if set(pesos) != set(config.PESOS):
        raise ValueError(f"Critérios esperados: {sorted(config.PESOS)}")
    if abs(sum(pesos.values()) - 1.0) > 1e-6:
        raise ValueError(f"Os pesos devem somar 1.0 (somam {sum(pesos.values()):.3f}).")


def _clip(x: float) -> float:
    return max(0.0, min(1.0, x))


def _media(valores: list[float], padrao: float) -> float:
    return sum(valores) / len(valores) if valores else padrao


def valor_alcance(stats: dict, max_usuarios: int) -> tuple[float, str]:
    u = stats["usuarios_distintos"]
    return _clip(u / max_usuarios) if max_usuarios else 0.0, \
        f"{u} usuários distintos; o maior padrão elegível tem {max_usuarios}."


def valor_severidade(stats: dict) -> tuple[float, str]:
    sev = stats["severidade"]
    pares = [(config.SEVERIDADE_VALOR[k], n) for k, n in sev.items() if k in config.SEVERIDADE_VALOR]
    total = sum(n for _, n in pares)
    valor = sum(v * n for v, n in pares) / total if total else config.SEVERIDADE_VALOR["baixa"]
    alta = sev.get("alta", 0)
    return _clip(valor), (f"Severidade relatada: {sev.get('alta', 0)} alta, {sev.get('media', 0)} média, "
                          f"{sev.get('baixa', 0)} baixa (média ponderada {valor:.2f}); {alta} relatos de gravidade alta.")


def valor_tendencia(stats: dict, data_ref: date,
                    janela: int = config.TENDENCIA_JANELA_DIAS) -> tuple[float, str]:
    limite_recente = data_ref - timedelta(days=janela)
    limite_anterior = data_ref - timedelta(days=2 * janela)
    datas = [date.fromisoformat(d) for d in stats["datas"]]
    recente = sum(1 for d in datas if limite_recente < d <= data_ref)
    anterior = sum(1 for d in datas if limite_anterior < d <= limite_recente)
    valor = (recente + 1) / (recente + anterior + 2)  # suavizado; 0.5 = estável
    return valor, (f"{recente} relatos nos últimos {janela} dias contra {anterior} nos {janela} anteriores "
                   f"(0.5 = estável).")


def valor_etapa(stats: dict) -> tuple[float, str]:
    etapas = stats["etapa_jornada"]
    total = sum(etapas.values())
    if not total:
        return config.ETAPA_PESO["outra_ou_indefinida"], "Sem etapa extraída; valor padrão."
    valor = sum(config.ETAPA_PESO.get(e, config.ETAPA_PESO["outra_ou_indefinida"]) * n
                for e, n in etapas.items()) / total
    principal = max(etapas, key=etapas.get)
    return _clip(valor), f"Etapa predominante: {principal} (importância média {valor:.2f}, ilustrativa)."


def valor_confianca(stats: dict, coerente: bool) -> tuple[float, str]:
    p = config.PESOS_CONFIANCA
    c_usuarios = _clip(stats["usuarios_distintos"] / config.USUARIOS_PARA_CONFIANCA_MAXIMA)
    c_canais = _clip(len(stats["canais"]) / config.CANAIS_PARA_CONFIANCA_MAXIMA)
    c_coerencia = 1.0 if coerente else config.FATOR_PADRAO_MISTO
    c_extracao = _clip(stats["com_extracao"] / stats["total_feedbacks"])
    valor = (p["usuarios"] * c_usuarios + p["canais"] * c_canais
             + p["coerencia"] * c_coerencia + p["extracao"] * c_extracao)
    return _clip(valor), (f"{stats['usuarios_distintos']} usuários, {len(stats['canais'])} canais, "
                          f"{'padrão coerente' if coerente else 'padrão misto'}, "
                          f"{stats['com_extracao']}/{stats['total_feedbacks']} relatos com extração.")


def nivel_confianca(valor: float) -> str:
    return ("alta" if valor >= config.CONFIANCA_ALTA
            else "média" if valor >= config.CONFIANCA_MEDIA else "baixa")


def eh_padrao_positivo(stats: dict) -> bool:
    tipos = stats["tipo_relato"]
    total = sum(tipos.values())
    return bool(total) and tipos.get("elogio", 0) / total >= config.LIMITE_MAIORIA_ELOGIO


def pontuar(padroes: list[dict], data_ref: date, pesos: dict | None = None) -> list[dict]:
    """`padroes`: lista com chaves padrao_id, nome, coerente e 'estatisticas'.
    Devolve a lista com 'pontuacao' preenchida e ordenada (elegíveis primeiro, por nota)."""
    pesos = pesos or config.PESOS
    validar_pesos(pesos)
    elegiveis = [p for p in padroes if not eh_padrao_positivo(p["estatisticas"])]
    max_usuarios = max((p["estatisticas"]["usuarios_distintos"] for p in elegiveis), default=0)

    saida = []
    for p in padroes:
        s = p["estatisticas"]
        if eh_padrao_positivo(s):
            saida.append({**p, "elegivel": False,
                          "motivo_exclusao": "Maioria dos relatos é positiva: não é um problema a priorizar.",
                          "pontuacao": None, "nivel_confianca": None})
            continue
        v_conf, e_conf = valor_confianca(s, p["coerente"])
        criterios = {
            "alcance": valor_alcance(s, max_usuarios),
            "severidade": valor_severidade(s),
            "tendencia": valor_tendencia(s, data_ref),
            "etapa": valor_etapa(s),
            "confianca": (v_conf, e_conf),
        }
        detalhe = {k: {"valor": round(v, 3), "peso": pesos[k],
                       "contribuicao": round(100 * pesos[k] * v, 1), "explicacao": e}
                   for k, (v, e) in criterios.items()}
        total = round(sum(d["contribuicao"] for d in detalhe.values()), 1)
        saida.append({**p, "elegivel": True, "motivo_exclusao": None,
                      "pontuacao": {"total": total, "criterios": detalhe},
                      "nivel_confianca": nivel_confianca(v_conf)})
    saida.sort(key=lambda p: (not p["elegivel"], -(p["pontuacao"]["total"] if p["pontuacao"] else 0)))
    return saida

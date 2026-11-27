"""
Gera a base FICTÍCIA de feedbacks do protótipo Product Insights.

- Todos os relatos, usuários, datas e canais são inventados para demonstração.
- A coluna 'tema_interno' NÃO existe no CSV principal. Ela fica apenas em
  'gabarito_interno.csv', usado só para conferir se a descoberta semântica
  funcionou. O pipeline NUNCA deve ler esse arquivo.
- Os IDs são atribuídos em ordem cronológica, para que a ordem das linhas
  não revele os temas.

Uso (a partir da raiz do projeto):
    python data/generation/gerar_base.py
"""
import csv
from pathlib import Path

CANAIS = {
    "ticket": "Ticket de suporte",
    "reuniao": "Reunião com usuário",
    "avaliacao": "Avaliação na loja de apps",
    "rede": "Rede social",
}

# Persona de cada usuário fictício (consistente em todos os relatos do mesmo usuário)
CREATORS = list(range(1, 39)) + [52, 53, 54, 55, 57, 63, 65, 67, 69, 70, 71, 73, 75]
MARCAS = [36, 39, 40, 41, 46, 47, 49, 50, 51, 56, 59, 61, 64, 68, 72, 76]
PRODUTORES = [37, 42, 43, 44, 45, 48, 58, 60, 62, 66, 74]
# U-036 e U-037 estão em MARCAS/PRODUTORES; remove de creators (1..38 os incluía)
CREATORS = [n for n in CREATORS if n not in (36, 37)]

PERSONA = {}
for n in CREATORS:
    PERSONA[f"U-{n:03d}"] = "creator"
for n in MARCAS:
    PERSONA[f"U-{n:03d}"] = "marca"
for n in PRODUTORES:
    PERSONA[f"U-{n:03d}"] = "produtor"

# (user, canal, data, texto, tema_interno)
R = [
# --- links / desempenho da divulgação (creators) ---
("U-013","ticket","2026-07-20","Gostaria de ver quantos cliques o meu link teve, não encontrei onde.","links_desempenho"),
("U-014","reuniao","2026-08-12","O painel é meio difícil de entender, não sei se estou olhando o lugar certo.","links_desempenho"),
("U-001","ticket","2026-09-14","Não sei se as pessoas estão clicando no meu link.","links_desempenho"),
("U-002","reuniao","2026-09-22","Eu divulgo todo dia nos stories, mas no painel eu não consigo entender se está dando resultado ou não.","links_desempenho"),
("U-003","avaliacao","2026-10-03","Não sei se meu link está funcionando. Postei ontem e não aparece nada, nem sei se é normal.","links_desempenho"),
("U-004","rede","2026-10-05","alguém mais acha confuso o painel de cliques da plataforma? já postei 3x e não sei dizer qual post trouxe gente","links_desempenho"),
("U-005","ticket","2026-10-08","Não entendo os resultados da minha divulgação. Aparece um número de cliques e outro de vendas, mas não sei como se relacionam.","links_desempenho"),
("U-006","reuniao","2026-10-11","Quando eu mando o link no grupo do WhatsApp eu fico no escuro. Não tem como saber se alguém abriu.","links_desempenho"),
("U-007","avaliacao","2026-10-14","App bom, mas faltam dados de acompanhamento dos meus links. Fico sem saber o que funcionou.","links_desempenho"),
("U-008","ticket","2026-10-17","Minha dúvida é se o link que gerei está ativo. Cliquei nele e abriu, mas no painel continua zerado.","links_desempenho"),
("U-001","ticket","2026-10-19","Voltei a perguntar: como eu sei de qual rede veio o clique? Tenho link no Instagram e no TikTok e vejo tudo junto.","links_desempenho"),
("U-009","rede","2026-10-21","Postei o link do produto faz 5 dias e o painel mostra 0. Será que ninguém clicou ou eu fiz algo errado?","links_desempenho"),
("U-010","reuniao","2026-10-24","Eu queria um relatório simples: quantas pessoas viram, quantas clicaram, quantas compraram. Hoje eu junto tudo de cabeça.","links_desempenho"),
("U-011","ticket","2026-10-28","Os números do painel atualizam quando? Às vezes olho de manhã e à noite e parece parado.","links_desempenho"),
("U-012","avaliacao","2026-11-02","Não consigo comparar o desempenho de um produto com outro que eu divulgo. Tudo fica misturado.","links_desempenho"),
("U-003","ticket","2026-11-06","Ainda não sei dizer se meu público está interessado. O painel me mostra poucas informações.","links_desempenho"),
("U-005","rede","2026-11-09","difícil saber se a divulgação valeu a pena sem sair planilhando por fora","links_desempenho"),
("U-002","ticket","2026-11-12","Preciso de ajuda para interpretar o painel de desempenho, os termos não são claros pra mim (o que é 'clique único'?).","links_desempenho"),
("U-004","reuniao","2026-11-15","Eu faço vários vídeos por semana e não consigo ligar cada vídeo ao resultado. Fico adivinhando o que repetir.","links_desempenho"),
# --- contrapontos: creators que entendem o painel ---
("U-015","reuniao","2026-10-10","Pra mim o painel de cliques é bem claro, uso toda semana e consigo ver o que rende mais.","contraponto_painel"),
("U-016","avaliacao","2026-10-27","Acompanho meus links sem dificuldade, o painel mostra tudo que eu preciso.","contraponto_painel"),
("U-017","rede","2026-11-04","Achei fácil ver minhas vendas por link. Só queria mais gráficos bonitos, mas entendo tudo.","contraponto_painel"),
# --- repasse / prazo da comissão (creators) ---
("U-018","ticket","2026-06-10","Minha venda aprovou há 12 dias e a comissão ainda não caiu. Quando vou receber?","repasse_comissao"),
("U-019","ticket","2026-06-25","Não entendi o prazo de liberação da comissão. Tem dia certo pra cair?","repasse_comissao"),
("U-020","avaliacao","2026-07-08","Gosto da ideia, mas o dinheiro demora demais a liberar. Fica difícil planejar.","repasse_comissao"),
("U-021","reuniao","2026-07-30","A comissão do mês veio menor do que eu calculei e ninguém me explicou a diferença.","repasse_comissao"),
("U-018","rede","2026-08-05","plataforma boa mas o repasse da comissão é uma incógnita, cada hora cai num dia","repasse_comissao"),
("U-022","ticket","2026-08-18","Venda aparece como concluída, mas o saldo disponível está zerado. Preciso entender a regra.","repasse_comissao"),
("U-023","ticket","2026-09-02","Pedi saque e ficou 'em análise' por uma semana sem nenhuma mensagem.","repasse_comissao"),
("U-024","reuniao","2026-09-16","Eu dependo desse dinheiro para pagar edição de vídeo. Atrasou duas vezes e eu fiquei no prejuízo.","repasse_comissao"),
("U-019","ticket","2026-10-01","Mesma dúvida de antes: qual o prazo exato entre a venda e o pagamento?","repasse_comissao"),
("U-025","avaliacao","2026-10-13","Saque demorado e sem previsão. Já cogitei sair da plataforma.","repasse_comissao"),
("U-026","rede","2026-10-30","comissão chegando em dia diferente do combinado, alguém sabe se mudou a regra?","repasse_comissao"),
("U-020","ticket","2026-11-10","Não tenho como conferir como a comissão foi calculada, só vejo o valor final.","repasse_comissao"),
("U-023","reuniao","2026-11-18","Gostaria de um extrato que mostrasse venda por venda com o valor da comissão.","repasse_comissao"),
("U-021","rede","2026-11-20","dá pra mostrar na tela quando a comissão vai cair? seria o mínimo","repasse_comissao"),
# --- descoberta de produtos para divulgar (creators) ---
("U-027","reuniao","2026-06-05","Não sei qual produto vale a pena divulgar. A lista é enorme e sem critério.","descoberta_produtos"),
("U-028","avaliacao","2026-06-20","Difícil achar produtos do meu nicho de beleza. Tenho que rolar a lista inteira.","descoberta_produtos"),
("U-029","ticket","2026-07-03","Existe filtro por categoria? Não achei, só vejo tudo misturado.","descoberta_produtos"),
("U-030","rede","2026-07-15","queria saber quais produtos estão vendendo mais antes de me inscrever","descoberta_produtos"),
("U-027","ticket","2026-08-01","Me inscrevi em três produtos e nenhum combinou com meu público. Perdi tempo.","descoberta_produtos"),
("U-031","reuniao","2026-08-20","Falta uma recomendação de produtos para o meu perfil.","descoberta_produtos"),
("U-032","avaliacao","2026-09-05","Muita opção, pouca informação sobre quanto cada produto converte.","descoberta_produtos"),
("U-033","ticket","2026-09-28","Como sei se a comissão de 10% é boa ou se existem produtos com melhor retorno?","descoberta_produtos"),
("U-028","rede","2026-10-12","catálogo de produtos precisa de filtros decentes, perco horas procurando","descoberta_produtos"),
# --- suporte lento (vários perfis) ---
("U-034","avaliacao","2026-07-12","Abri chamado e ninguém respondeu em 5 dias.","suporte"),
("U-035","rede","2026-08-22","suporte da plataforma some quando a gente mais precisa","suporte"),
("U-036","ticket","2026-09-09","Terceiro e-mail sobre o mesmo problema de cadastro e a resposta é sempre um texto padrão.","suporte"),
("U-037","reuniao","2026-09-25","O suporte demora, e quando responde parece que não leu o que escrevi.","suporte"),
("U-034","ticket","2026-10-20","Segue sem resposta o chamado que abri há 9 dias.","suporte"),
("U-038","avaliacao","2026-11-07","Atendimento fraco. Precisei repetir minha dúvida três vezes.","suporte"),
# --- cadastro do produto e definição de comissão (marcas e produtores) ---
("U-039","reuniao","2026-06-08","Cadastrar o produto foi confuso. Não ficou claro onde defino a comissão dos creators.","cadastro_produto"),
("U-042","ticket","2026-06-22","Não sei qual percentual de comissão é razoável oferecer. Faltou orientação.","cadastro_produto"),
("U-040","avaliacao","2026-07-10","O formulário de cadastro tem muitos campos e não explica pra que serve cada um.","cadastro_produto"),
("U-043","reuniao","2026-07-28","Cadastrei o produto e não sei se já está visível pros creators.","cadastro_produto"),
("U-041","ticket","2026-08-14","Quero mudar a comissão depois de cadastrado e não encontrei a opção.","cadastro_produto"),
("U-044","rede","2026-08-29","primeiro cadastro na plataforma levou uma tarde inteira, tem muita etapa","cadastro_produto"),
("U-039","ticket","2026-09-12","Defini a comissão errada e não sei se isso afeta quem já se inscreveu.","cadastro_produto"),
("U-045","reuniao","2026-09-30","Falta um passo a passo do cadastro. Tive que perguntar a um conhecido.","cadastro_produto"),
("U-042","avaliacao","2026-10-16","Ainda tenho dúvida se o cadastro do produto foi concluído; não recebi confirmação.","cadastro_produto"),
("U-040","ticket","2026-11-03","Os termos de comissão estão em linguagem jurídica que ninguém entende.","cadastro_produto"),
# --- visibilidade de quais creators geram vendas (marcas e produtores) ---
("U-046","reuniao","2026-06-15","Tenho 40 creators inscritos e não sei quais realmente vendem.","performance_creators"),
("U-047","ticket","2026-07-06","Gostaria de um ranking de creators por vendas geradas.","performance_creators"),
("U-048","avaliacao","2026-07-25","Pago comissão, mas não consigo ver quem trouxe o resultado, só o total.","performance_creators"),
("U-046","rede","2026-08-10","difícil saber qual creator vale o investimento, falta transparência de performance","performance_creators"),
("U-049","reuniao","2026-08-27","Alguns creators parecem só se inscrever e não divulgar. Como identifico isso?","performance_creators"),
("U-050","ticket","2026-09-18","Preciso de relatório por creator para decidir a quem dar bônus.","performance_creators"),
("U-047","reuniao","2026-10-09","Não tenho visão do perfil do público dos creators antes de aprová-los.","performance_creators"),
("U-051","avaliacao","2026-10-26","Falta comparar o desempenho entre creators lado a lado.","performance_creators"),
("U-048","ticket","2026-11-11","Quero saber se um creator trouxe venda mesmo ou foi coincidência, não dá pra ver.","performance_creators"),
# --- cancelamento/estorno afetando comissão ---
("U-052","ticket","2026-10-02","Minha comissão sumiu do saldo. Disseram que foi cancelamento do pedido mas ninguém me avisou.","estorno_comissao"),
("U-053","avaliacao","2026-10-10","Venda estornada e a comissão foi descontada sem explicação. Perdi dinheiro de uma divulgação que fiz de verdade.","estorno_comissao"),
("U-054","ticket","2026-10-15","Não entendo por que a comissão que estava 'aprovada' voltou para 'pendente'.","estorno_comissao"),
("U-055","rede","2026-10-23","comissão descontada por devolução e a gente nem é avisado, muito injusto","estorno_comissao"),
("U-052","reuniao","2026-10-29","Preciso saber quando uma venda pode ser cancelada e quanto tempo isso afeta minha comissão.","estorno_comissao"),
("U-056","ticket","2026-11-05","Meus creators reclamam de comissão revertida após devolução, e eu não consigo explicar o que ocorreu.","estorno_comissao"),
("U-057","avaliacao","2026-11-13","Status da venda muda sozinho e não aparece o motivo.","estorno_comissao"),
("U-053","ticket","2026-11-19","Segue sem resposta: por que descontaram a comissão da venda de outubro?","estorno_comissao"),
# --- aprovação de inscrições de creators (marcas e produtores) ---
("U-058","ticket","2026-07-02","Creators se inscreveram há dias e eu não sei onde aprovar.","aprovacao_creators"),
("U-059","reuniao","2026-07-22","O fluxo de aprovação de creators é escondido. Achei por acaso.","aprovacao_creators"),
("U-060","avaliacao","2026-08-08","Aprovo inscrição e o creator diz que não recebeu o link. Fica um vai-e-volta.","aprovacao_creators"),
("U-058","rede","2026-09-07","demora pra aprovar creator porque não chega notificação de nova inscrição","aprovacao_creators"),
("U-061","ticket","2026-09-21","Não tenho critério claro para aprovar ou recusar creators.","aprovacao_creators"),
("U-062","reuniao","2026-10-14","Perdi creators bons porque demorei a ver a inscrição deles.","aprovacao_creators"),
("U-059","ticket","2026-11-01","Preciso de alerta quando chega nova inscrição.","aprovacao_creators"),
# --- elogios ---
("U-063","avaliacao","2026-07-04","Adorei poder divulgar produtos sem estoque. Fácil de começar.","elogio"),
("U-064","reuniao","2026-08-03","Ganhamos novas vendas com creators que nunca teríamos alcançado. Muito bom.","elogio"),
("U-065","rede","2026-08-19","primeira comissão chegou certinha, curti demais","elogio"),
("U-066","avaliacao","2026-09-11","Plataforma intuitiva para quem está começando a vender online.","elogio"),
("U-067","ticket","2026-09-29","Quero agradecer ao time de suporte, resolveram meu problema rápido.","elogio"),
("U-068","reuniao","2026-10-22","A possibilidade de definir comissão por produto é um diferencial.","elogio"),
("U-063","rede","2026-11-08","recomendo a YouShop pra quem quer monetizar a audiência","elogio"),
("U-069","avaliacao","2026-11-14","Interface limpa e rápida, nota 5.","elogio"),
# --- pedidos soltos / ruído ---
("U-070","avaliacao","2026-06-18","Podia ter modo escuro no app.","ruido"),
("U-071","rede","2026-07-27","queria poder trocar a foto de perfil sem precisar enviar documento de novo","ruido"),
("U-072","ticket","2026-08-25","Vocês têm integração com Shopify? Seria ótimo.","ruido"),
("U-073","reuniao","2026-09-14","O app fecha sozinho no meu Android antigo.","ruido"),
("U-074","ticket","2026-10-06","Preciso emitir nota fiscal pelo sistema, não sei se existe essa função.","ruido"),
("U-075","avaliacao","2026-10-31","Poderiam ter versão em inglês.","ruido"),
("U-076","rede","2026-11-16","sinceramente nem sei se vou continuar usando, ainda avaliando","ruido"),
]

def main():
    base = Path(__file__).resolve().parent.parent  # pasta data/
    linhas = sorted(R, key=lambda r: (r[2], r[0]))  # ordem cronológica
    principal, gabarito = [], []
    for i, (uid, canal, data, texto, tema) in enumerate(linhas, start=1):
        fid = f"FB-{i:03d}"
        principal.append({
            "feedback_id": fid,
            "user_id": uid,
            "persona": PERSONA[uid],
            "canal": CANAIS[canal],
            "data": data,
            "texto": texto,
            "dados_ficticios": "sim",
        })
        gabarito.append({"feedback_id": fid, "tema_interno": tema})

    with open(base / "feedbacks_ficticios.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(principal[0].keys()))
        w.writeheader(); w.writerows(principal)
    with open(base / "generation" / "gabarito_interno.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["feedback_id", "tema_interno"])
        w.writeheader(); w.writerows(gabarito)
    print(f"{len(principal)} feedbacks gerados.")

if __name__ == "__main__":
    main()

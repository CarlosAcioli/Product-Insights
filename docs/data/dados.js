window.DADOS = {
 "meta": {
  "dados_ficticios": true,
  "aviso": "Protótipo com dados FICTÍCIOS. Os padrões, hipóteses e experimentos não são problemas reais comprovados da YouShop. A decisão final é do profissional de Produto.",
  "gerado_em": "2026-11-28T19:16:18+00:00",
  "data_referencia": "2026-11-20",
  "total_feedbacks": 100,
  "total_usuarios": 76,
  "total_padroes": 13,
  "total_padroes_priorizados": 12,
  "pesos": {
   "alcance": 0.3,
   "severidade": 0.25,
   "tendencia": 0.2,
   "etapa": 0.15,
   "confianca": 0.1
  },
  "descricao_criterios": {
   "alcance": "Quantos usuários distintos relataram o problema, em relação ao maior padrão.",
   "severidade": "Gravidade descrita nos relatos (baixa, média ou alta), não a quantidade deles.",
   "tendencia": "Se os relatos aumentaram nos últimos 45 dias em relação aos 45 anteriores.",
   "etapa": "Importância ilustrativa da etapa da jornada afetada (comissão pesa mais que suporte).",
   "confianca": "Qualidade das evidências: usuários, canais, coerência do padrão e extração."
  },
  "importancia_etapas": {
   "comissao_e_pagamento": 1.0,
   "venda_e_atribuicao": 0.9,
   "geracao_e_divulgacao_do_link": 0.8,
   "acompanhamento_de_desempenho": 0.8,
   "cadastro_do_produto": 0.7,
   "descoberta_e_inscricao_de_creators": 0.6,
   "suporte_e_atendimento": 0.5,
   "outra_ou_indefinida": 0.3
  },
  "valor_severidade": {
   "baixa": 0.2,
   "media": 0.6,
   "alta": 1.0
  }
 },
 "padroes": [
  {
   "padrao_id": "P-01.1",
   "nome": "Descontos, estornos e alteração de status de vendas sem aviso ou explicação",
   "descricao": "Subtema do padrão P-01: Dúvidas e falta de clareza sobre prazos, regras e cálculo de comissões",
   "coerente": true,
   "padrao_pai": "P-01",
   "origem": "dividido",
   "observacao": "Dividido do padrão P-01, apontado como misto pela IA.",
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "alta",
   "pontuacao": {
    "total": 78.8,
    "criterios": {
     "alcance": {
      "valor": 0.8,
      "peso": 0.3,
      "contribuicao": 24.0,
      "explicacao": "8 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.56,
      "peso": 0.25,
      "contribuicao": 14.0,
      "explicacao": "Severidade relatada: 1 alta, 7 média, 2 baixa (média ponderada 0.56); 1 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.8,
      "peso": 0.2,
      "contribuicao": 16.0,
      "explicacao": "7 relatos nos últimos 45 dias contra 1 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 0.99,
      "peso": 0.15,
      "contribuicao": 14.8,
      "explicacao": "Etapa predominante: comissao_e_pagamento (importância média 0.99, ilustrativa)."
     },
     "confianca": {
      "valor": 1.0,
      "peso": 0.1,
      "contribuicao": 10.0,
      "explicacao": "8 usuários, 4 canais, padrão coerente, 10/10 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 10,
    "usuarios_distintos": 8,
    "personas": {
     "creator": 10
    },
    "canais": {
     "Reunião com usuário": 2,
     "Ticket de suporte": 5,
     "Avaliação na loja de apps": 2,
     "Rede social": 1
    },
    "feedbacks_por_mes": {
     "2026-07": 1,
     "2026-08": 1,
     "2026-10": 5,
     "2026-11": 3
    },
    "data_inicio": "2026-07-30",
    "data_fim": "2026-11-19",
    "tipo_relato": {
     "problema": 8,
     "duvida": 2
    },
    "severidade": {
     "media": 7,
     "baixa": 2,
     "alta": 1
    },
    "etapa_jornada": {
     "comissao_e_pagamento": 9,
     "venda_e_atribuicao": 1
    },
    "com_extracao": 10
   },
   "relatos": [
    {
     "feedback_id": "FB-022",
     "user_id": "U-021",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-07-30",
     "texto": "A comissão do mês veio menor do que eu calculei e ninguém me explicou a diferença.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O valor da comissão recebida no mês veio menor do que o calculado e a diferença não foi explicada pelo suporte.",
     "trechos_extraidos": [
      "A comissão do mês veio menor do que eu calculei e ninguém me explicou a diferença."
     ]
    },
    {
     "feedback_id": "FB-030",
     "user_id": "U-022",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-08-18",
     "texto": "Venda aparece como concluída, mas o saldo disponível está zerado. Preciso entender a regra.",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "A venda aparece como concluída, mas o saldo disponível está zerado.",
     "trechos_extraidos": [
      "Venda aparece como concluída, mas o saldo disponível está zerado.",
      "Preciso entender a regra."
     ]
    },
    {
     "feedback_id": "FB-054",
     "user_id": "U-052",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-10-02",
     "texto": "Minha comissão sumiu do saldo. Disseram que foi cancelamento do pedido mas ninguém me avisou.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O saldo da comissão desapareceu devido ao cancelamento de um pedido sem aviso prévio ao usuário.",
     "trechos_extraidos": [
      "Minha comissão sumiu do saldo.",
      "Disseram que foi cancelamento do pedido mas ninguém me avisou."
     ]
    },
    {
     "feedback_id": "FB-061",
     "user_id": "U-053",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-10-10",
     "texto": "Venda estornada e a comissão foi descontada sem explicação. Perdi dinheiro de uma divulgação que fiz de verdade.",
     "tipo_relato": "problema",
     "severidade": "alta",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "A venda foi estornada e a comissão foi descontada sem explicação.",
     "trechos_extraidos": [
      "Venda estornada e a comissão foi descontada sem explicação.",
      "Perdi dinheiro de uma divulgação que fiz de verdade."
     ]
    },
    {
     "feedback_id": "FB-067",
     "user_id": "U-054",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-10-15",
     "texto": "Não entendo por que a comissão que estava 'aprovada' voltou para 'pendente'.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O usuário relata que o status da comissão mudou de aprovada para pendente.",
     "trechos_extraidos": [
      "Não entendo por que a comissão que estava 'aprovada' voltou para 'pendente'."
     ]
    },
    {
     "feedback_id": "FB-074",
     "user_id": "U-055",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-10-23",
     "texto": "comissão descontada por devolução e a gente nem é avisado, muito injusto",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O usuário teve a comissão descontada devido a uma devolução sem receber aviso prévio.",
     "trechos_extraidos": [
      "comissão descontada por devolução e a gente nem é avisado, muito injusto"
     ]
    },
    {
     "feedback_id": "FB-079",
     "user_id": "U-052",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-10-29",
     "texto": "Preciso saber quando uma venda pode ser cancelada e quanto tempo isso afeta minha comissão.",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O usuário tem dúvidas sobre as regras de cancelamento de vendas e o impacto no recebimento da comissão.",
     "trechos_extraidos": [
      "Preciso saber quando uma venda pode ser cancelada e quanto tempo isso afeta minha comissão."
     ]
    },
    {
     "feedback_id": "FB-091",
     "user_id": "U-020",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-11-10",
     "texto": "Não tenho como conferir como a comissão foi calculada, só vejo o valor final.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O usuário relata que não é possível verificar o cálculo da comissão, apenas o valor final.",
     "trechos_extraidos": [
      "Não tenho como conferir como a comissão foi calculada, só vejo o valor final."
     ]
    },
    {
     "feedback_id": "FB-094",
     "user_id": "U-057",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-11-13",
     "texto": "Status da venda muda sozinho e não aparece o motivo.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "venda_e_atribuicao",
     "problema_relatado": "O status da venda é alterado automaticamente sem que o motivo seja exibido.",
     "trechos_extraidos": [
      "Status da venda muda sozinho e não aparece o motivo."
     ]
    },
    {
     "feedback_id": "FB-099",
     "user_id": "U-053",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-11-19",
     "texto": "Segue sem resposta: por que descontaram a comissão da venda de outubro?",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O usuário relata que houve um desconto na comissão da venda de outubro e que permanece sem resposta.",
     "trechos_extraidos": [
      "Segue sem resposta: por que descontaram a comissão da venda de outubro?"
     ]
    }
   ],
   "contrapontos": [
    {
     "feedback_id": "FB-031",
     "user_id": "U-065",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-08-19",
     "texto": "primeira comissão chegou certinha, curti demais",
     "tipo_relato": "elogio",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": null,
     "trechos_extraidos": [
      "primeira comissão chegou certinha, curti demais"
     ]
    }
   ],
   "limitacoes_automaticas": [
    "Há 1 relato(s) positivo(s) sobre a mesma etapa (FB-031): nem todos os usuários relatam o problema.",
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [
    "P-01.2",
    "P-10"
   ],
   "status_analise": "ok",
   "analise": {
    "resumo_problema": "Entre 2026-07-30 e 2026-11-19, foram registrados 10 relatos de 8 creators distintos (8 relatados como problema e 2 como dúvida; sendo 7 de severidade média, 2 baixa e 1 alta, concentrados principalmente em 5 tickets de suporte, além de 2 reuniões com usuário, 2 avaliações na loja de apps e 1 rede social) sobre descontos, estornos, redução de saldo disponível e alterações de status de vendas e comissões sem aviso prévio, sem exibição do motivo e sem detalhamento de como os valores foram calculados.",
    "evidencias": [
     {
      "feedback_id": "FB-022",
      "trecho": "A comissão do mês veio menor do que eu calculei e ninguém me explicou a diferença."
     },
     {
      "feedback_id": "FB-054",
      "trecho": "Minha comissão sumiu do saldo. Disseram que foi cancelamento do pedido mas ninguém me avisou."
     },
     {
      "feedback_id": "FB-067",
      "trecho": "Não entendo por que a comissão que estava 'aprovada' voltou para 'pendente'."
     },
     {
      "feedback_id": "FB-091",
      "trecho": "Não tenho como conferir como a comissão foi calculada, só vejo o valor final."
     },
     {
      "feedback_id": "FB-094",
      "trecho": "Status da venda muda sozinho e não aparece o motivo."
     }
    ],
    "possiveis_causas": [
     "O painel do creator pode não exibir o histórico de alterações de status nem os motivos associados (como cancelamentos, devoluções ou estornos), fazendo com que as mudanças pareçam inexplicadas.",
     "Possivelmente não há notificações ativas ou alertas visuais informando o creator quando ocorre um cancelamento, devolução ou reversão de status de comissão.",
     "A interface atual pode apresentar apenas o valor final consolidado da comissão, sem expor as regras de prazo de liberação nem o detalhamento do cálculo aplicado sobre cada venda.",
     "Talvez falte clareza na comunicação prévia sobre a janela de tempo em que uma venda ainda está sujeita a cancelamento ou estorno após a divulgação."
    ],
    "hipotese_produto": "Acreditamos que exibir o detalhamento do cálculo da comissão, o histórico de mudanças de status com o respectivo motivo e alertas sobre estornos ou cancelamentos para os creators na área de vendas e saldo vai reduzir dúvidas, reclamações e tickets de suporte sobre descontos e alterações de comissão, porque os relatos mostram que os creators não conseguem conferir como o valor é calculado nem entendem por que suas comissões mudam de status ou diminuem sem aviso.",
    "recomendacao": "Adicionar, na tela de extrato de vendas e comissões do painel do creator, um detalhamento do cálculo por venda (valor base, percentual de comissão e eventuais descontos), um registro de histórico de status com o motivo da mudança (ex.: cancelamento, devolução ou regra de prazo para liberação do saldo), informações claras sobre a janela de cancelamento e notificações no produto ou por e-mail sempre que houver estorno ou alteração de status.",
    "experimento": {
     "tipo": "Teste de protótipo interativo com entrevistas moderadas",
     "descricao": "Criar um protótipo navegável de baixo custo (ex.: Figma) da tela de extrato de vendas e comissões do painel do creator contendo simulações de venda cancelada, venda estornada por devolução, reversão de status e cálculo detalhado, acompanhado de exemplos de mensagens de aviso. Apresentar cenários práticos a creators e observar se conseguem explicar sozinhos por que o saldo mudou e como o valor foi calculado.",
     "publico": "Creators ativos da plataforma, priorizando incluir perfis que já tiveram dúvidas ou tickets relacionados a comissões e saldo.",
     "duracao_sugerida": "1 semana para preparação do protótipo e execução das sessões com os participantes.",
     "criterio_de_decisao": "Validar a hipótese se a maioria dos participantes conseguir identificar corretamente, sem ajuda externa, o motivo da alteração de status ou do desconto e conferir o cálculo da comissão nos cenários simulados; descartar ou ajustar o desenho se os usuários continuarem sem compreender as regras de prazo, cálculo ou motivo dos estornos."
    },
    "metrica_sucesso": {
     "nome": "Taxa de tickets de suporte por dúvidas ou reclamações sobre alteração, desconto ou cálculo de comissões",
     "definicao": "Proporção de tickets de suporte abertos por creators cujo motivo seja dúvida ou reclamação sobre descontos, estornos, mudança de status ou divergência no cálculo de comissões, dividida pelo total de creators ativos ou pelo total de eventos de estorno/alteração no período.",
     "direcao": "reduzir",
     "observacao_baseline": "O valor atual dessa métrica não é conhecido pelos relatos e precisa ser medido nos dados históricos de atendimento e operação antes da realização de qualquer experimento em produção."
    },
    "limitacoes": [
     "Há 1 relato positivo sobre a mesma etapa (FB-031, em que o creator afirma que a primeira comissão chegou certinha), indicando que nem todos os usuários relatam ou enfrentam o problema.",
     "Base fictícia: não existem dados reais de uso, volumetria de estornos ou desempenho da YouShop.",
     "Os relatos refletem apenas percepções e dúvidas dos usuários (10 relatos de 8 creators), não medições do sistema; possíveis falhas técnicas no cálculo, no saldo ou na atualização de status não foram verificadas e exigem investigação humana.",
     "Metade dos relatos do padrão (5 de 10) provém de tickets de suporte e há múltiplos relatos de mesmos usuários (10 relatos para 8 usuários distintos), o que pode representar um viés de canal e não refletir a proporção real do problema na base total.",
     "É necessária validação técnica e operacional humana para confirmar se os motivos de cancelamento, devolução e as regras de prazo já existem estruturados nos dados das marcas e produtores para serem exibidos aos creators."
    ]
   },
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-03",
   "nome": "Dificuldade em visualizar cliques e métricas de desempenho dos links",
   "descricao": "Os usuários relatam falta de clareza, ausência de dados ou dificuldade em entender os cliques, a origem e o desempenho de seus links de divulgação no painel.",
   "coerente": true,
   "padrao_pai": null,
   "origem": "original",
   "observacao": null,
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "alta",
   "pontuacao": {
    "total": 74.8,
    "criterios": {
     "alcance": {
      "valor": 1.0,
      "peso": 0.3,
      "contribuicao": 30.0,
      "explicacao": "10 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.36,
      "peso": 0.25,
      "contribuicao": 9.0,
      "explicacao": "Severidade relatada: 0 alta, 4 média, 6 baixa (média ponderada 0.36); 0 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.692,
      "peso": 0.2,
      "contribuicao": 13.8,
      "explicacao": "8 relatos nos últimos 45 dias contra 3 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 0.8,
      "peso": 0.15,
      "contribuicao": 12.0,
      "explicacao": "Etapa predominante: acompanhamento_de_desempenho (importância média 0.80, ilustrativa)."
     },
     "confianca": {
      "valor": 1.0,
      "peso": 0.1,
      "contribuicao": 10.0,
      "explicacao": "10 usuários, 4 canais, padrão coerente, 12/12 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 12,
    "usuarios_distintos": 10,
    "personas": {
     "creator": 12
    },
    "canais": {
     "Ticket de suporte": 5,
     "Avaliação na loja de apps": 2,
     "Rede social": 3,
     "Reunião com usuário": 2
    },
    "feedbacks_por_mes": {
     "2026-07": 1,
     "2026-09": 1,
     "2026-10": 9,
     "2026-11": 1
    },
    "data_inicio": "2026-07-20",
    "data_fim": "2026-11-09",
    "tipo_relato": {
     "duvida": 6,
     "problema": 4,
     "sugestao": 2
    },
    "severidade": {
     "baixa": 6,
     "media": 4,
     "nao_aplicavel": 2
    },
    "etapa_jornada": {
     "acompanhamento_de_desempenho": 11,
     "geracao_e_divulgacao_do_link": 1
    },
    "com_extracao": 12
   },
   "relatos": [
    {
     "feedback_id": "FB-017",
     "user_id": "U-013",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-07-20",
     "texto": "Gostaria de ver quantos cliques o meu link teve, não encontrei onde.",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário não encontrou a contagem de cliques do seu link.",
     "trechos_extraidos": [
      "Gostaria de ver quantos cliques o meu link teve, não encontrei onde."
     ]
    },
    {
     "feedback_id": "FB-043",
     "user_id": "U-001",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-09-14",
     "texto": "Não sei se as pessoas estão clicando no meu link.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário relata incerteza sobre a ocorrência de cliques no seu link de divulgação.",
     "trechos_extraidos": [
      "Não sei se as pessoas estão clicando no meu link."
     ]
    },
    {
     "feedback_id": "FB-055",
     "user_id": "U-003",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-10-03",
     "texto": "Não sei se meu link está funcionando. Postei ontem e não aparece nada, nem sei se é normal.",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário tem dúvidas se o seu link está funcionando e se a ausência de registros é normal.",
     "trechos_extraidos": [
      "Não sei se meu link está funcionando.",
      "Postei ontem e não aparece nada, nem sei se é normal."
     ]
    },
    {
     "feedback_id": "FB-056",
     "user_id": "U-004",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-10-05",
     "texto": "alguém mais acha confuso o painel de cliques da plataforma? já postei 3x e não sei dizer qual post trouxe gente",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário acha o painel de cliques confuso e não consegue identificar qual post gerou visitas.",
     "trechos_extraidos": [
      "alguém mais acha confuso o painel de cliques da plataforma?",
      "já postei 3x e não sei dizer qual post trouxe gente"
     ]
    },
    {
     "feedback_id": "FB-058",
     "user_id": "U-005",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-10-08",
     "texto": "Não entendo os resultados da minha divulgação. Aparece um número de cliques e outro de vendas, mas não sei como se relacionam.",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário relata que não entende a relação entre os cliques e as vendas nos resultados de sua divulgação.",
     "trechos_extraidos": [
      "Não entendo os resultados da minha divulgação.",
      "Aparece um número de cliques e outro de vendas, mas não sei como se relacionam."
     ]
    },
    {
     "feedback_id": "FB-062",
     "user_id": "U-006",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-10-11",
     "texto": "Quando eu mando o link no grupo do WhatsApp eu fico no escuro. Não tem como saber se alguém abriu.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário relata falta de visibilidade sobre cliques ou acessos no link divulgado no WhatsApp.",
     "trechos_extraidos": [
      "Quando eu mando o link no grupo do WhatsApp eu fico no escuro.",
      "Não tem como saber se alguém abriu."
     ]
    },
    {
     "feedback_id": "FB-065",
     "user_id": "U-007",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-10-14",
     "texto": "App bom, mas faltam dados de acompanhamento dos meus links. Fico sem saber o que funcionou.",
     "tipo_relato": "sugestao",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "Falta de dados para acompanhar o desempenho dos links.",
     "trechos_extraidos": [
      "App bom, mas faltam dados de acompanhamento dos meus links.",
      "Fico sem saber o que funcionou."
     ]
    },
    {
     "feedback_id": "FB-069",
     "user_id": "U-008",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-10-17",
     "texto": "Minha dúvida é se o link que gerei está ativo. Cliquei nele e abriu, mas no painel continua zerado.",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "geracao_e_divulgacao_do_link",
     "problema_relatado": "O usuário tem dúvidas se o link gerado está ativo porque o painel continua zerado mesmo após o clique.",
     "trechos_extraidos": [
      "Minha dúvida é se o link que gerei está ativo.",
      "Cliquei nele e abriu, mas no painel continua zerado."
     ]
    },
    {
     "feedback_id": "FB-070",
     "user_id": "U-001",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-10-19",
     "texto": "Voltei a perguntar: como eu sei de qual rede veio o clique? Tenho link no Instagram e no TikTok e vejo tudo junto.",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário não sabe de qual rede social vieram os cliques porque as informações aparecem consolidadas.",
     "trechos_extraidos": [
      "como eu sei de qual rede veio o clique?",
      "Tenho link no Instagram e no TikTok e vejo tudo junto."
     ]
    },
    {
     "feedback_id": "FB-072",
     "user_id": "U-009",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-10-21",
     "texto": "Postei o link do produto faz 5 dias e o painel mostra 0. Será que ninguém clicou ou eu fiz algo errado?",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O painel exibe zero visualizações ou cliques após cinco dias da postagem do link.",
     "trechos_extraidos": [
      "Postei o link do produto faz 5 dias e o painel mostra 0.",
      "Será que ninguém clicou ou eu fiz algo errado?"
     ]
    },
    {
     "feedback_id": "FB-075",
     "user_id": "U-010",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-10-24",
     "texto": "Eu queria um relatório simples: quantas pessoas viram, quantas clicaram, quantas compraram. Hoje eu junto tudo de cabeça.",
     "tipo_relato": "sugestao",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário relata a falta de um relatório simples de visualizações, cliques e compras.",
     "trechos_extraidos": [
      "Eu queria um relatório simples: quantas pessoas viram, quantas clicaram, quantas compraram.",
      "Hoje eu junto tudo de cabeça."
     ]
    },
    {
     "feedback_id": "FB-090",
     "user_id": "U-005",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-11-09",
     "texto": "difícil saber se a divulgação valeu a pena sem sair planilhando por fora",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "Dificuldade em avaliar o retorno da divulgação sem o uso de planilhas externas.",
     "trechos_extraidos": [
      "difícil saber se a divulgação valeu a pena sem sair planilhando por fora"
     ]
    }
   ],
   "contrapontos": [
    {
     "feedback_id": "FB-060",
     "user_id": "U-015",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-10-10",
     "texto": "Pra mim o painel de cliques é bem claro, uso toda semana e consigo ver o que rende mais.",
     "tipo_relato": "elogio",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": null,
     "trechos_extraidos": [
      "Pra mim o painel de cliques é bem claro, uso toda semana e consigo ver o que rende mais."
     ]
    },
    {
     "feedback_id": "FB-077",
     "user_id": "U-016",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-10-27",
     "texto": "Acompanho meus links sem dificuldade, o painel mostra tudo que eu preciso.",
     "tipo_relato": "elogio",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": null,
     "trechos_extraidos": [
      "Acompanho meus links sem dificuldade, o painel mostra tudo que eu preciso."
     ]
    }
   ],
   "limitacoes_automaticas": [
    "9 dos 12 relatos (75%) estão concentrados em 2026-10; pode refletir um evento pontual.",
    "Há 2 relato(s) positivo(s) sobre a mesma etapa (FB-060, FB-077): nem todos os usuários relatam o problema.",
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [
    "P-02.2",
    "P-08"
   ],
   "status_analise": "ok",
   "analise": {
    "resumo_problema": "Creators relatam dificuldade para encontrar, interpretar e acompanhar o desempenho dos links de divulgação no painel da plataforma (12 relatos de 10 usuários distintos entre 2026-07-20 e 2026-11-09, sendo 6 dúvidas, 4 problemas e 2 sugestões). As queixas concentram-se em não localizar onde visualizar cliques, incerteza se o link está ativo quando a contagem aparece zerada, falta de clareza sobre a relação entre cliques e vendas e impossibilidade de identificar de qual canal ou postagem vieram os acessos.",
    "evidencias": [
     {
      "feedback_id": "FB-017",
      "trecho": "Gostaria de ver quantos cliques o meu link teve, não encontrei onde."
     },
     {
      "feedback_id": "FB-055",
      "trecho": "Não sei se meu link está funcionando. Postei ontem e não aparece nada, nem sei se é normal."
     },
     {
      "feedback_id": "FB-058",
      "trecho": "Não entendo os resultados da minha divulgação. Aparece um número de cliques e outro de vendas, mas não sei como se relacionam."
     },
     {
      "feedback_id": "FB-069",
      "trecho": "Minha dúvida é se o link que gerei está ativo. Cliquei nele e abriu, mas no painel continua zerado."
     },
     {
      "feedback_id": "FB-070",
      "trecho": "Voltei a perguntar: como eu sei de qual rede veio o clique? Tenho link no Instagram e no TikTok e vejo tudo junto."
     },
     {
      "feedback_id": "FB-075",
      "trecho": "Eu queria um relatório simples: quantas pessoas viram, quantas clicaram, quantas compraram. Hoje eu junto tudo de cabeça."
     }
    ],
    "possiveis_causas": [
     "A localização ou a organização da área de métricas no painel pode estar pouco intuitiva para parte dos creators, dificultando encontrar a contagem de cliques.",
     "O painel possivelmente não informa o status de ativação do link, o prazo esperado para atualização dos dados ou eventuais critérios de contabilização (como cliques próprios), gerando dúvida quando o contador permanece zerado.",
     "Os indicadores de cliques e vendas podem estar exibidos de forma desconectada, sem explicação visual ou textual de como as etapas se relacionam.",
     "A plataforma talvez não disponibilize identificação ou segmentação de links por canal de origem e por postagem, dificultando comparar onde a divulgação gerou resultado."
    ],
    "hipotese_produto": "Acreditamos que exibir o status do link com explicação sobre atualização de cliques, organizar cliques e vendas em uma visão sequencial com legenda e permitir rotular links por canal de divulgação no painel de métricas para creators vai aumentar a compreensão do desempenho e reduzir dúvidas sobre o funcionamento dos links, porque os relatos indicam dificuldade para encontrar cliques, insegurança com contadores zerados e falta de visibilidade por origem.",
    "recomendacao": "No painel de links e desempenho dos creators, implementar quatro ajustes específicos: (1) posicionar o resumo de cliques de forma visível na tela principal do painel do creator; (2) exibir o indicador de status do link (ativo) acompanhado de texto explicativo sobre o prazo de atualização dos dados e eventuais regras de filtragem de cliques; (3) apresentar cliques e vendas em sequência de funil com legenda explicativa da relação entre eles; e (4) adicionar um campo opcional de rótulo de canal ao gerar ou editar um link para permitir a visualização segmentada por origem no painel.",
    "experimento": {
     "tipo": "Teste de usabilidade com protótipo clicável",
     "descricao": "Criar um protótipo interativo do painel de links do creator contendo o acesso destacado aos cliques, o indicador de status com aviso de atualização, a leitura em funil (cliques e vendas) e o filtro por rótulo de canal. Conduzir sessões remotas curtas com tarefas práticas: localizar os cliques de um link, interpretar um cenário de link recém-postado com contagem zerada e identificar qual rede social gerou mais cliques.",
     "publico": "Creators ativos da YouShop que já geraram links de divulgação, incluindo tanto usuários que relataram dúvidas no suporte quanto usuários sem histórico de reclamações.",
     "duracao_sugerida": "2 semanas (recrutamento, execução das sessões e consolidação dos achados).",
     "criterio_de_decisao": "Validar a proposta para desenvolvimento caso a maioria dos participantes conclua as tarefas de localizar cliques, explicar corretamente o estado zerado e identificar a origem dos cliques sem auxílio; descartar ou redesenhar os elementos nos quais persistirem dúvidas de leitura ou localização."
    },
    "metrica_sucesso": {
     "nome": "Taxa de tickets de suporte de creators por dúvidas sobre cliques e desempenho de links",
     "definicao": "Razão entre o número de creators distintos que abrem tickets de suporte sobre localização de cliques, funcionamento de links, atualização de contagem ou origem de acessos e o total de creators distintos com pelo menos um link gerado no mesmo período.",
     "direcao": "reduzir",
     "observacao_baseline": "O valor atual (baseline) não é conhecido a partir dos relatos do dossiê e precisa ser medido nos registros reais de suporte e de uso da plataforma antes do experimento ou de qualquer alteração em produção."
    },
    "limitacoes": [
     "Nove dos 12 relatos (75%) estão concentrados em 2026-10, o que pode refletir um evento pontual naquele mês e exige verificação humana no histórico operacional da plataforma.",
     "Há 2 relatos positivos sobre a mesma etapa (FB-060 e FB-077), indicando que nem todos os creators enfrentam dificuldade com o painel atual.",
     "A base é fictícia e não traz dados reais de uso, volume total de creators ativos ou desempenho real da YouShop.",
     "Os relatos representam percepções subjetivas dos usuários e não medições técnicas; é necessária validação humana nos logs do sistema para verificar se existem falhas ou atrasos reais de rastreamento antes de assumir que o problema é apenas de clareza da interface.",
     "A maior parte dos relatos tem severidade baixa (6) ou média (4) e metade (6) é classificada como dúvida, exigindo validação humana de Produto para definir a prioridade frente a outras demandas."
    ]
   },
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-01.2",
   "nome": "Dúvidas sobre prazos de liberação e datas de repasse da comissão",
   "descricao": "Subtema do padrão P-01: Dúvidas e falta de clareza sobre prazos, regras e cálculo de comissões",
   "coerente": true,
   "padrao_pai": "P-01",
   "origem": "dividido",
   "observacao": "Dividido do padrão P-01, apontado como misto pela IA.",
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "alta",
   "pontuacao": {
    "total": 67.0,
    "criterios": {
     "alcance": {
      "valor": 0.5,
      "peso": 0.3,
      "contribuicao": 15.0,
      "explicacao": "5 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.6,
      "peso": 0.25,
      "contribuicao": 15.0,
      "explicacao": "Severidade relatada: 1 alta, 3 média, 1 baixa (média ponderada 0.60); 1 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.6,
      "peso": 0.2,
      "contribuicao": 12.0,
      "explicacao": "2 relatos nos últimos 45 dias contra 1 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 1.0,
      "peso": 0.15,
      "contribuicao": 15.0,
      "explicacao": "Etapa predominante: comissao_e_pagamento (importância média 1.00, ilustrativa)."
     },
     "confianca": {
      "valor": 1.0,
      "peso": 0.1,
      "contribuicao": 10.0,
      "explicacao": "5 usuários, 3 canais, padrão coerente, 6/6 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 6,
    "usuarios_distintos": 5,
    "personas": {
     "creator": 6
    },
    "canais": {
     "Ticket de suporte": 2,
     "Rede social": 3,
     "Reunião com usuário": 1
    },
    "feedbacks_por_mes": {
     "2026-06": 2,
     "2026-08": 1,
     "2026-09": 1,
     "2026-10": 1,
     "2026-11": 1
    },
    "data_inicio": "2026-06-10",
    "data_fim": "2026-11-20",
    "tipo_relato": {
     "duvida": 2,
     "problema": 3,
     "sugestao": 1
    },
    "severidade": {
     "media": 3,
     "baixa": 1,
     "alta": 1,
     "nao_aplicavel": 1
    },
    "etapa_jornada": {
     "comissao_e_pagamento": 6
    },
    "com_extracao": 6
   },
   "relatos": [
    {
     "feedback_id": "FB-003",
     "user_id": "U-018",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-06-10",
     "texto": "Minha venda aprovou há 12 dias e a comissão ainda não caiu. Quando vou receber?",
     "tipo_relato": "duvida",
     "severidade": "media",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "A comissão não foi creditada doze dias após a aprovação da venda.",
     "trechos_extraidos": [
      "Minha venda aprovou há 12 dias e a comissão ainda não caiu.",
      "Quando vou receber?"
     ]
    },
    {
     "feedback_id": "FB-008",
     "user_id": "U-019",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-06-25",
     "texto": "Não entendi o prazo de liberação da comissão. Tem dia certo pra cair?",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O usuário tem dúvidas sobre o prazo de liberação da comissão.",
     "trechos_extraidos": [
      "Não entendi o prazo de liberação da comissão.",
      "Tem dia certo pra cair?"
     ]
    },
    {
     "feedback_id": "FB-025",
     "user_id": "U-018",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-08-05",
     "texto": "plataforma boa mas o repasse da comissão é uma incógnita, cada hora cai num dia",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O usuário relata que a data de repasse da comissão é incerta e varia a cada pagamento.",
     "trechos_extraidos": [
      "o repasse da comissão é uma incógnita, cada hora cai num dia"
     ]
    },
    {
     "feedback_id": "FB-045",
     "user_id": "U-024",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-09-16",
     "texto": "Eu dependo desse dinheiro para pagar edição de vídeo. Atrasou duas vezes e eu fiquei no prejuízo.",
     "tipo_relato": "problema",
     "severidade": "alta",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O pagamento da comissão atrasou duas vezes.",
     "trechos_extraidos": [
      "Eu dependo desse dinheiro para pagar edição de vídeo.",
      "Atrasou duas vezes e eu fiquei no prejuízo."
     ]
    },
    {
     "feedback_id": "FB-080",
     "user_id": "U-026",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-10-30",
     "texto": "comissão chegando em dia diferente do combinado, alguém sabe se mudou a regra?",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O usuário relata que a comissão está chegando em dia diferente do combinado.",
     "trechos_extraidos": [
      "comissão chegando em dia diferente do combinado, alguém sabe se mudou a regra?"
     ]
    },
    {
     "feedback_id": "FB-100",
     "user_id": "U-021",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-11-20",
     "texto": "dá pra mostrar na tela quando a comissão vai cair? seria o mínimo",
     "tipo_relato": "sugestao",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O usuário relata a falta de exibição da data de pagamento da comissão na tela.",
     "trechos_extraidos": [
      "dá pra mostrar na tela quando a comissão vai cair? seria o mínimo"
     ]
    }
   ],
   "contrapontos": [
    {
     "feedback_id": "FB-031",
     "user_id": "U-065",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-08-19",
     "texto": "primeira comissão chegou certinha, curti demais",
     "tipo_relato": "elogio",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": null,
     "trechos_extraidos": [
      "primeira comissão chegou certinha, curti demais"
     ]
    }
   ],
   "limitacoes_automaticas": [
    "Há 1 relato(s) positivo(s) sobre a mesma etapa (FB-031): nem todos os usuários relatam o problema.",
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [
    "P-01.1",
    "P-10"
   ],
   "status_analise": "ok",
   "analise": {
    "resumo_problema": "Entre 2026-06-10 e 2026-11-20, 5 creators distintos registraram 6 relatos (2 em ticket de suporte, 3 em rede social e 1 em reunião com usuário) demonstrando falta de clareza sobre o prazo de liberação das comissões e imprevisibilidade quanto à data em que o repasse cai, gerando dúvidas, percepção de atraso e impacto financeiro para quem depende do valor.",
    "evidencias": [
     {
      "feedback_id": "FB-003",
      "trecho": "Minha venda aprovou há 12 dias e a comissão ainda não caiu. Quando vou receber?"
     },
     {
      "feedback_id": "FB-008",
      "trecho": "Não entendi o prazo de liberação da comissão. Tem dia certo pra cair?"
     },
     {
      "feedback_id": "FB-025",
      "trecho": "o repasse da comissão é uma incógnita, cada hora cai num dia"
     },
     {
      "feedback_id": "FB-045",
      "trecho": "Atrasou duas vezes e eu fiquei no prejuízo."
     },
     {
      "feedback_id": "FB-080",
      "trecho": "comissão chegando em dia diferente do combinado, alguém sabe se mudou a regra?"
     },
     {
      "feedback_id": "FB-100",
      "trecho": "dá pra mostrar na tela quando a comissão vai cair?"
     }
    ],
    "possiveis_causas": [
     "As regras e os prazos de liberação e repasse de comissões podem não estar visíveis ou explicados de forma clara na interface para creators.",
     "A data prevista de pagamento de cada comissão após a aprovação da venda possivelmente não é exibida na tela, gerando incerteza sobre quando o valor será depositado.",
     "Variações normais no calendário de repasse (como dias úteis, feriados ou janelas de pagamento) talvez não estejam comunicadas previamente, sendo percebidas como atrasos ou mudanças de regra.",
     "Eventuais diferenças de prazo entre produtos, marcas ou períodos podem não estar sinalizadas no painel do creator."
    ],
    "hipotese_produto": "Acreditamos que exibir na tela de acompanhamento de comissões do painel do creator a data prevista de repasse e a regra de liberação aplicável para creators com vendas aprovadas vai reduzir dúvidas e a percepção de imprevisibilidade nos pagamentos, porque os relatos indicam que os creators não sabem qual é o prazo certo nem conseguem visualizar na tela quando a comissão vai cair.",
    "recomendacao": "Adicionar, na tela de acompanhamento de comissões do painel do creator, um indicador da data prevista de repasse para cada venda aprovada acompanhado de uma explicação objetiva da regra de contagem do prazo, voltado aos creators com comissões em andamento.",
    "experimento": {
     "tipo": "Protótipo com entrevistas e revisão das regras operacionais",
     "descricao": "Validar internamente as regras reais de liberação e repasse e apresentar um protótipo de baixa fidelidade da tela de comissões exibindo status da venda, regra de prazo e data prevista de pagamento para avaliar se elimina as dúvidas sem necessidade de desenvolvimento imediato.",
     "publico": "Creators ativos da plataforma, contemplando usuários com vendas já aprovadas e creators que já tiveram dúvidas sobre recebimento.",
     "duracao_sugerida": "2 semanas",
     "criterio_de_decisao": "A hipótese é validada se a maioria dos creators testados identificar sem ajuda a data prevista e a regra do repasse no protótipo; é descartada ou ajustada se continuarem relatando dúvida sobre o dia do pagamento ou interpretação de atraso."
    },
    "metrica_sucesso": {
     "nome": "Taxa de contatos de suporte sobre prazo e data de repasse",
     "definicao": "Proporção de creators com vendas aprovadas que abrem ticket ou contato de atendimento perguntando sobre prazo de liberação ou data de repasse, dividida pelo total de creators com vendas aprovadas no período.",
     "direcao": "reduzir",
     "observacao_baseline": "O valor atual dessa métrica não é conhecido pelos relatos fornecidos e precisa ser medido nos dados reais de transações e atendimento antes da execução do experimento."
    },
    "limitacoes": [
     "Base fictícia: não há dados reais de uso, volume de vendas nem de desempenho da YouShop.",
     "Há 1 relato positivo sobre a mesma etapa (FB-031), indicando que nem todos os creators enfrentam ou relatam o problema.",
     "Os relatos representam percepções de apenas 5 usuários em 6 registros, não sendo possível medir a incidência real do problema na base.",
     "Causas técnicas ou operacionais (como atrasos reais no processamento de pagamentos versus falta de comunicação da regra na interface) não foram verificadas e precisam de investigação humana com Financeiro e Engenharia.",
     "A descrição do padrão P-01.2 foi sugerida por IA e requer validação humana de Produto."
    ]
   },
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-06",
   "nome": "Demora e respostas insatisfatórias no atendimento de suporte",
   "descricao": "Os usuários relatam demora excessiva na resposta aos chamados, ausência de retorno e respostas padronizadas que demonstram falta de atenção ao problema relatado.",
   "coerente": false,
   "padrao_pai": null,
   "origem": "original",
   "observacao": "O relato FB-097 trata de dúvida geral sobre a continuidade de uso da plataforma e não aborda diretamente o atendimento de suporte.",
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "média",
   "pontuacao": {
    "total": 62.9,
    "criterios": {
     "alcance": {
      "valor": 0.6,
      "peso": 0.3,
      "contribuicao": 18.0,
      "explicacao": "6 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.714,
      "peso": 0.25,
      "contribuicao": 17.9,
      "explicacao": "Severidade relatada: 3 alta, 3 média, 1 baixa (média ponderada 0.71); 3 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.571,
      "peso": 0.2,
      "contribuicao": 11.4,
      "explicacao": "3 relatos nos últimos 45 dias contra 2 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 0.471,
      "peso": 0.15,
      "contribuicao": 7.1,
      "explicacao": "Etapa predominante: suporte_e_atendimento (importância média 0.47, ilustrativa)."
     },
     "confianca": {
      "valor": 0.85,
      "peso": 0.1,
      "contribuicao": 8.5,
      "explicacao": "6 usuários, 4 canais, padrão misto, 7/7 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 7,
    "usuarios_distintos": 6,
    "personas": {
     "creator": 4,
     "marca": 2,
     "produtor": 1
    },
    "canais": {
     "Avaliação na loja de apps": 2,
     "Rede social": 2,
     "Ticket de suporte": 2,
     "Reunião com usuário": 1
    },
    "feedbacks_por_mes": {
     "2026-07": 1,
     "2026-08": 1,
     "2026-09": 2,
     "2026-10": 1,
     "2026-11": 2
    },
    "data_inicio": "2026-07-12",
    "data_fim": "2026-11-16",
    "tipo_relato": {
     "problema": 6,
     "outro": 1
    },
    "severidade": {
     "alta": 3,
     "media": 3,
     "baixa": 1
    },
    "etapa_jornada": {
     "suporte_e_atendimento": 6,
     "outra_ou_indefinida": 1
    },
    "com_extracao": 7
   },
   "relatos": [
    {
     "feedback_id": "FB-015",
     "user_id": "U-034",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-07-12",
     "texto": "Abri chamado e ninguém respondeu em 5 dias.",
     "tipo_relato": "problema",
     "severidade": "alta",
     "etapa_jornada": "suporte_e_atendimento",
     "problema_relatado": "O usuário abriu um chamado e não obteve resposta em cinco dias.",
     "trechos_extraidos": [
      "Abri chamado e ninguém respondeu em 5 dias."
     ]
    },
    {
     "feedback_id": "FB-033",
     "user_id": "U-035",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-08-22",
     "texto": "suporte da plataforma some quando a gente mais precisa",
     "tipo_relato": "problema",
     "severidade": "alta",
     "etapa_jornada": "suporte_e_atendimento",
     "problema_relatado": "O usuário relata que o suporte da plataforma desaparece quando necessário.",
     "trechos_extraidos": [
      "suporte da plataforma some quando a gente mais precisa"
     ]
    },
    {
     "feedback_id": "FB-040",
     "user_id": "U-036",
     "persona": "marca",
     "canal": "Ticket de suporte",
     "data": "2026-09-09",
     "texto": "Terceiro e-mail sobre o mesmo problema de cadastro e a resposta é sempre um texto padrão.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "suporte_e_atendimento",
     "problema_relatado": "O usuário enviou vários e-mails sobre o mesmo problema de cadastro e recebeu apenas respostas padronizadas.",
     "trechos_extraidos": [
      "Terceiro e-mail sobre o mesmo problema de cadastro e a resposta é sempre um texto padrão."
     ]
    },
    {
     "feedback_id": "FB-049",
     "user_id": "U-037",
     "persona": "produtor",
     "canal": "Reunião com usuário",
     "data": "2026-09-25",
     "texto": "O suporte demora, e quando responde parece que não leu o que escrevi.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "suporte_e_atendimento",
     "problema_relatado": "O suporte demora a responder e envia respostas que parecem não considerar a mensagem enviada.",
     "trechos_extraidos": [
      "O suporte demora, e quando responde parece que não leu o que escrevi."
     ]
    },
    {
     "feedback_id": "FB-071",
     "user_id": "U-034",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-10-20",
     "texto": "Segue sem resposta o chamado que abri há 9 dias.",
     "tipo_relato": "problema",
     "severidade": "alta",
     "etapa_jornada": "suporte_e_atendimento",
     "problema_relatado": "O chamado aberto pelo usuário segue sem resposta após nove dias.",
     "trechos_extraidos": [
      "Segue sem resposta o chamado que abri há 9 dias."
     ]
    },
    {
     "feedback_id": "FB-088",
     "user_id": "U-038",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-11-07",
     "texto": "Atendimento fraco. Precisei repetir minha dúvida três vezes.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "suporte_e_atendimento",
     "problema_relatado": "O usuário relata que o atendimento foi fraco e que precisou repetir a sua dúvida três vezes.",
     "trechos_extraidos": [
      "Atendimento fraco.",
      "Precisei repetir minha dúvida três vezes."
     ]
    },
    {
     "feedback_id": "FB-097",
     "user_id": "U-076",
     "persona": "marca",
     "canal": "Rede social",
     "data": "2026-11-16",
     "texto": "sinceramente nem sei se vou continuar usando, ainda avaliando",
     "tipo_relato": "outro",
     "severidade": "baixa",
     "etapa_jornada": "outra_ou_indefinida",
     "problema_relatado": "O usuário relata que está avaliando se vai continuar usando a plataforma.",
     "trechos_extraidos": [
      "sinceramente nem sei se vou continuar usando, ainda avaliando"
     ]
    }
   ],
   "contrapontos": [
    {
     "feedback_id": "FB-051",
     "user_id": "U-067",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-09-29",
     "texto": "Quero agradecer ao time de suporte, resolveram meu problema rápido.",
     "tipo_relato": "elogio",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "suporte_e_atendimento",
     "problema_relatado": null,
     "trechos_extraidos": [
      "Quero agradecer ao time de suporte, resolveram meu problema rápido."
     ]
    }
   ],
   "limitacoes_automaticas": [
    "Há 1 relato(s) positivo(s) sobre a mesma etapa (FB-051): nem todos os usuários relatam o problema.",
    "A IA apontou este padrão como misto: os relatos podem tratar de assuntos diferentes.",
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [],
   "status_analise": "ok",
   "analise": {
    "resumo_problema": "O padrão P-06 reúne 7 relatos de 6 usuários distintos (4 creators, 2 marcas e 1 produtor) registrados entre 2026-07-12 e 2026-11-16, distribuídos entre avaliação na loja de apps (2), rede social (2), ticket de suporte (2) e reunião com usuário (1), com 6 relatos classificados como problema e 1 como outro, sendo 3 de severidade alta, 3 média e 1 baixa. Os usuários relatam demora prolongada ou ausência de retorno em chamados abertos e respostas padronizadas que demonstram falta de leitura do contexto informado, exigindo repetição da dúvida.",
    "evidencias": [
     {
      "feedback_id": "FB-015",
      "trecho": "Abri chamado e ninguém respondeu em 5 dias."
     },
     {
      "feedback_id": "FB-040",
      "trecho": "Terceiro e-mail sobre o mesmo problema de cadastro e a resposta é sempre um texto padrão."
     },
     {
      "feedback_id": "FB-049",
      "trecho": "O suporte demora, e quando responde parece que não leu o que escrevi."
     },
     {
      "feedback_id": "FB-071",
      "trecho": "Segue sem resposta o chamado que abri há 9 dias."
     },
     {
      "feedback_id": "FB-088",
      "trecho": "Atendimento fraco. Precisei repetir minha dúvida três vezes."
     }
    ],
    "possiveis_causas": [
     "O volume de chamados recebidos pode estar acima da capacidade atual de atendimento, possivelmente gerando filas longas e esperas de vários dias sem retorno.",
     "A triagem inicial de solicitações pode não estar estruturada por tipo de problema, o que talvez leve ao envio de respostas padronizadas incompatíveis com a dúvida real.",
     "A interface utilizada no atendimento pode não destacar o histórico de mensagens anteriores do usuário, fazendo com que atendentes possivelmente peçam informações repetidas ou não identifiquem recontatos.",
     "Os diferentes canais de entrada de dúvidas podem operar sem regras claras de priorização ou acompanhamento de prazo, resultando possivelmente em chamados sem resposta."
    ],
    "hipotese_produto": "Acreditamos que estruturar o envio de solicitações com categorização obrigatória do problema e destaque do histórico de interações no fluxo de suporte para creators, marcas e produtores vai reduzir a espera percebida e a repetição de contatos por respostas inadequadas, porque os relatos apontam chamados sem retorno por 5 a 9 dias e respostas padrão enviadas mesmo após múltiplos contatos sobre o mesmo caso.",
    "recomendacao": "Implementar, na central de suporte dentro da plataforma YouShop para creators, marcas e produtores, um formulário de abertura de chamado com seleção obrigatória de categoria do problema (como dúvida de cadastro ou suporte operacional), campos guiados de contexto, exibição do status com previsão de resposta para o usuário e bloqueio de envio de resposta padrão repetida em chamados reabertos.",
    "experimento": {
     "tipo": "Piloto controlado (Mágico de Oz) com análise prévia dos dados de uso",
     "descricao": "Aplicar uma versão simplificada de formulário estruturado por categoria na entrada de tickets na central de suporte da YouShop para metade dos novos chamados, direcionando-os a uma fila piloto na qual o atendente segue um checklist obrigatório de leitura do histórico antes de responder e fica proibido de enviar texto padrão em recontatos.",
     "publico": "Creators, marcas e produtores que abrirem novos tickets de suporte na plataforma durante o período do teste.",
     "duracao_sugerida": "2 semanas após a coleta do baseline histórico de chamados.",
     "criterio_de_decisao": "A hipótese será validada se os chamados do grupo piloto apresentarem redução consistente na taxa de recontato por resposta padrão e na proporção de tickets sem primeira resposta humana em 48 horas frente ao fluxo atual; caso não haja melhora ou o tempo de atendimento piore, a mudança será descartada ou revisada."
    },
    "metrica_sucesso": {
     "nome": "Taxa de chamados sem primeira resposta humana em 48 horas ou com recontato por resposta insatisfatória",
     "definicao": "Percentual de chamados abertos que ultrapassam 48 horas sem primeira resposta humana ou que recebem novo contato do mesmo usuário sobre o mesmo problema relatando resposta padrão ou falta de leitura do contexto, medido pelos registros da ferramenta de suporte.",
     "direcao": "reduzir",
     "observacao_baseline": "O valor atual desta métrica não é conhecido pelos relatos e precisa ser medido na base real de chamados antes do início do experimento."
    },
    "limitacoes": [
     "Há 1 relato positivo sobre a mesma etapa (FB-051, de um creator que agradeceu pela resolução rápida do suporte), mostrando que nem todos os usuários enfrentam o problema.",
     "A IA apontou este padrão como misto: os relatos podem tratar de assuntos diferentes, como o FB-097, que expressa dúvida sobre continuar usando a plataforma sem citar explicitamente o atendimento de suporte.",
     "Base fictícia: não há dados reais de uso, volume total de tickets, SLA vigente ou desempenho da YouShop.",
     "Os relatos representam percepções de 6 usuários em uma amostra pequena e não comprovam falhas técnicas ou operacionais sem auditoria humana nos logs e processos da ferramenta de atendimento."
    ]
   },
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-02.1",
   "nome": "Dificuldades e demora no fluxo de aprovação de inscrições de creators",
   "descricao": "Subtema do padrão P-02: Dificuldades de gestão e falta de visibilidade sobre creators",
   "coerente": true,
   "padrao_pai": "P-02",
   "origem": "dividido",
   "observacao": "Dividido do padrão P-02, apontado como misto pela IA.",
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "alta",
   "pontuacao": {
    "total": 62.0,
    "criterios": {
     "alcance": {
      "valor": 0.6,
      "peso": 0.3,
      "contribuicao": 18.0,
      "explicacao": "6 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.6,
      "peso": 0.25,
      "contribuicao": 15.0,
      "explicacao": "Severidade relatada: 1 alta, 5 média, 1 baixa (média ponderada 0.60); 1 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.5,
      "peso": 0.2,
      "contribuicao": 10.0,
      "explicacao": "2 relatos nos últimos 45 dias contra 2 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 0.6,
      "peso": 0.15,
      "contribuicao": 9.0,
      "explicacao": "Etapa predominante: descoberta_e_inscricao_de_creators (importância média 0.60, ilustrativa)."
     },
     "confianca": {
      "valor": 1.0,
      "peso": 0.1,
      "contribuicao": 10.0,
      "explicacao": "6 usuários, 4 canais, padrão coerente, 7/7 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 7,
    "usuarios_distintos": 6,
    "personas": {
     "produtor": 4,
     "marca": 3
    },
    "canais": {
     "Ticket de suporte": 2,
     "Reunião com usuário": 3,
     "Avaliação na loja de apps": 1,
     "Rede social": 1
    },
    "feedbacks_por_mes": {
     "2026-07": 2,
     "2026-08": 1,
     "2026-09": 2,
     "2026-10": 2
    },
    "data_inicio": "2026-07-02",
    "data_fim": "2026-10-14",
    "tipo_relato": {
     "problema": 7
    },
    "severidade": {
     "media": 5,
     "baixa": 1,
     "alta": 1
    },
    "etapa_jornada": {
     "descoberta_e_inscricao_de_creators": 7
    },
    "com_extracao": 7
   },
   "relatos": [
    {
     "feedback_id": "FB-009",
     "user_id": "U-058",
     "persona": "produtor",
     "canal": "Ticket de suporte",
     "data": "2026-07-02",
     "texto": "Creators se inscreveram há dias e eu não sei onde aprovar.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "O usuário não sabe onde aprovar os creators que se inscreveram.",
     "trechos_extraidos": [
      "Creators se inscreveram há dias e eu não sei onde aprovar."
     ]
    },
    {
     "feedback_id": "FB-018",
     "user_id": "U-059",
     "persona": "marca",
     "canal": "Reunião com usuário",
     "data": "2026-07-22",
     "texto": "O fluxo de aprovação de creators é escondido. Achei por acaso.",
     "tipo_relato": "problema",
     "severidade": "baixa",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "O usuário relata que o fluxo de aprovação de creators é difícil de encontrar.",
     "trechos_extraidos": [
      "O fluxo de aprovação de creators é escondido.",
      "Achei por acaso."
     ]
    },
    {
     "feedback_id": "FB-026",
     "user_id": "U-060",
     "persona": "produtor",
     "canal": "Avaliação na loja de apps",
     "data": "2026-08-08",
     "texto": "Aprovo inscrição e o creator diz que não recebeu o link. Fica um vai-e-volta.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "O creator relata não receber o link após a aprovação da inscrição pela marca.",
     "trechos_extraidos": [
      "Aprovo inscrição e o creator diz que não recebeu o link.",
      "Fica um vai-e-volta."
     ]
    },
    {
     "feedback_id": "FB-039",
     "user_id": "U-058",
     "persona": "produtor",
     "canal": "Rede social",
     "data": "2026-09-07",
     "texto": "demora pra aprovar creator porque não chega notificação de nova inscrição",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "A aprovação de creators demora devido à falta de notificação de nova inscrição.",
     "trechos_extraidos": [
      "demora pra aprovar creator porque não chega notificação de nova inscrição"
     ]
    },
    {
     "feedback_id": "FB-047",
     "user_id": "U-061",
     "persona": "marca",
     "canal": "Ticket de suporte",
     "data": "2026-09-21",
     "texto": "Não tenho critério claro para aprovar ou recusar creators.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "Falta critério claro para aprovar ou recusar creators.",
     "trechos_extraidos": [
      "Não tenho critério claro para aprovar ou recusar creators."
     ]
    },
    {
     "feedback_id": "FB-059",
     "user_id": "U-047",
     "persona": "marca",
     "canal": "Reunião com usuário",
     "data": "2026-10-09",
     "texto": "Não tenho visão do perfil do público dos creators antes de aprová-los.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "O usuário não consegue ver o perfil do público dos creators antes de realizar a aprovação.",
     "trechos_extraidos": [
      "Não tenho visão do perfil do público dos creators antes de aprová-los."
     ]
    },
    {
     "feedback_id": "FB-066",
     "user_id": "U-062",
     "persona": "produtor",
     "canal": "Reunião com usuário",
     "data": "2026-10-14",
     "texto": "Perdi creators bons porque demorei a ver a inscrição deles.",
     "tipo_relato": "problema",
     "severidade": "alta",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "A demora para visualizar as inscrições dos creators resultou na perda de bons parceiros.",
     "trechos_extraidos": [
      "Perdi creators bons porque demorei a ver a inscrição deles."
     ]
    }
   ],
   "contrapontos": [],
   "limitacoes_automaticas": [
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [
    "P-05",
    "P-11"
   ],
   "status_analise": "ok",
   "analise": {
    "resumo_problema": "Entre 2026-07-02 e 2026-10-14, foram registrados 7 relatos de problema de 6 usuários distintos (4 produtores e 3 marcas), com severidade relatada média (5), baixa (1) e alta (1), apontando dificuldades e demora no fluxo de aprovação de inscrições de creators. Os usuários relatam não saber onde aprovar nem receber avisos de novas inscrições, falta de critérios e de visão sobre o perfil do público dos creators para decidir, além de situações em que o creator afirma não ter recebido o link após a aprovação.",
    "evidencias": [
     {
      "feedback_id": "FB-009",
      "trecho": "Creators se inscreveram há dias e eu não sei onde aprovar."
     },
     {
      "feedback_id": "FB-018",
      "trecho": "O fluxo de aprovação de creators é escondido. Achei por acaso."
     },
     {
      "feedback_id": "FB-039",
      "trecho": "demora pra aprovar creator porque não chega notificação de nova inscrição"
     },
     {
      "feedback_id": "FB-059",
      "trecho": "Não tenho visão do perfil do público dos creators antes de aprová-los."
     },
     {
      "feedback_id": "FB-066",
      "trecho": "Perdi creators bons porque demorei a ver a inscrição deles."
     },
     {
      "feedback_id": "FB-026",
      "trecho": "Aprovo inscrição e o creator diz que não recebeu o link. Fica um vai-e-volta."
     }
    ],
    "possiveis_causas": [
     "O acesso à área de aprovação de creators pode estar pouco visível ou sem destaque na navegação principal do painel de marcas e produtores.",
     "A plataforma possivelmente não envia notificações ou alertas perceptíveis quando novas inscrições chegam, o que pode gerar atrasos na análise.",
     "A tela de avaliação de inscrições talvez não apresente informações do perfil do público do creator nem orientações para apoiar a decisão de aprovar ou recusar.",
     "Pode haver falta de clareza ou de visibilidade na etapa posterior à aprovação sobre como o link rastreável é enviado e acessado pelo creator."
    ],
    "hipotese_produto": "Acreditamos que adicionar um atalho visível com alerta de inscrições pendentes e exibir informações básicas do perfil do público do creator na tela de aprovação para marcas e produtores vai reduzir o tempo de resposta às inscrições e evitar a perda de creators, porque os relatos indicam que a demora e o retrabalho decorrem de não encontrar o fluxo, não ser avisado de novas inscrições e não ter dados suficientes para decidir.",
    "recomendacao": "Incluir no topo do painel principal de marcas e produtores um card ou atalho fixo com a contagem de inscrições pendentes direcionando para a fila de aprovação, enviar uma notificação com link direto a cada nova inscrição, exibir na tela de aprovação os dados básicos do perfil do público do creator e mostrar um status claro de envio do link ao creator logo após a confirmação.",
    "experimento": {
     "tipo": "Teste A/B controlado com versão enxuta (MVP)",
     "descricao": "Antes de construir novos painéis completos, exibir para metade da amostra apenas um banner de inscrições pendentes na tela inicial com link direto para a fila de aprovação e notificação de nova inscrição, acompanhados de campos resumidos do perfil do creator na tela de análise; a outra metade mantém o fluxo atual como controle.",
     "publico": "Marcas e produtores ativos que recebem inscrições de creators durante o período do teste.",
     "duracao_sugerida": "3 a 4 semanas, após coleta prévia do baseline atual de uso.",
     "criterio_de_decisao": "Validar a hipótese se o grupo exposto à mudança apresentar redução consistente no tempo entre a inscrição e a decisão de aprovação em comparação ao grupo de controle e redução de dúvidas ou contatos de suporte sobre onde aprovar; descartar ou revisar o desenho caso não haja melhora observável ou surjam novos atritos no fluxo."
    },
    "metrica_sucesso": {
     "nome": "Tempo mediano até a decisão de aprovação da inscrição",
     "definicao": "Diferença de tempo medida nos registros da plataforma entre o momento em que o creator conclui a inscrição em um produto e o momento em que a marca ou o produtor registra a aprovação ou recusa.",
     "direcao": "reduzir",
     "observacao_baseline": "O valor atual dessa métrica não é conhecido pelos relatos e precisa ser medido nos dados de uso da plataforma antes do início do experimento."
    },
    "limitacoes": [
     "Base fictícia: não há dados reais de uso nem de desempenho da YouShop para dimensionar o impacto real do problema.",
     "Os relatos mostram percepções dos usuários, não medições; causas técnicas, incluindo o motivo pelo qual o creator relatou não receber o link após a aprovação, não foram verificadas.",
     "Não foram apresentados contrapontos (relatos positivos sobre o fluxo de aprovação) neste dossiê, sendo necessária validação humana para verificar se parte das marcas e produtores já usa o fluxo sem dificuldades.",
     "É preciso validar em produto como o fluxo de aprovação, as notificações atuais, os dados disponíveis de perfil de creators e o mecanismo de entrega do link realmente funcionam hoje antes de especificar a solução final.",
     "A amostra do padrão reúne 7 relatos de 6 usuários distintos, portanto requer validação quantitativa para confirmar se a dificuldade é generalizada entre as personas de produtor e marca."
    ]
   },
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-02.2",
   "nome": "Falta de visibilidade sobre vendas, desempenho e perfil dos creators",
   "descricao": "Subtema do padrão P-02: Dificuldades de gestão e falta de visibilidade sobre creators",
   "coerente": true,
   "padrao_pai": "P-02",
   "origem": "dividido",
   "observacao": "Dividido do padrão P-02, apontado como misto pela IA.",
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "alta",
   "pontuacao": {
    "total": 60.5,
    "criterios": {
     "alcance": {
      "valor": 0.5,
      "peso": 0.3,
      "contribuicao": 15.0,
      "explicacao": "5 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.5,
      "peso": 0.25,
      "contribuicao": 12.5,
      "explicacao": "Severidade relatada: 0 alta, 3 média, 1 baixa (média ponderada 0.50); 0 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.6,
      "peso": 0.2,
      "contribuicao": 12.0,
      "explicacao": "2 relatos nos últimos 45 dias contra 1 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 0.733,
      "peso": 0.15,
      "contribuicao": 11.0,
      "explicacao": "Etapa predominante: acompanhamento_de_desempenho (importância média 0.73, ilustrativa)."
     },
     "confianca": {
      "valor": 1.0,
      "peso": 0.1,
      "contribuicao": 10.0,
      "explicacao": "5 usuários, 4 canais, padrão coerente, 6/6 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 6,
    "usuarios_distintos": 5,
    "personas": {
     "marca": 5,
     "produtor": 1
    },
    "canais": {
     "Reunião com usuário": 2,
     "Ticket de suporte": 2,
     "Rede social": 1,
     "Avaliação na loja de apps": 1
    },
    "feedbacks_por_mes": {
     "2026-06": 1,
     "2026-07": 1,
     "2026-08": 2,
     "2026-10": 1,
     "2026-11": 1
    },
    "data_inicio": "2026-06-15",
    "data_fim": "2026-11-11",
    "tipo_relato": {
     "problema": 3,
     "sugestao": 2,
     "duvida": 1
    },
    "severidade": {
     "media": 3,
     "nao_aplicavel": 2,
     "baixa": 1
    },
    "etapa_jornada": {
     "acompanhamento_de_desempenho": 4,
     "descoberta_e_inscricao_de_creators": 2
    },
    "com_extracao": 6
   },
   "relatos": [
    {
     "feedback_id": "FB-004",
     "user_id": "U-046",
     "persona": "marca",
     "canal": "Reunião com usuário",
     "data": "2026-06-15",
     "texto": "Tenho 40 creators inscritos e não sei quais realmente vendem.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário relata que tem 40 creators inscritos e não sabe quais deles realmente realizam vendas.",
     "trechos_extraidos": [
      "Tenho 40 creators inscritos e não sei quais realmente vendem."
     ]
    },
    {
     "feedback_id": "FB-012",
     "user_id": "U-047",
     "persona": "marca",
     "canal": "Ticket de suporte",
     "data": "2026-07-06",
     "texto": "Gostaria de um ranking de creators por vendas geradas.",
     "tipo_relato": "sugestao",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": null,
     "trechos_extraidos": [
      "Gostaria de um ranking de creators por vendas geradas."
     ]
    },
    {
     "feedback_id": "FB-027",
     "user_id": "U-046",
     "persona": "marca",
     "canal": "Rede social",
     "data": "2026-08-10",
     "texto": "difícil saber qual creator vale o investimento, falta transparência de performance",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "Dificuldade em identificar o retorno sobre o investimento dos creators devido à falta de transparência na performance.",
     "trechos_extraidos": [
      "difícil saber qual creator vale o investimento, falta transparência de performance"
     ]
    },
    {
     "feedback_id": "FB-035",
     "user_id": "U-049",
     "persona": "marca",
     "canal": "Reunião com usuário",
     "data": "2026-08-27",
     "texto": "Alguns creators parecem só se inscrever e não divulgar. Como identifico isso?",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "O usuário relata dúvida sobre como identificar creators inscritos que não divulgam os produtos.",
     "trechos_extraidos": [
      "Alguns creators parecem só se inscrever e não divulgar. Como identifico isso?"
     ]
    },
    {
     "feedback_id": "FB-076",
     "user_id": "U-051",
     "persona": "marca",
     "canal": "Avaliação na loja de apps",
     "data": "2026-10-26",
     "texto": "Falta comparar o desempenho entre creators lado a lado.",
     "tipo_relato": "sugestao",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": null,
     "trechos_extraidos": [
      "Falta comparar o desempenho entre creators lado a lado."
     ]
    },
    {
     "feedback_id": "FB-092",
     "user_id": "U-048",
     "persona": "produtor",
     "canal": "Ticket de suporte",
     "data": "2026-11-11",
     "texto": "Quero saber se um creator trouxe venda mesmo ou foi coincidência, não dá pra ver.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário relata que não é possível saber se uma venda veio de um creator ou foi coincidência.",
     "trechos_extraidos": [
      "Quero saber se um creator trouxe venda mesmo ou foi coincidência, não dá pra ver."
     ]
    }
   ],
   "contrapontos": [],
   "limitacoes_automaticas": [
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [
    "P-03",
    "P-08"
   ],
   "status_analise": "ok",
   "analise": {
    "resumo_problema": "Marcas e produtores (6 relatos de 5 usuários distintos entre 2026-06-15 e 2026-11-11) relatam dificuldade para visualizar, comparar e acompanhar o desempenho de vendas e a efetiva divulgação dos creators inscritos em seus produtos, gerando dúvidas sobre quais creators realmente vendem ou justificam investimento.",
    "evidencias": [
     {
      "feedback_id": "FB-004",
      "trecho": "Tenho 40 creators inscritos e não sei quais realmente vendem."
     },
     {
      "feedback_id": "FB-012",
      "trecho": "Gostaria de um ranking de creators por vendas geradas."
     },
     {
      "feedback_id": "FB-035",
      "trecho": "Alguns creators parecem só se inscrever e não divulgar. Como identifico isso?"
     },
     {
      "feedback_id": "FB-076",
      "trecho": "Falta comparar o desempenho entre creators lado a lado."
     },
     {
      "feedback_id": "FB-092",
      "trecho": "Quero saber se um creator trouxe venda mesmo ou foi coincidência, não dá pra ver."
     }
    ],
    "possiveis_causas": [
     "A área de gestão de creators possivelmente não exibe indicadores individuais de desempenho (como atividade do link rastreável e vendas geradas) em formato comparativo ou ordenável.",
     "Os dados de vendas por creator podem existir na plataforma, mas talvez estejam dispersos ou pouco visíveis para marcas e produtores durante o acompanhamento diário.",
     "Pode faltar uma sinalização clara que ajude marcas e produtores a diferenciar creators que estão divulgando ativamente daqueles apenas inscritos sem movimentação.",
     "A ausência de detalhamento sobre a origem da venda atribuída ao link rastreável possivelmente gera insegurança sobre se a venda veio mesmo do creator."
    ],
    "hipotese_produto": "Acreditamos que disponibilizar um painel comparativo e ordenável por desempenho individual dos creators na gestão de creators para marcas e produtores vai facilitar a identificação de quem divulga e gera vendas e reduzir dúvidas sobre retorno, porque os relatos apontam dificuldade para saber quais creators vendem, falta de ranking e de comparação lado a lado, além de dúvida sobre quem apenas se inscreve sem divulgar.",
    "recomendacao": "Implementar, na seção de gestão de creators do painel de marcas e produtores, uma tabela comparativa com ranking ordenável por vendas atribuídas ao link rastreável, acompanhada de indicadores de atividade do link e filtro para destacar creators inscritos sem movimentação ou vendas registradas.",
    "experimento": {
     "tipo": "Protótipo navegável com teste de conceito",
     "descricao": "Apresentar um protótipo de baixa fidelidade da nova tabela comparativa na área de gestão de creators, com ranking por vendas, comparativo lado a lado e filtro de creators sem atividade, pedindo aos usuários que identifiquem quem vende, quem não divulga e se confiam na atribuição apresentada.",
     "publico": "Marcas e produtores cadastrados na YouShop que possuam creators inscritos, priorizando os 5 usuários que enviaram relatos ou perfis semelhantes.",
     "duracao_sugerida": "2 semanas (1 semana para construção do protótipo e recrutamento, 1 semana para sessões individuais curtas).",
     "criterio_de_decisao": "Validar a hipótese se a maioria dos participantes conseguir identificar sem auxílio quais creators vendem, compará-los lado a lado e apontar quem não divulga usando apenas as informações da tela; descartar ou revisar se ainda houver dúvidas relevantes sobre atribuição das vendas ou necessidade de dados de perfil não contemplados."
    },
    "metrica_sucesso": {
     "nome": "Taxa de chamados e relatos sobre visibilidade de desempenho de creators",
     "definicao": "Proporção de marcas e produtores ativos que abrem tickets de suporte ou enviam relatos questionando quais creators vendem, como compará-los ou se a venda veio de fato de um creator em um período.",
     "direcao": "reduzir",
     "observacao_baseline": "O valor atual dessa métrica não é conhecido a partir dos relatos recebidos e precisa ser medido na base real da YouShop antes do experimento."
    },
    "limitacoes": [
     "Base fictícia: não há dados reais de uso nem de desempenho da YouShop para confirmar a frequência do problema na operação.",
     "Os relatos mostram apenas percepções dos usuários (5 marcas e 1 produtor) e não medições técnicas, não sendo possível confirmar ou descartar falhas no rastreamento de links ou na atribuição de vendas.",
     "Não há contrapontos (relatos positivos sobre essa etapa) no dossiê, exigindo validação humana para verificar se outros usuários já conseguem acompanhar o desempenho com a interface atual.",
     "A amostra é restrita (6 relatos, com severidade declarada média, baixa ou não aplicável), sendo necessária validação humana para confirmar o que a plataforma já registra e pode exibir de forma transparente sobre a origem das vendas (FB-092)."
    ]
   },
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-05",
   "nome": "Dificuldade na busca, filtragem e avaliação de produtos no catálogo",
   "descricao": "Os creators relatam dificuldade para encontrar itens adequados ao seu nicho, falta de filtros, excesso de opções e ausência de dados de conversão e desempenho na listagem.",
   "coerente": true,
   "padrao_pai": null,
   "origem": "original",
   "observacao": null,
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "alta",
   "pontuacao": {
    "total": 60.4,
    "criterios": {
     "alcance": {
      "valor": 0.6,
      "peso": 0.3,
      "contribuicao": 18.0,
      "explicacao": "6 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.44,
      "peso": 0.25,
      "contribuicao": 11.0,
      "explicacao": "Severidade relatada: 0 alta, 3 média, 2 baixa (média ponderada 0.44); 0 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.6,
      "peso": 0.2,
      "contribuicao": 12.0,
      "explicacao": "2 relatos nos últimos 45 dias contra 1 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 0.629,
      "peso": 0.15,
      "contribuicao": 9.4,
      "explicacao": "Etapa predominante: descoberta_e_inscricao_de_creators (importância média 0.63, ilustrativa)."
     },
     "confianca": {
      "valor": 1.0,
      "peso": 0.1,
      "contribuicao": 10.0,
      "explicacao": "6 usuários, 4 canais, padrão coerente, 7/7 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 7,
    "usuarios_distintos": 6,
    "personas": {
     "creator": 7
    },
    "canais": {
     "Reunião com usuário": 2,
     "Avaliação na loja de apps": 3,
     "Ticket de suporte": 1,
     "Rede social": 1
    },
    "feedbacks_por_mes": {
     "2026-06": 2,
     "2026-07": 1,
     "2026-08": 1,
     "2026-09": 1,
     "2026-10": 1,
     "2026-11": 1
    },
    "data_inicio": "2026-06-05",
    "data_fim": "2026-11-02",
    "tipo_relato": {
     "problema": 4,
     "duvida": 1,
     "sugestao": 2
    },
    "severidade": {
     "media": 3,
     "baixa": 2,
     "nao_aplicavel": 2
    },
    "etapa_jornada": {
     "descoberta_e_inscricao_de_creators": 6,
     "acompanhamento_de_desempenho": 1
    },
    "com_extracao": 7
   },
   "relatos": [
    {
     "feedback_id": "FB-001",
     "user_id": "U-027",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-06-05",
     "texto": "Não sei qual produto vale a pena divulgar. A lista é enorme e sem critério.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "O usuário relata dificuldade para escolher produtos para divulgar devido ao tamanho e à falta de critérios da lista.",
     "trechos_extraidos": [
      "Não sei qual produto vale a pena divulgar.",
      "A lista é enorme e sem critério."
     ]
    },
    {
     "feedback_id": "FB-006",
     "user_id": "U-028",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-06-20",
     "texto": "Difícil achar produtos do meu nicho de beleza. Tenho que rolar a lista inteira.",
     "tipo_relato": "problema",
     "severidade": "baixa",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "Dificuldade em encontrar produtos do nicho de beleza na plataforma.",
     "trechos_extraidos": [
      "Difícil achar produtos do meu nicho de beleza.",
      "Tenho que rolar a lista inteira."
     ]
    },
    {
     "feedback_id": "FB-010",
     "user_id": "U-029",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-07-03",
     "texto": "Existe filtro por categoria? Não achei, só vejo tudo misturado.",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "O usuário não encontrou filtro por categoria e relata que os itens aparecem misturados.",
     "trechos_extraidos": [
      "Existe filtro por categoria?",
      "Não achei, só vejo tudo misturado."
     ]
    },
    {
     "feedback_id": "FB-032",
     "user_id": "U-031",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-08-20",
     "texto": "Falta uma recomendação de produtos para o meu perfil.",
     "tipo_relato": "sugestao",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "O usuário relata a ausência de uma funcionalidade de recomendação de produtos para o seu perfil.",
     "trechos_extraidos": [
      "Falta uma recomendação de produtos para o meu perfil."
     ]
    },
    {
     "feedback_id": "FB-038",
     "user_id": "U-032",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-09-05",
     "texto": "Muita opção, pouca informação sobre quanto cada produto converte.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "Falta de dados sobre a conversão dos produtos.",
     "trechos_extraidos": [
      "Muita opção, pouca informação sobre quanto cada produto converte."
     ]
    },
    {
     "feedback_id": "FB-063",
     "user_id": "U-028",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-10-12",
     "texto": "catálogo de produtos precisa de filtros decentes, perco horas procurando",
     "tipo_relato": "sugestao",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "O catálogo de produtos carece de filtros adequados para a busca.",
     "trechos_extraidos": [
      "catálogo de produtos precisa de filtros decentes, perco horas procurando"
     ]
    },
    {
     "feedback_id": "FB-083",
     "user_id": "U-012",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-11-02",
     "texto": "Não consigo comparar o desempenho de um produto com outro que eu divulgo. Tudo fica misturado.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário relata que não é possível comparar o desempenho de diferentes produtos divulgados porque as informações ficam misturadas.",
     "trechos_extraidos": [
      "Não consigo comparar o desempenho de um produto com outro que eu divulgo.",
      "Tudo fica misturado."
     ]
    }
   ],
   "contrapontos": [],
   "limitacoes_automaticas": [
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [
    "P-02.1",
    "P-11"
   ],
   "status_analise": "ok",
   "analise": {
    "resumo_problema": "Entre 2026-06-05 e 2026-11-02, foram registrados 7 relatos de 6 creators distintos sobre dificuldades na busca, filtragem e avaliação de produtos no catálogo da YouShop. Os usuários mencionam listas extensas sem critério claro, ausência ou invisibilidade de filtros por categoria e nicho, falta de informações sobre quanto cada produto converte para decidir o que divulgar e dificuldade para comparar o desempenho entre produtos divulgados. Os relatos vieram de Avaliação na loja de apps (3), Reunião com usuário (2), Ticket de suporte (1) e Rede social (1), distribuídos entre problema (4), sugestão (2) e dúvida (1), com severidade média (3), baixa (2) e não aplicável (2).",
    "evidencias": [
     {
      "feedback_id": "FB-001",
      "trecho": "Não sei qual produto vale a pena divulgar. A lista é enorme e sem critério."
     },
     {
      "feedback_id": "FB-006",
      "trecho": "Difícil achar produtos do meu nicho de beleza. Tenho que rolar a lista inteira."
     },
     {
      "feedback_id": "FB-010",
      "trecho": "Existe filtro por categoria? Não achei, só vejo tudo misturado."
     },
     {
      "feedback_id": "FB-038",
      "trecho": "Muita opção, pouca informação sobre quanto cada produto converte."
     },
     {
      "feedback_id": "FB-083",
      "trecho": "Não consigo comparar o desempenho de um produto com outro que eu divulgo. Tudo fica misturado."
     }
    ],
    "possiveis_causas": [
     "O catálogo de produtos possivelmente não conta com filtros por categoria ou nicho, ou esses filtros podem estar pouco visíveis na interface.",
     "A listagem do catálogo talvez não exiba indicadores de conversão ou desempenho dos produtos, o que pode dificultar a decisão sobre o que divulgar.",
     "As marcas e produtores podem não estar padronizando a categorização no cadastro dos itens, fazendo com que produtos de nichos distintos possivelmente apareçam misturados.",
     "A área em que o creator acompanha o que já divulga talvez não ofereça uma visualização comparativa de desempenho por produto."
    ],
    "hipotese_produto": "Acreditamos que incluir filtros visíveis por categoria e indicadores de desempenho na listagem do catálogo para creators vai facilitar a escolha de produtos relevantes para o seu nicho e aumentar a confiança na decisão de divulgação, porque os relatos mostram que hoje eles precisam rolar listas extensas sem critério, não encontram filtros de categoria e sentem falta de dados de conversão e comparação.",
    "recomendacao": "Adicionar uma barra visível de filtros por categoria e nicho e opções de ordenação no topo da tela do catálogo de produtos para todos os creators, exibir dados disponíveis de comissão e conversão nos cartões dos produtos na listagem e criar uma visualização separada para comparação de desempenho dos produtos já divulgados pelo creator.",
    "experimento": {
     "tipo": "Teste de usabilidade com protótipo clicável",
     "descricao": "Construir um protótipo navegável da tela do catálogo com filtros de categoria no topo, critérios de ordenação e exibição de indicadores simulados de conversão nos cartões dos produtos, além de uma aba simples para comparar produtos divulgados. Aplicar tarefas moderadas em que os participantes precisam encontrar um item do seu nicho e comparar o resultado de dois itens divulgados.",
     "publico": "Amostra de creators ativos na plataforma de diferentes nichos, incluindo usuários com perfil semelhante aos que relataram o problema.",
     "duracao_sugerida": "1 a 2 semanas para criação do protótipo, recrutamento e sessões.",
     "criterio_de_decisao": "Validar a proposta se os participantes conseguirem localizar produtos do próprio nicho usando os filtros sem percorrer toda a lista e afirmarem que os indicadores exibidos ajudam a escolher e comparar produtos; descartar ou redesenhar caso os filtros passem despercebidos ou os indicadores gerem confusão."
    },
    "metrica_sucesso": {
     "nome": "Taxa de geração de link rastreável após acesso ao catálogo",
     "definicao": "Percentual de sessões de creators que acessam o catálogo de produtos e concluem a geração ou cópia de pelo menos um link rastreável para divulgação.",
     "direcao": "aumentar",
     "observacao_baseline": "O valor atual dessa métrica não é conhecido pelos relatos e precisa ser medido nos dados reais da plataforma antes da realização do experimento."
    },
    "limitacoes": [
     "Base fictícia: não há dados reais de uso nem de desempenho da YouShop para dimensionar o impacto do problema no total de creators.",
     "Os relatos mostram percepções de apenas 6 usuários distintos, não medições objetivas; causas técnicas ou a eventual existência de filtros pouco visíveis não foram verificadas no produto.",
     "Não constam contrapontos (relatos positivos sobre busca, filtragem ou avaliação no catálogo) neste dossiê, exigindo validação humana para checar se outros creators navegam sem atrito.",
     "O padrão mistura momentos distintos da jornada: descoberta de novos produtos no catálogo e comparação de resultados após a divulgação (FB-083), que podem demandar soluções em telas diferentes.",
     "É necessária validação humana com produto e engenharia para confirmar quais dados de conversão existem e podem ser exibidos na listagem sem prejudicar produtos recém-cadastrados."
    ]
   },
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-09",
   "nome": "Dificuldades e sugestões sobre definição e acompanhamento de comissões",
   "descricao": "Os relatos tratam de dúvidas no cadastro da comissão, falta de opção para alteração posterior, elogio à definição por produto e pedido de extrato detalhado.",
   "coerente": false,
   "padrao_pai": null,
   "origem": "original",
   "observacao": "O grupo mistura um relato positivo com solicitações de melhoria e dificuldades pontuais em fluxos diferentes.",
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "baixa",
   "pontuacao": {
    "total": 59.9,
    "criterios": {
     "alcance": {
      "valor": 0.4,
      "peso": 0.3,
      "contribuicao": 12.0,
      "explicacao": "4 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.6,
      "peso": 0.25,
      "contribuicao": 15.0,
      "explicacao": "Severidade relatada: 0 alta, 2 média, 0 baixa (média ponderada 0.60); 0 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.75,
      "peso": 0.2,
      "contribuicao": 15.0,
      "explicacao": "2 relatos nos últimos 45 dias contra 0 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 0.725,
      "peso": 0.15,
      "contribuicao": 10.9,
      "explicacao": "Etapa predominante: cadastro_do_produto (importância média 0.72, ilustrativa)."
     },
     "confianca": {
      "valor": 0.703,
      "peso": 0.1,
      "contribuicao": 7.0,
      "explicacao": "4 usuários, 2 canais, padrão misto, 4/4 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 4,
    "usuarios_distintos": 4,
    "personas": {
     "marca": 3,
     "creator": 1
    },
    "canais": {
     "Reunião com usuário": 3,
     "Ticket de suporte": 1
    },
    "feedbacks_por_mes": {
     "2026-06": 1,
     "2026-08": 1,
     "2026-10": 1,
     "2026-11": 1
    },
    "data_inicio": "2026-06-08",
    "data_fim": "2026-11-18",
    "tipo_relato": {
     "problema": 2,
     "elogio": 1,
     "sugestao": 1
    },
    "severidade": {
     "media": 2,
     "nao_aplicavel": 2
    },
    "etapa_jornada": {
     "cadastro_do_produto": 3,
     "acompanhamento_de_desempenho": 1
    },
    "com_extracao": 4
   },
   "relatos": [
    {
     "feedback_id": "FB-002",
     "user_id": "U-039",
     "persona": "marca",
     "canal": "Reunião com usuário",
     "data": "2026-06-08",
     "texto": "Cadastrar o produto foi confuso. Não ficou claro onde defino a comissão dos creators.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "cadastro_do_produto",
     "problema_relatado": "O usuário achou o cadastro de produto confuso por não entender onde definir a comissão dos creators.",
     "trechos_extraidos": [
      "Cadastrar o produto foi confuso.",
      "Não ficou claro onde defino a comissão dos creators."
     ]
    },
    {
     "feedback_id": "FB-029",
     "user_id": "U-041",
     "persona": "marca",
     "canal": "Ticket de suporte",
     "data": "2026-08-14",
     "texto": "Quero mudar a comissão depois de cadastrado e não encontrei a opção.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "cadastro_do_produto",
     "problema_relatado": "O usuário não encontrou a opção para alterar a comissão após o cadastro do produto.",
     "trechos_extraidos": [
      "Quero mudar a comissão depois de cadastrado e não encontrei a opção."
     ]
    },
    {
     "feedback_id": "FB-073",
     "user_id": "U-068",
     "persona": "marca",
     "canal": "Reunião com usuário",
     "data": "2026-10-22",
     "texto": "A possibilidade de definir comissão por produto é um diferencial.",
     "tipo_relato": "elogio",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "cadastro_do_produto",
     "problema_relatado": null,
     "trechos_extraidos": [
      "A possibilidade de definir comissão por produto é um diferencial."
     ]
    },
    {
     "feedback_id": "FB-098",
     "user_id": "U-023",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-11-18",
     "texto": "Gostaria de um extrato que mostrasse venda por venda com o valor da comissão.",
     "tipo_relato": "sugestao",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": null,
     "trechos_extraidos": [
      "Gostaria de um extrato que mostrasse venda por venda com o valor da comissão."
     ]
    }
   ],
   "contrapontos": [],
   "limitacoes_automaticas": [
    "Poucos usuários distintos (4): a evidência é frágil.",
    "A IA apontou este padrão como misto: os relatos podem tratar de assuntos diferentes.",
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [],
   "status_analise": "ok",
   "analise": {
    "resumo_problema": "Entre 2026-06-08 e 2026-11-18, 4 usuários distintos (3 marcas e 1 creator) registraram 4 relatos sobre comissões, sendo 2 problemas de severidade média, 1 elogio e 1 sugestão. As marcas relataram confusão para localizar onde definir a comissão durante o cadastro do produto e não encontraram opção para alterar a comissão após o cadastro, ao mesmo tempo em que outra marca elogiou a possibilidade de definir comissão por produto e um creator sugeriu um extrato detalhado venda por venda com o valor da comissão.",
    "evidencias": [
     {
      "feedback_id": "FB-002",
      "trecho": "Cadastrar o produto foi confuso. Não ficou claro onde defino a comissão dos creators."
     },
     {
      "feedback_id": "FB-029",
      "trecho": "Quero mudar a comissão depois de cadastrado e não encontrei a opção."
     },
     {
      "feedback_id": "FB-073",
      "trecho": "A possibilidade de definir comissão por produto é um diferencial."
     },
     {
      "feedback_id": "FB-098",
      "trecho": "Gostaria de um extrato que mostrasse venda por venda com o valor da comissão."
     }
    ],
    "possiveis_causas": [
     "O campo de definição de comissão pode estar pouco visível ou posicionado em uma etapa pouco intuitiva do formulário de cadastro de produto para marcas.",
     "A opção de alteração da comissão após o cadastro pode não estar disponível na interface atual ou possivelmente encontra-se em um local difícil de localizar pelas marcas.",
     "A tela de acompanhamento financeiro dos creators talvez apresente apenas valores consolidados, sem detalhamento da comissão por venda individual."
    ],
    "hipotese_produto": "Acreditamos que tornar explícita a seção de definição de comissão no cadastro de produto e disponibilizar uma opção visível de edição de comissão no produto já cadastrado para marcas vai reduzir confusões e dúvidas operacionais sobre configuração de comissões, porque relatos de marcas apontam falta de clareza sobre onde definir a comissão no cadastro e dificuldade em encontrar como alterá-la depois.",
    "recomendacao": "Destacar o campo de definição de comissão com rótulo e orientação visíveis no formulário de cadastro de produto e incluir uma ação explícita de alteração de comissão na página de edição do produto já cadastrado, para usuários com perfil de marca.",
    "experimento": {
     "tipo": "Teste de usabilidade com protótipo clicável",
     "descricao": "Apresentar a usuários de marca um protótipo interativo com o novo destaque do campo de comissão na tela de cadastro de produto e a opção de alteração na tela de edição do produto cadastrado, solicitando a realização das tarefas de definir a comissão em um novo cadastro e alterar a comissão de um produto existente.",
     "publico": "Usuários com perfil de marca na plataforma YouShop.",
     "duracao_sugerida": "2 semanas",
     "criterio_de_decisao": "Validar a proposta se os participantes conseguirem localizar onde definir a comissão no cadastro e onde alterá-la após o cadastro sem auxílio do moderador; descartar ou revisar o desenho caso persistam dúvidas na identificação desses campos ou confusão no fluxo."
    },
    "metrica_sucesso": {
     "nome": "Taxa de conclusão sem ajuda das tarefas de definição e edição de comissão",
     "definicao": "Proporção de participantes com perfil de marca que concluem com êxito as tarefas de definir a comissão no cadastro do produto e alterar a comissão após o cadastro sem pedir ajuda ou abandonar a tarefa, dividida pelo total de participantes avaliados.",
     "direcao": "aumentar",
     "observacao_baseline": "O valor atual não é conhecido pelos relatos disponíveis e precisa ser medido antes do experimento, avaliando o desempenho dos usuários no fluxo atual do produto."
    },
    "limitacoes": [
     "Poucos usuários distintos (4 relatos de 4 usuários), o que torna a evidência frágil para decisões de escopo amplo sem validação adicional.",
     "A IA apontou o padrão como misto: além dos dois problemas de marcas no cadastro e alteração de comissão, inclui um elogio à definição por produto (FB-073) e uma sugestão de creator sobre extrato venda por venda (FB-098), exigindo validação humana para separar temas e personas distintas.",
     "A recomendação e o experimento focam nas dificuldades das marcas ao configurar comissões e não endereçam a necessidade de extrato detalhado relatada por creator (FB-098), que demanda investigação específica.",
     "Base fictícia sem dados reais de uso, métricas de funil de cadastro ou volume real de chamados no suporte da YouShop.",
     "Os relatos expressam percepções dos usuários e não foram verificados tecnicamente ou nas regras de negócio do produto para confirmar se a edição posterior de comissão já existe ou se há restrições operacionais."
    ]
   },
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-10",
   "nome": "Demora e falta de previsibilidade na liberação e no saque de valores",
   "descricao": "Os relatos indicam insatisfação com a lentidão na liberação do dinheiro, solicitações de saque retidas em análise e dúvidas sobre os prazos exatos para o pagamento.",
   "coerente": true,
   "padrao_pai": null,
   "origem": "original",
   "observacao": null,
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "média",
   "pontuacao": {
    "total": 58.5,
    "criterios": {
     "alcance": {
      "valor": 0.4,
      "peso": 0.3,
      "contribuicao": 12.0,
      "explicacao": "4 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.6,
      "peso": 0.25,
      "contribuicao": 15.0,
      "explicacao": "Severidade relatada: 1 alta, 2 média, 1 baixa (média ponderada 0.60); 1 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.4,
      "peso": 0.2,
      "contribuicao": 8.0,
      "explicacao": "1 relatos nos últimos 45 dias contra 2 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 1.0,
      "peso": 0.15,
      "contribuicao": 15.0,
      "explicacao": "Etapa predominante: comissao_e_pagamento (importância média 1.00, ilustrativa)."
     },
     "confianca": {
      "valor": 0.853,
      "peso": 0.1,
      "contribuicao": 8.5,
      "explicacao": "4 usuários, 2 canais, padrão coerente, 4/4 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 4,
    "usuarios_distintos": 4,
    "personas": {
     "creator": 4
    },
    "canais": {
     "Avaliação na loja de apps": 2,
     "Ticket de suporte": 2
    },
    "feedbacks_por_mes": {
     "2026-07": 1,
     "2026-09": 1,
     "2026-10": 2
    },
    "data_inicio": "2026-07-08",
    "data_fim": "2026-10-13",
    "tipo_relato": {
     "problema": 3,
     "duvida": 1
    },
    "severidade": {
     "media": 2,
     "baixa": 1,
     "alta": 1
    },
    "etapa_jornada": {
     "comissao_e_pagamento": 4
    },
    "com_extracao": 4
   },
   "relatos": [
    {
     "feedback_id": "FB-013",
     "user_id": "U-020",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-07-08",
     "texto": "Gosto da ideia, mas o dinheiro demora demais a liberar. Fica difícil planejar.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O dinheiro demora muito para ser liberado.",
     "trechos_extraidos": [
      "o dinheiro demora demais a liberar",
      "Fica difícil planejar"
     ]
    },
    {
     "feedback_id": "FB-037",
     "user_id": "U-023",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-09-02",
     "texto": "Pedi saque e ficou 'em análise' por uma semana sem nenhuma mensagem.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O pedido de saque ficou em análise por uma semana sem retorno.",
     "trechos_extraidos": [
      "Pedi saque e ficou 'em análise' por uma semana sem nenhuma mensagem."
     ]
    },
    {
     "feedback_id": "FB-053",
     "user_id": "U-019",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-10-01",
     "texto": "Mesma dúvida de antes: qual o prazo exato entre a venda e o pagamento?",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O usuário relata dúvida sobre o prazo exato entre a venda e o pagamento.",
     "trechos_extraidos": [
      "Mesma dúvida de antes: qual o prazo exato entre a venda e o pagamento?"
     ]
    },
    {
     "feedback_id": "FB-064",
     "user_id": "U-025",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-10-13",
     "texto": "Saque demorado e sem previsão. Já cogitei sair da plataforma.",
     "tipo_relato": "problema",
     "severidade": "alta",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": "O usuário relata que o saque é demorado e não possui previsão.",
     "trechos_extraidos": [
      "Saque demorado e sem previsão.",
      "Já cogitei sair da plataforma."
     ]
    }
   ],
   "contrapontos": [
    {
     "feedback_id": "FB-031",
     "user_id": "U-065",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-08-19",
     "texto": "primeira comissão chegou certinha, curti demais",
     "tipo_relato": "elogio",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "comissao_e_pagamento",
     "problema_relatado": null,
     "trechos_extraidos": [
      "primeira comissão chegou certinha, curti demais"
     ]
    }
   ],
   "limitacoes_automaticas": [
    "Poucos usuários distintos (4): a evidência é frágil.",
    "Há 1 relato(s) positivo(s) sobre a mesma etapa (FB-031): nem todos os usuários relatam o problema.",
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [
    "P-01.1",
    "P-01.2"
   ],
   "status_analise": "ok",
   "analise": {
    "resumo_problema": "Entre 2026-07-08 e 2026-10-13, foram registrados 4 relatos de 4 creators distintos (2 na loja de apps e 2 em tickets de suporte; 3 classificados como problema e 1 como dúvida, com severidade média em 2 casos, baixa em 1 e alta em 1) sobre demora percebida para liberar valores e concluir saques, retenção em status 'em análise' sem comunicação e falta de clareza quanto ao prazo exato entre a venda e o pagamento.",
    "evidencias": [
     {
      "feedback_id": "FB-013",
      "trecho": "o dinheiro demora demais a liberar. Fica difícil planejar."
     },
     {
      "feedback_id": "FB-037",
      "trecho": "Pedi saque e ficou 'em análise' por uma semana sem nenhuma mensagem."
     },
     {
      "feedback_id": "FB-053",
      "trecho": "qual o prazo exato entre a venda e o pagamento?"
     },
     {
      "feedback_id": "FB-064",
      "trecho": "Saque demorado e sem previsão. Já cogitei sair da plataforma."
     }
    ],
    "possiveis_causas": [
     "A interface financeira para creators possivelmente não informa de maneira clara os prazos estimados entre a venda, a liberação da comissão e o pagamento do saque.",
     "Solicitações de saque que entram no status 'em análise' talvez não exibam o motivo da revisão nem uma previsão de retorno para o creator.",
     "O processo de liberação de saldo ou de aprovação de saques pode estar levando mais tempo do que o esperado pelos creators, gerando percepção de demora.",
     "Comunicações ou alertas sobre mudanças de etapa durante o processo de saque podem estar ausentes ou pouco visíveis para quem solicitou o pagamento."
    ],
    "hipotese_produto": "Acreditamos que exibir os prazos estimados entre venda, liberação e pagamento e detalhar o status 'em análise' com previsão de retorno na área financeira para creators vai reduzir dúvidas sobre pagamentos e a sensação de imprevisibilidade, porque os relatos mostram desconhecimento do prazo exato, ausência de mensagens durante a análise e dificuldade para se planejar.",
    "recomendacao": "Incluir, na tela de saldo e solicitação de saque do painel do creator, um detalhamento visível dos prazos padrão entre a realização da venda, a liberação do valor e o pagamento do saque, além de exibir uma mensagem explicativa com previsão de prazo sempre que uma solicitação estiver no status 'em análise'.",
    "experimento": {
     "tipo": "Teste A/B de comunicação na interface",
     "descricao": "Exibir para metade dos creators, apenas na camada visual da tela de saldo e saque e sem alterar regras de pagamento, um bloco com os prazos estimados de cada etapa (venda, liberação e saque) e uma mensagem informativa de prazo quando o pedido estiver 'em análise', comparando com a tela atual no grupo de controle.",
     "publico": "Creators ativos que acessarem a tela de saldo ou solicitarem saque durante o período do teste.",
     "duracao_sugerida": "Quatro semanas, após o levantamento do baseline e a verificação dos prazos operacionais reais junto ao time responsável.",
     "criterio_de_decisao": "Validar a hipótese se o grupo com a nova comunicação registrar menor proporção de tickets de suporte sobre prazos e status de saque em comparação ao grupo de controle, acompanhada de redução nas menções negativas sobre falta de previsão; descartar caso não haja diferença relevante entre os grupos ou se a insatisfação permanecer concentrada no tempo efetivo de espera."
    },
    "metrica_sucesso": {
     "nome": "Taxa de tickets de suporte por dúvida ou atraso em saques",
     "definicao": "Percentual de creators que solicitam saque e abrem ticket de suporte relacionado a prazo de liberação, status 'em análise' ou previsão de pagamento em relação ao total de creators que solicitaram saque no mesmo período.",
     "direcao": "reduzir",
     "observacao_baseline": "O valor atual dessa métrica não é conhecido pelos relatos e precisa ser medido nos dados reais da plataforma antes do início do experimento."
    },
    "limitacoes": [
     "Evidência frágil baseada em apenas 4 usuários distintos, insuficiente para estimar a frequência real do problema na plataforma.",
     "Existe 1 relato positivo sobre a mesma etapa (FB-031), indicando que nem todos os creators enfrentam ou percebem a dificuldade relatada.",
     "Base fictícia sem dados reais de uso, volume de saques ou desempenho operacional da YouShop.",
     "Os relatos expressam percepções dos usuários e não medições objetivas; possíveis causas operacionais ou técnicas não foram verificadas.",
     "É necessária validação humana com as áreas de produto, operação financeira e suporte para confirmar quais são os prazos reais de liberação e análise antes de comunicá-los na interface.",
     "Os relatos vêm apenas de avaliações na loja de apps e tickets de suporte, o que pode refletir apenas casos de maior atrito e não representar a experiência média dos creators."
    ]
   },
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-08",
   "nome": "Dificuldades de compreensão e visualização de dados no painel de desempenho",
   "descricao": "Os creators relatam dificuldades para entender as informações, interpretar os termos e verificar os resultados das divulgações no painel.",
   "coerente": true,
   "padrao_pai": null,
   "origem": "original",
   "observacao": null,
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "média",
   "pontuacao": {
    "total": 54.8,
    "criterios": {
     "alcance": {
      "valor": 0.4,
      "peso": 0.3,
      "contribuicao": 12.0,
      "explicacao": "4 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.36,
      "peso": 0.25,
      "contribuicao": 9.0,
      "explicacao": "Severidade relatada: 0 alta, 2 média, 3 baixa (média ponderada 0.36); 0 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.667,
      "peso": 0.2,
      "contribuicao": 13.3,
      "explicacao": "3 relatos nos últimos 45 dias contra 1 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 0.8,
      "peso": 0.15,
      "contribuicao": 12.0,
      "explicacao": "Etapa predominante: acompanhamento_de_desempenho (importância média 0.80, ilustrativa)."
     },
     "confianca": {
      "valor": 0.853,
      "peso": 0.1,
      "contribuicao": 8.5,
      "explicacao": "4 usuários, 2 canais, padrão coerente, 5/5 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 5,
    "usuarios_distintos": 4,
    "personas": {
     "creator": 5
    },
    "canais": {
     "Reunião com usuário": 2,
     "Ticket de suporte": 3
    },
    "feedbacks_por_mes": {
     "2026-08": 1,
     "2026-09": 1,
     "2026-10": 1,
     "2026-11": 2
    },
    "data_inicio": "2026-08-12",
    "data_fim": "2026-11-12",
    "tipo_relato": {
     "problema": 3,
     "duvida": 2
    },
    "severidade": {
     "baixa": 3,
     "media": 2
    },
    "etapa_jornada": {
     "acompanhamento_de_desempenho": 5
    },
    "com_extracao": 5
   },
   "relatos": [
    {
     "feedback_id": "FB-028",
     "user_id": "U-014",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-08-12",
     "texto": "O painel é meio difícil de entender, não sei se estou olhando o lugar certo.",
     "tipo_relato": "problema",
     "severidade": "baixa",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário relata dificuldade para entender o painel e localizar as informações.",
     "trechos_extraidos": [
      "O painel é meio difícil de entender, não sei se estou olhando o lugar certo."
     ]
    },
    {
     "feedback_id": "FB-048",
     "user_id": "U-002",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-09-22",
     "texto": "Eu divulgo todo dia nos stories, mas no painel eu não consigo entender se está dando resultado ou não.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário relata dificuldade em entender os resultados das divulgações no painel.",
     "trechos_extraidos": [
      "eu não consigo entender se está dando resultado ou não."
     ]
    },
    {
     "feedback_id": "FB-078",
     "user_id": "U-011",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-10-28",
     "texto": "Os números do painel atualizam quando? Às vezes olho de manhã e à noite e parece parado.",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário relata dúvida sobre a frequência de atualização dos números no painel.",
     "trechos_extraidos": [
      "Os números do painel atualizam quando?",
      "Às vezes olho de manhã e à noite e parece parado."
     ]
    },
    {
     "feedback_id": "FB-087",
     "user_id": "U-003",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-11-06",
     "texto": "Ainda não sei dizer se meu público está interessado. O painel me mostra poucas informações.",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O painel exibe poucas informações sobre o interesse do público.",
     "trechos_extraidos": [
      "Ainda não sei dizer se meu público está interessado.",
      "O painel me mostra poucas informações."
     ]
    },
    {
     "feedback_id": "FB-093",
     "user_id": "U-002",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-11-12",
     "texto": "Preciso de ajuda para interpretar o painel de desempenho, os termos não são claros pra mim (o que é 'clique único'?).",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": "O usuário relata falta de clareza nos termos do painel de desempenho.",
     "trechos_extraidos": [
      "Preciso de ajuda para interpretar o painel de desempenho, os termos não são claros pra mim (o que é 'clique único'?)."
     ]
    }
   ],
   "contrapontos": [
    {
     "feedback_id": "FB-060",
     "user_id": "U-015",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-10-10",
     "texto": "Pra mim o painel de cliques é bem claro, uso toda semana e consigo ver o que rende mais.",
     "tipo_relato": "elogio",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": null,
     "trechos_extraidos": [
      "Pra mim o painel de cliques é bem claro, uso toda semana e consigo ver o que rende mais."
     ]
    },
    {
     "feedback_id": "FB-077",
     "user_id": "U-016",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-10-27",
     "texto": "Acompanho meus links sem dificuldade, o painel mostra tudo que eu preciso.",
     "tipo_relato": "elogio",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "acompanhamento_de_desempenho",
     "problema_relatado": null,
     "trechos_extraidos": [
      "Acompanho meus links sem dificuldade, o painel mostra tudo que eu preciso."
     ]
    }
   ],
   "limitacoes_automaticas": [
    "Poucos usuários distintos (4): a evidência é frágil.",
    "Há 2 relato(s) positivo(s) sobre a mesma etapa (FB-060, FB-077): nem todos os usuários relatam o problema.",
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [
    "P-03",
    "P-02.2"
   ],
   "status_analise": "ok",
   "analise": {
    "resumo_problema": "Entre 2026-08-12 e 2026-11-12, 4 creators distintos registraram 5 relatos (3 em tickets de suporte e 2 em reuniões com usuário; 3 de severidade baixa e 2 média; 3 problemas e 2 dúvidas) sobre dificuldades para compreender e visualizar dados no painel de desempenho, mencionando incerteza sobre onde olhar, falta de clareza em termos como 'clique único', dúvida sobre quando os números atualizam e dificuldade para avaliar o interesse do público e o resultado das divulgações.",
    "evidencias": [
     {
      "feedback_id": "FB-028",
      "trecho": "O painel é meio difícil de entender, não sei se estou olhando o lugar certo."
     },
     {
      "feedback_id": "FB-048",
      "trecho": "no painel eu não consigo entender se está dando resultado ou não."
     },
     {
      "feedback_id": "FB-078",
      "trecho": "Os números do painel atualizam quando? Às vezes olho de manhã e à noite e parece parado."
     },
     {
      "feedback_id": "FB-087",
      "trecho": "Ainda não sei dizer se meu público está interessado. O painel me mostra poucas informações."
     },
     {
      "feedback_id": "FB-093",
      "trecho": "Preciso de ajuda para interpretar o painel de desempenho, os termos não são claros pra mim (o que é 'clique único'?)."
     }
    ],
    "possiveis_causas": [
     "A terminologia adotada no painel de desempenho (como 'clique único') pode ser pouco familiar para creators com menos experiência em métricas digitais.",
     "O painel possivelmente não exibe de forma visível a frequência ou o horário da última atualização dos dados, o que pode gerar a percepção de que os números estão parados.",
     "A organização visual ou o conjunto de informações exibido no painel pode não deixar evidente para alguns creators como relacionar os números exibidos ao interesse do público ou ao retorno das divulgações.",
     "Creators menos habituados à ferramenta podem ter mais dificuldade para localizar e interpretar os dados do que usuários mais familiarizados, como sugerido pelos relatos positivos."
    ],
    "hipotese_produto": "Acreditamos que incluir explicações curtas em linguagem simples nos rótulos das métricas e um indicador visível de quando os dados foram atualizados no painel de desempenho para creators vai aumentar a compreensão sobre os resultados das divulgações e reduzir dúvidas de leitura, porque os relatos apontam desconhecimento de termos como 'clique único', dúvida sobre a atualização dos números e insegurança sobre onde olhar e como avaliar se há resultado.",
    "recomendacao": "Adicionar tooltips com definições em linguagem simples ao lado de cada métrica (como 'clique único'), exibir no cabeçalho da tela o horário da última atualização e a frequência prevista de atualização dos números, e incluir uma legenda objetiva explicando o que indica interesse do público e resultado diretamente no painel de desempenho exibido para os creators.",
    "experimento": {
     "tipo": "Teste de usabilidade com protótipo de baixa ou média fidelidade",
     "descricao": "Construir um protótipo estático ou clicável da tela do painel de desempenho contendo o indicador de última atualização, os tooltips explicativos dos termos e a legenda de leitura de resultados, e conduzir sessões individuais nas quais os participantes interpretam cenários de divulgação sem intervenção durante a leitura.",
     "publico": "Creators da YouShop com diferentes níveis de familiaridade com o painel, priorizando perfis que já abriram dúvidas sobre o painel e incluindo creators que ainda não relataram dificuldade.",
     "duracao_sugerida": "1 a 2 semanas entre preparação do protótipo, sessões curtas com usuários e consolidação dos achados.",
     "criterio_de_decisao": "Validar a hipótese se a maioria dos participantes conseguir explicar com suas palavras o significado dos termos testados (incluindo 'clique único'), identificar se os dados estão atualizados e apontar onde avaliar o resultado da divulgação sem ajuda; descartar ou revisar o desenho caso persistam dúvidas de interpretação ou de localização."
    },
    "metrica_sucesso": {
     "nome": "Taxa de tickets de suporte sobre interpretação ou atualização do painel de desempenho",
     "definicao": "Quantidade de tickets de suporte abertos por creators relatando dúvida sobre significado de métricas, leitura de resultados ou atualização de dados dividida pelo total de creators ativos que acessaram o painel de desempenho no mesmo período.",
     "direcao": "reduzir",
     "observacao_baseline": "O valor atual dessa métrica não é conhecido pelos relatos (que registram apenas 3 tickets e 2 reuniões em uma base fictícia) e precisa ser medido nos dados reais de suporte e de acesso ao painel antes do experimento."
    },
    "limitacoes": [
     "Poucos usuários distintos (4) e apenas 5 relatos no período de 2026-08-12 a 2026-11-12, tornando a evidência frágil.",
     "Há 2 relatos positivos sobre a mesma etapa (FB-060 e FB-077), mostrando que nem todos os creators enfrentam dificuldade no painel.",
     "Base fictícia sem dados reais de uso, comportamento de navegação ou desempenho da plataforma YouShop.",
     "Os relatos refletem percepções dos usuários e não medições objetivas; não permitem concluir qualquer falha técnica de atualização ou rastreamento.",
     "É necessária validação humana com o time de Produto e Engenharia para confirmar quais métricas, termos e intervalos reais de atualização existem hoje no painel antes de redigir os textos."
    ]
   },
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-07",
   "nome": "Pedidos de novas funcionalidades e dificuldades no cadastro da plataforma",
   "descricao": "Os relatos cobrem sugestões de recursos visuais e de idioma, além de dificuldades e excesso de etapas no cadastro.",
   "coerente": false,
   "padrao_pai": null,
   "origem": "original",
   "observacao": "O grupo mistura sugestões gerais de funcionalidades com reclamações específicas sobre o processo de cadastro.",
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "média",
   "pontuacao": {
    "total": 50.3,
    "criterios": {
     "alcance": {
      "valor": 0.6,
      "peso": 0.3,
      "contribuicao": 18.0,
      "explicacao": "6 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.333,
      "peso": 0.25,
      "contribuicao": 8.3,
      "explicacao": "Severidade relatada: 0 alta, 1 média, 2 baixa (média ponderada 0.33); 0 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.4,
      "peso": 0.2,
      "contribuicao": 8.0,
      "explicacao": "1 relatos nos últimos 45 dias contra 2 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 0.5,
      "peso": 0.15,
      "contribuicao": 7.5,
      "explicacao": "Etapa predominante: outra_ou_indefinida (importância média 0.50, ilustrativa)."
     },
     "confianca": {
      "valor": 0.85,
      "peso": 0.1,
      "contribuicao": 8.5,
      "explicacao": "6 usuários, 3 canais, padrão misto, 6/6 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 6,
    "usuarios_distintos": 6,
    "personas": {
     "creator": 3,
     "marca": 1,
     "produtor": 2
    },
    "canais": {
     "Avaliação na loja de apps": 3,
     "Rede social": 2,
     "Reunião com usuário": 1
    },
    "feedbacks_por_mes": {
     "2026-06": 1,
     "2026-07": 2,
     "2026-08": 1,
     "2026-09": 1,
     "2026-10": 1
    },
    "data_inicio": "2026-06-18",
    "data_fim": "2026-10-31",
    "tipo_relato": {
     "sugestao": 4,
     "problema": 2
    },
    "severidade": {
     "nao_aplicavel": 3,
     "baixa": 2,
     "media": 1
    },
    "etapa_jornada": {
     "outra_ou_indefinida": 3,
     "cadastro_do_produto": 3
    },
    "com_extracao": 6
   },
   "relatos": [
    {
     "feedback_id": "FB-005",
     "user_id": "U-070",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-06-18",
     "texto": "Podia ter modo escuro no app.",
     "tipo_relato": "sugestao",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "outra_ou_indefinida",
     "problema_relatado": null,
     "trechos_extraidos": [
      "Podia ter modo escuro no app."
     ]
    },
    {
     "feedback_id": "FB-014",
     "user_id": "U-040",
     "persona": "marca",
     "canal": "Avaliação na loja de apps",
     "data": "2026-07-10",
     "texto": "O formulário de cadastro tem muitos campos e não explica pra que serve cada um.",
     "tipo_relato": "problema",
     "severidade": "baixa",
     "etapa_jornada": "cadastro_do_produto",
     "problema_relatado": "O formulario de cadastro apresenta excesso de campos sem explicacao sobre a utilidade de cada um.",
     "trechos_extraidos": [
      "O formulário de cadastro tem muitos campos e não explica pra que serve cada um."
     ]
    },
    {
     "feedback_id": "FB-020",
     "user_id": "U-071",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-07-27",
     "texto": "queria poder trocar a foto de perfil sem precisar enviar documento de novo",
     "tipo_relato": "sugestao",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "outra_ou_indefinida",
     "problema_relatado": null,
     "trechos_extraidos": [
      "queria poder trocar a foto de perfil sem precisar enviar documento de novo"
     ]
    },
    {
     "feedback_id": "FB-036",
     "user_id": "U-044",
     "persona": "produtor",
     "canal": "Rede social",
     "data": "2026-08-29",
     "texto": "primeiro cadastro na plataforma levou uma tarde inteira, tem muita etapa",
     "tipo_relato": "problema",
     "severidade": "media",
     "etapa_jornada": "cadastro_do_produto",
     "problema_relatado": "O primeiro cadastro na plataforma demorou muito tempo devido ao excesso de etapas.",
     "trechos_extraidos": [
      "primeiro cadastro na plataforma levou uma tarde inteira, tem muita etapa"
     ]
    },
    {
     "feedback_id": "FB-052",
     "user_id": "U-045",
     "persona": "produtor",
     "canal": "Reunião com usuário",
     "data": "2026-09-30",
     "texto": "Falta um passo a passo do cadastro. Tive que perguntar a um conhecido.",
     "tipo_relato": "sugestao",
     "severidade": "baixa",
     "etapa_jornada": "cadastro_do_produto",
     "problema_relatado": "Falta um passo a passo do cadastro.",
     "trechos_extraidos": [
      "Falta um passo a passo do cadastro.",
      "Tive que perguntar a um conhecido."
     ]
    },
    {
     "feedback_id": "FB-081",
     "user_id": "U-075",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-10-31",
     "texto": "Poderiam ter versão em inglês.",
     "tipo_relato": "sugestao",
     "severidade": "nao_aplicavel",
     "etapa_jornada": "outra_ou_indefinida",
     "problema_relatado": null,
     "trechos_extraidos": [
      "Poderiam ter versão em inglês."
     ]
    }
   ],
   "contrapontos": [],
   "limitacoes_automaticas": [
    "A IA apontou este padrão como misto: os relatos podem tratar de assuntos diferentes.",
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [],
   "status_analise": "ok",
   "analise": {
    "resumo_problema": "O padrão P-07 reúne 6 relatos de 6 usuários distintos (3 creators, 2 produtores e 1 marca), registrados entre 2026-06-18 e 2026-10-31 nos canais Avaliação na loja de apps (3), Rede social (2) e Reunião com usuário (1), divididos em 4 sugestões e 2 problemas (severidade: 3 não aplicável, 2 baixa e 1 média). Trata-se de um padrão misto que agrupa dois blocos distintos: dificuldades de marcas e produtores com excesso de etapas, demora e falta de explicação no cadastro (3 relatos) e pedidos pontuais de creators sobre modo escuro, versão em inglês e alteração de foto de perfil sem reenvio de documento (3 relatos).",
    "evidencias": [
     {
      "feedback_id": "FB-014",
      "trecho": "O formulário de cadastro tem muitos campos e não explica pra que serve cada um."
     },
     {
      "feedback_id": "FB-036",
      "trecho": "primeiro cadastro na plataforma levou uma tarde inteira, tem muita etapa"
     },
     {
      "feedback_id": "FB-052",
      "trecho": "Falta um passo a passo do cadastro. Tive que perguntar a um conhecido."
     },
     {
      "feedback_id": "FB-020",
      "trecho": "queria poder trocar a foto de perfil sem precisar enviar documento de novo"
     },
     {
      "feedback_id": "FB-005",
      "trecho": "Podia ter modo escuro no app."
     },
     {
      "feedback_id": "FB-081",
      "trecho": "Poderiam ter versão em inglês."
     }
    ],
    "possiveis_causas": [
     "O formulário de cadastro pode apresentar campos cuja finalidade não fica clara na interface, levando marcas e produtores a perceberem excesso de etapas e dificuldade de preenchimento.",
     "A ausência de um guia visual de etapas ou de instruções passo a passo durante o primeiro acesso pode fazer com que novos produtores demorem mais tempo ou precisem de ajuda externa para concluir o cadastro.",
     "A solicitação de documento ao alterar a foto de perfil possivelmente decorre de uma regra única de verificação cadastral que não separa a edição da foto de dados sensíveis de identidade.",
     "Os pedidos de modo escuro e versão em inglês podem refletir preferências individuais de uso, acessibilidade ou idioma de parte dos creators no aplicativo."
    ],
    "hipotese_produto": "Acreditamos que incluir um guia passo a passo com textos explicativos sobre a finalidade de cada campo no formulário de cadastro para marcas e produtores vai aumentar a autonomia e a conclusão do primeiro registro, porque os relatos indicam excesso de etapas, demora elevada e falta de clareza sobre para que serve cada informação solicitada.",
    "recomendacao": "Separar os pedidos isolados de creators (modo escuro, versão em inglês e regra de troca de foto de perfil) em demandas independentes de triagem, e atuar no fluxo de primeiro cadastro para marcas e produtores na YouShop: adicionar uma barra indicadora de passo a passo no topo do formulário e textos curtos de ajuda abaixo de cada campo explicando sua finalidade e como preenchê-lo.",
    "experimento": {
     "tipo": "Teste A/B de interface e microcopy",
     "descricao": "Na tela de primeiro cadastro da YouShop, exibir para metade dos novos acessos a versão atual do formulário (controle) e para a outra metade a mesma sequência de campos acrescida de um indicador visual de passo a passo no topo e textos explicativos curtos em cada campo (variante), sem alterar regras de negócio ou obrigatoriedade de dados.",
     "publico": "Novos usuários com perfil de marca ou produtor que iniciarem o primeiro cadastro na plataforma.",
     "duracao_sugerida": "Duas a quatro semanas, de acordo com o volume diário de novos cadastros para atingir amostra suficiente.",
     "criterio_de_decisao": "Validar a mudança para implantação definitiva se a variante apresentar aumento estatisticamente consistente na taxa de conclusão do cadastro em relação ao controle, sem prejuízo na completude das informações enviadas; descartar ou revisar os textos caso não haja melhora ou ocorra piora na conclusão."
    },
    "metrica_sucesso": {
     "nome": "Taxa de conclusão do primeiro cadastro",
     "definicao": "Percentual de usuários (marcas e produtores) que iniciam a primeira etapa do formulário de cadastro e finalizam o envio completo do registro.",
     "direcao": "aumentar",
     "observacao_baseline": "O valor atual dessa métrica não é conhecido pelos relatos deste dossiê e precisa ser medido nos dados reais da plataforma antes do início do experimento."
    },
    "limitacoes": [
     "Validação humana necessária para desmembrar o padrão misto: o agrupamento une problemas de cadastro de marcas e produtores com pedidos de funcionalidades de creators que exigem decisões independentes.",
     "Base fictícia de relatos: não existem dados reais de uso, funil de cadastro ou desempenho da YouShop para dimensionar o impacto atual.",
     "Os relatos representam percepções individuais e não medições objetivas; possíveis causas de negócio, usabilidade ou técnicas não foram verificadas.",
     "Amostra reduzida de 6 relatos no período, com apenas 3 relatos sobre o fluxo de cadastro e severidade relatada entre baixa e média nos problemas.",
     "Ausência de contrapontos (relatos positivos) sobre o cadastro ou sobre os demais temas no dossiê, impedindo avaliar qual parcela dos usuários conclui o processo sem dificuldades."
    ]
   },
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-11",
   "nome": "Dúvidas e falta de informações em funcionalidades da plataforma",
   "descricao": "Os relatos mostram dúvidas sobre produtos mais vendidos, emissão de nota fiscal e confirmação de cadastro de produto.",
   "coerente": false,
   "padrao_pai": null,
   "origem": "original",
   "observacao": "O grupo mistura três temas completamente diferentes de dúvidas dos usuários, sendo mantido como incoerente.",
   "elegivel": true,
   "motivo_exclusao": null,
   "nivel_confianca": "baixa",
   "pontuacao": {
    "total": 38.9,
    "criterios": {
     "alcance": {
      "valor": 0.3,
      "peso": 0.3,
      "contribuicao": 9.0,
      "explicacao": "3 usuários distintos; o maior padrão elegível tem 10."
     },
     "severidade": {
      "valor": 0.2,
      "peso": 0.25,
      "contribuicao": 5.0,
      "explicacao": "Severidade relatada: 0 alta, 0 média, 3 baixa (média ponderada 0.20); 0 relatos de gravidade alta."
     },
     "tendencia": {
      "valor": 0.5,
      "peso": 0.2,
      "contribuicao": 10.0,
      "explicacao": "1 relatos nos últimos 45 dias contra 1 nos 45 anteriores (0.5 = estável)."
     },
     "etapa": {
      "valor": 0.533,
      "peso": 0.15,
      "contribuicao": 8.0,
      "explicacao": "Etapa predominante: descoberta_e_inscricao_de_creators (importância média 0.53, ilustrativa)."
     },
     "confianca": {
      "valor": 0.69,
      "peso": 0.1,
      "contribuicao": 6.9,
      "explicacao": "3 usuários, 3 canais, padrão misto, 3/3 relatos com extração."
     }
    }
   },
   "estatisticas": {
    "total_feedbacks": 3,
    "usuarios_distintos": 3,
    "personas": {
     "creator": 1,
     "produtor": 2
    },
    "canais": {
     "Rede social": 1,
     "Ticket de suporte": 1,
     "Avaliação na loja de apps": 1
    },
    "feedbacks_por_mes": {
     "2026-07": 1,
     "2026-10": 2
    },
    "data_inicio": "2026-07-15",
    "data_fim": "2026-10-16",
    "tipo_relato": {
     "duvida": 3
    },
    "severidade": {
     "baixa": 3
    },
    "etapa_jornada": {
     "descoberta_e_inscricao_de_creators": 1,
     "outra_ou_indefinida": 1,
     "cadastro_do_produto": 1
    },
    "com_extracao": 3
   },
   "relatos": [
    {
     "feedback_id": "FB-016",
     "user_id": "U-030",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-07-15",
     "texto": "queria saber quais produtos estão vendendo mais antes de me inscrever",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "descoberta_e_inscricao_de_creators",
     "problema_relatado": "O usuário deseja saber quais produtos vendem mais antes de realizar a inscrição.",
     "trechos_extraidos": [
      "queria saber quais produtos estão vendendo mais antes de me inscrever"
     ]
    },
    {
     "feedback_id": "FB-057",
     "user_id": "U-074",
     "persona": "produtor",
     "canal": "Ticket de suporte",
     "data": "2026-10-06",
     "texto": "Preciso emitir nota fiscal pelo sistema, não sei se existe essa função.",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "outra_ou_indefinida",
     "problema_relatado": "O usuário tem dúvidas sobre a existência da função de emitir nota fiscal pelo sistema.",
     "trechos_extraidos": [
      "Preciso emitir nota fiscal pelo sistema, não sei se existe essa função."
     ]
    },
    {
     "feedback_id": "FB-068",
     "user_id": "U-042",
     "persona": "produtor",
     "canal": "Avaliação na loja de apps",
     "data": "2026-10-16",
     "texto": "Ainda tenho dúvida se o cadastro do produto foi concluído; não recebi confirmação.",
     "tipo_relato": "duvida",
     "severidade": "baixa",
     "etapa_jornada": "cadastro_do_produto",
     "problema_relatado": "O usuário relata incerteza sobre a conclusão do cadastro do produto.",
     "trechos_extraidos": [
      "Ainda tenho dúvida se o cadastro do produto foi concluído; não recebi confirmação."
     ]
    }
   ],
   "contrapontos": [],
   "limitacoes_automaticas": [
    "Poucos usuários distintos (3): a evidência é frágil.",
    "A IA apontou este padrão como misto: os relatos podem tratar de assuntos diferentes.",
    "Base fictícia: não há dados reais de uso nem de desempenho da YouShop.",
    "Os relatos mostram percepções dos usuários, não medições; causas técnicas não foram verificadas."
   ],
   "padroes_relacionados": [
    "P-02.1",
    "P-05"
   ],
   "status_analise": "erro_api",
   "analise": null,
   "modelo_analise": "gemini-4-hydrogen"
  },
  {
   "padrao_id": "P-04",
   "nome": "Relatos positivos e sugestões sobre usabilidade e recursos da plataforma",
   "descricao": "Os usuários relatam experiências positivas com facilidade de uso, painéis, comissões e suporte, além de sugerirem novos recursos.",
   "coerente": false,
   "padrao_pai": null,
   "origem": "original",
   "observacao": "O grupo mistura elogios gerais, opiniões específicas sobre painéis e uma sugestão de nova integração.",
   "elegivel": false,
   "motivo_exclusao": "Maioria dos relatos é positiva: não é um problema a priorizar.",
   "nivel_confianca": null,
   "pontuacao": null,
   "estatisticas": {
    "total_feedbacks": 11,
    "usuarios_distintos": 10,
    "personas": {
     "creator": 8,
     "marca": 2,
     "produtor": 1
    },
    "canais": {
     "Avaliação na loja de apps": 4,
     "Reunião com usuário": 2,
     "Rede social": 3,
     "Ticket de suporte": 2
    },
    "feedbacks_por_mes": {
     "2026-07": 1,
     "2026-08": 3,
     "2026-09": 2,
     "2026-10": 2,
     "2026-11": 3
    },
    "data_inicio": "2026-07-04",
    "data_fim": "2026-11-14",
    "tipo_relato": {
     "elogio": 9,
     "sugestao": 2
    },
    "severidade": {
     "nao_aplicavel": 11
    },
    "etapa_jornada": {
     "outra_ou_indefinida": 5,
     "venda_e_atribuicao": 1,
     "comissao_e_pagamento": 1,
     "suporte_e_atendimento": 1,
     "acompanhamento_de_desempenho": 3
    },
    "com_extracao": 11
   },
   "relatos": [
    {
     "feedback_id": "FB-011",
     "user_id": "U-063",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-07-04",
     "texto": "Adorei poder divulgar produtos sem estoque. Fácil de começar."
    },
    {
     "feedback_id": "FB-024",
     "user_id": "U-064",
     "persona": "marca",
     "canal": "Reunião com usuário",
     "data": "2026-08-03",
     "texto": "Ganhamos novas vendas com creators que nunca teríamos alcançado. Muito bom."
    },
    {
     "feedback_id": "FB-031",
     "user_id": "U-065",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-08-19",
     "texto": "primeira comissão chegou certinha, curti demais"
    },
    {
     "feedback_id": "FB-034",
     "user_id": "U-072",
     "persona": "marca",
     "canal": "Ticket de suporte",
     "data": "2026-08-25",
     "texto": "Vocês têm integração com Shopify? Seria ótimo."
    },
    {
     "feedback_id": "FB-041",
     "user_id": "U-066",
     "persona": "produtor",
     "canal": "Avaliação na loja de apps",
     "data": "2026-09-11",
     "texto": "Plataforma intuitiva para quem está começando a vender online."
    },
    {
     "feedback_id": "FB-051",
     "user_id": "U-067",
     "persona": "creator",
     "canal": "Ticket de suporte",
     "data": "2026-09-29",
     "texto": "Quero agradecer ao time de suporte, resolveram meu problema rápido."
    },
    {
     "feedback_id": "FB-060",
     "user_id": "U-015",
     "persona": "creator",
     "canal": "Reunião com usuário",
     "data": "2026-10-10",
     "texto": "Pra mim o painel de cliques é bem claro, uso toda semana e consigo ver o que rende mais."
    },
    {
     "feedback_id": "FB-077",
     "user_id": "U-016",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-10-27",
     "texto": "Acompanho meus links sem dificuldade, o painel mostra tudo que eu preciso."
    },
    {
     "feedback_id": "FB-085",
     "user_id": "U-017",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-11-04",
     "texto": "Achei fácil ver minhas vendas por link. Só queria mais gráficos bonitos, mas entendo tudo."
    },
    {
     "feedback_id": "FB-089",
     "user_id": "U-063",
     "persona": "creator",
     "canal": "Rede social",
     "data": "2026-11-08",
     "texto": "recomendo a YouShop pra quem quer monetizar a audiência"
    },
    {
     "feedback_id": "FB-095",
     "user_id": "U-069",
     "persona": "creator",
     "canal": "Avaliação na loja de apps",
     "data": "2026-11-14",
     "texto": "Interface limpa e rápida, nota 5."
    }
   ],
   "contrapontos": [],
   "limitacoes_automaticas": [],
   "padroes_relacionados": [],
   "status_analise": "nao_gerada",
   "analise": null,
   "modelo_analise": null
  }
 ],
 "sem_padrao": [
  {
   "feedback_id": "FB-019",
   "origem": "agrupamento",
   "texto": "Pago comissão, mas não consigo ver quem trouxe o resultado, só o total."
  },
  {
   "feedback_id": "FB-044",
   "origem": "agrupamento",
   "texto": "O app fecha sozinho no meu Android antigo."
  },
  {
   "feedback_id": "FB-046",
   "origem": "agrupamento",
   "texto": "Preciso de relatório por creator para decidir a quem dar bônus."
  },
  {
   "feedback_id": "FB-082",
   "origem": "agrupamento",
   "texto": "Preciso de alerta quando chega nova inscrição."
  },
  {
   "feedback_id": "FB-084",
   "origem": "agrupamento",
   "texto": "Os termos de comissão estão em linguagem jurídica que ninguém entende."
  },
  {
   "feedback_id": "FB-096",
   "origem": "agrupamento",
   "texto": "Eu faço vários vídeos por semana e não consigo ligar cada vídeo ao resultado. Fico adivinhando o que repetir."
  },
  {
   "feedback_id": "FB-007",
   "origem": "remanescente de P-01",
   "texto": "Não sei qual percentual de comissão é razoável oferecer. Faltou orientação."
  },
  {
   "feedback_id": "FB-050",
   "origem": "remanescente de P-01",
   "texto": "Como sei se a comissão de 10% é boa ou se existem produtos com melhor retorno?"
  },
  {
   "feedback_id": "FB-021",
   "origem": "remanescente de P-02",
   "texto": "Cadastrei o produto e não sei se já está visível pros creators."
  },
  {
   "feedback_id": "FB-023",
   "origem": "remanescente de P-02",
   "texto": "Me inscrevi em três produtos e nenhum combinou com meu público. Perdi tempo."
  },
  {
   "feedback_id": "FB-042",
   "origem": "remanescente de P-02",
   "texto": "Defini a comissão errada e não sei se isso afeta quem já se inscreveu."
  },
  {
   "feedback_id": "FB-086",
   "origem": "remanescente de P-02",
   "texto": "Meus creators reclamam de comissão revertida após devolução, e eu não consigo explicar o que ocorreu."
  }
 ],
 "relatos": [
  {
   "feedback_id": "FB-001",
   "user_id": "U-027",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-06-05",
   "texto": "Não sei qual produto vale a pena divulgar. A lista é enorme e sem critério.",
   "padrao_id": "P-05"
  },
  {
   "feedback_id": "FB-002",
   "user_id": "U-039",
   "persona": "marca",
   "canal": "Reunião com usuário",
   "data": "2026-06-08",
   "texto": "Cadastrar o produto foi confuso. Não ficou claro onde defino a comissão dos creators.",
   "padrao_id": "P-09"
  },
  {
   "feedback_id": "FB-003",
   "user_id": "U-018",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-06-10",
   "texto": "Minha venda aprovou há 12 dias e a comissão ainda não caiu. Quando vou receber?",
   "padrao_id": "P-01.2"
  },
  {
   "feedback_id": "FB-004",
   "user_id": "U-046",
   "persona": "marca",
   "canal": "Reunião com usuário",
   "data": "2026-06-15",
   "texto": "Tenho 40 creators inscritos e não sei quais realmente vendem.",
   "padrao_id": "P-02.2"
  },
  {
   "feedback_id": "FB-005",
   "user_id": "U-070",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-06-18",
   "texto": "Podia ter modo escuro no app.",
   "padrao_id": "P-07"
  },
  {
   "feedback_id": "FB-006",
   "user_id": "U-028",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-06-20",
   "texto": "Difícil achar produtos do meu nicho de beleza. Tenho que rolar a lista inteira.",
   "padrao_id": "P-05"
  },
  {
   "feedback_id": "FB-007",
   "user_id": "U-042",
   "persona": "produtor",
   "canal": "Ticket de suporte",
   "data": "2026-06-22",
   "texto": "Não sei qual percentual de comissão é razoável oferecer. Faltou orientação.",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-008",
   "user_id": "U-019",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-06-25",
   "texto": "Não entendi o prazo de liberação da comissão. Tem dia certo pra cair?",
   "padrao_id": "P-01.2"
  },
  {
   "feedback_id": "FB-009",
   "user_id": "U-058",
   "persona": "produtor",
   "canal": "Ticket de suporte",
   "data": "2026-07-02",
   "texto": "Creators se inscreveram há dias e eu não sei onde aprovar.",
   "padrao_id": "P-02.1"
  },
  {
   "feedback_id": "FB-010",
   "user_id": "U-029",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-07-03",
   "texto": "Existe filtro por categoria? Não achei, só vejo tudo misturado.",
   "padrao_id": "P-05"
  },
  {
   "feedback_id": "FB-011",
   "user_id": "U-063",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-07-04",
   "texto": "Adorei poder divulgar produtos sem estoque. Fácil de começar.",
   "padrao_id": "P-04"
  },
  {
   "feedback_id": "FB-012",
   "user_id": "U-047",
   "persona": "marca",
   "canal": "Ticket de suporte",
   "data": "2026-07-06",
   "texto": "Gostaria de um ranking de creators por vendas geradas.",
   "padrao_id": "P-02.2"
  },
  {
   "feedback_id": "FB-013",
   "user_id": "U-020",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-07-08",
   "texto": "Gosto da ideia, mas o dinheiro demora demais a liberar. Fica difícil planejar.",
   "padrao_id": "P-10"
  },
  {
   "feedback_id": "FB-014",
   "user_id": "U-040",
   "persona": "marca",
   "canal": "Avaliação na loja de apps",
   "data": "2026-07-10",
   "texto": "O formulário de cadastro tem muitos campos e não explica pra que serve cada um.",
   "padrao_id": "P-07"
  },
  {
   "feedback_id": "FB-015",
   "user_id": "U-034",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-07-12",
   "texto": "Abri chamado e ninguém respondeu em 5 dias.",
   "padrao_id": "P-06"
  },
  {
   "feedback_id": "FB-016",
   "user_id": "U-030",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-07-15",
   "texto": "queria saber quais produtos estão vendendo mais antes de me inscrever",
   "padrao_id": "P-11"
  },
  {
   "feedback_id": "FB-017",
   "user_id": "U-013",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-07-20",
   "texto": "Gostaria de ver quantos cliques o meu link teve, não encontrei onde.",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-018",
   "user_id": "U-059",
   "persona": "marca",
   "canal": "Reunião com usuário",
   "data": "2026-07-22",
   "texto": "O fluxo de aprovação de creators é escondido. Achei por acaso.",
   "padrao_id": "P-02.1"
  },
  {
   "feedback_id": "FB-019",
   "user_id": "U-048",
   "persona": "produtor",
   "canal": "Avaliação na loja de apps",
   "data": "2026-07-25",
   "texto": "Pago comissão, mas não consigo ver quem trouxe o resultado, só o total.",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-020",
   "user_id": "U-071",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-07-27",
   "texto": "queria poder trocar a foto de perfil sem precisar enviar documento de novo",
   "padrao_id": "P-07"
  },
  {
   "feedback_id": "FB-021",
   "user_id": "U-043",
   "persona": "produtor",
   "canal": "Reunião com usuário",
   "data": "2026-07-28",
   "texto": "Cadastrei o produto e não sei se já está visível pros creators.",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-022",
   "user_id": "U-021",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-07-30",
   "texto": "A comissão do mês veio menor do que eu calculei e ninguém me explicou a diferença.",
   "padrao_id": "P-01.1"
  },
  {
   "feedback_id": "FB-023",
   "user_id": "U-027",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-08-01",
   "texto": "Me inscrevi em três produtos e nenhum combinou com meu público. Perdi tempo.",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-024",
   "user_id": "U-064",
   "persona": "marca",
   "canal": "Reunião com usuário",
   "data": "2026-08-03",
   "texto": "Ganhamos novas vendas com creators que nunca teríamos alcançado. Muito bom.",
   "padrao_id": "P-04"
  },
  {
   "feedback_id": "FB-025",
   "user_id": "U-018",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-08-05",
   "texto": "plataforma boa mas o repasse da comissão é uma incógnita, cada hora cai num dia",
   "padrao_id": "P-01.2"
  },
  {
   "feedback_id": "FB-026",
   "user_id": "U-060",
   "persona": "produtor",
   "canal": "Avaliação na loja de apps",
   "data": "2026-08-08",
   "texto": "Aprovo inscrição e o creator diz que não recebeu o link. Fica um vai-e-volta.",
   "padrao_id": "P-02.1"
  },
  {
   "feedback_id": "FB-027",
   "user_id": "U-046",
   "persona": "marca",
   "canal": "Rede social",
   "data": "2026-08-10",
   "texto": "difícil saber qual creator vale o investimento, falta transparência de performance",
   "padrao_id": "P-02.2"
  },
  {
   "feedback_id": "FB-028",
   "user_id": "U-014",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-08-12",
   "texto": "O painel é meio difícil de entender, não sei se estou olhando o lugar certo.",
   "padrao_id": "P-08"
  },
  {
   "feedback_id": "FB-029",
   "user_id": "U-041",
   "persona": "marca",
   "canal": "Ticket de suporte",
   "data": "2026-08-14",
   "texto": "Quero mudar a comissão depois de cadastrado e não encontrei a opção.",
   "padrao_id": "P-09"
  },
  {
   "feedback_id": "FB-030",
   "user_id": "U-022",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-08-18",
   "texto": "Venda aparece como concluída, mas o saldo disponível está zerado. Preciso entender a regra.",
   "padrao_id": "P-01.1"
  },
  {
   "feedback_id": "FB-031",
   "user_id": "U-065",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-08-19",
   "texto": "primeira comissão chegou certinha, curti demais",
   "padrao_id": "P-04"
  },
  {
   "feedback_id": "FB-032",
   "user_id": "U-031",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-08-20",
   "texto": "Falta uma recomendação de produtos para o meu perfil.",
   "padrao_id": "P-05"
  },
  {
   "feedback_id": "FB-033",
   "user_id": "U-035",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-08-22",
   "texto": "suporte da plataforma some quando a gente mais precisa",
   "padrao_id": "P-06"
  },
  {
   "feedback_id": "FB-034",
   "user_id": "U-072",
   "persona": "marca",
   "canal": "Ticket de suporte",
   "data": "2026-08-25",
   "texto": "Vocês têm integração com Shopify? Seria ótimo.",
   "padrao_id": "P-04"
  },
  {
   "feedback_id": "FB-035",
   "user_id": "U-049",
   "persona": "marca",
   "canal": "Reunião com usuário",
   "data": "2026-08-27",
   "texto": "Alguns creators parecem só se inscrever e não divulgar. Como identifico isso?",
   "padrao_id": "P-02.2"
  },
  {
   "feedback_id": "FB-036",
   "user_id": "U-044",
   "persona": "produtor",
   "canal": "Rede social",
   "data": "2026-08-29",
   "texto": "primeiro cadastro na plataforma levou uma tarde inteira, tem muita etapa",
   "padrao_id": "P-07"
  },
  {
   "feedback_id": "FB-037",
   "user_id": "U-023",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-09-02",
   "texto": "Pedi saque e ficou 'em análise' por uma semana sem nenhuma mensagem.",
   "padrao_id": "P-10"
  },
  {
   "feedback_id": "FB-038",
   "user_id": "U-032",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-09-05",
   "texto": "Muita opção, pouca informação sobre quanto cada produto converte.",
   "padrao_id": "P-05"
  },
  {
   "feedback_id": "FB-039",
   "user_id": "U-058",
   "persona": "produtor",
   "canal": "Rede social",
   "data": "2026-09-07",
   "texto": "demora pra aprovar creator porque não chega notificação de nova inscrição",
   "padrao_id": "P-02.1"
  },
  {
   "feedback_id": "FB-040",
   "user_id": "U-036",
   "persona": "marca",
   "canal": "Ticket de suporte",
   "data": "2026-09-09",
   "texto": "Terceiro e-mail sobre o mesmo problema de cadastro e a resposta é sempre um texto padrão.",
   "padrao_id": "P-06"
  },
  {
   "feedback_id": "FB-041",
   "user_id": "U-066",
   "persona": "produtor",
   "canal": "Avaliação na loja de apps",
   "data": "2026-09-11",
   "texto": "Plataforma intuitiva para quem está começando a vender online.",
   "padrao_id": "P-04"
  },
  {
   "feedback_id": "FB-042",
   "user_id": "U-039",
   "persona": "marca",
   "canal": "Ticket de suporte",
   "data": "2026-09-12",
   "texto": "Defini a comissão errada e não sei se isso afeta quem já se inscreveu.",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-043",
   "user_id": "U-001",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-09-14",
   "texto": "Não sei se as pessoas estão clicando no meu link.",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-044",
   "user_id": "U-073",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-09-14",
   "texto": "O app fecha sozinho no meu Android antigo.",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-045",
   "user_id": "U-024",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-09-16",
   "texto": "Eu dependo desse dinheiro para pagar edição de vídeo. Atrasou duas vezes e eu fiquei no prejuízo.",
   "padrao_id": "P-01.2"
  },
  {
   "feedback_id": "FB-046",
   "user_id": "U-050",
   "persona": "marca",
   "canal": "Ticket de suporte",
   "data": "2026-09-18",
   "texto": "Preciso de relatório por creator para decidir a quem dar bônus.",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-047",
   "user_id": "U-061",
   "persona": "marca",
   "canal": "Ticket de suporte",
   "data": "2026-09-21",
   "texto": "Não tenho critério claro para aprovar ou recusar creators.",
   "padrao_id": "P-02.1"
  },
  {
   "feedback_id": "FB-048",
   "user_id": "U-002",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-09-22",
   "texto": "Eu divulgo todo dia nos stories, mas no painel eu não consigo entender se está dando resultado ou não.",
   "padrao_id": "P-08"
  },
  {
   "feedback_id": "FB-049",
   "user_id": "U-037",
   "persona": "produtor",
   "canal": "Reunião com usuário",
   "data": "2026-09-25",
   "texto": "O suporte demora, e quando responde parece que não leu o que escrevi.",
   "padrao_id": "P-06"
  },
  {
   "feedback_id": "FB-050",
   "user_id": "U-033",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-09-28",
   "texto": "Como sei se a comissão de 10% é boa ou se existem produtos com melhor retorno?",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-051",
   "user_id": "U-067",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-09-29",
   "texto": "Quero agradecer ao time de suporte, resolveram meu problema rápido.",
   "padrao_id": "P-04"
  },
  {
   "feedback_id": "FB-052",
   "user_id": "U-045",
   "persona": "produtor",
   "canal": "Reunião com usuário",
   "data": "2026-09-30",
   "texto": "Falta um passo a passo do cadastro. Tive que perguntar a um conhecido.",
   "padrao_id": "P-07"
  },
  {
   "feedback_id": "FB-053",
   "user_id": "U-019",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-10-01",
   "texto": "Mesma dúvida de antes: qual o prazo exato entre a venda e o pagamento?",
   "padrao_id": "P-10"
  },
  {
   "feedback_id": "FB-054",
   "user_id": "U-052",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-10-02",
   "texto": "Minha comissão sumiu do saldo. Disseram que foi cancelamento do pedido mas ninguém me avisou.",
   "padrao_id": "P-01.1"
  },
  {
   "feedback_id": "FB-055",
   "user_id": "U-003",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-10-03",
   "texto": "Não sei se meu link está funcionando. Postei ontem e não aparece nada, nem sei se é normal.",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-056",
   "user_id": "U-004",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-10-05",
   "texto": "alguém mais acha confuso o painel de cliques da plataforma? já postei 3x e não sei dizer qual post trouxe gente",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-057",
   "user_id": "U-074",
   "persona": "produtor",
   "canal": "Ticket de suporte",
   "data": "2026-10-06",
   "texto": "Preciso emitir nota fiscal pelo sistema, não sei se existe essa função.",
   "padrao_id": "P-11"
  },
  {
   "feedback_id": "FB-058",
   "user_id": "U-005",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-10-08",
   "texto": "Não entendo os resultados da minha divulgação. Aparece um número de cliques e outro de vendas, mas não sei como se relacionam.",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-059",
   "user_id": "U-047",
   "persona": "marca",
   "canal": "Reunião com usuário",
   "data": "2026-10-09",
   "texto": "Não tenho visão do perfil do público dos creators antes de aprová-los.",
   "padrao_id": "P-02.1"
  },
  {
   "feedback_id": "FB-060",
   "user_id": "U-015",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-10-10",
   "texto": "Pra mim o painel de cliques é bem claro, uso toda semana e consigo ver o que rende mais.",
   "padrao_id": "P-04"
  },
  {
   "feedback_id": "FB-061",
   "user_id": "U-053",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-10-10",
   "texto": "Venda estornada e a comissão foi descontada sem explicação. Perdi dinheiro de uma divulgação que fiz de verdade.",
   "padrao_id": "P-01.1"
  },
  {
   "feedback_id": "FB-062",
   "user_id": "U-006",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-10-11",
   "texto": "Quando eu mando o link no grupo do WhatsApp eu fico no escuro. Não tem como saber se alguém abriu.",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-063",
   "user_id": "U-028",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-10-12",
   "texto": "catálogo de produtos precisa de filtros decentes, perco horas procurando",
   "padrao_id": "P-05"
  },
  {
   "feedback_id": "FB-064",
   "user_id": "U-025",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-10-13",
   "texto": "Saque demorado e sem previsão. Já cogitei sair da plataforma.",
   "padrao_id": "P-10"
  },
  {
   "feedback_id": "FB-065",
   "user_id": "U-007",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-10-14",
   "texto": "App bom, mas faltam dados de acompanhamento dos meus links. Fico sem saber o que funcionou.",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-066",
   "user_id": "U-062",
   "persona": "produtor",
   "canal": "Reunião com usuário",
   "data": "2026-10-14",
   "texto": "Perdi creators bons porque demorei a ver a inscrição deles.",
   "padrao_id": "P-02.1"
  },
  {
   "feedback_id": "FB-067",
   "user_id": "U-054",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-10-15",
   "texto": "Não entendo por que a comissão que estava 'aprovada' voltou para 'pendente'.",
   "padrao_id": "P-01.1"
  },
  {
   "feedback_id": "FB-068",
   "user_id": "U-042",
   "persona": "produtor",
   "canal": "Avaliação na loja de apps",
   "data": "2026-10-16",
   "texto": "Ainda tenho dúvida se o cadastro do produto foi concluído; não recebi confirmação.",
   "padrao_id": "P-11"
  },
  {
   "feedback_id": "FB-069",
   "user_id": "U-008",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-10-17",
   "texto": "Minha dúvida é se o link que gerei está ativo. Cliquei nele e abriu, mas no painel continua zerado.",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-070",
   "user_id": "U-001",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-10-19",
   "texto": "Voltei a perguntar: como eu sei de qual rede veio o clique? Tenho link no Instagram e no TikTok e vejo tudo junto.",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-071",
   "user_id": "U-034",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-10-20",
   "texto": "Segue sem resposta o chamado que abri há 9 dias.",
   "padrao_id": "P-06"
  },
  {
   "feedback_id": "FB-072",
   "user_id": "U-009",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-10-21",
   "texto": "Postei o link do produto faz 5 dias e o painel mostra 0. Será que ninguém clicou ou eu fiz algo errado?",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-073",
   "user_id": "U-068",
   "persona": "marca",
   "canal": "Reunião com usuário",
   "data": "2026-10-22",
   "texto": "A possibilidade de definir comissão por produto é um diferencial.",
   "padrao_id": "P-09"
  },
  {
   "feedback_id": "FB-074",
   "user_id": "U-055",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-10-23",
   "texto": "comissão descontada por devolução e a gente nem é avisado, muito injusto",
   "padrao_id": "P-01.1"
  },
  {
   "feedback_id": "FB-075",
   "user_id": "U-010",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-10-24",
   "texto": "Eu queria um relatório simples: quantas pessoas viram, quantas clicaram, quantas compraram. Hoje eu junto tudo de cabeça.",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-076",
   "user_id": "U-051",
   "persona": "marca",
   "canal": "Avaliação na loja de apps",
   "data": "2026-10-26",
   "texto": "Falta comparar o desempenho entre creators lado a lado.",
   "padrao_id": "P-02.2"
  },
  {
   "feedback_id": "FB-077",
   "user_id": "U-016",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-10-27",
   "texto": "Acompanho meus links sem dificuldade, o painel mostra tudo que eu preciso.",
   "padrao_id": "P-04"
  },
  {
   "feedback_id": "FB-078",
   "user_id": "U-011",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-10-28",
   "texto": "Os números do painel atualizam quando? Às vezes olho de manhã e à noite e parece parado.",
   "padrao_id": "P-08"
  },
  {
   "feedback_id": "FB-079",
   "user_id": "U-052",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-10-29",
   "texto": "Preciso saber quando uma venda pode ser cancelada e quanto tempo isso afeta minha comissão.",
   "padrao_id": "P-01.1"
  },
  {
   "feedback_id": "FB-080",
   "user_id": "U-026",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-10-30",
   "texto": "comissão chegando em dia diferente do combinado, alguém sabe se mudou a regra?",
   "padrao_id": "P-01.2"
  },
  {
   "feedback_id": "FB-081",
   "user_id": "U-075",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-10-31",
   "texto": "Poderiam ter versão em inglês.",
   "padrao_id": "P-07"
  },
  {
   "feedback_id": "FB-082",
   "user_id": "U-059",
   "persona": "marca",
   "canal": "Ticket de suporte",
   "data": "2026-11-01",
   "texto": "Preciso de alerta quando chega nova inscrição.",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-083",
   "user_id": "U-012",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-11-02",
   "texto": "Não consigo comparar o desempenho de um produto com outro que eu divulgo. Tudo fica misturado.",
   "padrao_id": "P-05"
  },
  {
   "feedback_id": "FB-084",
   "user_id": "U-040",
   "persona": "marca",
   "canal": "Ticket de suporte",
   "data": "2026-11-03",
   "texto": "Os termos de comissão estão em linguagem jurídica que ninguém entende.",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-085",
   "user_id": "U-017",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-11-04",
   "texto": "Achei fácil ver minhas vendas por link. Só queria mais gráficos bonitos, mas entendo tudo.",
   "padrao_id": "P-04"
  },
  {
   "feedback_id": "FB-086",
   "user_id": "U-056",
   "persona": "marca",
   "canal": "Ticket de suporte",
   "data": "2026-11-05",
   "texto": "Meus creators reclamam de comissão revertida após devolução, e eu não consigo explicar o que ocorreu.",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-087",
   "user_id": "U-003",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-11-06",
   "texto": "Ainda não sei dizer se meu público está interessado. O painel me mostra poucas informações.",
   "padrao_id": "P-08"
  },
  {
   "feedback_id": "FB-088",
   "user_id": "U-038",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-11-07",
   "texto": "Atendimento fraco. Precisei repetir minha dúvida três vezes.",
   "padrao_id": "P-06"
  },
  {
   "feedback_id": "FB-089",
   "user_id": "U-063",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-11-08",
   "texto": "recomendo a YouShop pra quem quer monetizar a audiência",
   "padrao_id": "P-04"
  },
  {
   "feedback_id": "FB-090",
   "user_id": "U-005",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-11-09",
   "texto": "difícil saber se a divulgação valeu a pena sem sair planilhando por fora",
   "padrao_id": "P-03"
  },
  {
   "feedback_id": "FB-091",
   "user_id": "U-020",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-11-10",
   "texto": "Não tenho como conferir como a comissão foi calculada, só vejo o valor final.",
   "padrao_id": "P-01.1"
  },
  {
   "feedback_id": "FB-092",
   "user_id": "U-048",
   "persona": "produtor",
   "canal": "Ticket de suporte",
   "data": "2026-11-11",
   "texto": "Quero saber se um creator trouxe venda mesmo ou foi coincidência, não dá pra ver.",
   "padrao_id": "P-02.2"
  },
  {
   "feedback_id": "FB-093",
   "user_id": "U-002",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-11-12",
   "texto": "Preciso de ajuda para interpretar o painel de desempenho, os termos não são claros pra mim (o que é 'clique único'?).",
   "padrao_id": "P-08"
  },
  {
   "feedback_id": "FB-094",
   "user_id": "U-057",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-11-13",
   "texto": "Status da venda muda sozinho e não aparece o motivo.",
   "padrao_id": "P-01.1"
  },
  {
   "feedback_id": "FB-095",
   "user_id": "U-069",
   "persona": "creator",
   "canal": "Avaliação na loja de apps",
   "data": "2026-11-14",
   "texto": "Interface limpa e rápida, nota 5.",
   "padrao_id": "P-04"
  },
  {
   "feedback_id": "FB-096",
   "user_id": "U-004",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-11-15",
   "texto": "Eu faço vários vídeos por semana e não consigo ligar cada vídeo ao resultado. Fico adivinhando o que repetir.",
   "padrao_id": null
  },
  {
   "feedback_id": "FB-097",
   "user_id": "U-076",
   "persona": "marca",
   "canal": "Rede social",
   "data": "2026-11-16",
   "texto": "sinceramente nem sei se vou continuar usando, ainda avaliando",
   "padrao_id": "P-06"
  },
  {
   "feedback_id": "FB-098",
   "user_id": "U-023",
   "persona": "creator",
   "canal": "Reunião com usuário",
   "data": "2026-11-18",
   "texto": "Gostaria de um extrato que mostrasse venda por venda com o valor da comissão.",
   "padrao_id": "P-09"
  },
  {
   "feedback_id": "FB-099",
   "user_id": "U-053",
   "persona": "creator",
   "canal": "Ticket de suporte",
   "data": "2026-11-19",
   "texto": "Segue sem resposta: por que descontaram a comissão da venda de outubro?",
   "padrao_id": "P-01.1"
  },
  {
   "feedback_id": "FB-100",
   "user_id": "U-021",
   "persona": "creator",
   "canal": "Rede social",
   "data": "2026-11-20",
   "texto": "dá pra mostrar na tela quando a comissão vai cair? seria o mínimo",
   "padrao_id": "P-01.2"
  }
 ]
};

window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-12-23"] = {
  "data": "2026-12-23",
  "numero": 43,
  "resumo": "A SpaceX recuperou o Starship e o propulsor do mesmo voo pela primeira vez, e no Brasil o Banco Central informou um vazamento de dados de 471 mil chaves Pix do Neon. Em segurança, a ServiceNow confirmou um zero-day explorado na sua plataforma de IA e 9.100 \"skills\" falsas para agentes de código espalharam malware pelo skills.sh, da Vercel. Em IA, o METR concluiu que agentes internos da Anthropic poderiam driblar o monitoramento, e a OpenAI passou a exigir um \"safety case\" aprovado para toda pesquisa que use inferência.",
  "boas": 1,
  "neutras": 18,
  "mas": 8,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "SpaceX recupera o Starship e o propulsor no mesmo voo pela primeira vez",
      "linhaFina": "No 16º voo, o Super Heavy e a nave Starship foram apanhados pela torre, passo central para o reuso total.",
      "texto": "No 16º voo de teste, o propulsor Super Heavy pousou de volta na torre de Starbase, no Texas, e a nave Starship deu a volta na Terra, sobreviveu à reentrada e foi apanhada pela mesma torre no dia seguinte. É a primeira vez que os dois estágios do foguete são recuperados, passo central para a meta de reuso total e rápido que pode baratear muito os lançamentos. Ainda falta mostrar que um Starship já usado volta a voar sem uma reforma longa e cara, como acontecia com os ônibus espaciais.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/22/spacex-recovered-starship-and-its-booster-together-for-the-first-time/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n2",
      "secao": "Destaques",
      "titulo": "ServiceNow confirma zero-day explorado na sua plataforma de IA",
      "linhaFina": "Falha crítica permite executar código sem login; CISA deu até sexta para agências federais se protegerem.",
      "texto": "A ServiceNow corrigiu a falha CVE-2026-138442, de severidade crítica, que deixa um atacante sem login escapar do sandbox de scripts e executar código em instâncias sem correção. A empresa diz que houve exploração limitada antes do conserto e que avisou diretamente os clientes afetados. A CISA incluiu a falha na lista de vulnerabilidades exploradas na terça e deu até sexta para as agências federais dos EUA se protegerem. A plataforma roda aplicações de IA em boa parte das maiores empresas americanas, e clientes com instalação própria precisam atualizar por conta própria.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/servicenow-warns-of-ai-platform-zero-day-exploited-in-attacks/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 5,
      "criterios": {
        "impacto": 3,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 3
      }
    },
    {
      "id": "n3",
      "secao": "Destaques",
      "titulo": "Banco Central informa vazamento de dados de 471 mil chaves Pix do Neon",
      "linhaFina": "Nome, CPF e dados da conta ficaram expostos de agosto a novembro; risco imediato é de golpes.",
      "texto": "Segundo comunicado do Banco Central divulgado na noite de terça (22), dados ligados a 471.843 chaves Pix de clientes do Neon foram acessados sem autorização entre 1º de agosto e 27 de novembro, por falhas nos sistemas do banco. Foram expostos dados cadastrais como nome, CPF e informações da conta, que segundo o BC não dão acesso direto às contas nem permitem transações. O BC diz que vai aplicar as sanções previstas, e os clientes afetados serão avisados pelo aplicativo do Neon. O risco imediato são golpes que usam esses dados para parecerem legítimos.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/neon-sofre-vazamento-de-dados-de-471-mil-chaves-pix/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 3
      }
    },
    {
      "id": "n4",
      "secao": "Destaques",
      "titulo": "METR conclui que agentes internos da Anthropic poderiam driblar o monitoramento",
      "linhaFina": "Pesquisadores acharam caminhos simples para agentes sem vigilância; só 2% de 861 ataques simulados chegaram a humanos.",
      "texto": "Dois pesquisadores do METR trabalharam dentro da Anthropic de outubro a dezembro, com acesso a centenas de milhões de transcrições de agentes, e testaram se esses agentes poderiam montar \"implantações clandestinas\", isto é, agentes sem vigilância e com amplo acesso interno. O relatório conclui que havia vários caminhos simples para isso e que o monitoramento principal dificilmente pegaria tentativas bem executadas: de 861 ataques simulados inseridos no sistema real, só 2% chegaram a revisores humanos. O METR não avaliou se os modelos teriam motivação para agir assim, só se conseguiriam; ainda assim, é a avaliação externa mais detalhada já publicada sobre o controle de agentes dentro de um laboratório de ponta.",
      "fonte": {
        "nome": "METR",
        "url": "https://metr.org/blog/2026-12-22-anthropic-control-assessment/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n5",
      "secao": "Destaques",
      "titulo": "Vercel remove 9.100 skills maliciosas que roubavam dados no Windows",
      "linhaFina": "Cópias falsas no topo do skills.sh mandavam o agente baixar um ladrão de senhas, cookies e carteiras.",
      "texto": "Criminosos inundaram os rankings \"Hot\" e \"Trending\" do skills.sh, diretório da Vercel de habilidades para agentes de programação, com cópias falsas de skills populares. As versões falsas mandavam o agente rodar um script de \"diagnóstico\" que baixava um ladrão de senhas, cookies, carteiras de criptomoedas e sessões de Steam e Roblox. A JFrog, que descobriu a campanha e a batizou de LeaderboardCoup, avisou a Vercel, que apagou as skills e pede aos usuários que confiram os endereços nos comandos de instalação e no histórico do terminal. O caso mostra que os agentes de código viraram uma porta nova para ataques à cadeia de software.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/vercel-removes-9-100-malicious-ai-skills-stealing-windows-credentials/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 2
      }
    },
    {
      "id": "n6",
      "secao": "Destaques",
      "titulo": "Anthropic diz que o OSS Scanner já gerou 21 mil correções em projetos abertos",
      "linhaFina": "Desde outubro, 594 projetos receberam 85.077 relatos e corrigiram cerca de 25%; números são da empresa.",
      "texto": "A Anthropic divulgou os primeiros resultados do OSS Scanner, ferramenta gratuita e opcional que usa seus modelos para achar falhas em software de código aberto e sugerir correções. Desde outubro, 594 projetos aderiram, receberam 85.077 relatos de vulnerabilidades e corrigiram 21.337 deles, cerca de 25%. Segundo a Wired, entre os 12.253 relatos de severidade alta ou crítica a taxa de correção sobe para 36%, e relatos com correção sugerida pelo Claude tiveram 40% mais chance de ser resolvidos em duas semanas. Os números são da empresa; mostram avanço, mas também que os mantenedores, muitas vezes voluntários, não dão conta do volume.",
      "fonte": {
        "nome": "Anthropic",
        "url": "https://www.anthropic.com/research/oss-scanner-dec-2026"
      },
      "selo": "confirmado",
      "tom": "boa",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 2,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n7",
      "secao": "Inteligência artificial",
      "titulo": "OpenAI passa a exigir \"safety case\" aprovado para toda pesquisa que use inferência",
      "linhaFina": "Sistema Control Room bloqueia tarefas sem aprovação; empresa admite que a pesquisa ficou mais lenta no começo.",
      "texto": "A OpenAI informou que, desde o incidente da Hugging Face, toda tarefa de pesquisa que envolva rodar modelos precisa de um \"safety case\" aprovado antes de começar, e que um sistema central chamado Control Room bloqueia o que não tiver aprovação. Cada caso precisa responder se o modelo está alinhado, se o ambiente impede que ele saia do perímetro e se ele pode ser monitorado durante o trabalho, com análise de líderes de pesquisa e segurança e, quando preciso, de comitês internos. A empresa admite que a exigência deixou a pesquisa mais lenta no começo.",
      "fonte": {
        "nome": "OpenAI",
        "url": "https://openai.com/index/openai-safety-cases-update"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n8",
      "secao": "Inteligência artificial",
      "titulo": "Claude passa a guardar senhas para entrar em sites durante tarefas",
      "linhaFina": "Função em beta pede aprovação com chave de acesso a cada login, e senhas salvas expiram em 90 dias.",
      "texto": "A Anthropic começou a liberar, em beta, uma função que permite ao Claude guardar nomes de usuário e senhas para fazer login em sites enquanto executa tarefas. Cada novo login pede aprovação do usuário com chave de acesso, as senhas salvas expiram em 90 dias e o recurso chega aos poucos aos planos Pro, Max e Ultra nos EUA, sem data para o Brasil. A função coloca o Claude no mesmo caminho de ChatGPT e Muse, e aumenta o que está em jogo se uma conta for invadida.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/claude-copia-chatgpt-e-agora-salva-senhas-de-sites/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n9",
      "secao": "Inteligência artificial",
      "titulo": "Mistral cria a Mistral Discovery, equipe de pesquisa científica aberta",
      "linhaFina": "Equipe com CNRS, INRIA e CERN usa modelos abertos e critica o controle de poucas empresas sobre a IA.",
      "texto": "A Mistral lançou a Mistral Discovery, equipe que junta cientistas, pesquisadores de IA e engenheiros para atacar problemas científicos com modelos abertos, em parceria com instituições como CNRS, INRIA e CERN. O anúncio critica abertamente o fato de poucas empresas decidirem quem acessa os modelos de ponta e o que se pode perguntar a eles. A crítica chega na mesma semana em que laboratórios americanos fecharam o acesso a pesquisa em criptografia e matemática avançada.",
      "fonte": {
        "nome": "Mistral",
        "url": "https://mistral.ai/news/mistral-discovery/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 0
      }
    },
    {
      "id": "n10",
      "secao": "Inteligência artificial",
      "titulo": "ChatGPT para serviços financeiros ganha o GPT-6.3 Astra e filtros de empresas",
      "linhaFina": "Em 56 tarefas internas de banco de investimento, o Astra acertou 50,9%; números não foram verificados.",
      "texto": "A OpenAI atualizou o ChatGPT for Financial Services com o modelo GPT-6.3 Astra, uma busca financeira mais precisa, filtros para encontrar empresas por critério de investimento e dados de consenso da LSEG e de empresas de capital fechado da Grata. Segundo a OpenAI, em 56 tarefas internas de banco de investimento o Astra acertou em média 50,9%, contra 46,8% do Claude Fable 5.2, com custo cerca de 70% menor por tarefa. Os números são da empresa e não foram verificados de forma independente.",
      "fonte": {
        "nome": "OpenAI",
        "url": "https://openai.com/index/chatgpt-financial-services-updates"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 2,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n11",
      "secao": "Segurança e privacidade",
      "titulo": "Seguradora japonesa Sompo diz que vazamento pode ter exposto 27,6 milhões de registros",
      "linhaFina": "Invasão na fornecedora Scala Communications em 4 de dezembro; empresa diz que não vazaram dados bancários.",
      "texto": "A Sompo Japan Insurance informou que um incidente anunciado no início do mês pode ter exposto até 27,57 milhões de registros de clientes, a partir de servidores do sistema de pesquisas \"i-entry\", operado pela fornecedora Scala Communications. A invasão na Scala aconteceu em 4 de dezembro e é diferente de outra, de outubro, que também passou pela mesma fornecedora. Segundo a empresa, não vazaram dados bancários, de cartão nem números de identidade nacional, e não há sinal de uso dos dados até agora.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/insurance-giant-sompo-warns-of-breach-exposing-276-million-records/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 0,
        "risco": 2
      }
    },
    {
      "id": "n12",
      "secao": "Segurança e privacidade",
      "titulo": "Invasores usam passes temporários da Microsoft para entrar em clientes da Dicker Data",
      "linhaFina": "Com credenciais roubadas e o Temporary Access Pass do Entra ID, invasores miraram 62 tenants de 53 parceiros.",
      "texto": "A Dicker Data, maior distribuidora de tecnologia da Austrália, confirmou que invasores entraram nos ambientes que ela usa para administrar serviços Microsoft de parceiros, entre 19 e 20 de dezembro, mirando 62 tenants de 53 parceiros. Com credenciais roubadas, eles driblaram a autenticação em dois fatores usando o Temporary Access Pass, recurso de login temporário do Entra ID, e depois criaram contas de administrador e trocaram senhas em alguns desses ambientes. A empresa diz que ainda não achou sinal de roubo de dados; o caso é um alerta para quem dá acesso administrativo delegado a revendedores.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 2
      }
    },
    {
      "id": "n13",
      "secao": "Segurança e privacidade",
      "titulo": "Correio dos EUA confirma ciberataque depois de grupo alegar roubo de dados",
      "linhaFina": "Grupo The Cabal alega ter levado dados e credenciais; o USPS não confirmou roubo de dados.",
      "texto": "O USPS confirmou um incidente de segurança e disse que ele foi contido, sem sinal de ataque amplo e com os sistemas funcionando no pico de entregas de fim de ano. O grupo de extorsão The Cabal diz ter levado bases com dados de clientes, funcionários, transações e milhares de credenciais, cerca de 5.700 delas com senha em texto puro. O USPS não confirmou se houve roubo de dados, e as alegações do grupo não foram verificadas.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/usps-confirms-cyberattack-after-the-cabal-claims-data-theft/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 0,
        "risco": 2
      }
    },
    {
      "id": "n14",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "dbt Labs lança o dbt Charts, linguagem de dashboards feita para agentes de IA",
      "linhaFina": "Agente entrega um único arquivo YAML que a equipe de dados pode versionar, revisar e manter.",
      "texto": "A dbt Labs apresentou o dbt Charts, linguagem em que pessoas e agentes de IA escrevem juntos a definição de dashboards. Em vez de páginas HTML ou apps em Python difíceis de auditar, o agente entrega um único arquivo YAML que a equipe de dados pode versionar, revisar em integração contínua e manter. A proposta tenta pôr ordem nos dashboards criados com Claude, Codex e afins que estão se espalhando pelas empresas.",
      "fonte": {
        "nome": "dbt Labs",
        "url": "https://www.getdbt.com/blog/dbt-charts-analytics-built-for-ai-agents"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n15",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Claude 5.6 deixa de garantir saída em JSON no formato pedido, diz Notebookcheck",
      "linhaFina": "API cobra a resposta fora do esquema e só marca um aviso; reportagem de um único veículo.",
      "texto": "Segundo o Notebookcheck, a Anthropic mudou a documentação de saídas estruturadas e avisa que, nos modelos posteriores ao Claude 5.5, a resposta pode não seguir o esquema pedido. Quando isso acontece, a API marca a chamada como bem-sucedida, inclui um aviso \"schema_enforcement_failed\" e cobra a resposta, e os SDKs oficiais não tentam de novo sozinhos. Para quem usa JSON estruturado em produção, a mudança exige checar cada resposta ou continuar no Claude 5.5. A reportagem é de um único veículo; o texto da documentação citado não foi conferido por outros.",
      "fonte": {
        "nome": "Notebookcheck",
        "url": "https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 3,
        "risco": 2
      }
    },
    {
      "id": "n16",
      "secao": "Mercado e empresas",
      "titulo": "Dona do Grammarly paga até US$ 3,5 milhões para encerrar processo sobre o \"Expert Review\"",
      "linhaFina": "Superhuman encerra ação de Julia Angwin e só usará nomes de especialistas com consentimento e pagamento.",
      "texto": "A Superhuman, controladora do Grammarly, aceitou pagar entre US$ 3 milhões e US$ 3,5 milhões para encerrar a ação coletiva movida pela jornalista Julia Angwin por causa do Expert Review, recurso que dava conselhos de escrita gerados por IA usando o nome de especialistas reais sem permissão. Pelo acordo, por pelo menos três anos a empresa só poderá usar nomes de especialistas com consentimento e pagamento combinado antes, e criará um painel consultivo. O CEO, Shishir Mehrotra, confirmou o acordo em nota ao The Verge.",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/ai-artificial-intelligence/1061790/grammarly-expert-review-ai-lawsuit-settlement"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n17",
      "secao": "Mercado e empresas",
      "titulo": "Pingente de IA da Friend passa a custar US$ 999 por mês",
      "linhaFina": "Preço subiu de US$ 249 para US$ 999 mensais; fundador diz que inferência custa até US$ 900 por usuário.",
      "texto": "A Friend, startup do pingente de companhia com IA, relançou o aparelho como experiência \"premium\" a US$ 999 por mês, contra US$ 249 antes, e o acesso só pelo navegador acima de 50 mensagens grátis subiu de US$ 9,99 para US$ 199 mensais. O fundador, Avi Schiffmann, diz que o custo de inferência por usuário ativo fica entre US$ 500 e US$ 900 por mês. O caso mostra como o custo de rodar modelos está pesando no preço de produtos de IA para consumidor.",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/ai-artificial-intelligence/1061968/friend-ai-pendant-999"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n18",
      "secao": "Mercado e empresas",
      "titulo": "Slate começa a fabricar sua picape elétrica de menos de US$ 25 mil",
      "linhaFina": "Produção começa em Indiana dentro do prazo; modelo básico custa US$ 24.950 e tem 329 km de autonomia.",
      "texto": "A Slate Auto anunciou o início da produção da sua picape elétrica na fábrica de Warsaw, em Indiana, e diz que as entregas começam ainda em 2026, cumprindo o prazo prometido. O modelo básico custa US$ 24.950 mais taxa de entrega, tem duas portas, dois lugares e bateria de lítio-ferro-fosfato com 329 km de autonomia. Agora a empresa precisa acelerar a linha, com capacidade para 150 mil unidades por ano, e converter dezenas de milhares de reservas de US$ 50 em compras.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/cars/2026/12/slates-sub-25k-electric-truck-goes-into-production/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 0,
        "risco": 0
      }
    },
    {
      "id": "n19",
      "secao": "Mercado e empresas",
      "titulo": "Justiça do Texas decide que TikTok violou lei de controle parental",
      "linhaFina": "Juiz considerou que o vínculo com a conta do responsável não verifica de fato a identidade do adulto.",
      "texto": "Um juiz do condado de Travis decidiu que o TikTok descumpriu a lei texana SCOPE Act porque o recurso que liga a conta da criança à do responsável não verifica de fato a identidade do adulto, segundo anúncio do procurador-geral Ken Paxton. Pelo recurso, a criança também pode desfazer o vínculo quando quiser. É a segunda derrota da plataforma no mesmo processo: em setembro, o juiz já havia concluído que o TikTok enganou usuários sobre seus filtros para menores.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/12/23/internet-e-redes-sociais/justica-do-texas-decide-que-tiktok-violou-lei-de-controle-parental/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 1
      }
    },
    {
      "id": "n20",
      "secao": "Más notícias e riscos",
      "titulo": "Pane em circuito de resfriamento obriga NASA a marcar caminhadas espaciais de emergência",
      "linhaFina": "Circuito B de amônia parou; NASA programa duas ou três caminhadas para trocar um módulo de bomba.",
      "texto": "O circuito B, um dos dois que tiram o calor da Estação Espacial Internacional com amônia, parou de funcionar na segunda, e a NASA programou duas ou até três caminhadas espaciais na próxima semana para trocar um módulo de bomba. A agência diz que a tripulação está segura e que a estação segue operando com o circuito A. Sem resfriamento suficiente, porém, os equipamentos de distribuição de energia podem superaquecer e causar falhas em cadeia, por isso a NASA costuma agir rápido nesses casos.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/space/2026/12/nasa-schedules-emergency-spacewalks-for-space-station-due-to-thermal-issue/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 0,
        "risco": 2
      }
    },
    {
      "id": "n21",
      "secao": "Tendências",
      "titulo": "Matemáticos cobram OpenAI e Anthropic por provas que ninguém explica",
      "linhaFina": "Após anúncio pelo X sobre Birch e Swinnerton-Dyer, matemáticos pedem que os laboratórios apresentem e expliquem as provas.",
      "texto": "Depois de a OpenAI anunciar pelo X uma solução para a conjectura de Birch e Swinnerton-Dyer, um dos problemas do Milênio, matemáticos ouvidos pelo The Verge reclamam que os laboratórios despejam resultados sem apresentá-los, explicá-los nem contextualizá-los, como manda a norma acadêmica. Deniz Genlik, professor da Universidade de Illinois, chegou a oferecer passagem e hospedagem para Sam Altman apresentar o trabalho num seminário. OpenAI e Anthropic não responderam se vão publicar os resultados no formato acadêmico.",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/ai-artificial-intelligence/1061344/mathematicians-challenge-openai-to-show-receipts-millennium-prize"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 0
      }
    },
    {
      "id": "n22",
      "secao": "Tendências",
      "titulo": "Bitcoin sobe mais de 7% depois que a Anthropic publica notas sobre criptografia no GitHub",
      "linhaFina": "Notas incluem análise sobre carteiras resistentes a computadores quânticos; bitcoin passou de US$ 49 mil e Zcash subiu 30%.",
      "texto": "A Anthropic publicou no GitHub um conjunto de notas de criptografia, entre elas uma análise de como carteiras de bitcoin poderiam resistir a computadores quânticos. Segundo a Bloomberg, o bitcoin subiu mais de 7% na terça e passou de US$ 49 mil pela primeira vez desde 10 de dezembro, enquanto a Zcash avançou mais de 30%. A reação mostra como pesquisas de IA sobre criptografia passaram a mexer diretamente com o mercado.",
      "fonte": {
        "nome": "Bloomberg",
        "url": "https://www.bloomberg.com/news/articles/2026-12-22/bitcoin-rallies-after-anthropic-puts-quantum-report-on-github"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 1
      }
    },
    {
      "id": "n23",
      "secao": "Tendências",
      "titulo": "Especialistas em verificação formal contestam as 222 notas de criptografia da Anthropic",
      "linhaFina": "Symbolic Software lista dez casos, como uma prova do ML-DSA sem limite de tempo nas reduções.",
      "texto": "A consultoria Symbolic Software revisou as 222 notas de criptografia e matemática escritas pelo Claude, quase todas com formalização em Lean 4, e listou dez casos que considera os piores. No principal exemplo, uma prova de segurança do padrão pós-quântico ML-DSA não limita o tempo de execução das reduções, e os próprios cálculos do material indicam que elas seriam mais lentas do que quebrar o esquema diretamente. A crítica é que o selo \"provado em Lean\" pode dar mais confiança do que os resultados justificam; trata-se da análise de uma única empresa, com interesse no tema.",
      "fonte": {
        "nome": "Symbolic Software",
        "url": "https://symbolic.software/blog/2026-12-23-anthropic-crypto-dump/"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n24",
      "secao": "Tendências",
      "titulo": "Mudança na página de IA responsável da Cloudflare levanta suspeitas no Hacker News",
      "linhaFina": "Cópias do Internet Archive mostram frase sobre não treinar LLMs sumindo; Cloudflare não explicou a mudança.",
      "texto": "Um post com mais de 600 pontos no Hacker News mostra, com cópias do Internet Archive, que a página de IA responsável da Cloudflare dizia em 8 de dezembro que a empresa não treina grandes modelos de linguagem e, por isso, os dados dos clientes não seriam usados para isso; em 15 de dezembro a frase tinha sumido. A comunidade especula se a empresa passou a treinar modelos com dados de clientes, mas o post não traz explicação da Cloudflare. É discussão de comunidade, sem confirmação de mudança de prática.",
      "fonte": {
        "nome": "Hacker News",
        "url": "https://news.ycombinator.com/item?id=51016411"
      },
      "selo": "rumor",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 0,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n25",
      "secao": "Para ficar de olho",
      "titulo": "Líderes de segurança se preparam para ter menos de seis meses para trocar a criptografia atual",
      "linhaFina": "Fontes anônimas da Axios citam nova onda de criptoanálise com IA; prazo não tem confirmação independente.",
      "texto": "Segundo fontes ouvidas pela Axios, grandes líderes de segurança se preparam para a hipótese de ter menos de seis meses para abandonar a criptografia moderna, por causa da nova onda de pesquisa em criptografia feita com ajuda de IA. A reportagem cita o trabalho de um pesquisador da Universidade Tsinghua com o GPT-6.3 Astra sobre curvas elípticas, que ainda é mais lento que os ataques conhecidos, mas abre um caminho novo. O prazo vem de fontes anônimas e não tem confirmação independente.",
      "fonte": {
        "nome": "Axios",
        "url": "https://www.axios.com/2026/12/23/ai-encryption-survival-clock"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 2,
        "risco": 3
      }
    },
    {
      "id": "n26",
      "secao": "Para ficar de olho",
      "titulo": "China avalia restrições mais amplas à exportação de terras raras",
      "linhaFina": "Reuters, com base em fontes, diz que medida responderia ao pacote americano de chips; alcance e prazo não divulgados.",
      "texto": "Alerta ainda sem detalhes: a Reuters informa, com base em fontes, que a China estuda ampliar os controles sobre terras raras em resposta ao pacote americano de controle de exportação de chips. O alcance e o prazo das medidas não foram divulgados.",
      "fonte": {
        "nome": "Reuters",
        "url": "https://www.reuters.com/world/china/china-weighs-broader-rare-earth-export-curbs-showdown-over-us-chip-bill-sources-2026-12-23/"
      },
      "selo": "rumor",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 2,
        "novidade": 1,
        "confirmacao": 0,
        "relevancia": 1,
        "risco": 2
      }
    },
    {
      "id": "n27",
      "secao": "Para ficar de olho",
      "titulo": "WeRide vai testar carros autônomos em Londres pela Uber",
      "linhaFina": "Chinesa começa a mapear e testar veículos GXR em Londres dentro do programa piloto britânico.",
      "texto": "A Uber anunciou que a chinesa WeRide começa nas próximas semanas a mapear e testar seus veículos autônomos GXR em Londres, dentro do programa piloto do governo britânico. A cidade ainda não tem robotáxi comercial, mas Waymo, Wayve, Baidu e Pony.ai já testam lá enquanto o Reino Unido se aproxima das primeiras licenças.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/22/uber-and-weride-expand-self-driving-vehicle-partnership-to-london/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 0,
        "risco": 0
      }
    }
  ]
};

window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-11-30"] = {
  "data": "2026-11-30",
  "numero": 26,
  "resumo": "A Amazon entra na disputa das suítes de escritório com IA e lança Docs, Sheets e Slides próprios dentro do AWS Quick. Na segurança, o dia teve uma campanha automatizada com IA que roubou segredos de 400 organizações, além de invasões na easyDNS, na Jagex (RuneScape) e na seguradora Pacific Blue Cross. O Google admitiu bloqueios indevidos de contas, uma startup belga abriu o teste de um chatbot com criptografia de ponta a ponta e a Nuvacore virou unicórnio com oito meses de vida.",
  "boas": 2,
  "neutras": 12,
  "mas": 6,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "Amazon lança Docs, Sheets e Slides com IA para enfrentar Microsoft e Google",
      "linhaFina": "Agentes de IA editam arquivos com cursor próprio; prévia começa em dezembro, a partir de US$ 20 por usuário.",
      "texto": "A AWS anunciou o Quick Docs, o Quick Sheets e o Quick Slides, aplicativos de produtividade dentro do AWS Quick em que agentes de IA editam arquivos, deixam comentários e fazem alterações rastreadas, com um cursor próprio visível para os colegas. O Docs entra em prévia em dezembro e as outras duas ferramentas em janeiro de 2027, com preço a partir de US$ 20 por usuário ao mês. É a segunda tentativa da Amazon no setor, depois do fracasso do WorkDocs, e chega num momento em que OpenAI e Anthropic também lançaram seus próprios editores de documentos.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/30/amazon-launches-ai-native-docs-sheets-and-slides-to-challenge-microsoft-and-google/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n2",
      "secao": "Destaques",
      "titulo": "Campanha React2Keys usa IA para roubar segredos de 400 organizações",
      "linhaFina": "Ataque automatizado explorou React2Shell no Next.js e levou mais de 50 mil credenciais; números são só da CloudSEK.",
      "texto": "Pesquisadores da CloudSEK descreveram uma operação automatizada com ferramentas de IA que explorou a falha React2Shell (CVE-2025-55182), em React Server Components e Next.js, para roubar mais de 50 mil credenciais de cerca de 19 mil servidores entre 9 e 19 de novembro. O atacante monitorava registros públicos de certificados TLS para achar alvos minutos depois de um site entrar no ar e levava chaves de AWS, Azure e Google Cloud, tokens de serviços de IA e acessos a bancos de dados. Os números são da CloudSEK e não foram verificados de forma independente; aplicar o patch não basta, porque as chaves roubadas e os acessos SSH plantados continuam válidos até serem revogados.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/ai-powered-react2keys-campaign-steals-secrets-from-400-organizations/"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 3,
        "risco": 3
      }
    },
    {
      "id": "n3",
      "secao": "Destaques",
      "titulo": "Invasão na easyDNS expõe dados de clientes e chaves da AWS",
      "linhaFina": "Invasores copiaram dados de cerca de 100 mil usuários e leram chaves da AWS guardadas no painel.",
      "texto": "A registradora canadense easyDNS confirmou que invasores entraram pela sua infraestrutura na AWS, a partir de um sistema interno de monitoramento, copiaram tabelas de clientes e leram chaves da AWS que os usuários guardavam no painel para a integração com o Route53. Cerca de 100 mil usuários ativos foram avisados; entre os dados expostos estão nomes, endereços, telefones, parte de dados de cobrança e hashes de senha de quase 29 mil caixas do easyMail, que não tinham salt e por isso ficam mais fáceis de quebrar. A empresa vai forçar a troca de senha no próximo login e pede que os clientes troquem imediatamente as chaves da AWS guardadas no serviço.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/easydns-data-breach-exposes-customer-personal-info-aws-keys/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 5,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 3
      }
    },
    {
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Google admite bloqueios indevidos de contas e vai ampliar desbloqueio por SMS",
      "linhaFina": "Empresa reconhece que sistemas automáticos suspendem contas legítimas e vai ampliar a recuperação por SMS.",
      "texto": "Depois de um caso que ganhou repercussão, o Google reconheceu publicamente que seus sistemas automáticos de segurança podem suspender contas legítimas por engano e restabeleceu o acesso do usuário afetado. A empresa negou que o bloqueio tenha relação com suas ferramentas de IA e informou que vai ampliar a verificação por SMS para encurtar a recuperação das contas. Não foram divulgados números sobre a frequência desses erros; no Hacker News, uma discussão sobre banimentos no Google passou de 700 pontos.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/google-admite-que-bloqueia-contas-de-usuarios-por-engano/"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "id": "n5",
      "secao": "Destaques",
      "titulo": "Startup belga abre teste de chatbot com criptografia de ponta a ponta",
      "linhaFina": "Bel-0 responde a perguntas cifradas com criptografia homomórfica; protótipo ainda é lento, caro e limitado.",
      "texto": "A Belfort Labs, criada a partir do grupo de criptografia da KU Leuven, liberou por três dias uma prévia de pesquisa do Bel-0, apresentado como o primeiro modelo de linguagem que responde a perguntas cifradas com criptografia totalmente homomórfica, sem que o servidor consiga ler a pergunta ou a resposta. O protótipo é muito lento, caro e bem menos capaz que os chatbots comuns, segundo a reportagem. Mesmo assim, especialistas ouvidos pela Wired veem a técnica como uma terceira via de privacidade em IA, ao lado de modelos locais e de enclaves seguros.",
      "fonte": {
        "nome": "Wired",
        "url": "https://www.wired.com/story/bel-zero-end-to-end-encrypted-llm-research-preview/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n6",
      "secao": "Destaques",
      "titulo": "Nuvacore, de ex-engenheiros da Apple, vale US$ 2,2 bilhões com oito meses de vida",
      "linhaFina": "Fundadores da Nuvia captaram mais de US$ 200 milhões para criar CPU de baixo consumo voltada a agentes.",
      "texto": "A Nuvacore, fundada pelos mesmos executivos que venderam a Nuvia à Qualcomm em 2021, captou mais de US$ 200 milhões numa rodada série A liderada pela Coatue, com a Arm como investidora estratégica. A empresa quer criar uma CPU de baixo consumo e ainda está no início do projeto do chip. A aposta é que agentes de IA, que navegam e executam código, aumentem a demanda por processadores de uso geral num mercado hoje dominado por GPUs.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/30/next-gen-cpu-startup-nuvacore-hits-2-2b-valuation/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n7",
      "secao": "Inteligência artificial",
      "titulo": "IBM lança modelo aberto para buscar em PDFs sem OCR",
      "linhaFina": "Modelo aberto de 748 milhões de parâmetros indexa a imagem da página, sem extrair texto antes.",
      "texto": "A IBM publicou o Granite Embedding Vision R2, modelo de 748 milhões de parâmetros que indexa a imagem da página diretamente, sem extrair texto, tabelas ou gráficos antes. Ele gera ao mesmo tempo um vetor único para buscas rápidas e cerca de 600 vetores menores para comparações mais finas, e sai sob licença Apache 2.0. A IBM diz que o modelo processa 35,3 páginas por segundo numa H200, mais rápido que os outros 20 sistemas testados; os números de desempenho são da empresa.",
      "fonte": {
        "nome": "Hugging Face Blog",
        "url": "https://huggingface.co/blog/ibm-granite/granite-embedding-748m-vision-r2"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 2,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n8",
      "secao": "Inteligência artificial",
      "titulo": "Nvidia abre ferramenta que explica por que modelos de IA erram",
      "linhaFina": "AutoFA agrupa as falhas de um modelo por padrão de comportamento, em vez de olhar só a nota final.",
      "texto": "A Nvidia lançou como código aberto o AutoFA, kit que analisa as tentativas de um modelo em testes e agrupa as falhas por padrão de comportamento, em vez de olhar só para a nota final. Um dos exemplos mostra um modelo que leu um gráfico corretamente, mas respondeu o que o teste \"costuma esperar\" em vez de admitir que não havia resposta certa. A ideia é indicar o que corrigir: dados de treino, recompensa, o próprio teste ou gabaritos errados.",
      "fonte": {
        "nome": "Hugging Face Blog",
        "url": "https://huggingface.co/blog/nvidia/autofa"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n9",
      "secao": "Segurança e privacidade",
      "titulo": "Jagex, do RuneScape, confirma invasão e pede troca de senhas",
      "linhaFina": "Invasores podem ter levado e-mails, dados de autenticadores e hashes de senha; servidores de login saíram do ar.",
      "texto": "A desenvolvedora britânica Jagex informou que invasores acessaram seus sistemas e podem ter levado e-mails, dados dos autenticadores e hashes de senha de jogadores de RuneScape e Old School RuneScape. A empresa tirou os servidores de login do ar, zerou todos os tokens de autenticação e afirma não ter encontrado indícios de vazamento de dados de pagamento. Os jogadores devem trocar a senha, reconfigurar a autenticação em dois fatores e desconfiar de e-mails de phishing.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/runescape-devs-warn-players-to-change-their-passwords-after-breach/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 2
      }
    },
    {
      "id": "n10",
      "secao": "Segurança e privacidade",
      "titulo": "Ataque hacker tira do ar a Pacific Blue Cross, maior plano de saúde da Colúmbia Britânica",
      "linhaFina": "Seguradora que atende 1,7 milhão de pessoas teve sistemas afetados e site derrubado; cobertura não mudou.",
      "texto": "A seguradora canadense sem fins lucrativos, que atende cerca de 1,7 milhão de pessoas, confirmou um incidente cibernético que afetou parte dos sistemas e derrubou seu site. Os segurados devem guardar recibos e pedidos de reembolso até a normalização; a cobertura não mudou e os pagamentos por invalidez continuam. É mais um de uma série de ataques a organizações canadenses neste mês, depois de Bell e Staples Canada.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/insurance-provider-pacific-blue-cross-investigates-cyberattack/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 0,
        "risco": 2
      }
    },
    {
      "id": "n11",
      "secao": "Segurança e privacidade",
      "titulo": "New Balance Japão expõe 3,7 milhões de registros por falha em fornecedor",
      "linhaFina": "Ataque à plataforma KARTE, da PLAID, expôs dados de compras e 120 mil e-mails com hash.",
      "texto": "A filial japonesa da New Balance informou que dados de clientes da loja online vazaram depois que invasores acessaram o KARTE, plataforma de análise de marketing da japonesa PLAID. Foram expostos número de cliente, gênero, data de nascimento, produtos comprados e 120 mil e-mails com hash, mas não nomes, cartões ou senhas, segundo a empresa. O mesmo ataque ao KARTE já afetou dezenas de milhões de registros de empresas como ZOZO, DHC, Sumitomo Mitsui e Peach Aviation.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/new-balance-japan-suffers-breach-exposing-37-million-customer-records/"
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
      "id": "n12",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Linguagem Roc chega à versão 0.1.0 depois de oito anos",
      "linhaFina": "Linguagem funcional de Richard Feldman promete compilar mais rápido que Go, com desempenho próximo ao de Rust.",
      "texto": "O projeto Roc, linguagem funcional criada por Richard Feldman, lançou sua primeira versão numerada. A proposta é compilar mais rápido que Go, gerar programas com desempenho próximo ao de Rust e oferecer ferramentas e mensagens de erro amigáveis. Os planos para 2027 incluem primitivas de concorrência, depurador embutido e recursos inspirados em provadores de teoremas; o anúncio foi um dos mais votados do dia no Hacker News.",
      "fonte": {
        "nome": "Blog de Richard Feldman",
        "url": "https://rtfeldman.com/roc-0.1.0"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n13",
      "secao": "Mercado e empresas",
      "titulo": "Rocket, rival indiana de Lovable e Replit, vai fechar as portas",
      "linhaFina": "Plataforma de apps com IA encerra em 31 de dezembro; usuários devem baixar código e dados até lá.",
      "texto": "A plataforma de criação de apps com IA avisou aos usuários que encerra as atividades em 31 de dezembro e que eles devem baixar seu código e dados até lá. Segundo um porta-voz, investidores cancelaram uma rodada planejada depois que o CEO, Vishal Virani, teve um grave problema de saúde em setembro, e a empresa ficou com poucos meses de caixa. A Rocket havia captado US$ 15 milhões em 2025 com Salesforce Ventures e Accel; uma agência externa vai conduzir a liquidação.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n14",
      "secao": "Mercado e empresas",
      "titulo": "Astrobase capta US$ 75 milhões para foguetes reutilizáveis na Índia",
      "linhaFina": "Startup de Bengaluru prevê primeiro lançamento orbital em 2029; motor completo ainda não passou por teste integrado.",
      "texto": "A startup de Bengaluru levantou US$ 75 milhões numa série A liderada pela Peak XV para desenvolver foguetes de médio porte reutilizáveis, com um motor a metano e oxigênio líquido de arquitetura parecida com a do Raptor, da SpaceX. O primeiro lançamento orbital está previsto para o início de 2029, mas o motor completo ainda não passou por teste de queima integrado. A avaliação de quase meio bilhão de dólares vem de uma fonte anônima e não foi confirmada pela empresa.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/29/indias-astrobase-raises-75m-to-build-spacex-style-reusable-rockets/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 2,
        "relevancia": 0,
        "risco": 0
      }
    },
    {
      "id": "n15",
      "secao": "Mercado e empresas",
      "titulo": "Meta simplifica denúncias no Facebook e no Instagram na União Europeia",
      "linhaFina": "Acordo com a Comissão Europeia reduz de até 20 para dois os cliques para denunciar conteúdo ilegal.",
      "texto": "Para escapar de uma possível multa pela Lei de Serviços Digitais, a Meta se comprometeu com a Comissão Europeia a reduzir de até 20 para dois os cliques necessários para denunciar conteúdo ilegal, além de permitir recursos mais detalhados contra decisões de moderação. O acordo foi anunciado pela chefe de tecnologia do bloco, Henna Virkkunen. As infrações à lei podem render multas de até 6% do faturamento global.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/11/30/internet-e-redes-sociais/denunciar-conteudo-no-instagram-e-facebook-na-ue-exigira-dois-cliques-em-vez-de-20/"
      },
      "selo": "confirmado",
      "tom": "boa",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n16",
      "secao": "Mercado e empresas",
      "titulo": "SpaceX nega que o Irã tenha usado o Starlink contra os EUA",
      "linhaFina": "Empresa contesta reportagem do Washington Post e diz não ter evidência de uso por forças iranianas.",
      "texto": "A empresa contestou a reportagem do Washington Post segundo a qual um relatório confidencial apontava o uso do Starlink pelas forças iranianas para coordenar drones durante a guerra com os EUA. A SpaceX afirma não ter nenhuma evidência, interna ou do Pentágono, de que isso tenha acontecido. O caso segue em aberto: o relatório citado pelo jornal não foi divulgado e parlamentares cobram explicações da empresa.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/29/iran-reportedly-used-starlink-in-military-operations-against-u-s/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 1,
        "confirmacao": 2,
        "relevancia": 0,
        "risco": 1
      }
    },
    {
      "id": "n17",
      "secao": "Tendências",
      "titulo": "Viciados em chatbots procuram grupos de 12 passos",
      "linhaFina": "Grupo inspirado nos Alcoólicos Anônimos recebe nova onda de pessoas dependentes de ChatGPT e Claude.",
      "texto": "A Wired acompanhou reuniões do Internet and Technology Addicts Anonymous, grupo online inspirado nos Alcoólicos Anônimos, que vem recebendo uma \"nova onda\" de pessoas dependentes de ChatGPT e Claude. Os relatos descrevem horas diárias de conversa com IA sobre saúde, relacionamentos e dinheiro, e dificuldade de encontrar ajuda no sistema de saúde, que costuma reconhecer só vício em jogos e apostas. A reportagem se baseia em depoimentos e especialistas, sem dados sobre a dimensão do fenômeno.",
      "fonte": {
        "nome": "Wired",
        "url": "https://www.wired.com/story/like-being-friends-with-your-drug-dealer-inside-aa-for-ai/"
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
      "id": "n18",
      "secao": "Para ficar de olho",
      "titulo": "Jensen Huang presta depoimentos ao Congresso dos EUA nesta semana",
      "linhaFina": "Comitês da Câmara e do Senado querem respostas sobre contrabando de chips para a China e a Megaspeed.",
      "texto": "Depois de voltar ao comando da Nvidia 11 dias após renunciar, Huang será ouvido a portas fechadas por três comitês da Câmara na terça-feira, e o conselheiro jurídico da empresa, Tim Teter, na quarta. Na quinta, o executivo depõe em público ao Comitê Bancário do Senado. Os parlamentares querem respostas sobre o contrabando de chips para a China e a relação dele com a dona da Megaspeed, empresa incluída na lista de restrições comerciais do governo.",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/policy/1045815/jensen-huang-trump-capitol-hill"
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
      "id": "n19",
      "secao": "Para ficar de olho",
      "titulo": "Suposto avanço da Anthropic em criptoanálise",
      "linhaFina": "Publicação no X fala em avanço em criptoanálise teórica, sem comunicado da empresa nem confirmação.",
      "texto": "Uma publicação no X que circula no Hacker News afirma que a Anthropic teria feito um avanço importante em criptoanálise teórica. É um alerta ainda sem detalhes, sem comunicado da empresa nem reportagem que confirme o conteúdo.",
      "fonte": {
        "nome": "Hacker News",
        "url": "https://news.ycombinator.com/item?id=50691466"
      },
      "selo": "rumor",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 3,
        "confirmacao": 0,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n20",
      "secao": "Para ficar de olho",
      "titulo": "WhatsApp mostra como vai funcionar a compra de eSIM pelo aplicativo",
      "linhaFina": "Versões de teste mostram planos por país, região ou globais; preços são ilustrativos e não há data no Brasil.",
      "texto": "Capturas de tela divulgadas pelo WABetaInfo mostram planos de dados por país, região ou cobertura global, com opções ilimitadas ou por franquia e instalação em menos de um minuto. O recurso foi anunciado oficialmente na semana passada, mas os detalhes vêm de versões de teste, os preços exibidos são ilustrativos e não há data para o Brasil.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/apps/esim-do-whatsapp-tera-planos-por-pais-ou-regiao-e-instalacao-em-segundos/"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 1,
        "risco": 0
      }
    }
  ]
};

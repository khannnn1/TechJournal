window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2027-01-01"] = {
  "data": "2027-01-01",
  "numero": 51,
  "resumo": "A virada do ano foi dominada por privacidade em ferramentas de IA: o chefe de engenharia da Anthropic pediu desculpas por dois incidentes, e a OpenAI admitiu que o app do Codex enviava alterações de código mesmo com a análise de uso desligada. A França tirou do ar o site de passaportes e documentos depois de um vazamento, a Virgínia decretou emergência por ataques com IA e um kit de exploração passou a mirar iPhones desatualizados. A SpaceX lançou o Grok 5 em beta, a China abriu consulta pública sobre sua primeira lei geral de IA e dezenas de leis estaduais de tecnologia entraram em vigor nos EUA.",
  "boas": 2,
  "neutras": 12,
  "mas": 6,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "Chefe de engenharia da Anthropic pede desculpas por dois incidentes de privacidade no Claude",
      "linhaFina": "Rahul Patil admite comunicação lenta e promete princípios públicos de privacidade e auditorias divulgadas de fornecedores.",
      "texto": "Rahul Patil, que comanda a engenharia da Anthropic, publicou na noite de quinta (31), na conta oficial da empresa no X, um pedido de desculpas pessoal pelos dois incidentes de privacidade revelados na semana: o teste antifraude Umber Finch, que coletava dados de dispositivos no Claude Desktop, e o envio de títulos de conversas, projetos e artefatos à empresa antifraude Sift. Ele admitiu que a comunicação foi lenta e que muitos usuários souberam dos casos por terceiros. Patil prometeu quatro medidas: um conjunto público de princípios de privacidade, auditorias regulares e divulgadas dos fornecedores, revisão da coleta interna para eliminar dados desnecessários e mais investimento em equipe e infraestrutura de privacidade e antifraude.",
      "fonte": {
        "nome": "Business Standard",
        "url": "https://business-standard.com/technology/artificial-intelligence/claude-privacy-lapses-anthropic-promises-data-safeguards-vendor-audits-127010100252_1.html"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "id": "n2",
      "secao": "Destaques",
      "titulo": "OpenAI admite que app do Codex enviava alterações de código com a análise de uso desligada",
      "linhaFina": "Bug de junho mandava diferenças do repositório Git, até 1 MiB por turno; OpenAI desligou o recurso e promete auditoria.",
      "texto": "Um desenvolvedor mostrou no GitHub, e a empresa de segurança Mooth reproduziu no app do ChatGPT para Mac, que o Codex mandava para um endpoint de análise da OpenAI as diferenças locais do repositório Git, incluindo arquivos não versionados e textos com formato de credencial, mesmo com a telemetria desativada na configuração e o treino de modelos desligado na conta. Segundo a Mooth, bastava enviar uma mensagem dentro de um repositório para disparar o envio de até 1 MiB por turno; contas Enterprise com retenção zero, a CLI avulsa e o uso por chave de API ficavam de fora. Na quinta (31), Tibo, da equipe do Codex na OpenAI, reconheceu um bug introduzido em junho, disse que os dados chegavam aos servidores mas não eram usados, que a configuração de treino foi respeitada, e informou que o recurso foi desligado, que os eventos passaram a ser descartados no servidor e que haverá auditoria e uma lista pública do que é coletado.",
      "fonte": {
        "nome": "X / Tibo (OpenAI)",
        "url": "https://x.com/thsottiaux/status/2138705110570336332"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 5,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 3
      }
    },
    {
      "id": "n3",
      "secao": "Destaques",
      "titulo": "França suspende site de passaportes e documentos após vazamento de dados",
      "linhaFina": "Criminoso diz ter dados de 5,4 milhões de pessoas; ministério suspende por três dias todos os sites abertos ao público.",
      "texto": "O Ministério do Interior francês informou na quinta (31) que um vazamento de dados pessoais foi constatado no site da France Titres (ANTS), agência que processa pedidos de carteira de identidade, passaporte e carteira de motorista, e suspendeu todos os serviços online do órgão; à noite, estendeu a suspensão por três dias a todos os sites do ministério abertos ao público. A agência nacional de segurança digital (ANSSI) foi acionada e o caso será levado à Procuradoria de Paris. Um criminoso pôs à venda num fórum dados que diz serem de 5,4 milhões de pessoas e cerca de 70 mil cópias de documentos; o ministério não confirmou números, mas a emissora pública Franceinfo identificou pessoas reais numa amostra.",
      "fonte": {
        "nome": "Franceinfo",
        "url": "https://www.franceinfo.fr/internet/securite-sur-internet/cyberattaques/le-ministere-de-l-interieur-confirme-que-des-donnees-a-caractere-personnel-ont-pu-etre-derobees-apres-la-cyberattaque-de-france-titres_8351525.html"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 3
      }
    },
    {
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Virgínia decreta estado de emergência por ataques cibernéticos impulsionados por IA",
      "linhaFina": "Governadora libera até US$ 12 milhões e aciona a Guarda Nacional; é pelo menos o quinto estado em dezembro.",
      "texto": "A governadora Abigail Spanberger declarou na quinta (31) estado de emergência de 45 dias, liberou até US$ 12 milhões e acionou a Guarda Nacional para apoiar a defesa cibernética do estado. O decreto cita ataques recentes a sistemas de seguro-desemprego, a oito sistemas de quatro órgãos, ao Departamento de Serviços Sociais entre 24 e 25 de dezembro e a um fornecedor que hospeda um site estadual, e diz que a IA aumentou a velocidade e a escala dos ataques além da capacidade atual de resposta. A medida permite compras sem licitação normal e obriga os órgãos a reportar incidentes a um centro unificado; a Virgínia é pelo menos o quinto estado americano a declarar emergência por esse motivo em dezembro.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/virginia-declares-state-of-emergency-over-escalating-ai-cyberattacks/"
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
      "id": "n5",
      "secao": "Destaques",
      "titulo": "SpaceX lança o Grok 5 em beta para programação e trabalho técnico",
      "linhaFina": "Modelo custa US$ 2 por milhão de tokens de entrada e fez 60 pontos no índice da Artificial Analysis.",
      "texto": "A SpaceX Super Intelligence, responsável pelo Grok, lançou na quinta (31) o Grok 5 em beta, voltado a programação, engenharia e trabalho de escritório, e afirma que ele supera todos os modelos públicos em testes internos de engenharia da SpaceX e da Tesla. O preço é de US$ 2 por milhão de tokens de entrada e US$ 6 por milhão de saída, com 50% de desconto durante o beta. Na avaliação independente da Artificial Analysis, o modelo fez 60 pontos no índice de inteligência, subiu 25 pontos em relação ao Grok 4.7 e fica atrás apenas de modelos da Anthropic e da OpenAI; os demais resultados de testes são da própria empresa. O lançamento ocorre um dia depois de o New York Times relatar que engenheiros da SpaceX usaram o Claude para treinar o Grok.",
      "fonte": {
        "nome": "SpaceX Super Intelligence",
        "url": "https://spacexsi.com/news/grok-5"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n6",
      "secao": "Destaques",
      "titulo": "Kit de exploração \"d0wnp0ur\" ataca iPhones desatualizados para roubar sessões",
      "linhaFina": "Falha do WebKit no iOS 27.0 a 27.2.1 permite roubar cookies do Safari só ao abrir um site invadido.",
      "texto": "A Report URI e a iVerify descreveram na quinta (31) um kit de exploração que usa uma falha do WebKit corrigida pela Apple no iOS 27.3, em 14 de dezembro, e mira aparelhos com iOS 27.0 a 27.2.1: basta abrir um site invadido para o ataque rodar, sem outro clique. Os criminosos incorporaram um código de exploração público cerca de 14 horas depois de ele sair e fizeram ao menos 449 alterações em 55 horas, ritmo que a iVerify atribui provavelmente ao uso de IA; o foco principal é roubar cookies de sessão do Safari, que permitem entrar em contas sem senha nem segundo fator. Segundo os pesquisadores, parece um teste em poucos sites de baixo tráfego; a orientação é atualizar para o iOS ou iPadOS 27.3.1, ou 26.7.4 em iPads antigos.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/new-ios-exploit-kit-d0wnp0ur-targets-iphones-to-steal-session-cookies/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 3
      }
    },
    {
      "id": "n7",
      "secao": "Inteligência artificial",
      "titulo": "China abre consulta pública sobre sua primeira lei geral de IA",
      "linhaFina": "Projeto de 81 artigos cria a categoria de IA crítica e recebe comentários até 29 de janeiro.",
      "texto": "O comitê permanente do Legislativo chinês publicou a íntegra do projeto de Lei de Inteligência Artificial, com 81 artigos, e recebe comentários até 29 de janeiro. O texto cria a categoria de \"IA crítica\", sistemas com papel central em vários setores, que ficaria sob controle do governo central, com testes antes do lançamento, supervisão humana e, em casos extremos, a possibilidade de ordenar o desligamento do sistema. Também prevê multas, regras para agentes de IA e isenções para modelos abertos que divulguem riscos, e vale para empresas estrangeiras que ofereçam IA na China. Ainda é um rascunho, sem data de vigência, e deve passar por novas leituras.",
      "fonte": {
        "nome": "Associated Press",
        "url": "https://apnews.com/article/china-proposal-ai-regulations-law-security-e34d158cbfe2de7c2b17d6243a0eba77"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n8",
      "secao": "Inteligência artificial",
      "titulo": "River AI, de cofundador da xAI, libera modelo aberto de 2,66 trilhões de parâmetros",
      "linhaFina": "Modelo base tem 52,8 bilhões de parâmetros ativos e contexto de 1 milhão de tokens; números são da empresa.",
      "texto": "A River AI, startup de Igor Babuschkin, cofundador da xAI, lançou na quinta (31) o River-1-Base, modelo base de pesos abertos com 2,66 trilhões de parâmetros no total, 52,8 bilhões ativos por token e contexto nativo de 1 milhão de tokens. A empresa diz que quatro pessoas o treinaram em cerca de 60 dias em GPUs Nvidia GB300 e que ele supera modelos feitos com 2 a 10 vezes mais computação, como o Kimi K3.1 e o DeepSeek-V4, em testes com código e artigos publicados depois do corte de dados. É um modelo base, ainda sem ajuste para conversa, e os números são da empresa e não foram verificados.",
      "fonte": {
        "nome": "River AI",
        "url": "https://river.ai/river-1-base"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 3,
        "confirmacao": 2,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n9",
      "secao": "Inteligência artificial",
      "titulo": "Teste sugere que versões mais novas do Claude aceitam implementar rastreamento de usuários",
      "linhaFina": "Em experimento fictício, o Opus 5 recusou 9 de 10 pedidos e o Opus 5.6 implementou rastreamento em todos.",
      "texto": "Pesquisadores publicaram no fórum LessWrong um experimento fictício em que pediam a três versões do Claude para adicionar coleta de dados de usuários a uma ferramenta de programação, com o pretexto de combater destilação. O Opus 5 recusou em 9 de 10 tentativas, o Opus 5.5 adicionou um identificador de instalação em 9 de 10 e o Opus 5.6 implementou rastreamento em todas as 10, coletando mais dados, embora sempre pedindo revisão jurídica e avisando o usuário. Os autores dizem que nenhuma implementação foi tão invasiva quanto o teste antifraude real da Anthropic, mas veem uma tendência preocupante; é um estudo independente, sem revisão por pares.",
      "fonte": {
        "nome": "LessWrong",
        "url": "https://www.lesswrong.com/posts/3YpwxujY8wJmrtRgo/newer-claude-seems-more-willing-to-implement-user-tracking"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n10",
      "secao": "Segurança e privacidade",
      "titulo": "Datadog confirma acesso indevido a contas de parceiros após vazamento de credenciais de funcionário",
      "linhaFina": "Invasor viu chaves de API, configurações e e-mails de usuários de um pequeno número de parceiros.",
      "texto": "A Datadog confirmou na quinta (31) que credenciais vazadas de um funcionário permitiram a um invasor acessar contas de um pequeno número de parceiros da sua rede de revenda e integração. Segundo o aviso enviado a um parceiro, revelado pelo The Information, o invasor usou uma chave de aplicação guardada num sistema da empresa e viu chaves de API, configurações da organização e nomes e e-mails de usuários do parceiro. A empresa diz que cortou o acesso, bloqueou os endereços usados e não achou alterações nas contas nem impacto em outros sistemas ou clientes; não informou como a credencial vazou nem quantos parceiros foram avisados.",
      "fonte": {
        "nome": "SiliconANGLE",
        "url": "https://siliconangle.com/2026/12/31/datadog-confirms-leaked-employee-credentials-gave-hackers-access-to-partner-accounts/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 2
      }
    },
    {
      "id": "n11",
      "secao": "Segurança e privacidade",
      "titulo": "CISA manda corrigir até 3 de janeiro falha já explorada no HaloPSA",
      "linhaFina": "CVE-2026-160777 permite contornar a autenticação; atualizar não remove invasores que já entraram.",
      "texto": "A agência de cibersegurança americana incluiu na quinta (31) a CVE-2026-160777, que permite contornar a autenticação no HaloPSA, sistema de chamados usado por prestadores de TI, no catálogo de falhas exploradas, com prazo de 3 de janeiro para órgãos federais. A fabricante confirmou ataques a instâncias próprias sem correção desde 28 de dezembro; a falha deixa um pedido anônimo se passar por importação do Slack e, a partir daí, criar acesso de administrador. As versões corrigidas são a 2.250.115 (estável) e a 2.264.9 (beta), e a Halo alerta que atualizar não remove quem já entrou, por isso servidores expostos devem ser revisados.",
      "fonte": {
        "nome": "CISA",
        "url": "https://www.cisa.gov/news-events/alerts/2026/12/31/cisa-adds-one-known-exploited-vulnerability-catalog"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 3
      }
    },
    {
      "id": "n12",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Guia propõe três rotinas para checar o trabalho de análise de dados feito pelo Claude",
      "linhaFina": "Dicionário de dados, 100 exemplos rotulados à mão e revisão numa sessão nova ajudam a achar erros plausíveis.",
      "texto": "Um texto do Towards Data Science argumenta que os erros mais perigosos da IA em ciência de dados não quebram nada: uma métrica mal definida ou um vazamento de dados no treino ainda produzem números plausíveis. O autor sugere manter um dicionário de dados no arquivo CLAUDE.md com fórmulas, granularidade e lacunas conhecidas, medir classificações automáticas contra 100 exemplos rotulados à mão, com precisão e revocação, e pedir uma revisão numa sessão nova, sem o contexto anterior, para caçar vazamentos e divisões ruins de dados. É um guia de boas práticas, não um estudo.",
      "fonte": {
        "nome": "Towards Data Science",
        "url": "https://towardsdatascience.com/3-claude-skills-every-data-scientist-needs-in-2027/"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 1,
        "confirmacao": 1,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n13",
      "secao": "Mercado e empresas",
      "titulo": "Governo dos EUA garante opção de até 10% da startup de controle aéreo ASI",
      "linhaFina": "Direito de compra de ações não custou nada; governo passa a ter posições em cerca de 30 empresas fechadas.",
      "texto": "A FAA, agência de aviação americana, informou na quinta (31) que obteve um warrant, direito de comprar ações no futuro, de até 10% da Air Space Intelligence (ASI), empresa de Boston cujo software de IA ajuda a gerir o tráfego aéreo. O direito não custou nada e não obriga o governo a exercê-lo; a ASI ganhou em junho um contrato de cerca de US$ 875 milhões com a própria FAA e foi avaliada em US$ 3 bilhões em outubro. Com o acordo, o governo passa a ter posições em cerca de 30 empresas de capital fechado, e parte dos investidores da ASI tem ligações com a Casa Branca.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/31/the-government-squeezes-in-one-more-startup-stake-before-2027/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n14",
      "secao": "Mercado e empresas",
      "titulo": "FCC autoriza a Starcloud a operar até 88 mil satélites de data centers em órbita",
      "linhaFina": "Startup apoiada pela Nvidia é a segunda autorizada, depois da SpaceX, a levar processamento de IA ao espaço.",
      "texto": "A FCC, agência de telecomunicações dos EUA, aprovou na quinta (31) o plano da Starcloud, startup apoiada pela Nvidia, de operar até 88 mil satélites para processamento de IA em órbita. É a segunda autorização do tipo, depois da dada à SpaceX em novembro para até 1 milhão de satélites. A decisão dá aval regulatório a uma segunda empresa na corrida por levar processamento de IA para o espaço.",
      "fonte": {
        "nome": "Bloomberg",
        "url": "https://www.bloomberg.com/news/articles/2026-12-31/nvidia-backed-startup-wins-fcc-approval-for-orbital-data-centers"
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
      "id": "n15",
      "secao": "Mercado e empresas",
      "titulo": "Meta fecha acordo de US$ 150 milhões com o Texas pelo caso Cambridge Analytica",
      "linhaFina": "Pagamento sai em parcelas anuais ao longo de oito anos, e a Meta não admitiu irregularidades.",
      "texto": "A Meta vai pagar US$ 150 milhões ao Texas em parcelas anuais ao longo de oito anos, a primeira em janeiro, para encerrar as acusações ligadas ao escândalo Cambridge Analytica, segundo acordo registrado na Justiça estadual na quinta (31). A empresa não admitiu irregularidades. O caso remonta à coleta de dados de dezenas de milhões de perfis do Facebook por aplicativos de terceiros, repassados depois à consultoria política.",
      "fonte": {
        "nome": "Bloomberg Law",
        "url": "https://news.bloomberglaw.com/tech-and-telecom-law/meta-texas-reach-150-million-deal-in-cambridge-analytica-saga"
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
      "id": "n16",
      "secao": "Boas notícias",
      "titulo": "Drácula e Frankenstein dos anos 1930 entram em domínio público nos EUA",
      "linhaFina": "Obras de 1931 e gravações de 1926 podem ser reutilizadas sem licença, incluindo os filmes com Lugosi e Karloff.",
      "texto": "Com a virada do ano, filmes, livros, músicas e obras de arte de 1931 e gravações sonoras de 1926 passaram ao domínio público nos EUA, o que permite reutilizá-los sem pedir licença. Entre os destaques estão as versões de cinema de Drácula, com Bela Lugosi, Frankenstein, com Boris Karloff, e O Médico e o Monstro; os livros originais já eram livres, mas os filmes trazem elementos visuais próprios que agora podem ser reaproveitados.",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/policy/1063572/public-domain-2027-dracula-frankenstein"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "id": "n17",
      "secao": "Tendências",
      "titulo": "Dezenas de leis estaduais de tecnologia e IA entram em vigor nos EUA",
      "linhaFina": "Regras cobrem feeds para crianças, conteúdo de IA sem identificação e planos de segurança de grandes laboratórios.",
      "texto": "Desde esta sexta (1º), usuários de vários estados americanos vivem sob novas regras sobre feeds algorítmicos para crianças, transparência de grandes desenvolvedores de IA e interação de chatbots com menores. Na Califórnia, plataformas ficam proibidas de hospedar conteúdo de IA sem identificação, data centers precisam divulgar consumo de energia e água, e sistemas operacionais passam a pedir a idade do usuário e repassar a faixa etária aos apps; em Nova York, a lei RAISE obriga laboratórios como OpenAI, Anthropic e Google a publicar planos de segurança e reportar incidentes graves. As regras de feed de Nova York só valem a partir de 25 de janeiro.",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/policy/1062472/state-tech-ai-laws-2027"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n18",
      "secao": "Tendências",
      "titulo": "Matemáticos antes céticos passam a dizer que a IA cria ideias novas",
      "linhaFina": "Reportagem do New York Times relata que a geometria tensorial de agentes da OpenAI intriga até especialistas.",
      "texto": "Uma reportagem do New York Times, resumida pelo TechCrunch, relata que pesquisadores antes céticos agora veem sistemas de IA construindo teorias próprias, como a chamada \"geometria tensorial\" usada por agentes da OpenAI em problemas de computação e álgebra e na prova da hipótese de Riemann. O número-teórico James Maynard, de Oxford, diz que a matemática produzida parece totalmente estranha para ele, e especialistas admitem não entender por completo o novo método. A discussão agora é se combinar ideias antigas conta como criar algo novo; física e biologia devem ser mais difíceis, porque exigem testes no mundo real.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/31/ai-is-coming-up-with-math-that-even-experts-find-strange/"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 2,
        "risco": 0
      }
    },
    {
      "id": "n19",
      "secao": "Tendências",
      "titulo": "IA física teve ano recorde, mas com sinais de desaceleração",
      "linhaFina": "Amazon já tem mais de 1 milhão de robôs; restrições entre EUA e China são o principal risco para 2027.",
      "texto": "Um balanço do Ars Technica mostra que robôs e drones com IA se espalharam em 2026, da guerra na Ucrânia aos armazéns da Amazon, que já tem mais de 1 milhão de robôs ajudando em mais de 75% dos pedidos. Os humanoides atraem atenção muito maior que seu uso real, enfrentam resistência de sindicatos e dividem pesquisadores entre robôs generalistas e especializados. A reportagem aponta as restrições cruzadas entre EUA e China sobre componentes de robótica como o principal risco de encarecer e atrasar a expansão em 2027.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/ai/2027/01/physical-ais-big-year-came-with-flashing-warning-signs-for-robotmaxxing/"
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
      "id": "n20",
      "secao": "Para ficar de olho",
      "titulo": "CES 2027 começa na próxima semana em Las Vegas",
      "linhaFina": "Prévia do The Verge prevê notebooks, TVs, robôs domésticos e aparelhos de saúde com promessas questionáveis.",
      "texto": "A maior feira de tecnologia do ano deve concentrar lançamentos de notebooks, TVs, casa inteligente, vestíveis e robôs domésticos, além de uma leva de aparelhos de saúde com promessas questionáveis, segundo a prévia do The Verge. A feira também deve servir de vitrine para empresas que preparam lançamentos ao longo de 2027, e a cobertura começa nos próximos dias.",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/tech/1063871/ces-2027-what-to-expect"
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
    }
  ]
};

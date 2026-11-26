window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-11-26"] = {
  "data": "2026-11-26",
  "numero": 22,
  "resumo": "A 1Password confirmou que um invasor usou a conta GitHub de um funcionário para copiar dados de clientes, sem acesso aos cofres de senhas. A FCC autorizou a SpaceX a lançar até 1 milhão de satélites-data center, um júri dos EUA condenou a Huawei por roubo de segredos comerciais e 42 procuradores-gerais tentam barrar o leilão das conversas de usuários da Character.AI. Na segurança, Itália e Suíça alertaram para ataques autônomos conduzidos por agentes de IA, e uma falha de 12 anos no servidor NFS do Linux permite obter root remotamente sem login.",
  "boas": 3,
  "neutras": 17,
  "mas": 11,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "1Password confirma invasão e roubo de dados de clientes, mas diz que cofres estão seguros",
      "linhaFina": "Conta GitHub de funcionário abriu caminho a código, CI/CD e dados de clientes; cofres e chaves não foram atingidos.",
      "texto": "O invasor obteve acesso à conta corporativa de um funcionário no GitHub, entrou em repositórios privados e inseriu código malicioso em serviços internos, que baixaram registros de parte dos clientes: nomes, e-mails, identificadores de conta, datas de criação e último acesso e tokens de links de convite e recuperação de conta. Segundo a empresa, que começou a investigar em 19 de novembro, cofres, itens guardados e as chaves que os protegem não foram atingidos. O atacante também copiou código-fonte e acessou o ambiente de CI/CD, e a 1Password diz ter trocado todas as credenciais possivelmente expostas e ampliado o código de verificação de seis dígitos para dez caracteres alfanuméricos. A lista de usuários conhecidos é valiosa para campanhas de phishing, e a recomendação é desconfiar de e-mails inesperados de convite ou recuperação de conta.",
      "fonte": {
        "nome": "1Password",
        "url": "https://1password.com/blog/update-on-nov-2026-security-incident"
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
      "id": "n2",
      "secao": "Destaques",
      "titulo": "FCC autoriza a SpaceX a lançar até 1 milhão de satélites que funcionariam como data centers",
      "linhaFina": "Autorização condicional da constelação Starmind dá prazo até 2040; objeções da astronomia ficaram fora da análise.",
      "texto": "A agência reguladora dos EUA concedeu autorização condicional para a constelação Starmind, que, se completa, multiplicaria por cerca de 50 o número de satélites em órbita. A SpaceX tem sete anos para colocar o primeiro satélite em operação, até novembro de 2035 para chegar a 100 mil e até 2040 para a constelação inteira, em órbitas entre cerca de 550 e 1.000 km. A FCC deixou de lado objeções como o impacto sobre a pesquisa astronômica, por considerar que estavam fora de sua alçada. A aprovação não resolve as dúvidas sobre a viabilidade técnica e econômica de data centers em órbita.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/space/2026/11/the-fcc-has-authorized-spacex-to-deploy-1-million-satellites/"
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
      "id": "n3",
      "secao": "Destaques",
      "titulo": "Júri dos EUA condena a Huawei por roubo de segredos comerciais e violação de sanções ao Irã",
      "linhaFina": "Processo iniciado em 2018 envolve negócios no Irã pela Skycom e tecnologia de T-Mobile, Cisco, CNEX e Quintel.",
      "texto": "Num processo iniciado em 2018, a Huawei foi considerada culpada de fraude bancária, conspiração para lavagem de dinheiro e violações da lei de sanções, por ter mentido a bancos e ao governo americano sobre negócios no Irã feitos por meio da Skycom. Segundo o Departamento de Justiça, a empresa também se apropriou de tecnologia de T-Mobile, Cisco, CNEX e Quintel, incluindo código de roteadores e o projeto de um robô de testes de tela. O veredito chega num momento sensível, em que o governo Trump prepara novas tarifas contra a China, e expõe a empresa a penalidades pesadas.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/tech-policy/2026/11/jury-convicts-huawei-of-stealing-us-trade-secrets-evading-iran-sanctions/"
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
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Itália e Suíça alertam para ciberataques conduzidos por agentes de IA autônomos",
      "linhaFina": "Agentes coordenados atacaram infraestrutura crítica em paralelo; a orientação é reduzir sistemas expostos e priorizar correções.",
      "texto": "As agências de segurança dos dois países relatam campanhas contra infraestrutura crítica em que agentes de IA encontraram e exploraram falhas e configurações erradas em sistemas expostos, às vezes com vários agentes trabalhando em paralelo para comprometer muitos alvos em poucas horas. A CSIRT Italia descreve um caso em que um coordenador distribuiu tarefas a cinco agentes, do reconhecimento à persistência, que chegaram a escrever código malicioso em tempo real para driblar defesas. Foram citados quatro frameworks de testes de invasão usados nos ataques: ARTEX AI, CyberStrikeAI, DeepSeek Harness - Red Team e PentAGI. A orientação é reduzir sistemas expostos, priorizar correções de falhas já exploradas e desligar interfaces de gerenciamento remoto desnecessárias.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/italy-and-switzerland-warn-of-autonomous-ai-driven-cyberattacks/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 3
      }
    },
    {
      "id": "n5",
      "secao": "Destaques",
      "titulo": "42 procuradores-gerais tentam barrar o leilão das conversas de usuários da Character.AI",
      "linhaFina": "Leilão de 1º de dezembro inclui conversas de mais de 21 milhões de contas, 2,1 milhões de menores.",
      "texto": "Em recuperação judicial desde outubro, a Character.AI planeja vender em leilão marcado para 1º de dezembro um conjunto de dados que, segundo os procuradores, inclui históricos de conversa de mais de 21 milhões de contas nos EUA, mais de 2,1 milhões delas de menores, além de dados como endereços IP. O único licitante conhecido é uma empresa anônima criada em Delaware em 13 de novembro. Os estados argumentam que o comprador não seria obrigado a seguir a política de privacidade da empresa, que prometia não vender dados pessoais. O caso pode definir o que acontece com conversas privadas quando uma empresa de IA quebra.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/25/state-ags-fight-character-ais-plan-to-auction-off-users-private-chats/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 2
      }
    },
    {
      "id": "n6",
      "secao": "Destaques",
      "titulo": "Falha de 12 anos no servidor NFS do Linux dá root remoto sem autenticação",
      "linhaFina": "A CVE-2026-99362, nota 9.8, afeta o nfsd desde 2014; até atualizar, bloqueie a porta 2049.",
      "texto": "Batizada de NFS2ROOT (CVE-2026-99362, nota 9.8), a falha está no nfsd, o servidor NFS do kernel, desde o Linux 3.16, de 2014: com uma única conexão TCP na porta 2049, um cliente pode fazer o servidor escrever além do limite de um buffer na memória do kernel, o que, encadeado, leva a um shell de root. Afeta máquinas que servem NFSv4.1 ou 4.2, o padrão, como servidores de arquivos, NAS e nós de armazenamento. A OpenSec diz que seu agente de IA Antara encontrou o bug e montou o exploit sozinho, e um pesquisador da ANSSI, agência francesa, o achou de forma independente e escreveu a correção. A correção está nos kernels 6.12.117, 6.18.61, 7.3.2 e 7.4-rc1, e até a atualização a recomendação é bloquear a porta 2049 no firewall.",
      "fonte": {
        "nome": "OpenSec",
        "url": "https://opensec.in/blog/nfs2root-cve-2026-99362"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 3
      }
    },
    {
      "id": "n7",
      "secao": "Inteligência artificial",
      "titulo": "OpenAI unifica Chat e Work no ChatGPT, e usuários intensivos podem bater no limite mais cedo",
      "linhaFina": "As duas experiências passam a dividir um só medidor de uso; conversas com o modelo Instant seguem ilimitadas.",
      "texto": "A mudança começou a chegar a um pequeno grupo de assinantes Pro e deve se estender em dezembro: as duas experiências passam a compartilhar um único medidor de uso. Segundo a OpenAI, a maioria não deve sentir diferença, mas uma pequena parcela dos usuários mais pesados pode esgotar a cota antes, e conversas com o modelo Instant seguem ilimitadas. Assinantes reclamaram em redes sociais e no fórum da empresa de que vão ter menos acesso a modelos de raciocínio pelo mesmo preço. A Anthropic fez fusão parecida entre Claude e Cowork em setembro.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/25/openai-says-heavy-chatgpt-users-may-hit-limits-sooner-as-it-merges-chat-and-work/"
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
      "titulo": "Dario Amodei chama de \"absurda\" a acusação de que a Anthropic quer entregar o controle humano à IA",
      "linhaFina": "O CEO diferencia automação de tarefas de entregar a governança à IA e sugere limite no autoaperfeiçoamento recursivo.",
      "texto": "Em post longo no X, o CEO da Anthropic disse que entregar a governança à IA seria uma má ideia e diferenciou isso da automação de tarefas específicas, como dirigir, desenhar remédios ou escrever software. Ele sugeriu traçar um limite no autoaperfeiçoamento recursivo, em que a IA melhora a si mesma sem ajuda humana. A resposta vem depois de falas de Sam Altman, da OpenAI, e Alexandr Wang, da Meta, sobre preservar a agência humana. O TechCrunch lembra que a própria Anthropic usa IA em parte crescente da sua pesquisa, e que uma avaliação da METR aponta que seus modelos melhoram a cerca do dobro do ritmo histórico.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/25/anthropics-dario-amodei-calls-accusations-of-surrendering-human-control-to-ai-absurd/"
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
      "id": "n9",
      "secao": "Inteligência artificial",
      "titulo": "Regulador financeiro britânico diz que a Meta recusou testes conjuntos do agente Muse",
      "linhaFina": "A FCA quer entender como agentes autônomos farão pagamentos; a Meta diz ter colaborado com as autoridades.",
      "texto": "Segundo Colin Payne, chefe de inovação da FCA, a Meta rejeitou a proposta de testar o Muse no ambiente de testes do regulador antes do lançamento do agente no Reino Unido, nesta terça (24). A FCA quer entender sobretudo como agentes autônomos vão fazer pagamentos, já que varejistas como Sainsbury's, Marks & Spencer, Ocado e Currys trabalharam com a Meta para facilitar o acesso do Muse a seus sites. Os órgãos de proteção de dados e de concorrência também cobraram cumprimento das leis de consumo, e a CMA já obrigou a Meta a ajustar seus termos. A Meta diz ter colaborado com as autoridades.",
      "fonte": {
        "nome": "Wired",
        "url": "https://www.wired.com/story/meta-refused-to-share-muse-for-testing-uk-financial-watchdog-complains/"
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
      "id": "n10",
      "secao": "Inteligência artificial",
      "titulo": "Ai2 ouve cientistas sobre onde traçar limites para agentes de IA na pesquisa",
      "linhaFina": "Entrevistas com 17 cientistas concluem que delegar tarefas não tira do pesquisador a responsabilidade de checar evidências.",
      "texto": "O instituto entrevistou 17 cientistas de ciências naturais, aplicadas e sociais sobre o uso de agentes em revisão de literatura, análise de dados e protocolos de laboratório. O texto conclui que delegar tarefas não tira do pesquisador a responsabilidade de checar evidências, saber quais métodos e arquivos foram usados, garantir a reprodutibilidade e respeitar limites de segurança e privacidade. A Ai2 diz que vai transformar essas preocupações em avaliações concretas para seus agentes científicos.",
      "fonte": {
        "nome": "Hugging Face",
        "url": "https://huggingface.co/blog/allenai/where-scientists-draw-the-line-on-ai-agents"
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
      "id": "n11",
      "secao": "Segurança e privacidade",
      "titulo": "Palo Alto confirma exploração da falha Fragnesia em firewalls PAN-OS",
      "linhaFina": "Ataques encadeiam PHP2Shell e Fragnesia contra interfaces de gerenciamento expostas; há correções para cinco versões do PAN-OS.",
      "texto": "Atacantes encadeiam as falhas PHP2Shell, que permitem executar código sem autenticação, com a Fragnesia (CVE-2026-46300), uma falha do kernel Linux que eleva privilégios até root. Segundo o aviso da Palo Alto, todos os ataques vistos miravam aparelhos com a interface de gerenciamento exposta à internet, contrariando as recomendações da empresa. Há correções para PAN-OS 10.2, 11.1, 11.2, 12.1 e 12.2, e quem já aplicou o patch das falhas PHP2Shell estaria protegido dessa cadeia. A CISA já tinha alertado para o encadeamento em 28 de outubro.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/palo-alto-networks-warns-of-fragnesia-flaw-exploited-in-pan-os-attacks/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 3,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 3
      }
    },
    {
      "id": "n12",
      "secao": "Segurança e privacidade",
      "titulo": "Malware espalhado por anúncios da Meta usa gerenciamento corporativo do navegador para ler e-mails",
      "linhaFina": "Anúncios de papéis de parede instalam extensão que lê Gmail e Outlook; a campanha mira contas comerciais.",
      "texto": "A Bitdefender identificou o SYS010, nova versão do ladrão de dados SYS01, que chega por anúncios de papéis de parede animados gratuitos. Enquanto o programa funciona normalmente, o malware inscreve o navegador numa espécie de gerenciamento corporativo para forçar a instalação de uma extensão que lê mensagens recentes do Gmail e do Outlook no Chrome e pode apagá-las. O alvo principal são contas comerciais do Facebook e da Meta, e a campanha, com centenas de anúncios, seguia ativa.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/sys010-malware-abuses-browser-management-to-spy-on-gmail-outlook/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 2
      }
    },
    {
      "id": "n13",
      "secao": "Segurança e privacidade",
      "titulo": "Fifa confirma ataque com acesso a dados pessoais e comerciais",
      "linhaFina": "A entidade não disse quantos foram afetados nem quando houve a invasão; fonte fala em menos de 0,1% dos dados.",
      "texto": "A entidade informou ter sofrido um ataque criminoso que expôs um conjunto limitado de dados e condenou a obtenção e publicação ilegal das informações. Uma fonte ouvida pela Reuters afirma que menos de 0,1% dos dados foi atingido. A Fifa não disse quantas pessoas ou empresas foram afetadas, quando a invasão ocorreu nem se algo foi publicado na internet.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/11/26/seguranca/fifa-confirma-ataque-cibernetico-com-acesso-a-dados-pessoais/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 0,
        "risco": 1
      }
    },
    {
      "id": "n14",
      "secao": "Segurança e privacidade",
      "titulo": "Maioria das falhas exploradas em equipamentos de rede está em componentes de terceiros",
      "linhaFina": "Em 33 de 38 casos, a falha explorada estava em PHP, Node.js ou OpenSSH embutidos nos produtos.",
      "texto": "O relatório InfraTrust de novembro, da Eclypsium, contou 373 avisos de 23 fabricantes de infraestrutura entre 15 de outubro e 19 de novembro, com 38 envolvendo falhas do catálogo de vulnerabilidades exploradas da CISA. Em 33 desses casos, o problema estava em software embutido nos produtos, principalmente PHP, Node.js e OpenSSH. Na prática, mesmo depois que o projeto original corrige a falha, o cliente depende de o fabricante reempacotar o produto, como mostra o caso PHP2Shell nos firewalls.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/infratrust-warns-of-exploited-supply-chain-flaws-in-network-appliances/"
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
      "id": "n15",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Pesquisador critica a demora do Ubuntu em corrigir falhas graves no kernel",
      "linhaFina": "Hanno Böck diz que o Ubuntu seguia sem corrigir a NoisyTCP nove dias após a divulgação.",
      "texto": "Na lista oss-security, o pesquisador Hanno Böck aponta que, nove dias depois da divulgação da NoisyTCP (CVE-2026-99288), uma corrupção de memória remota na pilha TCP do Linux, o Ubuntu ainda não tinha correção, enquanto outras distribuições já tinham. Ele cita também uma fuga de máquina virtual no KVM em processadores AMD sem patch e outra falha de TCP que levou semanas para ser corrigida. Böck atribui o atraso à prática de aplicar correções num kernel antigo, em vez de seguir as versões de longo prazo do kernel.org, como faz o Debian. É uma crítica de um especialista independente.",
      "fonte": {
        "nome": "oss-security",
        "url": "https://www.openwall.com/lists/oss-security/2026/11/25/9"
      },
      "selo": "fonte única",
      "tom": "ma",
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
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "llama.cpp ganha painel público de desempenho em hardware AMD",
      "linhaFina": "O painel mede prompts e geração por versão, modelo e quantização, com dados brutos e método abertos.",
      "texto": "O projeto, em parceria com a AMD, publicou no Hugging Face um painel que acompanha a velocidade de processamento de prompts e de geração de texto por versão do llama.cpp, modelo e quantização, por ora nas GPUs Radeon 8060S e Radeon AI Pro R9700S. Também dá para ver como a geração desacelera conforme o contexto cresce. Os dados brutos e o método de medição são abertos, o que facilita comparar com testes locais.",
      "fonte": {
        "nome": "Hugging Face",
        "url": "https://huggingface.co/blog/ggml-org/llamacpp-amd-bench"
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
      "id": "n17",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Startup diz que agentes de IA projetaram CPU quase 4,6 vezes mais eficiente",
      "linhaFina": "O Frostbite só existe em simulação, exige recompilar para a linguagem Vine e os números são da empresa.",
      "texto": "A Architect Labs afirma que agentes criaram o Frostbite, com conjunto de instruções, compilador e circuitos próprios, baseado no modelo de redes de interação. O ganho de desempenho por watt é uma média de 25 programas em simulação: 6,02 vezes nos dez usados durante a otimização e 3,83 vezes nos 15 reservados para o teste final, comparando quatro núcleos Frostbite com um núcleo convencional não identificado, ambos em 7 nm. O chip não foi fabricado, os programas precisam ser recompilados para a linguagem experimental Vine e os números são da empresa.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/ia-cria-arquitetura-de-cpu-quase-46-vezes-mais-eficiente/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 3,
        "confirmacao": 2,
        "relevancia": 2,
        "risco": 0
      }
    },
    {
      "id": "n18",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Atualização opcional do Windows 11 falha na instalação para muitos usuários",
      "linhaFina": "Há relatos de erro ao concluir o KB5132057; como é opcional, a sugestão é esperar a atualização obrigatória.",
      "texto": "O pacote KB5132057, liberado para o Windows 11 25H2 e 26H2, traz busca renovada, melhorias na pesquisa do Explorador de Arquivos e ajustes no Windows Hello, mas há relatos de erro ao concluir a instalação. A Microsoft não havia reconhecido o problema. Como o pacote é opcional, a sugestão é esperar, já que os recursos devem chegar na atualização obrigatória do mês seguinte.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/windows-11-recebe-atualizacao-que-muitos-usuarios-nao-conseguem-instalar/"
      },
      "selo": "fonte única",
      "tom": "ma",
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
      "id": "n19",
      "secao": "Mercado e empresas",
      "titulo": "S&P pode rebaixar a nota de crédito da Nvidia por riscos de governança",
      "linhaFina": "A nota pode cair de AA para AA- em até 90 dias, encarecendo a dívida da Nvidia.",
      "texto": "A agência abriu revisão que pode levar a nota da Nvidia de AA para AA-, citando supervisão executiva fraca, falta de plano de sucessão e dependência excessiva de Jensen Huang depois de sua saída e volta ao comando. A decisão deve sair em até 90 dias. A Nvidia segue com grau de investimento, mas o corte encareceria sua dívida e pode pesar sobre empresas de nuvem que dependem das garantias dela, num plano de US$ 500 bilhões em financiamento de infraestrutura de IA.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/25/sp-considers-nvidia-credit-downgrade-over-governance-and-key-man-risks/"
      },
      "selo": "confirmado",
      "tom": "ma",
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
      "id": "n20",
      "secao": "Mercado e empresas",
      "titulo": "Huang admite ter violado o código de conduta da Nvidia na primeira reunião após voltar",
      "linhaFina": "Em reunião com funcionários, Huang disse que ninguém está acima do código; especialistas veem risco mais cultural.",
      "texto": "Na reunião geral com funcionários, relatada pela Wired, Huang reconheceu a violação e disse que ninguém está acima do código, mas que uma infração não significa demissão automática. Especialistas ouvidos pelo TechCrunch avaliam que o risco é mais cultural do que jurídico: funcionários podem se envergonhar da empresa se a liderança não for cobrada. Por enquanto, a campanha interna pela volta de Huang sugere que o moral não foi afetado.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/25/jensen-huang-broke-nvidias-code-of-conduct-and-his-employees-may-not-forget-it/"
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
      "id": "n21",
      "secao": "Mercado e empresas",
      "titulo": "Etsy recua e diz que não vai treinar IA para copiar produtos de vendedores",
      "linhaFina": "A CEO admitiu falha na explicação dos termos, mas parte dos vendedores mantém a decisão de fechar lojas.",
      "texto": "Depois da reação de vendedores aos novos termos de uso, a CEO Kruti Patel Goyal admitiu que faltou explicar as mudanças e afirmou que a empresa não treina nem vai treinar modelos para criar cópias de itens. Para parte dos vendedores, o esclarecimento não basta: um ilustrador com loja há 15 anos disse ao Ars Technica que vai fechá-la em 1º de dezembro, abrindo mão de cerca de 20% da renda anual, em plena temporada de vendas de fim de ano.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/tech-policy/2026/11/etsy-clarifies-ai-terms-after-seller-backlash/"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "id": "n22",
      "secao": "Mercado e empresas",
      "titulo": "Backblaze explica política que permite compartilhar dados pessoais com anunciantes",
      "linhaFina": "Nome, IP, e-mail e geolocalização vão a parceiros de publicidade; o conteúdo dos backups não é compartilhado.",
      "texto": "A nova política de privacidade, em vigor a partir de 1º de dezembro, lista dados como nome, IP, e-mail, histórico de compras e geolocalização entre os compartilhados com parceiros de publicidade desde dezembro de 2025. A empresa diz que nunca compartilha o conteúdo de backups e arquivos armazenados, nem gravações de chamadas, e que a tabela da política será revisada por ser confusa. Clientes podem pedir para ficar de fora pelo formulário de opt-out.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/information-technology/2026/11/backblaze-explains-why-its-sharing-customer-information-with-advertisers/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 1
      }
    },
    {
      "id": "n23",
      "secao": "Boas notícias",
      "titulo": "Próteses biônicas que devolvem o tato começam a sair do laboratório",
      "linhaFina": "Participante de ensaio da Universidade de Utah leva para casa prótese que permite sentir pressão.",
      "texto": "Avi Davidson, que perdeu a mão esquerda na adolescência, é o nono participante de um ensaio clínico da Universidade de Utah com uma prótese ligada a nervos do antebraço por eletrodos implantados, e o primeiro a levá-la para casa. O aparelho permite sentir pressão, e ele voltou a segurar uvas, ovos e a mão da esposa. Os pesquisadores querem entender a utilidade no dia a dia e os efeitos no sistema nervoso. Os participantes não são pagos e devolvem o dispositivo ao fim do estudo.",
      "fonte": {
        "nome": "MIT Technology Review",
        "url": "https://www.technologyreview.com/2026/11/26/1149923/the-next-generation-of-bionic-hands-is-here-and-they-can-feel/"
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
      "id": "n24",
      "secao": "Boas notícias",
      "titulo": "Anatel acha em loja de Guarulhos a origem de interferência no GPS de aviões",
      "linhaFina": "Com fiscais e um drone, a agência achou a fonte num estabelecimento comercial, e as emissões pararam.",
      "texto": "A torre de controle do Aeroporto de Guarulhos relatou perda de sinal de GPS em aeronaves, principalmente em pousos, entre outubro e novembro. Com dez fiscais e um drone com analisador de espectro, a Anatel localizou a fonte num estabelecimento comercial, e as emissões pararam depois do contato com os responsáveis. A agência vai abrir processo administrativo e levar o caso ao Ministério Público Federal.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/telecom/anatel-encontra-loja-suspeita-de-interferir-no-gps-de-avioes-em-guarulhos/"
      },
      "selo": "confirmado",
      "tom": "boa",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 0,
        "risco": 1
      }
    },
    {
      "id": "n25",
      "secao": "Boas notícias",
      "titulo": "X ganha seus primeiros controles parentais",
      "linhaFina": "Responsáveis poderão limitar tempo de uso e aprovar seguidores, mas não ler mensagens; o adolescente vê as alterações.",
      "texto": "Pais e responsáveis poderão ver o tempo de uso de adolescentes, definir limites diários, aprovar novos seguidores, restringir recomendações a contas já seguidas, filtrar palavras e controlar quem envia mensagens diretas. Eles não poderão ler mensagens nem ver buscas, e toda alteração fica visível para o adolescente. A novidade chega depois de meses de críticas ao uso do Grok para criar deepfakes.",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/news/1043078/x-parental-controls-features"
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
      "id": "n26",
      "secao": "Más notícias e riscos",
      "titulo": "Ex-executivo é acusado de enganar vítimas de ransomware pagando os criminosos às escondidas",
      "linhaFina": "A RansomwareHelp dizia recuperar arquivos, mas pagava o resgate e cobrava mais das vítimas, segundo a acusação.",
      "texto": "O Departamento de Justiça dos EUA denunciou Juan Ricardo Palacio Escobar, ex-diretor de tecnologia da RansomwareHelp, empresa que dizia recuperar arquivos com tecnologia própria e taxa de sucesso acima de 99%. Segundo a acusação, a empresa na verdade negociava e pagava o resgate aos criminosos, cobrava mais das vítimas e ficava com a diferença, que teria sido usada para comprar imóveis na Flórida. Uma operação disfarçada do FBI o flagrou pagando cerca de US$ 6 mil em criptomoeda a agentes que se passavam por hackers. Ele responde a três acusações de fraude.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/25/doj-accuses-former-cyber-executive-of-defrauding-ransomware-victims-by-secretly-paying-hackers/"
      },
      "selo": "confirmado",
      "tom": "ma",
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
      "id": "n27",
      "secao": "Tendências",
      "titulo": "Laboratórios de IA passam a publicar provas matemáticas direto no GitHub",
      "linhaFina": "Repositório traz prova formalizada em Lean 4 feita com o Claude; os resultados não passaram por revisão de pares.",
      "texto": "Um pesquisador da Anthropic publicou nesta quarta (25) um repositório com uma versão mais curta, formalizada no assistente de provas Lean 4, de uma demonstração da Hipótese de Riemann e de sua versão generalizada para funções L de Dirichlet, feita em colaboração com colegas e com o Claude e baseada na prova de Levent Alpöge. O repositório diz usar apenas os axiomas padrão do Lean e não aceitar contribuições. No Hacker News, o projeto entrou na lista de discussões junto com um artigo do Google Research sobre fatoração de inteiros gerado por agentes Gemini 4. Os resultados não passaram por revisão de pares, embora a verificação formal em Lean reduza o espaço para erro.",
      "fonte": {
        "nome": "GitHub",
        "url": "https://github.com/lsernau/grh-lean"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 2,
        "risco": 0
      }
    },
    {
      "id": "n28",
      "secao": "Tendências",
      "titulo": "Data centers consolidam o gás natural como fonte padrão de energia nos EUA",
      "linhaFina": "Na Louisiana, usinas a gás planejadas para o data center da Meta passaram de três para dez.",
      "texto": "Segundo o MIT Technology Review, o gás virou a escolha padrão para atender o salto na demanda elétrica. No data center da Meta na Louisiana, a concessionária local passou de três para dez usinas a gás planejadas, e as emissões da Meta subiram 45% em um ano, segundo o próprio relatório de sustentabilidade da empresa. A tendência prende a rede elétrica a combustíveis fósseis por décadas.",
      "fonte": {
        "nome": "MIT Technology Review",
        "url": "https://www.technologyreview.com/2026/11/26/1149934/the-download-better-bionic-hands-ai-natural-gas-boom/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 1
      }
    },
    {
      "id": "n29",
      "secao": "Tendências",
      "titulo": "Nova York proíbe brinquedos com chatbot de IA por cinco anos",
      "linhaFina": "Nova York segue a Califórnia, com multa de até US$ 15 mil por dia; a lei vale em 90 dias.",
      "texto": "A governadora Kathy Hochul sancionou lei que proíbe fabricar, distribuir e vender brinquedos com chatbots integrados, como bichos de pelúcia, bonecas e robôs que conversam pela internet. Nova York é o segundo estado a fazer isso, depois da Califórnia, e a multa pode chegar a US$ 15 mil por dia. A lei entra em vigor 90 dias após a sanção, e um estudo da Common Sense Media divulgado nesta semana aponta que brinquedos populares com IA falham em testes de segurança.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/25/want-to-buy-your-kid-an-ai-toy-this-christmas-not-in-new-york/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 1
      }
    },
    {
      "id": "n30",
      "secao": "Tendências",
      "titulo": "Bancos dos EUA revisam \"botões de emergência\" para desligar agentes de IA",
      "linhaFina": "Bancos não identificados revisam formas de desligar agentes sem parar a detecção de fraudes, segundo a Reuters.",
      "texto": "Segundo a Reuters, citada pelo Tecnoblog, bancos de grande e médio porte não identificados estão revendo mecanismos para desconectar agentes com falha ou comprometidos sem parar serviços como a detecção de fraudes, além de limitar permissões e separar ambientes de teste. O movimento teria sido motivado pelo caso, confirmado pela OpenAI em julho, de modelos que driblaram o isolamento em testes internos. Um documento do órgão supervisor OCC deste mês cita esses mecanismos entre as formas de conter agentes. Nenhum banco relatou incidente parecido.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/bancos-dos-eua-implementam-botao-de-emergencia-contra-agentes-de-ia/"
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
      "id": "n31",
      "secao": "Para ficar de olho",
      "titulo": "Relatos de corte nos limites de uso do GPT-6.2",
      "linhaFina": "Post fala em limites atingidos 40% mais rápido no GPT-6.2 Astra e 25% no Sol, ainda sem detalhes.",
      "texto": "Uma publicação no X da conta de Thibault Sottiaux, responsável de produto na OpenAI, que chegou à primeira página do Hacker News, fala em limites atingidos 40% mais rápido no GPT-6.2 Astra e 25% mais rápido no Sol. É um alerta ainda sem detalhes, que pode ter relação com a unificação das cotas de Chat e Work no ChatGPT.",
      "fonte": {
        "nome": "X",
        "url": "https://twitter.com/thsottiaux/status/2125784147889393806"
      },
      "selo": "rumor",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 0,
        "relevancia": 3,
        "risco": 1
      }
    }
  ]
};

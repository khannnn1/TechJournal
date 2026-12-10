window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-12-10"] = {
  "data": "2026-12-10",
  "numero": 34,
  "resumo": "A falha NemesIIS, corrigida pela Microsoft na terça, já está sendo explorada em massa, e Cisco e Fortinet confirmaram ataques ativos contra seus equipamentos. A Nestlé confirmou o roubo de dados, o FBI admitiu ao Congresso que o ataque do ShinyHunters atingiu mais de 100 mil pessoas e a HashiCorp suspendeu o HCP Terraform após invasão. A Nvidia publicou um relatório trimestral cheio de alertas, o Senado aprovou o PL do Streaming e Dario Amodei, da Anthropic, foi escolhido Pessoa do Ano pela Time.",
  "boas": 3,
  "neutras": 13,
  "mas": 14,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "Falha NemesIIS já é explorada em massa horas depois da correção",
      "linhaFina": "Mais de 1.300 servidores IIS já foram comprometidos; quem foi atingido precisa trocar as chaves além de corrigir.",
      "texto": "Atacantes começaram a explorar a CVE-2026-142748, falha crítica no IIS e no ASP.NET do .NET Framework, poucas horas depois do Patch Tuesday, e a Microsoft confirmou ter \"evidências confiáveis\" de ataques desde quarta-feira. Segundo a Huntress, mais de 1.300 servidores em centenas de organizações já foram comprometidos, com roubo de chaves de máquina do ASP.NET (que mantêm o acesso mesmo depois da correção), mineradores de criptomoeda e webshells. A CISA mandou órgãos federais americanos corrigirem até sábado (12), e o NCSC britânico recomenda isolar ou substituir sistemas afetados; servidores Exchange, SharePoint e WSUS expostos à internet são os mais urgentes.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/critical-nemesiis-microsoft-flaw-now-widely-exploited-in-attacks/"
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
      "titulo": "Cisco alerta para zero-day explorado em gateways de e-mail",
      "linhaFina": "Falha no AsyncOS executa comandos como root com um e-mail; há mais de 270 gateways expostos.",
      "texto": "A falha CVE-2026-131530 no AsyncOS permite que um invasor sem login execute comandos como root no Secure Email Gateway apenas enviando um e-mail com código escondido nos cabeçalhos SMTP. A Cisco diz ter detectado exploração ativa em dezembro e que a correção está no mecanismo antispam a partir da versão 3.13.3-118; quem foi contatado pela empresa deve trocar credenciais e material criptográfico do aparelho. A Shadowserver conta mais de 270 desses gateways expostos na internet.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/cisco-warns-of-new-secure-email-gateway-zero-day-exploited-in-attacks/"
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
      "id": "n3",
      "secao": "Destaques",
      "titulo": "Nestlé confirma ataque com roubo de dados de funcionários, clientes e parceiros",
      "linhaFina": "Empresa confirma acesso a dados de funcionários, consumidores e parceiros; dois grupos de extorsão reivindicam o ataque.",
      "texto": "Depois de dizer na segunda-feira que apenas investigava o caso, a Nestlé atualizou seu comunicado para confirmar que houve acesso a dados de funcionários, consumidores e parceiros comerciais. Dois grupos de extorsão reivindicam o ataque: o Emperador diz ter levado 51 GB e pede US$ 80 milhões de resgate, e o The CABAL publicou um arquivo com supostos 987 mil registros do Microsoft Entra ID. A empresa não informou quantas pessoas foram afetadas nem como os invasores entraram, e promete avisar diretamente quem tiver dados expostos.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/nestl-confirms-cyberattack-impacting-customer-partner-data/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 3,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 2
      }
    },
    {
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Ataque do ShinyHunters ao FBI expôs mais de 100 mil pessoas, diz deputado",
      "linhaFina": "Carta de Jamie Raskin diz que invasão ao portal de recrutamento do FBI atingiu ao menos 100 mil pessoas.",
      "texto": "Em carta ao diretor do FBI, Kash Patel, o deputado democrata Jamie Raskin afirmou que o FBI informou ao Congresso que a invasão de setembro ao portal de recrutamento do órgão comprometeu dados de pelo menos 100 mil pessoas, incluindo material de investigações de credenciamento de segurança de funcionários da Casa Branca, juízes federais e assessores do Congresso. Segundo a carta, o número final deve ser \"significativamente maior\", e os invasores usaram uma falha conhecida que o governo já havia mandado corrigir meses antes. O FBI não comentou; o número vem do relato do deputado sobre o documento do órgão.",
      "fonte": {
        "nome": "AP News",
        "url": "https://apnews.com/article/fbi-patel-raskin-hacks-judges-white-house-31d4928946ef330d921821cd1aee542a"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 3,
        "novidade": 2,
        "confirmacao": 2,
        "relevancia": 1,
        "risco": 2
      }
    },
    {
      "id": "n5",
      "secao": "Destaques",
      "titulo": "Nvidia admite investigações, controles fracos e risco de multas em relatório atrasado",
      "linhaFina": "Relatório à SEC lista 11 fatores de risco, investigações federais e dificuldades financeiras de parceiros de nuvem.",
      "texto": "O relatório trimestral entregue à SEC traz 11 fatores de risco, contra três no trimestre anterior, e reconhece investigações da SEC, dos departamentos de Justiça e de Comércio e de estados, incluindo sobre a conduta do CEO Jensen Huang. A empresa diz que multas por possíveis falhas no controle de exportações para Taiwan \"podem ser relevantes\", repete que seus controles financeiros internos \"não devem mais ser considerados confiáveis\" e admite que parceiros de nuvem já têm dificuldade para levantar dinheiro, o que pode obrigá-la a comprar capacidade que garantiu. Em documento separado, a Nvidia reduziu o salário-base de Huang para US$ 1 até o fim do ano fiscal de 2028.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/09/nvidia-just-issued-a-slew-of-new-warnings-about-problems-with-its-business/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 3,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n6",
      "secao": "Destaques",
      "titulo": "Senado aprova PL do Streaming com cota nacional e contribuição de até 3%",
      "linhaFina": "Texto vai à sanção com cota de obras brasileiras de até 10% e Condecine de até 3%.",
      "texto": "O PL 2.331/2022, aprovado na quarta-feira (9) e enviado à sanção, cria uma cota de obras brasileiras nos catálogos que começa em 2% e sobe até 10%, com metade de produção independente, e obriga destaque para elas na página inicial, na busca e nas recomendações. A nova Condecine cobra até 3% da receita bruta no Brasil de serviços como Netflix e Prime Video e até 0,8% de plataformas como YouTube e TikTok, com abatimento de até 60% para quem investir em obras nacionais independentes. O Senado reduziu o teto de 4% aprovado pela Câmara e retirou a janela obrigatória de nove semanas entre o cinema e o streaming.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/senado-aprova-pl-do-streaming-para-exigir-ate-10-de-obras-nacionais-nos-catalogos/"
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
      "secao": "Destaques",
      "titulo": "Dario Amodei, da Anthropic, é a Pessoa do Ano da Time",
      "linhaFina": "Revista destaca a influência do CEO da Anthropic no avanço da IA e no debate sobre riscos.",
      "texto": "A revista escolheu o CEO da Anthropic pela influência no avanço da IA e no debate sobre seus riscos, anúncio feito nesta quinta-feira (10). Segundo a Time, o Claude é usado por mais da metade das empresas da Fortune 500, e a abertura de capital da Anthropic na Nasdaq, em novembro, avaliou a empresa em US$ 1,5 trilhão. Como lembra a própria revista, o título reconhece influência sobre os acontecimentos do ano, não necessariamente mérito.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/12/10/pro/dario-amodei-e-eleito-pessoa-do-ano-de-2026-pela-revista-time/"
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
      "id": "n8",
      "secao": "Inteligência artificial",
      "titulo": "ChatGPT passa a encerrar conversas e pausar contas fixadas em violência",
      "linhaFina": "OpenAI passa a avisar, encerrar conversas e suspender contas de usuários com interesse persistente em violência.",
      "texto": "A OpenAI detalhou novas intervenções para usuários que mostram interesse persistente em violência contra terceiros: avisos dentro do chat, encerramento da conversa, que deixa de ficar acessível, e suspensão do acesso à conta, com orientação para buscar ajuda. As medidas foram desenhadas com a organização Moonshot, que trabalha com prevenção de radicalização, e a empresa diz que contas com as proteções enviaram 43% menos mensagens de risco nos testes. O anúncio veio um dia depois de novos documentos em processos sobre o ataque em Tumbler Ridge, no Canadá, que acusam a OpenAI de não ter avisado a polícia; os números de eficácia são da empresa e não foram verificados.",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/ai-artificial-intelligence/1053443/openai-chatgpt-violent-conversations"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 2,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n9",
      "secao": "Inteligência artificial",
      "titulo": "DeepMind lança AlphaFold Kinome para mapear a sinalização das células",
      "linhaFina": "Modelo do Google DeepMind prevê quais quinases atuam em cada ponto de proteína; 150 milhões de previsões publicadas.",
      "texto": "Construído sobre o AlphaFold 3, o modelo prevê quais quinases, as enzimas que ligam e desligam proteínas com marcações químicas, atuam em cada ponto de uma proteína, algo desconhecido para mais de 95% desses pontos. Com o EMBL-EBI, o Google DeepMind publicou mais de 150 milhões de previsões para humanos e cinco organismos-modelo na AlphaFold Database. Segundo a empresa, a quinase correta costuma aparecer entre as 12 primeiras sugestões do modelo, contra as 33 primeiras em testes de laboratório com peptídeos, o que reduz a lista de candidatos que um biólogo precisa testar.",
      "fonte": {
        "nome": "Google DeepMind",
        "url": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n10",
      "secao": "Inteligência artificial",
      "titulo": "Claude ganha página para descobrir e reaproveitar artefatos de colegas",
      "linhaFina": "Página Explore, em beta, reúne documentos, painéis e aplicativos criados com o Claude por colegas da empresa.",
      "texto": "A Anthropic lançou em beta a página Explore, em que funcionários de uma empresa encontram os documentos, painéis e pequenos aplicativos criados com o Claude por colegas e podem adaptá-los ao próprio trabalho. O recurso vale para os planos Team (ativado por padrão) e Enterprise (o administrador precisa ligar), não funciona no app de celular e ainda não chegou à União Europeia e ao Reino Unido. Há também uma página pública com exemplos feitos por funcionários da Anthropic e outros criadores.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/09/claudes-new-explore-page-will-let-you-find-artifacts-created-by-your-colleagues/"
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
      "secao": "Inteligência artificial",
      "titulo": "Assinantes do Google AI Ultra podem usar o Gemini 4 em agentes de programação de terceiros",
      "linhaFina": "Piloto até 9 de janeiro dá cota mensal separada para usar Gemini 4 em ferramentas como Amp e OpenCode.",
      "texto": "Em um piloto até 9 de janeiro, o plano Google AI Ultra passa a dar uma cota mensal separada para usar modelos Gemini 4 dentro de ferramentas como Amp, fx (Vercel), Hermes Agent, OpenClaw, OpenCode e Pi, sem consumir os limites do Antigravity e do app Gemini. A conexão é feita pela conta Google na configuração do agente; quando a cota acaba, é possível ligar uma chave de API. O Google diz que o resultado do teste vai definir se o programa será ampliado.",
      "fonte": {
        "nome": "Google",
        "url": "https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/"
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
      "id": "n12",
      "secao": "Segurança e privacidade",
      "titulo": "HashiCorp suspende o HCP Terraform após invasão do ambiente de nuvem",
      "linhaFina": "Acesso não autorizado tira o serviço do ar; empresa recomenda travar versões de dependências do Terraform.",
      "texto": "A empresa, controlada pela IBM, atualizou seu boletim de segurança para informar acesso não autorizado ao ambiente do HCP Terraform e tirou o serviço do ar para conter o incidente. A HashiCorp não disse quando a invasão começou, se dados de clientes foram acessados nem se o caso tem relação com o comprometimento de suas contas de automação no GitHub, revelado dias antes. Instalações próprias e locais não foram afetadas, e a empresa recomenda travar versões de dependências do Terraform e evitar atualizações automáticas por enquanto.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 2
      }
    },
    {
      "id": "n13",
      "secao": "Segurança e privacidade",
      "titulo": "Fortinet confirma exploração de falha que dispensa login no FortiManager",
      "linhaFina": "Falha de nota 9,6 executa comandos sem credenciais e já foi explorada; correção nas versões 8.0.3 e 7.6.9.",
      "texto": "O aviso FG-IR-26-290, de nota 9,6, descreve uma falha de autenticação na interface administrativa do FortiManager e do FortiAnalyzer que permite executar comandos sem credenciais. A Fortinet diz que a falha já foi explorada no FortiManager e divulgou endereços IP e um arquivo usados como indícios de invasão. As versões 8.0.1 a 8.0.2 e 7.6.8 são afetadas; a correção está em 8.0.3 e 7.6.9, e a alternativa provisória é restringir o acesso administrativo a IPs confiáveis.",
      "fonte": {
        "nome": "FortiGuard",
        "url": "https://www.fortiguard.com/psirt/FG-IR-26-290"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 3
      }
    },
    {
      "id": "n14",
      "secao": "Segurança e privacidade",
      "titulo": "Falhas em sistemas de fronteira de seis países expuseram passaportes de líderes e executivos",
      "linhaFina": "Pesquisador achou falhas básicas em sistemas de Etiópia, Fiji, Gana, Nigéria, Sri Lanka e Zâmbia, já corrigidos.",
      "texto": "O pesquisador Eaton Zveare encontrou falhas básicas, como falta de checagem de autenticação, nos sistemas de passaporte, visto e imigração de Etiópia, Fiji, Gana, Nigéria, Sri Lanka e Zâmbia, com dados de milhões de viajantes; em alguns casos era possível aprovar ou negar vistos. Entre os expostos estão autoridades dos EUA, Reino Unido, Alemanha e França, membros de famílias reais e o CEO da OpenAI, Sam Altman, que trocou o passaporte segundo a empresa. Os sistemas já foram corrigidos, mas na Nigéria e no Sri Lanka havia sinais de que outros invasores tinham chegado antes.",
      "fonte": {
        "nome": "Wired",
        "url": "https://www.wired.com/story/passport-data-for-world-leaders-and-top-executives-exposed-by-flaws-in-6-countries-border-systems/"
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
      "id": "n15",
      "secao": "Segurança e privacidade",
      "titulo": "Falha IIS2Bleed permite roubar chaves do ASP.NET pela memória do servidor",
      "linhaFina": "Falha no http.sys pode vazar o web.config com a machineKey; já corrigida, mas tem prova de conceito.",
      "texto": "A CVE-2026-145705, no driver http.sys do Windows, deixa um invasor sem login ler memória além do limite de um arquivo em cache usando requisições HTTP/2 ou HTTP/3 com intervalos inválidos. No IIS, isso pode devolver o arquivo web.config com a machineKey do ASP.NET e senhas de banco de dados, o que abre caminho para executar código no servidor. A falha foi corrigida no Patch Tuesday desta semana e já tem prova de conceito, o que soma pressão sobre quem administra IIS no mesmo momento da exploração do NemesIIS.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/windows-iis2bleed-flaw-lets-hackers-steal-aspnet-keys-gain-rce/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 2
      }
    },
    {
      "id": "n16",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Biblioteca Python orjson tem falhas críticas sem correção, alertam Trail of Bits e OpenAI",
      "linhaFina": "Falhas permitem executar código e forjar JSON lido; mantenedor não responde e a recomendação é migrar de biblioteca.",
      "texto": "As duas equipes encontraram, de forma independente, falhas no orjson que permitem executar código ao serializar dados não confiáveis e forjar o conteúdo lido ao interpretar JSON, como um token JWT de administrador. A biblioteca é baixada cerca de oito milhões de vezes por dia e é dependência direta de 3 mil pacotes; segundo a Trail of Bits, o mantenedor não respondeu às tentativas de contato desde agosto e lançou duas versões sem corrigir o problema. A recomendação é migrar para o módulo json padrão ou para o pydantic_core, ou usar provisoriamente o fork meteorjson; versões antigas também são afetadas, então voltar de versão não resolve.",
      "fonte": {
        "nome": "Trail of Bits",
        "url": "https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 3
      }
    },
    {
      "id": "n17",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Cloudflare vai desligar o DNS 1.1.1.1 na Bélgica por ordem judicial",
      "linhaFina": "Por ordem judicial contra pirataria, resolvedor público deixa de responder a IPs belgas em 2 de janeiro de 2027.",
      "texto": "A partir de 2 de janeiro de 2027, o resolvedor público deixará de responder a endereços IP localizados na Bélgica, e sites e aplicativos simplesmente não vão carregar para quem ainda o usa. A decisão responde a uma ordem do Tribunal de Comércio de Bruxelas, pedida pela DAZN e pela The 12th Player, que manda Cloudflare, Google e Cisco bloquearem sites de pirataria em seus DNS públicos sob multa de 100 mil euros por dia. A Cloudflare recorreu e pede que redes corporativas e equipamentos que usam 1.1.1.1 fixo troquem de resolvedor antes da data.",
      "fonte": {
        "nome": "Cloudflare",
        "url": "https://blog.cloudflare.com/1111-withdrawal-from-belgium/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n18",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Desenvolvedor acusa GitHub Sponsors de inverter doação e taxa",
      "linhaFina": "Mantenedor do OpenFreeMap diz ter recebido só a taxa de 6%; GitHub ainda não se manifestou.",
      "texto": "O mantenedor do OpenFreeMap publicou que uma doação única de US$ 1.000 feita por uma organização rendeu a ele apenas US$ 60, valor da taxa de 6%, enquanto o GitHub teria ficado com os US$ 1.000 como \"taxa\"; doações pessoais, com taxa zero, não teriam rendido nada. Pelas contas dele, cerca de US$ 5.400 em patrocínios únicos nunca foram repassados. O caso é o relato de um único desenvolvedor, que chegou à primeira página do Hacker News; o GitHub ainda não se manifestou.",
      "fonte": {
        "nome": "hyperknot.com",
        "url": "https://hyperknot.com/blog/github-sponsors-fee-bug/"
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
      "titulo": "Nscale pausa data center que atenderia a Anthropic por falta de financiamento",
      "linhaFina": "Obras do campus Monarch, na Virgínia Ocidental, desaceleram enquanto a Nscale tenta fechar o financiamento.",
      "texto": "A desenvolvedora britânica iniciou uma desaceleração das obras do campus Monarch, na Virgínia Ocidental, projetado para 8 gigawatts, e diz que a pausa deve entrar em 2027 enquanto tenta fechar o financiamento no primeiro trimestre. A Nscale forneceria cerca de um terço da capacidade inicial de 1,38 GW à Anthropic, que prometeu gastar até US$ 45 bilhões com chips da Nvidia instalados no local. O caso ocorre no momento em que a Nvidia, que costumava garantir esse tipo de projeto, admite dificuldades de seus parceiros de nuvem.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/"
      },
      "selo": "confirmado",
      "tom": "ma",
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
      "id": "n20",
      "secao": "Mercado e empresas",
      "titulo": "Câmara aprova CIDE-Digital, e entidades do setor reagem",
      "linhaFina": "Texto-base do PL 6.155/2026, com contribuição de 5%, segue ao Senado; entidades de tecnologia reagem.",
      "texto": "O texto-base do PL 6.155/2026, que cria contribuição de 5% sobre a receita bruta de grandes empresas digitais no Brasil, foi aprovado na terça-feira (9) por 361 votos e segue para o Senado. Segundo o relator, Claudio Cajado, marketplaces ficam de fora. Entidades que representam empresas de tecnologia divulgaram manifesto contra a medida, dizendo que o custo pode atingir empresas menores e outros setores, e pedem estudos de impacto antes da implementação.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/entidades-criticam-criacao-do-novo-imposto-digital/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 2,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n21",
      "secao": "Mercado e empresas",
      "titulo": "Exa capta US$ 500 milhões e triplica valor em sete meses",
      "linhaFina": "Startup de busca para agentes de IA é avaliada em US$ 7 bilhões, contra US$ 2,2 bilhões em maio.",
      "texto": "A startup de busca feita para agentes de IA levantou uma Série D liderada pela Menlo Ventures, com avaliação de US$ 7 bilhões, contra US$ 2,2 bilhões em maio. Segundo a Menlo, a receita anual recorrente passou de US$ 100 milhões; a Exa diz ter 1 milhão de desenvolvedores e 8 mil empresas como usuários, entre elas Cursor e Lovable. A empresa agora quer ir além da web e oferecer a agentes dados como status de voos, documentos financeiros e transporte público.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/09/ai-search-startup-exa-raises-500m-at-7b-valuation-a-3x-bump-in-7-months/"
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
      "secao": "Mercado e empresas",
      "titulo": "Ex-executivos da Palantir chegam a US$ 1,35 bilhão com a Conduct",
      "linhaFina": "Startup que usa IA para modernizar sistemas antigos capta US$ 100 milhões e vira parceira da SAP.",
      "texto": "A Conduct, que usa IA para ajudar grandes empresas a entender e modernizar sistemas antigos, captou US$ 100 milhões em rodada liderada pela Iconiq, menos de seis meses depois de sua Série A. A avaliação subiu 4,5 vezes, e o CEO Jan Philipp Haas argumenta que escrever código é só 10% a 20% do trabalho de mudar um software corporativo. A empresa foi escolhida pela SAP como parceira estratégica de IA para migrações à nuvem.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/10/palantir-alums-hit-1-35b-valuation-betting-on-what-ai-coding-tools-miss/"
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
      "id": "n23",
      "secao": "Boas notícias",
      "titulo": "Suprema Corte dos EUA amplia proteção contra compartilhamento de dados de vídeo",
      "linhaFina": "Por 9 a 0, corte decide que assinantes de serviços com vídeo contam como consumidores pela lei de 1988.",
      "texto": "Por 9 a 0, a corte decidiu que qualquer pessoa que assine ou compre um produto de uma empresa que oferece vídeos, como uma newsletter, conta como \"consumidor\" pela lei de privacidade de vídeo de 1988. No caso, um usuário do site 247Sports, da Paramount, acusa a empresa de repassar à Meta, por meio de um pixel, quais vídeos ele assistia. A decisão facilita processos contra rastreamento para anúncios, embora a Paramount ainda possa apresentar outras defesas no tribunal de origem.",
      "fonte": {
        "nome": "Supreme Court",
        "url": "https://www.supremecourt.gov/opinions/26pdf/25-459_2d83.pdf"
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
      "id": "n24",
      "secao": "Boas notícias",
      "titulo": "Anatel mantém roaming obrigatório em rodovias",
      "linhaFina": "Agência nega pedidos da Vivo, e clientes sem sinal na estrada seguem podendo usar a rede de outra operadora.",
      "texto": "A agência negou dois pedidos da Vivo para suspender regulamentos aprovados em novembro, um deles o que obriga as operadoras a compartilhar redes móveis em estradas. Com isso, o cliente de uma operadora sem sinal na rodovia pode se conectar automaticamente à rede de outra. A Vivo questionava sobretudo os custos, e as decisões ainda não são definitivas.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/anatel-nega-pedido-da-vivo-para-suspender-roaming-rodoviario/"
      },
      "selo": "confirmado",
      "tom": "boa",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 0,
        "risco": 0
      }
    },
    {
      "id": "n25",
      "secao": "Boas notícias",
      "titulo": "Preço de memória NAND cai pela primeira vez em 23 meses",
      "linhaFina": "Chip NAND MLC de 128 Gb ficou cerca de 8% mais barato nos contratos de novembro.",
      "texto": "O chip NAND MLC de 128 Gb, usado em cartões de memória e SSDs, ficou cerca de 8% mais barato nos contratos de novembro, de US$ 30,60 para US$ 28,20, segundo o Seoul Economic Daily citado pelo Tecnoblog. A TrendForce prevê estabilidade ou queda de até 5% no primeiro trimestre de 2027, mas a memória RAM para PCs continuou subindo. A queda pode demorar a chegar ao preço dos SSDs no varejo.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/preco-de-chips-de-memoria-cai-pela-primeira-vez-em-quase-dois-anos/"
      },
      "selo": "fonte única",
      "tom": "boa",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n26",
      "secao": "Más notícias e riscos",
      "titulo": "Ataques derrubam sistemas de seguro-desemprego em estados americanos",
      "linhaFina": "Texas e Maryland confirmam incidentes cibernéticos; ao menos 17 estados teriam sido atingidos, segundo o Washington Post.",
      "texto": "A comissão de trabalho do Texas confirmou ao BleepingComputer que responde a um \"incidente cibernético\" que mantém o portal de seguro-desemprego e outros sistemas fora do ar desde a semana passada, depois de relatos de contas sequestradas. Maryland também atribuiu a queda de seu sistema a um incidente de segurança. Segundo o Washington Post, citado pelo site, ao menos 17 estados foram atingidos e o Departamento do Trabalho abriu investigação criminal.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/texas-maryland-confirm-cyber-incidents-as-unemployment-sites-go-dark/"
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
      "id": "n27",
      "secao": "Tendências",
      "titulo": "Pressão contra data centers chega aos republicanos",
      "linhaFina": "Josh Hawley propõe suspender por um ano data centers de IA que não paguem todos os custos de energia.",
      "texto": "O senador Josh Hawley apresentou projeto que suspende por um ano a construção e ampliação de data centers de IA que não garantam pagar todos os custos de energia, revelar incentivos recebidos e ouvir a comunidade; segundo seu gabinete, é o primeiro republicano a propor uma moratória. Pesquisa da Universidade de Massachusetts citada pelo TechCrunch indica que só 1 em cada 9 americanos apoia data centers perto de casa. A pausa do projeto da Nscale no mesmo dia mostra que, além da política, o financiamento também começa a pesar contra a expansão.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/09/senator-hawley-introduces-a-data-center-moratorium-bill-the-first-from-a-republican/"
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
      "id": "n28",
      "secao": "Tendências",
      "titulo": "Usuários intensivos de IA puxam o consumo de água e energia",
      "linhaFina": "Consultas de uso pesado chegam a 2,7 Wh e 1 ml de água, segundo relatório da própria OpenAI.",
      "texto": "O relatório mais detalhado da OpenAI até agora mostra que uma consulta típica ao ChatGPT usa 0,33 Wh e uma gota de água do tamanho de um gergelim, mas as do grupo de uso mais pesado, como programação e análise de grandes volumes, chegam a 2,7 Wh e 1 ml, 500 vezes mais água. A média (2,9 Wh) fica acima até desse grupo, sinal de que poucos usuários pesam muito no total. Especialistas ouvidos pela Wired lembram que os data centers em construção são pensados justamente para esse uso intenso com agentes, e a OpenAI ainda não divulga seu consumo total; os números são da empresa.",
      "fonte": {
        "nome": "Wired",
        "url": "https://www.wired.com/story/openai-power-users-water-and-energy-use/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 2,
        "relevancia": 2,
        "risco": 0
      }
    },
    {
      "id": "n29",
      "secao": "Para ficar de olho",
      "titulo": "Cloudflare deve subir preço do armazenamento R2",
      "linhaFina": "Newsletter do TabNews diz que o R2 Standard subirá 23% em 1º de janeiro de 2027.",
      "texto": "Um post da newsletter do TabNews informa que o preço do R2 Standard subirá 23% a partir de 1º de janeiro de 2027. É um alerta ainda sem detalhes: não há, por ora, cobertura em outros veículos sobre os valores e as condições.",
      "fonte": {
        "nome": "TabNews",
        "url": "https://www.tabnews.com.br/NewsletterOficial/cloudflare-aumentara-em-23-por-cento-o-preco-do-r2-standard-a-partir-de-1-de-janeiro-de-2027"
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
      "id": "n30",
      "secao": "Para ficar de olho",
      "titulo": "Apple teria data para lançar robô doméstico, segundo Mark Gurman",
      "linhaFina": "Segundo Mark Gurman, da Bloomberg, a Apple já definiu quando lançar um robô assistente para casa.",
      "texto": "O Canaltech repercute informação do jornalista Mark Gurman, da Bloomberg, de que a Apple já definiu quando pretende lançar um robô assistente para casa. É um alerta ainda sem detalhes e sem confirmação da empresa.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/produtos/apple-ja-sabe-quando-quer-lancar-sua-alexa-robotica-diz-gurman/"
      },
      "selo": "rumor",
      "tom": "neutra",
      "peso": 1,
      "criterios": {
        "impacto": 1,
        "novidade": 1,
        "confirmacao": 0,
        "relevancia": 1,
        "risco": 0
      }
    }
  ]
};

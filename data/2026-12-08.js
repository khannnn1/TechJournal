window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-12-08"] = {
  "data": "2026-12-08",
  "numero": 32,
  "resumo": "A HashiCorp, da IBM, investiga uma invasão aos seus sistemas de integração contínua que pode ter exposto chaves usadas para assinar e distribuir Terraform e Vault. O New York Times processa a SpaceX por uso de reportagens no Grok, e a Blue Origin capta mais de US$ 10 bilhões na primeira rodada externa da sua história. Na segurança, a Fortra revoga todas as licenças do Cobalt Strike após um ataque \"conduzido por IA\", e Correios australianos e Woolworths somam novos vazamentos.",
  "boas": 3,
  "neutras": 15,
  "mas": 10,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "HashiCorp investiga invasão que pode ter exposto chaves de assinatura de software",
      "linhaFina": "Contas-robô levaram segredos de 12 repositórios; recomendação é fixar dependências do Terraform e suspender atualizações automáticas.",
      "texto": "A HashiCorp, empresa do grupo IBM que mantém Terraform, Vault, Consul e Packer, publicou um boletim de segurança informando que detectou, em 5 de dezembro, atividade possivelmente maliciosa nos seus sistemas de integração contínua. A empresa apura se houve acesso a credenciais de build, assinatura e distribuição, diz não ter encontrado indícios de versões publicadas adulteradas e restringiu novos lançamentos enquanto troca as credenciais. Segundo a empresa de segurança Aikido, citada pelo BleepingComputer, duas contas-robô da HashiCorp enviaram código a 12 repositórios para roubar segredos, e chaves de pelo menos seis deles (incluindo Vault, Packer e os provedores do Terraform para AWS, Google e Azure) foram levadas. A recomendação é fixar dependências com o arquivo de lock do Terraform e suspender atualizações automáticas por enquanto.",
      "fonte": {
        "nome": "HashiCorp Discuss",
        "url": "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844"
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
      "titulo": "New York Times processa a SpaceX por uso de reportagens no Grok",
      "linhaFina": "Ação em San Francisco acusa o Grok de reproduzir trechos literais de reportagens sem licença nem pagamento.",
      "texto": "O jornal entrou com ação por violação de direitos autorais num tribunal federal de San Francisco nesta segunda-feira, acusando a SpaceX, dona do chatbot Grok, de usar seus textos para treinar e operar o modelo sem licença nem pagamento. A petição traz exemplos de respostas do Grok com trechos literais de reportagens e afirma que isso desvia tráfego e assinaturas do jornal. É mais um capítulo da ofensiva judicial do Times contra empresas de IA, que já inclui processos contra OpenAI e Microsoft, Perplexity e, no mês passado, a criadora do navegador Brave.",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/ai-artificial-intelligence/1051811/nyt-sues-elon-musks-spacex-grok-copyright"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 0
      }
    },
    {
      "id": "n3",
      "secao": "Destaques",
      "titulo": "Blue Origin capta mais de US$ 10 bilhões em sua primeira rodada externa",
      "linhaFina": "Rodada liderada por Coatue e Bezos avalia a empresa acima de US$ 140 bilhões e acelera o New Glenn.",
      "texto": "Depois de mais de duas décadas bancada por Jeff Bezos, a empresa espacial anunciou uma rodada de mais de US$ 10 bilhões que a avalia acima de US$ 140 bilhões. A captação foi liderada pela Coatue e pelo próprio Bezos e teve participação de fundos como Fidelity, Goldman Sachs e Khosla Ventures, além de Amazon, Nvidia e OpenAI. O dinheiro vai acelerar a produção e a frequência de lançamentos do foguete New Glenn, que explodiu durante testes em maio deste ano.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/07/bezos-blue-origin-raises-10b-from-a-whos-who-of-silicon-valley-and-wall-street/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 0,
        "risco": 0
      }
    },
    {
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Fortra revoga todas as licenças do Cobalt Strike após ataque \"conduzido por IA\"",
      "linhaFina": "Servidor de downloads saiu do ar; versão 4.13.1 com novas chaves deve chegar aos clientes até o fim da semana.",
      "texto": "A Fortra tirou do ar o servidor de downloads do Cobalt Strike, ferramenta de simulação de ataques usada por equipes de segurança, e invalidou todas as chaves de licença depois do que chamou de \"evento de cibersegurança conduzido por IA\". A empresa também desligou serviços externos de outros produtos, como Brand Protection e Cloud Email Protection, e diz não haver indício de que dados de clientes ou os pacotes de instalação tenham sido comprometidos. Uma versão 4.13.1, que recusa as licenças antigas, deve sair com novas chaves para todos os clientes até o fim da semana; a empresa não detalhou como a IA foi usada no ataque.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/fortra-revokes-all-cobalt-strike-license-keys-after-cyberattack/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 3
      }
    },
    {
      "id": "n5",
      "secao": "Destaques",
      "titulo": "Correios da Austrália confirmam vazamento de dados de 5 milhões de clientes",
      "linhaFina": "Invasores levaram nomes, endereços e e-mails; dados de 335 mil funcionários, incluindo salários, também foram expostos.",
      "texto": "A Australia Post informou que detectou o ataque na sexta-feira e que os invasores levaram nomes, endereços e e-mails de cerca de 5 milhões de clientes. Também foram expostos dados de 335 mil funcionários atuais e antigos, incluindo telefone, data de nascimento, salário e fundo de previdência. A empresa diz que não houve acesso a dados bancários nem a documentos de identidade, que as operações não foram afetadas e que já notificou o órgão australiano de proteção de dados.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/australia-post-discloses-data-breach-affecting-5-million-customers/"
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
      "id": "n6",
      "secao": "Destaques",
      "titulo": "CEO da Allstate diz que apagão tecnológico de semanas foi intencional",
      "linhaFina": "Em vídeo verificado pelo TechCrunch, Tom Wilson chamou a pane iniciada em 23 de novembro de necessária.",
      "texto": "A seguradora americana enfrenta desde 23 de novembro uma pane que atrapalhou suas operações por mais de uma semana. Em um podcast interno para corretores, cujo vídeo o TechCrunch obteve e verificou, o CEO Tom Wilson afirmou que o desligamento dos sistemas foi \"necessário\" e feito \"intencionalmente\", como parte dos planos de resiliência. Ele não explicou o que motivou a medida nem se a empresa sofreu um ciberataque, o que irritou os agentes que pedem mais transparência.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/07/allstate-ceo-says-widespread-tech-outage-was-necessary-and-done-intentionally/"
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
      "id": "n7",
      "secao": "Inteligência artificial",
      "titulo": "Empresas chinesas de IA recuam na abertura de modelos por risco à criptografia",
      "linhaFina": "MiniMax adiou a divulgação dos parâmetros do modelo e restringiu capacidades do novo M4 a parceiros.",
      "texto": "Segundo o South China Morning Post, a startup MiniMax adiou a divulgação dos parâmetros do seu modelo mais recente por temer que ele ajude a quebrar sistemas de criptografia. No fim de novembro, a empresa disse que testes com seu modelo interno mais avançado comprometeram vários algoritmos submetidos ao NIST, embora nenhum dos que o instituto selecionou como padrão. O novo modelo M4 foi lançado na quinta-feira, mas algumas capacidades ficaram restritas a parceiros, estratégia parecida com a de OpenAI, Anthropic e Google. A mudança contraria a tradição chinesa de modelos abertos.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/12/08/inteligencia-artificial/empresas-chinesas-recuam-na-abertura-de-modelos-avancados-de-ia/"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n8",
      "secao": "Inteligência artificial",
      "titulo": "OpenAI pede arquivamento de ações sobre tiroteio em escola no Canadá",
      "linhaFina": "Empresa diz não ter obrigação de avisar a polícia sobre as conversas da atiradora de Tumbler Ridge.",
      "texto": "Em documentos judiciais tornados públicos sem tarjas nesta segunda-feira, a OpenAI argumenta que não tinha obrigação legal de avisar a polícia sobre as conversas da atiradora de Tumbler Ridge com o ChatGPT. O ataque, em 10 de fevereiro, deixou oito mortos. A divulgação ocorre dias depois de a juíza Jacqueline Corley negar o pedido para manter sob sigilo os trechos dos processos com os registros do chatbot. O caso testa se empresas de IA têm dever de cuidado com usuários e com terceiros.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/07/openai-moves-to-dismiss-school-shooting-lawsuits-after-judge-rejects-bid-to-seal-chatgpt-conversations/"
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
      "id": "n9",
      "secao": "Inteligência artificial",
      "titulo": "Suno cria selo para separar música feita só por IA da que tem participação humana",
      "linhaFina": "Faixas de um único comando seriam marcadas como IA; vários comandos contariam como participação humana.",
      "texto": "O CEO da Suno, Mikey Shulman, disse concordar com a decisão do YouTube de desmonetizar faixas geradas inteiramente por IA e propôs que músicas criadas com um único comando sejam identificadas como tal. Pela regra da empresa, qualquer faixa feita com vários comandos contaria como tendo envolvimento humano, mesmo que o som seja todo gerado pela IA, critério que deve gerar debate. A Suno afirma que mais de 80% das faixas da plataforma usam o modo personalizado, em que o usuário define letra e estilo.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/07/suno-wants-to-redefine-what-counts-as-ai-generated-music-with-new-label/"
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
      "secao": "Segurança e privacidade",
      "titulo": "Woolworths tira site e compras online do ar após novo ataque",
      "linhaFina": "Site, compras online e Everyday Rewards saíram do ar; semana passada, base com 14 milhões de clientes foi acessada.",
      "texto": "A maior rede de supermercados da Austrália desligou o site, as compras online e o programa de fidelidade Everyday Rewards, também na Nova Zelândia, depois de detectar outro incidente de segurança. Na semana passada, a empresa já havia admitido que invasores acessaram uma base com dados de até 14 milhões de clientes. As lojas físicas seguem funcionando, e a investigação conta com a agência de inteligência de sinais do governo australiano.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/woolworths-shuts-down-website-online-shopping-after-new-breach/"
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
      "id": "n11",
      "secao": "Segurança e privacidade",
      "titulo": "Nuvem sul-coreana NHN Cloud é invadida por falhas em drivers da Nvidia",
      "linhaFina": "Invasores escaparam de contêineres na região de Gwangju; nuvem tem mais de 7.200 clientes, incluindo o Banco da Coreia.",
      "texto": "A NHN Cloud, que tem mais de 7.200 clientes, entre eles o Banco da Coreia e a Coupang, confirmou que invasores exploraram vulnerabilidades em drivers de GPU da Nvidia para escapar de contêineres na região de Gwangju e instalar malware. A primeira tentativa foi registrada em 29 de novembro; a empresa achou sinais de comunicação externa em instâncias de clientes no hipervisor afetado, mas ainda não confirmou vazamento de dados pessoais. O caso mostra o risco de ambientes de GPU compartilhados, cada vez mais comuns com a demanda por IA.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/hackers-exploit-nvidia-driver-flaws-in-nhn-cloud-hypervisor-breach/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 2
      }
    },
    {
      "id": "n12",
      "secao": "Segurança e privacidade",
      "titulo": "Falha no Linux desde 2017 deixa usuário comum sequestrar portas TCP",
      "linhaFina": "Usuário sem privilégios toma porta em uso e recebe o tráfego; há prova de conceito e a saída é atualizar.",
      "texto": "A vulnerabilidade CVE-2026-143532, de gravidade alta (CVSS 7,8), permite que um usuário ou processo sem privilégios tome uma porta TCP em uso por outro programa e receba todo o seu tráfego, em qualquer configuração. O defeito nasceu de uma otimização incluída no kernel 4.11 e já está corrigido nas versões estáveis 6.1.194, 6.6.164, 6.12.121, 6.18.67 e 7.3.8. Há prova de conceito pública e não existe mitigação geral sem efeitos colaterais, por isso a recomendação é atualizar o kernel.",
      "fonte": {
        "nome": "oss-security",
        "url": "https://www.openwall.com/lists/oss-security/2026/12/07/3"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 3
      }
    },
    {
      "id": "n13",
      "secao": "Segurança e privacidade",
      "titulo": "Centenas de repositórios falsos no GitHub espalham malware que rouba dados",
      "linhaFina": "Repositórios imitam ChatGPT, Zoom e Docker Desktop e induzem vítimas a colar comandos do PowerShell.",
      "texto": "Criminosos criaram 214 contas no GitHub em 39 minutos e publicaram 215 repositórios que imitam programas como ChatGPT, Zoom, Docker Desktop e AutoCAD, com estrelas infladas, segundo o pesquisador MAT Armel. Os repositórios levam a páginas falsas que induzem a vítima a colar comandos do PowerShell, técnica conhecida como ClickFix, para instalar programas que roubam informações. O GitHub removeu quase todos, mas outras 270 contas surgiram no fim de novembro, com 267 repositórios ainda no ar no momento da análise.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/hackers-flood-github-with-fake-windows-apps-in-clickfix-attacks/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 2
      }
    },
    {
      "id": "n14",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Copilot próprio do Power BI começa a sair de cena a partir de hoje",
      "linhaFina": "Microsoft Copilot vira padrão no Power BI e no Fabric; aposentadoria do Copilot independente vem em 15 de janeiro.",
      "texto": "A partir de 8 de dezembro, o Microsoft Copilot passa a vir ativado por padrão no Power BI e no Fabric, enquanto o Copilot independente do Power BI passa a vir desativado; escolhas já feitas por administradores são mantidas. A documentação da Microsoft marca para 15 de janeiro de 2027 a aposentadoria do Copilot independente na página inicial, no Teams e no celular, além do Copilot dentro de aplicativos de workspace. O Copilot dentro dos relatórios e na visualização de consultas DAX continua disponível, e a prévia do novo assistente foi ampliada para quem não tem licença Copilot Premium.",
      "fonte": {
        "nome": "Microsoft Learn",
        "url": "https://learn.microsoft.com/en-us/fabric/iq/connectors/copilot-power-bi-fabric"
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
      "id": "n15",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Android 18 ganha primeiro beta com foco em economia de memória RAM",
      "linhaFina": "Ajustes miram celulares de 4 GB e 8 GB; betas passam a sair a cada duas semanas até fevereiro.",
      "texto": "O Google liberou a primeira versão de testes do Android 18, com ajustes para aproveitar melhor a memória de celulares com 4 GB e 8 GB, reflexo da escassez e da alta de preço dos chips de memória. O calendário também muda: os betas passam a sair a cada duas semanas, em vez de mensalmente, até fevereiro de 2027, quando começa a fase de estabilização. O início dos testes antes da virada do ano é incomum; o primeiro beta do Android 17 só saiu em fevereiro.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/apps/android-18-ganha-primeiro-beta-e-foca-em-melhorias-no-consumo-de-memoria-ram/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 0
      }
    },
    {
      "id": "n16",
      "secao": "Mercado e empresas",
      "titulo": "Acordo sigiloso da Nvidia com a China volta ao centro das suspeitas de burla a exportações",
      "linhaFina": "Cláusulas exigidas na compra da Mellanox são ligadas ao uso de InfiniBand pela DeepSeek; Nvidia não comentou.",
      "texto": "Para aprovar a compra da israelense Mellanox em 2019, reguladores chineses exigiram da Nvidia cláusulas não públicas, entre elas a de que a tecnologia de rede InfiniBand não seria transferida para os EUA, onde poderia sofrer restrições de exportação. Reportagem da CBS, retomada pelo TechCrunch, liga esse acordo ao uso de placas InfiniBand pela DeepSeek para compensar as limitações dos chips H800 no treino do modelo V3. A Nvidia não comentou; Jensen Huang chamou o acerto no Congresso de \"acordo não público\", e não secreto.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/07/nvidias-secret-deal-with-beijing-regulators-helped-chinese-ai-labs-catch-up/"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n17",
      "secao": "Mercado e empresas",
      "titulo": "Acionista processa conselho da Nvidia por manter Jensen Huang como CEO",
      "linhaFina": "Ação em Delaware acusa Huang de esconder relação com ex-dirigente de empresa investigada por desviar chips à China.",
      "texto": "Rob Jennis, administrador de um fundo que tem ações da Nvidia, entrou com ação no Tribunal de Chancelaria de Delaware alegando que o conselho violou seus deveres fiduciários ao reconduzir Huang ao comando. O processo acusa o executivo de esconder o relacionamento com Alice Huang, ex-dirigente da Megaspeed, empresa de Singapura investigada nos EUA por suspeita de desviar chips da Nvidia para a China. Para o acionista, a empresa depende da confiança do governo americano, e a permanência de Huang prejudica essa relação.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/12/08/pro/acionista-processa-conselho-da-nvidia-por-reconduzir-jensen-huang/"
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
      "id": "n18",
      "secao": "Mercado e empresas",
      "titulo": "Amazon testa em Austin robô de entrega que sobe degraus",
      "linhaFina": "Robôs da RIVR saem da van com rodas e pernas articuladas; testes em Austin têm supervisão de funcionários.",
      "texto": "A Amazon começou a testar nas ruas de Austin, no Texas, robôs que viajam na van e levam o pacote até a porta, usando rodas no plano e quatro pernas articuladas para vencer degraus e meios-fios. A tecnologia vem da suíça RIVR, comprada em março, e os testes têm supervisão de funcionários; um consultor filmou uma pessoa guiando o robô por controle remoto. A empresa não informou quantas máquinas usa nem quanto do percurso elas fazem sozinhas.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/amazon-testa-robo-de-entrega-que-sobe-degraus/"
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
      "titulo": "Mercado Pago lança cartão para compras no exterior com dólar digital sem IOF",
      "linhaFina": "Cartão Global usa Meli Dólar comprado sem IOF; comunicado não esclarece se há IOF no pagamento.",
      "texto": "O Cartão Global, lançado nesta segunda-feira, permite pagar compras internacionais com saldo em Meli Dólar, criptomoeda do grupo Mercado Livre atrelada ao dólar, usando o cartão que o cliente já tem. A compra da moeda pelo aplicativo é isenta de IOF e a empresa promete não cobrar tarifas de conversão, mas o comunicado não esclarece se há IOF no momento do pagamento. A comparação de custo com concorrentes, favorável ao Mercado Pago, é da própria empresa.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/mercado-pago-libera-dolar-digital-sem-iof-para-usar-no-cartao/"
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
      "id": "n20",
      "secao": "Boas notícias",
      "titulo": "WhatsApp lança alerta de golpe para mensagens de números desconhecidos",
      "linhaFina": "Recurso opcional pausa conversas suspeitas com análise feita no próprio celular; liberação começa por países de língua inglesa.",
      "texto": "O novo recurso opcional pausa a conversa quando identifica sinais de fraude, como promessas de dinheiro fácil ou cobranças falsas de encomendas, e mostra de onde o remetente está enviando mensagens e se há grupos em comum. A análise usa IA, mas roda no próprio celular, preservando a criptografia de ponta a ponta. A liberação é gradual e começa por países de língua inglesa, com outros idiomas previstos para o próximo ano; no Brasil, a Febraban aponta o golpe do WhatsApp como o segundo tipo de fraude mais comum.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/12/08/internet-e-redes-sociais/whatsapp-cria-alerta-de-golpe-para-avisar-sobre-numero-estranho/"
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
      "id": "n21",
      "secao": "Boas notícias",
      "titulo": "Instagram vai avisar pais quando adolescentes interagirem com possíveis golpistas de sextorsão",
      "linhaFina": "Responsáveis que supervisionam o perfil receberão o alerta e orientações; Meta diz ter removido 1,8 milhão de contas.",
      "texto": "A Meta anunciou que, sempre que um adolescente receber um aviso de segurança ao seguir ou conversar com uma conta parecida com as de golpistas de extorsão sexual, o responsável que supervisiona o perfil também será alertado, com orientações de como agir. A medida soma-se à remoção de mais de 1,8 milhão de contas suspeitas ligadas à Nigéria e à Costa do Marfim nos últimos três meses, segundo a empresa. Os números são da Meta e não foram verificados de forma independente.",
      "fonte": {
        "nome": "Meta",
        "url": "https://about.fb.com/news/2026/12/meta-continues-fight-against-sextortion-educating-teens-and-empowering-parents/"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "id": "n22",
      "secao": "Boas notícias",
      "titulo": "Califórnia obriga operadoras a publicar mapas reais de sinal de celular",
      "linhaFina": "Regra aprovada por 5 a 0 só vale a partir de 2028 e enfrenta oposição das grandes operadoras.",
      "texto": "A agência reguladora de telecomunicações da Califórnia aprovou por 5 a 0 uma regra que exige mapas detalhados mostrando onde o cliente pode esperar sinal confiável dentro de casa, no carro e ao ar livre. A norma só vale a partir de janeiro de 2028 e enfrenta oposição de AT&T, Verizon, T-Mobile e da associação do setor, o que torna provável uma disputa judicial.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/tech-policy/2026/12/california-orders-wireless-carriers-to-publish-accurate-signal-strength-maps/"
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
      "id": "n23",
      "secao": "Más notícias e riscos",
      "titulo": "Corsair suspende venda de water coolers Nautilus II por risco de vazamento",
      "linhaFina": "Vedação da bomba falha em cerca de 1 a cada 2.000 unidades; troca antecipada é gratuita.",
      "texto": "A fabricante parou os envios da linha de refrigeração líquida Nautilus II depois de confirmar vazamento de fluido em cerca de 1 a cada 2.000 unidades, causado por uma vedação no bloco da bomba. O gotejamento pode danificar placa-mãe e placa de vídeo; a empresa abriu um programa global de troca antecipada e gratuita e promete cobrir componentes danificados após análise. A primeira geração do Nautilus e outros modelos não são afetados, segundo a Corsair.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/hardware/corsair-interrompe-venda-de-water-coolers-por-risco-de-vazamento-de-liquido/"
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
      "id": "n24",
      "secao": "Tendências",
      "titulo": "Desligar sistemas \"por precaução\" vira resposta comum diante de ameaças ligadas à IA",
      "linhaFina": "AARP bloqueou acesso de membros sem previsão de volta; Fortra e Allstate também explicaram pouco suas medidas.",
      "texto": "A AARP, entidade americana de pessoas com mais de 50 anos, admitiu ter tirado sistemas do ar deliberadamente para reforçar proteções \"diante das rápidas mudanças da IA\", o que bloqueou o acesso de membros às contas, sem previsão de volta. O caso se soma ao da Fortra, que atribui a invasão do Cobalt Strike a um ataque conduzido por IA, e ao da Allstate, cujo CEO chamou de intencional o apagão de semanas. Em comum, as organizações explicam pouco o que motivou as medidas.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/aarp-takes-systems-offline-over-ai-related-security-concerns/"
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
      "id": "n25",
      "secao": "Tendências",
      "titulo": "Susto com a criptografia expõe falha de comunicação entre IA, governo e público",
      "linhaFina": "Pesquisa modesta da Anthropic gerou boatos e alertas desencontrados; OpenAI e Anthropic anteciparam migrações para 2027.",
      "texto": "Em análise, a MIT Technology Review descreve como a pesquisa da Anthropic sobre criptografia baseada em reticulados, de resultados modestos, gerou boatos antes de ser publicada, seguidos de alertas desencontrados de agências americanas, de Elon Musk e do CEO da Cloudflare. Depois, OpenAI e Anthropic anunciaram juntas ter achado fraquezas em parte da criptografia da internet, sem ameaça imediata, e anteciparam suas migrações para o início de 2027. Para o professor Vinod Vaikuntanathan, do MIT, a área avança rápido, mas o público está cada vez menos capaz de separar o alarmante do inofensivo.",
      "fonte": {
        "nome": "MIT Technology Review",
        "url": "https://www.technologyreview.com/2026/12/07/1151431/ais-cryptography-scare-exposed-a-communication-problem-that-isnt-going-away/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n26",
      "secao": "Tendências",
      "titulo": "Setor de data centers adota compromissos obrigatórios após derrota nas eleições",
      "linhaFina": "Membros como Meta, Amazon, Google e Microsoft terão de divulgar consumo de água e garantir a própria energia.",
      "texto": "A Data Center Coalition, maior associação do setor nos EUA, com Meta, Amazon, Google e Microsoft entre os membros, aprovou seis padrões que todas as associadas terão de seguir. Entre eles estão divulgar o consumo anual de água, não exigir acordos de confidencialidade de autoridades locais, reduzir ruído, trânsito e iluminação e garantir a própria energia. A medida vem depois das eleições de meio de mandato, em que candidatos contrários a data centers venceram disputas pelo país.",
      "fonte": {
        "nome": "Wired",
        "url": "https://www.wired.com/story/data-center-industry-promises-water-energy/"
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
      "id": "n27",
      "secao": "Para ficar de olho",
      "titulo": "Hugging Face troca chaves de SSH e adota criptografia pós-quântica nesta quarta",
      "linhaFina": "Troca das chaves de host ocorre na quarta, às 6h; quem usa Git por SSH precisa atualizar o known_hosts.",
      "texto": "Na quarta-feira (9), às 6h de Brasília, a Hugging Face troca as chaves de host de hf.co, ssh.hf.space e ssh.hf.jobs, que passam a incluir uma chave pós-quântica, e deixa de aceitar assinaturas RSA com SHA-1. Quem usa Git por SSH terá de atualizar o arquivo known_hosts, e scripts de CI podem falhar se não forem ajustados; chaves DSA já não são aceitas. A empresa cita o anúncio de OpenAI e Anthropic sobre fraquezas na criptografia atual como motivo para antecipar a mudança.",
      "fonte": {
        "nome": "Hugging Face",
        "url": "https://huggingface.co/blog/ssh-post-quantum"
      },
      "selo": "confirmado",
      "tom": "neutra",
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
      "id": "n28",
      "secao": "Para ficar de olho",
      "titulo": "Matemático afirma ter provado a conjectura ABC",
      "linhaFina": "Post de Alpöge no X fala também na conjectura de Vojta; alegação ainda não foi revisada por especialistas.",
      "texto": "Um post do matemático Alpöge na rede X, que chegou à primeira página do Hacker News, afirma ter provas para a conjectura ABC, a de Vojta e outros problemas importantes da teoria dos números. É um alerta ainda sem detalhes: a alegação não foi revisada por outros especialistas.",
      "fonte": {
        "nome": "Hacker News",
        "url": "https://news.ycombinator.com/item?id=50802204"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 0,
        "relevancia": 0,
        "risco": 0
      }
    }
  ]
};

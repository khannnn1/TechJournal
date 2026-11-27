window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-11-27"] = {
  "data": "2026-11-27",
  "numero": 23,
  "resumo": "O dia foi de invasões em grandes alvos: a nuvem Cloud One da Força Aérea dos EUA, o ambiente de GitHub da SAP e sistemas do governo britânico. No mercado de chips, a Nvidia suspendeu envios de servidores ao Sudeste Asiático e documentos judiciais mostram a pressão do governo Trump para ficar com 10% da Intel. A Black Friday tomou conta dos sites, mas a falta de memória continua encarecendo celulares e HDs, e a Counterpoint prevê queda recorde nas vendas de smartphones.",
  "boas": 3,
  "neutras": 15,
  "mas": 9,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "Hackers invadem a Cloud One, principal nuvem da Força Aérea dos EUA",
      "linhaFina": "Invasores chegaram ao plano de controle da plataforma; correções foram bloqueadas e o Cyber Command foi acionado.",
      "texto": "Segundo cinco fontes ouvidas pela Reuters e republicadas pela Sky News, invasores chegaram ao plano de controle da Cloud One, plataforma que reúne recursos de Microsoft, Amazon, Oracle e Alphabet e hospeda sistemas de pessoal, logística e comando aéreo. A invasão foi descoberta no último mês, durante uma atualização, e obrigou a bloquear correções nos aplicativos e a retirar direitos de administrador de alguns usuários. Não se sabe quem está por trás nem se houve roubo de dados; a Força Aérea não comenta e o Cyber Command foi acionado.",
      "fonte": {
        "nome": "Sky News",
        "url": "https://news.sky.com/story/us-air-forces-cloud-computing-platform-hacked-13617163"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 1,
        "risco": 2
      }
    },
    {
      "id": "n2",
      "secao": "Destaques",
      "titulo": "SAP confirma incidente de segurança depois de atividade suspeita no GitHub",
      "linhaFina": "Segundo a Der Spiegel, tokens roubados permitiram copiar e alterar código-fonte; SAP não vê acesso a dados de clientes.",
      "texto": "A SAP disse ao BleepingComputer que detectou atividade suspeita em seu ambiente de TI e tomou medidas urgentes, mas que até agora não há sinal de acesso a dados de clientes. A revista Der Spiegel, com base em um memorando interno, afirma que os invasores roubaram tokens de funcionários e usaram esse acesso para copiar e alterar código-fonte da empresa no GitHub. A SAP não explicou se clientes que baixam código dos seus repositórios precisam tomar alguma providência, o que preocupa pelo risco de ataque à cadeia de suprimentos.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/sap-confirms-security-incident-after-suspicious-github-activity/"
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
      "titulo": "Drupal alerta para segunda falha de tomada de sites já explorada em ataques",
      "linhaFina": "Falha já explorada permite sequestrar sites com instalador exposto; atualize e bloqueie /core/install.php.",
      "texto": "O time de segurança do Drupal publicou o aviso SA-CORE-2026-019 (CVE-2026-136716), que fecha brechas deixadas pela correção da semana anterior e também permite sequestrar sites com o instalador acessível. A falha já está sendo explorada, e o projeto avisa que qualquer site que tenha deixado o instalador exposto pode ter sido comprometido. A orientação é atualizar para as versões 10.6.23, 11.3.23 ou 11.4.14, bloquear o acesso a /core/install.php e revisar a conta \"user 1\".",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/drupal-warns-of-new-access-bypass-flaw-exploited-in-attacks/"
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
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Nvidia suspende envios de servidores para quatro países do Sudeste Asiático",
      "linhaFina": "Envios a Malásia, Singapura, Tailândia e Indonésia param enquanto a Nvidia revisa o cumprimento das regras de exportação.",
      "texto": "De acordo com o Wall Street Journal, citado pelo TechCrunch, a Nvidia pediu a parceiros como Dell e Super Micro que parem, por prazo indefinido, de enviar servidores para Malásia, Singapura, Tailândia e Indonésia enquanto avalia se os parceiros locais cumprem as regras de exportação dos EUA. Data centers nesses países vinham sendo usados por empresas chinesas para acessar chips da Nvidia remotamente, brecha fechada pelo Departamento de Comércio neste mês. A Nvidia não se pronunciou no texto.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/26/nvidia-hits-pause-on-chip-shipments-to-southeast-asia/"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n5",
      "secao": "Destaques",
      "titulo": "Documentos de processo mostram como o governo Trump pressionou a Intel a ceder 10%",
      "linhaFina": "Notas reveladas em processo mostram que recusar teria consequências imprevisíveis; o conselho cedeu a fatia sem pagamento.",
      "texto": "Reportagem da Wired, republicada pela Ars Technica, detalha notas internas reveladas em um processo de acionista: em agosto de 2025, um advogado do Departamento de Comércio disse ao diretor financeiro da Intel que aquilo \"não era uma negociação\" e que recusar a oferta teria consequências imprevisíveis. Dias depois, o conselho entregou a participação ao governo sem receber pagamento. O caso ganha peso depois de Trump afirmar nesta semana que convenceu o conselho da Nvidia a recontratar Jensen Huang.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/tech-policy/2026/11/intel-faced-a-choice-give-trump-10-or-face-the-consequences/"
      },
      "selo": "confirmado",
      "tom": "ma",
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
      "id": "n6",
      "secao": "Destaques",
      "titulo": "Departamento de Trabalho e Pensões do Reino Unido tira serviços do ar após incidente cibernético",
      "linhaFina": "Órgão de aposentadorias e benefícios investiga o ataque com o Centro Nacional de Segurança Cibernética.",
      "texto": "O órgão britânico responsável por aposentadorias e benefícios informou nesta sexta-feira (27) que identificou um \"incidente cibernético\" e retirou alguns serviços do ar por precaução. Em comunicado, disse que trabalha com o Centro Nacional de Segurança Cibernética para investigar e restabelecer os sistemas. A natureza do ataque e os serviços afetados ainda não foram divulgados; o caso se soma a uma série de ataques recentes contra instituições e empresas britânicas.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/11/27/seguranca/de-metro-a-orgao-de-pensoes-reino-unido-enfrenta-onda-de-ataques-ciberneticos/"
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
      "id": "n7",
      "secao": "Inteligência artificial",
      "titulo": "ChatGPT para Android se prepara para fazer ligações, enviar SMS e ler a tela",
      "linhaFina": "Código da versão 1.2026.328 traz permissões para chamadas, SMS e contatos; a OpenAI não anunciou os recursos.",
      "texto": "O site Android Authority encontrou no código da versão 1.2026.328 do app referências a permissões para fazer chamadas, ler e enviar SMS, consultar contatos, controlar música e interpretar o que aparece na tela. Também há indícios de que os agentes Dots poderão funcionar como assistente padrão do Android, inclusive com o celular bloqueado. A OpenAI não anunciou os recursos, e nada garante que eles cheguem ao público, mas o movimento mira diretamente o espaço do Gemini.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/inteligencia-artificial/chatgpt-quer-tomar-vaga-do-gemini-no-android-fazendo-ligacoes-e-lendo-a-tela/"
      },
      "selo": "rumor",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 0,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n8",
      "secao": "Inteligência artificial",
      "titulo": "Agente de IA faz a primeira compra sem cartão no Reino Unido",
      "linhaFina": "Piloto da Papa John's com TrueLayer e Lloyds pagou direto da conta bancária, com teto de gasto fixo.",
      "texto": "Dentro do ambiente de testes regulado pela FCA, um agente de IA da Papa John's pagou um pedido de pizzas direto da conta bancária de um cliente, sem número de cartão nem senha, com a TrueLayer e o Lloyds. O agente operou com um mandato fixo, com teto de gasto por transação e por mês. As empresas apresentam o teste como o primeiro passo para compras feitas por agentes em nome dos consumidores; por enquanto, trata-se de um piloto.",
      "fonte": {
        "nome": "The Guardian",
        "url": "https://www.theguardian.com/business/2026/nov/27/ai-agent-cardless-transaction-pizza-papa-john-uk-fca-truelayer"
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
      "secao": "Inteligência artificial",
      "titulo": "Kimi lança programa que dá até US$ 20 mil em créditos de API a cientistas",
      "linhaFina": "Moonshot AI oferece cerca de 7 bilhões de tokens por pesquisador; inscrições da primeira turma vão até 8 de dezembro.",
      "texto": "A Moonshot AI abriu o Kimi for Science, que vai oferecer até US$ 20 mil em créditos (cerca de 7 bilhões de tokens) a pesquisadores de ciências naturais, engenharia e áreas afins, além de suporte técnico e acesso antecipado a modelos. As inscrições da primeira turma vão até 8 de dezembro. É mais um laboratório de IA disputando a comunidade científica como vitrine de uso.",
      "fonte": {
        "nome": "Kimi",
        "url": "https://www.kimi.ai/news/kimi-for-science-program"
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
      "titulo": "Hugging Face gera vídeos com som no chip Trainium3 da AWS",
      "linhaFina": "Clipes de 10 segundos com áudio saíram em 22 a 23 segundos; os números são da própria equipe.",
      "texto": "Em post no blog oficial, a equipe da Hugging Face conta que rodou o modelo aberto LTX-2.5, da Lightricks, em uma máquina Trainium3 e gerou clipes de 10 segundos com áudio em 22 a 23 segundos, usando metade da máquina. Os autores dizem ter igualado a API da própria LTX; os números são da equipe e não foram verificados de forma independente. O teste mostra a AWS tentando tornar seus chips uma alternativa viável às GPUs da Nvidia para IA generativa.",
      "fonte": {
        "nome": "Hugging Face",
        "url": "https://huggingface.co/blog/video-trainium3"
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
      "titulo": "Malware Remus rouba e-mails do Gmail com extensão falsa de \"Google Sheets\"",
      "linhaFina": "Suposto zero-day é extensão maliciosa do Chrome que lê e-mails de até dez contas e resiste à troca de senha.",
      "texto": "Pesquisadores da GenDigital e da Invoke RE mostraram que o suposto \"zero-day do Gmail\" anunciado pelos criadores do infostealer Remus é, na verdade, uma extensão maliciosa instalada no Chrome da vítima. Ela se passa pelo Google Sheets, ativa o modo de desenvolvedor e baixa a cada minuto os e-mails não lidos de até dez contas, sobrevivendo a trocas de senha. A recomendação é conferir chrome://extensions e desconfiar do modo de desenvolvedor ligado sem motivo.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/remus-malware-steals-gmail-messages-via-fake-google-sheets-extension/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 2
      }
    },
    {
      "id": "n12",
      "secao": "Segurança e privacidade",
      "titulo": "PF deflagra operação em Minas contra rede que vazava senhas de sistemas do governo",
      "linhaFina": "Operação Revelatio investiga grupo que compartilhava credenciais da administração pública em grupos fechados e na dark web.",
      "texto": "A Polícia Federal cumpriu mandado em Coronel Fabriciano (MG) na Operação Revelatio, que investiga um grupo que compartilhava credenciais de sistemas da administração pública em grupos fechados e na dark web. Segundo a PF, a investigação também encontrou indícios de racismo e apologia ao nazismo nesses ambientes. O caso reforça como senhas vazadas de servidores viraram mercadoria no crime digital brasileiro.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/11/27/seguranca/pf-faz-operacao-em-mg-contra-vazamento-de-senhas-do-governo/"
      },
      "selo": "confirmado",
      "tom": "neutra",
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
      "id": "n13",
      "secao": "Segurança e privacidade",
      "titulo": "Microsoft solta hotpatch de emergência para travamentos do Windows Server 2025",
      "linhaFina": "A KB5138318 corrige telas azuis 0x139 causadas pelo hotpatch de novembro; instala sozinha e dispensa reinício.",
      "texto": "A atualização fora de ciclo KB5138318 corrige telas azuis com erro 0x139 que surgiram depois do hotpatch de segurança de novembro em servidores com anúncio de roteador IPv6 ativado. A correção é instalada automaticamente e não exige reinício. Os hotpatches deste mês também causaram falhas de instalação de aplicativos e de impressão no Windows 11.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/microsoft/new-out-of-band-oob-emergency-hotpatch-fixes-windows-server-2025-crashes/"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "id": "n14",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Windows Server 2028 não terá mais o WSUS",
      "linhaFina": "Ferramenta usada desde 2005 segue nas versões anteriores; a Microsoft empurra clientes para Autopatch, Intune e Azure.",
      "texto": "A Microsoft atualizou sua documentação para confirmar que a próxima versão do Windows Server remove por completo a função WSUS, ferramenta usada desde 2005 para distribuir atualizações em redes corporativas. O WSUS segue suportado nas versões anteriores, como o Windows Server 2025, durante o ciclo de vida delas. A empresa empurra os clientes para Autopatch, Intune e Azure Update Manager, mas diz que ainda vai apresentar soluções para ambientes desconectados.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/microsoft/microsoft-removes-wsus-server-role-in-windows-server-2028/"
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
      "id": "n15",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Microsoft diz ter reduzido em mais de 860 MB o uso de RAM no Windows 11",
      "linhaFina": "Otimizações em Defender, OneDrive e Microsoft 365 miram PCs de 8 e 16 GB; números são da empresa.",
      "texto": "Na Ignite 2026, o vice-presidente Ian LeGrow afirmou que otimizações nos próprios aplicativos e processos da Microsoft liberaram mais de 860 MB de memória: mais de 500 MB em serviços como Defender e OneDrive e cerca de 360 MB na suíte Microsoft 365. O foco são PCs com 8 GB e 16 GB, num momento em que a DRAM está cara. Os números são da empresa e não foram verificados de forma independente.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/software/microsoft-libera-quase-900-mb-de-ram-no-windows-11-apos-otimizar-apps-nativos/"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "id": "n16",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Navegador independente Ladybird entra em fase alfa",
      "linhaFina": "Motor próprio, fora de Chromium, WebKit e Gecko, ganha alfa para macOS e Linux, ainda sem garantias de segurança.",
      "texto": "O Ladybird, que tem motor próprio e não depende de Chromium, WebKit ou Gecko, liberou versões alfa para macOS em Apple Silicon e para Linux, com pacotes Flatpak, Ubuntu e Fedora. Nos testes do The Register, ele se mostrou mais estável do que o rótulo sugere, mas o projeto não dá garantias de segurança nesta fase. Se amadurecer, a web volta a ter um quarto motor de navegador competitivo.",
      "fonte": {
        "nome": "The Register",
        "url": "https://www.theregister.com/software/2026/11/26/indie-web-browser-ladybird-enters-alpha-testing/5311914"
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
      "id": "n17",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Linus Torvalds critica atualização \"gigante\" do ext4 na reta final do Linux 7.4",
      "linhaFina": "Pacote de 94 commits e 41 mil linhas chegou na fase rc5; para Torvalds, devia entrar na janela de integração.",
      "texto": "Torvalds reclamou publicamente de um pacote de 94 commits, com mais de 41 mil linhas em 68 arquivos, enviado por Theodore Ts'o, mantenedor do ext4, já na fase 7.4-rc5. Para ele, mudanças desse tamanho deveriam entrar na janela de integração, e não na etapa de testes; ele também mandou parar de achar que \"vocês — ou a IA\" não criam bugs ao corrigir algo. O lançamento final do kernel está previsto para 20 ou 27 de dezembro.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/linus-torvalds-fica-furioso-com-atualizacao-gigante-no-linux/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 0
      }
    },
    {
      "id": "n18",
      "secao": "Mercado e empresas",
      "titulo": "Counterpoint prevê queda recorde de 13,9% nas vendas de celulares em 2026",
      "linhaFina": "Escassez de memória pesa no custo dos aparelhos; no Brasil, os envios caíram 22% no terceiro trimestre.",
      "texto": "A consultoria projeta recuo global de 13,9% nas remessas de smartphones neste ano e mais 6% em 2027, puxado pela escassez de memória, que já representa 54% do custo de componentes de um aparelho básico. No Brasil, os envios caíram 22% no terceiro trimestre na comparação anual. Modelos premium resistem melhor, mas os baratos estão sumindo das prateleiras.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/vendas-de-celulares-devem-registrar-queda-recorde-em-2026/"
      },
      "selo": "confirmado",
      "tom": "ma",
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
      "id": "n19",
      "secao": "Mercado e empresas",
      "titulo": "WhatsApp vai vender eSIM com pacotes de dados para viagens",
      "linhaFina": "Pacotes de dados internacionais serão vendidos no app em países selecionados, ainda sem datas definidas.",
      "texto": "A Meta anunciou que usuários de \"países selecionados\" poderão comprar, dentro do próprio app, pacotes de dados internacionais em eSIM, com parceiros como Jio, Smart Axiata e Verizon, mantendo o número original. A empresa não informou datas nem quais países recebem o serviço primeiro. É mais um passo do WhatsApp para virar plataforma de serviços além da mensagem.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/whatsapp-anuncia-esim-com-pacotes-de-dados-para-viagens-internacionais/"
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
      "id": "n20",
      "secao": "Mercado e empresas",
      "titulo": "Preço de HDs mais que dobra em dois anos, mostra comparação de recibos",
      "linhaFina": "HD WD EasyStore de 20 TB passou de US$ 249,99 em 2024 para US$ 549,99 na Best Buy.",
      "texto": "Um autor de blog sobre servidores caseiros mostrou que o mesmo HD externo WD EasyStore de 20 TB que custava US$ 249,99 na Black Friday de 2024 sai agora por US$ 549,99 na Best Buy, ou US$ 27,50 por TB. O texto, muito debatido no Hacker News, é um levantamento pessoal, mas ilustra como a crise de memória e armazenamento chegou ao consumidor.",
      "fonte": {
        "nome": "blog.ktz.me",
        "url": "https://blog.ktz.me/black-friday-hard-drive-prices-are-messed-up/"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 1,
        "confirmacao": 1,
        "relevancia": 1,
        "risco": 1
      }
    },
    {
      "id": "n21",
      "secao": "Boas notícias",
      "titulo": "Pix vai filtrar mensagens ofensivas e facilitar devolução de transferências por engano",
      "linhaFina": "Pacote do Banco Central para 2027 prevê devolução de Pix por engano e análise de fraude em tempo real.",
      "texto": "O Banco Central anunciou um pacote de mudanças para 2027 que inclui bloquear conteúdo ofensivo ou ameaçador nas mensagens enviadas com o Pix e criar um mecanismo para recuperar dinheiro mandado por engano, algo que o MED atual só cobre em casos de fraude. Também está prevista uma análise de risco de fraude em tempo real para cada transação.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/pix-vai-filtrar-ofensas-e-facilitar-retorno-de-dinheiro-enviado-por-engano/"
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
      "id": "n22",
      "secao": "Boas notícias",
      "titulo": "Uber Assist chega a dez capitais brasileiras",
      "linhaFina": "Categoria para idosos e pessoas com deficiência tem ajuda do motorista e corridas agendadas pelo Uber Reserve.",
      "texto": "A Uber começou a liberar no Brasil uma categoria de viagens para idosos e pessoas com deficiência, em que o motorista ajuda no embarque, no desembarque e no manuseio de equipamentos. As corridas são agendadas pelo Uber Reserve e o serviço estreia em capitais como São Paulo, Rio de Janeiro, Brasília, Recife e Manaus.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/uber-assist-chega-ao-brasil-para-ajudar-passageiros-com-mobilidade-reduzida/"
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
      "secao": "Tendências",
      "titulo": "Preprint promete algoritmo subexponencial e determinístico para o logaritmo discreto",
      "linhaFina": "Trabalho da Universidade de Zhejiang ainda sem revisão por pares pode afetar ECDSA e Diffie-Hellman, se resistir.",
      "texto": "Pesquisadores da Universidade de Zhejiang publicaram no arquivo de preprints da IACR um trabalho que diz resolver o logaritmo discreto em corpos primos e em curvas elípticas em tempo subexponencial, sem aleatoriedade. O resultado depende de uma construção atribuída à OpenAI e ainda não passou por revisão por pares. Se resistir ao escrutínio, mexe na base de segurança de criptografias como ECDSA e Diffie-Hellman; por ora, é tema de debate na comunidade, com destaque no Hacker News.",
      "fonte": {
        "nome": "IACR ePrint",
        "url": "https://eprint.iacr.org/2026/3020"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 0,
        "relevancia": 2,
        "risco": 2
      }
    },
    {
      "id": "n24",
      "secao": "Tendências",
      "titulo": "Regras de verificação de idade em redes sociais entram em vigor em Nova York e na Califórnia em janeiro",
      "linhaFina": "Califórnia aplica as regras em 1º de janeiro e Nova York em 25; a EFF teme mais coleta de dados.",
      "texto": "A EFF lembra que três leis californianas passam a valer em 1º de janeiro de 2027 e que as regras do SAFE for Kids Act de Nova York começam em 25 de janeiro. A entidade, que se opõe às normas, argumenta que obrigar a checagem de idade força as plataformas a coletar ainda mais dados pessoais. Os dois estados somam uma fatia enorme dos usuários dos EUA, o que tende a mudar a experiência das redes para todos.",
      "fonte": {
        "nome": "EFF",
        "url": "https://www.eff.org/deeplinks/2026/11/new-york-and-california-age-gating-rules-go-effect-new-year"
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
      "id": "n25",
      "secao": "Tendências",
      "titulo": "Japoneses voltam ao papel e compram cadernos para anotar senhas",
      "linhaFina": "Redes como Hands e Daiso veem alta de até 50% nas vendas de cadernetas, inclusive entre jovens.",
      "texto": "Segundo reportagem do Nikkei citada pelo Tecnoblog, redes como Hands e Daiso registram mais procura por cadernetas de senhas, inclusive entre pessoas de 20 e 30 anos, com alta de 50% nas vendas de alguns modelos. O movimento reflete o medo de vazamentos e a dificuldade de lidar com dezenas de credenciais, num momento em que a indústria tenta popularizar passkeys.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/japoneses-recorrem-a-cadernos-para-anotar-senhas/"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 1,
      "criterios": {
        "impacto": 0,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 0,
        "risco": 0
      }
    },
    {
      "id": "n26",
      "secao": "Tendências",
      "titulo": "Chips fotônicos ganham espaço na tentativa de baratear a energia da IA",
      "linhaFina": "A alemã Q.ANT promete menos consumo e refrigeração ao lado das GPUs; a eficiência ainda precisa ser comprovada.",
      "texto": "Em entrevista à Wired, a alemã Q.ANT defende processadores que usam luz para fazer cálculos não lineares ao lado das GPUs, com menos consumo e menos necessidade de refrigeração. A promessa de eficiência vem da própria empresa e ainda precisa ser comprovada em escala. A aposta mostra como o custo de energia virou um gargalo central para data centers de IA.",
      "fonte": {
        "nome": "Wired",
        "url": "https://www.wired.com/story/a-new-breed-of-chip-runs-ai-models-using-waves-of-light/"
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
      "id": "n27",
      "secao": "Para ficar de olho",
      "titulo": "Incidente de segurança na sede da Marinha Real britânica",
      "linhaFina": "Sky News relata incidente na sede da Marinha Real, ainda sem detalhes sobre natureza ou impacto.",
      "texto": "A Sky News noticiou um incidente de segurança na sede da Royal Navy. É um alerta ainda sem detalhes sobre a natureza ou o impacto do caso.",
      "fonte": {
        "nome": "Sky News",
        "url": "https://news.sky.com/story/security-incident-reported-at-royal-navy-headquarters-13616806"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 0,
        "risco": 1
      }
    }
  ]
};

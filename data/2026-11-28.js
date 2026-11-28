window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-11-28"] = {
  "data": "2026-11-28",
  "numero": 24,
  "resumo": "O sábado pós-Black Friday teve poucas novidades nos grandes veículos, mas a segurança rendeu: invasão no gerenciador de senhas da pCloud, falha sem correção no Cacti e modelos com malware no Hugging Face. Na IA, o Guardian repercute o alerta de Scott Aaronson de que laboratórios guardariam descobertas capazes de abalar a criptografia; por enquanto é rumor, e nenhuma empresa anunciou nada. No mercado, a crise da memória continua: fabricantes cortam metas de celulares para 2027 enquanto a TrendForce vê os primeiros sinais de queda no preço da DDR4.",
  "boas": 2,
  "neutras": 8,
  "mas": 8,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "Scott Aaronson diz que laboratórios de IA guardam \"bombas\" para a criptografia",
      "linhaFina": "Ele diz ter várias fontes, mas nenhuma empresa anunciou resultado e a hipótese não foi verificada.",
      "texto": "O cientista da computação Scott Aaronson disse ao Guardian que há rumores consistentes de que modelos avançados de IA avançaram em problemas matemáticos ligados à criptografia que protege bancos, governos e e-mails. No blog, ele escreveu estar \"virtualmente certo\" disso com base em várias fontes, e outros pesquisadores, como Steven Murdoch (UCL) e Marcus du Sautoy, também comentaram o tema. Ainda não se sabe se a IA teria achado um atalho para quebrar a criptografia ou provado que esse atalho não existe. Nenhuma empresa anunciou resultado do tipo, e a hipótese não foi verificada.",
      "fonte": {
        "nome": "The Guardian",
        "url": "https://www.theguardian.com/technology/2026/nov/28/ai-artificial-intelligence-encryption-global-chaos"
      },
      "selo": "rumor",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 0,
        "relevancia": 3,
        "risco": 2
      }
    },
    {
      "id": "n2",
      "secao": "Destaques",
      "titulo": "pCloud confirma ataque ao gerenciador de senhas pCloud Pass",
      "linhaFina": "Empresa diz que o ataque foi contido e vazaram e-mails de poucos usuários, mas não diz se cofres foram copiados.",
      "texto": "Clientes de vários países receberam alertas de que um dispositivo desconhecido tinha se conectado às suas contas do pCloud Pass, até com autenticação em dois fatores ativada. A empresa confirmou o ataque, disse que ele foi contido e que vazaram e-mails de um pequeno número de usuários, com tentativas de login. Segundo a pCloud, os cofres têm criptografia no próprio aparelho e não foram comprometidos, e o armazenamento em nuvem não foi afetado. A empresa não informou se cofres criptografados foram copiados, o que permitiria tentar quebrá-los offline.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/pcloud-confirms-password-manager-hack-after-suspicious-login-alerts/"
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
      "id": "n3",
      "secao": "Destaques",
      "titulo": "Falha sem correção no Cacti permite executar comandos sem login",
      "linhaFina": "Exploit público com quatro requisições HTTP executa comandos no servidor; sem correção, desative a conta de convidado.",
      "texto": "Um pesquisador publicou no feriado de Ação de Graças um exploit, chamado 4HTTP2SHELL, para uma falha zero-day no Cacti, ferramenta de código aberto de monitoramento de redes. Com quatro requisições HTTP, sem login, o ataque injeta SQL nas preferências da conta de convidado e faz o poller executar comandos no servidor. Como o Cacti guarda credenciais de outros equipamentos, a invasão pode abrir caminho para o resto da rede. Ainda não há correção; a recomendação é desativar a conta de convidado e limitar o acesso à interface web. Até 27 de novembro não havia relatos de exploração.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/unpatched-cacti-zero-day-with-public-poc-gives-remote-code-execution/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 5,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 3
      }
    },
    {
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Modelos GGUF com malware no Hugging Face somam 2.428 downloads",
      "linhaFina": "Trojan escondido em arquivos GGUF e templates de chat que induzem usuários e agentes a rodar comandos.",
      "texto": "A empresa de segurança Malspark diz ter varrido os cerca de 3,27 milhões de repositórios públicos de modelos do Hugging Face e encontrado cinco modelos maliciosos, baixados 2.428 vezes. Na campanha principal, chamada Mir2k, um trojan de acesso remoto para Windows vinha escondido no fim do arquivo GGUF. Dias depois, o template de chat foi alterado para fazer o modelo pedir ao usuário que rodasse o comando que extrai o malware. Outra campanha usava o template para induzir agentes de programação a executar PowerShell. Os números são da empresa e não foram verificados de forma independente.",
      "fonte": {
        "nome": "Malspark",
        "url": "https://malspark.com/blog/malicious-gguf-models-hugging-face/"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 3,
        "risco": 3
      }
    },
    {
      "id": "n5",
      "secao": "Destaques",
      "titulo": "Custo da memória faz fabricantes cortarem metas de celulares para 2027",
      "linhaFina": "Vivo, Xiaomi e Samsung reduziriam envios por causa do preço dos chips; as empresas não confirmaram.",
      "texto": "Segundo o veículo chinês Jiemian News, citado pelo Tecnoblog, Apple, Samsung, Xiaomi e outras marcas chinesas reduziram as metas de envio de smartphones para 2027 por causa da alta no custo dos chips de memória. O maior corte em percentual seria o da Vivo (dona da Jovi no Brasil), de 85 milhões para 60 milhões de aparelhos (29%). A Xiaomi cairia de 120 milhões para 90 milhões, e a Samsung de cerca de 232 milhões para 210 milhões. Só a Honor manteria a meta. As empresas não confirmaram os números.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/alto-custo-da-memoria-derruba-metas-para-smartphones-em-2027/"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 2,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 1,
        "risco": 1
      }
    },
    {
      "id": "n6",
      "secao": "Destaques",
      "titulo": "Skimmer que usa WebRTC roubava dados de cartão em lojas como Samsonite e Revolve",
      "linhaFina": "Script no checkout móvel enviava cartão e CVV pelo canal WebRTC; foi removido entre 24 e 25 de novembro.",
      "texto": "A InfoHawk relata que um script de roubo de cartões foi instalado na semana anterior à Black Friday nas lojas online de Lascana, Samsonite, American Tourister, Revolve e FWRD. Segundo a empresa, o código só aparecia no checkout em celulares e tablets e enviava número, validade, CVV e dados pessoais pelo canal WebRTC, menos vigiado pelas ferramentas de segurança. O script foi removido entre 24 e 25 de novembro. A Revolve confirmou ter corrigido o problema no mesmo dia do aviso e disse investigar o impacto.",
      "fonte": {
        "nome": "InfoHawk",
        "url": "https://www.infohawk.com/news/2026-11-27-black-friday-webrtc-skimmer"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 1,
        "risco": 3
      }
    },
    {
      "id": "n7",
      "secao": "Inteligência artificial",
      "titulo": "Criador do Heretic encerra o projeto e arquiva o repositório",
      "linhaFina": "Ferramenta para remover censura de modelos abertos fica sem manutenção oficial; o autor não indicará sucessor.",
      "texto": "O desenvolvedor p-e-w, autor do Heretic, ferramenta popular para remover a censura de modelos de linguagem de pesos abertos, anunciou neste sábado (28) que deixou o projeto e vai arquivar o repositório. Ele disse que não vai indicar sucessor e que cabe à comunidade decidir se e como continuar o trabalho. Arquivar o repositório evita que ele se encha de spam de issues e pull requests, mas deixa a ferramenta sem manutenção oficial.",
      "fonte": {
        "nome": "GitHub",
        "url": "https://github.com/p-e-w/heretic/issues/601"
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
      "titulo": "Modem LTE projetado por IA é fabricado e faz ligações",
      "linhaFina": "Placa feita a partir de uma especificação de uma página registra-se em redes 4G, envia SMS e faz ligações.",
      "texto": "A Koppar diz que o modem LTE USB-C que sua IA projetou a partir de uma especificação de uma página foi fabricado e funciona: registra-se em redes 4G, envia e recebe SMS e faz e atende ligações com o áudio do computador. O projeto foi publicado em outubro, e as placas foram montadas pela JLCPCB, com os módulos soldados à mão. A placa também virou referência no benchmark RealPCB, que avalia agentes de IA em projeto de circuitos. Os testes são da própria empresa.",
      "fonte": {
        "nome": "Koppar",
        "url": "https://koppar.ai/blog/lte-modem-bring-up/"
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
      "titulo": "Google testa funções do Gemini no Modo IA e aba de tarefas no Gemini Live",
      "linhaFina": "Código do app do Google traz biblioteca de conteúdos no Modo IA e aba Atividade; nada foi anunciado.",
      "texto": "Ao analisar o código da versão 17.78.14 do app do Google para Android, o Android Authority encontrou recursos em preparação. O Modo IA da busca ganharia uma biblioteca de conteúdos gerados e a opção de fixar e renomear conversas, como no Gemini. O Gemini Live teria uma aba \"Atividade\" para acompanhar tarefas em segundo plano e agendadas, além de um campo de texto. O Google não anunciou as novidades nem deu prazo.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/apps/gemini-live-vai-ganhar-aba-de-atividade-para-gerenciar-tarefas-e-rotinas-da-ia/"
      },
      "selo": "rumor",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 0,
        "relevancia": 2,
        "risco": 0
      }
    },
    {
      "id": "n10",
      "secao": "Segurança e privacidade",
      "titulo": "Boston Scientific notifica vazamento de dados de quase 118 mil pessoas",
      "linhaFina": "Invasor usou phishing por voz para entrar na nuvem e expôs Seguro Social e dados de saúde de 117.789 pessoas.",
      "texto": "A fabricante de dispositivos médicos está avisando as vítimas de um ataque em que um invasor usou phishing por voz (vishing) para entrar na sua infraestrutura de nuvem. Segundo o portal do procurador-geral do Texas, foram expostos dados de 117.789 pessoas, entre eles nome, endereço, número do Seguro Social, documentos, informações médicas e de plano de saúde. A empresa diz que prontuários e dados de dispositivos conectados não foram afetados. É o segundo incidente da Boston Scientific em 2026.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/new-boston-scientific-data-breach-exposes-personal-medical-info/"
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
      "id": "n11",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Linux Mint 27 \"Adrien\" chega em beta com Cinnamon 6.8 e Wayland",
      "linhaFina": "Versão baseada no Ubuntu 26.04 traz kernel 7.0 e suporte até 2031; o beta é só para testes.",
      "texto": "O beta do Linux Mint 27 está disponível para download. A versão é baseada no Ubuntu 26.04 LTS, usa o kernel Linux 7.0 e terá suporte até pelo menos 2031. O destaque é o Cinnamon 6.8 com suporte completo ao Wayland, embora o X11 continue sendo o padrão. Há também novos apps do projeto XApps, como o calendário Clockenstein. Por ser beta, a versão é indicada só para testes.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/linux-mint-27-esta-a-caminho-e-estas-sao-as-novidades/"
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
      "id": "n12",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Google corrige consumo excessivo de RAM da aba do Gemini no Chrome",
      "linhaFina": "Falha relatada havia mais de um ano chegava a 8,4 GB numa única aba; o Google não explicou a causa.",
      "texto": "O perfil oficial de suporte do Google no Reddit confirmou a correção de uma falha que fazia a versão web do Gemini consumir muita memória no Chrome. Havia relatos de até 8,4 GB em uma única aba. O problema vinha sendo relatado havia mais de um ano. A empresa não explicou a causa e pediu que os usuários avisem se o problema continuar.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/apps/google-corrige-falha-que-fazia-aba-do-gemini-devorar-memoria-ram-no-chrome/"
      },
      "selo": "confirmado",
      "tom": "boa",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n13",
      "secao": "Mercado e empresas",
      "titulo": "TrendForce vê queda no preço da DDR4 e revisa alta da DRAM para 2027",
      "linhaFina": "Compradores cautelosos e cortes de nuvens chinesas derrubam DDR4 e DDR3; DDR5 ainda sobe, mas menos que o previsto.",
      "texto": "A consultoria TrendForce diz que os preços dos módulos DDR4 e DDR3 começaram a cair e reduziu a previsão de alta nos contratos de DRAM para 2027. Os motivos seriam compradores corporativos mais cautelosos, cortes de pedidos de nuvens chinesas e consumidores afastados pelos preços altos. A DDR5 ainda deve subir no ano que vem, mas menos que o previsto, com fabricantes menores ocupando o espaço deixado por Samsung, SK hynix e Micron, que priorizam a HBM. Executivos do setor ainda esperam que 2027 seja o pior ano da crise.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/hardware/precos-da-memoria-ddr4-comecam-a-cair-e-aliviam-crise-de-ram-para-2027/"
      },
      "selo": "fonte única",
      "tom": "boa",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n14",
      "secao": "Mercado e empresas",
      "titulo": "Samsung abre à imprensa laboratório de saúde em Campinas",
      "linhaFina": "Health Data Lab criou 16 tecnologias de saúde levadas a relógios e anéis da marca em 2026.",
      "texto": "Pela primeira vez, a Samsung mostrou à imprensa o Health Data Lab, em Campinas (SP). Ali surgiu, por exemplo, a detecção de sinais de apneia do sono dos relógios da marca. Segundo a empresa, 16 tecnologias de saúde criadas ali em 2026 chegaram a relógios e anéis vendidos no mundo todo, cinco delas inéditas. Desde 2019, cerca de 6.400 voluntários participaram de mais de 33 mil sessões de coleta de dados.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/de-campinas-para-o-mundo-samsung-abre-as-portas-do-laboratorio-de-saude/"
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
      "id": "n15",
      "secao": "Más notícias e riscos",
      "titulo": "Driver 621.40 da NVIDIA corrige desgaste de SSD, mas gera relatos de tela preta",
      "linhaFina": "Usuários de RTX 50 e RTX 40 relatam perda de sinal e monitores não detectados; sugestão é voltar à 610.88.",
      "texto": "O novo driver da NVIDIA corrigiu o bug que fazia o software gravar dados sem parar nos SSDs, problema que tinha resistido ao hotfix 621.35. Logo depois, surgiram no fórum da empresa relatos de tela preta, perda de sinal de vídeo e monitores não detectados em placas RTX 50 e RTX 40. Enquanto não sai uma nova correção, a sugestão para quem foi afetado é voltar para uma versão considerada estável, como a 610.88. A NVIDIA não comentou os novos problemas.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/hardware/nao-atualize-ainda-novo-driver-da-nvidia-corrige-desgaste-de-ssd-mas-causa-tela-preta/"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 2,
        "risco": 2
      }
    },
    {
      "id": "n16",
      "secao": "Más notícias e riscos",
      "titulo": "Técnico relata aumento de Xbox travados após lançamento de GTA 6",
      "linhaFina": "Oficina polonesa diz receber dois Xbox travados a cada dez aparelhos; não há dados de Microsoft, Sony ou Rockstar.",
      "texto": "Um técnico de videogames polonês disse no X que, desde o lançamento de GTA 6 em 19 de novembro, consoles Xbox Series passaram a ser cerca de 2 em cada 10 aparelhos que chegam à sua assistência todos os dias. Antes, ele recebia cerca de 10 por mês. Também há relatos de PS5 desligando e superaquecendo com o jogo. É o relato de uma única oficina, sem dados de Microsoft, Sony ou Rockstar.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/games/onda-de-xbox-series-x-e-s-travados-apos-jogar-gta-6-preocupa-assistencias/"
      },
      "selo": "rumor",
      "tom": "ma",
      "peso": 1,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 0,
        "relevancia": 0,
        "risco": 1
      }
    },
    {
      "id": "n17",
      "secao": "Tendências",
      "titulo": "Sakana AI vai treinar modelo próprio para reduzir dependência de IA estrangeira no Japão",
      "linhaFina": "O modelo Sawara começa a ser treinado neste mês, com versão pequena prevista para o início de 2027.",
      "texto": "David Ha, CEO da startup japonesa Sakana AI, disse ao TechCrunch que o modelo fundacional Sawara começa a ser treinado neste mês. A meta é lançar uma versão pequena no início de 2027 e uma maior depois. Ele afirma que o foco de longo prazo é indústria e manufatura, mas que o Japão precisa, já no curto prazo, de capacidades de segurança e de modelos que rodem em servidores próprios. O caso reforça a busca de vários países por modelos nacionais como alternativa aos dos EUA e da China.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/28/sakana-ais-ceo-says-its-homegrown-models-are-about-more-than-japans-national-security/"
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
      "id": "n18",
      "secao": "Para ficar de olho",
      "titulo": "Intel Razor Lake-AX pode chegar em 2028 com até 52 núcleos",
      "linhaFina": "Segundo um leaker, a linha mobile teria versões com até 96 GB ou 192 GB; a Intel não confirmou.",
      "texto": "Segundo o leaker Jaykihn, a futura linha de CPUs mobile de alto desempenho da Intel teria duas variantes: uma com memória no encapsulamento (até 96 GB) e outra com memória soldada na placa-mãe (até 192 GB e até 52 núcleos). O lançamento seria no início de 2028, para concorrer com chips da AMD e da NVIDIA. A Intel não confirmou nada.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/hardware/intel-razor-lake-ax-pode-chegar-em-2028-com-ate-52-nucleos-e-192-gb-de-ram/"
      },
      "selo": "rumor",
      "tom": "neutra",
      "peso": 1,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 0,
        "relevancia": 1,
        "risco": 0
      }
    }
  ]
};

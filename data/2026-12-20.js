window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-12-20"] = {
  "data": "2026-12-20",
  "numero": 40,
  "resumo": "A OpenAI diz ter provado a parte da conjectura de Birch e Swinnerton-Dyer que trata do posto das curvas elípticas, mas a prova ainda não foi verificada por matemáticos. Ataques a repositórios do GitHub e a ferramentas de desenvolvedor marcaram o fim de semana: pull requests vindos de forks vazaram segredos de CI, comentários falsos espalharam malware e o Compiler Explorer foi invadido. Na Austrália, a onda de ciberataques chegou ao Departamento de Assuntos Internos, à Kmart e à Aldi, enquanto a Woolworths ainda tem prateleiras vazias às vésperas do Natal.",
  "boas": 1,
  "neutras": 7,
  "mas": 7,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "OpenAI afirma ter provado a parte de posto da conjectura de Birch e Swinnerton-Dyer",
      "linhaFina": "Prova de 900 páginas, formalizada em Lean, vale só para o posto das curvas elípticas e ainda não foi verificada.",
      "texto": "O cientista da OpenAI Dan Roberts anunciou no X que a empresa publicou uma solução para a conjectura de Birch e Swinnerton-Dyer, um dos sete Problemas do Milênio, com manuscrito de cerca de 900 páginas creditado a um modelo interno não divulgado e prova formalizada na linguagem Lean. O artigo publicado na alphaXiv limita a afirmação à igualdade de posto para curvas elípticas sobre os racionais, e não à conjectura completa. A prova ainda não foi verificada de forma independente, e o Clay Mathematics Institute exige publicação e dois anos de escrutínio antes de conceder o prêmio de US$ 1 milhão. Se for confirmado, será o terceiro Problema do Milênio atacado com ajuda de IA em poucos meses, depois de Navier-Stokes (OpenAI) e da hipótese de Riemann (Anthropic).",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/ai-artificial-intelligence/1059950/openai-solves-another-millennium-prize-mathematics-problem"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 2,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n2",
      "secao": "Destaques",
      "titulo": "Departamento de Assuntos Internos da Austrália, Kmart e Aldi entram na onda de ciberataques",
      "linhaFina": "Órgão federal de cibersegurança tirou serviços do ar; ministro Tony Burke prevê mais ataques nos próximos meses.",
      "texto": "O Departamento de Assuntos Internos da Austrália, que cuida de cibersegurança e de infraestrutura crítica, publicou no domingo um aviso de que responde a um incidente cibernético em \"um número limitado de serviços online não essenciais\" e tirou do ar alguns formulários e portais por precaução. No sábado, as varejistas Kmart e Aldi informaram ataques separados. Os casos se somam à série de invasões que já atingiu a rede de supermercados Woolworths, e o ministro Tony Burke alertou que os ataques devem aumentar nos próximos meses.",
      "fonte": {
        "nome": "The Guardian",
        "url": "https://www.theguardian.com/australia-news/2026/dec/20/home-affairs-aldi-kmart-among-latest-affected-by-cyber-attacks-as-australia-braces-for-more"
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
      "id": "n3",
      "secao": "Destaques",
      "titulo": "Pull requests de uma só conta roubaram segredos de CI do Gemini CLI e afetaram Supabase, MUI e nodejs.org",
      "linhaFina": "Conta abriu 20 pull requests em 11 projetos; Gemini CLI vazou chave de API e previews enviaram dados.",
      "texto": "Entre 18 e 19 de dezembro, a conta massimotest2028 abriu 20 pull requests em 11 projetos de código aberto e fechou a maioria em segundos ou minutos, tempo suficiente para que as automações de CI ou de preview rodassem o código malicioso. No Gemini CLI, um workflow publicou como artefato público a chave GEMINI_API_KEY criptografada pelo atacante; no Genesis, vazaram nomes de segredos e dados de um repositório privado. Em Supabase, Excalidraw, tRPC, MUI, Chakra UI, nodejs.org e Strapi, builds de preview na Vercel e na Netlify enviaram dados para o ntfy.sh, e o nodejs.org confirmou que nada secreto saiu dos seus builds. A SafeDep recomenda nunca rodar código de fork em jobs com segredos e exigir aprovação antes de builds de preview.",
      "fonte": {
        "nome": "SafeDep",
        "url": "https://safedep.io/blog/fork-pull-request-secret-theft-gemini-cli-supabase"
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
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Comentários com \"correções\" falsas em issues do Codex e do Claude Code espalham malware",
      "linhaFina": "Comando para colar no PowerShell baixa carregador de malware; 50 comentários de 36 contas em 45 repositórios.",
      "texto": "Criminosos respondem a relatos de bugs no GitHub com soluções feitas sob medida que mandam o usuário colar no PowerShell um comando de uma linha, que baixa e executa um carregador de malware disfarçado de utilitário da Sysinternals. Um pesquisador contou 50 comentários maliciosos de 36 contas em 45 repositórios, incluindo os do Codex, da OpenAI, e do Claude Code, da Anthropic, além do Bambu Studio e do v2rayN. A carga final ainda não foi identificada, e quem rodou o comando deve tratar a máquina como comprometida e trocar credenciais a partir de outro computador.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/"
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
      "id": "n5",
      "secao": "Destaques",
      "titulo": "Compiler Explorer é invadido por atacante automatizado, provavelmente com ajuda de IA",
      "linhaFina": "Falhas de kernel permitiram ler segredos da máquina administrativa; código do site e compiladores não foram alterados.",
      "texto": "Matt Godbolt publicou o postmortem dos ataques ao Compiler Explorer entre 17 e 19 de dezembro: uma falha nova do kernel permitiu a invasão, e o atacante subiu um nó de GPU na AWS para rodar o DeepSeek e leu a maior parte dos segredos guardados na máquina administrativa. Depois de expulso, ele voltou com uma segunda falha de kernel ainda sem patch no Ubuntu e com uma cadeia de bugs na configuração do Conan, o que derrubou bibliotecas por algumas horas. Segundo Godbolt, o ataque era \"claramente automatizado\" e muito provavelmente assistido por IA; nada no código do site, nos compiladores ou nas bibliotecas foi alterado, e os custos somaram cerca de US$ 1.200, incluindo as contramedidas da equipe.",
      "fonte": {
        "nome": "Compiler Explorer (Patreon)",
        "url": "https://www.patreon.com/mattgodbolt/posts/postmortem-on-12-178783593"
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
      "titulo": "Denunciante diz que IA da FAA deixa controladores de voo \"confusos e frustrados\"",
      "linhaFina": "Controlador diz ao Congresso que o sistema SMART contrariou especialistas locais; acusações ainda não foram apuradas.",
      "texto": "Michael Rejent, controlador de tráfego aéreo da agência americana de aviação, afirma em denúncia ao Congresso que o sistema de IA SMART foi implantado às pressas e deu recomendações que contradiziam especialistas locais em vários episódios neste outono. Segundo seus advogados, o resultado é mais trabalho e mais risco para os passageiros. A denúncia chega enquanto o administrador da FAA, Bryan Bedford, defende que a IA assuma parte do controle de aeronaves em grandes altitudes; as acusações ainda não foram apuradas pela agência.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/19/faa-whistleblower-says-ai-rollout-is-leaving-air-traffic-controllers-confused-and-frustrated/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 2,
        "relevancia": 2,
        "risco": 2
      }
    },
    {
      "id": "n7",
      "secao": "Inteligência artificial",
      "titulo": "Restrição da Anthropic à pesquisa de IA recebe onda de críticas",
      "linhaFina": "Engenheiro contou 291 respostas contra e 8 a favor; McCandlish defende regras do governo para todos os laboratórios.",
      "texto": "Depois que Sam McCandlish, cofundador da Anthropic, anunciou que o próximo Opus vai bloquear pedidos sobre pré-treino de modelos, a reação nas redes foi majoritariamente negativa: um engenheiro contou 374 respostas no X, no Hacker News e no Reddit, com 291 contra e 8 a favor. Críticos acusam a empresa de querer frear concorrentes, enquanto McCandlish argumenta que a medida evita que o Claude ajude a criar modelos perigosos ou acelere a China. Ele também disse preferir que o governo crie regras para todos os laboratórios, com períodos de espera de 60 a 90 dias antes de treinos ou lançamentos.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/19/is-anthropic-restricting-ai-research-for-safety-or-to-kneecap-its-competitors/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n8",
      "secao": "Segurança e privacidade",
      "titulo": "Konami confirma vazamento de até 2,24 milhões de cadastros desde 2003",
      "linhaFina": "Loja Konami Style expôs nome, telefone e endereço desde 2003; senhas e cartões não foram afetados.",
      "texto": "A Konami informou que invasores acessaram os sistemas da Konami Style, sua loja online no Japão, com dados de clientes de julho de 2003 até 16 de dezembro de 2026. Podem ter sido expostos até 2,24 milhões de cadastros e 6 milhões de registros de envio, com nome, telefone e endereço, além de códigos de jogos já vendidos. Senhas e cartões de crédito não foram afetados, segundo a empresa, que suspendeu o serviço e avisou a autoridade japonesa de proteção de dados.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/konami-breach-impacts-up-to-224-million-accounts-dating-back-to-2003/"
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
      "id": "n9",
      "secao": "Segurança e privacidade",
      "titulo": "Ataque à Woolworths ainda deixa prateleiras vazias na Austrália",
      "linhaFina": "Rede busca leite, ovos e aves direto de fornecedores; compras online seguem suspensas sem prazo.",
      "texto": "Com os sistemas automáticos de distribuição comprometidos, a maior rede de supermercados da Austrália passou a buscar leite, ovos e aves direto de alguns fornecedores, enquanto parte das mercadorias fica parada nos depósitos. As compras online continuam suspensas sem prazo, e agricultores procuram outros compradores para produtos recusados pela rede. O governo australiano também tomou medidas para reduzir o impacto sobre produtores e consumidores, segundo a CNN.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/12/20/seguranca/ataque-hacker-afeta-abastecimento-de-supermercados-na-australia/"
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
      "id": "n10",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Testes do Chips and Cheese mostram como o EPYC Venice, da AMD, move dados",
      "linhaFina": "Banda teórica de 1,6 TB/s por soquete; dois dies de entrada e saída podem criar gargalos de memória.",
      "texto": "O site mediu sistemas com os novos EPYC Venice (Zen 6) e 16 canais de memória MRDIMM-12800, que dão banda teórica de 1,6 TB/s por soquete, cerca de 2,7 vezes a da geração Turin. Uma mudança importante é o uso de dois dies de entrada e saída em vez de um, o que faz parte do tráfego de memória cruzar a ligação entre eles. Os dados ajudam quem planeja servidores de banco de dados e analytics a entender onde podem surgir gargalos.",
      "fonte": {
        "nome": "Chips and Cheese",
        "url": "https://chipsandcheese.com/p/amds-venice-soc-navigating-the-data"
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
      "secao": "Mercado e empresas",
      "titulo": "Veto de Hochul deve liberar a proibição de preços por vigilância em Nova York",
      "linhaFina": "Sem a lei estadual, a proibição da cidade deve valer sem mudanças a partir de dezembro de 2027.",
      "texto": "A governadora do estado de Nova York, Kathy Hochul, disse que vai vetar a lei estadual que proibia preços diferentes conforme os dados pessoais de cada cliente, depois que as negociações sobre suas emendas fracassaram. O veto, porém, favorece a cidade de Nova York, que aprovou uma proibição própria em 12 de dezembro: a lei estadual teria prevalecido sobre a municipal, que agora deve entrar em vigor em dezembro de 2027 sem mudanças. As emendas da governadora limitariam a regra a produtos, deixando de fora serviços como transporte por aplicativo.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/19/kathy-hochuls-veto-looks-like-good-news-for-nyc-surveillance-pricing-ban/"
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
      "id": "n12",
      "secao": "Mercado e empresas",
      "titulo": "MediaTek diz que o Brasil não deveria ter pressa para adotar o 6G",
      "linhaFina": "Diretor da fabricante prevê 6G popular a partir de 2030 e defasagem brasileira de dois anos e meio.",
      "texto": "Em entrevista ao Canaltech, Samir Vani, diretor de desenvolvimento de negócios da MediaTek para a América Latina, disse que o 6G deve se popularizar no mundo a partir de 2030 e que o Brasil deve repetir a defasagem de cerca de dois anos e meio vista no 5G. Para ele, esperar os primeiros mercados reduz o risco de as operadoras investirem em tecnologias pouco adotadas, como aconteceu com frequências de ondas milimétricas que ficaram anos sem uso. A posição é da fabricante de chips e reflete seus interesses comerciais.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/telecom/brasil-nao-deveria-ter-pressa-para-implementar-o-6g-diz-mediatek/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 1,
        "confirmacao": 2,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n13",
      "secao": "Tendências",
      "titulo": "Pesquisadores relatam que o Opus 5.5 recusa código ligado à biologia",
      "linhaFina": "Relatos no Hacker News citam bloqueios em bioinformática; suspeita de venda de acesso sem travas é especulação.",
      "texto": "Uma postagem no Hacker News com mais de 1.600 pontos e quase 500 comentários reúne relatos de cientistas que dizem ter sessões bloqueadas pelas salvaguardas de biossegurança do Opus 5.5 ao trabalhar com bioinformática e aprendizado de máquina sobre dados de doadores saudáveis. O autor diz que o Fable 5.2 segue atendendo aos mesmos pedidos. Parte dos comentaristas suspeita que a Anthropic pretende vender acesso sem essas travas em contratos corporativos, mas isso é especulação da comunidade, sem confirmação da empresa.",
      "fonte": {
        "nome": "Hacker News",
        "url": "https://news.ycombinator.com/item?id=50968353"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n14",
      "secao": "Tendências",
      "titulo": "Desenvolvedores publicam regras para bloquear o tráfego da Anthropic em seus sites",
      "linhaFina": "Projeto com cerca de 80 estrelas oferece regras de nftables e Cloudflare contra endereços e crawlers da empresa.",
      "texto": "Em protesto contra as novas restrições da Anthropic à pesquisa de IA, um projeto no GitHub criado neste domingo oferece regras de nftables e do WAF da Cloudflare para barrar endereços conhecidos da empresa, incluindo seus crawlers. O argumento do autor é que quem publica código e textos na web não deveria alimentar um laboratório que restringe a pesquisa pública de IA. A iniciativa é pequena, com cerca de 80 estrelas, e reflete o tom da discussão na comunidade, não uma adesão ampla.",
      "fonte": {
        "nome": "GitHub (LEXUGE/robotic)",
        "url": "https://github.com/LEXUGE/robotic"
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
      "id": "n15",
      "secao": "Para ficar de olho",
      "titulo": "SpaceX tenta recuperar os dois estágios da Starship no voo de teste de hoje",
      "linhaFina": "Decolagem prevista para 18h, com janela de 75 minutos; datas reserva são 21 e 22 de dezembro.",
      "texto": "O 16º voo de teste da Starship está previsto para as 18h de hoje (horário de Brasília), com janela de 75 minutos, e tem como meta inédita recuperar o propulsor Super Heavy e a nave na mesma missão. Se a decolagem não acontecer hoje, a SpaceX reservou os dias 21 e 22 de dezembro e, depois disso, 4 de janeiro. O resultado ainda não era conhecido no fechamento desta edição.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/12/20/ciencia-e-espaco/e-hoje-starship-decola-e-busca-feito-inedito-od-transmite/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 0,
        "risco": 1
      }
    }
  ]
};

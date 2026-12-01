window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-12-01"] = {
  "data": "2026-12-01",
  "numero": 27,
  "resumo": "A Anthropic dominou a pauta: publicou os artigos sobre criptografia baseada em reticulados, adiou o pré-treinamento do próximo modelo e chegou aos data centers dos clientes via AWS. Em segurança, a CISA alertou para ataques conduzidos por ferramentas de IA, a JERA confirmou invasão e falhas em HFS e WP Rocket seguem sendo exploradas. O excesso de conteúdo gerado por IA aparece em várias frentes, do cancelamento do Steam Next Fest à escolha de \"slopaganda\" como palavra do ano de Oxford.",
  "boas": 3,
  "neutras": 15,
  "mas": 10,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "Pesquisa da Anthropic sobre reticulados não ameaça a criptografia usada hoje",
      "linhaFina": "Especialistas e Cloudflare dizem que os artigos não afetam RSA, Signal, criptomoedas nem os padrões ML-KEM e ML-DSA.",
      "texto": "A Anthropic publicou em 30 de novembro quatro artigos de matemática sobre criptografia baseada em reticulados, a família de algoritmos escolhida para resistir a computadores quânticos. Depois de uma semana de boatos, especialistas ouvidos pela Wired afirmam que os resultados só teriam efeito num cenário hipotético em que já exista um computador quântico capaz de quebrar códigos, e não afetam RSA, conversas no Signal ou carteiras de criptomoedas. A Cloudflare diz que os ataques descritos exigiriam máquinas que não existem e tempos de execução absurdos, e que não há falha fundamental nos padrões ML-KEM e ML-DSA. O episódio, porém, reforça que a IA está acelerando a pesquisa em criptoanálise.",
      "fonte": {
        "nome": "Wired",
        "url": "https://www.wired.com/story/anthropic-lattice-post-quantum-encryption-research/"
      },
      "selo": "confirmado",
      "tom": "boa",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n2",
      "secao": "Destaques",
      "titulo": "Anthropic adia em seis semanas o pré-treinamento do próximo modelo",
      "linhaFina": "Pré-treinamento passa para janeiro; mais de 100 funcionários foram realocados para segurança e monitoramento.",
      "texto": "O CEO Dario Amodei anunciou que o pré-treinamento do próximo modelo da empresa, previsto para este mês, passa para janeiro, para dar mais tempo a trabalhos de alinhamento e de proteção dos pesos do modelo. Segundo a empresa, mais de 100 funcionários de áreas como aprendizado por reforço e inferência foram realocados para segurança e monitoramento, e a decisão não decorre de nenhum incidente específico. Amodei também propôs regras para impedir o treinamento ou a implantação de modelos que passem de certos patamares de capacidade sem avanços equivalentes em segurança.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/anthropic-adia-treinamento-de-proximo-modelo-de-ia-por-seguranca/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n3",
      "secao": "Destaques",
      "titulo": "AWS vai oferecer o Claude dentro dos data centers dos clientes",
      "linhaFina": "Pelo AI Factories e pelo Bedrock, empresas poderão rodar o Claude em infraestrutura própria, isolada pelo Nitro v7.",
      "texto": "No re:Invent, AWS e Anthropic anunciaram que empresas poderão rodar o Claude em infraestrutura própria pela primeira vez, por meio do serviço AI Factories e do Bedrock. Segundo a Amazon, a nova versão do hardware Nitro (v7) isola as cargas de trabalho para que nem a AWS nem a Anthropic tenham acesso a prompts, respostas ou arquivos enviados. A oferta mira setores regulados, que vinham preferindo modelos abertos justamente por poderem executá-los em casa.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/01/aws-is-making-anthropic-claude-available-on-premises-for-the-first-time/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n4",
      "secao": "Destaques",
      "titulo": "CISA alerta para ataques automatizados por frameworks ofensivos de IA",
      "linhaFina": "Ferramentas como ARTEX, Cairn, PentAGI e HexStrike automatizam invasões contra órgãos federais e infraestrutura crítica.",
      "texto": "A agência de cibersegurança dos EUA afirmou ter respondido a vários incidentes envolvendo ferramentas como ARTEX, Cairn, PentAGI e HexStrike, que usam modelos de linguagem para automatizar invasões, em órgãos federais, governos locais e infraestrutura crítica. Segundo a CISA, essas ferramentas não criam técnicas novas, mas permitem atacar mais alvos, mais rápido. A recomendação inclui proteger dispositivos expostos à internet, priorizar correções e adotar autenticação multifator resistente a phishing.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/cisa-warns-of-hackers-using-ai-tools-to-target-federal-agencies/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 5,
      "criterios": {
        "impacto": 3,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 3
      }
    },
    {
      "id": "n5",
      "secao": "Destaques",
      "titulo": "Valve cancela o Steam Next Fest de fevereiro diante da enxurrada de lançamentos",
      "linhaFina": "Lançamentos mensais quase dobraram em um ano e atrasam a revisão; Valve promete contratar mais pessoal.",
      "texto": "A Valve cancelou a edição de fevereiro de 2027 do festival de demos, citando o aumento expressivo de jogos enviados à Steam e os atrasos que isso causa na revisão, que deveria levar de 3 a 5 dias úteis. O comunicado não menciona IA, mas a Ars Technica aponta que o número de lançamentos mensais quase dobrou em um ano, segundo o SteamDB, e que perto de metade dos jogos recentes declara uso de conteúdo gerado por IA, conforme levantamento de um usuário do Reddit. A empresa diz que vai melhorar o processo de envio e contratar mais pessoal.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/gaming/2026/11/valve-cancels-its-next-steam-next-fest-amid-a-glut-of-ai-aided-demos/"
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
      "id": "n6",
      "secao": "Destaques",
      "titulo": "Nvidia apresenta supercomputador para data centers em órbita com a SpaceX",
      "linhaFina": "Kyber Galaxy, feito com a SpaceX, deve ir à órbita em 2027; radiação, calor e latência ainda preocupam.",
      "texto": "A Nvidia mostrou o Kyber Galaxy, versão redesenhada do rack Vera Rubin NVL72 pensada para satélites, desenvolvida com a SpaceX e com lançamento previsto para 2027. O equipamento pesa cerca de meia tonelada e, segundo a empresa, oferece a mesma densidade de computação dos servidores terrestres em um terço do espaço, com resfriamento que dissipa calor no vácuo. Especialistas ouvidos pelo Olhar Digital lembram que radiação, detritos, calor e latência ainda são obstáculos para a ideia.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/12/01/inteligencia-artificial/supercomputador-espacial-da-nvidia-deve-chegar-a-orbita-em-2027/"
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
      "id": "n7",
      "secao": "Destaques",
      "titulo": "Atualização do Google Authenticator trava no iOS 27 e bloqueia códigos de acesso",
      "linhaFina": "Versão 5.2.2 fecha ao abrir no iOS 27; reinstalar não resolve e quem não tem outro método fica sem acesso.",
      "texto": "A versão 5.2.2 do Google Authenticator fecha logo ao abrir em iPhones com iOS 27, impedindo o acesso aos códigos de autenticação em dois fatores. O BleepingComputer reproduziu o problema, e centenas de usuários relataram nos fóruns de suporte do Google que reinstalar o app ou reiniciar o aparelho não resolve. Quem não tem outro método de login cadastrado pode ficar fora de contas pessoais e corporativas.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/google-authenticator-app-crashes-on-ios-blocks-access-to-2fa-codes/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 3
      }
    },
    {
      "id": "n8",
      "secao": "Inteligência artificial",
      "titulo": "OpenAI acompanha a Anthropic e defende limites à superinteligência, sem detalhar como",
      "linhaFina": "Altman e Brockman propõem limites evolutivos à superinteligência, sem papel para o governo nem fiscalização.",
      "texto": "Horas depois do texto de Dario Amodei, Sam Altman e Greg Brockman publicaram um post propondo limites \"evolutivos\" para o quão mais inteligente que as pessoas uma superinteligência pode ficar, ajustados conforme avancem as técnicas de segurança e alinhamento. Diferentemente da Anthropic, a OpenAI não sugere papel para o governo nem mecanismos de fiscalização. As duas maiores empresas do setor passam a defender publicamente algum tipo de freio, ainda com propostas bem diferentes.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/30/openai-echoes-anthropics-call-to-pace-ai-minus-the-details/"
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
      "titulo": "Gasto com Gemini supera o com Claude no OpenRouter pela primeira vez no ano",
      "linhaFina": "Dados do OpenRouter mostram virada em um dia, puxada pelo Gemini 4 Neon; vale só para a base da plataforma.",
      "texto": "Segundo dados divulgados pelo próprio OpenRouter, que reúne diversos modelos numa única API, os usuários da plataforma gastaram mais com modelos do Google do que com os da Anthropic em um dia, algo inédito em 2026. Em outubro, o Google tinha só 20% desse gasto na comparação direta. A virada coincide com a chegada da família Gemini 4, em especial o Neon, que o Google diz custar 32% menos por tarefa que o Carbon; os números refletem apenas a base de usuários do OpenRouter.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/desenvolvedores-gastam-mais-com-gemini-do-que-com-claude-pela-primeira-vez/"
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
      "id": "n10",
      "secao": "Inteligência artificial",
      "titulo": "Ai2 lança Olmicro, família de modelos pequenos e totalmente abertos",
      "linhaFina": "Cinco modelos-base de 275 milhões a 2,7 bilhões de parâmetros, com pesos, checkpoints e código de treino públicos.",
      "texto": "O Allen Institute for AI liberou cinco modelos-base de 275 milhões a 2,7 bilhões de parâmetros, com arquitetura híbrida que reduz o uso de memória em textos longos e contexto de até 64 mil tokens. Pesos, checkpoints intermediários e código de treino estão públicos, para permitir pesquisa com hardware modesto. Segundo o instituto, a versão de 2,7B supera SmolLM3 3B e Qwen2.5 3B em testes de leitura e perguntas e respostas; os resultados são do próprio desenvolvedor.",
      "fonte": {
        "nome": "Hugging Face Blog",
        "url": "https://huggingface.co/blog/allenai/olmicro"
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
      "titulo": "JERA, maior geradora de energia do Japão, confirma invasão",
      "linhaFina": "Invasores roubaram dados de parceiros e e-mails; geração e fornecimento de energia não foram afetados.",
      "texto": "A JERA, responsável por cerca de um terço da eletricidade japonesa, informou que invasores acessaram sua rede e roubaram dados, incluindo informações de parceiros comerciais e endereços de e-mail. A empresa afirma que a geração e o fornecimento de energia não foram afetados e que não há indício de vazamento de dados financeiros. O caso vem uma semana depois de a sul-coreana KEPCO confirmar vazamento que atingiu 1,5 milhão de pessoas.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/japans-largest-power-company-jera-confirms-breach-operations-unaffected/"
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
      "secao": "Segurança e privacidade",
      "titulo": "CISA manda órgãos federais corrigirem falha crítica no servidor HFS até quinta",
      "linhaFina": "Falha CVE-2026-61500 permite forjar cookie de administrador e executar código; prazo federal vai até 3 de dezembro.",
      "texto": "A falha CVE-2026-61500 no Rejetto HFS, servidor de arquivos de código aberto, permite que um atacante sem login forje cookies de administrador, porque a chave de assinatura é derivada de um gerador de números não criptográfico. Com isso, é possível obter controle total e executar código remoto. A CISA incluiu a falha no catálogo de vulnerabilidades exploradas e deu prazo até 3 de dezembro para as agências federais, recomendando a correção também ao setor privado.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-patch-critical-hfs-flaw-exploited-in-attacks-by-thursday/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 3
      }
    },
    {
      "id": "n13",
      "secao": "Segurança e privacidade",
      "titulo": "Falha crítica no plugin WP Rocket é explorada para invadir sites WordPress",
      "linhaFina": "Falha CVE-2026-125812 permite gravar e executar PHP sem login; correção está na versão 3.24.2.",
      "texto": "A vulnerabilidade CVE-2026-125812 no WP Rocket, plugin de cache usado em mais de 5,6 milhões de sites segundo o desenvolvedor, permite que atacantes sem autenticação gravem e executem código PHP. O problema afeta versões anteriores à 3.24.2 quando certas opções, desligadas por padrão, estão ativas. A Patchstack registrou as primeiras tentativas em 25 de novembro e campanhas automatizadas no dia seguinte; a correção existe desde 19 de novembro.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-wordpress-wp-rocket-flaw-to-breach-sites/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 3
      }
    },
    {
      "id": "n14",
      "secao": "Segurança e privacidade",
      "titulo": "Spyware italiano passou seis meses na App Store disfarçado de app de diagnóstico",
      "linhaFina": "App MySupport, atribuído à italiana Robco, podia ler WhatsApp, rastrear localização e gravar áudio.",
      "texto": "Pesquisadores do Osservatorio Nessuno, em parceria com o 404 Media, revelaram que o spyware UltraMob ficou na loja da Apple entre abril e setembro com o nome MySupport, prometendo testar conexão e qualidade de chamadas. O app pedia permissões amplas e, após a inserção de um código de \"versão Pro\", podia ler conversas do WhatsApp, rastrear localização e gravar áudio. A ferramenta é atribuída à empresa italiana Robco, fornecedora de vigilância a autoridades; estima-se menos de 5 mil instalações, e nenhuma vítima foi identificada.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/seguranca/spyware-governamental-ficou-seis-meses-na-app-store-e-espionava-ate-o-whatsapp/"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 1,
        "risco": 2
      }
    },
    {
      "id": "n15",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Kernel Linux remove driver antigo que atraía relatórios de bugs gerados por IA",
      "linhaFina": "Greg Kroah-Hartman retirou 8,9 mil linhas do driver vme_user, alvo frequente de relatórios automáticos de IA.",
      "texto": "Greg Kroah-Hartman, um dos principais mantenedores do Linux, retirou cerca de 8,9 mil linhas do driver vme_user, voltado a um barramento industrial antigo e sem manutenção. O código vinha gerando relatórios frequentes de possíveis vulnerabilidades por ferramentas de IA de caça a bugs, consumindo tempo dos desenvolvedores. A remoção entrou no Linux 7.4-rc5 e ilustra o peso que esse volume de relatórios automáticos passou a ter em projetos de código aberto.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/desenvolvedor-do-linux-remove-codigo-para-calar-ias-que-apontam-bugs/"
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
      "id": "n16",
      "secao": "Mercado e empresas",
      "titulo": "China restringe exportação de robôs e componentes de robótica",
      "linhaFina": "Exportação de robôs acima de 65 kg e de juntas robóticas exigirá licença a partir de 29 de dezembro.",
      "texto": "O Ministério do Comércio chinês anunciou controles sobre robôs com pernas ou rodas acima de 65 kg, modelos com comunicação via rádio ou satélite e componentes como juntas integradas para braços e pernas robóticas. As exportações passam a exigir licença a partir de 29 de dezembro. A medida pode atrapalhar empresas americanas como a Tesla, que depende de peças chinesas para o robô humanoide Optimus.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/gadgets/2026/11/chinas-new-export-rules-may-block-us-access-to-robotics-hardware/"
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
      "id": "n17",
      "secao": "Mercado e empresas",
      "titulo": "Khosla Ventures busca US$ 6,2 bilhões em três novos fundos",
      "linhaFina": "Documentos à SEC somam US$ 4 bilhões para o décimo fundo, mais oportunidades e estágio semente.",
      "texto": "Documentos enviados à SEC mostram que a gestora pretende levantar US$ 4 bilhões para seu décimo fundo, US$ 1,5 bilhão para um fundo de oportunidades e US$ 700 milhões para estágio semente. O total supera os até US$ 5,5 bilhões noticiados antes e seria a maior captação da casa. O movimento reflete a concentração de capital em grandes fundos que fazem cheques altos para empresas de IA.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/01/khosla-ventures-files-to-raise-more-than-6b-across-three-new-funds/"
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
      "id": "n18",
      "secao": "Mercado e empresas",
      "titulo": "Nvidia estuda mudar o conselho após crise envolvendo Jensen Huang",
      "linhaFina": "Segundo a Semafor, empresa avalia ampliar ou trocar membros do conselho; Nvidia não confirmou.",
      "texto": "Segundo a Semafor, a fabricante de chips avalia ampliar ou substituir membros do conselho, criticado pela forma como afastou e depois reconduziu Huang ao cargo de CEO. O colegiado tem dez integrantes, alguns desde a abertura de capital em 1993, e a empresa não tem plano de sucessão. A informação não foi confirmada oficialmente pela Nvidia.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/30/nvidia-is-reportedly-considering-sweeping-changes-to-its-board-following-the-jensen-huang-crisis/"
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
      "id": "n19",
      "secao": "Mercado e empresas",
      "titulo": "Amazon fecha a loja de e-books Kindle na Índia",
      "linhaFina": "A partir de 27 de fevereiro de 2027, indianos terão de comprar na loja americana; Kindle Unlimited também acaba.",
      "texto": "A partir de 27 de fevereiro de 2027, leitores indianos terão de comprar livros digitais pela loja americana, com cartão habilitado para compras internacionais, e perdem o pagamento via UPI. O Kindle Unlimited e o Prime Reading também serão encerrados no país. A Amazon diz que continuará vendendo os aparelhos e que os livros já comprados seguem acessíveis.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/01/amazon-is-shutting-down-its-kindle-e-book-store-in-india/"
      },
      "selo": "confirmado",
      "tom": "ma",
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
      "secao": "Boas notícias",
      "titulo": "Google deixa usuário impedir que buscas treinem modelos de IA",
      "linhaFina": "Nova opção mantém o histórico ativo e impede que Pesquisa, Maps e Shopping treinem modelos generativos.",
      "texto": "O Google lançou uma configuração que permite manter o histórico de serviços de busca ativo e, ao mesmo tempo, impedir que a atividade futura em Pesquisa, Maps e Shopping seja usada para treinar modelos generativos. A opção chega a todos os países ao longo dos próximos meses. É mais um controle granular de privacidade numa área em que o usuário costumava ter de escolher entre tudo ou nada.",
      "fonte": {
        "nome": "Google Blog",
        "url": "https://blog.google/products-and-platforms/products/search/search-services-history-controls/"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "id": "n21",
      "secao": "Boas notícias",
      "titulo": "Microsoft adiciona verificação anti-robô ao MFA por SMS e voz no Entra ID",
      "linhaFina": "CAPTCHA antes do envio de códigos por SMS ou voz tenta barrar fraude automatizada; passkeys seguem recomendadas.",
      "texto": "Usuários que recebem códigos por SMS ou ligação podem ter de resolver um CAPTCHA antes do envio, quando a tentativa parecer fraude automatizada. A medida tenta conter golpes que disparam mensagens em massa para gerar custos ou enganar vítimas. A Microsoft lembra que SMS e voz serão aposentados no Entra ID em fevereiro de 2027 e recomenda migrar para passkeys e chaves FIDO2.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/microsoft/microsoft-entra-id-gets-mfa-anti-bot-checks-to-block-automated-fraud/"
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
      "id": "n22",
      "secao": "Más notícias e riscos",
      "titulo": "Apps falsos do Meta Ads Manager passam pela revisão da Apple e compram anúncio no topo",
      "linhaFina": "Pesquisador relata 19 apps aprovados pela Apple que capturam a sessão do Facebook; dois lideraram anúncios.",
      "texto": "Um pesquisador independente relata ter encontrado 19 apps falsos lançados em 12 dias, aprovados pela Apple como ferramentas genéricas, que depois se apresentam como \"Meta Ads Manager\" e capturam a sessão do Facebook de quem faz login. Dois deles teriam ocupado o primeiro anúncio pago na busca da App Store, acima do app oficial da Meta. Segundo o autor, o mesmo esquema foi reportado à Apple em julho de 2025; a Apple não comentou.",
      "fonte": {
        "nome": "Hussein Saleh",
        "url": "https://husseinsaleh.com/2026/12/01/fake-meta-ads-manager-apps-pass-app-store-review-apple-ads/"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 1,
        "risco": 2
      }
    },
    {
      "id": "n23",
      "secao": "Más notícias e riscos",
      "titulo": "Automattic, dona do WordPress.com, faz nova rodada de demissões",
      "linhaFina": "Fontes falam em mais de 30 demitidos em novembro por e-mail automático; empresa não comentou.",
      "texto": "Fontes ouvidas pelo TechCrunch dizem que mais de 30 pessoas foram dispensadas em novembro, por e-mails automáticos, inclusive funcionários em viagem ou de licença. A empresa não comentou os números. A rodada se soma à troca completa do conselho e à saída de executivos após a tentativa fracassada de afastar o CEO Matt Mullenweg em setembro.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/30/automattics-troubles-continue-with-more-layoffs-sources-say/"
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
      "id": "n24",
      "secao": "Tendências",
      "titulo": "\"Slopaganda\" é a palavra do ano do Dicionário Oxford",
      "linhaFina": "Termo une conteúdo ruim de IA e propaganda; uso cresceu 1.300% em relação a 2025, diz a Oxford.",
      "texto": "O termo junta \"slop\", usado para conteúdo de baixa qualidade feito por IA, e \"propaganda\", e descreve mensagens tendenciosas geradas e espalhadas em massa nas redes. Segundo a Oxford University Press, o uso da expressão cresceu 1.300% em relação a 2025. A escolha resume uma preocupação que atravessa o dia, do cancelamento do evento da Steam aos relatórios automáticos no kernel Linux.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/12/01/internet-e-redes-sociais/slopaganda-e-eleita-palavra-do-ano-de-2026-pelo-dicionario-oxford/"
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
      "id": "n25",
      "secao": "Tendências",
      "titulo": "Modelos abertos chineses lideram e encostam na fronteira, diz Hugging Face",
      "linhaFina": "Qwen, Kimi e DeepSeek lideram as curtidas; abertos ficam poucos meses atrás dos proprietários, a um décimo do custo.",
      "texto": "O relatório de outono da Hugging Face afirma que a maioria dos modelos abertos mais curtidos vem de laboratórios chineses como Qwen, Kimi e DeepSeek, e que os modelos abertos estão poucos meses atrás dos proprietários, a cerca de um décimo do custo. O Qwen3.8-27B teve a adoção mais rápida já registrada na plataforma, e o número de datasets passou de 1,1 milhão. Os dados são da própria Hugging Face.",
      "fonte": {
        "nome": "Hugging Face Blog",
        "url": "https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026"
      },
      "selo": "confirmado",
      "tom": "neutra",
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
      "id": "n26",
      "secao": "Tendências",
      "titulo": "Editor de revista científica diz que escrever artigo deixou de ser sinal de competência",
      "linhaFina": "Daniel Lemire vê salto de manuscritos feitos por agentes de IA e diz que o prestígio de publicar vai diluir.",
      "texto": "Em texto de opinião que repercutiu no Hacker News, o pesquisador Daniel Lemire mostra um salto no número de manuscritos recebidos por semana pela revista que edita e afirma que agentes de IA já produzem artigos completos com gráficos e discussão. Para ele, o prestígio associado a publicar vai se diluir, e o que continuará contando é resolver problemas reais. Trata-se de uma análise pessoal, não de um levantamento sistemático.",
      "fonte": {
        "nome": "Blog de Daniel Lemire",
        "url": "https://lemire.me/blog/2026/11/30/writing-a-paper-is-no-longer-a-signal/"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 3,
        "risco": 0
      }
    },
    {
      "id": "n27",
      "secao": "Para ficar de olho",
      "titulo": "Câmara pode votar nesta quarta o PL das big techs",
      "linhaFina": "Projeto cria superintendência no Cade para grandes plataformas; votação foi adiada para quarta (2).",
      "texto": "O projeto de mercados digitais, proposto pelo governo em 2025, cria uma superintendência no Cade para fiscalizar plataformas com faturamento acima de R$ 50 bilhões no mundo ou R$ 5 bilhões no Brasil, e proíbe buscadores que também vendem produtos de favorecer os próprios itens. A votação, prevista para terça, foi adiada para quarta (2) após a suspensão das atividades da Câmara; o relator incluiu dispositivo que impede o Cade de tratar de moderação de conteúdo. Se aprovado, o texto segue para o Senado.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/12/01/internet-e-redes-sociais/camara-deve-votar-pl-das-big-techs-entenda-o-que-pode-mudar/"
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
      "id": "n28",
      "secao": "Para ficar de olho",
      "titulo": "ChatGPT apresenta instabilidade nesta terça",
      "linhaFina": "Canaltech registrou instabilidade nesta terça; causa, alcance e duração ainda não foram informados.",
      "texto": "Alerta ainda sem detalhes: o Canaltech registrou instabilidade no ChatGPT nesta terça-feira (1º). Causa, alcance e duração não foram informados até o fechamento deste boletim.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/inteligencia-artificial/sem-conversa-chatgpt-passa-por-instabilidade-nesta-terca-feira-1/"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 1,
        "confirmacao": 1,
        "relevancia": 2,
        "risco": 2
      }
    }
  ]
};

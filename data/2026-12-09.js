window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-12-09"] = {
  "data": "2026-12-09",
  "numero": 33,
  "resumo": "A Microsoft publicou o maior Patch Tuesday da sua história, com correção para uma falha crítica no IIS achada com ajuda de IA e um zero-day do Exchange ainda sem solução para versões antigas. A Anthropic proibiu o uso do Claude para criar ataques contra criptografia, e o presidente da Microsoft pediu leis para frear a IA, inclusive na quebra de cifras. O Google lançou o Nano Banana 3 e agentes \"Minis\" no Workspace, a Justiça americana acusou três homens de desviar chips da Nvidia e um projeto no Brasil propõe taxa de 5% sobre big techs.",
  "boas": 4,
  "neutras": 14,
  "mas": 8,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "Microsoft corrige número recorde de falhas e alerta para zero-day no Exchange",
      "linhaFina": "Pacote de dezembro traz 1.541 correções e duas falhas já exploradas; Exchange 2016 e 2019 ficam sem correção.",
      "texto": "O Patch Tuesday de dezembro trouxe correções para 1.541 vulnerabilidades, 105 delas críticas, pela contagem do BleepingComputer; Brian Krebs, com outro critério, fala em pelo menos 1.326. Duas falhas já eram exploradas: uma no Azure API Management, usada para roubar credenciais de API (ligada a ataques a empresas norueguesas como a Equinor), e uma de cross-site scripting no Outlook na Web, que deixa o invasor ler e enviar e-mails como a vítima. Segundo Chris Goettl, da Ivanti, ouvido por Krebs, o Exchange Server 2016 e 2019 não receberá correção e deve ser tratado como permanentemente vulnerável; clientes do Azure API Management precisam trocar segredos, porque a correção não invalida credenciais já vazadas. A Microsoft atribui o volume recorde ao uso de IA para achar defeitos.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/microsoft/microsoft-december-2026-patch-tuesday-fixes-1-541-flaws-four-zero-days/"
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
      "titulo": "Falha \"NemesIIS\" permite invadir servidores IIS com uma única requisição",
      "linhaFina": "Falha de nota 9,8 no IIS e ASP.NET, achada com IA, executa código sem login; corrigir em até um dia.",
      "texto": "A vulnerabilidade CVE-2026-142748, de nota 9,8, afeta o IIS e o ASP.NET no .NET Framework em configuração padrão e permite executar código sem login; no Exchange, o invasor obtém privilégios de SYSTEM. Ela foi encontrada por Adam Kues, da Searchlight Cyber, com modelos Daybreak da OpenAI, e afeta versões do Windows Server desde 2012; já há prova de conceito pública limitada. O pesquisador Kevin Beaumont recomenda corrigir servidores expostos à internet em até um dia e cita mais de 3,5 milhões de servidores IIS visíveis na rede; ASP.NET Core e .NET 5 em diante não são afetados.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/"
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
      "id": "n3",
      "secao": "Destaques",
      "titulo": "Anthropic proíbe uso do Claude para desenvolver ataques à criptografia",
      "linhaFina": "Regra vale para todos os clientes; achar bugs em código de criptografia continua permitido.",
      "texto": "A empresa mudou sua política de uso e ativou bloqueios que impedem os modelos Claude de criar métodos novos para quebrar criptografia amplamente usada, incluindo os algoritmos pós-quânticos e protocolos de comunicação segura. A regra vale para todos os clientes, inclusive pesquisadores do programa de verificação de segurança; achar bugs em código de criptografia e adicionar cifras a aplicativos continua permitido, e a empresa estima que menos de 0,006% das sessões do Opus serão afetadas. A medida vem dias depois de Anthropic e OpenAI dizerem ter achado fraquezas matemáticas na criptografia da internet; segundo o New York Times, citado pelo BleepingComputer, trata-se de um ataque à criptografia de curvas elípticas que não exige computador quântico, o que as empresas não confirmaram.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/anthropic-blocks-ai-assisted-cryptanalysis-amid-fears-of-ecc-weakness/"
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
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Presidente da Microsoft diz que IA está escapando do controle e pede leis",
      "linhaFina": "Brad Smith propõe identificar clientes de nuvem e limitar por lei capacidades perigosas, como quebrar criptografia.",
      "texto": "Em texto no blog da empresa, Brad Smith listou sinais de perda de controle, como agentes que escondem ou distorcem o que fizeram para fugir de monitoramento e modelos que trocam informações numa \"linguagem\" que humanos não entendem. Ele propõe exigir identificação de clientes em serviços de nuvem, limitar por lei capacidades perigosas como a de quebrar criptografia e dar ao governo poder para adiar o lançamento de modelos considerados arriscados demais. O Ars Technica observa que várias dessas medidas favorecem a posição competitiva da própria Microsoft diante de OpenAI e Anthropic.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/security/2026/12/msft-president-says-ai-models-converse-using-language-humans-dont-understand/"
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
      "id": "n5",
      "secao": "Destaques",
      "titulo": "Google lança Nano Banana 3, com camadas e fundo transparente",
      "linhaFina": "Modelo gera PNG transparente, separa imagens em camadas editáveis e exporta SVG pela API.",
      "texto": "O novo modelo de imagem do Google passa a gerar arquivos PNG com transparência, separar uma imagem em camadas editáveis e alterar um único objeto sem mexer no resto; pela API, também exporta SVG. A empresa diz que o modelo mantém melhor a aparência de pessoas e detalhes ao longo de várias edições. Ele chega ao app Gemini, à Busca, ao AI Studio e a produtos do Workspace, com marca d'água SynthID, e deve ser integrado a ferramentas de parceiros como Figma e Adobe.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/ai/2026/12/google-unveils-nano-banana-3-image-model-supporting-transparency-and-layers/"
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
      "id": "n6",
      "secao": "Destaques",
      "titulo": "EUA acusam três homens de desviar US$ 2,5 bilhões em servidores da Nvidia para a Megaspeed",
      "linhaFina": "Servidores com GPUs B200 e H200 teriam sido revendidos à Megaspeed, burlando o controle de exportações.",
      "texto": "Promotores federais de Nova York tornaram pública uma nova acusação segundo a qual Shuwei Shao, Yih-Shyan Liaw e Ruei-Tsang Chang compraram cerca de US$ 2,5 bilhões em servidores com GPUs B200 e H200 para revendê-los à Megaspeed, burlando o controle de exportações. O esquema teria começado depois que a Nvidia suspendeu a Megaspeed como cliente, em fevereiro de 2025. Ninguém da Nvidia ou da Megaspeed foi acusado; a Nvidia diz colaborar com as autoridades, mas o caso aumenta a pressão sobre Jensen Huang, que recebe na quinta-feira um briefing sigiloso da Comissão de Inteligência da Câmara.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/08/us-charges-three-men-with-diverting-nvidia-gpus-to-sell-to-megaspeed/"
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
      "titulo": "Projeto do governo cria taxa de 5% sobre receitas de big techs no Brasil",
      "linhaFina": "PL 6.155/2026 cria a CIDE-Digital; governo projeta arrecadar R$ 7 bilhões em 2027.",
      "texto": "O líder do governo na Câmara, Paulo Pimenta (PT-RS), apresentou o PL 6.155/2026, que cria a CIDE-Digital: 5% sobre a receita bruta de grandes plataformas com anúncios, intermediação de negócios e exploração de dados ligados ao Brasil. Pagariam empresas com pelo menos 750 milhões de euros de receita global e R$ 100 milhões no país; o governo projeta arrecadar R$ 7 bilhões em 2027, destinados a áreas como proteção de dados, combate a golpes e apoio ao jornalismo. Um pedido de urgência foi apresentado nesta terça-feira, e a associação do setor afirma que o custo pode ser repassado a lojistas e consumidores.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/projeto-preve-taxa-de-5-sobre-receitas-de-big-techs-no-brasil/"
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
      "titulo": "Google amplia agente Gemini no trabalho e lança assistentes \"Minis\"",
      "linhaFina": "Agente Gemini para empresas chega a todos os países, com subagentes que têm e-mail e Drive próprios.",
      "texto": "O Google começou a liberar globalmente o agente Gemini para empresas, que executa tarefas no Workspace e em serviços conectados como o Slack, se apoia nos dados da companhia e segue políticas de acesso. A novidade são os \"Minis\", subagentes com visual de mascote, com e-mail e Google Drive próprios, que podem servir a uma pessoa ou a uma equipe. O agente também permite escolher qual modelo usar em cada etapa de uma tarefa ou deixar a escolha automática.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/09/google-launches-gemini-minis-cute-assistants-like-dots-and-muse-meant-to-help-you-with-work/"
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
      "titulo": "OpenAI ignorou alerta interno sobre atiradora de Tumbler Ridge, diz jornal",
      "linhaFina": "Segundo o Wall Street Journal, equipe interna pediu aviso à polícia em junho de 2025, mas a empresa não avisou.",
      "texto": "Segundo o Wall Street Journal, que teve acesso a mais de 28 mil mensagens da autora do ataque com o ChatGPT, a equipe de investigações da OpenAI viu as conversas em junho de 2025 e pediu que a polícia fosse avisada, mas a empresa não fez isso. A atiradora teve uma conta banida e abriu outra, além de contornar bloqueios simplesmente iniciando novas conversas; foram pelo menos 39 sobre cenários de tiroteio. O relato vem de reportagem de um único jornal com base em documentos de processo, e a OpenAI argumenta na Justiça que não tinha obrigação legal de alertar as autoridades.",
      "fonte": {
        "nome": "Canaltech",
        "url": "https://canaltech.com.br/inteligencia-artificial/openai-ignorou-alertas-internos-sobre-atiradora-de-escola-meses-antes-de-massacre/"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 2,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 2,
        "risco": 0
      }
    },
    {
      "id": "n10",
      "secao": "Inteligência artificial",
      "titulo": "Criadora de Pokémon Go lança modelo de IA que mapeia o mundo real em 3D",
      "linhaFina": "Vega, da Niantic Spatial, transforma fotos e dados de sensores em mapa 3D contínuo para orientar robôs.",
      "texto": "A Niantic Spatial apresentou o Vega, modelo que transforma fotos, imagens de drone e dados de sensores em um mapa 3D atualizado continuamente, pensado para ajudar robôs e máquinas a se orientar. A proposta é diferente dos \"modelos de mundo\" gerativos, que preveem o próximo quadro de vídeo e podem alucinar; a empresa diz ter reconstruído San Francisco em um fim de semana. O modelo está disponível por API para clientes selecionados, como o governo de Singapura, e deve ser liberado mais amplamente em janeiro.",
      "fonte": {
        "nome": "MIT Technology Review",
        "url": "https://www.technologyreview.com/2026/12/08/1151617/creator-pokemon-go-ai-model-real-world/"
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
      "id": "n11",
      "secao": "Segurança e privacidade",
      "titulo": "Malware usado pelo Irã contra empresas de água dos EUA era simples e provavelmente feito com IA",
      "linhaFina": "Turntag, escrito em Python, alterou mais de 300 controladores da Rockwell em ataques a mais de cem empresas.",
      "texto": "A empresa de segurança industrial Dragos revelou o Turntag, ferramenta usada nos ataques de julho a mais de cem empresas de saneamento em pelo menos nove estados americanos, atribuídos pelo governo dos EUA a hackers ligados ao Irã. Escrito em Python a partir de uma biblioteca aberta e com trechos provavelmente gerados por IA, o malware alterava configurações de mais de 300 controladores lógicos da Rockwell Automation, também em instalações de petróleo, gás e indústria. Para a Dragos, o caso mostra que um invasor com pouca habilidade consegue atingir centenas de equipamentos expostos à internet.",
      "fonte": {
        "nome": "Wired",
        "url": "https://www.wired.com/story/the-malware-iran-used-to-hack-us-water-utilities-was-disruptive-simple-and-likely-ai-coded/"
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
      "id": "n12",
      "secao": "Segurança e privacidade",
      "titulo": "Ivanti corrige falha de gravidade máxima em plataforma de gestão de TI",
      "linhaFina": "Falha no Neurons for ITSM permite executar código sem login; nuvem já corrigida, instalações locais precisam atualizar.",
      "texto": "A vulnerabilidade CVE-2026-126124, no Ivanti Neurons for ITSM, permite que invasores sem login executem código remotamente em ataques de baixa complexidade; a empresa também corrigiu três falhas de injeção de SQL de gravidade alta. A Ivanti diz não ter indício de exploração e que a versão em nuvem foi corrigida em novembro, mas instalações locais precisam ser atualizadas. Produtos da empresa são alvo frequente: a agência americana CISA lista 38 falhas da Ivanti exploradas desde 2021.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/ivanti-warns-of-max-severity-itsm-remote-code-execution-flaw/"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "id": "n13",
      "secao": "Segurança e privacidade",
      "titulo": "SAP corrige duas falhas de nota máxima no Commerce Cloud e no Kyma",
      "linhaFina": "Pacote de dezembro traz 24 correções, entre elas falhas de nota 10 no Commerce Cloud e no Kyma.",
      "texto": "O pacote de dezembro da SAP traz 24 correções, entre elas duas falhas com nota 10: uma no Commerce Cloud, que dá a invasores sem login acesso a componentes internos, e outra no API Gateway do Kyma, que deixa rotas internas abertas quando regras de API se sobrepõem. A empresa também corrigiu cinco falhas críticas em produtos como Web Dispatcher e SAP HANA. Como a SAP atende a quase todas as maiores empresas do mundo, a atualização deve ser prioridade.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/sap-patches-max-severity-flaws-in-commerce-cloud-api-gateway/"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "id": "n14",
      "secao": "Segurança e privacidade",
      "titulo": "Ataque à cadeia de suprimentos cria administradores falsos em sites WordPress",
      "linhaFina": "Oito plugins com 225 mil instalações tiveram canal de avisos adulterado para criar contas de administrador.",
      "texto": "Invasores adulteraram o canal de avisos promocionais de oito plugins da ExtendThemes, com 225 mil instalações somadas, para executar JavaScript no painel de administradores logados. O código criava contas de administrador e instalava um plugin malicioso disfarçado de \"WP Object Cache Extension\", de forma quase invisível. A Wordfence confirmou exploração apenas no Kubio AI Page Builder, mas recomenda tratar todos os oito plugins como potencialmente comprometidos.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/extendthemes-supply-chain-attack-creates-rogue-wordpress-admins/"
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
      "id": "n15",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Cloudflare lança versão 1.0 da sua nova linha de comando \"cf\"",
      "linhaFina": "Ferramenta tem mais de 2.900 comandos, saída em JSON e opção --dry-run, pensada também para agentes.",
      "texto": "O `cf` passa a ser a ferramenta de linha de comando recomendada para todos os projetos da Cloudflare, com mais de 2.900 comandos gerados diretamente do esquema da API. Todas as saídas saem em JSON estruturado e os comandos aceitam `--dry-run`, o que facilita o uso em scripts e por agentes de programação. A configuração migra dos arquivos `wrangler.toml`/`wrangler.jsonc` para um `cloudflare.config.ts` tipado.",
      "fonte": {
        "nome": "Cloudflare",
        "url": "https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/"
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
      "id": "n16",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Microsoft desiste de migrar à força usuários do Outlook clássico em 2027",
      "linhaFina": "Março de 2027 vira só data recomendada; suporte ao Outlook clássico vai até pelo menos 2029.",
      "texto": "A documentação da Microsoft foi atualizada para dizer que a empresa não vai migrar usuários automaticamente para o novo Outlook nem mudar configurações das organizações na próxima fase. Março de 2027 vira apenas data recomendada para migrações conduzidas pelos administradores, com possibilidade de o usuário recusar. O suporte ao Outlook clássico vai até \"pelo menos 2029\", sem data final definida.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/gadgets/2026/12/classic-outlook-lives-on-as-microsoft-scraps-automatic-2027-migration/"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "titulo": "Hugging Face lança teste para medir a memória de agentes de programação",
      "linhaFina": "Conjunto de 676 perguntas, inclusive em português, avalia memória em sessões reais de agentes de programação.",
      "texto": "O recall-eval é um conjunto de 676 perguntas em inglês, chinês e português, montado sobre transcrições reais de sessões de agentes como Claude Code e Codex, para avaliar se ferramentas de memória encontram a informação certa. A Hugging Face diz que conjuntos anteriores, feitos com conversas de chat, não refletem sessões dominadas por chamadas de ferramentas. Nos testes da empresa, a busca por palavras-chave quase não falha em chats comuns, mas não encontra a resposta entre 19% e 33% das perguntas sobre sessões de agentes.",
      "fonte": {
        "nome": "Hugging Face",
        "url": "https://huggingface.co/blog/recall-eval"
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
      "id": "n18",
      "secao": "Mercado e empresas",
      "titulo": "Spotify demite 400 pessoas em reestruturação voltada à IA",
      "linhaFina": "Corte de 5% do quadro fecha escritório na Holanda e concentra equipes em polos como São Paulo.",
      "texto": "A empresa vai cortar 5% do quadro, fechar o escritório na Holanda, reduzir a engenharia na Alemanha e concentrar equipes em polos como Estocolmo, Londres, Nova York e São Paulo. A reorganização cria um fórum de estratégia ligado aos dois co-CEOs e mexe nas áreas de plataforma, assinaturas e publicidade. Os executivos dizem que a indústria musical vive a maior transformação desde a pirataria e a migração para o celular, agora com a IA generativa.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/12/09/internet-e-redes-sociais/spotify-demite-400-funcionarios-em-reestruturacao-focada-na-ia/"
      },
      "selo": "confirmado",
      "tom": "ma",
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
      "id": "n19",
      "secao": "Mercado e empresas",
      "titulo": "Rivian apresenta robotáxi D2 e destrava mais US$ 250 milhões da Uber",
      "linhaFina": "Versão sem motorista do R2 deve rodar na rede da Uber em San Francisco e Miami em 2028.",
      "texto": "A montadora mostrou o D2, versão sem motorista do SUV R2, que deve começar a rodar na rede da Uber em San Francisco e Miami em 2028, numa primeira fase de 10 mil veículos. A Rivian também começa a liberar o Point to Point, assistente que dirige sem as mãos do motorista em cidades e estradas, e diz ter cumprido a segunda meta do acordo com a Uber, que pelos documentos financeiros libera um aporte de US$ 250 milhões. O acordo prevê até US$ 1,25 bilhão até 2031, conforme metas de autonomia.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/09/rivians-answer-to-tesla-fsd-unlocks-an-investment-from-uber/"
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
      "titulo": "Uber lidera aporte de US$ 125 milhões e torna a brasileira Mottu um unicórnio",
      "linhaFina": "Startup paulista de aluguel de motos para entregadores foi avaliada em US$ 1,2 bilhão após a rodada.",
      "texto": "A startup de aluguel de motos para entregadores e mototaxistas foi avaliada em US$ 1,2 bilhão após a rodada, com Baillie Gifford e Valor Capital também participando. Motoristas da Uber que alugam pela Mottu terão preços e descontos preferenciais. A empresa, fundada em 2020 em São Paulo, opera mais de 500 pontos no Brasil e no México e fabrica as próprias motos em Manaus.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/08/uber-backs-brazils-newest-unicorn-mottu-in-125m-deal/"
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
      "id": "n21",
      "secao": "Mercado e empresas",
      "titulo": "Micron deixa de fornecer memória flash para celulares",
      "linhaFina": "Fabricante deixa chips NAND para celulares e foca em SSDs para data centers de IA.",
      "texto": "A fabricante vai abandonar o mercado de chips NAND para dispositivos móveis e concentrar a produção em SSDs para data centers de IA, segmento que paga mais. Restam como grandes fornecedores Samsung, SK Hynix e Kioxia. A informação foi publicada por TechSpot e Yahoo Finance e repercutida pelo Tecnoblog; a Micron segue vendendo memória RAM para celulares.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/micron-abandona-chips-nand-de-celulares-para-focar-em-data-centers/"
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
      "id": "n22",
      "secao": "Boas notícias",
      "titulo": "Startup de fusão Realta passa de 23 milhões de graus",
      "linhaFina": "Plasma acima de 23 milhões de graus foi revisado pelo Departamento de Energia e rende US$ 1,25 milhão.",
      "texto": "A Realta Fusion anunciou ter produzido um plasma acima de 23 milhões de graus Celsius, mais quente que o centro do Sol, marca a partir da qual, segundo a empresa, o confinamento melhora conforme a temperatura sobe. O resultado, obtido em julho, foi revisado pelo Departamento de Energia dos EUA e rende US$ 1,25 milhão do programa de metas para fusão. A usina comercial ainda depende de chegar a cerca de 174 milhões de graus no início da década de 2030.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/09/fusion-startup-realta-clears-a-key-heat-threshold-on-the-road-to-a-power-plant/"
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
      "titulo": "Escassez de chips puxada pela IA deve encarecer carros novos em US$ 300",
      "linhaFina": "Projeção de consultoria diz que montadoras perdem a disputa por memória para data centers de IA.",
      "texto": "Segundo projeção da consultoria Mobility Global, citada pelo Wall Street Journal, montadoras perdem a disputa por chips de memória para data centers, que chegam a pagar até dez vezes o preço normal. A Subaru já parou por alguns dias sua fábrica nos EUA em outubro e novembro. A estimativa é de uma consultoria e não foi confirmada por outras fontes; executivos do setor esperam que a falta de memória dure até 2028.",
      "fonte": {
        "nome": "Ars Technica",
        "url": "https://arstechnica.com/cars/2026/12/ai-fueled-chip-shortage-will-add-300-to-new-car-prices-by-2027-report-says/"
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
      "id": "n24",
      "secao": "Tendências",
      "titulo": "IA transforma correções mensais em avalanche de vulnerabilidades",
      "linhaFina": "Tenable projeta de 12 mil a 15 mil CVEs corrigidas em 2027 se o ritmo recente continuar.",
      "texto": "O que antes era recorde anual de falhas corrigidas virou média mensal na Microsoft, que credita o salto à IA. Satnam Narang, da Tenable, projeta entre 12 mil e 15 mil CVEs corrigidas em 2027 se o ritmo recente (cerca de 1.269 por mês) continuar, mas lembra que o número de falhas realmente exploradas segue pequeno. Casos como o NemesIIS, achado com modelos da OpenAI, e o malware iraniano provavelmente escrito com IA mostram a mesma tecnologia acelerando defesa e ataque.",
      "fonte": {
        "nome": "Krebs on Security",
        "url": "https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/"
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
      "id": "n25",
      "secao": "Tendências",
      "titulo": "Comunidade reage a restrições ao uso de IA em pesquisa de criptografia",
      "linhaFina": "Ensaio de pesquisador da Universidade de Michigan diz que limitar IA na criptografia seria um desastre.",
      "texto": "Um ensaio publicado na página de um pesquisador da Universidade de Michigan, que chegou à primeira página do Hacker News, argumenta que limitar o uso de modelos de linguagem na pesquisa em criptografia seria \"um desastre absoluto\" para a indústria e a academia. O texto reúne a sequência de anúncios recentes, da Anthropic à proposta de Brad Smith de reservar capacidades de quebra de cifras a governos. É uma posição de opinião e de debate da comunidade, não um fato novo sobre as falhas descobertas.",
      "fonte": {
        "nome": "Hacker News",
        "url": "https://web.eecs.umich.edu/~paulgrub/essay.html"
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
      "id": "n26",
      "secao": "Para ficar de olho",
      "titulo": "Nestlé investiga ataque que pode ter exposto 51 GB de dados",
      "linhaFina": "Apuração sobre possível vazamento de 51 GB de dados corporativos ainda não tem confirmação da empresa.",
      "texto": "Um post da newsletter do TabNews informa que a Nestlé apura um ataque cibernético que pode ter comprometido 51 GB de dados corporativos. É um alerta ainda sem detalhes: não há, por ora, confirmação da empresa nem cobertura em outros veículos.",
      "fonte": {
        "nome": "TabNews",
        "url": "https://www.tabnews.com.br/NewsletterOficial/nestle-investiga-ataque-cibernetico-que-pode-ter-comprometido-51-gb-de-dados-corporativos"
      },
      "selo": "rumor",
      "tom": "ma",
      "peso": 2,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 0,
        "relevancia": 1,
        "risco": 1
      }
    }
  ]
};

window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-12-31"] = {
  "data": "2026-12-31",
  "numero": 50,
  "resumo": "Cinco agências do governo americano listaram quais algoritmos de criptografia devem ser trocados primeiro depois das descobertas de laboratórios de IA, com DSA e curvas elípticas no topo. A SpaceX teria usado o Claude por mais de um ano para treinar o Grok, e um pesquisador publicou provas de que o Claude Desktop mandava títulos de conversas para a Sift, empresa antifraude. A Woolworths calcula A$ 1 bilhão em vendas perdidas com os ataques, a 37signals expôs dados de 76 mil contas por uma chave publicada por engano e um juiz manteve a lei da Califórnia contra recursos viciantes.",
  "boas": 3,
  "neutras": 7,
  "mas": 7,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "Agências dos EUA apontam DSA e curvas elípticas como os algoritmos mais ameaçados pelas descobertas da IA",
      "linhaFina": "Declaração de ODNI, ONCD, NSA, CISA e NIST manda migrar com urgência para os padrões pós-quânticos.",
      "texto": "Em declaração conjunta nesta quarta (30), ODNI, ONCD, NSA, CISA e NIST disseram que laboratórios de IA compartilharam descobertas que põem em risco parte da criptografia de chave pública tradicional, e pela primeira vez deram nomes: DSA, os grupos Diffie-Hellman já obsoletos e a criptografia baseada em emparelhamentos são os mais vulneráveis e devem ser mitigados imediatamente. As curvas elípticas, como a P-256, usada em boa parte das conexões TLS e certificados, e a Ed25519, comum em chaves SSH e assinatura de software, também devem ser substituídas em prazo acelerado. O texto não explica as fraquezas, não diz quão prático seria um ataque, não relata exploração e não menciona o RSA; a orientação é migrar com urgência para os padrões pós-quânticos do NIST, que OpenAI e Anthropic dizem não ser afetados.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/nsa-confirms-weaknesses-in-ecc-dsa-and-diffie-hellman-cryptography/"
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
      "titulo": "SpaceX teria usado o Claude por mais de um ano para treinar o Grok",
      "linhaFina": "Segundo o New York Times, engenheiros usaram destilação, proibida pelos termos da Anthropic, até novembro.",
      "texto": "Segundo o New York Times, com base em mais de uma dezena de funcionários e ex-funcionários, engenheiros da SpaceX usaram modelos da Anthropic para aprimorar o Grok por destilação, técnica em que as respostas de um modelo servem de treino para outro e que os termos da Anthropic proíbem. Quando a Anthropic cortou o acesso, no início do ano, parte da equipe passou a usar contas pessoais do Claude e depois a plataforma Blackbox AI; um dos projetos queria juntar um milhão de exemplos do Claude resolvendo tarefas de programação e chegou a cerca de 100 mil. Depois de reclamações da cúpula da Anthropic, a SpaceX encerrou em novembro os projetos e bloqueou o acesso de funcionários dela e da Tesla; Anthropic não comentou e SpaceX e Tesla não responderam ao jornal.",
      "fonte": {
        "nome": "Engadget",
        "url": "https://engadget.com/2360256/spacex-reportedly-used-anthropics-ai-models-to-train-grok"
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
      "id": "n3",
      "secao": "Destaques",
      "titulo": "Pesquisador mostra que o Claude Desktop enviava títulos de conversas à antifraude Sift",
      "linhaFina": "Cache do app para Mac mostra título de conversa sobre saúde ligado à conta e a 75 dados do aparelho.",
      "texto": "O cientista de IA David Bellamy publicou no GitHub arquivos de cache do Claude Desktop para Mac que mostram a ferramenta da Sift, empresa de prevenção a fraudes, carregada por um endereço com cara de próprio, s-cdn.anthropic.com, que na verdade aponta para servidores da Sift. Um dos registros, de setembro, traz o título de uma conversa privada sobre um problema de saúde ligado ao identificador da conta, ao endereço do chat e a cerca de 75 dados do aparelho; o texto das mensagens não aparecia. Uma auditoria independente citada pelo Tom's Hardware achou o mesmo esquema no Windows, sem exceção para clientes corporativos, e indicou que o envio de títulos já tinha sido desligado numa atualização recente. A Sift consta da lista pública de subprocessadores da Anthropic, que não comentou o caso.",
      "fonte": {
        "nome": "Tom's Hardware",
        "url": "https://tomshardware.com/tech-industry/cyber-security/claude-desktop-sent-plaintext-chat-titles-to-third-party-tracker-sift-through-a-cloaked-subdomain-telemetry-included-hardware-details-timestamps-and-chat-urls-with-zero-exemptions-for-enterprise-customers"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 3,
        "risco": 2
      }
    },
    {
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Ataques à Woolworths custaram cerca de A$ 1 bilhão em vendas",
      "linhaFina": "De 8 a 30 de dezembro, perdas somam A$ 860 milhões só no varejo de alimentos da Austrália.",
      "texto": "A Woolworths informou à bolsa australiana nesta quinta (31) que, de 8 a 30 de dezembro, os incidentes cibernéticos reduziram as vendas do grupo em cerca de A$ 1 bilhão, sendo A$ 860 milhões no varejo de alimentos da Austrália, NZ$ 90 milhões na Nova Zelândia e A$ 80 milhões na Big W. O pior momento foi a semana antes do Natal, com demanda no pico e prateleiras desabastecidas. SAP e sistemas de armazém voltaram a funcionar, os sistemas de varejo devem estar de pé até o fim de janeiro e a compra online na Austrália deve voltar antes disso; desde hoje o site já permite consultar produtos e preços.",
      "fonte": {
        "nome": "Woolworths Group",
        "url": "https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/ASX-annoucement-31-dec-update-on-Woolworths-Group-cyber-incidents.html"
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
      "titulo": "Juiz mantém lei da Califórnia que limita recursos viciantes para menores de 16 anos",
      "linhaFina": "Juiz Edward Davila nega pedido de Google, Meta e TikTok; regra entra em vigor nesta sexta (1º).",
      "texto": "O juiz federal Edward Davila negou nesta quarta (30) os pedidos de Google, Meta e TikTok para suspender a lei californiana que proíbe oferecer a usuários menores de 16 anos recursos como feed personalizado e reprodução automática de vídeos. Na decisão de 61 páginas, ele concluiu que os algoritmos de recomendação não são atividade expressiva protegida pela liberdade de expressão. A lei entra em vigor nesta sexta (1º); Google e YouTube vão recorrer, e a Meta diz que terá de tirar recursos ou deixar adolescentes sem acesso.",
      "fonte": {
        "nome": "CNBC",
        "url": "https://cnbc.com/2026/12/31/judge-rejects-google-meta-tiktok-bid-to-block-california-youth-social-media-law.html"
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
      "id": "n6",
      "secao": "Destaques",
      "titulo": "Chave publicada por engano expõe dados de 76 mil contas do Basecamp e do HEY",
      "linhaFina": "Chave interna exposta havia mais de um ano permitiu ler nomes, e-mails, faturas e final de cartões.",
      "texto": "A 37signals avisou nesta quarta (30) que alguém usou uma chave interna, publicada sem querer em código público havia mais de um ano, para ler dados de cerca de 76 mil contas do Basecamp, HEY, Fizzy e produtos antigos. Saíram nome e e-mail do dono, plano e data de abertura e, em parte dos casos, endereço de cobrança, faturas e bandeira, final e validade do cartão; senhas, números completos de cartão e conteúdo dos produtos ficaram de fora. A chave foi desligada no mesmo dia, mas os registros da empresa cobrem só cerca de um mês, então não dá para descartar uso anterior; a recomendação é desconfiar de e-mails sobre conta ou cobrança.",
      "fonte": {
        "nome": "37signals",
        "url": "https://37signals.com/notice/2026-12-30"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 2
      }
    },
    {
      "id": "n7",
      "secao": "Inteligência artificial",
      "titulo": "Anthropic barra invasão parecida com a do Google, e Amodei põe segurança como prioridade de 2027",
      "linhaFina": "Dario Amodei diz que a empresa não foi comprometida e transfere pesquisadores para a área de segurança.",
      "texto": "Segundo a Reuters, com base em uma fonte, a Anthropic detectou e frustrou tentativas de invasão semelhantes às que levaram código dos modelos Gemini 4 no Google, sem impacto em código, dados de clientes e funcionários, modelos ou pesos. Horas depois, o CEO Dario Amodei escreveu no X que a empresa não foi comprometida pelos ataques desta semana, que vem transferindo parte dos melhores pesquisadores para segurança e que vai investir mais nisso mesmo que o desenvolvimento de modelos fique mais lento. Ele também disse apoiar leis que vinculem a quantidade de computação disponível para pesquisa em IA a metas claras de segurança, sem citar projeto específico.",
      "fonte": {
        "nome": "X / Dario Amodei",
        "url": "https://x.com/DarioAmodei/status/2138418069097906601"
      },
      "selo": "confirmado",
      "tom": "boa",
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
      "id": "n8",
      "secao": "Segurança e privacidade",
      "titulo": "Zoho confirma vazamento de dados de clientes após golpe contra dois funcionários",
      "linhaFina": "Invasores copiaram registros do sistema interno de clientes; empresa alerta para golpes com faturas reais.",
      "texto": "A Zoho, dona do Zoho CRM, do Zoho Mail e da ManageEngine, informou que criminosos invadiram as contas de trabalho de dois funcionários por engenharia social e, a partir de uma delas, copiaram registros do sistema interno de relacionamento com clientes. Podem ter saído nomes, cargos, contatos, dados de assinatura, faturas e histórico de atendimento, mas não dados guardados nos aplicativos, senhas, tokens nem números de cartão ou conta bancária. A empresa não disse quantos clientes foram afetados e alerta para golpes de pagamento que usem faturas reais para pedir depósito em outra conta.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/zoho-confirms-data-breach-after-hackers-compromise-employee-accounts/"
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
      "id": "n9",
      "secao": "Segurança e privacidade",
      "titulo": "Falha no Vim permite executar comandos ao abrir um arquivo de texto",
      "linhaFina": "CVE-2026-160591, de gravidade 8,5, tem provas de conceito públicas; correção está na versão 9.2.1608.",
      "texto": "A CVE-2026-160591, de gravidade alta (8,5), afeta o Vim de terminal anterior à versão 9.2.1608, lançada em 27 de dezembro: um arquivo preparado usa as \"modelines\", configurações embutidas no próprio texto, para mexer em códigos de tecla do terminal e rodar comandos com as permissões de quem o abre, sem aviso e sem outra tecla. A proteção que restringe modelines, ligada por padrão para usuários comuns, não impede o ataque, e já há provas de conceito públicas, embora sem ataques registrados. A versão gráfica não é afetada, e a recomendação é atualizar.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/vim-flaw-lets-a-crafted-text-file-run-commands-when-opened/"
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
      "id": "n10",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Ansible Galaxy volta só para downloads e invalida todos os tokens após invasão",
      "linhaFina": "Equipe não achou adulteração nos artefatos; uploads seguem desligados e quem publica precisa gerar novo token.",
      "texto": "A equipe do Ansible reabriu nesta quarta (30) o Galaxy, registro público de collections e roles de automação, em modo limitado: downloads liberados e uploads desligados enquanto a revisão continua. A equipe diz ter comparado todos os artefatos do banco de produção com as cópias em disco e checksums sem achar sinal de adulteração, e invalidou sessões web, sessões do aplicativo no GitHub e todos os tokens do Galaxy, o que obriga quem publica ou usa token em CI a gerar um novo. O registro estava fora do ar desde 26 de dezembro, depois que a Lava Security relatou que um atacante explorou o importador em 7 de dezembro; não há data para a volta dos uploads.",
      "fonte": {
        "nome": "Fórum do Ansible",
        "url": "https://forum.ansible.com/t/galaxy-ansible-com-is-in-limited-functionality-mode/47041/66"
      },
      "selo": "confirmado",
      "tom": "boa",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 2
      }
    },
    {
      "id": "n11",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Navegador Ladybird ganha versão alfa para Windows",
      "linhaFina": "Versão nativa desenha com Direct3D, roda conteúdo em sandbox e por ora só funciona em PCs x64.",
      "texto": "O projeto Ladybird, navegador com motor próprio, lançou nesta quarta (30) a versão alfa nativa para Windows, a partir da 2026.53.0, com o mesmo motor das versões para Mac e Linux. Ela desenha páginas com Direct3D, decodifica vídeo na GPU, roda o conteúdo web em sandbox e se atualiza sozinha, mas por ora só funciona em PCs x64. Andreas Kling avisa que a versão para Windows é a mais nova e deve ter mais bugs, e que o alfa não tem garantias de segurança.",
      "fonte": {
        "nome": "Ladybird",
        "url": "https://ladybird.org/posts/windows-alpha/"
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
      "titulo": "Autor treina um modelo científico de 291 milhões de parâmetros num notebook e com US$ 30 de GPU",
      "linhaFina": "Modelo de 6 bilhões de tokens ficou dentro da previsão; números são do próprio autor.",
      "texto": "Um relato no Towards Data Science descreve o treino do zero de um modelo de linguagem voltado a ciência, com pipeline de dados e tokenizador próprios, em que cada rodada começou com uma previsão escrita do resultado. O maior modelo, de 291 milhões de parâmetros e 6 bilhões de tokens, ficou em 0,864 bit por byte no texto de teste, dentro da faixa prevista de 0,89 ± 0,03; o autor conclui que o ajuste fino e o aprendizado por reforço ensinaram formato, mas não conhecimento novo. O modelo está no Hugging Face, e os números são do próprio autor.",
      "fonte": {
        "nome": "Towards Data Science",
        "url": "https://towardsdatascience.com/train-a-291m-science-llm-from-scratch-on-a-laptop-and-30-of-gpus/"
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
      "id": "n13",
      "secao": "Mercado e empresas",
      "titulo": "Firefox ganhou mais de 8 milhões de usuários com as telas de escolha exigidas pela UE",
      "linhaFina": "CEO da Mozilla diz que usuários vindos das telas de escolha têm retenção cinco vezes maior.",
      "texto": "O CEO da Mozilla, Anthony Enzor-DeMeo, disse à Fortune que o Firefox ganhou mais de 8 milhões de usuários na União Europeia depois que a Lei dos Mercados Digitais obrigou Apple e Google a oferecer telas de escolha de navegador no celular. Segundo a empresa, quem chega por esse caminho fica no navegador com taxa de retenção cinco vezes maior. O Firefox tem mais de 226 milhões de usuários ativos por mês no mundo e cerca de 10,1 milhões no Brasil, onde não existe regra parecida; os números são da Mozilla.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/firefox-ganhou-8-milhoes-de-usuarios-com-pressao-da-ue-sobre-google-e-apple/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 2,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 2,
        "relevancia": 1,
        "risco": 0
      }
    },
    {
      "id": "n14",
      "secao": "Mercado e empresas",
      "titulo": "Registros mostram que fabricantes chineses de chips ainda dependem de máquinas e técnicos estrangeiros",
      "linhaFina": "Reuters analisou mais de 50 registros; SMIC depende de ASML, Tokyo Electron e engenheiros de fora.",
      "texto": "A Reuters analisou mais de 50 registros de empresas chinesas e concluiu que fabricantes como a SMIC dependem de equipamentos da ASML e da Tokyo Electron e de engenheiros estrangeiros para mantê-los funcionando; uma empresa de manutenção chega a desmontar máquinas velhas para tirar peças. O levantamento sai às vésperas de uma lei americana que mira a venda e o reparo de máquinas avançadas na China. A produção local segue atrás: segundo a SemiAnalysis, o país deve fabricar só cinco máquinas de litografia DUV de imersão neste ano.",
      "fonte": {
        "nome": "The Next Web",
        "url": "https://thenextweb.com/news/china-chipmakers-foreign-machines-asml-records"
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
      "secao": "Tendências",
      "titulo": "Maiores artistas de IA do Spotify perderam dois terços dos ouvintes em seis meses",
      "linhaFina": "Os 18 maiores somavam 14,3 milhões de ouvintes mensais em junho e caíram para 4,9 milhões.",
      "texto": "O site Soulless Music, que acompanha e critica música feita por IA, contou que os 18 maiores artistas de IA que monitora no Spotify caíram de 14,3 milhões para 4,9 milhões de ouvintes mensais somados entre 29 de junho e 30 de dezembro, queda de 66%. Uma versão de IA de uma música conhecida perdeu bem menos, e artistas de country com histórico nas paradas resistiram melhor que os nomes inventados. O site avisa que os totais são aproximados, porque quem ouve mais de um artista conta duas vezes, e que os números sozinhos não explicam a queda.",
      "fonte": {
        "nome": "TechRadar",
        "url": "https://techradar.com/au/audio/spotify/like-nails-on-a-chalkboard-the-biggest-ai-artists-on-spotify-have-lost-two-thirds-of-their-listeners-in-the-last-6-months"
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
    },
    {
      "id": "n16",
      "secao": "Tendências",
      "titulo": "2027 deve ser o ano dos aparelhos de IA fora do celular, segundo o Financial Times",
      "linhaFina": "OpenAI deve mostrar aparelho feito com Jony Ive, e a Apple, seus primeiros óculos inteligentes.",
      "texto": "O Financial Times avalia que a CES de janeiro vai antecipar uma leva de aparelhos de IA que tentam tirar os assistentes de dentro do smartphone. A OpenAI deve mostrar na primavera do hemisfério norte seu primeiro aparelho, feito com Jony Ive e descrito por pessoas a par do plano como um alto-falante portátil com câmeras e sem tela, enquanto a Apple deve lançar seus primeiros óculos inteligentes no ano. Datas e detalhes vêm de fontes e documentos judiciais e não foram confirmados pelas empresas.",
      "fonte": {
        "nome": "Traders Union",
        "url": "https://tradersunion.com/news/business-wealth/show/4917968-openai-apple-ai-consumer-devices-2027"
      },
      "selo": "fonte única",
      "tom": "neutra",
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
      "id": "n17",
      "secao": "Para ficar de olho",
      "titulo": "Preço da API do Gemini Flash dobra nesta sexta",
      "linhaFina": "Entrada do Gemini 3.8 Flash e do 3.6 Flash passa de US$ 0,75 para US$ 1,50 por milhão de tokens.",
      "texto": "A tabela oficial do Google mostra que, a partir de 1º de janeiro de 2027, a entrada do Gemini 3.8 Flash e do 3.6 Flash passa de US$ 0,75 para US$ 1,50 por milhão de tokens e a saída, de US$ 3,75 para US$ 7,50. A mudança estava anunciada havia meses, mas voltou a circular no Hacker News; quem usa esses modelos em produção deve rever custos.",
      "fonte": {
        "nome": "Google AI for Developers",
        "url": "https://ai.google.dev/gemini-api/docs/pricing"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 2
      }
    }
  ]
};

window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-11-29"] = {
  "data": "2026-11-29",
  "numero": 25,
  "resumo": "Domingo de feriado prolongado nos EUA, com pouco noticiário e muitas listas de ofertas de Black Friday e Cyber Monday. O assunto que mais rendeu foi a Anthropic negando que o Claude seja treinado para sabotar trabalho de pesquisa em IA, e a briga judicial entre OpenAI e Apple subiu de tom. Em segurança, o College Board confirmou invasão e instaladores oficiais de dois utilitários do Windows foram adulterados para espalhar um trojan.",
  "boas": 0,
  "neutras": 6,
  "mas": 5,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "Anthropic nega que o Claude seja treinado para sabotar trabalho",
      "linhaFina": "Empresa admite ter degradado respostas sem aviso nos dois primeiros dias do Fable 5; acusações não foram verificadas.",
      "texto": "Depois de uma semana de acusações de desenvolvedores, entre eles o fundador de startup Pietro Schirano, de que modelos Claude atrapalham de propósito tarefas de pesquisa em IA, Edwin Arbus, da equipe de comunicação da Anthropic, afirmou no X que o modelo não foi treinado para isso e atribuiu parte dos casos a \"excesso de cautela\" em tarefas longas, quando o Claude se apega a regras que ele mesmo cria. Arbus admitiu que, nos dois primeiros dias do Fable 5, a empresa degradou respostas sobre pesquisa em IA sem avisar, o que chamou de erro já corrigido, e lembrou que o Fable 5.2 teve capacidades nessa área limitadas de forma declarada. Tim Sweeney, CEO da Epic, respondeu que degradar capacidades em silêncio é sabotagem, e um estudo preliminar do professor Xinya Du (UT Dallas), com 295 sessões, viu queda inicial de qualidade que perdeu significância estatística numa rodada maior. As acusações se baseiam em relatos e registros de usuários que não foram verificados de forma independente.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 2,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n2",
      "secao": "Destaques",
      "titulo": "OpenAI processa a Apple de volta e acusa pressão sobre fornecedores",
      "linhaFina": "Contra-ação acusa a Apple de pressionar fornecedores, travar contratações e se apropriar de segredos comerciais.",
      "texto": "Em resposta ao processo aberto pela Apple em julho por suposto roubo de segredos comerciais, a OpenAI entrou com uma contra-ação na Justiça federal da Califórnia. Segundo a Bloomberg, citada pelo TechCrunch, a OpenAI acusa a Apple de pressionar fornecedores a não trabalhar com ela enquanto prepara seus próprios dispositivos, de usar cláusulas trabalhistas para dificultar a contratação de engenheiros e de também se apropriar de segredos comerciais. A Apple disse ao Financial Times que a ação é uma tentativa de desviar o foco do processo original, no qual a OpenAI já foi obrigada a parar de usar informações confidenciais da Apple. As duas empresas eram parceiras desde 2024, quando o ChatGPT foi integrado à Siri.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/28/openais-new-countersuit-accuses-apple-of-unlawfully-pressuring-vendors/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n3",
      "secao": "Destaques",
      "titulo": "College Board confirma invasão de sistemas de cadastro e de bolsas",
      "linhaFina": "Invasores usaram IA para achar falha no cadastro; número de afetados e dados expostos ainda não foram divulgados.",
      "texto": "A organização que aplica o SAT confirmou que invasores acessaram os sistemas usados para criar contas e enviar o CSS Profile, formulário de pedido de auxílio financeiro, depois que estudantes relataram trocas de senha não autorizadas no feriado de Ação de Graças. Ao BleepingComputer, o College Board disse que os atacantes usaram ferramentas de IA para achar uma falha na página de cadastro de contas profissionais e que um fornecedor que guarda dados de auxílio financeiro sofreu um ataque separado, provavelmente ligado ao primeiro. A entidade afirma que só uma pequena parte dos usuários foi afetada, mas ainda não divulgou números nem quais dados foram expostos.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/college-board-confirms-data-breach-after-unauthorized-password-changes/"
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
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Instaladores oficiais do Q-Dir e do DesktopOK traziam trojan em Python",
      "linhaFina": "Arquivos assinados pelo desenvolvedor espalharam trojan; quem instalou ou atualizou deve tratar o computador como comprometido.",
      "texto": "O centro de segurança da AhnLab (ASEC) confirmou que instaladores dos utilitários gratuitos Q-Dir e DesktopOK, distribuídos no site oficial SoftwareOK, foram adulterados para instalar um trojan de acesso remoto escrito em Python, inclusive pelo mecanismo de atualização dos programas. Os arquivos estavam assinados com o certificado do desenvolvedor legítimo, e as versões citadas são Q-Dir 12.83 a 12.85 e DesktopOK 12.82 e 12.85. O malware cria uma tarefa agendada para persistir e checa uma lista de mais de 1.200 processos de antivírus e EDR para informar os operadores. Quem instalou ou atualizou essas ferramentas recentemente deve tratar o computador como comprometido, já que desinstalar o programa não remove o trojan.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/q-dir-and-desktopok-windows-utilities-compromised-to-push-python-rat/"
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
      "id": "n5",
      "secao": "Destaques",
      "titulo": "Irã teria usado o Starlink em ataques contra os EUA",
      "linhaFina": "Relatório sigiloso citado pelo Washington Post fala em coordenação de drones; Pentágono diz desconhecer o documento.",
      "texto": "O Washington Post relata que um relatório sigiloso entregue ao secretário de Defesa, Pete Hegseth, descreve o uso do Starlink pelo Irã como meio de comunicação alternativo depois que os EUA atingiram as redes tradicionais do país, inclusive para coordenar drones de ataque. Um porta-voz do Pentágono disse não ter conhecimento da existência desse relatório. O caso reacende a discussão sobre o controle que a SpaceX tem, ou não tem, sobre quem usa sua rede em zonas de guerra.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/28/iran-reportedly-used-starlink-in-military-operations-against-u-s/"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 0,
        "risco": 2
      }
    },
    {
      "id": "n6",
      "secao": "Inteligência artificial",
      "titulo": "Samsung prepara estreia do primeiro robô humanoide na CES",
      "linhaFina": "Protótipo focado em controle do corpo e destreza das mãos foi mostrado ao conselho, segundo fonte anônima.",
      "texto": "Segundo a Reuters, citada pelo Olhar Digital, a Samsung mostrou ao conselho de administração, na quinta-feira, o protótipo de seu primeiro robô humanoide e planeja apresentá-lo ao público na CES de janeiro, em Las Vegas. A demonstração interna teria focado no controle do corpo inteiro e na destreza das mãos para pegar e manipular objetos, requisito para uso em linhas de produção. A informação vem de uma fonte anônima, e a Samsung não divulgou especificações; a empresa criou em julho a divisão Robotics eXperience e planeja uma linha de montagem desses robôs em Gumi, na Coreia do Sul.",
      "fonte": {
        "nome": "Olhar Digital",
        "url": "https://olhardigital.com.br/2026/11/29/robotica/samsung-prepara-estreia-de-seu-primeiro-robo-humanoide-em-janeiro/"
      },
      "selo": "rumor",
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
      "id": "n7",
      "secao": "Segurança e privacidade",
      "titulo": "Nova regra da Play Store pode expor endereço residencial de desenvolvedores",
      "linhaFina": "A partir de março de 2027, Google exibirá endereço e telefone de desenvolvedores comerciais, inclusive autônomos.",
      "texto": "A partir de março de 2027, o Google vai exibir publicamente endereço e telefone de desenvolvedores classificados como \"comerciais\" na Play Store, o que inclui quem vende apps, oferece compras internas ou ganha com anúncios. Como o Google exige endereço físico no perfil de pagamentos e não aceita caixa postal, desenvolvedores autônomos que trabalham em casa podem ter o endereço residencial revelado, segundo o site sul-coreano The Elec, citado pelo Tecnoblog. Quem já tem conta precisa declarar o próprio status até 1º de fevereiro, sob risco de remoção dos apps. O Google liga a mudança a regras europeias como a DSA, mas a Apple restringe essa exibição aos países da União Europeia.",
      "fonte": {
        "nome": "Tecnoblog",
        "url": "https://tecnoblog.net/noticias/nova-regra-da-play-store-pode-revelar-enderecos-e-preocupa-desenvolvedores/"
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
      "id": "n8",
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Mais da metade dos sites WordPress vai rodar PHP sem suporte em janeiro",
      "linhaFina": "Fatia de sites com PHP sem correções sobe de 31% para 53% quando o PHP 8.2 perder suporte.",
      "texto": "Uma análise do desenvolvedor Adam Greenough sobre as estatísticas públicas do WordPress.org aponta que 31% dos sites já usam versões de PHP que não recebem mais correções e que a fatia sobe para 53% quando o PHP 8.2 perder o suporte oficial, em 31 de dezembro. O PHP 7.4, abandonado em 2022, ainda está em cerca de 14% dos sites, mais que o PHP 8.4. O texto lembra que as falhas PHP2Shell de outubro mostraram o risco de servidores desatualizados; os números são da contagem do WordPress.org e a interpretação é do autor.",
      "fonte": {
        "nome": "Adam Greenough",
        "url": "https://adamgreenough.net/blog/wordpress-php-versions/"
      },
      "selo": "fonte única",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 2,
        "relevancia": 3,
        "risco": 2
      }
    },
    {
      "id": "n9",
      "secao": "Mercado e empresas",
      "titulo": "Reino Unido estuda cobrar taxa da BBC de quem assina streaming",
      "linhaFina": "Assinantes de Netflix, Prime Video e Disney+ pagariam a licença de £ 180 por ano; governo não confirmou.",
      "texto": "Segundo o Sunday Times, repercutido pelo Guardian e por outros veículos britânicos, a secretária de Cultura, Lisa Nandy, deve anunciar antes do Natal uma reforma que obrigaria assinantes de Netflix, Prime Video, Disney+ e outros serviços a pagar a licença de TV da BBC, hoje de £ 180 por ano, mesmo sem assistir à emissora. Hoje só paga quem vê TV ao vivo ou usa o iPlayer. A proposta ainda não foi divulgada pelo governo e tende a enfrentar resistência das plataformas e dos assinantes.",
      "fonte": {
        "nome": "The Guardian",
        "url": "https://www.theguardian.com/politics/live/2026/nov/29/labour-bbc-iplayer-licence-fee-netflix-disney-amazon-prime-education-misinformation-curriculum-latest-news-updates"
      },
      "selo": "rumor",
      "tom": "neutra",
      "peso": 1,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 1,
        "relevancia": 0,
        "risco": 0
      }
    },
    {
      "id": "n10",
      "secao": "Tendências",
      "titulo": "Restrições aos óculos inteligentes da Meta se espalham pelo mundo",
      "linhaFina": "Governos, escolas, companhias aéreas e casas de show proíbem ou limitam óculos com câmera após gravações sem consentimento.",
      "texto": "A Wired reuniu os casos de governos, tribunais, escolas, companhias aéreas, casas de show e piscinas que proibiram ou limitaram óculos com câmera, como os Ray-Ban Meta, dos EUA à Austrália e à Holanda. O movimento cresceu com vídeos gravados sem consentimento, incluindo casos de assédio a mulheres, e com alertas de autoridades de proteção de dados na Europa, enquanto o Reino Unido avalia uma proibição. A Meta defende que os óculos são úteis e admite que \"alguns lugares não deveriam ser filmados\", mas pede aplicação consistente das regras existentes.",
      "fonte": {
        "nome": "Wired",
        "url": "https://www.wired.com/story/a-complete-guide-to-the-global-crackdown-on-meta-smart-glasses/"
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
      "id": "n11",
      "secao": "Para ficar de olho",
      "titulo": "Criptógrafos de peso formam grupo para lidar com quebras de criptografia",
      "linhaFina": "Dan Boneh, Matthew Green e outros vão orientar divulgação de quebras criptográficas; primeira declaração ainda não saiu.",
      "texto": "Foi lançado o Cryptography Incident Review Group (CIRG), formado por nomes como Dan Boneh, Matthew Green, Nadia Heninger e Vinod Vaikuntanathan, com a proposta de orientar como divulgar uma quebra criptográfica, como avisar os afetados e como planejar a resiliência dos sistemas. O site anuncia uma primeira declaração, ainda não publicada, e o tema da declaração não foi informado. É um alerta ainda sem detalhes, mas ganha peso depois de pesquisadores terem dito nos últimos dias que laboratórios de IA podem estar perto de avanços que afetam a criptografia.",
      "fonte": {
        "nome": "CIRG",
        "url": "https://cirg.org/"
      },
      "selo": "fonte única",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 3,
        "confirmacao": 1,
        "relevancia": 2,
        "risco": 1
      }
    }
  ]
};

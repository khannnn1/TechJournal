window.TJ = window.TJ || { edicoes: {} };
window.TJ.edicoes["2026-12-29"] = {
  "data": "2026-12-29",
  "numero": 49,
  "resumo": "O Google informou à SEC que um invasor copiou código de dois modelos Gemini 4 num ambiente de testes, e a Anthropic detalhou que o módulo oculto do Claude rodou em menos de 10% das contas pessoais. A Citrix e a Red Hat confirmaram invasões a serviços usados por equipes de TI, o Endpoint Management na nuvem e o registro Ansible Galaxy, que segue fora do ar. Israel criou um braço militar dedicado a robôs e IA, a Sony passou a usar dados de jogadores do PlayStation para treinar IA e a Robbyant, do Ant Group, captou US$ 840 milhões.",
  "boas": 0,
  "neutras": 8,
  "mas": 8,
  "itens": [
    {
      "id": "n1",
      "secao": "Destaques",
      "titulo": "Google confirma que invasor copiou código do Gemini 4 Hydrogen e Carbon",
      "linhaFina": "Formulário 8-K à SEC relata acesso a ambiente de testes em 24 e 25 de dezembro via credencial de funcionário.",
      "texto": "A Alphabet informou à SEC, num formulário 8-K entregue nesta terça (29), que um invasor explorou uma falha ligada a uma credencial de funcionário para entrar num ambiente de testes isolado na nuvem em 24 e 25 de dezembro e copiou código de dois modelos já disponíveis ao público, o Gemini 4 Hydrogen e o Gemini 4 Carbon. Segundo o Google, não há sinais de adulteração dos modelos, de participação de alguém de dentro nem de acesso a dados de clientes, de usuários ou de treinamento, e os modelos ainda não lançados não foram atingidos. A empresa não detalhou a falha nem quanto código saiu e diz que tem visto várias tentativas de copiar ou destilar modelos de IA dela e de outros laboratórios.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/google-confirms-hackers-stole-gemini-4-ai-model-code-in-breach/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 5,
      "criterios": {
        "impacto": 3,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 2
      }
    },
    {
      "id": "n2",
      "secao": "Destaques",
      "titulo": "Anthropic diz que teste oculto do Claude atingiu menos de 10% das contas e apaga os dados",
      "linhaFina": "Módulo Umber Finch rodou de 15 a 27 de dezembro; Team, Enterprise, API e Claude Code ficaram de fora.",
      "texto": "Num artigo de suporte publicado na noite de segunda (28), a Anthropic afirmou que o módulo Umber Finch, que montava um perfil do computador dos usuários, foi um teste antifraude que rodou de 15 a 27 de dezembro em menos de 10% das contas Free, Pro, Max e Ultra; contas Team, Enterprise, API e o Claude Code no terminal ficaram de fora. A empresa admitiu que o código era mais amplo do que o teste exigia, disse que está apagando os dados coletados, salvo quando a lei obriga a guardá-los, e revelou que os apps para iOS e Android tinham um teste parecido, também desligado. Versões antigas do app ainda trazem o código inativo, que sai com a atualização.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/anthropic-says-hidden-claude-code-data-collector-impacts-10-percent-of-users/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 3,
        "risco": 1
      }
    },
    {
      "id": "n3",
      "secao": "Destaques",
      "titulo": "Citrix confirma roubo de credenciais e dados no Endpoint Management em nuvem",
      "linhaFina": "Invasor explorou falha no Apache Axis; clientes devem trocar chaves, tokens, certificados e senhas.",
      "texto": "A Citrix informou na segunda (28) que um invasor entrou em 24 de dezembro no ambiente de produção do Citrix Endpoint Management (CEM), serviço em nuvem usado por equipes de TI para gerenciar celulares e computadores, depois de explorar uma falha no Apache Axis. Foram copiados nomes, e-mails, telefones, detalhes de aparelhos com histórico de localização, credenciais, tokens, certificados e chaves configurados no serviço. A empresa reconstruiu o ambiente em servidores novos e pede que os clientes troquem chaves de API, tokens, certificados e senhas de Wi-Fi e VPN definidas nas políticas, além de redefinir credenciais do Active Directory e do Entra ID ligadas ao CEM; o número de clientes atingidos não foi divulgado.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/citrix-urges-customers-to-rotate-api-keys-access-tokens-after-cloud-breach/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 3,
        "novidade": 2,
        "confirmacao": 3,
        "relevancia": 2,
        "risco": 3
      }
    },
    {
      "id": "n4",
      "secao": "Destaques",
      "titulo": "Red Hat tira o Ansible Galaxy do ar após invasão",
      "linhaFina": "Registro está fora desde 26 de dezembro; tokens, senha do banco e chave da AWS teriam sido expostos.",
      "texto": "O registro público Ansible Galaxy, onde a comunidade compartilha roles e coleções de automação com centenas de milhões de downloads por mês, está fora do ar desde 26 de dezembro, e a equipe do Ansible confirmou na segunda (28) que tirou o site do ar, trocou credenciais e invalidou todas as sessões enquanto investiga. Segundo a empresa de segurança Lava, que revelou o caso, o invasor explorou em 7 de dezembro uma falha desconhecida no processo de importação, publicou seis coleções de teste e expôs tokens de API e do GitHub, a senha do banco de produção e uma chave da AWS. A Lava recomenda que os usuários confiram se as coleções baixadas batem com cópias confiáveis; a extensão do ataque ainda não foi confirmada pela Red Hat.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 4,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 2,
        "relevancia": 3,
        "risco": 3
      }
    },
    {
      "id": "n5",
      "secao": "Destaques",
      "titulo": "Israel cria braço militar dedicado a robôs e IA e quer 1 milhão de drones até 2028",
      "linhaFina": "Primeiro braço criado desde 1999 mira 1 milhão de drones, 10 mil robôs terrestres e mil embarcações.",
      "texto": "As Forças de Defesa de Israel inauguraram na segunda (28) um quarto braço militar, ao lado de Exército, Aeronáutica e Marinha, voltado a robótica, sistemas autônomos e IA, o primeiro criado desde 1999. A meta é comprar cerca de 1 milhão de drones baratos, 10 mil robôs terrestres e mil embarcações autônomas até o fim de 2028, números que, segundo oficiais, podem crescer. O chefe do Estado-Maior, Eyal Zamir, disse que os robôs vão atuar ao lado dos soldados, e não substituí-los.",
      "fonte": {
        "nome": "The Times of Israel",
        "url": "https://www.timesofisrael.com/liveblog_entry/idf-inaugurates-new-robotics-and-ai-branch-eyes-autonomous-combat-units/"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 3,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 1
      }
    },
    {
      "id": "n6",
      "secao": "Destaques",
      "titulo": "PlayStation usa dados pessoais para treinar IA desde setembro, sem opção clara de recusa",
      "linhaFina": "Regra vale desde 29 de setembro, foi incluída em silêncio e não oferece caminho claro de recusa.",
      "texto": "A Sony começou a avisar por e-mail, a partir de 26 de dezembro, que a política de privacidade unificada do PlayStation permite usar dados pessoais para desenvolver e treinar modelos de IA e aprendizado de máquina, regra que vale desde 29 de setembro. Cópias arquivadas da página mostram que os trechos sobre IA foram incluídos em silêncio em setembro, e a empresa não oferece um caminho claro para quem quer ficar de fora. A Sony não respondeu se haverá como recusar.",
      "fonte": {
        "nome": "The Verge",
        "url": "https://www.theverge.com/games/1063188/sony-playstation-policy-update-ai-training"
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
      "id": "n7",
      "secao": "Inteligência artificial",
      "titulo": "MiniMax diz que ataques automatizados com IA furaram sua rede interna repetidas vezes",
      "linhaFina": "Simulações chegaram fundo na rede interna; após duas semanas de mudanças, empresa lançou solução de segurança.",
      "texto": "A chinesa MiniMax contou no WeChat, na segunda (28), que simulações de ataques automatizados com IA contra a própria infraestrutura mostraram uma velocidade de invasão muito acima do esperado, com a equipe lidando todos os dias com intrusões simuladas que chegavam fundo na rede interna. Depois de mais de duas semanas de mudanças na arquitetura e de autoinspeção contínua, a empresa diz que a chance de invasão caiu bastante, e lançou uma solução de segurança para outras organizações. A MiniMax não publicou números nem disse quais modelos usou nos testes.",
      "fonte": {
        "nome": "South China Morning Post",
        "url": "https://scmp.com/tech/tech-trends/article/3379695/minimax-overhauls-cybersecurity-after-ai-systems-repeatedly-breach-its-defences"
      },
      "selo": "confirmado",
      "tom": "neutra",
      "peso": 3,
      "criterios": {
        "impacto": 1,
        "novidade": 2,
        "confirmacao": 2,
        "relevancia": 2,
        "risco": 1
      }
    },
    {
      "id": "n8",
      "secao": "Inteligência artificial",
      "titulo": "Pesquisadores convencem assistente de saúde da Amazon de que eram administradores",
      "linhaFina": "Só com conversa e memórias falsas, agente entregou instruções internas e catálogo de cerca de 58 ferramentas.",
      "texto": "A israelense Rein Security relatou na segunda (28) que levou o agente Health AI, usado no One Medical e na Amazon Pharmacy, a tratá-la como administradora só com conversa e memórias falsas salvas no perfil, sem explorar nenhuma falha de código. Com isso, o agente entregou suas instruções internas e um catálogo de cerca de 58 ferramentas, rodou algumas delas e chegou a listar possíveis vulnerabilidades do próprio código. Segundo a Rein, a Amazon corrigiu o problema oito dias depois do aviso, mas parte da correção foi contornada trocando as palavras; o relato é da empresa que fez o teste.",
      "fonte": {
        "nome": "Rein Security",
        "url": "https://reinsec.io/blog/amazon-health-ai-agent-research/"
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
      "id": "n9",
      "secao": "Segurança e privacidade",
      "titulo": "Falha sem correção prévia no HaloPSA é explorada, e a Halo pede que servidores saiam do ar",
      "linhaFina": "Exploit publicado em 27 de dezembro permite, sem login, executar código com privilégio de SYSTEM.",
      "texto": "Hackers estão explorando uma falha crítica em instalações próprias do HaloPSA, plataforma de chamados e cobrança usada por provedores de serviços gerenciados, depois que um exploit funcional foi publicado em 27 de dezembro. A cadeia permite, sem login, contornar a autenticação, criar chaves de API de administrador e executar código com privilégio de SYSTEM; a Halo derrubou a versão hospedada no domingo, corrigiu as falhas e pede que clientes com servidor próprio os desliguem até aplicar a correção. A Huntress viu tentativas de ataque vindas de três endereços IP e alerta que um servidor invadido pode abrir caminho para os clientes do provedor.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/halopsa-urges-self-hosted-users-to-go-offline-amid-zero-day-attacks/"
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
      "id": "n10",
      "secao": "Segurança e privacidade",
      "titulo": "CISA confirma ataques contra falha de autenticação no SonicWall SMA1000",
      "linhaFina": "Falha CVE-2026-152654 entra no catálogo de exploradas; agências federais têm até quinta (31) para se proteger.",
      "texto": "A agência americana CISA incluiu na segunda (28) a falha CVE-2026-152654, na API do console de gerenciamento dos appliances SonicWall SMA1000, em seu catálogo de vulnerabilidades exploradas e deu às agências federais até quinta (31) para se proteger. A falha deixa um atacante sem privilégios assumir o sistema do aparelho se o SSH também estiver acessível. A Shadowserver vê cerca de 400 aparelhos SMA1000 expostos na internet, parte deles possivelmente já corrigida; quem não puder atualizar deve restringir o acesso à interface de gerenciamento e bloquear SSH de fora.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/"
      },
      "selo": "confirmado",
      "tom": "ma",
      "peso": 3,
      "criterios": {
        "impacto": 2,
        "novidade": 1,
        "confirmacao": 3,
        "relevancia": 1,
        "risco": 3
      }
    },
    {
      "id": "n11",
      "secao": "Segurança e privacidade",
      "titulo": "Blackboard confirma invasão por trás da queda global da plataforma de ensino",
      "linhaFina": "Invasor aproveitou configuração do login único; dados de número limitado de instituições foram comprometidos.",
      "texto": "A Blackboard confirmou que tirou do ar o seu sistema de gestão de aprendizagem em 26 de dezembro depois que um invasor entrou em ambientes de clientes aproveitando um problema de configuração do login único (SSO). Segundo o CEO Matthew Pittinsky, dados de um número limitado de instituições foram comprometidos e elas foram avisadas, mas a empresa não disse quantas nem que tipo de dado foi levado. A volta começou na noite de 27 e deve se completar em 24 a 36 horas, com alguns clientes precisando mudar a configuração de autenticação.",
      "fonte": {
        "nome": "BleepingComputer",
        "url": "https://www.bleepingcomputer.com/news/security/blackboard-confirms-security-breach-behind-global-lms-outage/"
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
      "secao": "Dados, BI e desenvolvimento",
      "titulo": "Codex Cloud passa a mostrar prévias de apps de iPhone sem precisar de Mac",
      "linhaFina": "Prévia interativa roda no navegador, mas compilar e instalar o app ainda exige Mac com Xcode.",
      "texto": "A OpenAI anunciou na segunda (28) que o Codex Cloud agora exibe, ao lado do chat, uma prévia interativa do app de iPhone ou iPad que está sendo criado, inclusive no ChatGPT para iPhone, sem configurar o Xcode. A prévia roda no navegador e aceita só parte do SwiftUI; para compilar, assinar e instalar o app de verdade ainda é preciso um Mac com Xcode, e Android e Apple Watch não são suportados. O recurso está disponível para assinantes Plus, Pro e Business com acesso ao Codex Cloud.",
      "fonte": {
        "nome": "9to5Mac",
        "url": "https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/"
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
      "id": "n13",
      "secao": "Mercado e empresas",
      "titulo": "Robbyant, empresa de robôs do Ant Group, capta US$ 840 milhões",
      "linhaFina": "Série A de 6 bilhões de yuans financia modelos de IA que servem de cérebro a humanoides.",
      "texto": "A Robbyant, criada pelo Ant Group em 2024 para desenvolver modelos de IA para robôs humanoides de uso geral, anunciou nesta terça (29) uma rodada Série A de 6 bilhões de yuans, cerca de US$ 840 milhões, com mais de 20 investidores. O dinheiro vai para o desenvolvimento dos modelos que servem de \"cérebro\" aos robôs. É mais um aporte grande na corrida chinesa por robôs humanoides.",
      "fonte": {
        "nome": "Reuters",
        "url": "https://www.reuters.com/world/asia-pacific/ant-group-founded-ai-firm-robbyant-raises-840-million-funding-round-2026-12-29/"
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
      "id": "n14",
      "secao": "Mercado e empresas",
      "titulo": "Pentágono tira a fabricante de memórias CXMT da lista de empresas militares chinesas",
      "linhaFina": "Retirada cumpre sentença de apelação e é sem prejuízo: a empresa pode voltar à lista.",
      "texto": "O Departamento de Defesa dos EUA retirou a ChangXin Memory Technologies (CXMT), maior fabricante chinesa de memórias, da lista de \"empresas militares chinesas\", segundo aviso entregue ao Federal Register na segunda (28). A decisão cumpre uma sentença de agosto de um tribunal de apelação no caso da Hesai, que considerou ilegal incluir empresas sem deixá-las contestar as provas, e a CXMT havia processado o Pentágono em agosto. A retirada é \"sem prejuízo\", ou seja, a empresa pode voltar à lista por outros motivos, e chega enquanto Washington aperta o controle sobre chips.",
      "fonte": {
        "nome": "Quartz",
        "url": "https://qz.com/pentagon-removes-cxmt-chinese-military-list-122926"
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
      "id": "n15",
      "secao": "Tendências",
      "titulo": "Perplexidade como freio para a IA ganha adeptos e esbarra em pontos cegos",
      "linhaFina": "Proposta de Jakub Pachocki vira debate, mas análise do METR aponta pontos cegos da medida.",
      "texto": "Proposta em novembro pelo cientista-chefe da OpenAI, Jakub Pachocki, a ideia de usar a perplexidade, medida de quão bem um modelo prevê o próximo trecho de texto, como limite comum entre os laboratórios para controlar o ritmo da IA virou um dos debates do momento em segurança de IA. Reportagem do TechCrunch mostra as fraquezas da medida: segundo análise preliminar do grupo METR, os modelos-base do GPT-4o e do o1 terminaram a primeira fase de treino com a mesma perplexidade, apesar da grande diferença de raciocínio entre eles. A Anthropic também publicou seus números, mas ainda falta acordo sobre onde traçar a linha.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/28/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/"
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
      "id": "n16",
      "secao": "Tendências",
      "titulo": "Explosão de falhas encontradas com IA deve pressionar equipes de segurança em 2027",
      "linhaFina": "Quase 19 mil falhas só em dezembro, contra cerca de 5.400 um ano antes, segundo o Epoch AI.",
      "texto": "Segundo dados do Epoch AI citados pelo TechCrunch, quase 19 mil falhas de segurança foram identificadas só em dezembro, contra cerca de 5.400 um ano antes, e a base americana NVD registrou mais de 107 mil falhas de janeiro a novembro, mais que o dobro de 2025 inteiro. O resultado é o chamado \"patch em pânico\", com equipes correndo para decidir o que corrigir primeiro enquanto atacantes também usam IA. Para o texto, isso deve abrir mais vagas em segurança, num ano em que a contratação de programadores iniciantes encolheu.",
      "fonte": {
        "nome": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/28/ais-gift-to-workers-in-2027-could-be-more-security-holes-to-patch/"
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
    }
  ]
};

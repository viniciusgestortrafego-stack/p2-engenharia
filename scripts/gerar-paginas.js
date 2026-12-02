'use strict';

// Gera as páginas de serviço por cidade (public/*.html) e o sitemap.xml.
// Uso: npm run paginas
// Depois de editar o conteúdo abaixo, rode o comando e envie os arquivos gerados.

const fs = require('fs');
const path = require('path');

const SITE = 'https://p2engenhariaeavaliacoes.com.br';
const OUT = path.join(__dirname, '..', 'public');
const TODAY = '2026-12-02';
const MAPS = 'https://maps.google.com/?cid=4418492972867516478';

const GUARULHOS = ['Centro', 'Vila Augusta', 'Gopoúva', 'Macedo', 'Vila Galvão', 'Bonsucesso', 'Cumbica', 'Pimentas', 'Taboão', 'Picanço', 'Parque Cecap', 'Jardim Maia'];
const SAO_PAULO = ['Zona Norte', 'Zona Leste', 'Zona Oeste', 'Zona Sul', 'Centro', 'Tucuruvi', 'Santana', 'Vila Maria', 'Tatuapé', 'Penha', 'Mooca', 'Pinheiros'];

const pages = [
  {
    slug: 'avaliacao-de-imoveis-guarulhos',
    short: 'Avaliação de imóveis em Guarulhos',
    nav: 'Avaliação de imóveis em Guarulhos',
    title: 'Avaliação de Imóveis em Guarulhos e SP | P2 Engenharia',
    description: 'Avaliação de imóveis e laudo de avaliação em Guarulhos e SP, por engenharia credenciada ao Banco do Brasil e à Caixa. Compra, venda, inventário e garantias.',
    h1: 'Avaliação de imóveis em Guarulhos e São Paulo',
    eyebrow: 'Avaliações imobiliárias',
    lead: 'Descubra quanto o seu imóvel realmente vale, com laudo de avaliação técnico, fundamentado em normas da ABNT e feito por engenharia credenciada ao Banco do Brasil e à Caixa.',
    asideTitle: 'Quando fazer uma avaliação',
    aside: ['Compra e venda de imóvel', 'Inventário e partilha de bens', 'Garantia em financiamento ou empréstimo', 'Decisões de investimento', 'Processos judiciais e divórcios'],
    cidade: 'guarulhos',
    sections: [
      {
        type: 'text',
        h2: 'O que é a avaliação de imóveis e por que ela importa',
        paras: [
          'A avaliação de um imóvel é a determinação técnica do seu valor de mercado. Ela não é uma opinião: é um trabalho de engenharia que considera as características do imóvel, a região, a documentação e o comportamento do mercado, e termina em um laudo que pode ser apresentado a bancos, cartórios, advogados e à Justiça.',
          'Quem decide pelo "achismo" costuma errar para os dois lados: vende abaixo do que o imóvel vale ou deixa de vender por pedir um preço fora da realidade. Em inventários e partilhas, um valor sem respaldo ainda pode gerar disputa entre herdeiros.'
        ]
      },
      {
        type: 'cards',
        h2: 'Em quais situações o laudo de avaliação é usado',
        cards: [
          { t: 'Compra e venda', d: 'Para definir um preço de venda coerente ou conferir se o valor pedido por um imóvel está de acordo com o mercado.' },
          { t: 'Inventário e partilha', d: 'Para dar uma base técnica e neutra ao valor dos bens que serão divididos entre os herdeiros.' },
          { t: 'Garantias e financiamentos', d: 'Para instituições financeiras e para quem oferece o imóvel como garantia em operações de crédito.' },
          { t: 'Investimentos', d: 'Para analisar se um imóvel, terreno ou galpão faz sentido como investimento antes de fechar negócio.' },
          { t: 'Divórcio e dissolução societária', d: 'Para atribuir valor a imóveis que entram na divisão de bens entre as partes.' },
          { t: 'Processos judiciais', d: 'Para apoiar advogados e partes com avaliações técnicas e pareceres em ações que envolvem imóveis.' }
        ]
      },
      {
        type: 'text',
        h2: 'Quais imóveis a P2 avalia',
        paras: ['A P2 avalia apartamentos, casas, terrenos, imóveis comerciais, galpões, imóveis industriais e outros patrimônios. A abordagem muda conforme o tipo de imóvel e a finalidade do laudo.'],
        list: ['Apartamentos e casas residenciais', 'Terrenos e lotes', 'Salas, lojas e imóveis comerciais', 'Galpões e imóveis industriais']
      },
      {
        type: 'steps',
        h2: 'Como funciona a avaliação',
        steps: [
          { t: 'Conversa inicial', d: 'Você explica a finalidade da avaliação e quais documentos do imóvel estão disponíveis.' },
          { t: 'Vistoria no imóvel', d: 'A equipe vai até o imóvel, observa as condições, as características e o entorno, e registra tudo.' },
          { t: 'Pesquisa e análise de mercado', d: 'São analisados dados de mercado da região e escolhido o método adequado, conforme as normas técnicas aplicáveis.' },
          { t: 'Laudo de avaliação', d: 'Você recebe o laudo com o valor, a metodologia e a fundamentação, assinado por profissional habilitado.' }
        ]
      },
      {
        type: 'text',
        h2: 'Credenciada ao Banco do Brasil e à Caixa',
        paras: [
          'A P2 é uma empresa de engenharia credenciada ao Banco do Brasil e à Caixa Econômica Federal. A avaliação é conduzida por Thuany, que está à frente da área de Avaliações Imobiliárias, com apoio de profissionais especializados conforme a demanda de cada imóvel.',
          'O valor do trabalho depende do tipo de imóvel, da finalidade, do escopo, da documentação disponível e da complexidade. Para saber o investimento, conte o seu caso: a P2 retorna com a abordagem técnica mais adequada.'
        ]
      }
    ],
    faq: [
      ['Qual a diferença entre avaliação de engenharia e a opinião de um corretor?', 'A opinião de mercado do corretor ajuda a precificar para a venda, mas não é um laudo técnico. A avaliação de engenharia segue metodologia e normas da ABNT, traz fundamentação e responsabilidade técnica, e pode ser usada em bancos, inventários e processos judiciais.'],
      ['Preciso de laudo de avaliação para inventário?', 'Em muitos casos o valor dos bens precisa ser comprovado e, quando há divergência entre herdeiros, um laudo técnico ajuda a trazer um valor neutro e fundamentado. A P2 orienta sobre a necessidade conforme a sua situação.'],
      ['A P2 atende em Guarulhos e em São Paulo?', 'Sim. A P2 atende Guarulhos, a cidade de São Paulo e a Grande São Paulo, indo até o imóvel para fazer a vistoria.'],
      ['Quanto custa uma avaliação de imóvel?', 'O valor depende do tipo de imóvel, da finalidade da avaliação, do escopo, da documentação e da complexidade. Envie o seu caso pelo formulário ou WhatsApp para receber a orientação.'],
      ['Quais documentos preciso ter em mãos?', 'Normalmente a matrícula atualizada, o IPTU e, quando houver, plantas e documentos do condomínio. Se faltar algo, a P2 informa o que é possível conseguir durante o trabalho.']
    ],
    related: ['avaliacao-de-imoveis-sao-paulo', 'perito-engenheiro-pericia-guarulhos', 'vistoria-de-imoveis-guarulhos']
  },
  {
    slug: 'avaliacao-de-imoveis-sao-paulo',
    short: 'Avaliação de imóveis em São Paulo',
    nav: 'Avaliação de imóveis em São Paulo',
    title: 'Avaliação de Imóveis em São Paulo | P2 Engenharia',
    description: 'Laudo de avaliação de imóveis na cidade de São Paulo, com vistoria no local. Engenharia credenciada ao Banco do Brasil e à Caixa.',
    h1: 'Avaliação de imóveis em São Paulo',
    eyebrow: 'Avaliações imobiliárias · São Paulo',
    lead: 'Laudo de avaliação para imóveis na capital paulista, com vistoria no local e análise do mercado da região, por uma engenharia credenciada ao Banco do Brasil e à Caixa.',
    asideTitle: 'Imóveis que avaliamos na capital',
    aside: ['Apartamentos em edifícios e condomínios', 'Casas e sobrados', 'Salas, lojas e conjuntos comerciais', 'Galpões e imóveis industriais', 'Terrenos'],
    cidade: 'sp',
    sections: [
      {
        type: 'text',
        h2: 'Cada região de São Paulo tem um mercado diferente',
        paras: [
          'São Paulo não tem um único preço de metro quadrado. Dentro da mesma zona, o valor muda de uma rua para outra, conforme o padrão da construção, a idade do prédio, a infraestrutura, o acesso ao transporte e a demanda do bairro. Por isso a avaliação precisa olhar o imóvel e a vizinhança, e não aplicar uma média da cidade.',
          'A P2 vai até o imóvel, registra as condições reais e compara com dados de mercado da própria região para chegar a um valor tecnicamente defensável.'
        ]
      },
      {
        type: 'cards',
        h2: 'Quando o laudo de avaliação é necessário na capital',
        cards: [
          { t: 'Venda e compra', d: 'Definir o preço de venda ou conferir o valor pedido antes de fechar negócio.' },
          { t: 'Inventário', d: 'Estabelecer um valor técnico para imóveis que serão partilhados entre herdeiros.' },
          { t: 'Crédito e garantia', d: 'Atender a exigências de bancos e instituições financeiras sobre o valor do imóvel dado em garantia.' },
          { t: 'Empresas e patrimônio', d: 'Avaliar galpões, lojas e imóveis de empresas para balanço, reorganização ou investimento.' }
        ]
      },
      {
        type: 'text',
        h2: 'Atendimento sem deslocamento para você',
        paras: [
          'A P2 não depende de você ir a um escritório: a equipe vai até o imóvel, em qualquer região da cidade de São Paulo, e todo o contato inicial pode ser feito pelo formulário ou pelo WhatsApp.',
          'O laudo é entregue com a metodologia, a fundamentação do valor e a assinatura de profissional habilitado, pronto para ser apresentado a bancos, cartórios, advogados ou à Justiça.'
        ],
        list: ['Vistoria no local, com registro fotográfico', 'Pesquisa de mercado da região do imóvel', 'Metodologia conforme as normas técnicas da ABNT', 'Laudo com responsabilidade técnica']
      }
    ],
    faq: [
      ['A P2 avalia imóveis em toda a cidade de São Paulo?', 'Sim. A P2 atende as zonas norte, leste, oeste e sul e o centro, além de Guarulhos e da Grande São Paulo.'],
      ['O laudo de avaliação serve para financiamento?', 'A P2 é credenciada ao Banco do Brasil e à Caixa. Cada instituição tem seus próprios requisitos; conte o seu caso para a P2 orientar o que é necessário no seu processo.'],
      ['Em quanto tempo recebo o laudo?', 'O prazo depende do tipo de imóvel, da finalidade e da documentação disponível. Informe o seu caso para receber uma estimativa.'],
      ['Preciso estar presente na vistoria?', 'É importante que alguém dê acesso ao imóvel. Combinamos dia e horário conforme a sua disponibilidade.']
    ],
    related: ['avaliacao-de-imoveis-guarulhos', 'inspecao-predial-sao-paulo', 'perito-engenheiro-pericia-guarulhos']
  },
  {
    slug: 'inspecao-predial-guarulhos',
    short: 'Inspeção predial em Guarulhos',
    nav: 'Inspeção predial em Guarulhos',
    title: 'Inspeção Predial em Guarulhos e SP | P2 Engenharia',
    description: 'Inspeção predial para condomínios, síndicos e administradoras em Guarulhos e SP. Laudo com irregularidades por grau de risco e prioridades de manutenção.',
    h1: 'Inspeção predial em Guarulhos e São Paulo',
    eyebrow: 'Vistorias e inspeções',
    lead: 'Inspeção técnica de edifícios e condomínios para identificar problemas, classificar os riscos e dar ao síndico e à administradora um caminho claro de manutenção.',
    asideTitle: 'Para quem é',
    aside: ['Condomínios residenciais e comerciais', 'Síndicos e síndicos profissionais', 'Administradoras de condomínio', 'Construtoras e incorporadoras', 'Proprietários de edifícios'],
    cidade: 'guarulhos',
    sections: [
      {
        type: 'text',
        h2: 'O que é a inspeção predial',
        paras: [
          'A inspeção predial é a análise técnica das condições de uma edificação: como ela está, como é usada e como é mantida. A referência normativa é a ABNT NBR 16747, que trata de diretrizes, conceitos, terminologia e procedimento da inspeção predial.',
          'O resultado é um laudo que lista as anomalias e falhas encontradas, classifica cada uma por grau de risco e indica a prioridade de intervenção. Com isso, o condomínio deixa de agir só quando o problema aparece e passa a planejar a manutenção.'
        ]
      },
      {
        type: 'cards',
        h2: 'O que costuma ser analisado',
        cards: [
          { t: 'Fachadas e revestimentos', d: 'Fissuras, destacamentos, infiltrações e condições de esquadrias e elementos externos.' },
          { t: 'Coberturas e impermeabilização', d: 'Telhados, lajes, calhas, rufos e sistemas de impermeabilização, origem comum de infiltrações.' },
          { t: 'Estrutura aparente', d: 'Sinais visíveis como fissuras, trincas, corrosão de armaduras e deformações.' },
          { t: 'Áreas comuns', d: 'Garagens, escadas, halls, reservatórios, casas de máquinas e demais áreas de uso coletivo.' },
          { t: 'Instalações', d: 'Condições aparentes das instalações hidráulicas, elétricas e de segurança, no escopo da inspeção.' },
          { t: 'Manutenção', d: 'Como a manutenção está sendo conduzida e quais ações precisam de planejamento.' }
        ]
      },
      {
        type: 'steps',
        h2: 'Como é feita a inspeção',
        steps: [
          { t: 'Levantamento inicial', d: 'Conversa com o síndico ou a administradora e análise dos documentos disponíveis do edifício.' },
          { t: 'Inspeção no local', d: 'Vistoria das áreas e sistemas do edifício, com registro fotográfico das anomalias.' },
          { t: 'Classificação dos riscos', d: 'Cada irregularidade recebe uma classificação de risco e uma prioridade de ação.' },
          { t: 'Laudo e recomendações', d: 'Entrega do laudo com o diagnóstico e as providências recomendadas, em linguagem clara.' }
        ]
      },
      {
        type: 'text',
        h2: 'Suporte para o síndico decidir com segurança',
        paras: [
          'O síndico não precisa decidir sozinho sobre um problema técnico do condomínio. A P2 documenta o cenário e entrega elementos para que condomínio, síndico e administradora compreendam o problema antes de definir as providências, orçar obras e apresentar o assunto em assembleia.',
          'Algumas cidades têm legislação própria sobre inspeção predial periódica. A P2 orienta o seu condomínio sobre o que se aplica ao seu caso.'
        ]
      }
    ],
    faq: [
      ['Qual a diferença entre vistoria e inspeção predial?', 'A vistoria registra o estado de um imóvel para uma finalidade específica, como entrega, locação ou documentação. A inspeção predial é uma análise mais ampla da edificação, com classificação de riscos e recomendações de manutenção.'],
      ['Inspeção predial é obrigatória em Guarulhos?', 'A exigência depende da legislação municipal e do tipo de edificação. A P2 orienta o seu condomínio sobre o que se aplica e, mesmo quando não há obrigação, a inspeção periódica é uma boa prática de manutenção.'],
      ['De quanto em quanto tempo fazer a inspeção?', 'A periodicidade depende da idade, do uso e do estado da edificação. Um laudo anterior ajuda a definir o intervalo adequado para o seu prédio.'],
      ['A P2 atende condomínios em São Paulo também?', 'Sim. A P2 atende Guarulhos, São Paulo e a Grande São Paulo.'],
      ['Como pedir um orçamento?', 'Envie o seu caso pelo formulário ou pelo WhatsApp, informando o tipo e o porte do edifício. A P2 retorna com a abordagem recomendada.']
    ],
    related: ['inspecao-predial-sao-paulo', 'engenharia-diagnostica-guarulhos', 'vistoria-de-imoveis-guarulhos']
  },
  {
    slug: 'inspecao-predial-sao-paulo',
    short: 'Inspeção predial em São Paulo',
    nav: 'Inspeção predial em São Paulo',
    title: 'Inspeção Predial em São Paulo | P2 Engenharia',
    description: 'Inspeção predial e laudo técnico para condomínios e edifícios na cidade de São Paulo. Apoio a síndicos e administradoras na priorização da manutenção.',
    h1: 'Inspeção predial em São Paulo',
    eyebrow: 'Vistorias e inspeções · São Paulo',
    lead: 'Laudo de inspeção predial para edifícios e condomínios da capital, com problemas classificados por risco e uma ordem de prioridade para a manutenção.',
    asideTitle: 'O laudo ajuda a',
    aside: ['Planejar a manutenção do edifício', 'Priorizar o que é urgente', 'Orçar obras com mais segurança', 'Apresentar o assunto em assembleia', 'Documentar a condição do prédio'],
    cidade: 'sp',
    sections: [
      {
        type: 'text',
        h2: 'Edifícios da capital pedem manutenção planejada',
        paras: [
          'Edifícios residenciais e comerciais de São Paulo convivem com chuvas intensas, poluição e uso contínuo das áreas comuns. Fachadas, coberturas, impermeabilizações e reservatórios são sistemas que se desgastam com o tempo e que, sem acompanhamento, viram infiltrações, destacamentos e obras emergenciais.',
          'A inspeção predial mostra o estado real da edificação antes que o problema aumente de custo. A manutenção, por sua vez, é tratada pela ABNT NBR 5674, que trata da gestão de manutenção de edificações, e o laudo de inspeção é um ponto de partida para organizá-la.'
        ]
      },
      {
        type: 'cards',
        h2: 'Como o laudo é útil para o condomínio',
        cards: [
          { t: 'Para o síndico', d: 'Um documento técnico para fundamentar decisões e mostrar aos condôminos por que cada obra é necessária.' },
          { t: 'Para a administradora', d: 'Base para organizar contratos, cotações de obras e o cronograma de manutenção do edifício.' },
          { t: 'Para a assembleia', d: 'Linguagem clara para explicar o problema, o risco e a prioridade das providências.' },
          { t: 'Para o futuro', d: 'Registro da condição do prédio, útil para acompanhar a evolução das anomalias ao longo do tempo.' }
        ]
      },
      {
        type: 'text',
        h2: 'Atendimento em toda a cidade',
        paras: [
          'A P2 vai até o edifício em qualquer região de São Paulo, faz a inspeção das áreas e sistemas, e entrega o laudo com o diagnóstico e as recomendações. O contato inicial pode ser feito pelo formulário ou pelo WhatsApp.',
          'Se o edifício já tem um problema específico, como infiltração ou fissuras na fachada, a P2 também atua com engenharia diagnóstica para investigar a causa.'
        ],
        list: ['Inspeção das áreas comuns, fachadas e coberturas', 'Classificação das irregularidades por grau de risco', 'Registro fotográfico das anomalias', 'Laudo com recomendações de intervenção']
      }
    ],
    faq: [
      ['A P2 faz inspeção predial em condomínios de São Paulo?', 'Sim. A P2 atende as diferentes regiões da cidade de São Paulo, além de Guarulhos e da Grande São Paulo.'],
      ['O laudo ajuda a justificar obras em assembleia?', 'Sim. O laudo documenta o problema, o risco e a prioridade das providências, o que facilita explicar aos condôminos a necessidade de cada intervenção.'],
      ['Posso contratar só uma análise de um problema específico?', 'Sim. Para um problema pontual, como infiltração ou fissuras, a P2 pode atuar com engenharia diagnóstica, sem uma inspeção completa do edifício.'],
      ['Como solicitar um orçamento?', 'Envie o caso pelo formulário ou pelo WhatsApp com o tipo e o porte do edifício. A P2 retorna com a abordagem recomendada.']
    ],
    related: ['inspecao-predial-guarulhos', 'engenharia-diagnostica-guarulhos', 'avaliacao-de-imoveis-sao-paulo']
  },
  {
    slug: 'engenharia-diagnostica-guarulhos',
    short: 'Engenharia diagnóstica em Guarulhos',
    nav: 'Engenharia diagnóstica e infiltrações',
    title: 'Infiltração e Engenharia Diagnóstica em Guarulhos | P2',
    description: 'Investigação técnica de infiltrações, fissuras, trincas e outras patologias em imóveis e condomínios de Guarulhos e São Paulo, com laudo e recomendações.',
    h1: 'Engenharia diagnóstica, infiltrações e fissuras em Guarulhos e São Paulo',
    eyebrow: 'Engenharia diagnóstica e patologias',
    lead: 'Infiltração, mofo, fissura ou trinca? A P2 investiga a origem do problema, avalia o risco e documenta tudo em um laudo técnico, para você decidir o que fazer.',
    asideTitle: 'Problemas que investigamos',
    aside: ['Infiltrações e umidade', 'Fissuras, trincas e rachaduras', 'Problemas em fachadas', 'Problemas em coberturas e lajes', 'Descolamento de revestimentos'],
    cidade: 'guarulhos',
    sections: [
      {
        type: 'text',
        h2: 'O que é engenharia diagnóstica',
        paras: [
          'Engenharia diagnóstica é a investigação técnica de problemas em construções: entender o que está acontecendo, por que está acontecendo, qual o risco e o que precisa ser feito. É a diferença entre tratar apenas o sintoma, como pintar sobre uma mancha, e resolver a causa.',
          'O trabalho de diagnóstico evita gastos repetidos com reparos que não resolvem. Quando o problema volta depois da obra, quase sempre a origem não foi corretamente identificada.'
        ]
      },
      {
        type: 'cards',
        h2: 'Problemas comuns e o que a investigação responde',
        cards: [
          { t: 'Infiltrações e umidade', d: 'De onde vem a água: cobertura, fachada, laje, tubulação, solo ou condensação? Qual caminho ela percorre até aparecer?' },
          { t: 'Fissuras, trincas e rachaduras', d: 'A abertura é estável ou está evoluindo? Está ligada à estrutura, à movimentação de materiais ou a outra causa?' },
          { t: 'Fachadas', d: 'Por que o revestimento está soltando ou manchando, e qual o risco para quem circula embaixo?' },
          { t: 'Coberturas e lajes', d: 'Quais falhas de impermeabilização, caimento ou drenagem estão causando infiltrações abaixo?' },
          { t: 'Corrosão e manchas', d: 'Ferragens expostas, manchas de ferrugem e desagregação do concreto indicam problemas que precisam de avaliação.' },
          { t: 'Pós-obra e entrega', d: 'Problemas que aparecem em imóveis novos ou recém-reformados e precisam ter a origem documentada.' }
        ]
      },
      {
        type: 'steps',
        h2: 'Como é o diagnóstico',
        steps: [
          { t: 'Relato do problema', d: 'Você conta o histórico: quando começou, em que épocas piora, se já houve reparo e se há obras ao redor.' },
          { t: 'Inspeção no local', d: 'Observação detalhada das manifestações, do entorno e dos elementos construtivos envolvidos, com registro fotográfico.' },
          { t: 'Investigação das causas', d: 'Análise das possíveis origens, com verificações e ensaios quando o caso exige.' },
          { t: 'Laudo técnico', d: 'Documento com as condições encontradas, as causas prováveis, os riscos, as implicações e os próximos passos recomendados.' }
        ]
      },
      {
        type: 'text',
        h2: 'Para condomínios, proprietários e advogados',
        paras: [
          'Em condomínios, o laudo ajuda o síndico a entender o problema, a definir a responsabilidade pelo reparo e a levar o assunto à assembleia com respaldo técnico. Em disputas entre vizinhos ou com construtoras, o laudo documenta a origem e a extensão do dano.',
          'O trabalho de engenharia diagnóstica é conduzido por José Victor, que está à frente das áreas de Engenharia Diagnóstica, Patologias, Vistorias e Obras, com apoio de profissionais especializados conforme a demanda.'
        ]
      }
    ],
    faq: [
      ['Como saber de onde vem a infiltração?', 'Só a inspeção técnica identifica com segurança: a água pode vir de cobertura, fachada, tubulações, laje ou do solo, e muitas vezes aparece longe do ponto de origem. A P2 investiga o caminho da água e indica a causa provável.'],
      ['Toda fissura é perigosa?', 'Não. Muitas fissuras são apenas movimentação de materiais, mas algumas podem indicar problema estrutural. Por isso é importante avaliar a localização, o padrão e se a abertura está evoluindo.'],
      ['O laudo ajuda a definir quem é responsável pelo reparo?', 'O laudo documenta a origem e a extensão do problema, o que é uma base importante para conversar com vizinhos, condomínio, construtora ou seguradora. A responsabilidade em si depende de cada caso.'],
      ['A P2 faz o reparo também?', 'A P2 também executa obras e reformas com acompanhamento técnico, mas o diagnóstico é independente: você pode usar o laudo para contratar quem preferir.'],
      ['Vocês atendem em Guarulhos e São Paulo?', 'Sim. A P2 atende Guarulhos, a cidade de São Paulo e a Grande São Paulo.']
    ],
    related: ['inspecao-predial-guarulhos', 'perito-engenheiro-pericia-guarulhos', 'reformas-e-obras-guarulhos']
  },
  {
    slug: 'perito-engenheiro-pericia-guarulhos',
    short: 'Perícia e assistência técnica em Guarulhos',
    nav: 'Perícia e assistência técnica',
    title: 'Perícia e Assistente Técnico de Engenharia | Guarulhos e SP',
    description: 'Assistência técnica, perícias, pareceres e quesitos de engenharia para advogados e partes em Guarulhos e SP. Engenharia legal em imóveis e obras.',
    h1: 'Perícia de engenharia e assistência técnica em Guarulhos e São Paulo',
    eyebrow: 'Engenharia legal e assistência técnica',
    lead: 'Suporte técnico de engenharia para advogados, empresas e proprietários em demandas que envolvem imóveis, obras e construção civil: quesitos, pareceres, perícias e análises técnicas.',
    asideTitle: 'O que a P2 pode elaborar',
    aside: ['Assistência técnica em processos', 'Quesitos para a perícia', 'Pareceres técnicos', 'Laudos e análises técnicas', 'Avaliações para fins judiciais'],
    cidade: 'guarulhos',
    sections: [
      {
        type: 'text',
        h2: 'Engenharia legal: quando a questão técnica chega à Justiça',
        paras: [
          'Conflitos sobre imóveis e obras quase sempre dependem de uma resposta técnica: houve falha de execução? De onde vem o dano? Qual o valor do prejuízo? Quanto vale o imóvel? A engenharia legal é a área que traduz essas perguntas em laudos e pareceres que podem ser usados em processos e negociações.',
          'A P2 atua como suporte técnico de advogados e partes, ajudando a entender o problema, a formular as perguntas certas e a avaliar as conclusões apresentadas no processo.'
        ]
      },
      {
        type: 'cards',
        h2: 'Como a P2 atua',
        cards: [
          { t: 'Assistente técnico', d: 'Acompanha a perícia, analisa o laudo do perito e elabora parecer técnico em defesa da parte contratante.' },
          { t: 'Quesitos', d: 'Ajuda o advogado a formular perguntas técnicas precisas, que direcionam a perícia ao que realmente importa.' },
          { t: 'Pareceres e laudos', d: 'Elabora pareceres e laudos técnicos sobre a condição de imóveis, obras e danos.' },
          { t: 'Avaliação de imóveis', d: 'Determina o valor de bens para ações judiciais, inventários e partilhas.' }
        ]
      },
      {
        type: 'text',
        h2: 'Situações em que esse suporte é útil',
        paras: ['Os casos mais comuns envolvem questões técnicas ligadas a imóveis e à construção civil:'],
        list: ['Defeitos e vícios construtivos em imóveis e obras', 'Infiltrações e danos entre unidades ou imóveis vizinhos', 'Divergências entre o que foi contratado e o que foi executado', 'Danos causados por obras vizinhas', 'Avaliação do valor de imóveis em disputas e partilhas', 'Condição do imóvel em locações e entregas']
      },
      {
        type: 'text',
        h2: 'Linguagem clara, também para quem não é da área',
        paras: [
          'O trabalho da P2 é explicar o problema técnico de forma compreensível para advogados, juízes e clientes, sem perder o rigor. Cada demanda é analisada antes de definir a abordagem; entre em contato com o seu caso para a P2 indicar o caminho adequado.'
        ]
      }
    ],
    faq: [
      ['O que faz um assistente técnico em um processo?', 'O assistente técnico é o profissional de confiança da parte. Ele acompanha a perícia, analisa o trabalho do perito e elabora um parecer técnico que apoia a posição do cliente e do advogado.'],
      ['A P2 pode me ajudar a elaborar os quesitos?', 'Sim. A P2 auxilia advogados e partes a formular quesitos técnicos claros e objetivos para a perícia.'],
      ['Preciso já ter um processo aberto para contratar?', 'Não. Muitas vezes um laudo ou parecer técnico antes do processo ajuda a entender o problema, negociar uma solução ou preparar a ação.'],
      ['A P2 atende em Guarulhos e em São Paulo?', 'Sim. A P2 atende Guarulhos, a cidade de São Paulo e a Grande São Paulo.']
    ],
    related: ['engenharia-diagnostica-guarulhos', 'avaliacao-de-imoveis-guarulhos', 'vistoria-de-imoveis-guarulhos']
  },
  {
    slug: 'vistoria-de-imoveis-guarulhos',
    short: 'Vistoria de imóveis em Guarulhos',
    nav: 'Vistoria de imóveis',
    title: 'Vistoria de Imóveis em Guarulhos e SP | P2 Engenharia',
    description: 'Vistoria técnica de imóveis em Guarulhos e SP: entrega de imóvel novo, vistoria cautelar, locação e recebimento de obra, com laudo e fotos.',
    h1: 'Vistoria de imóveis em Guarulhos e São Paulo',
    eyebrow: 'Vistorias e inspeções',
    lead: 'Vistoria técnica com laudo e registro fotográfico para receber um imóvel com segurança, documentar o estado de um imóvel ou se proteger de obras vizinhas.',
    asideTitle: 'Tipos de vistoria',
    aside: ['Entrega de imóvel novo', 'Vistoria cautelar de vizinhança', 'Recebimento de obra e reforma', 'Locação: entrada e saída', 'Compra de imóvel usado'],
    cidade: 'guarulhos',
    sections: [
      {
        type: 'text',
        h2: 'Por que fazer uma vistoria técnica',
        paras: [
          'Uma vistoria técnica registra, com critério de engenharia, o estado de um imóvel em determinado momento. Ela serve para identificar defeitos, comparar o que foi entregue com o que foi contratado e criar um documento que protege você em eventual discussão futura.',
          'Quem recebe um imóvel sem vistoria costuma descobrir os problemas depois de se mudar, quando já é mais difícil provar a origem e cobrar a correção.'
        ]
      },
      {
        type: 'cards',
        h2: 'Quando fazer cada tipo de vistoria',
        cards: [
          { t: 'Entrega de imóvel novo', d: 'Antes de aceitar as chaves, verificar acabamentos, esquadrias, instalações, impermeabilização e demais itens, e registrar pendências para a construtora corrigir.' },
          { t: 'Vistoria cautelar', d: 'Antes de uma obra vizinha, documentar o estado do seu imóvel e do entorno, para provar a condição anterior caso surjam danos depois.' },
          { t: 'Recebimento de obra ou reforma', d: 'Conferir se a execução está de acordo com o projeto e o escopo contratado antes de pagar a última parcela.' },
          { t: 'Locação', d: 'Registrar o estado do imóvel na entrada e na saída, evitando divergências entre locador e locatário.' },
          { t: 'Compra de imóvel usado', d: 'Identificar problemas aparentes e riscos antes de fechar o negócio.' },
          { t: 'Condomínios e áreas comuns', d: 'Documentar a condição de áreas e sistemas quando houver recebimento, troca de gestão ou obra.' }
        ]
      },
      {
        type: 'text',
        h2: 'O que você recebe',
        paras: ['Ao final, a P2 entrega um laudo organizado, para que você use o documento como base de negociação ou cobrança.'],
        list: ['Registro fotográfico dos itens vistoriados', 'Descrição das condições e das anomalias encontradas', 'Implicações técnicas e riscos observados', 'Recomendações e próximos passos possíveis']
      },
      {
        type: 'text',
        h2: 'Referências técnicas e garantias',
        paras: [
          'Para imóveis novos, a ABNT NBR 15575 define requisitos de desempenho de edificações habitacionais, e o Código Civil prevê garantia de cinco anos para solidez e segurança da construção. A vistoria ajuda a identificar o que deve ser exigido da construtora e a documentar o que foi encontrado.',
          'A P2 atende Guarulhos, a cidade de São Paulo e a Grande São Paulo, indo até o imóvel para fazer a vistoria.'
        ]
      }
    ],
    faq: [
      ['Vale a pena fazer vistoria na entrega do apartamento?', 'Sim. Defeitos de acabamento, instalações e impermeabilização são mais fáceis de cobrar quando registrados antes de aceitar o imóvel. O laudo reúne as pendências de forma técnica e organizada.'],
      ['O que é vistoria cautelar?', 'É a vistoria feita antes de uma obra vizinha, que registra a condição do imóvel e do entorno. Se aparecerem fissuras ou danos depois, o documento ajuda a mostrar que o estado era diferente antes.'],
      ['Qual a diferença entre vistoria e inspeção predial?', 'A vistoria registra a condição de um imóvel para uma finalidade específica. A inspeção predial analisa a edificação de forma mais ampla, classifica riscos e orienta a manutenção.'],
      ['A P2 faz vistoria em São Paulo?', 'Sim. Atendemos Guarulhos, a cidade de São Paulo e a Grande São Paulo.'],
      ['Como solicitar um orçamento?', 'Envie o seu caso pelo formulário ou pelo WhatsApp, informando o tipo de vistoria e o endereço aproximado do imóvel.']
    ],
    related: ['inspecao-predial-guarulhos', 'engenharia-diagnostica-guarulhos', 'reformas-e-obras-guarulhos']
  },
  {
    slug: 'reformas-e-obras-guarulhos',
    short: 'Reformas e obras em Guarulhos',
    nav: 'Projetos, obras e reformas',
    title: 'Reformas e Obras em Guarulhos e SP | P2 Engenharia',
    description: 'Projetos, obras e reformas com acompanhamento técnico de engenharia em Guarulhos e São Paulo. Veja obras concluídas: apartamento, casa, guarita e paisagismo.',
    h1: 'Projetos, obras e reformas em Guarulhos e São Paulo',
    eyebrow: 'Projetos, obras e reformas',
    lead: 'Reformas e obras acompanhadas por quem entende o imóvel tecnicamente, do projeto à entrega, com acompanhamento em cada etapa.',
    asideTitle: 'O que a P2 executa',
    aside: ['Reformas de apartamentos e casas', 'Projetos e execução de residências', 'Iluminação, sancas e acabamentos', 'Áreas externas e paisagismo', 'Correção de problemas construtivos'],
    cidade: 'guarulhos',
    gallery: [
      ['projetos/stefany-principal.jpg', 'Sala e jantar do apartamento de Stefany e Danilo com iluminação e mobiliário finalizados', 'Apartamento de Stefany e Danilo'],
      ['projetos/santana-gourmet.jpg', 'Espaço gourmet com marcenaria e mesa de madeira', 'Casa em Santana de Parnaíba'],
      ['projetos/guarita-principal.jpg', 'Guarita integrada ao jardim após a ambientação', 'Ambientalização da guarita']
    ],
    sections: [
      {
        type: 'text',
        h2: 'Uma segunda frente da P2: executar com respaldo técnico',
        paras: [
          'Além de avaliações, inspeções e laudos, a P2 atua em projetos, obras e reformas para clientes que valorizam qualidade de execução, acompanhamento profissional e mais segurança sobre o patrimônio.',
          'Como a equipe também trabalha com diagnóstico e patologias, a reforma é planejada olhando para a causa dos problemas do imóvel, e não só para o acabamento.'
        ]
      },
      {
        type: 'cards',
        h2: 'Obras concluídas',
        cards: [
          { t: 'Apartamento de Stefany e Danilo', d: 'Ambientação, iluminação e mobiliário completos para os diferentes ambientes do apartamento.' },
          { t: 'Casa em Santana de Parnaíba', d: 'Projeto e execução completos da residência, dos ambientes internos às áreas externas.' },
          { t: 'Ambientalização da guarita', d: 'Ambientação da guarita e integração paisagística do entorno, tornando o acesso mais acolhedor e funcional.' },
          { t: 'Reforma da Ana (em execução)', d: 'Execução de sanca e instalação das luminárias, integrando acabamento e iluminação aos ambientes.' }
        ]
      },
      {
        type: 'steps',
        h2: 'Como funciona uma obra com a P2',
        steps: [
          { t: 'Conversa e visita técnica', d: 'Entendemos o que você quer, visitamos o imóvel e identificamos as condições e os pontos de atenção.' },
          { t: 'Escopo e planejamento', d: 'Definição do que será feito, das etapas e dos prazos, com clareza sobre o que está incluído.' },
          { t: 'Execução com acompanhamento', d: 'A obra é acompanhada tecnicamente em cada etapa, com atenção à qualidade da execução.' },
          { t: 'Entrega', d: 'Conferência do resultado com você antes de concluir.' }
        ]
      }
    ],
    faq: [
      ['A P2 faz reformas e obras?', 'Sim. Projetos, obras e reformas fazem parte de uma segunda frente da empresa, especialmente para clientes que valorizam acompanhamento técnico e qualidade de execução.'],
      ['Que tipos de obra a P2 executa?', 'Reformas de apartamentos e casas, projetos e execução de residências, iluminação e acabamentos, áreas externas e paisagismo, entre outros trabalhos.'],
      ['Vocês atendem em Guarulhos e São Paulo?', 'Sim. A P2 atende Guarulhos, a cidade de São Paulo e a Grande São Paulo. Também já executou obra em Santana de Parnaíba.'],
      ['Posso ver obras já feitas?', 'Sim. Na página inicial do site há fotos e vídeos de obras concluídas e em execução.']
    ],
    related: ['engenharia-diagnostica-guarulhos', 'vistoria-de-imoveis-guarulhos', 'avaliacao-de-imoveis-guarulhos']
  }
];

const bySlug = Object.fromEntries(pages.map(p => [p.slug, p]));

const esc = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = page => `${SITE}/${page.slug}`;

function schema(page) {
  const graph = [
    {
      '@type': 'Service',
      '@id': `${url(page)}#servico`,
      name: page.h1,
      serviceType: page.eyebrow.split(' · ')[0],
      description: page.description,
      url: url(page),
      provider: { '@id': `${SITE}/#empresa` },
      areaServed: page.cidade === 'sp'
        ? [{ '@type': 'City', name: 'São Paulo' }]
        : [{ '@type': 'City', name: 'Guarulhos' }, { '@type': 'City', name: 'São Paulo' }]
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: page.short, item: url(page) }
      ]
    },
    {
      '@type': 'FAQPage',
      mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
    }
  ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

function renderSection(section, index) {
  const tone = index % 2 === 0 ? '' : ' band';
  if (section.type === 'cards') {
    return `<section class="page-block${tone}"><div class="page-block-inner"><h2>${esc(section.h2)}</h2><div class="info-grid">${section.cards.map(c => `<article><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p></article>`).join('')}</div></div></section>`;
  }
  if (section.type === 'steps') {
    return `<section class="page-block${tone}"><div class="page-block-inner"><h2>${esc(section.h2)}</h2><ol class="steps">${section.steps.map((s, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div></li>`).join('')}</ol></div></section>`;
  }
  const paras = section.paras.map(p => `<p>${esc(p)}</p>`).join('');
  const list = section.list ? `<ul class="check-list">${section.list.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : '';
  return `<section class="page-block${tone}"><div class="page-block-inner prose"><h2>${esc(section.h2)}</h2>${paras}${list}</div></section>`;
}

function renderGallery(page) {
  if (!page.gallery) return '';
  return `<section class="page-block"><div class="page-block-inner"><h2>Obras da P2</h2><div class="photo-row">${page.gallery.map(([src, alt, label]) => `<figure><img src="/${src}" alt="${esc(alt)}" loading="lazy"><figcaption>${esc(label)}</figcaption></figure>`).join('')}</div><p class="photo-note">Veja mais fotos e vídeos na <a href="/#projetos">página inicial</a>.</p></div></section>`;
}

function renderRegions(page) {
  const chips = (page.cidade === 'sp' ? SAO_PAULO : GUARULHOS).map(r => `<span>${esc(r)}</span>`).join('');
  const intro = page.cidade === 'sp'
    ? 'A P2 atende toda a cidade de São Paulo, incluindo regiões como:'
    : 'A P2 atende Guarulhos, a cidade de São Paulo e a Grande São Paulo, incluindo bairros como:';
  return `<section class="page-block band"><div class="page-block-inner"><h2>${page.cidade === 'sp' ? 'Onde atendemos em São Paulo' : 'Onde atendemos'}</h2><p class="regions-intro">${intro}</p><div class="tags regions">${chips}<span>e demais regiões</span></div></div></section>`;
}

function renderFaq(page) {
  return `<section id="faq" class="page-block"><div class="page-block-inner faq-inner"><h2>Perguntas frequentes</h2><div class="accordion">${page.faq.map(([q, a]) => `<details><summary>${esc(q)}<span>+</span></summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>`;
}

function renderRelated(page) {
  return `<section class="page-block band"><div class="page-block-inner"><h2>Outros serviços da P2</h2><div class="related-grid">${page.related.map(s => `<a href="/${s}"><strong>${esc(bySlug[s].nav)}</strong><span>${esc(bySlug[s].lead)}</span></a>`).join('')}</div></div></section>`;
}

const serviceLinks = () => pages.map(p => `<a href="/${p.slug}">${esc(p.nav)}</a>`).join('');

function render(page) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-WNW4TRCS');</script>
  <!-- End Google Tag Manager -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#11110f">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <link rel="canonical" href="${url(page)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="P2 Engenharia e Avaliações">
  <meta property="og:url" content="${url(page)}">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:image" content="${SITE}/proprietarios-p2.jpeg">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">
${schema(page)}
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
  <link rel="stylesheet" href="/owners.css">
  <link rel="stylesheet" href="/site-updates.css?v=20261201">
  <link rel="stylesheet" href="/paginas.css?v=20261202">
</head>
<body>
  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WNW4TRCS"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->
  <header class="site-header">
    <a class="brand" href="/" aria-label="P2 Engenharia e Avaliações — início">
      <span class="brand-mark">P2</span><span><strong>P2 Engenharia</strong><small>E AVALIAÇÕES</small></span>
    </a>
    <nav aria-label="Navegação principal">
      <a href="/#projetos">Projetos</a><a href="/#atuacao">Atuação</a><a href="/#cidades">Serviços por cidade</a><a href="/#estrutura">A P2</a><a href="#faq">FAQ</a>
    </nav>
    <a class="header-cta" href="#formulario">Solicitar análise <span aria-hidden="true">↘</span></a>
  </header>

  <main id="top" class="service-page">
    <section class="hero">
      <div class="hero-grid" aria-hidden="true"></div>
      <div class="hero-copy">
        <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a><span aria-hidden="true">/</span><span>${esc(page.short)}</span></nav>
        <p class="eyebrow light">${esc(page.eyebrow)}</p>
        <h1>${esc(page.h1)}</h1>
        <p class="lead">${esc(page.lead)}</p>
        <form id="formulario" class="lead-form" method="post" target="lead-submit-frame" action="https://script.google.com/macros/s/AKfycbwVklfdxPzvvsMq0nU344478G0lVwiQQoIhWWGqqTVsltrvZwpiIGsY0PEJGYDDHlEh7g/exec">
          <div class="lead-form-heading"><span>Conte o seu caso</span><strong>Retorno técnico e direcionado</strong></div>
          <div class="lead-fields">
            <div class="field"><label for="lead-nome">Nome</label><input id="lead-nome" name="nome" autocomplete="name" required maxlength="120" placeholder="Como podemos chamar você?"></div>
            <div class="field"><label for="lead-email">E-mail</label><input id="lead-email" name="email" type="email" autocomplete="email" required maxlength="180" placeholder="seu@email.com"></div>
            <div class="field"><label for="lead-telefone">Telefone</label><input id="lead-telefone" name="telefone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="40" placeholder="(11) 99999-9999"></div>
          </div>
          <input type="hidden" name="origem" value="Site P2 - ${esc(page.short)}">
          <button class="button primary" type="submit">Solicitar análise <span>→</span></button>
          <p class="form-consent">Ao enviar, você concorda em ser contatado pela P2 sobre esta solicitação.</p>
          <p class="form-status" role="status" aria-live="polite"></p>
        </form>
        <iframe class="lead-submit-frame" name="lead-submit-frame" title="Envio do formulário"></iframe>
      </div>
      <aside class="scope-card" aria-label="${esc(page.asideTitle)}">
        <div class="scope-number">${String(page.aside.length).padStart(2, '0')}</div><p class="eyebrow gold">${esc(page.asideTitle)}</p>
        <ol>${page.aside.map((item, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${esc(item)}</li>`).join('')}</ol>
        <a class="scope-reforms" data-whatsapp href="#">
          <span class="eyebrow gold">Prefere conversar agora?</span>
          <strong>Falar no WhatsApp</strong>
          <small>Atendimento de segunda a sexta, em horário comercial <span aria-hidden="true">→</span></small>
        </a>
      </aside>
    </section>

    ${page.sections.map(renderSection).join('\n    ')}
    ${renderGallery(page)}
    ${renderRegions(page)}
    ${renderFaq(page)}
    ${renderRelated(page)}

    <section class="page-block">
      <div class="page-block-inner">
        <div class="final-cta"><p class="eyebrow gold">Vamos conversar</p><h2>Conte o que está acontecendo com o seu imóvel.</h2><p>A P2 entende a necessidade, estrutura o atendimento e indica o caminho técnico mais adequado.</p><a class="button primary" href="#formulario">Solicitar análise do meu caso <span>→</span></a></div>
      </div>
    </section>
  </main>

  <nav class="footer-services" aria-label="Serviços da P2 por cidade"><strong>Serviços em Guarulhos e São Paulo</strong>${serviceLinks()}</nav>
  <footer><div class="brand"><span class="brand-mark">P2</span><span><strong>P2 Engenharia</strong><small>E AVALIAÇÕES</small></span></div><p>Engenharia para decisões que envolvem imóveis e patrimônio.<br>Atendimento em Guarulhos, São Paulo e Grande SP · <a href="tel:+5511953543812">(11) 95354-3812</a> · Seg. a sex., horário comercial</p><div class="footer-links"><a class="instagram-link" href="https://www.instagram.com/p2_engenharia" target="_blank" rel="noopener noreferrer" aria-label="Instagram da P2 Engenharia"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.4" cy="6.6" r="1"></circle></svg></a><a href="${MAPS}" target="_blank" rel="noopener noreferrer">Ver no Google <span>↗</span></a><a data-whatsapp href="#">Falar no WhatsApp <span>↗</span></a></div></footer>
  <div class="footer-credits"><p>Copyright © 2026 P2 Engenharia &nbsp;|&nbsp; Criado por <a href="https://www.instagram.com/genius.digital1/" target="_blank" rel="noopener noreferrer">Genius Assessoria Digital</a></p></div>
  <a class="mobile-cta" href="#formulario">Solicitar análise <span>→</span></a>
  <script src="/script.js?v=20261202"></script>
</body>
</html>
`;
}

for (const page of pages) {
  fs.writeFileSync(path.join(OUT, `${page.slug}.html`), render(page));
}

const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  `  <url>\n    <loc>${SITE}/</loc>\n    <lastmod>${TODAY}</lastmod>\n    <priority>1.0</priority>\n  </url>`,
  ...pages.map(p => `  <url>\n    <loc>${url(p)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <priority>0.8</priority>\n  </url>`),
  '</urlset>', ''].join('\n');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sitemap);

console.log(`${pages.length} páginas geradas em public/ e sitemap.xml atualizado.`);

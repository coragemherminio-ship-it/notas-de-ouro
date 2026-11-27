/* Técnica de saxofone (alto e tenor). Níveis 1 e 2. As notas escrevem-se como o saxofonista as lê. */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
(function () {
  function A(tit, tom, comp, un, tempo, corpo, leg) { return { t: 'abc', s: { titulo: tit, tom: tom, compasso: comp, unidade: un, tempo: tempo, corpo: corpo }, leg: leg }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  var X = window.CURSO.saxofone;

  /* ---------- Nível 1 ---------- */
  X.push({
    id: 'sax-1-1', nivel: 1, titulo: 'Conhecer o saxofone', min: 8, sub: 'Alto, tenor e as partes do instrumento',
    obj: 'Dar nome às partes do saxofone e perceber a diferença entre alto e tenor.',
    corpo: [
      P('O saxofone é um instrumento de <b>metal</b> que se toca como um instrumento de <b>madeira</b>: o som nasce de uma <b>palheta</b> de cana que vibra contra a boquilha. Foi inventado por Adolphe Sax, por volta de 1840.'),
      L(['<b>Boquilha</b>: onde pões a boca. Leva a <b>palheta</b> presa por uma <b>abraçadeira</b>.',
        '<b>Rolha</b>: o pedaço de cortiça no pescoço, onde encaixa a boquilha.',
        '<b>Pescoço</b> (tudel): a peça curva que liga a boquilha ao corpo.',
        '<b>Corpo</b>: o tubo comprido com as <b>chaves</b>.',
        '<b>Campânula</b> (pavilhão): a abertura larga, em baixo.',
        '<b>Correia</b>: uma fita que pende do pescoço e suporta o peso.',
        '<b>Chave da oitava</b>: carregada com o polegar esquerdo, para notas agudas.']),
      P('O <b>alto</b> (em Mi♭) é mais pequeno e agudo, e é o mais usado por principiantes. O <b>tenor</b> (em Si♭) é maior e mais grave, com um som mais encorpado e rouco. Os dedos são <b>os mesmos</b> nos dois. O que muda é o som que sai.'),
      P('Os saxofones são instrumentos <b>transpositores</b>: a nota que lês e dedilhas não é a nota que soa. No alto, o que lês soa uma sexta maior mais grave; no tenor, uma nona maior mais grave. O Afinador do site já faz esta conversão.'),
      Q('Onde se prende a palheta?', ['Na boquilha, com a abraçadeira', 'No pescoço', 'Na campânula'], 0, 'A palheta fica presa à boquilha pela abraçadeira.'),
      Q('Os dedos para tocar uma nota são…', ['Diferentes no alto e no tenor', 'Os mesmos no alto e no tenor', 'Só no alto'], 1, 'Os dedos são iguais; só muda o som que sai.'),
      D('Se pudesses escolher, começa pelo saxofone que já tens. Os dedos aprendem-se uma vez e servem nos dois.')
    ]
  });

  X.push({
    id: 'sax-1-2', nivel: 1, titulo: 'Montar e cuidar do saxofone', min: 12, sub: 'Palheta, boquilha, correia e limpeza',
    obj: 'Montar o saxofone sem o estragar e guardá-lo bem.',
    corpo: [
      P('Montar o saxofone leva uns minutos. Faz sempre pela mesma ordem e com calma: as peças são delicadas.'),
      S(['<b>Rolha</b>: põe um pouco de gordura de cortiça na rolha do pescoço (se estiver seca). Encaixa a boquilha sem a forçar, rodando de leve.',
        '<b>Palheta</b>: molha-a na boca (ou num copo de água) durante um minuto. Põe-na sobre a boquilha, com o lado plano contra a boquilha e a ponta da palheta alinhada com a ponta da boquilha (uma linha muito fina de boquilha à vista).',
        '<b>Abraçadeira</b>: encaixa-a por cima e aperta os parafusos, sem forçar. A palheta deve ficar firme, sem torcer.',
        '<b>Pescoço e corpo</b>: encaixa o pescoço no corpo, apertando o parafuso lateral. Põe a correia ao pescoço, prende-a ao gancho do saxofone e ajusta a altura: a boquilha deve chegar à boca sem baixares nem levantares a cabeça.',
        'Pega no saxofone do lado direito do corpo, com o polegar direito no apoio de baixo.']),
      P('<b>Palhetas</b>: o número indica a dureza. Para principiantes, usa a <b>2 ou 2½</b>. Uma palheta mais dura exige mais embocadura. Alterna entre 3 ou 4 palhetas, para durarem mais.'),
      S(['Depois de tocar, retira a palheta e seca-a com cuidado. Guarda-a num protetor de palhetas.',
        'Passa a <b>escova de limpeza</b> (o pano de limpar, com peso) pelo corpo, entrando pela campânula e saindo pelo outro lado, para tirar a humidade.',
        'Limpa a boquilha com água morna (nunca quente) e seca-a.',
        'Guarda o saxofone sempre no estojo, bem encaixado.']),
      Q('Que dureza de palheta convém a quem começa?', ['2 ou 2½', '4', '5'], 0, 'Palhetas mais fracas facilitam o primeiro som.'),
      Q('Depois de tocar, é preciso…', ['Deixar a palheta na boquilha', 'Retirar a palheta e passar a escova no corpo', 'Lavar o saxofone com água a ferver'], 1, 'Retira e seca a palheta e limpa o interior do saxofone.'),
      D('As palhetas partem com facilidade. Compra uma caixa de 10 e guarda sempre numa caixa própria.')
    ]
  });

  X.push({
    id: 'sax-1-3', nivel: 1, titulo: 'Postura e respiração', min: 10, sub: 'O corpo e o ar são o motor do som',
    obj: 'Respirar com o diafragma e soprar com ar quente e constante.',
    corpo: [
      P('No saxofone, o som sai do <b>ar</b>, não da boca nem dos dedos. Aprender a respirar bem é metade do trabalho de um saxofonista.'),
      S(['Fica de pé (ou sentado, à frente da cadeira), com as costas direitas e os ombros descontraídos. A cabeça fica ao nível, e o saxofone vem até ti, não o contrário.',
        'Põe uma mão na barriga. Inspira pela boca, devagar, e deixa a barriga e as costelas inchar, <b>sem levantar os ombros</b>.',
        'Expira com ar quente e contínuo, como quando queres embaçar um vidro ou os óculos. Diz baixinho "<i>haaa</i>".',
        'Treina: inspira em 4 tempos e expira em 8 tempos. Repete 5 vezes. Depois expira em 12 tempos.']),
      L(['Respira sempre <b>pela boca</b> quando tocas, para ser rápido.', 'A expiração tem de ser <b>firme e constante</b>, nem a rebentar nem a falhar.', 'Se te sentires tonto, pára e respira normalmente.']),
      Q('De onde vem a força do som?', ['Dos lábios', 'Do ar bem apoiado', 'Dos dedos'], 1, 'O ar, bem apoiado pelo diafragma, é o motor do som.'),
      Q('Ao inspirar para tocar, os ombros devem…', ['Subir', 'Ficar descontraídos', 'Encolher'], 1, 'Os ombros ficam soltos; inchaste a barriga e as costelas.'),
      D('Treina a respiração um minuto por dia, mesmo sem o saxofone. Ao fim de duas semanas notas a diferença.')
    ]
  });

  X.push({
    id: 'sax-1-4', nivel: 1, titulo: 'Embocadura e o primeiro som', min: 15, sub: 'Como pôr a boca na boquilha',
    obj: 'Fazer um som estável com a boquilha, e depois com o saxofone inteiro.',
    corpo: [
      P('A <b>embocadura</b> é a forma como a boca, os lábios e os dentes seguram a boquilha. É a parte mais difícil no início, mas ao fim de uma semana já se começa a dominar.'),
      S(['Põe os dentes de cima sobre a boquilha, mais ou menos 1 a 1,5 cm de boquilha na boca.',
        'O lábio de baixo dobra-se por cima dos dentes de baixo, como uma almofada. A palheta repousa nesse lábio.',
        'Fecha os cantos da boca à volta da boquilha, como quando dizes "u". O queixo fica liso, a apontar para baixo. As bochechas <b>não incham</b>.',
        'Sopra ar quente e constante. Sai um som agudo e estável, sem apitar nem rouquejar.',
        'Primeiro só com a <b>boquilha e o pescoço</b>, sem o resto do saxofone. Quando o som sair limpo, podes montar o saxofone.']),
      L(['Som a <b>assobiar</b> (agudo e fino): aperta menos, ou tens boquilha a mais na boca.', 'Som <b>grosso e sem notas</b>: aperta um pouco mais, ou tens pouca boquilha.', 'Se a palheta guincha, verifica se está direita e bem molhada.']),
      S(['Com o saxofone montado, põe os dedos (polegar e indicador esquerdos só no apoio do polegar e na primeira chave, ver próxima lição).',
        'Diz "tu" com a ponta da língua a tocar a ponta da palheta, e sopra. Sai a primeira nota.',
        'Aguenta a nota durante 4 tempos. Pára, respira, e repete 5 vezes.']),
      Q('As bochechas, ao soprar, devem estar…', ['Muito inchadas', 'Firmes e sem inchar', 'Esticadas para dentro'], 1, 'As bochechas não devem inchar, ficam firmes.'),
      Q('Se o som sai a assobiar, o que provavelmente acontece?', ['Estás a apertar demasiado ou tens boquilha a mais', 'Falta ar', 'A palheta é muito fraca'], 0, 'Aperta menos ou mete menos boquilha.'),
      D('Treina em frente a um espelho, para veres se o queixo está liso e as bochechas não incham.')
    ]
  });

  X.push({
    id: 'sax-1-5', nivel: 1, titulo: 'As primeiras notas: Si, Lá e Sol', min: 15, sub: 'Os três dedos da mão esquerda',
    obj: 'Tocar Si, Lá e Sol com os dedos da mão esquerda.',
    corpo: [
      P('A mão esquerda fica por cima: o <b>polegar</b> descansa no apoio por baixo da chave da oitava (não carregas nela por agora), e os dedos <b>indicador, médio e anelar</b> pousam nas três chaves de cima. Os dedos da mão direita ficam em repouso, sobre as outras chaves, sem as carregar. O primeiro círculo da tabela abaixo é a chave da oitava: por agora fica vazio.'),
      { t: 'dedos', notas: ['Si', 'Lá', 'Sol'] },
      L(['<b>Si</b>: indicador esquerdo (1).', '<b>Lá</b>: indicador e médio esquerdos (1 e 2).', '<b>Sol</b>: indicador, médio e anelar esquerdos (1, 2 e 3).']),
      P('Estas notas escrevem-se assim (clave de Sol):'),
      A('Si, Lá e Sol', 'C', '4/4', '1/4', 60, 'B2 A2 | G2 A2 | B A G A | B4 |]', 'Primeiro mínimas, depois semínimas. Respira a cada pausa de compasso.'),
      S(['Toca Si durante 4 tempos. Repete 5 vezes.',
        'Passa para Lá e depois Sol, sempre com 4 tempos por nota, sem perder o som entre as notas.',
        'Liga o Ritmo a 60 batidas por minuto e toca a pauta, uma nota por batida, ou duas.']),
      Q('Para tocar Sol, quantos dedos da mão esquerda baixas?', ['1', '2', '3'], 2, 'Sol é feito com os três dedos da mão esquerda.'),
      Q('Qual é a nota com um só dedo da mão esquerda (o indicador)?', ['Si', 'Lá', 'Sol'], 0, 'Si é a nota do indicador esquerdo.'),
      { t: 'link', a: '#tuner', x: 'Abrir o Afinador' },
      D('Os dedos ficam sempre perto das chaves, mesmo quando não os usas. Quanto menos os levantares, mais depressa tocas.')
    ]
  });

  X.push({
    id: 'sax-1-6', nivel: 1, titulo: 'Fá, Mi e Ré', min: 15, sub: 'A mão direita entra em ação',
    obj: 'Tocar as três notas com a mão direita e completar as seis primeiras notas.',
    corpo: [
      P('Para tocar as notas mais graves, mantém Sol (os três dedos da esquerda) e junta os dedos da mão direita, um a um:'),
      { t: 'dedos', notas: ['Fá', 'Mi', 'Ré'] },
      L(['<b>Fá</b>: Sol e mais o indicador direito.', '<b>Mi</b>: Sol e mais indicador e médio direitos.', '<b>Ré</b>: os seis dedos (três em cada mão).']),
      A('Sol, Fá, Mi, Ré', 'C', '4/4', '1/4', 60, 'G F E D | D E F G | G2 F2 | E2 D2 |]', 'Descer e subir devagar, com um som igual em todas as notas.'),
      P('Já tocas <b>seis notas</b>: Si, Lá, Sol, Fá, Mi e Ré. Se juntares um pouco de embocadura e ar firme, já podes tocar a escala completa, na próxima lição.'),
      S(['Tapa as chaves por completo: se um dedo não tapa bem, o som sai fraco ou falha.',
        'Toca cada nota 4 tempos. Mantém o ar quente e igual.',
        'Faz a passagem Sol→Fá→Mi→Ré sem parar o som, só trocando os dedos.']),
      Q('Para tocar Ré, quantos dedos baixas ao todo?', ['3', '4', '6'], 2, 'Ré usa os seis dedos principais.'),
      Q('Quando se junta o indicador direito a Sol, a nota é…', ['Fá', 'Mi', 'Ré'], 0, 'Sol + indicador direito = Fá.'),
      D('Se uma nota falha, quase sempre há um dedo mal assente numa chave. Verifica um a um.')
    ]
  });

  X.push({
    id: 'sax-1-7', nivel: 1, titulo: 'A língua: articulação e tons longos', min: 12, sub: 'Começar e acabar as notas com limpeza',
    obj: 'Atacar as notas com a língua e sustentar um som estável.',
    corpo: [
      P('<b>Articular</b> é começar cada nota com um toque da língua. Dizes "<b>tu</b>" ou "<b>du</b>" silenciosamente, tocando com a <b>ponta da língua</b> na ponta da palheta, só um instante, e soltando-a de seguida. A palheta pára de vibrar e volta a vibrar.'),
      S(['Sopra a nota Sol sem articular (só ar). Depois articula com um "tu" suave. Repara na diferença.',
        'Toca quatro notas iguais, cada uma com um toque de língua, a 60 bpm.',
        'Passa depois pelas notas Si, Lá, Sol, mantendo o ar sempre a sair e só a língua a "cortar".']),
      A('Articulação com a língua', 'C', '4/4', '1/4', 70, 'G G G G | A A A A | B B B B | A A G2 |]', 'Cada nota é um "tu" com a língua. O ar continua sempre.'),
      P('<b>Tons longos</b> são notas sustentadas com um som igual do princípio ao fim. São o melhor exercício diário de qualquer saxofonista.'),
      S(['Toca uma nota durante 8 tempos a 60 bpm, com som igual, sem tremer.',
        'Faz o mesmo com cada nota que já sabes: Si, Lá, Sol, Fá, Mi, Ré.',
        'Grava-te e ouve: o som deve ser limpo, estável e sem oscilar na afinação.']),
      Q('Quando articulamos, tocamos com a língua em…', ['A ponta da palheta', 'O pescoço do saxofone', 'A parte de trás da boquilha'], 0, 'A ponta da língua toca na ponta da palheta.'),
      D('O erro mais comum é parar o ar a cada nota. O ar é contínuo: só a língua interrompe a vibração.')
    ]
  });

  /* ---------- Nível 2 ---------- */
  X.push({
    id: 'sax-2-1', nivel: 2, titulo: 'Dó agudo, Dó grave e a escala de Dó maior', min: 15, sub: 'A primeira escala completa',
    obj: 'Tocar o Dó agudo e o Dó grave e fazer a escala de Dó maior.',
    corpo: [
      P('Faltam duas notas para completar a escala de Dó maior (escrita):'),
      L(['<b>Dó agudo</b> (C5, terceiro espaço da pauta): só o dedo <b>médio esquerdo</b> (2).', '<b>Dó grave</b> (C4, linha suplementar abaixo da pauta): os seis dedos e mais a <b>chave do Dó</b>, que se carrega com o mindinho direito (a chave mais em baixo do conjunto).']),
      { t: 'dedos', notas: ['Dó agudo', 'Dó grave'] },
      A('Escala de Dó maior (escrita)', 'C', '4/4', '1/4', 70, 'C D E F | G A B c | c B A G | F E D C |]', 'Do Dó grave ao Dó agudo e de volta. Uma nota por batida.'),
      S(['Toca a escala devagar, uma nota por batida a 60 bpm, a subir e a descer, sem parar.',
        'Quando estiver limpa, sobe para 72, 84 e 96 bpm.',
        'Se uma nota fraquejar, repete-a sozinha várias vezes, antes de voltar a ligar à escala.']),
      Q('Que dedos tocam o Dó agudo?', ['Só o médio esquerdo', 'Os seis dedos', 'O indicador direito'], 0, 'O Dó agudo faz-se só com o dedo 2 da mão esquerda.'),
      Q('Para tocar o Dó grave usamos…', ['Os seis dedos e a chave do Dó (mindinho direito)', 'Só o polegar', 'A chave da oitava'], 0, 'Os seis dedos mais a chave do Dó com o mindinho direito.'),
      D('Tocar escalas com o Ritmo ligado é o melhor treino de dedos e de ouvido.')
    ]
  });

  X.push({
    id: 'sax-2-2', nivel: 2, titulo: 'A chave da oitava: o registo agudo', min: 15, sub: 'Mais uma oitava com os mesmos dedos',
    obj: 'Usar a chave da oitava para tocar a segunda oitava do saxofone.',
    corpo: [
      P('Até agora usaste o registo <b>grave</b> do saxofone. Para as notas agudas, de Ré (quarta linha) para cima, carrega na <b>chave da oitava</b>, com o polegar esquerdo, e usa <b>os mesmos dedos</b> que já sabes:'),
      L(['<b>Ré</b> agudo = chave da oitava + os seis dedos (como Ré grave).', '<b>Mi</b>, <b>Fá</b>, <b>Sol</b>, <b>Lá</b>, <b>Si</b> agudos = chave da oitava + os dedos habituais.', '<b>Dó</b> agudo (o de cima, C6) = chave da oitava + dedo médio esquerdo (2).']),
      A('Segunda oitava', 'C', '4/4', '1/4', 70, 'd e f g | a b c\'2 |]', 'Notas agudas: com a chave da oitava premida. Ré, Mi, Fá, Sol, Lá, Si, Dó.'),
      S(['Primeiro Ré agudo: põe os seis dedos e carrega na chave da oitava com o polegar. Sopra com o ar mais rápido e a garganta aberta ("ah").',
        'Passa a Mi, Fá, Sol… sempre com a chave da oitava. Mantém o polegar a carregar entre as notas.',
        'Faz depois a escala completa, subindo do Dó grave até ao Dó agudo de cima, e descendo de volta.']),
      P('Se uma nota aguda sair como a grave (uma oitava abaixo), é sinal de que a chave da oitava não estava carregada, ou que o ar não foi suficiente. Aumenta a velocidade do ar e mantém a garganta aberta.'),
      Q('Para tocar Ré agudo, o que se acrescenta ao Ré grave?', ['A chave da oitava', 'A chave do Dó', 'Nenhum dedo'], 0, 'Os mesmos dedos mais a chave da oitava.'),
      D('Começa o dia sempre com tons longos nas notas agudas: ajudam a fixar o som cheio no registo de cima.')
    ]
  });

  X.push({
    id: 'sax-2-3', nivel: 2, titulo: 'Sol maior e o Fá♯', min: 15, sub: 'A primeira nota com sustenido',
    obj: 'Aprender o dedilhado do Fá♯ e tocar a escala de Sol maior.',
    corpo: [
      P('A escala de <b>Sol maior</b> tem um sustenido: <b>Fá♯</b>. No saxofone, o Fá♯ faz-se com os três dedos da esquerda e <b>só o dedo médio direito</b> (o dedo 2 da direita), sem o indicador direito.'),
      { t: 'dedos', notas: ['Fá♯'] },
      A('Escala de Sol maior (escrita)', 'G', '4/4', '1/4', 70, 'G A B c | d e f g | g f e d | c B A G |]', 'Um sustenido na armação: Fá♯. O Fá♯ agudo usa a chave da oitava.'),
      S(['Toca primeiro só Mi e Fá♯ alternadamente, com ar constante: Mi, Fá♯, Mi, Fá♯.',
        'Faz a escala de Sol maior a subir, até Sol agudo, e a descer.',
        'Liga o Afinador: a nota Sol deve estar afinada em cima e em baixo.']),
      Q('Como se toca o Fá♯ (grave)?', ['Dedos 1, 2, 3 da esquerda e só o dedo 2 da direita', 'Os seis dedos', 'Só o indicador'], 0, 'Esquerda 1-2-3 mais o dedo médio da direita.'),
      D('Sustenido não é mais difícil: é uma nota nova com um dedilhado novo. Aprende-o como as outras.')
    ]
  });

  X.push({
    id: 'sax-2-4', nivel: 2, titulo: 'Legato, staccato e tenuto', min: 12, sub: 'Os modos de articular',
    obj: 'Distinguir e tocar notas ligadas, curtas e sustentadas.',
    corpo: [
      P('As partituras indicam <b>como</b> começar e terminar cada nota. Os três sinais principais:'),
      L(['<b>Legato</b> (ligadura por cima das notas): tudo ligado, só articulas a primeira nota do grupo.', '<b>Staccato</b> (ponto por cima/baixo da nota): nota curta e separada.', '<b>Tenuto</b> (traço): a nota dura todo o seu valor, com um leve ataque.']),
      A('Legato', 'C', '4/4', '1/4', 80, '(G A B A) | (G A B2) | (B A G A) | G2 z2 |]', 'Um só sopro: articula a primeira nota de cada grupo.'),
      A('Staccato', 'C', '4/4', '1/4', 80, '.G .A .B .A | .G .A .B2 | .B .A .G .A | G4 |]', 'Notas curtas, separadas: a língua para a nota depressa.'),
      A('Tenuto', 'C', '4/4', '1/4', 80, '!tenuto!G !tenuto!A !tenuto!B !tenuto!A | G4 |]', 'Cada nota dura até ao fim, mas com ataque suave.'),
      S(['Toca a escala de Dó em legato (4 notas por ligadura), depois staccato e depois tenuto.',
        'No legato, mantém o ar sempre a sair, sem pausas entre notas.',
        'No staccato, pára a nota com a língua, sem parar o ar. A nota termina sem cortar o som de forma brusca.']),
      Q('O que significa um ponto por cima da nota?', ['Tocar curto (staccato)', 'Tocar ligado', 'Tocar mais forte'], 0, 'O ponto indica staccato: nota curta e separada.'),
      D('Um músico não toca só notas: toca notas com forma. A articulação é metade da expressão.')
    ]
  });

  X.push({
    id: 'sax-2-5', nivel: 2, titulo: 'Controlo do ar e dinâmica', min: 12, sub: 'Forte, fraco e notas sempre afinadas',
    obj: 'Tocar forte e fraco sem desafinar.',
    corpo: [
      P('O volume no saxofone controla-se com o <b>ar</b> (mais ar, mais forte) e com a <b>garganta</b> (mais aberta, mais cheio). Mas atenção: soprar mais forte tende a subir a afinação, e soprar mais fraco a descê-la. A embocadura compensa isso: aperta um pouco menos no forte e um pouco mais no piano.'),
      A('Dinâmica em tons longos', 'C', '4/4', '1/4', 60, '!p! G4 | !crescendo(! A2 B2 !crescendo)! | !f! c4 | !diminuendo(! B2 A2 !diminuendo)! | !p! G4 |]', 'De fraco a forte e de volta ao fraco.'),
      S(['Escolhe uma nota (Sol). Toca-a em <b>piano</b> durante 8 tempos, depois em <b>forte</b> durante 8 tempos.',
        'Observa o Afinador: a afinação mexe? Se subir no forte, afrouxa a embocadura; se descer no piano, aperta um pouco mais.',
        'Faz depois um crescendo e um diminuendo na mesma nota (4 tempos a crescer e 4 a diminuir).']),
      Q('Soprar muito mais forte tende a…', ['Subir a afinação', 'Descer a afinação', 'Não muda nada'], 0, 'O ar forte tende a subir a afinação.'),
      D('Estes tons longos com dinâmica são o exercício que mais melhora o teu som. Faz-os todos os dias.')
    ]
  });

  X.push({
    id: 'sax-2-6', nivel: 2, titulo: 'O Si♭ e a escala de Fá maior', min: 15, sub: 'A tecla bis e o segundo bemol',
    obj: 'Tocar Si♭ com a tecla bis e a escala de Fá maior.',
    corpo: [
      P('A escala de <b>Fá maior</b> tem um bemol: <b>Si♭</b>. No saxofone, o Si♭ faz-se com o <b>indicador esquerdo</b> e a pequena <b>tecla bis</b>, que fica entre a chave do indicador e a do médio. Com o indicador, <b>carregas as duas ao mesmo tempo</b>, deslizando o dedo de leve para a tecla bis.'),
      { t: 'dedos', notas: ['Si♭'] },
      A('Escala de Fá maior (escrita)', 'F', '4/4', '1/4', 70, 'F G A B | c d e f | f e d c | B A G F |]', 'Um bemol na armação: Si♭. Dó agudo = dedo médio esquerdo.'),
      S(['Toca Lá, Si♭, Lá, Si♭ devagar, para treinares a mudança entre as duas.',
        'Faz a escala de Fá maior a subir e a descer, com o Afinador.',
        'Compara com a escala de Dó maior: o desenho é igual, só muda a nota inicial e um bemol.']),
      Q('Quantos bemóis tem a escala de Fá maior?', ['Um (Si♭)', 'Dois', 'Nenhum'], 0, 'Fá maior tem um bemol: Si♭.'),
      D('Quando tocas Si♭ muitas vezes, aprende a usar a tecla bis sem pensar. Treina-a todos os dias com notas ligadas Lá–Si♭.')
    ]
  });

  X.push({
    id: 'sax-2-7', nivel: 2, titulo: 'Afinar o saxofone', min: 10, sub: 'A boquilha, o Si♭ de afinação e o ouvido',
    obj: 'Afinar o saxofone antes de tocar e perceber se estás alto ou baixo.',
    corpo: [
      P('Um saxofone afina-se movendo a <b>boquilha</b> na rolha: para dentro, a nota sobe e passa a ser mais <b>aguda</b>. Para fora, a nota desce e fica mais <b>grave</b>.'),
      S(['Aquece o saxofone a tocar uns minutos antes de afinar: ele muda de afinação com o calor.',
        'Abre o Afinador, escolhe o saxofone (alto ou tenor).',
        'Toca a nota de afinação: <b>Sol</b> no alto ou <b>Dó</b> no tenor. As duas soam <b>Si♭</b>.',
        'Se estiver baixa, empurra a boquilha um pouco para dentro; se estiver alta, puxa-a um pouco para fora. Faz pequenos ajustes.']),
      P('Se ficares sempre muito baixo ou muito alto, o problema pode ser a embocadura (muito frouxa ou muito apertada), a palheta muito mole ou dura, ou a boquilha mal posta. Aprendes depressa a corrigir.'),
      { t: 'link', a: '#tuner', x: 'Abrir o Afinador' },
      Q('Se a nota está alta, o que fazes?', ['Puxar a boquilha um pouco para fora', 'Empurrar a boquilha para dentro', 'Apertar mais com os lábios'], 0, 'Para baixar, puxa a boquilha para fora.'),
      D('Afina sempre com o instrumento aquecido, e verifica a afinação nas notas agudas e nas graves: o saxofone nem sempre está igualmente afinado em todo o registo.')
    ]
  });
})();

// Tabela de dedos do saxofone (nota escrita): [nome, chave da oitava, E1, E2, E3, D1, D2, D3, extra]
window.DEDOS_SAX = {
  'Si':       { d: [0, 1, 0, 0, 0, 0, 0] },
  'Lá':       { d: [0, 1, 1, 0, 0, 0, 0] },
  'Sol':      { d: [0, 1, 1, 1, 0, 0, 0] },
  'Fá':       { d: [0, 1, 1, 1, 1, 0, 0] },
  'Mi':       { d: [0, 1, 1, 1, 1, 1, 0] },
  'Ré':       { d: [0, 1, 1, 1, 1, 1, 1] },
  'Dó agudo': { d: [0, 0, 1, 0, 0, 0, 0] },
  'Dó grave': { d: [0, 1, 1, 1, 1, 1, 1], extra: '+ chave do Dó (mindinho direito)' },
  'Fá♯':      { d: [0, 1, 1, 1, 0, 1, 0] },
  'Si♭':      { d: [0, 1, 0, 0, 0, 0, 0], extra: '+ tecla bis (entre a chave 1 e a 2)' }
};

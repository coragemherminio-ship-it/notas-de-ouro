/* Níveis 4 (Avançado) e 5 (Profissional): teoria, violino e saxofone. */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
(function () {
  function A(tit, tom, comp, un, tempo, corpo, leg) { return { t: 'abc', s: { titulo: tit, tom: tom, compasso: comp, unidade: un, tempo: tempo, corpo: corpo }, leg: leg }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function LK(a, x) { return { t: 'link', a: a, x: x }; }
  var T = window.CURSO.teoria, V = window.CURSO.violino, X = window.CURSO.saxofone;

  /* ================= TEORIA — nível 4 ================= */
  T.push({
    id: 'teo-4-1', nivel: 4, titulo: 'Cadências e progressões', min: 14, sub: 'Como as frases terminam',
    obj: 'Reconhecer as cadências principais e tocar uma progressão I–IV–V–I.',
    corpo: [
      P('Uma <b>cadência</b> é a fórmula harmónica que fecha uma frase, como a pontuação na linguagem. Em Dó maior os acordes principais são <b>I</b> (Dó), <b>IV</b> (Fá) e <b>V</b> (Sol).'),
      A('Progressão I – IV – V – I', 'C', '4/4', '1/4', 70, '[CEG]2 [FAc]2 | [GBd]2 [CEG]2 |]', 'Tónica, subdominante, dominante e regresso à tónica.'),
      L(['<b>Autêntica (V–I):</b> a mais conclusiva, soa a "ponto final".', '<b>Plagal (IV–I):</b> o "Amen" dos hinos, mais suave.', '<b>Meia cadência (termina em V):</b> soa a "vírgula", pede continuação.', '<b>Interrompida (V–vi):</b> surpresa, em vez da tónica ouves o sexto grau.']),
      A('Cadência interrompida', 'C', '4/4', '1/4', 70, '[GBd]2 [CEG]2 | [GBd]2 [Ace]2 |]', 'Compara: V–I conclui; V–vi surpreende.'),
      Q('Que cadência termina no acorde de dominante?', ['Autêntica', 'Meia cadência', 'Plagal'], 1, 'Termina em V, sem resolver.'),
      Q('A cadência plagal é…', ['V–I', 'IV–I', 'I–V'], 1, 'O famoso "Amen".'),
      D('Ouve um coral de Bach em Obras completas e procura as cadências no fim de cada verso.'),
      LK('#obras', 'Ver obras completas')
    ]
  });

  T.push({
    id: 'teo-4-2', nivel: 4, titulo: 'Acordes de sétima', min: 14, sub: 'Maior, dominante, menor e meio-diminuto',
    obj: 'Construir e distinguir os acordes de sétima mais usados.',
    corpo: [
      P('Acrescentando uma <b>sétima</b> (mais uma terça) à tríade obtemos o <b>acorde de sétima</b>, mais rico e tenso. É a base da harmonia do jazz e muito frequente no repertório clássico.'),
      L(['<b>Maj7:</b> tríade maior + sétima maior. Dó–Mi–Sol–Si. Soa luminoso.', '<b>7 (dominante):</b> tríade maior + sétima menor. Dó–Mi–Sol–Si♭. Pede resolução.', '<b>m7:</b> tríade menor + sétima menor. Dó–Mi♭–Sol–Si♭.', '<b>m7♭5 (meio-diminuto):</b> tríade diminuta + sétima menor. Dó–Mi♭–Sol♭–Si♭.']),
      A('Os quatro acordes de sétima sobre Dó', 'C', '4/4', '1/4', 60, '[CEGB]2 [CEG_B]2 | [C_EG_B]2 [C_E_G_B]2 |]', 'Maj7, 7, m7 e m7♭5, todos a partir de Dó.'),
      A('Arpejos de sétima', 'C', '4/4', '1/8', 80, 'C E G B c B G E | C E G _B c _B G E |]', 'Maj7 no primeiro compasso e dominante no segundo.'),
      Q('O acorde de sétima da dominante tem…', ['Sétima maior', 'Sétima menor sobre tríade maior', 'Sétima diminuta'], 1, 'Tríade maior com sétima menor.'),
      D('Em jazz, a progressão ii–V–I (Ré m7, Sol 7, Dó maj7) é o esqueleto de milhares de standards. Aprende-a em todas as tonalidades.')
    ]
  });

  T.push({
    id: 'teo-4-3', nivel: 4, titulo: 'Modos', min: 16, sub: 'Dórico, mixolídio, lídio e frígio',
    obj: 'Reconhecer os modos mais comuns e tocá-los a partir de notas diferentes da escala de Dó maior.',
    corpo: [
      P('Os <b>modos</b> são escalas obtidas começando noutra nota da mesma armação de clave. Tocando as teclas brancas, de Ré a Ré obtemos o <b>dórico</b>; de Mi a Mi o <b>frígio</b>; de Fá a Fá o <b>lídio</b>; de Sol a Sol o <b>mixolídio</b>.'),
      A('Dórico em Ré', 'Ddor', '4/4', '1/4', 80, 'D E F G | A B c d |]', 'Sem alterações: de Ré a Ré nas notas brancas. Soa menor com sexta maior.'),
      A('Mixolídio em Sol', 'Gmix', '4/4', '1/4', 80, 'G A B c | d e f g |]', 'Como Sol maior, mas com a sétima menor (Fá natural). Soa "bluesy".'),
      L(['<b>Dórico:</b> menor com 6.ª maior. Muito usado em jazz e música celta.', '<b>Frígio:</b> menor com 2.ª menor. Soa espanhol.', '<b>Lídio:</b> maior com 4.ª aumentada. Soa sonhador.', '<b>Mixolídio:</b> maior com 7.ª menor. Soa de rock e folk.']),
      Q('O modo mixolídio é uma escala maior com…', ['Sétima menor', 'Quarta aumentada', 'Segunda menor'], 0, 'A sétima é um tom abaixo da oitava.'),
      D('Toca cada modo com um som de fundo (uma nota longa no afinador-drone) para sentires a cor própria.')
    ]
  });

  T.push({
    id: 'teo-4-4', nivel: 4, titulo: 'Modulação e tonalidades vizinhas', min: 14, sub: 'Mudar de tom a meio da música',
    obj: 'Perceber como e porquê uma música muda de tonalidade.',
    corpo: [
      P('A <b>modulação</b> é a passagem de uma tonalidade para outra dentro da mesma peça. As mais naturais são as <b>tonalidades vizinhas</b>: a da dominante (uma quinta acima), a da subdominante (uma quinta abaixo) e a relativa menor ou maior. No círculo das quintas são as vizinhas imediatas.'),
      A('Modula de Dó para Sol', 'C', '4/4', '1/4', 80, 'C E G E | D F A F | [K:G] G B d B | A ^F D2 |]', 'No terceiro compasso entra Fá♯: a música passa a Sol maior.'),
      L(['<b>Acorde-pivô:</b> acorde comum às duas tonalidades, que faz a "ponte".', '<b>Dominante da nova tonalidade:</b> a nova tónica é anunciada pelo seu V.', '<b>Modulação direta:</b> muda sem preparação, dá um efeito dramático.']),
      Q('Qual a tonalidade vizinha (dominante) de Dó maior?', ['Fá maior', 'Sol maior', 'Mi menor'], 1, 'Uma quinta acima.'),
      D('Procura um Fá♯ numa melodia em Dó maior: muitas vezes é o sinal de que a música visita Sol.')
    ]
  });

  T.push({
    id: 'teo-4-5', nivel: 4, titulo: 'Formas musicais', min: 14, sub: 'Binária, ternária, rondó e sonata',
    obj: 'Identificar as formas musicais mais comuns pela estrutura das secções.',
    corpo: [
      P('A <b>forma</b> é a arquitetura da peça: como as secções se repetem e contrastam.'),
      L(['<b>Binária (AB):</b> duas partes, muitas vezes repetidas (danças barrocas).', '<b>Ternária (ABA):</b> ideia, contraste, regresso (minuetos com trio).', '<b>Rondó (ABACA):</b> o tema principal volta várias vezes.', '<b>Tema e variações:</b> um tema apresentado e depois transformado.', '<b>Sonata:</b> exposição, desenvolvimento e reexposição, muito comum no 1.º andamento dos quartetos e sonatas clássicos.']),
      P('Ouve os quartetos de Haydn e Mozart em Obras completas e tenta marcar onde acaba a exposição e onde começa o desenvolvimento.'),
      Q('Que forma tem o esquema ABA?', ['Binária', 'Ternária', 'Rondó'], 1, 'Três partes: A, B, A.'),
      LK('#obras', 'Ver obras completas')
    ]
  });

  /* ================= TEORIA — nível 5 ================= */
  T.push({
    id: 'teo-5-1', nivel: 5, titulo: 'Compassos irregulares', min: 12, sub: '5/4, 7/8 e outros',
    obj: 'Contar e sentir compassos de agrupamento irregular.',
    corpo: [
      P('Compassos como <b>5/4</b> ou <b>7/8</b> não se dividem em grupos iguais. Contam-se em grupos de 2 e 3: o 5/4 pode ser 3+2 ou 2+3; o 7/8 costuma ser 2+2+3 ou 3+2+2.'),
      A('5/4 como 3 + 2', 'C', '5/4', '1/4', 90, 'C D E | F G | G F E | D C |]', 'Conta "1 2 3 | 1 2" com acento no início de cada grupo.'),
      A('7/8 como 2 + 2 + 3', 'C', '7/8', '1/8', 120, 'C D | E F | G A B | B A | G F | E D C |]', 'Sete colcheias por compasso, acentuadas 2+2+3.'),
      Q('7/8 pode dividir-se em…', ['2+2+3', '4+4', '3+3+3'], 0, 'Dois grupos de duas e um de três.'),
      D('Bate palmas nos acentos de cada grupo. O corpo aprende o compasso antes da cabeça.')
    ]
  });

  T.push({
    id: 'teo-5-2', nivel: 5, titulo: 'Dominantes secundárias e cromatismo', min: 16, sub: 'Enriquecer a harmonia',
    obj: 'Reconhecer notas cromáticas e dominantes secundárias numa melodia.',
    corpo: [
      P('Uma <b>dominante secundária</b> é o acorde de dominante de um grau que não é a tónica. Em Dó maior, o acorde de Ré (com Fá♯) é a <b>dominante de Sol (V/V)</b>: o Fá♯ anuncia o acorde de Sol que vem a seguir. É um dos recursos mais usados para enriquecer a harmonia.'),
      A('V/V → V → I', 'C', '4/4', '1/4', 70, '[DF^A]2 [GBd]2 | [GBd]2 [CEG]2 |]', 'Ré maior (V/V), Sol (V) e Dó (I). O Fá♯ é a nota cromática.'),
      P('Na melodia, as <b>notas de passagem cromáticas</b> ligam duas notas da escala por meios-tons. Escalas cromáticas são o estudo ideal para o ouvido.'),
      A('Escala cromática de Dó a Sol', 'C', '4/4', '1/8', 80, 'C ^C D ^D E F ^F G |]', 'Meios-tons seguidos: sustenidos a subir.'),
      Q('Em Dó maior, o acorde de Ré maior é a dominante de…', ['Dó', 'Sol', 'Fá'], 1, 'Ré–Fá♯–Lá resolve em Sol.'),
      D('Quando vires um sustenido ou bemol "fora da armação de clave", pergunta-te: de que acorde é dominante?')
    ]
  });

  T.push({
    id: 'teo-5-3', nivel: 5, titulo: 'Analisar uma peça', min: 16, sub: 'Do coral de Bach ao quarteto',
    obj: 'Fazer uma pequena análise de uma peça: tonalidade, forma, cadências e carácter.',
    corpo: [
      P('Analisar é ouvir com os olhos e ler com os ouvidos. Um roteiro simples:'),
      S(['<b>Tonalidade e compasso:</b> vê a armação de clave e as notas final e inicial.', '<b>Frases:</b> onde acaba cada frase? Que cadência a fecha?', '<b>Forma:</b> há secções que se repetem (A, B, A)? O que muda?', '<b>Ritmo e motivo:</b> há um pequeno motivo que volta? Como se transforma?', '<b>Carácter:</b> andamento, dinâmica e articulação indicam o que o compositor pretendia.']),
      P('Abre um coral de Bach em Obras completas e tenta responder: em que tonalidade está? Quantas frases tem? Onde estão as cadências finais?'),
      LK('#obras', 'Abrir obras completas'),
      D('Escreve as respostas num caderno. A análise só fica no ouvido quando a escreves.')
    ]
  });

  T.push({
    id: 'teo-5-4', nivel: 5, titulo: 'Improvisação: pentatónica e blues', min: 16, sub: 'Primeiros solos',
    obj: 'Improvisar frases curtas com a escala pentatónica menor e a escala de blues.',
    corpo: [
      P('A <b>pentatónica menor</b> tem só cinco notas e funciona sobre quase tudo no blues, rock e jazz. Em Lá: Lá, Dó, Ré, Mi, Sol. A <b>escala de blues</b> junta a "blue note" (Mi♭ na escala de Lá): Lá, Dó, Ré, Mi♭, Mi, Sol.'),
      A('Pentatónica menor de Lá', 'Am', '4/4', '1/4', 80, 'A c d e | g a g e | d c A2 |]', 'Cinco notas: toca-as de cima para baixo e de baixo para cima.'),
      A('Escala de blues em Lá', 'Am', '4/4', '1/8', 80, 'A c d _e e g a2 | a g e _e d c A2 |]', 'A "blue note" (Mi♭) dá o carácter.'),
      S(['Escolhe um andamento lento (60) e uma base (um drone em Lá ou uma gravação de blues em Lá).', 'Inventa uma frase de 2 compassos, repete-a e muda só a última nota.', 'Pergunta-resposta: toca uma frase e responde com outra.', 'Grava-te e ouve: o que gostaste? Repete as melhores ideias.']),
      Q('Quantas notas tem uma escala pentatónica?', ['Cinco', 'Sete', 'Doze'], 0, 'Penta = cinco.'),
      D('Menos é mais: uma frase simples bem tocada vale mais do que muitas notas depressa.')
    ]
  });

  /* ================= VIOLINO — nível 4 ================= */
  V.push({
    id: 'vio-4-1', nivel: 4, titulo: 'Vibrato', min: 18, sub: 'A voz do violino',
    obj: 'Iniciar o vibrato com o braço e o pulso e usá-lo em notas longas.',
    corpo: [
      P('O <b>vibrato</b> é uma pequena oscilação da altura da nota feita pelo dedo, que dá calor e expressão ao som. É um movimento da mão e do antebraço, não só do dedo, e leva meses a dominar. Sê paciente.'),
      S(['<b>Sem violino:</b> encosta a mão numa parede e balança-a para a frente e para trás, como quem limpa um vidro, mantendo o dedo sempre no mesmo sítio.', '<b>Com violino numa só nota:</b> terceiro dedo na corda Lá, balança a mão devagar. O dedo roda sobre a ponta e a altura oscila ligeiramente abaixo da nota.', '<b>Conta:</b> uma oscilação por tempo (metrónomo a 60), depois duas, três e quatro.', '<b>Aplica:</b> usa o vibrato em notas longas de uma peça lenta, começando-o suavemente depois de a nota estar assente.']),
      Q('O vibrato é feito apenas pelo dedo?', ['Sim', 'Não, é um movimento da mão e do antebraço', 'Só com o arco'], 1, 'A mão toda participa.'),
      D('Não forces tensão: um vibrato rígido soa nervoso. Relaxa o polegar e o pulso, que devem ficar soltos.')
    ]
  });

  V.push({
    id: 'vio-4-2', nivel: 4, titulo: 'Posições mais agudas', min: 18, sub: 'Da 3.ª à 5.ª posição',
    obj: 'Tocar com segurança até à 5.ª posição na corda Mi.',
    corpo: [
      P('Cada posição sobe um grau da escala: 2.ª, 3.ª, 4.ª, 5.ª. Quanto mais agudo, mais curto o espaço entre notas: os dedos têm de se aproximar. Na quinta posição na corda Mi, o primeiro dedo toca a nota Ré (um intervalo de quinta acima da corda solta).'),
      S(['Aprende as posições <b>por pares de cordas</b>: Lá e Mi primeiro, onde se tocam as notas agudas.', 'Faz <b>escalas de 3 oitavas</b> em Sol, Lá e Si♭ maior.', 'Pratica as <b>mudanças</b> escolhendo uma nota guia: mantém o dedo e muda a mão, sem fazer saltos.', 'Toca com afinador para ver o centro da nota em cada posição.']),
      Q('Nas posições mais agudas, o espaço entre as notas…', ['Aumenta', 'Diminui', 'Fica igual'], 1, 'O braço fica mais estreito para o dedo.'),
      D('Ouve a nota antes de a tocar, cantando-a na cabeça. Em posições agudas o ouvido é mais importante do que a vista.')
    ]
  });

  V.push({
    id: 'vio-4-3', nivel: 4, titulo: 'Harmónicos', min: 14, sub: 'Sons cristalinos',
    obj: 'Tocar os harmónicos naturais mais fáceis e perceber como funcionam.',
    corpo: [
      P('Os <b>harmónicos naturais</b> obtêm-se tocando levemente a corda (sem a carregar) num ponto exato. No meio da corda soa a <b>oitava</b>; a um terço do comprimento, a <b>duodécima</b> (quinta acima da oitava); a um quarto, a segunda oitava. O som é cristalino, quase sem corpo.'),
      S(['Toca a corda Lá solta e ouve a nota.', 'Pousa de leve o dedo 1 a meio da corda (na 12.ª fita imaginária, onde a oitava), sem apertar, e passa o arco com suavidade.', 'Procura o ponto onde o som "abre": se carregares, ouves a nota normal; se não tocares, ouves a solta.', 'Repete nas outras cordas.']),
      Q('Onde se toca o harmónico de oitava?', ['No fim da corda', 'No meio da corda', 'Perto do cavalete'], 1, 'No ponto médio, metade do comprimento.'),
      D('O arco deve estar um pouco mais perto do cavalete e com menos peso do que o normal.')
    ]
  });

  V.push({
    id: 'vio-4-4', nivel: 4, titulo: 'Estudos clássicos', min: 14, sub: 'Kreutzer, Wohlfahrt e Dont',
    obj: 'Conhecer os estudos clássicos e como os usar na rotina.',
    corpo: [
      P('Os grandes métodos de violino foram escritos há mais de 100 anos e estão em domínio público: <b>Wohlfahrt</b> (Op. 45, 74), <b>Kayser</b> (Op. 20), <b>Mazas</b> (Op. 36), <b>Dont</b> (Op. 37) e <b>Kreutzer</b> (42 estudos). Estão livres no IMSLP.'),
      L(['<b>Wohlfahrt, Op. 45:</b> primeiros estudos em 1.ª posição.', '<b>Kayser, Op. 20:</b> 36 estudos intermédios.', '<b>Mazas, Op. 36:</b> estudos melódicos.', '<b>Kreutzer:</b> o clássico dos clássicos, para avançados.']),
      P('Usa-os com método: um estudo por semana, com metrónomo, trabalhando uma dificuldade de cada vez (arco, mudanças, cordas duplas).'),
      Q('Os estudos de Kreutzer pertencem a…', ['Domínio público', 'Direitos de uma editora atual', 'Nenhum'], 0, 'Compostos há mais de 200 anos.'),
      LK('https://imslp.org/wiki/Category:Kreutzer,_Rodolphe', 'Kreutzer no IMSLP')
    ]
  });

  /* ================= VIOLINO — nível 5 ================= */
  V.push({
    id: 'vio-5-1', nivel: 5, titulo: 'Arcadas avançadas', min: 18, sub: 'Sautillé, ricochet e arcos longos',
    obj: 'Dominar variedades de arcada para repertório virtuoso.',
    corpo: [
      P('O arco tem um vocabulário enorme. Três cartas fortes do violinista profissional:'),
      L(['<b>Sautillé:</b> arcada rápida e leve, em que o arco salta sozinho a meio da vara.', '<b>Ricochet:</b> várias notas saltadas na mesma arcada para baixo, deixando o arco "rebater" na corda.', '<b>Arcos longos:</b> sons de 10 ou 15 segundos com intensidade constante, base de um som bonito.']),
      S(['Treina o <b>som longo</b> todos os dias: uma arcada de 8 tempos a 40, mantendo a velocidade do arco e a pressão igual do talão à ponta.', 'Pratica o sautillé em escala de Ré maior, a um andamento em que o arco salte naturalmente.', 'Trabalha o ricochet em duas notas, depois três, depois quatro.']),
      Q('Qual a arcada em que o arco salta sozinho na vara?', ['Sautillé', 'Legato', 'Martelé'], 0, 'O arco salta com a vara, por ressonância.'),
      D('Grava o teu som e ouve-o com atenção: o ouvido profissional distingue um som bonito de um som só afinado.')
    ]
  });

  V.push({
    id: 'vio-5-2', nivel: 5, titulo: 'Polifonia de Bach', min: 18, sub: 'Acordes e vozes no violino solo',
    obj: 'Compreender como o violino solo cria polifonia com acordes e linhas.',
    corpo: [
      P('Nas <b>Sonatas e Partitas para violino solo</b> de Bach (BWV 1001–1006) um só instrumento sugere várias vozes. Os acordes de três e quatro notas tocam-se em <b>arpejos rápidos</b>, em que as notas graves se prolongam enquanto se toca a melodia aguda.'),
      L(['<b>Acorde de 3 notas:</b> toca as duas cordas graves juntas e depois as duas agudas, ou arpeja do grave ao agudo.', '<b>Acorde de 4 notas:</b> duas de cada vez, em ressalto.', '<b>Vozes:</b> mantém as notas longas do baixo enquanto tocas a melodia.']),
      P('Bach escreveu estes movimentos para um violino barroco, mas hoje tocam-se com arco moderno. Escuta as interpretações para perceberes o carácter. As partituras estão livres no IMSLP.'),
      Q('Como se tocam acordes de 4 notas no violino?', ['Quatro cordas ao mesmo tempo', 'Duas e duas, em arpejo', 'Só uma de cada vez e nunca juntas'], 1, 'O arco só cobre duas ou três cordas de cada vez.'),
      LK('https://imslp.org/wiki/Violin_Sonatas_and_Partitas,_BWV_1001-1006_(Bach,_Johann_Sebastian)', 'Sonatas e Partitas no IMSLP')
    ]
  });

  V.push({
    id: 'vio-5-3', nivel: 5, titulo: 'Preparar uma atuação', min: 14, sub: 'Estudar, memorizar, tocar em público',
    obj: 'Organizar o estudo e lidar com o nervosismo antes de uma atuação.',
    corpo: [
      S(['<b>Planeia:</b> divide a peça em secções e atribui datas. Estuda as passagens difíceis em separado.', '<b>Devagar:</b> toca tudo a metade do andamento até estar perfeito.', '<b>Memória:</b> aprende a harmonia e a estrutura, não só os dedos.', '<b>Simula:</b> toca para amigos, grava-te, toca com o estojo fechado, de pé, como no palco.', '<b>Respira:</b> expira devagar antes de começar. O nervosismo é energia: usa-a.']),
      Q('Qual a melhor forma de estudar uma passagem difícil?', ['Tocar muito depressa', 'Estudar devagar, em pequenos trechos', 'Evitá-la'], 1, 'Devagar e por partes.'),
      D('Descansar também faz parte do estudo. Sono e pausas ajudam a fixar o que praticaste.')
    ]
  });

  /* ================= SAXOFONE — nível 4 ================= */
  X.push({
    id: 'sax-4-1', nivel: 4, titulo: 'Notas longas e série harmónica', min: 16, sub: 'O exercício de som por excelência',
    obj: 'Controlar a série harmónica para melhorar o som e preparar o altíssimo.',
    corpo: [
      P('Cada dedilhado do saxofone produz uma <b>série de harmónicos</b>: com a mesma posição dos dedos obtêm-se notas cada vez mais agudas mudando só a posição da língua e o ar. É a base do exercício de som e do altíssimo.'),
      A('Harmónicos do Si♭ grave', 'C', '4/4', '1/1', 60, '_B,4 | _B4 | f4 | _b4 | d\'4 | f\'4 |]', 'Com o dedilhado do Si♭ grave, soam Si♭, Si♭ (oitava), Fá, Si♭, Ré e Fá.'),
      S(['Toca Si♭ grave (todos os dedos tapados) com som cheio.', 'Sem mudar os dedos, abre a garganta e a língua para saltar à oitava (Si♭ agudo).', 'Continua para o Fá, o segundo Si♭, o Ré e o Fá agudo.', 'Controla: cada harmónico tem de soar claro, sem trepidação.']),
      Q('O que se mantém constante na série harmónica?', ['O dedilhado', 'A posição da língua', 'A boquilha'], 0, 'Mudas só o ar e a língua.'),
      D('Faz isto todos os dias, 5 minutos: é o melhor exercício para o som e para o controlo do registo agudo.')
    ]
  });

  X.push({
    id: 'sax-4-2', nivel: 4, titulo: 'Jazz: frases e articulação', min: 14, sub: 'Ghost notes, acentos e swing',
    obj: 'Articular frases de jazz com acentos e notas fantasma.',
    corpo: [
      P('No jazz a articulação é tudo. Regra geral, nas colcheias com swing <b>acentua-se o contratempo</b> (a segunda colcheia de cada par), ligando muitas vezes a primeira à seguinte. As <b>ghost notes</b> são notas quase silenciosas, que dão ritmo à frase.'),
      A('Frase de jazz em Si♭', 'Bb', '4/4', '1/8', 120, 'B2 d f d | c A F2 | _E G B G | F4 z4 |]', 'Toca com swing e acentua os contratempos.'),
      S(['Escolhe uma frase curta e toca-a com colcheias iguais.', 'Passa-a para swing (longa-curta).', 'Acentua o contratempo e liga a nota anterior.', 'Acrescenta um acento forte e uma nota fantasma e compara.']),
      Q('No swing, que colcheia se acentua?', ['A de tempo', 'A de contratempo', 'Todas igualmente'], 1, 'O acento no contratempo cria o balanço.'),
      D('Ouve Charlie Parker, Cannonball Adderley e Stan Getz e canta as frases antes de as tocares.')
    ]
  });

  X.push({
    id: 'sax-4-3', nivel: 4, titulo: 'Improvisar sobre o blues', min: 16, sub: 'A escala de blues em ação',
    obj: 'Improvisar sobre uma sequência de 12 compassos de blues.',
    corpo: [
      P('O <b>blues de 12 compassos</b> é a estrutura de tudo no jazz e no rock. Em Si♭: 4 compassos em Si♭ (I), 2 em Mi♭ (IV), 2 em Si♭, 1 em Fá (V), 1 em Mi♭, 2 em Si♭ (com a dominante a fechar o ciclo).'),
      A('Escala de blues em Si♭', 'Bb', '4/4', '1/8', 90, 'B d e _e f a b2 | b a f _e e d B2 |]', 'Si♭, Ré, Mi♭, Mi, Fá, Lá, Si♭: a "blue note" é o Mi natural.'),
      S(['Aprende a escala de blues de cor.', 'Toca-a por cima de uma gravação em Si♭.', 'Cria frases curtas, repetindo e variando.', 'Conta os compassos e termina no 12.']),
      Q('Quantos compassos tem o blues clássico?', ['8', '12', '16'], 1, 'Doze compassos.'),
      D('Começa com notas longas e deixa silêncios. A música também está nas pausas.')
    ]
  });

  X.push({
    id: 'sax-4-4', nivel: 4, titulo: 'Repertório clássico para saxofone', min: 12, sub: 'Ibert, Glazunov, Bozza',
    obj: 'Conhecer o repertório clássico do saxofone e como o abordar.',
    corpo: [
      P('O repertório clássico do saxofone é mais recente do que o dos outros instrumentos, porque o instrumento foi inventado por Adolphe Sax por volta de 1840. Mesmo assim existem obras maravilhosas, a maioria escrita no século XX e ainda protegida por direitos de autor, que deves comprar na editora.'),
      L(['<b>Glazunov:</b> Concerto para saxofone alto, Op. 109.', '<b>Ibert:</b> Concertino da camera.', '<b>Debussy:</b> Rapsódia para saxofone e orquestra.', '<b>Bozza, Maurice, Creston:</b> peças de concurso.']),
      P('Para estudar enquanto não tens estas obras, usa os <b>estudos clássicos de Klosé, Ferling e Lacour</b> (alguns em domínio público no IMSLP) e as peças de Obras completas.'),
      Q('Quem inventou o saxofone?', ['Adolphe Sax', 'Paganini', 'Mozart'], 0, 'Adolphe Sax, belga, por volta de 1840.'),
      LK('#obras', 'Ver obras completas')
    ]
  });

  /* ================= SAXOFONE — nível 5 ================= */
  X.push({
    id: 'sax-5-1', nivel: 5, titulo: 'Altíssimo', min: 18, sub: 'Para lá do Fá♯ agudo',
    obj: 'Compreender como se produz o registo altíssimo e começar com as primeiras notas.',
    corpo: [
      P('O <b>altíssimo</b> é o registo acima do Fá♯ agudo. Exige controlo do ar, da garganta e da embocadura, e dedilhados que dependem do saxofone e da boquilha. Aprende-se depois de dominar a série harmónica.'),
      S(['Domina a série harmónica até ao Fá agudo (Dó agudo no alto).', 'Estuda o Sol agudo a partir do dedilhado de Mi agudo com a língua alta.', 'Usa afinador e grava-te. A afinação no altíssimo é instável.', 'Pratica com tons longos e frases curtas, sem pressa.']),
      Q('O altíssimo é…', ['As notas graves', 'O registo acima do Fá♯ agudo', 'Um tipo de palheta'], 1, 'Acima da extensão habitual.'),
      D('Procura um professor para o altíssimo: os dedilhados variam e é fácil adquirir vícios.')
    ]
  });

  X.push({
    id: 'sax-5-2', nivel: 5, titulo: 'Efeitos: subtone, growl e flutter', min: 14, sub: 'Cores do saxofone',
    obj: 'Conhecer e iniciar os principais efeitos sonoros do saxofone.',
    corpo: [
      L(['<b>Subtone:</b> som suave, aveludado, muito usado nas baladas de jazz, com a mandíbula mais descaída e menos ar.', '<b>Growl:</b> cantar ou "grunhir" a nota enquanto se toca, para um som rouco e rock.', '<b>Flutter-tongue:</b> rolar o "r" com a língua enquanto se sopra.', '<b>Slap tongue:</b> um estalo seco com a língua na palheta.', '<b>Bend (glissando):</b> descer a nota com a embocadura e a garganta.']),
      S(['Experimenta cada efeito em notas longas e sem pressa.', 'Usa-os com moderação: um bom efeito é um tempero.', 'Ouve saxofonistas que os usam e imita.']),
      Q('O subtone é…', ['Um som suave e aveludado', 'Uma nota muito aguda', 'Uma articulação seca'], 0, 'Som suave e escuro.'),
      D('Escolhe um efeito de cada vez e domina-o antes de passares ao seguinte.')
    ]
  });

  X.push({
    id: 'sax-5-3', nivel: 5, titulo: 'Tirar solos de ouvido', min: 16, sub: 'Aprender com os mestres',
    obj: 'Transcrever e aprender frases de grandes saxofonistas de ouvido.',
    corpo: [
      P('Os grandes saxofonistas aprenderam a tocar copiando os discos. <b>Tirar de ouvido</b> é o melhor treino para o ouvido, o fraseado e a improvisação.'),
      S(['Escolhe um solo curto (4 a 8 compassos) de que gostes.', 'Abranda a gravação (existem aplicações para isso) e canta cada frase.', 'Encontra as notas no saxofone, uma a uma.', 'Escreve-as em pauta e toca-as com a gravação.', 'Muda a frase para outras tonalidades.']),
      Q('Porque é bom tirar solos de ouvido?', ['Treina o ouvido e o fraseado', 'Poupa tempo', 'Evita estudar'], 0, 'É a escola dos grandes mestres.'),
      D('Começa com solos lentos e simples. Procura fraseado, não velocidade.')
    ]
  });

  X.push({
    id: 'sax-5-4', nivel: 5, titulo: 'Preparar uma atuação', min: 14, sub: 'Do estudo ao palco',
    obj: 'Organizar o estudo e a atuação em público.',
    corpo: [
      S(['<b>Aquece:</b> notas longas, escalas e arpejos antes de qualquer peça.', '<b>Palhetas:</b> leva pelo menos três, já usadas e testadas.', '<b>Respiração:</b> marca no teu texto onde respirar.', '<b>Simula:</b> toca a peça de pé, sem parar, para amigos.', '<b>No palco:</b> respira fundo, fixa uma nota e começa.']),
      Q('Quantas palhetas deves levar para uma atuação?', ['Uma', 'Pelo menos três', 'Nenhuma'], 1, 'Palhetas podem falhar: leva reservas.'),
      D('Confia no estudo: no palco tocas o que treinaste. O nervosismo passa nas primeiras notas.')
    ]
  });
})();

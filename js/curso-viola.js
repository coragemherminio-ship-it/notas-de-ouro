/* Técnica de viola clássica (guitarra clássica). Níveis 1 e 2, mais prática e conselhos. Braço e acordes desenhados em código (js/braco.js).
   As partituras estão escritas na clave de Sol com o 8 por baixo (a viola soa uma oitava abaixo do que se escreve). */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
window.CURSO.viola = window.CURSO.viola || [];
(function () {
  // A viola escreve-se uma oitava acima do que soa (clave de Sol com 8 por baixo): as notas abaixo estão escritas ao som e sobem-se uma oitava na pauta.
  function sobe(s) { return s.replace(/([_^=]*)([A-Ga-g])([,']*)/g, function (m, a, n, o) { if (o.indexOf(',') >= 0) return a + n + o.slice(1); if (n === n.toUpperCase()) return a + n.toLowerCase() + o; return a + n + o + "'"; }); }
  function A(tit, comp, un, tempo, corpo, leg) { return { t: 'abc', s: { titulo: tit, tom: 'C', compasso: comp, unidade: un, tempo: tempo, corpo: sobe(corpo) }, leg: leg }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function B(o) { return { t: 'braco', o: o }; }
  function AC(l, leg) { return { t: 'acordes', l: l, leg: leg }; }
  var C = window.CURSO.viola;
  // acordes: [nome, [6.ª..1.ª], [dedos]]
  var Em = ['Mi menor', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0]], Am = ['Lá menor', [-1, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0]],
    Cm = ['Dó maior', [-1, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0]], G = ['Sol maior', [3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3]],
    Dm = ['Ré maior', [-1, -1, 0, 2, 3, 2], [0, 0, 0, 1, 3, 2]], AM = ['Lá maior', [-1, 0, 2, 2, 2, 0], [0, 0, 1, 2, 3, 0]],
    E = ['Mi maior', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0]], Dmen = ['Ré menor', [-1, -1, 0, 2, 3, 1], [0, 0, 0, 2, 3, 1]],
    G7 = ['Sol sétima', [3, 2, 0, 0, 0, 1], [3, 2, 0, 0, 0, 1]], E7 = ['Mi sétima', [0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0]],
    F = ['Fá maior (fácil)', [-1, -1, 3, 2, 1, 1], [0, 0, 3, 2, 1, 1]];

  /* ---------- Nível 1 · Primeiros passos ---------- */
  C.push({
    id: 'via-1-1', nivel: 1, titulo: 'As partes da viola', min: 8, sub: 'Cada peça, com o seu nome',
    obj: 'Dar nome às partes da viola clássica e saber para que serve cada uma.',
    corpo: [
      P('A viola clássica (também chamada guitarra clássica ou espanhola) tem <b>seis cordas de nylon</b> e toca-se dedilhando-as com os dedos da mão direita. Vamos conhecer as suas partes.'),
      { t: 'partes', f: 'img/viola.jpg', alt: 'Viola clássica dourada', leg: 'Viola clássica (imagem gerada com inteligência artificial). Toca num número ou numa parte da lista.', pts: [
        [50, 9, 'Cabeça', 'A parte de cima do braço, onde ficam as cravelhas.'],
        [55, 11, 'Cravelhas (carrilhões)', 'Rodam-se para esticar ou largar cada corda e assim afinar.'],
        [48.5, 18.7, 'Pestana', 'Pequena peça no topo do braço, com ranhuras que guiam as cordas.'],
        [50, 23.5, 'Trastes', 'Barrinhas de metal na escala. Cada uma sobe a nota um meio-tom.'],
        [48.5, 38, 'Braço e escala', 'A tábua escura onde pões os dedos da mão esquerda.'],
        [52, 47.5, 'Talão (junção)', 'Onde o braço encontra o corpo da viola.'],
        [48, 62, 'Boca', 'O buraco redondo, com a roseta à volta. Deixa sair o som.'],
        [49.5, 71, 'Cordas', 'Seis cordas de nylon: as três mais graves são entrançadas com fio metálico.'],
        [41, 76, 'Tampo', 'A madeira da frente: é ela que faz o som ressoar.'],
        [48, 79, 'Cavalete', 'Onde as cordas se prendem ao corpo.'],
        [65, 62, 'Ilharga', 'A parte curva lateral do corpo.']] },
      P('Há ainda o <b>fundo</b> (a parte de trás, que não se vê na imagem) e a <b>caixa de ressonância</b>: o corpo oco da viola, onde o som se amplifica.'),
      Q('Para que servem as cravelhas?', ['Para afinar as cordas', 'Para segurar a viola', 'Para escolher a nota'], 0, 'As cravelhas esticam ou largam as cordas para as afinar.'),
      Q('O que fazem os trastes?', ['Dividem o braço em notas, de meio-tom em meio-tom', 'Seguram o braço', 'Tapam a boca da viola'], 0, 'Cada traste sobe a nota um meio-tom.'),
      D('Quando alguém te disser "a escala" ou "o braço", é a mesma zona: a parte comprida onde pões os dedos.')
    ]
  });

  C.push({
    id: 'via-1-2', nivel: 1, titulo: 'Postura: como segurar a viola', min: 10, sub: 'Sentado, com a viola bem apoiada',
    obj: 'Sentar-te e segurar a viola de forma confortável e segura.',
    corpo: [
      P('A viola clássica toca-se <b>sentado</b>. Uma boa postura dá-te liberdade nas mãos e evita dores.'),
      S(['Senta-te na <b>ponta da cadeira</b>, com as costas direitas mas sem rigidez.',
        'Põe o <b>pé esquerdo num banquinho</b> (ou usa um apoio de viola), para o joelho esquerdo ficar mais alto que o direito.',
        'Apoia a <b>curva do corpo</b> da viola na <b>perna esquerda</b>. A viola fica ligeiramente inclinada, com o braço a subir para a esquerda.',
        'O braço direito descansa no topo do corpo da viola, e a mão direita fica por cima das cordas, perto da boca.',
        'A mão esquerda segura o braço como se desses um aperto de mão a um amigo: polegar atrás do braço, dedos curvos.',
        'Relaxa os ombros. Respira. Se sentires tensão no pescoço ou no braço, pára e recomeça.']),
      P('Não precisas de olhar para os dedos da mão direita: com o tempo, ficam a saber onde estão as cordas.'),
      Q('Em que posição se toca viola clássica?', ['Sentado, com a viola apoiada na perna esquerda', 'De pé, sem apoio', 'Deitado'], 0, 'A viola clássica toca-se sentado, apoiada na perna esquerda (com o pé esquerdo mais alto).'),
      D('Os ombros descem sempre. Se estiverem junto às orelhas, tensos, o som sai duro e as mãos cansam.')
    ]
  });

  C.push({
    id: 'via-1-3', nivel: 1, titulo: 'As seis cordas', min: 8, sub: 'Mi, Lá, Ré, Sol, Si, Mi',
    obj: 'Saber o nome e o número de cada corda e ouvi-las.',
    corpo: [
      P('A viola tem seis cordas, numeradas da <b>mais fina</b> (1.ª) à <b>mais grossa</b> (6.ª). Ao ar (sem pôr nenhum dedo), soam:'),
      L(['<b>6.ª corda</b>: Mi (a mais grave)', '<b>5.ª corda</b>: Lá', '<b>4.ª corda</b>: Ré', '<b>3.ª corda</b>: Sol', '<b>2.ª corda</b>: Si', '<b>1.ª corda</b>: Mi (a mais aguda)']),
      B({ de: 0, ate: 3, nomes: true, marca: [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0]], leg: 'As seis cordas ao ar. Carrega em cada uma para ouvir. A 1.ª está em cima e a 6.ª em baixo.' }),
      P('Para decorares a ordem, da mais grave para a mais aguda, repete uma frase: <b>"Mi Lá Ré Sol Si Mi"</b>. Muita gente diz: <i>"Mi-ra, lá do Ré-i Sol, Si-lêncio, Mi"</i>. Inventa a tua.'),
      A('As cordas ao ar', '4/4', '1/4', 70, 'E,,A,,D,G, | B,E z2 |]', 'As seis cordas ao ar, escritas na pauta. Carrega em ▶ para ouvir.'),
      P('Repara: na pauta, a viola escreve-se <b>uma oitava acima</b> do que soa. Por isso a clave de Sol tem um <b>8</b> pequeno por baixo.'),
      Q('Qual é a corda mais grave da viola?', ['A 6.ª (Mi)', 'A 1.ª (Mi)', 'A 3.ª (Sol)'], 0, 'A 6.ª corda é a mais grossa e a mais grave: Mi.'),
      Q('Qual é a sequência das cordas, da 6.ª à 1.ª?', ['Mi, Lá, Ré, Sol, Si, Mi', 'Dó, Ré, Mi, Fá, Sol, Lá', 'Mi, Si, Sol, Ré, Lá, Mi'], 0, 'Mi, Lá, Ré, Sol, Si, Mi: da mais grave à mais aguda.')
    ]
  });

  C.push({
    id: 'via-1-4', nivel: 1, titulo: 'Afinar a viola', min: 10, sub: 'Com o afinador e de ouvido',
    obj: 'Afinar as seis cordas com o afinador e perceber o método do 5.º traste.',
    corpo: [
      P('Uma viola desafinada soa mal, por mais bem que toques. Afina <b>sempre antes de tocar</b>.'),
      S(['Abre o <b>afinador</b> do Saxovyon e escolhe <b>Viola</b>.',
        'Toca uma corda ao ar, uma de cada vez, e olha para o ponteiro. Se estiver <b>baixa</b> (abaixo do centro), aperta a cravelha; se estiver <b>alta</b>, larga.',
        'Gira a cravelha <b>devagar</b> e ouve. Quando o ponteiro ficar ao centro e verde, está afinada.',
        'Afina todas as cordas e depois repete: ao afinar uma, as outras mexem um pouco.',
        'Termina sempre a <b>subir</b> até à nota: se passares, baixa um pouco e volta a subir. Assim a afinação fica mais estável.']),
      { t: 'link', a: '#tuner', x: 'Abrir o afinador (Viola)' },
      P('<b>Método do 5.º traste</b> (de ouvido): carrega no 5.º traste de uma corda e toca-a junto com a corda seguinte ao ar. Devem soar <b>iguais</b>. Funciona assim: a 5.ª no 5.º traste dá Ré, igual à 4.ª ao ar; e assim por diante. A exceção é entre a 3.ª e a 2.ª, em que se usa o <b>4.º traste</b>.'),
      B({ de: 0, ate: 5, nomes: true, marca: [[6, 5], [5, 0], [5, 5], [4, 0], [4, 5], [3, 0], [3, 4], [2, 0], [2, 5], [1, 0]], leg: 'Compara: 6.ª no traste 5 = 5.ª ao ar; 5.ª no 5 = 4.ª ao ar; 4.ª no 5 = 3.ª ao ar; 3.ª no 4 = 2.ª ao ar; 2.ª no 5 = 1.ª ao ar.' }),
      Q('Em que traste se carrega a 3.ª corda para igualar a 2.ª ao ar?', ['No 4.º', 'No 5.º', 'No 2.º'], 0, 'Entre a 3.ª e a 2.ª usa-se o 4.º traste (nas outras, o 5.º).'),
      D('Cordas novas esticam durante os primeiros dias. Afina muitas vezes até assentarem.')
    ]
  });

  C.push({
    id: 'via-1-5', nivel: 1, titulo: 'Mão direita: tocar as cordas', min: 10, sub: 'Os dedos p, i, m, a',
    obj: 'Saber o nome dos dedos da mão direita e tocar cordas ao ar.',
    corpo: [
      P('Na viola clássica, a mão direita toca as cordas com as <b>pontas dos dedos</b>. Cada dedo tem uma letra (do espanhol):'),
      L(['<b>p</b>: polegar (<i>pulgar</i>), toca as cordas graves (6.ª, 5.ª e 4.ª).', '<b>i</b>: indicador, toca a 3.ª corda.', '<b>m</b>: médio, toca a 2.ª corda.', '<b>a</b>: anelar, toca a 1.ª corda.', 'O mindinho (<b>c</b>) quase não se usa no início.']),
      S(['Põe a mão por cima das cordas, perto da boca, com o <b>pulso solto</b>.',
        'Com o dedo <b>i</b>, toca a 3.ª corda ao ar: puxa-a de leve para dentro da palma e solta-a. É o toque <b>sem apoio</b>.',
        'Faz o mesmo com <b>m</b> na 2.ª corda e com <b>a</b> na 1.ª.',
        'Toca <b>p</b> nas três cordas graves, a empurrar para baixo e a descansar na corda seguinte (toque <b>com apoio</b>).']),
      A('Dedos i, m, a', '4/4', '1/4', 70, 'G, B, E B, | G, B, E2 |]', 'Terceira, segunda e primeira corda: i, m, a e de volta a m.'),
      Q('Que dedo toca a 3.ª corda?', ['O indicador (i)', 'O anelar (a)', 'O polegar (p)'], 0, 'O indicador (i) toca a 3.ª corda, o médio (m) a 2.ª e o anelar (a) a 1.ª.'),
      D('Não arranques a corda: o som sai mais bonito quando a puxas com calma, com a ponta do dedo e um pouco de unha.')
    ]
  });

  C.push({
    id: 'via-1-6', nivel: 1, titulo: 'Mão esquerda: trastes e dedos', min: 10, sub: 'Os dedos 1, 2, 3 e 4',
    obj: 'Carregar bem numa corda e saber o número dos dedos da mão esquerda.',
    corpo: [
      P('A mão esquerda decide <b>qual a nota</b>: ao carregares uma corda num traste, encurtas a corda e a nota sobe. Os dedos numeram-se assim:'),
      L(['<b>1</b>: indicador', '<b>2</b>: médio', '<b>3</b>: anelar', '<b>4</b>: mindinho', 'O <b>polegar</b> não tem número: fica atrás do braço.']),
      S(['Põe o dedo na <b>ponta</b> (a almofada) e carrega com força suficiente.',
        'Coloca-o <b>mesmo antes do traste</b>, não em cima. Assim o som sai limpo, sem "vibração".',
        'Mantém os dedos <b>curvos</b>, para não tocares sem querer nas cordas vizinhas.',
        'Cada dedo cobre um traste: o dedo 1 no traste 1, o 2 no traste 2, e assim por diante (na primeira posição).']),
      B({ de: 0, ate: 5, nomes: true, dedos: { '1-1': 1, '1-2': 2, '1-3': 3, '1-4': 4 }, marca: [[1, 1], [1, 2], [1, 3], [1, 4]], leg: 'Na 1.ª corda: traste 1 = dedo 1 (Fá), 2 = dedo 2 (Fá♯), 3 = dedo 3 (Sol), 4 = dedo 4 (Sol♯).' }),
      Q('Onde pões o dedo no braço?', ['Mesmo antes do traste', 'Em cima do traste', 'Longe do traste'], 0, 'Mesmo antes do traste: o som sai limpo.'),
      D('Se o som sair abafado ou com ruído, procura pôr o dedo mais perto do traste e a carregar com a ponta.')
    ]
  });

  C.push({
    id: 'via-1-7', nivel: 1, titulo: 'Ler música para viola', min: 10, sub: 'A pauta e o 8 por baixo da clave',
    obj: 'Perceber como se escreve a viola e ler os nomes das notas.',
    corpo: [
      P('A viola lê-se na <b>clave de Sol</b>, como o violino. A diferença é que soa <b>uma oitava abaixo</b> do que está escrito. Para te lembrares, a clave tem um pequeno <b>8</b> por baixo.'),
      A('As seis cordas ao ar, na pauta', '4/4', '1/4', 70, 'E,,A,,D,G, | B,E z2 |]', 'Mi, Lá, Ré, Sol, Si, Mi. Os nomes aparecem por baixo de cada nota.'),
      P('Cada nota na pauta pode ser tocada em mais do que um sítio da viola. A isso chama-se <b>posição</b>. Por agora aprendemos as notas das primeiras cordas, perto da cabeça da viola (traste 0 a 3).'),
      P('Para ler com facilidade:'),
      L(['Aprende primeiro as notas da <b>1.ª corda</b> (Mi, Fá, Sol), depois as da <b>2.ª</b> (Si, Dó, Ré) e depois as da 3.ª (Sol, Lá).', 'Lê <b>devagar</b> e diz o nome das notas em voz alta.', 'Usa o <b>treino</b> do Saxovyon para reconheceres notas.']),
      { t: 'link', a: '#train', x: 'Treino de leitura' },
      Q('O que significa o 8 por baixo da clave de Sol?', ['A viola soa uma oitava abaixo do escrito', 'A viola tem 8 cordas', 'Há 8 trastes'], 0, 'O 8 indica que o som é uma oitava mais grave do que o escrito.'),
      D('A lição "Ler partituras", no curso geral, explica a pauta do zero.')
    ]
  });

  C.push({
    id: 'via-1-8', nivel: 1, titulo: 'Primeiras notas: Mi, Fá, Sol', min: 10, sub: 'A 1.ª corda',
    obj: 'Tocar Mi, Fá e Sol na 1.ª corda, com o dedo certo.',
    corpo: [
      P('Vamos começar pela corda mais fina, a <b>1.ª</b>. Três notas, três dedos:'),
      B({ de: 0, ate: 3, nomes: true, dedos: { '1-1': 1, '1-3': 3 }, marca: [[1, 0], [1, 1], [1, 3]], seq: [[1, 0], [1, 1], [1, 3], [1, 1], [1, 0]], ms: 650, leg: 'Mi (ao ar), Fá (traste 1, dedo 1) e Sol (traste 3, dedo 3).' }),
      S(['<b>Mi</b>: toca a 1.ª corda ao ar (sem dedo).', '<b>Fá</b>: carrega no traste 1 com o dedo 1.', '<b>Sol</b>: carrega no traste 3 com o dedo 3.', 'Toca com o dedo <b>a</b> (anelar) da mão direita, e depois alterna com <b>m</b>.']),
      A('Mi Fá Sol', '4/4', '1/4', 70, 'E F G F | E F G G | F E3 |]', 'Toca devagar: Mi Fá Sol Fá, Mi Fá Sol Sol, Fá Mi.'),
      Q('Em que traste está o Fá na 1.ª corda?', ['No 1.º', 'No 3.º', 'Ao ar'], 0, 'O Fá está no traste 1 (dedo 1).'),
      Q('Que nota é a 1.ª corda ao ar?', ['Mi', 'Si', 'Sol'], 0, 'A 1.ª corda ao ar é Mi.'),
      D('Conta em voz alta (1 2 3 4) enquanto tocas. Ajuda-te a manter o ritmo.')
    ]
  });

  C.push({
    id: 'via-1-9', nivel: 1, titulo: 'Notas na 2.ª e na 3.ª corda', min: 10, sub: 'Si, Dó, Ré e Sol, Lá',
    obj: 'Tocar as primeiras notas na 2.ª e na 3.ª corda.',
    corpo: [
      P('Na <b>2.ª corda</b> (Si) as primeiras notas são <b>Si</b> (ao ar), <b>Dó</b> (traste 1, dedo 1) e <b>Ré</b> (traste 3, dedo 3). Na <b>3.ª corda</b> (Sol): <b>Sol</b> (ao ar) e <b>Lá</b> (traste 2, dedo 2).'),
      B({ de: 0, ate: 3, nomes: true, dedos: { '2-1': 1, '2-3': 3, '3-2': 2 }, marca: [[2, 0], [2, 1], [2, 3], [3, 0], [3, 2]], seq: [[2, 0], [2, 1], [2, 3], [3, 0], [3, 2]], ms: 650, leg: 'Si Dó Ré na 2.ª corda e Sol Lá na 3.ª.' }),
      A('Notas da 2.ª corda', '4/4', '1/4', 70, 'B, C D C | B,4 |]', 'Si, Dó, Ré, Dó, Si.'),
      A('Notas da 3.ª corda', '4/4', '1/4', 70, 'G, A, G,2 | A, G, A,2 |]', 'Sol, Lá, Sol; Lá, Sol, Lá.'),
      Q('Em que traste da 2.ª corda está o Dó?', ['No 1.º', 'No 2.º', 'Ao ar'], 0, 'Si ao ar; Dó no traste 1; Ré no traste 3.'),
      D('Toca as três cordas (1.ª, 2.ª e 3.ª) em sequência todos os dias: é a base de tudo.')
    ]
  });

  C.push({
    id: 'via-1-10', nivel: 1, titulo: 'A primeira melodia', min: 12, sub: 'Ode à Alegria, nas duas primeiras cordas',
    obj: 'Tocar uma melodia conhecida usando só as duas primeiras cordas.',
    corpo: [
      P('Já conheces Mi, Fá, Sol na 1.ª corda e Dó, Ré na 2.ª. Chega para tocar o tema de <b>Ode à Alegria</b>, de Beethoven (obra em domínio público).'),
      L(['<b>Mi</b>: 1.ª corda ao ar', '<b>Fá</b>: 1.ª corda, traste 1, dedo 1', '<b>Sol</b>: 1.ª corda, traste 3, dedo 3', '<b>Ré</b>: 2.ª corda, traste 3, dedo 3', '<b>Dó</b>: 2.ª corda, traste 1, dedo 1']),
      A('Ode à Alegria', '4/4', '1/4', 80, 'E E F G | G F E D | C C D E | E>D D2 | E E F G | G F E D | C C D E | D>C C2 |]', 'Beethoven, 9.ª Sinfonia (domínio público). Ouve primeiro, depois toca devagar.'),
      S(['Toca o primeiro compasso (Mi Mi Fá Sol) vezes sem conta, até ficar fácil.', 'Junta o segundo (Sol Fá Mi Ré).', 'Vai juntando compasso a compasso.', 'Só quando souberes tudo, aumenta a velocidade.']),
      Q('Quantas cordas usa esta melodia?', ['Duas (a 1.ª e a 2.ª)', 'Seis', 'Só uma'], 0, 'Usa só a 1.ª e a 2.ª corda.'),
      D('Se uma nota soar mal, pára e confirma onde põe o dedo. Mais vale devagar e limpo do que depressa e confuso.'),
      { t: 'link', a: '#songs', x: 'Mais músicas para tocar' }
    ]
  });

  C.push({
    id: 'via-1-11', nivel: 1, titulo: 'Os primeiros acordes: Mi menor e Lá menor', min: 12, sub: 'Dois acordes fáceis',
    obj: 'Tocar Mi menor e Lá menor e ler um diagrama de acorde.',
    corpo: [
      P('Um <b>acorde</b> são várias cordas tocadas ao mesmo tempo. Escrevem-se em <b>diagramas</b>: as linhas verticais são as cordas (a 6.ª à esquerda, a 1.ª à direita), as horizontais são os trastes. Os <b>pontos</b> mostram onde pões os dedos, o <b>círculo</b> vazio é corda ao ar e o <b>×</b> é corda que não se toca.'),
      AC([Em, Am], 'Mi menor (Em) e Lá menor (Am). Carrega no diagrama para ouvires o acorde.'),
      S(['<b>Mi menor</b>: dedo 2 na 5.ª corda, traste 2; dedo 3 na 4.ª corda, traste 2. Toca as seis cordas.', '<b>Lá menor</b>: dedo 1 na 2.ª corda, traste 1; dedo 2 na 4.ª, traste 2; dedo 3 na 3.ª, traste 2. Toca da 5.ª à 1.ª (não toques a 6.ª).', 'Com o polegar (p), toca as cordas, uma a seguir à outra, devagar. Depois todas juntas, a deslizar o polegar de cima para baixo.']),
      Q('O que quer dizer um × por cima de uma corda?', ['Não se toca essa corda', 'Tocar duas vezes', 'Corda ao ar'], 0, 'O × indica uma corda que não se toca.'),
      Q('Quantos dedos usas no Mi menor?', ['Dois', 'Quatro', 'Um'], 0, 'O Mi menor usa só dois dedos (2 e 3), por isso é dos mais fáceis.'),
      D('Tira os dedos e põe-nos outra vez, várias vezes: o objetivo é conseguires formar o acorde de uma só vez, sem ajustar.')
    ]
  });

  /* ---------- Nível 2 · Fundamentos ---------- */
  C.push({
    id: 'via-2-1', nivel: 2, titulo: 'Acordes abertos: Dó, Sol e Ré', min: 12, sub: 'Os três acordes de quase todas as canções',
    obj: 'Aprender os acordes de Dó, Sol e Ré maior.',
    corpo: [
      P('Com <b>Dó (C)</b>, <b>Sol (G)</b> e <b>Ré (D)</b> tocas muitas canções populares e fados. Aprende um de cada vez.'),
      AC([Cm, G, Dm], 'Dó maior, Sol maior e Ré maior. Carrega para ouvir cada acorde.'),
      S(['<b>Dó maior</b>: dedo 1 (2.ª corda, traste 1), dedo 2 (4.ª, traste 2), dedo 3 (5.ª, traste 3). Não toques a 6.ª.', '<b>Sol maior</b>: dedo 2 (6.ª corda, traste 3), dedo 1 (5.ª, traste 2) e dedo 3 (1.ª, traste 3). Toca as seis cordas.', '<b>Ré maior</b>: dedo 1 (3.ª, traste 2), dedo 3 (2.ª, traste 3), dedo 2 (1.ª, traste 2). Toca só as quatro cordas mais agudas.']),
      Q('Quantas cordas se tocam no acorde de Ré maior?', ['Quatro (da 4.ª à 1.ª)', 'Seis', 'Duas'], 0, 'No Ré maior não se tocam a 6.ª nem a 5.ª.'),
      D('Treina cada acorde isolado até ele soar limpo, corda a corda: se uma soar abafada, ajusta o dedo.')
    ]
  });

  C.push({
    id: 'via-2-2', nivel: 2, titulo: 'Mudar de acorde sem parar', min: 12, sub: 'A passagem é que faz a música',
    obj: 'Passar de um acorde para outro dentro do tempo.',
    corpo: [
      P('O difícil nos acordes não é formá-los: é <b>mudar</b> de um para outro a tempo. Estes truques ajudam:'),
      L(['Procura <b>dedos em comum</b> entre acordes e deixa-os onde estão.', 'Antes de mudar, <b>vê já</b> o acorde seguinte na tua cabeça.', 'Move os dedos <b>todos ao mesmo tempo</b>, sem os levantar muito.', 'Treina devagar, com o metrónomo, a mudar 4 vezes por acorde.']),
      AC([Em, Am, Cm, G], 'Quatro acordes. Treina a passagem Em → Am → C → G.'),
      S(['Põe o metrónomo a 50.', 'Toca Mi menor durante 4 tempos e muda para Lá menor, sem parar.', 'Repete para Dó e para Sol.', 'Quando conseguires sem erros, sobe 5 batimentos.']),
      { t: 'link', a: '#metro', x: 'Abrir o metrónomo' },
      Q('Qual é o segredo para mudar de acorde sem parar?', ['Treinar devagar e preparar o acorde seguinte', 'Tocar mais depressa', 'Evitar os acordes difíceis'], 0, 'Devagar e a preparar o seguinte: a velocidade vem depois.'),
      D('A mudança "Lá menor → Mi menor" é a mais fácil: os dedos 2 e 3 só deslizam uma corda.')
    ]
  });

  C.push({
    id: 'via-2-3', nivel: 2, titulo: 'Ritmo da mão direita', min: 10, sub: 'Tocar acordes a bater ou a dedilhar',
    obj: 'Acompanhar uma canção com um ritmo constante.',
    corpo: [
      P('Para acompanhares uma canção, mantém um <b>ritmo regular</b> com a mão direita. Há duas formas principais:'),
      L(['<b>Dedilhado</b>: tocas as cordas uma a uma, sempre pela mesma ordem (é o mais usado na viola clássica).', '<b>Rasgueado</b>: passas os dedos por todas as cordas, de cima para baixo e de baixo para cima (mais usado no flamenco e na viola popular).']),
      A('Compasso 4/4', '4/4', '1/4', 70, '[E,B,E]4 | [E,B,E]4 |]', 'Conta 1 2 3 4: um acorde por compasso, com o polegar (p) a tocar a nota grave no tempo 1.'),
      A('Compasso 3/4', '3/4', '1/4', 80, '[E,B,E]3 | [E,B,E]3 |]', 'Conta 1 2 3: o tempo 1 é o mais forte.'),
      Q('Quantos tempos tem um compasso de 4/4?', ['Quatro', 'Três', 'Dois'], 0, 'O número de cima diz quantos tempos há: 4.'),
      D('Treina só o ritmo com as cordas abafadas (a mão esquerda a tapar de leve as cordas): sem se ouvir a nota, só ficas com o ritmo.')
    ]
  });

  C.push({
    id: 'via-2-4', nivel: 2, titulo: 'Arpejos', min: 12, sub: 'Dedilhar um acorde nota a nota',
    obj: 'Tocar um arpejo simples com os dedos p, i, m, a.',
    corpo: [
      P('Um <b>arpejo</b> é um acorde tocado corda a corda, em vez de todas ao mesmo tempo. É a base de muitas peças clássicas e canções.'),
      S(['Forma o acorde de <b>Mi menor</b>.', 'Toca com o <b>polegar (p)</b> a 6.ª corda.', 'Depois <b>i</b> na 3.ª, <b>m</b> na 2.ª e <b>a</b> na 1.ª.', 'Repete: p i m a, p i m a, devagar e sempre com o mesmo peso.']),
      A('Arpejo p i m a em Mi menor', '4/4', '1/8', 70, 'E,,G,BE BG,BG, | E,,G,BE BG,E,,2 |]', 'Nota grave com o polegar e as outras três com i, m, a. Carrega em ▶ para ouvir.'),
      Q('Que dedos tocam um arpejo básico?', ['p, i, m, a', 'Só o polegar', 'Só os dedos da mão esquerda'], 0, 'p i m a: polegar, indicador, médio e anelar da mão direita.'),
      D('Mantém os dedos da mão esquerda pousados no acorde enquanto a direita arpeja: as notas devem soar todas juntas, a ressoar.')
    ]
  });

  C.push({
    id: 'via-2-5', nivel: 2, titulo: 'Escala de Dó maior na viola', min: 12, sub: 'Da 5.ª corda à 2.ª',
    obj: 'Tocar a escala de Dó maior na primeira posição.',
    corpo: [
      P('A escala de <b>Dó maior</b> usa só notas "naturais" (sem sustenidos nem bemóis). Na viola, na primeira posição, começa na <b>5.ª corda, traste 3</b>.'),
      B({ de: 0, ate: 3, nomes: true, dedos: { '5-3': 3, '4-2': 2, '4-3': 3, '3-2': 2, '2-1': 1 }, marca: [[5, 3], [4, 0], [4, 2], [4, 3], [3, 0], [3, 2], [2, 0], [2, 1]], seq: [[5, 3], [4, 0], [4, 2], [4, 3], [3, 0], [3, 2], [2, 0], [2, 1]], ms: 520, leg: 'Dó (5.ª, traste 3), Ré (4.ª ao ar), Mi (4.ª, traste 2), Fá (4.ª, traste 3), Sol (3.ª ao ar), Lá (3.ª, traste 2), Si (2.ª ao ar), Dó (2.ª, traste 1).' }),
      A('Escala de Dó maior', '4/4', '1/4', 70, 'C, D, E, F, | G, A, B, C |]', 'Dó, Ré, Mi, Fá, Sol, Lá, Si, Dó. Carrega em ▶ para ouvir.'),
      S(['Toca devagar, uma nota de cada vez, a alternar os dedos <b>i</b> e <b>m</b> da mão direita.', 'Diz o nome das notas em voz alta.', 'Quando estiver segura, toca também a descer.']),
      Q('Que corda é o Ré da escala de Dó?', ['A 4.ª, ao ar', 'A 1.ª, ao ar', 'A 6.ª, no traste 1'], 0, 'O Ré é a 4.ª corda ao ar.'),
      D('Toca a escala sempre a alternar i e m: nunca dois toques seguidos com o mesmo dedo.')
    ]
  });

  C.push({
    id: 'via-2-6', nivel: 2, titulo: 'Acompanhar uma canção', min: 14, sub: 'Sol, Dó e Ré (e Mi menor)',
    obj: 'Acompanhar uma canção simples com quatro acordes.',
    corpo: [
      P('Os acordes <b>Sol, Mi menor, Dó e Ré</b> aparecem juntos em muitas canções. A sequência <b>G – Em – C – D</b> é das mais populares.'),
      AC([G, Em, Cm, Dm], 'G – Em – C – D: um acorde por compasso, a repetir.'),
      A('G – Em – C – D', '4/4', '1/4', 70, '[G,B,D]4 | [E,B,E]4 | [C,E,G,]4 | [D,A,D]4 |]', 'Quatro compassos, um acorde em cada. Esta é a base da sequência.'),
      S(['Toca cada acorde 4 vezes, a bater o ritmo com o polegar.', 'Muda para o acorde seguinte sem parar (usa o metrónomo).', 'Canta ou trauteia uma melodia por cima, para treinares.']),
      Q('Quantos acordes tem esta sequência?', ['Quatro', 'Dois', 'Seis'], 0, 'Sol, Mi menor, Dó e Ré: quatro acordes.'),
      D('Escolhe uma canção que conheças bem e procura os acordes: é a melhor forma de treinar.')
    ]
  });

  C.push({
    id: 'via-2-7', nivel: 2, titulo: 'Mais acordes: Lá, Mi e os acordes de sétima', min: 12, sub: 'Mais cor para o teu acompanhamento',
    obj: 'Conhecer mais acordes abertos usados com frequência.',
    corpo: [
      AC([AM, E, Dmen], 'Lá maior, Mi maior e Ré menor.'),
      AC([E7, G7, F], 'Mi sétima, Sol sétima e Fá maior (versão fácil, com quatro cordas).'),
      P('Os acordes de <b>sétima</b> (7) dão uma sensação de "vai ter de resolver para outro acorde". Por exemplo, Mi sétima resolve bem em Lá menor ou Lá maior.'),
      Q('O que acrescenta um acorde com "7"?', ['Uma sensação de tensão que pede resolução', 'Mais uma corda', 'Menos som'], 0, 'O sete dá tensão, que resolve noutro acorde.'),
      D('Aprende um acorde novo por semana. Em poucos meses terás uma boa coleção.')
    ]
  });

  /* ---------- Prática e conselhos ---------- */
  C.push({
    id: 'via-6-1', nivel: 6, titulo: 'Antes de tocar: aquecer as mãos', min: 5, sub: 'Dois minutos para evitar dores',
    obj: 'Preparar as mãos e os braços antes de tocar.',
    corpo: [
      P('Tocar viola pede à mão esquerda que estique e à direita que seja precisa. Um pequeno aquecimento ajuda.'),
      S(['Roda os <b>ombros</b> e o <b>pescoço</b>, devagar.', 'Sacode as <b>mãos</b>, soltas.', 'Abre e fecha as mãos, <b>esticando os dedos</b>, sem forçar.', 'Toca as <b>cordas ao ar</b>, devagar, a ouvir o som.', 'Faz uma escala lenta.']),
      D('Se sentires dor, pára. Dor não é cansaço bom. Se voltar com frequência, fala com um professor ou um profissional de saúde.')
    ]
  });

  C.push({
    id: 'via-6-2', nivel: 6, titulo: 'Rotina de estudo na viola', min: 6, sub: 'Vinte minutos bem usados',
    obj: 'Organizar o estudo para progredir com pouco tempo.',
    corpo: [
      P('Estudar <b>pouco todos os dias</b> rende mais do que muito uma vez por semana. Uma rotina de 20 minutos:'),
      L(['<b>3 min</b>: afinar e aquecer.', '<b>5 min</b>: escalas e acordes.', '<b>8 min</b>: a música nova, devagar.', '<b>4 min</b>: repetir o pedaço mais difícil, três vezes seguidas sem erros.']),
      L(['Usa o <b>metrónomo</b>.', 'Pára no primeiro erro e <b>volta ao compasso certo</b>.', 'Acaba com uma coisa que já sabes tocar bem.']),
      { t: 'link', a: '#plano', x: 'Ver o plano de estudo' },
      D('Deixa a viola num sítio à vista. Se a vires, tocas mais.')
    ]
  });

  C.push({
    id: 'via-6-3', nivel: 6, titulo: 'Cuidar da viola e das unhas', min: 6, sub: 'Cordas, humidade e mão direita',
    obj: 'Manter a viola em bom estado e a mão direita pronta.',
    corpo: [
      L(['<b>Unhas da mão direita</b>: um pouco compridas (1 a 2 mm além da ponta do dedo), lixadas e lisas. Dão um som mais bonito. Na mão esquerda, curtas.', '<b>Humidade e calor</b>: evita deixar a viola ao sol, junto de aquecedores ou em carros. A madeira não gosta de mudanças bruscas.', '<b>Cordas</b>: trocam-se quando soam mortas ou desafinam depressa (em geral, a cada poucos meses, conforme o uso). As graves gastam-se mais depressa.', '<b>Limpeza</b>: passa um pano macio e seco pelas cordas e pelo corpo ao fim de cada sessão.', '<b>Estojo</b>: guarda sempre a viola no estojo quando não a usas.']),
      D('Troca as cordas uma de cada vez (e não todas ao mesmo tempo), para a viola manter a tensão.')
    ]
  });

  C.push({
    id: 'via-6-4', nivel: 6, titulo: 'Que viola escolher', min: 6, sub: 'Tamanho, cordas e orçamento',
    obj: 'Escolher uma primeira viola adequada.',
    corpo: [
      P('Para aprender viola clássica, procura:'),
      L(['<b>Cordas de nylon</b>: são mais suaves para os dedos do que as de aço.', '<b>Tamanho certo</b>: para adultos, o tamanho 4/4. Para crianças, 1/2 ou 3/4.', '<b>Boa afinação e braço direito</b>: peça a alguém que toque para verificar antes de comprar.', '<b>Cordas baixas</b> (perto da escala): custa menos a carregar.']),
      P('Uma viola de estudo simples e bem regulada é preferível a uma cara mas mal ajustada. Se podes, experimenta várias.'),
      D('Muitas lojas e escolas alugam violas: é boa solução para começar.')
    ]
  });
})();

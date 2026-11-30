/* Técnica de piano. Níveis 1 e 2, mais prática e conselhos. Teclado desenhado em código (js/teclado.js). */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
window.CURSO.piano = window.CURSO.piano || [];
(function () {
  function A(tit, tom, comp, un, tempo, corpo, leg) { return { t: 'abc', s: { titulo: tit, tom: tom, compasso: comp, unidade: un, tempo: tempo, corpo: corpo }, leg: leg }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function K(o) { return { t: 'teclado', o: o }; }
  function F(f, leg) { return { t: 'foto', f: f, leg: leg }; }
  // duas pautas ligadas: mão direita (clave de Sol) e mão esquerda (clave de Fá)
  function DUAS(md, me) { return '%%score {1 2}\nV:2 clef=bass\nV:1 clef=treble\n[V:1] ' + md + '\n[V:2] ' + me + '\n'; }
  var C = window.CURSO.piano;

  /* ---------- Nível 1 · Primeiros passos ---------- */
  C.push({
    id: 'pia-1-1', nivel: 1, titulo: 'Conhecer o piano', min: 8, sub: 'As partes, os tipos e os cuidados',
    obj: 'Dar nome às partes do piano e saber que tipos de piano existem.',
    corpo: [
      P('O piano é um instrumento de teclas: quando carregas numa tecla, um martelo bate numa corda e ela soa. Quanto mais fundo e mais depressa carregas, mais forte é o som.'),
      { t: 'partes', f: 'img/piano.jpg', alt: 'Piano de cauda dourado', leg: 'Piano de cauda (imagem gerada com inteligência artificial). Toca num número ou numa parte da lista.', pts: [
        [58, 11, 'Tampa', 'Cobre as cordas por cima. Aberta, projeta o som para a sala.'],
        [69, 31, 'Vara de apoio', 'Segura a tampa aberta.'],
        [43, 37, 'Estante', 'Onde pões a partitura.'],
        [58, 28, 'Cordas', 'Mais de 200 cordas de aço. Os martelos batem nelas.'],
        [67, 43, 'Harpa (estrutura)', 'A placa de ferro que aguenta a enorme tensão das cordas.'],
        [35, 58, 'Teclado', '88 teclas: 52 brancas e 36 pretas.'],
        [42, 89, 'Pedais', 'Mudam o som: sustentação, suave e, nalguns pianos, surdina.'],
        [64, 67, 'Caixa (ilharga)', 'A estrutura curva de madeira que fecha o piano.'],
        [61, 92, 'Perna', 'Um piano de cauda tem três pernas.']] },
      L(['<b>Teclado</b>: as teclas brancas e pretas. Um piano completo tem <b>88 teclas</b>.',
        '<b>Cordas e martelos</b>: dentro do piano. Cada tecla move um martelo, que bate nas cordas.',
        '<b>Abafadores</b>: pequenas peças de feltro que param o som quando largas a tecla.',
        '<b>Caixa de ressonância</b> (tampo): a madeira que aumenta o som das cordas.',
        '<b>Estante</b>: onde pões a partitura.',
        '<b>Tampa</b>: protege o teclado. Abre-a com cuidado e fecha-a sem bater.',
        '<b>Pedais</b>: dois ou três, no chão, que carregas com o pé. Vemos cada um numa lição à parte.',
        '<b>Banco</b>: onde te sentas. A altura conta muito, como vais ver na lição de postura.']),
      P('Há três tipos de piano que podes encontrar:'),
      L(['<b>Piano de cauda</b>: tem a forma de uma asa e as cordas na horizontal. Tem o som mais rico e o toque mais fino. Ocupa muito espaço.',
        '<b>Piano vertical</b> (de parede): as cordas estão na vertical, por isso ocupa pouco espaço. É o mais comum em casas e escolas.',
        '<b>Piano digital ou teclado</b>: dá som por eletrónica, tem volume regulável e auscultadores. Para quem tem pouco espaço ou vizinhos perto, é uma boa escolha.']),
      Q('Quantas teclas tem um piano completo?', ['88', '61', '76'], 0, 'Um piano completo tem 88 teclas. Alguns teclados mais pequenos têm 61 ou 76.'),
      Q('O que fazem os martelos do piano?', ['Batem nas cordas', 'Seguram a partitura', 'Param o som'], 0, 'Cada tecla move um martelo que bate nas cordas. Quem pára o som são os abafadores.'),
      D('Se vais aprender num teclado digital, procura um com 88 teclas e teclas com peso (a sensação é mais próxima de um piano). Depois falamos disso na lição "Piano ou teclado?".')
    ]
  });

  C.push({
    id: 'pia-1-2', nivel: 1, titulo: 'O teclado: teclas brancas e pretas', min: 8, sub: 'Os grupos de 2 e de 3 teclas pretas',
    obj: 'Encontrar o Dó em qualquer sítio do teclado.',
    corpo: [
      P('À primeira vista, o teclado parece ter teclas iguais por todo o lado. Mas há um padrão que se repete, e é isso que te vai ajudar a nunca te perderes.'),
      P('As teclas pretas aparecem em <b>grupos de 2</b> e <b>grupos de 3</b>, sempre pela mesma ordem. Carrega nas teclas para as ouvires:'),
      K({ de: 48, ate: 71, nomes: 'brancas', c4: true, leg: 'Dois grupos de teclas pretas, de cada tipo. Toca nas teclas.' }),
      S(['Procura um <b>grupo de 2 teclas pretas</b>.',
        'A tecla branca que fica <b>logo à esquerda</b> desse grupo é o <b>Dó</b>.',
        'Toca esse Dó. Depois procura o Dó de outros grupos de 2 pretas: é a mesma nota, mais aguda ou mais grave.',
        'Procura agora o <b>Fá</b>: é a tecla branca logo à esquerda de um grupo de 3 pretas.']),
      P('Da esquerda para a direita, as notas ficam <b>mais agudas</b>; para a esquerda ficam <b>mais graves</b>. Do Dó até ao Dó seguinte há uma <b>oitava</b>: as mesmas sete notas repetem-se, num som mais agudo ou grave.'),
      P('O <b>Dó central</b> é o Dó mais perto do meio do teclado (e do meio do piano). É um ponto de referência: vais vê-lo muitas vezes nas partituras.'),
      Q('Qual é a tecla branca logo à esquerda de um grupo de 2 teclas pretas?', ['Dó', 'Fá', 'Sol'], 0, 'O Dó fica sempre logo à esquerda do grupo de duas pretas.'),
      Q('E a tecla branca logo à esquerda de um grupo de 3 teclas pretas?', ['Fá', 'Dó', 'Lá'], 0, 'À esquerda do grupo de três pretas está o Fá.'),
      D('Treina com os olhos fechados e depois abre-os para confirmar: tocas o Dó mais perto de ti, sem olhar, só pelo grupo de pretas. Em poucos dias já é automático.')
    ]
  });

  C.push({
    id: 'pia-1-3', nivel: 1, titulo: 'Postura, mãos e dedos', min: 10, sub: 'Como te sentares e a numeração dos dedos',
    obj: 'Sentar-te bem, soltar as mãos e saber o número de cada dedo.',
    corpo: [
      P('Tocar piano com o corpo tenso cansa e dói, e o som sai duro. Um bom início de postura evita muitos problemas.'),
      S(['Senta-te na <b>metade da frente do banco</b>, com as costas direitas mas sem rigidez, e os ombros descidos.',
        'Põe-te a uma distância em que os <b>cotovelos fiquem ligeiramente à frente do corpo</b>, nem colados nem muito abertos.',
        'Ajusta a altura: os <b>antebraços ficam na horizontal</b> (ou um pouco acima), com os pulsos ao nível das mãos, sem os dobrar para cima nem para baixo.',
        'Os pés ficam <b>assentes no chão</b>. Se forem demasiado curtos para chegar, usa um apoio por baixo.',
        'Faz as mãos <b>em concha</b>, como se segurasses uma laranja: os dedos curvos, com a ponta das almofadas a tocar nas teclas.',
        'Mantém as unhas curtas: se bateres com elas nas teclas, ouves um clique e não consegues curvar bem os dedos.']),
      P('Para ler a música, cada dedo tem um número. É igual nas <b>duas mãos</b>: o <b>polegar é o 1</b>, depois o indicador é o 2, o médio é o 3, o anelar é o 4 e o <b>mindinho é o 5</b>.'),
      K({ de: 60, ate: 67, nomes: 'brancas', dedos: { 60: 1, 62: 2, 64: 3, 65: 4, 67: 5 }, leg: 'Mão direita: polegar (1) no Dó, mindinho (5) no Sol.' }),
      Q('Qual é o dedo número 1?', ['O polegar', 'O indicador', 'O mindinho'], 0, 'O polegar é sempre o número 1, em qualquer das mãos.'),
      Q('Como devem estar os dedos ao tocar?', ['Curvos, como a segurar uma laranja', 'Esticados e rígidos', 'Muito juntos e achatados'], 0, 'Os dedos curvos dão controlo e um som mais claro.'),
      D('Se sentires dor ou formigueiro nas mãos, nos pulsos ou nas costas, pára. Não toques a dor. Se voltar com frequência, fala com um professor ou um profissional de saúde.')
    ]
  });

  C.push({
    id: 'pia-1-4', nivel: 1, titulo: 'As notas no teclado', min: 8, sub: 'Sete nomes, sustenidos e bemóis',
    obj: 'Dizer o nome das teclas brancas e perceber o que são o sustenido e o bemol.',
    corpo: [
      P('Há só <b>sete nomes de notas</b>: <b>Dó, Ré, Mi, Fá, Sol, Lá, Si</b>. Depois do Si volta o Dó, mais agudo, e o ciclo recomeça.'),
      K({ de: 60, ate: 72, nomes: 'brancas', seq: [60, 62, 64, 65, 67, 69, 71, 72], ms: 600, leg: 'Os sete nomes, do Dó ao Dó. Carrega em "Ouvir e ver".' }),
      P('E as <b>teclas pretas</b>? Cada uma tem dois nomes, conforme o ponto de vista:'),
      L(['O <b>sustenido (♯)</b> sobe a nota um meio-tom: vai para a tecla à <b>direita</b>. O Dó♯ é a preta à direita do Dó.',
        'O <b>bemol (♭)</b> desce a nota um meio-tom: vai para a tecla à <b>esquerda</b>. O Ré♭ é a preta à esquerda do Ré.',
        'A mesma tecla preta tem os dois nomes: <b>Dó♯ = Ré♭</b>.']),
      K({ de: 60, ate: 72, nomes: 'todas', leg: 'Cada preta tem dois nomes: aqui aparece o nome com sustenido (Dó♯ também é Ré♭).' }),
      Q('A tecla preta à direita do Dó chama-se…', ['Dó♯ (ou Ré♭)', 'Ré♯', 'Mi♭'], 0, 'Dó♯ e Ré♭ são a mesma tecla preta, entre o Dó e o Ré.'),
      Q('O Si é seguido por…', ['Dó (mais agudo)', 'Lá', 'Sol'], 0, 'Depois do Si volta o Dó, uma oitava acima do anterior.'),
      D('Na aba "Onde fica cada nota" tens um mapa maior do teclado. Carrega em qualquer tecla para ouvir.')
    ]
  });

  C.push({
    id: 'pia-1-5', nivel: 1, titulo: 'Ler no piano: clave de Sol e clave de Fá', min: 10, sub: 'As duas pautas e o Dó central',
    obj: 'Perceber porque é que o piano usa duas pautas e onde fica o Dó central.',
    corpo: [
      P('A música de piano costuma ter <b>duas pautas ligadas por uma chaveta</b>. A de cima tem a <b>clave de Sol</b>, para os sons mais agudos, normalmente tocados pela <b>mão direita</b>. A de baixo tem a <b>clave de Fá</b>, para os sons mais graves, normalmente da <b>mão esquerda</b>.'),
      A('Duas pautas: Dó central', 'C', '4/4', '1/4', 70, DUAS('C D E F | G A B c |]', 'C, D, E, F, | G, A, B, C |]'), 'Em cima, a mão direita sobe do Dó central ao Dó seguinte. Em baixo, a mão esquerda toca uma oitava abaixo. Carrega em ▶ para ouvir.'),
      P('O <b>Dó central</b> fica no meio: escreve-se numa linha pequena (uma <b>linha suplementar</b>) abaixo da pauta de Sol e acima da pauta de Fá. É a mesma tecla nas duas pautas.'),
      L(['<b>Clave de Sol</b>: a linha do meio desenhada à volta do Sol, na segunda linha.',
        '<b>Clave de Fá</b>: os dois pontos ficam à volta da linha do Fá, a quarta linha.',
        'As duas pautas não têm de ser lidas por mãos diferentes: às vezes as duas mãos tocam na mesma pauta. Em caso de dúvida, olha para a clave.']),
      Q('Que mão toca normalmente a pauta com clave de Fá?', ['A esquerda', 'A direita', 'Qualquer uma, ao acaso'], 0, 'A clave de Fá é para os sons graves, normalmente tocados pela mão esquerda.'),
      Q('Onde se escreve o Dó central?', ['Numa linha pequena entre as duas pautas', 'No fim da pauta de Fá', 'Na linha de cima da pauta de Sol'], 0, 'O Dó central fica numa linha suplementar entre as duas pautas.'),
      D('Se ainda não conheces o nome das notas escritas, a lição "Ler partituras" do curso geral explica tudo do zero. Aqui o nome de cada nota aparece por baixo da pauta.')
    ]
  });

  C.push({
    id: 'pia-1-6', nivel: 1, titulo: 'Mão direita: a posição de Dó', min: 10, sub: 'Cinco dedos, cinco notas',
    obj: 'Tocar as cinco notas Dó, Ré, Mi, Fá e Sol com a mão direita.',
    corpo: [
      P('A primeira posição do piano é a <b>posição de Dó</b>: pões a mão direita sobre cinco teclas brancas seguidas e cada dedo fica em cima de uma nota.'),
      K({ de: 60, ate: 67, nomes: 'brancas', dedos: { 60: 1, 62: 2, 64: 3, 65: 4, 67: 5 }, seq: [60, 62, 64, 65, 67, 65, 64, 62, 60], ms: 600, leg: 'Polegar (1) no Dó, mindinho (5) no Sol.' }),
      S(['Pousa o <b>polegar (1) no Dó central</b>.',
        'Deixa cada um dos outros dedos cair sobre a tecla seguinte: <b>2 no Ré, 3 no Mi, 4 no Fá, 5 no Sol</b>.',
        'Toca devagar, uma nota de cada vez, a subir e a descer. Mantém os dedos curvos e o pulso solto.',
        'Procura que todas as notas soem com a mesma força.']),
      A('Cinco notas', 'C', '4/4', '1/4', 70, 'C D E F | G F E D | C D E F | G4 | G F E D | C4 |]', 'Sobe e desce as cinco notas. Carrega em ▶ para ouvir primeiro.'),
      P('Agora uma melodia conhecida: o tema de <b>Ode à Alegria</b>, de Beethoven (obra em domínio público). Toca com a mesma posição. Os dedos são 3 3 4 5, 5 4 3 2, 1 1 2 3, 3 2 2 (e repete).'),
      A('Ode à Alegria (tema)', 'C', '4/4', '1/4', 80, 'E E F G | G F E D | C C D E | E>D D2 | E E F G | G F E D | C C D E | D>C C2 |]', 'Beethoven, 9.ª Sinfonia (domínio público). Notas só para a mão direita, posição de Dó.'),
      Q('Em que nota está o polegar na posição de Dó?', ['Dó', 'Sol', 'Mi'], 0, 'O polegar (1) fica no Dó e o mindinho (5) no Sol.'),
      Q('Que dedo toca o Mi na posição de Dó?', ['O 3 (o médio)', 'O 2 (o indicador)', 'O 5 (o mindinho)'], 0, 'Dó = 1, Ré = 2, Mi = 3, Fá = 4, Sol = 5.'),
      D('Começa devagar. Só aumentas a velocidade quando o ritmo estiver certo e as notas soarem todas iguais.')
    ]
  });

  C.push({
    id: 'pia-1-7', nivel: 1, titulo: 'Mão esquerda: clave de Fá', min: 10, sub: 'As notas graves',
    obj: 'Tocar cinco notas graves com a mão esquerda e lê-las na clave de Fá.',
    corpo: [
      P('A mão esquerda toca as notas <b>mais graves</b>. A posição é igual à da direita, mas ao contrário: aqui o <b>mindinho (5) fica na nota mais grave</b> e o polegar (1) na mais aguda.'),
      K({ de: 48, ate: 55, nomes: 'brancas', dedos: { 48: 5, 50: 4, 52: 3, 53: 2, 55: 1 }, seq: [48, 50, 52, 53, 55, 53, 52, 50, 48], ms: 600, leg: 'Mão esquerda: mindinho (5) no Dó grave, polegar (1) no Sol.' }),
      S(['Põe o <b>mindinho (5) no Dó</b> uma oitava abaixo do Dó central.',
        'Deixa cair os outros dedos nas teclas seguintes: <b>4 no Ré, 3 no Mi, 2 no Fá, 1 no Sol</b>.',
        'Toca devagar a subir e a descer. Não deixes o pulso cair.']),
      A('Mão esquerda: cinco notas', 'C clef=bass', '4/4', '1/4', 70, 'C, D, E, F, | G, F, E, D, | C,4 |]', 'Na clave de Fá. Dó grave, Ré, Mi, Fá, Sol e de volta.'),
      P('Na clave de Fá, as notas ficam em linhas e espaços diferentes dos da clave de Sol. Por isso é normal custar mais no início. Vai lendo as notas pelo nome por baixo da pauta.'),
      Q('Que dedo toca a nota mais grave da posição, na mão esquerda?', ['O 5 (mindinho)', 'O 1 (polegar)', 'O 3 (médio)'], 0, 'Na mão esquerda, o mindinho (5) fica na nota mais grave e o polegar (1) na mais aguda.'),
      Q('Que clave se usa para as notas graves?', ['A clave de Fá', 'A clave de Sol', 'Nenhuma'], 0, 'As notas graves escrevem-se normalmente na clave de Fá.'),
      D('Treina a mão esquerda tantas vezes como a direita. Quase toda a gente tem uma mão mais fraca.')
    ]
  });

  C.push({
    id: 'pia-1-8', nivel: 1, titulo: 'As duas mãos juntas', min: 12, sub: 'Mão esquerda com notas longas, direita com melodia',
    obj: 'Tocar uma melodia com a mão direita enquanto a esquerda segura notas longas.',
    corpo: [
      P('Tocar com as duas mãos ao mesmo tempo é o grande salto do piano. A regra é simples: <b>começa com mãos separadas</b>, devagar, e só juntas quando cada uma estiver segura.'),
      S(['Toca só a <b>mão direita</b> até saberes de cor.',
        'Toca só a <b>mão esquerda</b> (são poucas notas).',
        'Junta as duas muito devagar, <b>uma nota longa de cada vez</b> à esquerda.',
        'Se te enganares, pára, volta ao compasso onde falhaste e repete só esse pedaço.']),
      A('Duas mãos, passo a passo', 'C', '4/4', '1/4', 60, DUAS('C D E F | G4 | F E D C | C4 |]', 'C,4 | G,,4 | G,,4 | C,4 |]'), 'A esquerda segura uma nota por compasso. A direita tem a melodia. Carrega em ▶ para ouvir as duas mãos.'),
      P('Repara que a nota da mão esquerda <b>começa ao mesmo tempo</b> que a da direita. Se as mãos não estiverem sincronizadas, o som parece tropeçar.'),
      Q('Qual é a melhor forma de começar a tocar com as duas mãos?', ['Primeiro cada mão sozinha, devagar', 'Logo as duas depressa', 'Só a mão mais fácil'], 0, 'Aprende cada mão separada e só depois junta, sempre devagar.'),
      D('O metrónomo ajuda a manter as duas mãos certas. Abre a página Ritmo, põe a 50 ou 60 e toca uma nota por tempo.'),
      { t: 'link', a: '#metro', x: 'Abrir o metrónomo' }
    ]
  });

  C.push({
    id: 'pia-1-9', nivel: 1, titulo: 'Tons e meios-tons', min: 8, sub: 'A menor distância entre duas teclas',
    obj: 'Perceber o que é um meio-tom e um tom, e onde não há tecla preta.',
    corpo: [
      P('A distância mais pequena entre duas notas do piano é o <b>meio-tom</b>: de uma tecla para a vizinha, seja branca ou preta. Dois meios-tons juntos fazem um <b>tom</b>.'),
      K({ de: 60, ate: 72, nomes: 'todas', seq: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72], ms: 380, leg: 'Todos os meios-tons, do Dó ao Dó. Carrega em "Ouvir e ver".' }),
      P('Repara que entre <b>Mi e Fá</b> e entre <b>Si e Dó</b> <b>não há tecla preta</b>. Nesses dois sítios, as notas já estão a um meio-tom de distância. Entre as outras notas brancas há uma preta no meio, por isso a distância é de um tom.'),
      K({ de: 60, ate: 72, nomes: 'brancas', marca: { 64: 'b', 65: 'b', 71: 'b', 72: 'b' }, leg: 'As teclas verdes (Mi–Fá e Si–Dó) estão a um meio-tom de distância.' }),
      Q('Entre o Mi e o Fá há…', ['Um meio-tom', 'Um tom', 'Uma oitava'], 0, 'Mi e Fá são vizinhos sem tecla preta no meio: é um meio-tom.'),
      Q('Quantos meios-tons faz um tom?', ['Dois', 'Um', 'Quatro'], 0, 'Um tom são dois meios-tons.'),
      D('Esta ideia é a base das escalas. Já na lição seguinte vais usá-la.')
    ]
  });

  C.push({
    id: 'pia-1-10', nivel: 1, titulo: 'A escala de Dó maior', min: 12, sub: 'A primeira escala, só com teclas brancas',
    obj: 'Tocar a escala de Dó maior com uma mão, com a digitação certa.',
    corpo: [
      P('Uma <b>escala</b> é uma sequência de notas por graus seguidos. A escala <b>maior</b> tem sempre o mesmo padrão de tons (T) e meios-tons (S): <b>T T S T T T S</b>. Em Dó maior, só usas teclas brancas.'),
      K({ de: 60, ate: 72, nomes: 'brancas', dedos: { 60: 1, 62: 2, 64: 3, 65: 1, 67: 2, 69: 3, 71: 4, 72: 5 }, seq: [60, 62, 64, 65, 67, 69, 71, 72], ms: 520, leg: 'Mão direita: os dedos são 1 2 3, 1 2 3 4 5.' }),
      S(['Põe o polegar (1) no Dó e toca <b>1, 2, 3</b> (Dó, Ré, Mi).',
        'Depois do 3, o <b>polegar passa por baixo</b> da mão e toca no Fá. Não viras a mão: só o polegar passa, com o pulso solto.',
        'Continua <b>1, 2, 3, 4, 5</b> (Fá, Sol, Lá, Si, Dó).',
        'Para descer, é ao contrário: depois do 4 (Si... Lá), o 3 passa por cima do polegar.']),
      A('Escala de Dó maior (as duas mãos)', 'C', '4/4', '1/4', 60, DUAS('C D E F | G A B c |]', 'C, D, E, F, | G, A, B, C |]'), 'Mão direita em cima e mão esquerda, uma oitava abaixo, em baixo. Carrega em ▶.'),
      P('Na <b>mão esquerda</b>, a digitação sobe com <b>5, 4, 3, 2, 1, 3, 2, 1</b>: o dedo 3 passa por cima do polegar quando a escala chega ao Sol.'),
      Q('Que dedo passa por baixo na escala de Dó maior com a mão direita?', ['O polegar (1)', 'O mindinho (5)', 'O indicador (2)'], 0, 'Depois do dedo 3, o polegar passa por baixo para continuar a escala.'),
      Q('Quantas teclas pretas usa a escala de Dó maior?', ['Nenhuma', 'Duas', 'Cinco'], 0, 'Dó maior só usa teclas brancas.'),
      D('Toca a escala todos os dias, devagar e sem olhar para as mãos. É a forma mais rápida de ganhar segurança.')
    ]
  });

  C.push({
    id: 'pia-1-11', nivel: 1, titulo: 'Os pedais', min: 6, sub: 'O que faz cada pedal',
    obj: 'Saber para que serve cada pedal e como o usar sem exagero.',
    corpo: [
      P('Os pedais mudam o som do piano. Um piano de cauda tem três; um vertical costuma ter dois ou três. Os pedais usam-se com os <b>pés</b>, mantendo o <b>calcanhar no chão</b>.'),
      L(['<b>Pedal da direita (sustentação)</b>: levanta todos os abafadores. Quando o carregas, o som das notas continua depois de largares as teclas. É o mais usado.',
        '<b>Pedal da esquerda (suave)</b>: torna o som mais suave e menos brilhante. Num piano de cauda, o teclado desloca-se um pouco; num vertical, os martelos ficam mais perto das cordas.',
        '<b>Pedal do meio</b>: depende do piano. No piano de cauda segura só as notas que estavam carregadas no momento em que o pisas. Em alguns verticais, é uma surdina que abafa muito o som para estudares sem incomodar.']),
      P('No início, <b>toca sem pedal</b>. Quando já tocares com as duas mãos, o professor ou a partitura indicam quando usar o pedal da direita (normalmente com o símbolo <b>Ped.</b>).'),
      Q('O que faz o pedal da direita?', ['Mantém o som depois de largares as teclas', 'Faz o piano tocar mais baixo', 'Afina o piano'], 0, 'O pedal da direita levanta os abafadores, e as notas continuam a soar.'),
      Q('Onde ficam os calcanhares ao usar o pedal?', ['No chão', 'No ar', 'Em cima do pedal'], 0, 'O calcanhar fica no chão e só a parte da frente do pé carrega no pedal.'),
      D('Num teclado digital, o pedal costuma vir à parte. Se o teu não tem, podes comprar um de sustentação, e é o que mais faz diferença.')
    ]
  });

  /* ---------- Nível 2 · Fundamentos ---------- */
  C.push({
    id: 'pia-2-1', nivel: 2, titulo: 'Acordes: três notas juntas', min: 10, sub: 'Dó, Fá e Sol maior',
    obj: 'Formar e tocar acordes maiores de três notas.',
    corpo: [
      P('Um <b>acorde</b> são várias notas tocadas ao mesmo tempo. O acorde mais simples tem três notas e chama-se <b>tríade</b>. A tríade maior é feita de três notas alternadas: a primeira, a terceira e a quinta de uma escala.'),
      K({ de: 60, ate: 72, nomes: 'brancas', marca: { 60: 'a', 64: 'a', 67: 'a' }, dedos: { 60: 1, 64: 3, 67: 5 }, seq: [[60, 64, 67]], ms: 1400, leg: 'Acorde de Dó maior: Dó, Mi e Sol, com os dedos 1, 3 e 5.' }),
      S(['Põe os dedos <b>1, 3 e 5</b> da mão direita em Dó, Mi e Sol.',
        'Carrega nas três teclas <b>ao mesmo tempo</b>, com o mesmo peso.',
        'Faz o mesmo no <b>Fá maior</b> (Fá, Lá, Dó) e no <b>Sol maior</b> (Sol, Si, Ré).']),
      A('Três acordes', 'C', '4/4', '1/4', 60, '[CEG]4 | [FAc]4 | [GBd]4 | [CEG]4 |]', 'Dó maior, Fá maior, Sol maior e Dó maior. Quase toda a música tradicional usa estes três.'),
      Q('Que notas formam o acorde de Dó maior?', ['Dó, Mi, Sol', 'Dó, Ré, Mi', 'Dó, Fá, Sol'], 0, 'O acorde de Dó maior é Dó, Mi e Sol.'),
      Q('Que dedos tocam normalmente as três notas de um acorde?', ['1, 3 e 5', '1, 2 e 3', '2, 3 e 4'], 0, 'Os dedos 1, 3 e 5 formam um acorde bem aberto, confortável para a mão.'),
      D('Treina a carregar nas três teclas ao mesmo tempo. Se uma soar antes das outras, vais ouvir um "arrastado".')
    ]
  });

  C.push({
    id: 'pia-2-2', nivel: 2, titulo: 'Ritmo no piano: 4/4 e 3/4', min: 8, sub: 'Contar e acentuar',
    obj: 'Contar o compasso e tocar com ritmo regular.',
    corpo: [
      P('O compasso diz quantos tempos há em cada grupo. Em <b>4/4</b> contas <b>1 2 3 4</b> (o 1 é o mais forte). Em <b>3/4</b> contas <b>1 2 3</b>, como numa valsa.'),
      A('Compasso 4/4', 'C', '4/4', '1/4', 80, DUAS('G G G G | A A G2 | G G G G | A A G2 |]', 'C,4 | F,4 | C,4 | G,,4 |]'), 'Conta em voz alta: 1 2 3 4. A mão esquerda dá uma nota por compasso.'),
      A('Compasso 3/4 (valsa)', 'C', '3/4', '1/4', 80, DUAS('G E E | G E E | A F F | G3 |]', 'C,3 | C,3 | F,3 | C,3 |]'), 'Conta 1 2 3, com o 1 mais forte.'),
      L(['Conta sempre <b>em voz alta</b> nos primeiros dias.',
        'Usa o <b>metrónomo</b> a um andamento lento.',
        'Se o ritmo falha, pára, bate palmas só o ritmo, e depois toca.']),
      Q('Quantos tempos tem um compasso de 3/4?', ['Três', 'Quatro', 'Dois'], 0, 'O número de cima diz quantos tempos há: 3.'),
      D('Bate o ritmo com as mãos na mesa antes de o tocar no teclado. É um truque muito eficaz.'),
      { t: 'link', a: '#metro', x: 'Abrir o metrónomo' }
    ]
  });

  C.push({
    id: 'pia-2-3', nivel: 2, titulo: 'Acompanhar com acordes', min: 12, sub: 'A mão esquerda com acordes de Dó, Fá e Sol',
    obj: 'Tocar uma progressão simples de acordes com a mão esquerda.',
    corpo: [
      P('Uma das coisas mais bonitas do piano é acompanhares uma melodia (ou uma canção que cantes) com acordes na mão esquerda.'),
      K({ de: 48, ate: 67, nomes: 'brancas', marca: { 48: 'a', 52: 'a', 55: 'a', 53: 'b', 57: 'b', 60: 'b', 59: 'c', 62: 'c' }, leg: 'Dó maior (Dó Mi Sol, amarelo), Fá maior (Fá Lá Dó, verde) e Sol maior (Sol Si Ré, laranja), na zona grave.' }),
      A('Acordes na mão esquerda', 'C clef=bass', '4/4', '1/4', 60, '[C,E,G,]4 | [F,A,C]4 | [G,B,D]4 | [C,E,G,]4 |]', 'Quatro compassos, um acorde em cada. Carrega em ▶ para ouvir.'),
      S(['Aprende cada acorde sozinho, devagar, com os dedos 5, 3 e 1.',
        'Passa de um acorde para o seguinte sem pressa e <b>sem olhar</b> para as mãos.',
        'Toca a sequência Dó – Fá – Sol – Dó, uma nota <b>longa</b> por compasso.',
        'Quando estiver segura, toca a melodia da lição <b>Ode à Alegria</b> com a mão direita por cima.']),
      Q('Quantos acordes tem a sequência desta lição?', ['Quatro compassos, com três acordes diferentes', 'Dez acordes', 'Só um'], 0, 'São quatro compassos: Dó, Fá, Sol e Dó, ou seja, três acordes diferentes.'),
      D('Para soar suave, deixa os acordes com menos força do que a melodia. A melodia deve ser sempre a mais forte.')
    ]
  });

  C.push({
    id: 'pia-2-4', nivel: 2, titulo: 'Escalas de Sol maior e Fá maior', min: 12, sub: 'A primeira tecla preta',
    obj: 'Tocar as escalas de Sol e de Fá maior, com uma tecla preta cada.',
    corpo: [
      P('Qualquer escala maior tem o mesmo padrão de tons e meios-tons (T T S T T T S). Se começarmos noutra nota, vamos precisar de teclas pretas para manter esse padrão.'),
      P('<b>Sol maior</b> começa no Sol e tem um <b>Fá♯</b> (a tecla preta logo à direita do Fá).'),
      K({ de: 67, ate: 79, nomes: 'brancas', marca: { 66: 'a', 78: 'a' }, dedos: { 67: 1, 69: 2, 71: 3, 72: 1, 74: 2, 76: 3, 78: 4, 79: 5 }, seq: [67, 69, 71, 72, 74, 76, 78, 79], ms: 520, leg: 'Sol maior: no Fá usas a preta (Fá♯). Digitação: 1 2 3 1 2 3 4 5.' }),
      A('Escala de Sol maior', 'G', '4/4', '1/4', 70, 'G A B c | d e ^f g |]', 'Repara no Fá♯ no fim. A armação de clave (♯) à frente diz que o Fá é sempre sustenido.'),
      P('<b>Fá maior</b> começa no Fá e tem um <b>Si♭</b> (a tecla preta logo à esquerda do Si). A digitação é diferente: <b>1 2 3 4 1 2 3 4</b>, com o polegar a passar por baixo logo depois do dedo 4.'),
      K({ de: 65, ate: 77, nomes: 'brancas', marca: { 70: 'a' }, dedos: { 65: 1, 67: 2, 69: 3, 71: 4, 72: 1, 74: 2, 76: 3, 77: 4 }, seq: [65, 67, 69, 70, 72, 74, 76, 77], ms: 520, leg: 'Fá maior: no Si usas a preta (Si♭). Digitação: 1 2 3 4 1 2 3 4.' }),
      A('Escala de Fá maior', 'F', '4/4', '1/4', 70, 'F G A B | c d e f |]', 'O Si♭ está na armação de clave (♭), por isso toda a escala o usa.'),
      Q('Que nota é alterada em Sol maior?', ['O Fá, que passa a Fá♯', 'O Si, que passa a Si♭', 'O Dó, que passa a Dó♯'], 0, 'Sol maior tem um Fá♯.'),
      Q('Que nota é alterada em Fá maior?', ['O Si, que passa a Si♭', 'O Fá, que passa a Fá♯', 'Nenhuma'], 0, 'Fá maior tem um Si♭.'),
      D('Toca as três escalas (Dó, Sol e Fá) em sequência todos os dias, devagar, com as duas mãos separadas.')
    ]
  });

  C.push({
    id: 'pia-2-5', nivel: 2, titulo: 'Arpejos e acordes quebrados', min: 10, sub: 'O baixo de Alberti',
    obj: 'Tocar as notas de um acorde uma de cada vez, num padrão que se repete.',
    corpo: [
      P('Um <b>arpejo</b> é um acorde tocado nota a nota, em vez de todas juntas. É a base de muitas melodias e de muito acompanhamento.'),
      A('Arpejo de Dó maior', 'C', '4/4', '1/4', 80, 'C E G c | G E C2 |]', 'Dó, Mi, Sol, Dó (agudo) e de volta. Os dedos são 1 2 3 5.'),
      P('Um dos padrões mais famosos é o <b>baixo de Alberti</b>, muito usado em Mozart e Haydn: a mão esquerda toca <b>grave – agudo – médio – agudo</b>, uma e outra vez.'),
      A('Baixo de Alberti em Dó', 'C', '4/4', '1/8', 70, DUAS('E4 | D4 | C4 | C4 |]', 'C,G,E,G, | B,,G,D,G, | C,G,E,G, | C,G,E,G, |]'), 'A esquerda faz o padrão de Alberti (as quatro colcheias) e a direita toca uma nota longa.'),
      S(['Toca primeiro a mão esquerda sozinha, muito devagar.',
        'Mantém todas as notas com o <b>mesmo peso</b>: não acentues nenhuma.',
        'Junta a mão direita só quando a esquerda for automática.']),
      Q('O que é um arpejo?', ['Um acorde tocado nota a nota', 'Uma escala muito rápida', 'Um tipo de pedal'], 0, 'Arpejo é um acorde tocado nota a nota.'),
      D('Se tiver "pressa", aguenta: o objetivo é um som liso, sem sacudidelas.')
    ]
  });

  C.push({
    id: 'pia-2-6', nivel: 2, titulo: 'Tocar forte e tocar suave', min: 6, sub: 'A dinâmica e o peso do braço',
    obj: 'Tocar mais forte ou mais suave com o peso do braço, e perceber p e f.',
    corpo: [
      P('O piano responde ao teu toque: com mais peso, o som é mais forte; com menos, é mais suave. A isto chama-se <b>dinâmica</b>.'),
      L(['<b>p</b> (<i>piano</i>) quer dizer <b>suave</b>.',
        '<b>f</b> (<i>forte</i>) quer dizer <b>forte</b>.',
        '<b>mp</b> e <b>mf</b> são "meio suave" e "meio forte".',
        'Um <b>crescendo</b> (&lt;) faz o som crescer pouco a pouco; um <b>diminuendo</b> (&gt;) faz o som diminuir.']),
      A('Suave e forte', 'C', '4/4', '1/4', 70, '!p! C D E F | !f! G A B c |]', 'Quatro notas suaves e quatro fortes. Ouve a diferença.'),
      S(['O som forte vem do <b>peso do braço</b>, não de bater com o dedo. Deixa o braço cair, solto.',
        'O som suave vem de carregar devagar, com o dedo perto da tecla.',
        'Treina uma escala a crescer do <b>p</b> ao <b>f</b> e a descer outra vez.']),
      Q('O que significa "f" numa partitura?', ['Forte', 'Fino', 'Frase'], 0, 'f vem de "forte": tocar com mais intensidade.'),
      Q('O que significa "p"?', ['Suave (piano)', 'Pausa', 'Pedal'], 0, 'p vem de "piano": tocar suave.'),
      D('Foi daqui que o piano tirou o nome: era o "pianoforte", o instrumento capaz de tocar suave e forte.')
    ]
  });

  C.push({
    id: 'pia-2-7', nivel: 2, titulo: 'Ode à Alegria com as duas mãos', min: 14, sub: 'A primeira peça completa',
    obj: 'Tocar a Ode à Alegria com melodia na direita e acordes simples na esquerda.',
    corpo: [
      P('Vamos juntar tudo o que aprendeste: a posição de Dó, as duas mãos e as notas longas de acompanhamento. A mão esquerda só toca <b>Dó</b> e <b>Sol</b>, uma nota longa por compasso.'),
      A('Ode à Alegria (duas mãos)', 'C', '4/4', '1/4', 80, DUAS('E E F G | G F E D | C C D E | E>D D2 | E E F G | G F E D | C C D E | D>C C2 |]', 'C,4 | G,,4 | C,4 | G,,4 | C,4 | G,,4 | C,4 | G,,2 C,2 |]'), 'Beethoven, 9.ª Sinfonia (domínio público). Esquerda: Dó e Sol.'),
      S(['Toca a mão direita sozinha até a saberes sem olhar.',
        'Toca só a esquerda (uma nota por compasso).',
        'Junta as duas muito devagar, a 50 ou 60 no metrónomo.',
        'Só aumentas a velocidade quando conseguires tocar a peça toda sem parar.']),
      Q('Quais são as notas da mão esquerda nesta versão?', ['Dó e Sol', 'Fá e Lá', 'Mi e Si'], 0, 'A esquerda alterna entre o Dó e o Sol, notas longas.'),
      D('Quando a souberes, toca para alguém. Tocar para os outros é o melhor treino.'),
      { t: 'link', a: '#songs', x: 'Mais músicas para tocar' }
    ]
  });

  /* ---------- Prática e conselhos ---------- */
  C.push({
    id: 'pia-6-1', nivel: 6, titulo: 'Antes de tocar: aquecer e relaxar', min: 5, sub: 'Dois minutos que evitam dores',
    obj: 'Preparar o corpo antes de tocar.',
    corpo: [
      P('Tal como no desporto, tocar piano pede um pequeno aquecimento. Bastam dois minutos.'),
      S(['Roda os <b>ombros</b> para trás e para a frente, devagar, cinco vezes.',
        'Sacode as <b>mãos</b> soltas, como se estivessem molhadas.',
        'Abre e fecha as mãos, <b>esticando os dedos</b> sem forçar, cinco vezes.',
        'Roda os <b>pulsos</b> para um lado e para o outro.',
        'Senta-te bem (lição de postura) e respira fundo antes da primeira nota.']),
      D('Se sentires dor, pára. Dor não é cansaço bom. Fala com um professor ou um profissional de saúde se continuar.')
    ]
  });

  C.push({
    id: 'pia-6-2', nivel: 6, titulo: 'Rotina de estudo no piano', min: 6, sub: 'Vinte minutos bem usados',
    obj: 'Organizar o estudo para progredir com pouco tempo.',
    corpo: [
      P('Estudar <b>pouco todos os dias</b> rende mais do que estudar muito uma vez por semana. Uma rotina de 20 minutos:'),
      L(['<b>3 min</b>: aquecer (lição anterior) e uma escala devagar.',
        '<b>5 min</b>: escalas e acordes que estás a aprender.',
        '<b>8 min</b>: a peça nova, <b>devagar</b>, com mãos separadas se for preciso.',
        '<b>4 min</b>: repetir o pedaço mais difícil, três vezes seguidas sem erros.']),
      L(['Usa o <b>metrónomo</b> para manteres o ritmo.',
        'Pára no primeiro erro e <b>volta ao compasso certo</b>, em vez de continuares a errar.',
        'Acaba sempre com uma coisa que já sabes tocar bem: dá vontade de voltar amanhã.']),
      { t: 'link', a: '#plano', x: 'Ver o plano de estudo' },
      D('Marca a hora no telemóvel. Tocar sempre à mesma hora cria hábito.')
    ]
  });

  C.push({
    id: 'pia-6-3', nivel: 6, titulo: 'Cuidar do piano', min: 5, sub: 'Afinação, humidade e limpeza',
    obj: 'Manter o piano ou o teclado em bom estado.',
    corpo: [
      P('Um piano bem tratado dura décadas. Estes cuidados chegam:'),
      L(['<b>Afinação</b>: um piano acústico afina-se uma ou duas vezes por ano, por um técnico (afinador de pianos). Tu não mexes nas cordas.',
        '<b>Humidade e calor</b>: evita pôr o piano perto de radiadores, janelas com sol ou casas de banho. Uma humidade estável faz bem à madeira e às cordas.',
        '<b>Tampa</b>: fecha-a quando acabas de tocar, devagar, sem bater, e não pões objetos nem líquidos em cima.',
        '<b>Teclas</b>: limpa com um pano macio, só ligeiramente húmido, e seca logo a seguir. Nunca uses produtos de limpeza fortes.',
        '<b>Teclado digital</b>: desliga-o ao fim, mantém-no sem pó e longe de água, e protege-o com uma capa.']),
      D('Se uma tecla ficar presa ou o piano fizer ruídos estranhos, chama um técnico. Não abras o piano sozinho.')
    ]
  });

  C.push({
    id: 'pia-6-4', nivel: 6, titulo: 'Piano ou teclado digital?', min: 6, sub: 'O que procurar para começar',
    obj: 'Escolher um instrumento adequado para estudar em casa.',
    corpo: [
      P('Não precisas de um piano de cauda para aprender. O importante é um instrumento com <b>teclas de tamanho normal</b> e, se possível, <b>88 teclas</b>. Duas boas opções:'),
      L(['<b>Piano digital</b> com <b>teclas com peso</b> (sentes a resistência de um piano de verdade), pedal de sustentação e banco com altura certa. Tem auscultadores: podes estudar sem incomodar.',
        '<b>Piano vertical acústico</b>, novo ou usado, mas sempre verificado por um técnico ou um professor antes de o comprar. O som é mais rico, mas precisa de afinação e de espaço.']),
      P('Se o orçamento for curto, um <b>teclado de 61 teclas</b> serve para as primeiras semanas, mas vais querer mudar para mais teclas e teclas com peso. Também há escolas e lojas que <b>alugam</b> pianos.'),
      D('Experimenta antes de comprar e leva alguém que toque. Peso das teclas, sensação do pedal e altura do banco contam mais do que a marca.')
    ]
  });
})();

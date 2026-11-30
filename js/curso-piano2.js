/* Piano: Iniciação e níveis 3 a 5 (continuação de curso-piano.js). */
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
  function DUAS(md, me) { return '%%score {1 2}\nV:2 clef=bass\nV:1 clef=treble\n[V:1] ' + md + '\n[V:2] ' + me + '\n'; }
  var C = window.CURSO.piano;

  /* ---------- Nível 0 · Iniciação ---------- */
  C.push({
    id: 'pia-0-1', nivel: 0, titulo: 'Antes de começar: o que precisas', min: 6, sub: 'O instrumento, o banco e o tempo',
    obj: 'Saber o que precisas para começar a estudar piano em casa.',
    corpo: [
      P('Para começar não precisas de muito. Mas algumas coisas fazem toda a diferença.'),
      L(['<b>Um piano ou um teclado</b>, de preferência com 88 teclas e teclas com peso. Um teclado de 61 teclas serve para as primeiras semanas.', '<b>Um banco</b> ou cadeira com a altura certa: os antebraços ficam na horizontal. Uma cadeira de cozinha com uma almofada serve, se for estável.', '<b>Um pedal de sustentação</b>, se for um teclado digital (nem todos o trazem).', '<b>Um sítio calmo</b> e bem iluminado, com a partitura à altura dos olhos.', '<b>Um metrónomo</b>: o do Saxovyon é gratuito.', '<b>Auscultadores</b>, se tiveres um piano digital e quiseres estudar sem incomodar.']),
      P('E o mais importante: <b>15 a 20 minutos por dia</b>. Todos os dias, se puderes. É muito melhor do que duas horas ao fim de semana.'),
      { t: 'link', a: '#metro', x: 'Abrir o metrónomo' },
      Q('Quanto tempo por dia é um bom ponto de partida?', ['15 a 20 minutos', '3 horas', 'Só ao fim de semana'], 0, 'Pouco tempo mas todos os dias rende mais do que muito tempo de vez em quando.'),
      D('Se não tens piano nem teclado, podes começar com o teclado interativo do Saxovyon para treinares o nome das notas. Não substitui um piano, mas ajuda.')
    ]
  });

  C.push({
    id: 'pia-0-2', nivel: 0, titulo: 'Primeiro dia: 15 minutos', min: 15, sub: 'Um plano simples para a primeira sessão',
    obj: 'Fazer a primeira sessão de piano, em 15 minutos, sem pressa.',
    corpo: [
      P('Se nunca tocaste, faz isto no primeiro dia. Não é preciso ler música.'),
      S(['<b>2 min</b>: senta-te bem (ver a lição de postura) e respira fundo. Toca algumas teclas, só para ouvir.',
        '<b>3 min</b>: encontra o <b>Dó</b>: é a tecla branca à esquerda de cada grupo de duas pretas. Toca vários Dós, de graves a agudos.',
        '<b>5 min</b>: põe a mão direita na <b>posição de Dó</b> (polegar no Dó, um dedo em cada tecla branca). Toca as cinco notas a subir e a descer, devagar.',
        '<b>3 min</b>: faz o mesmo com a mão esquerda, com o mindinho no Dó grave.',
        '<b>2 min</b>: toca as duas mãos ao mesmo tempo a escala só com cinco notas, uma oitava de distância. Pára e sorri: já tocaste piano.']),
      K({ de: 48, ate: 67, nomes: 'brancas', dedos: { 60: 1, 62: 2, 64: 3, 65: 4, 67: 5, 48: 5, 50: 4, 52: 3, 53: 2, 55: 1 }, leg: 'Posição de Dó nas duas mãos: a esquerda no Dó grave, a direita no Dó central.' }),
      D('Para a primeira sessão, a regra é só uma: não forces nada. Se sentires dor, pára.')
    ]
  });

  /* ---------- Nível 3 · Intermédio ---------- */
  C.push({
    id: 'pia-3-1', nivel: 3, titulo: 'Escalas menores: Lá menor', min: 12, sub: 'Natural, harmónica e relativa',
    obj: 'Tocar a escala de Lá menor e perceber a ideia de tonalidade relativa.',
    corpo: [
      P('Cada tonalidade maior tem uma <b>menor relativa</b>, que usa as mesmas notas mas começa na sexta nota. Dó maior tem Lá menor como relativa. Por isso a escala de Lá menor natural usa só teclas brancas.'),
      K({ de: 57, ate: 69, nomes: 'brancas', marca: { 57: 'a', 69: 'a' }, seq: [57, 59, 60, 62, 64, 65, 67, 69], ms: 520, leg: 'Lá menor natural: Lá Si Dó Ré Mi Fá Sol Lá.' }),
      A('Lá menor natural', 'Am', '4/4', '1/4', 70, 'A B c d | e f g a |]', 'Mesmas notas de Dó maior, a começar no Lá.'),
      P('A <b>escala menor harmónica</b> sobe o sétimo grau meio-tom (Sol♯), para criar uma "tensão" que resolve bem em Lá. Tem um som "oriental" muito característico.'),
      K({ de: 57, ate: 69, nomes: 'brancas', marca: { 57: 'a', 68: 'c', 69: 'a' }, seq: [57, 59, 60, 62, 64, 65, 68, 69], ms: 520, leg: 'Lá menor harmónica: o Sol passa a Sol♯ (tecla preta).' }),
      A('Lá menor harmónica', 'Am', '4/4', '1/4', 70, 'A B c d | e f ^g a |]', 'O Sol♯ é a única diferença para a escala natural.'),
      Q('Qual é a relativa menor de Dó maior?', ['Lá menor', 'Mi menor', 'Ré menor'], 0, 'A relativa menor começa no sexto grau: Lá.'),
      Q('O que muda na escala menor harmónica?', ['O sétimo grau sobe meio-tom', 'O terceiro grau desce', 'Nada'], 0, 'Na harmónica, o sétimo grau sobe um meio-tom (aqui, Sol♯).'),
      D('Digitação da mão direita em Lá menor: 1 2 3 1 2 3 4 5. A esquerda: 5 4 3 2 1 3 2 1.')
    ]
  });

  C.push({
    id: 'pia-3-2', nivel: 3, titulo: 'Inversões de acordes', min: 12, sub: 'O mesmo acorde, com a nota mais grave a mudar',
    obj: 'Tocar um acorde na posição fundamental e nas duas inversões.',
    corpo: [
      P('Um acorde de três notas pode ser tocado de três maneiras, conforme a nota que fica mais grave. A isto chama-se <b>inversão</b>.'),
      L(['<b>Posição fundamental</b>: a nota que dá o nome ao acorde fica em baixo. Dó maior: Dó Mi Sol.', '<b>1.ª inversão</b>: a terceira fica em baixo. Mi Sol Dó.', '<b>2.ª inversão</b>: a quinta fica em baixo. Sol Dó Mi.']),
      K({ de: 60, ate: 76, nomes: 'brancas', marca: { 60: 'a', 64: 'a', 67: 'a', 72: 'b', 76: 'b' }, seq: [[60, 64, 67], [64, 67, 72], [67, 72, 76]], ms: 1200, leg: 'Dó maior em posição fundamental, 1.ª e 2.ª inversão. Carrega em "Ouvir e ver".' }),
      A('Inversões de Dó maior', 'C', '4/4', '1/4', 60, '[CEG]2 [Egc]2 | [Gce]2 [Egc]2 | [CEG]4 |]', 'Posição fundamental, 1.ª inversão, 2.ª inversão, 1.ª inversão e fundamental outra vez.'),
      P('As inversões servem para <b>mudar de acorde com pouco movimento</b>. Por exemplo, de Dó maior para Sol maior: em vez de saltares a mão toda, passas Dó Mi Sol para Si Ré Sol, movendo só dois dedos.'),
      A('Dó para Sol com pouco movimento', 'C', '4/4', '1/4', 60, '[CEG]2 [B,DG]2 | [CEG]2 [B,DG]2 |]', 'O Sol maior invertido (Si Ré Sol) fica bem perto do Dó maior.'),
      Q('Em que inversão está Mi Sol Dó?', ['1.ª inversão', 'Posição fundamental', '2.ª inversão'], 0, 'A terceira (Mi) está em baixo: 1.ª inversão.'),
      D('Treina as inversões de Dó, Fá e Sol maior, nas duas mãos.')
    ]
  });

  C.push({
    id: 'pia-3-3', nivel: 3, titulo: 'Legato e staccato', min: 10, sub: 'Como ligar e como separar as notas',
    obj: 'Tocar notas ligadas (legato) e curtas (staccato).',
    corpo: [
      P('Duas pessoas podem tocar as mesmas notas e soar de forma muito diferente: o segredo é a <b>articulação</b>.'),
      L(['<b>Legato</b>: as notas ligam-se, sem pausas. Na partitura é uma linha curva (ligadura) por cima das notas. Carregas a nova tecla só quando largas a anterior.', '<b>Staccato</b>: notas curtas e separadas, marcadas com um ponto. Largas a tecla logo a seguir a tocar.', '<b>Portato</b>: entre os dois. As notas separam-se um pouco, mas não tanto como no staccato.']),
      A('Legato e staccato', 'C', '4/4', '1/4', 80, '(C D E F) | G A B c | .c .B .A .G | .F .E .D .C |]', 'Os quatro primeiros sons ligados, depois a subir normal, depois a descer em staccato.'),
      S(['Toca a escala de Dó maior em legato: o som de uma nota deve ainda estar a soar quando carregas a seguinte.', 'Toca-a agora em staccato: levanta o dedo quase logo que carregues.', 'Alterna: 4 notas em legato, 4 em staccato.']),
      Q('Como se marca o staccato na partitura?', ['Com um ponto', 'Com uma linha curva', 'Com um acento'], 0, 'O staccato marca-se com um ponto sobre ou sob a nota. A linha curva é o legato.'),
      D('O legato é a base do toque no piano: tocar "a cantar". Ouve cantores e tenta imitá-los.')
    ]
  });

  C.push({
    id: 'pia-3-4', nivel: 3, titulo: 'O pedal de sustentação na prática', min: 10, sub: 'Quando carregar e quando levantar',
    obj: 'Usar o pedal de sustentação para ligar acordes sem confundir o som.',
    corpo: [
      P('O pedal da direita levanta os abafadores: o som mantém-se depois de largares as teclas. Usado bem, dá cor e continuidade. Usado mal, mistura tudo e fica "enlameado".'),
      S(['Toca um acorde e carrega o pedal <b>logo depois</b> de o teres tocado, não antes.', 'Quando mudares de acorde, <b>levanta o pedal ao mesmo tempo</b> que tocas o seguinte e carrega logo a seguir. A isto chama-se <b>pedal sincopado</b>.', 'Ouve: os dois acordes não se devem misturar.', 'Para uma melodia que muda rápido, usa o pedal com muito cuidado, ou nem o uses.']),
      L(['O calcanhar fica no chão, com a parte da frente do pé no pedal.', 'Se o som ficar confuso, levanta mais vezes.', 'Nas partituras, <b>Ped.</b> marca onde carregar e <b>*</b> onde levantar.']),
      Q('O que é o pedal sincopado?', ['Levantar e carregar de novo logo após tocar o acorde seguinte', 'Carregar o pedal e deixá-lo no fim', 'Não usar o pedal'], 0, 'Levantas quando tocas o acorde novo e carregas logo a seguir: assim os acordes não se misturam.'),
      D('Ouve sempre: o ouvido é que manda no pedal. Se o som se enlameou, levanta.')
    ]
  });

  /* ---------- Nível 4 · Avançado ---------- */
  C.push({
    id: 'pia-4-1', nivel: 4, titulo: 'Escalas de duas oitavas', min: 14, sub: 'Velocidade, regularidade e digitação',
    obj: 'Tocar escalas de duas oitavas de forma regular e com a digitação certa.',
    corpo: [
      P('Para tocar música a sério, as escalas têm de ser rápidas e regulares. A de Dó maior em duas oitavas, mão direita, usa os dedos <b>1 2 3 1 2 3 4 5 | 1 2 3 1 2 3 4 5</b>: o polegar passa por baixo depois do 3 e do 4.'),
      K({ de: 60, ate: 84, nomes: 'brancas', seq: [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84], ms: 300, leg: 'Dó maior em duas oitavas, com a mão direita.' }),
      A('Dó maior, duas oitavas', 'C', '4/4', '1/8', 80, DUAS('C D E F G A B c | d e f g a b c\' z |]', 'C, D, E, F, G, A, B, C | D E F G A B c z |]'), 'Mão direita em cima e mão esquerda uma oitava abaixo.'),
      S(['Começa a 60 no metrónomo, tocando uma nota por tempo.', 'Sobe 4 batimentos quando conseguires 3 vezes seguidas sem erros.', 'Treina as mãos separadas e depois juntas.', 'Procura que todas as notas soem iguais, sem acentos nem tropeços.']),
      Q('Quando passa o polegar por baixo, na escala de Dó maior (mão direita)?', ['Depois do dedo 3 e do 4', 'Depois do dedo 5', 'Nunca'], 0, 'O polegar passa por baixo depois do 3 (e depois do 4 na segunda oitava).'),
      D('Treina as escalas em ritmos diferentes (pontuados, tercinas, grupos de 4): treinam os dedos de formas diferentes.')
    ]
  });

  C.push({
    id: 'pia-4-2', nivel: 4, titulo: 'Progressões de acordes', min: 14, sub: 'I – vi – IV – V',
    obj: 'Tocar uma progressão de acordes comum e acompanhar uma melodia.',
    corpo: [
      P('Uma <b>progressão</b> é uma sequência de acordes. A mais famosa na música popular é <b>I – vi – IV – V</b>: em Dó maior, <b>Dó – Lá menor – Fá – Sol</b>.'),
      A('I – vi – IV – V em Dó maior', 'C', '4/4', '1/4', 70, DUAS('[CEG]4 | [ACE]4 | [FAc]4 | [GBd]4 | [CEG]4 |]', 'C,4 | A,,4 | F,,4 | G,,4 | C,4 |]'), 'Acordes na direita e as notas graves na esquerda. Carrega em ▶ para ouvir.'),
      P('O acorde de <b>Sol sétima</b> (Sol Si Ré Fá) cria uma tensão que resolve em Dó. É a base da <b>cadência perfeita</b> (V7 – I), o "ponto final" musical.'),
      A('Cadência perfeita', 'C', '4/4', '1/4', 60, DUAS('[GBdf]4 | [CEGc]4 |]', 'G,,4 | C,4 |]'), 'Sol sétima resolve em Dó maior.'),
      S(['Toca os acordes só com a mão direita, em posição fundamental.', 'Junta as notas graves da esquerda.', 'Usa inversões para que os acordes fiquem perto uns dos outros.', 'Canta ou toca uma melodia por cima.']),
      Q('Como é a sequência I – vi – IV – V em Dó maior?', ['Dó, Lá menor, Fá, Sol', 'Dó, Ré menor, Mi, Sol', 'Dó, Fá, Sol, Lá'], 0, 'I = Dó, vi = Lá menor, IV = Fá, V = Sol.'),
      D('Muitas canções pop usam exatamente esta sequência. Experimenta tocá-la em tonalidades diferentes.')
    ]
  });

  C.push({
    id: 'pia-4-3', nivel: 4, titulo: 'Ler à primeira vista', min: 10, sub: 'Tocar sem ter visto antes',
    obj: 'Ler e tocar uma partitura nova sem parar.',
    corpo: [
      P('Ler à primeira vista é uma das capacidades mais úteis para um pianista. Treina-se com paciência e uma rotina.'),
      S(['<b>Antes de tocar</b>, dá uma vista de olhos de 20 segundos: a armação de clave, o compasso, o andamento e os pontos difíceis.', 'Bate o ritmo com as mãos num compasso difícil.', 'Escolhe um andamento lento e <b>não pares</b>: se te enganares, continuas.', 'Olha sempre um compasso à frente, em vez de olhares para as mãos.', 'Escolhe peças muito mais fáceis do que as que estás a estudar, e lê uma ou duas todos os dias.']),
      Q('O que fazer se te enganares ao ler à primeira vista?', ['Continuar a tocar sem parar', 'Parar e recomeçar do início', 'Desistir da peça'], 0, 'O objetivo é manter o fluxo: continua e corrige mais tarde.'),
      D('A leitura à primeira vista melhora com volume: muita música fácil é melhor do que pouca música difícil.')
    ]
  });

  C.push({
    id: 'pia-4-4', nivel: 4, titulo: 'Estudos e repertório clássico', min: 10, sub: 'O que tocar a seguir',
    obj: 'Escolher estudos e peças para progredir de forma organizada.',
    corpo: [
      P('Passado o nível dos principiantes, há obras de referência para a técnica e para o gosto de tocar. Algumas sugestões para procurares (todas de domínio público):'),
      L(['<b>Bach</b>: Pequeno Caderno de Anna Magdalena Bach (peças simples), Invenções a duas vozes.', '<b>Clementi</b>: Sonatinas, Op. 36.', '<b>Schumann</b>: Álbum para a Juventude, Op. 68.', '<b>Burgmüller</b>: 25 Estudos Fáceis, Op. 100.', '<b>Czerny</b>: estudos de velocidade e regularidade.', '<b>Tchaikovsky</b>: Álbum da Juventude, Op. 39.']),
      P('Para cada peça, trabalha em três passos: <b>1.</b> mãos separadas, <b>2.</b> secções pequenas com as mãos juntas, <b>3.</b> toda a peça, a um andamento lento e depois a subir.'),
      { t: 'link', a: '#obras', x: 'Ver obras completas no Saxovyon' },
      D('Procura sempre edições do domínio público (IMSLP é uma boa fonte) e pede conselho a um professor sobre a ordem das peças.')
    ]
  });

  /* ---------- Nível 5 · Profissional ---------- */
  C.push({
    id: 'pia-5-1', nivel: 5, titulo: 'Interpretação e fraseado', min: 14, sub: 'Dar vida às notas',
    obj: 'Tocar com intenção musical: frases, dinâmica e respiração.',
    corpo: [
      P('Tocar as notas certas é só o princípio. O que torna uma interpretação especial é o <b>fraseado</b>: a forma como as notas se agrupam em "frases", como as de uma conversa.'),
      L(['<b>Frases</b>: cada frase tem um ponto alto e um fim. Procura-as e canta-as.', '<b>Dinâmica</b>: a frase costuma crescer até ao ponto alto e depois diminuir.', '<b>Respiração</b>: entre frases, deixa um pequeno silêncio, como quem respira.', '<b>Rubato</b>: uma pequena liberdade no tempo, que "empresta" tempo numa nota e o "devolve" depois. Usa com muito critério, e sempre sem perder o pulso.', '<b>Cor</b>: o peso do braço muda a cor do som. Experimenta tocar a mesma frase com sons diferentes.']),
      S(['Escolhe uma frase de uma peça que conheças.', 'Canta-a em voz alta, onde respiras.', 'Toca-a a imitar o canto.', 'Grava-te e ouve com sentido crítico.']),
      Q('O que é o fraseado?', ['A forma como as notas se agrupam em frases', 'Tocar muito depressa', 'Usar muito pedal'], 0, 'O fraseado agrupa as notas em frases com ponto alto e fim, como na fala.'),
      D('Ouve grandes pianistas a tocar a mesma peça e repara nas diferenças de fraseado.')
    ]
  });

  C.push({
    id: 'pia-5-2', nivel: 5, titulo: 'Polifonia: duas vozes independentes', min: 14, sub: 'Cânone a duas mãos',
    obj: 'Tocar duas vozes ao mesmo tempo, com as mãos a fazer coisas diferentes.',
    corpo: [
      P('Na <b>polifonia</b>, várias vozes (melodias) soam ao mesmo tempo, cada uma com a sua personalidade. É a base da música de Bach.'),
      P('Um bom exercício é o <b>cânone</b>: a mesma melodia, tocada por duas vozes com um atraso entre elas. Vamos usar "Frère Jacques", uma melodia tradicional: a mão esquerda entra dois compassos depois da direita.'),
      A('Frère Jacques, cânone a duas vozes', 'C', '4/4', '1/4', 80, DUAS('C D E C | C D E C | E F G2 | E F G2 | G/A/G/F/ E C | G/A/G/F/ E C | C G, C2 | C G, C2 | z4 | z4 |]', 'z4 | z4 | C, D, E, C, | C, D, E, C, | E, F, G,2 | E, F, G,2 | G,/A,/G,/F,/ E, C, | G,/A,/G,/F,/ E, C, | C, G,, C,2 | C, G,, C,2 |]'), 'Melodia tradicional (domínio público). A esquerda entra dois compassos depois e uma oitava abaixo.'),
      S(['Toca cada mão sozinha.', 'Toca primeiro só os dois compassos em que as duas mãos soam ao mesmo tempo (compassos 3 e 4).', 'Junta-as, muito devagar, cada vez com mais compassos.', 'Mantém as duas vozes com a mesma intensidade: quando uma é a melodia principal, esta destaca-se um pouco.']),
      Q('O que é um cânone?', ['A mesma melodia a entrar em momentos diferentes', 'Duas melodias diferentes', 'Uma escala'], 0, 'No cânone, as vozes cantam a mesma melodia, a entrar em tempos diferentes.'),
      D('Quando uma mão está mais fraca, treina só essa voz durante uns dias antes de juntares as duas.')
    ]
  });

  C.push({
    id: 'pia-5-3', nivel: 5, titulo: 'Preparar uma atuação', min: 10, sub: 'Memória, nervos e ensaio',
    obj: 'Preparar-te para tocar para os outros com segurança.',
    corpo: [
      L(['<b>Escolhe uma peça que dominas</b>, um pouco abaixo do teu nível máximo. É melhor tocar bem uma peça fácil do que mal uma difícil.', '<b>Começa a preparar com antecedência</b>: pelo menos 4 a 6 semanas.', '<b>Memoriza por partes</b>: visual (a partitura), auditiva (o som), muscular (os dedos) e analítica (a forma da peça).', '<b>Toca para amigos e família</b> antes do dia, para te habituares a ter público.', '<b>Grava-te</b> e ouve com atenção.', '<b>Nos nervos</b>: respira fundo, foca-te na música (não na plateia) e se te enganares, continua.']),
      P('No dia, chega cedo, experimenta o piano (cada um tem um toque diferente), aquece as mãos e toca como se estivesses em casa.'),
      D('Mesmo os profissionais têm nervos. A diferença é que aprenderam a trabalhar com eles.')
    ]
  });

  /* ---------- Prática extra ---------- */
  C.push({
    id: 'pia-6-5', nivel: 6, titulo: 'Tocar de ouvido e improvisar', min: 8, sub: 'Primeiros passos fora da partitura',
    obj: 'Começar a tirar músicas de ouvido e a improvisar com cinco notas.',
    corpo: [
      P('Ler é fundamental, mas tocar de ouvido e improvisar dá liberdade e alegria ao piano.'),
      S(['Escolhe uma melodia simples que conheças bem (uma canção de embalar, por exemplo).', 'Encontra a primeira nota no piano, por tentativa.', 'Vai descobrindo as notas seguintes, uma de cada vez.', 'Escreve as notas e repete até a saberes de cor.']),
      P('Para <b>improvisar</b>, usa a <b>escala pentatónica</b> de Dó: Dó, Ré, Mi, Sol, Lá. Com estas cinco notas e um acorde de Dó maior na esquerda, quase tudo que tocares soa bem.'),
      K({ de: 60, ate: 72, nomes: 'brancas', marca: { 60: 'a', 62: 'a', 64: 'a', 67: 'a', 69: 'a', 72: 'a' }, seq: [60, 62, 64, 67, 69, 72], ms: 500, leg: 'Pentatónica de Dó: Dó Ré Mi Sol Lá.' }),
      D('Grava um acorde de Dó numa nota longa e improvisa por cima, durante dois minutos. Sem medo de errar.')
    ]
  });
})();

/* Viola clássica: Iniciação e níveis 3 a 5 (continuação de curso-viola.js). As notas dos exemplos estão escritas ao som e sobem uma oitava na pauta (clave de Sol com 8). */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
window.CURSO.viola = window.CURSO.viola || [];
(function () {
  function sobe(s) { return s.replace(/([_^=]*)([A-Ga-g])([,']*)/g, function (m, a, n, o) { if (o.indexOf(',') >= 0) return a + n + o.slice(1); if (n === n.toUpperCase()) return a + n.toLowerCase() + o; return a + n + o + "'"; }); }
  function A(tit, comp, un, tempo, corpo, leg, tom) { return { t: 'abc', s: { titulo: tit, tom: tom || 'C', compasso: comp, unidade: un, tempo: tempo, corpo: sobe(corpo) }, leg: leg }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function B(o) { return { t: 'braco', o: o }; }
  function AC(l, leg) { return { t: 'acordes', l: l, leg: leg }; }
  var C = window.CURSO.viola;
  var F = ['Fá maior (barra)', [1, 3, 3, 2, 1, 1], [1, 3, 4, 2, 1, 1]], Bm = ['Si menor (barra)', [-1, 2, 4, 4, 3, 2], [0, 1, 3, 4, 2, 1]],
    Am = ['Lá menor', [-1, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0]], Em = ['Mi menor', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0]],
    Dm = ['Ré menor', [-1, -1, 0, 2, 3, 1], [0, 0, 0, 2, 3, 1]], E = ['Mi maior', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0]];

  /* ---------- Nível 0 · Iniciação ---------- */
  C.push({
    id: 'via-0-1', nivel: 0, titulo: 'Antes de começar: o que precisas', min: 6, sub: 'A viola, o apoio e o tempo',
    obj: 'Saber o que precisas para começar a estudar viola em casa.',
    corpo: [
      L(['<b>Uma viola clássica</b> com cordas de nylon, de tamanho adequado (4/4 para adultos).', '<b>Uma cadeira sem braços</b>, estável, e um <b>banquinho para o pé esquerdo</b> (ou um apoio de viola).', '<b>Um afinador</b>: o do Saxovyon é gratuito.', '<b>Um metrónomo</b>, também gratuito aqui.', '<b>Uma lima de unhas</b> para a mão direita.', '<b>Uma estante</b> para a partitura, à altura dos olhos.']),
      P('E o mais importante: <b>15 a 20 minutos por dia</b>. Cada dia que tocas, os dedos "aprendem" um pouco.'),
      { t: 'link', a: '#tuner', x: 'Abrir o afinador' },
      Q('Que tipo de cordas tem uma viola clássica?', ['Nylon', 'Aço', 'Seda'], 0, 'A viola clássica usa cordas de nylon (as três graves têm um fio metálico enrolado).'),
      D('Os primeiros dias custam um pouco aos dedos da mão esquerda. É normal: com o tempo criam calos e deixam de doer.')
    ]
  });

  C.push({
    id: 'via-0-2', nivel: 0, titulo: 'Primeiro dia: 15 minutos', min: 15, sub: 'Um plano simples para a primeira sessão',
    obj: 'Fazer a primeira sessão de viola, em 15 minutos, sem pressa.',
    corpo: [
      S(['<b>3 min</b>: senta-te com a viola na perna esquerda e toca as seis cordas ao ar, uma a uma, só para ouvir.',
        '<b>3 min</b>: abre o afinador e afina as cordas (lição "Afinar a viola").',
        '<b>4 min</b>: com o polegar da mão direita, toca as três cordas graves, e com o indicador (i), o médio (m) e o anelar (a) as três agudas.',
        '<b>3 min</b>: põe o dedo 1 da mão esquerda no 1.º traste da 1.ª corda e toca. Depois o dedo 2, no 2.º, e o 3 no 3.º.',
        '<b>2 min</b>: toca o acorde de Mi menor (dedos 2 e 3) e deixa-o soar. Já tocaste um acorde!']),
      AC([Em], 'Mi menor, o primeiro acorde. Carrega no diagrama para ouvir.'),
      D('Não faças força demais com a mão esquerda: o suficiente para a corda não vibrar contra o traste.')
    ]
  });

  /* ---------- Nível 3 · Intermédio ---------- */
  C.push({
    id: 'via-3-1', nivel: 3, titulo: 'As notas até ao 12.º traste', min: 14, sub: 'Conhecer o braço todo',
    obj: 'Encontrar uma nota em vários sítios do braço e perceber o 12.º traste.',
    corpo: [
      P('A mesma nota pode ser tocada em <b>várias cordas</b> do braço. Por exemplo, o Mi agudo (1.ª corda ao ar) também está no 5.º traste da 2.ª corda e no 9.º da 3.ª corda.'),
      B({ de: 5, ate: 12, nomes: true, marca: [[1, 12], [2, 5], [2, 12], [3, 9], [4, 14 - 2], [5, 7], [6, 12]], leg: 'O Mi aparece em várias cordas. No 12.º traste cada corda dá a mesma nota que ao ar, uma oitava acima.' }),
      L(['<b>5.º traste</b>: a nota é igual à corda de baixo ao ar (exceto na 2.ª corda, no 4.º traste).', '<b>12.º traste</b>: uma oitava acima da corda ao ar. Metade da corda.', '<b>7.º traste</b>: uma quinta acima da corda ao ar.']),
      S(['Escolhe uma nota, por exemplo Lá.', 'Procura-a em todas as cordas onde aparece (5.ª ao ar, 4.ª no 7.º traste, 3.ª no 2.º traste, 2.ª no 10.º, 1.ª no 5.º, 6.ª no 5.º).', 'Toca cada uma e ouve que é a mesma nota, mas com timbres diferentes.']),
      Q('Em que traste uma corda dá a nota uma oitava acima do som ao ar?', ['No 12.º', 'No 5.º', 'No 7.º'], 0, 'O 12.º traste fica a meio da corda: uma oitava acima.'),
      D('Aprende uma "família" de notas por semana (todas as posições de Lá, de Si, de Dó…).')
    ]
  });

  C.push({
    id: 'via-3-2', nivel: 3, titulo: 'A barra (pestana) e o acorde de Fá', min: 14, sub: 'Um dedo a tapar todas as cordas',
    obj: 'Fazer uma barra e tocar o acorde de Fá maior.',
    corpo: [
      P('A <b>barra</b> (ou pestana) é quando um dedo, normalmente o 1, carrega em várias cordas ao mesmo tempo no mesmo traste. É difícil no início, mas dá acesso a acordes em qualquer posição.'),
      AC([F, Bm], 'Fá maior (barra no 1.º traste) e Si menor (barra no 2.º traste). Carrega para ouvir.'),
      S(['Coloca o dedo 1 deitado sobre as seis cordas, no 1.º traste, <b>mesmo antes do traste</b>.', 'Mantém o polegar atrás do braço, mais ou menos ao nível do dedo 2.', 'Toca as cordas uma de cada vez para veres se alguma abafa. Ajusta a posição do dedo (às vezes basta rodá-lo um pouco).', 'Junta os outros dedos para formar o acorde de Fá.', 'Se doer, pára e retoma mais tarde: a força vem com os dias.']),
      Q('O que é a barra?', ['Um dedo a carregar em várias cordas no mesmo traste', 'Um tipo de corda', 'Uma técnica da mão direita'], 0, 'A barra é um dedo da mão esquerda a tapar várias cordas no mesmo traste.'),
      D('Treina a barra aos poucos: dois minutos, descansa, repete. Não forces até doer.')
    ]
  });

  C.push({
    id: 'via-3-3', nivel: 3, titulo: 'Ligados: ligar notas só com a mão esquerda', min: 12, sub: 'Martelo e puxão',
    obj: 'Fazer ligados ascendentes e descendentes.',
    corpo: [
      P('Os <b>ligados</b> são notas feitas só com a mão esquerda, sem tocar de novo com a direita. Dão fluidez às melodias.'),
      L(['<b>Martelo</b> (ligado ascendente): toca uma nota e, sem tocar de novo, "bate" com outro dedo num traste mais agudo da mesma corda.', '<b>Puxão</b> (ligado descendente): com dois dedos postos, toca a nota mais aguda e, ao levantar o dedo, "puxa" a corda de lado para soar a nota mais grave.']),
      A('Ligados', '4/4', '1/4', 70, '(E F) (G F) | (E F) G E |]', 'Mi e Fá ligados, depois Sol e Fá ligados, e de novo. Escrito com ligaduras.'),
      S(['Toca a 1.ª corda ao ar e, sem tocar de novo, bate com o dedo 1 no 1.º traste.', 'Faz o inverso: com o dedo 1 posto, toca a nota e puxa ao levantá-lo.', 'Repete devagar, com o mesmo volume entre as duas notas.']),
      Q('O que é um "martelo"?', ['Bater com um dedo da mão esquerda num traste mais agudo', 'Tocar muito forte', 'Um acorde'], 0, 'No martelo bates com um dedo da mão esquerda para fazer soar a nota mais aguda, sem tocar de novo.'),
      D('Os ligados exigem força nos dedos da mão esquerda. Treina todos os dias, só uns minutos.')
    ]
  });

  C.push({
    id: 'via-3-4', nivel: 3, titulo: 'Escalas maiores e menores', min: 14, sub: 'Lá menor e Sol maior',
    obj: 'Tocar as escalas de Lá menor e de Sol maior na primeira posição.',
    corpo: [
      P('<b>Lá menor natural</b> usa as mesmas notas de Dó maior: Lá Si Dó Ré Mi Fá Sol Lá.'),
      A('Lá menor natural', '4/4', '1/4', 70, 'A, B, C D | E F G A |]', 'Lá (5.ª ao ar), Si, Dó, Ré, Mi, Fá, Sol, Lá.', 'Am'),
      P('<b>Sol maior</b> tem um Fá♯. Começa na 3.ª corda ao ar.'),
      A('Sol maior', '4/4', '1/4', 70, 'G, A, B, C | D E ^F G |]', 'Sol, Lá, Si, Dó, Ré, Mi, Fá♯, Sol.', 'G'),
      B({ de: 0, ate: 3, nomes: true, marca: [[3, 0], [3, 2], [2, 0], [2, 1], [2, 3], [1, 0], [1, 2], [1, 3]], seq: [[3, 0], [3, 2], [2, 0], [2, 1], [2, 3], [1, 0], [1, 2], [1, 3]], ms: 520, leg: 'Sol maior na primeira posição: Sol, Lá, Si, Dó, Ré, Mi, Fá♯, Sol.' }),
      Q('Que nota é alterada em Sol maior?', ['O Fá, que passa a Fá♯', 'O Si, que passa a Si♭', 'O Dó, que passa a Dó♯'], 0, 'Sol maior tem um Fá♯.'),
      D('Toca as escalas em ritmos diferentes: colcheias, tercinas, semicolcheias. Mantém-nos regulares.')
    ]
  });

  /* ---------- Nível 4 · Avançado ---------- */
  C.push({
    id: 'via-4-1', nivel: 4, titulo: 'Arpejos clássicos', min: 14, sub: 'Padrões p-i-m-a mais rápidos',
    obj: 'Tocar arpejos com vários padrões e boa regularidade.',
    corpo: [
      P('Na viola clássica, os arpejos são muito usados no acompanhamento e nos estudos. Vamos juntar alguns padrões:'),
      L(['<b>p i m a</b>: o clássico. Polegar na corda grave e depois i, m, a.', '<b>p i m i</b>: mais simples, para acompanhar canções.', '<b>p a m i</b>: o padrão do tremolo (ver mais adiante).', '<b>p i m a m i</b>: seis notas por compasso, muito usado em estudos.']),
      A('Arpejo p-i-m-a-m-i (Mi menor)', '6/8', '1/8', 70, 'E,, G, B E B G, | E,, G, B E B G, |]', 'Seis colcheias por compasso, a voltar pelas cordas.'),
      S(['Põe o acorde na mão esquerda e deixa-o pousado.', 'Toca o padrão devagar, até as notas soarem todas iguais.', 'Sobe um pouco o metrónomo de cada vez.', 'Muda de acorde sem deixares de arpejar.']),
      Q('Que dedo toca normalmente a corda mais grave no arpejo?', ['O polegar (p)', 'O anelar (a)', 'O mindinho (c)'], 0, 'O polegar (p) toca os baixos (cordas graves).'),
      D('O polegar deve ser o mais forte no arpejo: é o baixo, que dá o pulso.')
    ]
  });

  C.push({
    id: 'via-4-2', nivel: 4, titulo: 'Baixo alternado', min: 14, sub: 'Dois baixos que se alternam',
    obj: 'Tocar um acompanhamento com baixos alternados e acorde.',
    corpo: [
      P('No <b>baixo alternado</b>, o polegar alterna entre duas cordas graves (por exemplo a 5.ª e a 4.ª num acorde de Dó) enquanto os dedos i, m e a tocam o acorde por cima. Dá um "balanço" de marcha.'),
      A('Baixo alternado em Dó', '4/4', '1/8', 80, 'C,E,G, E, | C,E,G, E, | G,,E,G, E, |', 'Notas graves alternadas (Dó e Sol) e acorde.'),
      S(['Treina só o polegar: 5.ª corda, 4.ª, 5.ª, 4.ª…', 'Junta os dedos i, m, a, a tocar notas agudas entre os baixos.', 'Passa para o acorde seguinte sem parar o balanço.']),
      D('Com o baixo alternado já podes acompanhar muitas canções tradicionais.')
    ]
  });

  C.push({
    id: 'via-4-3', nivel: 4, titulo: 'Harmónicos naturais', min: 10, sub: 'Sons cristalinos no 12.º, 7.º e 5.º traste',
    obj: 'Fazer harmónicos naturais nos trastes 12, 7 e 5.',
    corpo: [
      P('Os <b>harmónicos</b> são sons agudos e cristalinos, que se fazem tocando de leve na corda sobre certos trastes, em vez de a carregar.'),
      S(['Põe a ponta de um dedo da mão esquerda <b>mesmo por cima do traste 12</b> (não atrás, em cima do metal), sem carregar.', 'Toca a corda com a mão direita.', 'Quando soar, levanta o dedo logo a seguir: o harmónico fica a soar.']),
      L(['<b>Traste 12</b>: soa uma oitava acima da corda ao ar.', '<b>Traste 7</b>: uma oitava mais uma quinta acima.', '<b>Traste 5</b>: duas oitavas acima.']),
      Q('Em que traste se faz o harmónico uma oitava acima?', ['No 12.º', 'No 5.º', 'No 3.º'], 0, 'O harmónico do 12.º traste soa uma oitava acima da corda ao ar.'),
      D('Se não soar, desloca ligeiramente o dedo: o sítio exato é mesmo em cima do traste.')
    ]
  });

  C.push({
    id: 'via-4-4', nivel: 4, titulo: 'Estudos e repertório clássico', min: 10, sub: 'O que tocar a seguir',
    obj: 'Escolher estudos e peças para progredir.',
    corpo: [
      P('Há grandes compositores da viola clássica, com estudos e peças de domínio público. Algumas sugestões para procurares:'),
      L(['<b>Fernando Sor</b> (1778-1839): estudos e peças, referência para o instrumento.', '<b>Mauro Giuliani</b>: estudos de arpejos.', '<b>Matteo Carcassi</b>: 25 estudos melódicos e progressivos.', '<b>Dionisio Aguado</b>: método e estudos.', '<b>Francisco Tárrega</b> (domínio público em muitas obras): peças curtas e belas.', '<b>Bach</b> (transcrições): minuetos e outras peças curtas.']),
      P('Trabalha cada peça por partes: primeiro o ritmo, depois as notas, a seguir juntas, e finalmente o andamento certo.'),
      { t: 'link', a: '#obras', x: 'Ver obras completas no Saxovyon' },
      D('Pede ajuda a um professor para escolher a ordem das peças: faz muita diferença.')
    ]
  });

  /* ---------- Nível 5 · Profissional ---------- */
  C.push({
    id: 'via-5-1', nivel: 5, titulo: 'Tremolo', min: 14, sub: 'Uma nota repetida como se fosse contínua',
    obj: 'Conhecer a técnica do tremolo e treinar o padrão p-a-m-i.',
    corpo: [
      P('O <b>tremolo</b> é uma técnica em que a mesma nota aguda se repete tão depressa e uniformemente que parece soar sem parar, enquanto o polegar toca o baixo por baixo. Dá a ilusão de uma melodia contínua.'),
      S(['Põe a mão esquerda numa nota da 1.ª corda (por exemplo Mi, ao ar).', 'Toca com o padrão <b>p – a – m – i</b>: o polegar toca o baixo, e os três dedos tocam a mesma nota aguda, três vezes seguidas.', 'Começa muito devagar, a contar 4 batimentos.', 'O objetivo é que as três notas agudas soem <b>iguais</b>, num fluxo regular.']),
      Q('Qual é o padrão do tremolo?', ['p a m i', 'p i m a', 'i m a p'], 0, 'No tremolo, p toca o baixo e a, m, i repetem a nota aguda.'),
      D('O tremolo leva meses a conquistar. Treina uns minutos por dia, devagar, em vez de forçar a velocidade.')
    ]
  });

  C.push({
    id: 'via-5-2', nivel: 5, titulo: 'Independência do polegar e várias vozes', min: 14, sub: 'Baixo e melodia ao mesmo tempo',
    obj: 'Tocar baixo e melodia em simultâneo, com vozes distintas.',
    corpo: [
      P('Na viola clássica, uma única pessoa toca <b>duas ou três vozes</b> ao mesmo tempo: o baixo (com o polegar) e a melodia (com os outros dedos). É o que faz a viola soar como uma "pequena orquestra".'),
      A('Baixo e melodia', '4/4', '1/4', 60, '[E,E]2 [G,G]2 | [A,A]2 [E,E]2 |]', 'Uma melodia com uma voz grave por baixo. Cada nota da melodia tem um baixo.'),
      S(['Toca só o baixo (polegar), com sentido de pulso.', 'Toca só a melodia (dedos i, m, a), a cantar.', 'Junta as duas devagar. O polegar toca um pouco mais forte, e a melodia "canta" por cima.', 'Faz crescer e diminuir a melodia, enquanto o baixo se mantém estável.']),
      D('Grava-te a tocar só a melodia, e depois só o baixo. Ouvindo cada voz percebes onde falha a independência.')
    ]
  });

  C.push({
    id: 'via-5-3', nivel: 5, titulo: 'Preparar uma atuação', min: 10, sub: 'Memória, nervos e ensaio',
    obj: 'Preparar-te para tocar para os outros com segurança.',
    corpo: [
      L(['<b>Escolhe uma peça que dominas</b>, um pouco abaixo do teu nível máximo.', '<b>Começa com 4 a 6 semanas de antecedência</b>.', '<b>Memoriza por partes</b>: visual, auditiva, muscular e analítica (a forma da peça).', '<b>Toca para amigos e família</b> antes do dia.', '<b>Grava-te</b> e ouve com sentido crítico.', '<b>No dia</b>: chega cedo, afina com calma, aquece e respira. Se te enganares, continua.']),
      D('Mesmo os profissionais têm nervos. A diferença é que aprenderam a trabalhar com eles.')
    ]
  });
})();

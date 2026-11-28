/* Ler partituras: do zero ao professor. Curso próprio (CURSO.partituras), para violino e saxofone. */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
(function () {
  function A(tit, tom, comp, un, tempo, corpo, leg) { return { t: 'abc', s: { titulo: tit, tom: tom, compasso: comp, unidade: un, tempo: tempo, corpo: corpo }, leg: leg }; }
  var ACO = { C: '[CEG]', F: '[CFA]', G7: '[B,DF]', G: '[B,DG]', Am: '[CEA]' };
  function AP(tit, tom, comp, un, tempo, corpo, leg) {
    var bars = corpo.replace(/\|\]\s*$/, '').split('|'), n = parseInt(comp, 10) || 4, ult = 'C';
    var v2 = bars.map(function (b) { var m = b.match(/"([^"]+)"/); if (m) ult = m[1]; return (ACO[ult] || ACO.C) + n; }).join(' | ') + ' |]';
    return A(tit, tom, comp, un, tempo, 'V:1\n' + corpo + '\nV:2\n%%MIDI program 40\n' + v2, leg);
  }
  function SM(x) { return { t: 'sim', x: x }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function F(n, leg) { return { t: 'fig', n: n, leg: leg }; }
  function LK(a, x) { return { t: 'link', a: a, x: x }; }
  function Lc(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }

  /* ---------- figuras ---------- */
  var INK = '#3A2412', RED = '#B23A1C', GOLD = '#D9A93F';
  function svg(w, h, g, d) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="' + d + '" font-family="Inter,Arial,sans-serif" font-size="13" fill="' + INK + '">' + g + '</svg>'; }
  function figTeclado() {
    var nomes = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'], g = '', w = 40, i, x;
    for (i = 0; i < 14; i++) { x = 6 + i * w; g += '<rect x="' + x + '" y="10" width="' + w + '" height="120" fill="#fffdf6" stroke="' + INK + '"/><text x="' + (x + w / 2) + '" y="122" text-anchor="middle" font-weight="700" font-size="12">' + nomes[i % 7] + '</text>'; }
    [0, 1, 3, 4, 5, 7, 8, 10, 11, 12].forEach(function (k) { x = 6 + (k + 1) * w - 12; g += '<rect x="' + x + '" y="10" width="24" height="72" rx="3" fill="' + INK + '"/>'; });
    g += '<circle cx="' + (6 + w / 2) + '" cy="100" r="5" fill="' + RED + '"/><text x="' + (6 + w / 2) + '" y="150" text-anchor="middle" fill="' + RED + '" font-size="11">Dó</text>';
    g += '<circle cx="' + (6 + 7 * w + w / 2) + '" cy="100" r="5" fill="' + RED + '"/><text x="' + (6 + 7 * w + w / 2) + '" y="150" text-anchor="middle" fill="' + RED + '" font-size="11">Dó (oitava)</text>';
    g += '<text x="290" y="170" text-anchor="middle" font-size="12">As teclas pretas são os sustenidos e bemóis. Depois do Si, volta o Dó.</text>';
    return svg(580, 182, g, 'Teclado de piano com os nomes das notas: Dó Ré Mi Fá Sol Lá Si, repetidos');
  }
  function figPauta() {
    var g = '', i, y;
    for (i = 0; i < 5; i++) { y = 40 + i * 20; g += '<line x1="60" y1="' + y + '" x2="320" y2="' + y + '" stroke="' + INK + '" stroke-width="1.6"/><text x="30" y="' + (y + 4) + '" text-anchor="middle" fill="' + RED + '" font-weight="700">' + (5 - i) + 'ª</text>'; }
    for (i = 0; i < 4; i++) { g += '<text x="340" y="' + (50 + i * 20 + 4) + '" fill="' + GOLD + '" font-weight="700">espaço ' + (4 - i) + '</text>'; }
    g += '<text x="190" y="22" text-anchor="middle" font-size="12">Contam-se sempre de baixo para cima</text><text x="190" y="148" text-anchor="middle" font-size="12">5 linhas + 4 espaços</text>';
    return svg(430, 160, g, 'Pauta com cinco linhas numeradas de baixo para cima e quatro espaços');
  }
  function figValores() {
    var d = [['Semibreve', '4 tempos', 4], ['Mínima', '2 tempos', 2], ['Semínima', '1 tempo', 1], ['Colcheia', '½ tempo', 0.5], ['Semicolcheia', '¼ de tempo', 0.25]], g = '', u = 62;
    d.forEach(function (r, i) { var y = 12 + i * 34; g += '<rect x="110" y="' + y + '" width="' + (r[2] * u) + '" height="24" rx="4" fill="' + GOLD + '" stroke="' + INK + '"/><text x="104" y="' + (y + 16) + '" text-anchor="end" font-weight="700">' + r[0] + '</text><text x="' + (116 + r[2] * u) + '" y="' + (y + 16) + '">' + r[1] + '</text>'; });
    return svg(480, 185, g, 'Comprimento relativo das figuras: semibreve 4 tempos, mínima 2, semínima 1, colcheia meio, semicolcheia um quarto');
  }
  var MAP = { tecladonotas: figTeclado, pautaanat: figPauta, valoresfig: figValores };
  window.NDO_FIG_X = MAP;

  function figNotas() {
    var d = [['Semibreve', 'cabeça vazia, sem haste', '4 tempos', 0, 0, 0], ['Mínima', 'cabeça vazia com haste', '2 tempos', 0, 1, 0], ['Semínima', 'cabeça cheia com haste', '1 tempo', 1, 1, 0], ['Colcheia', 'cheia, haste e 1 bandeirola', '½ tempo', 1, 1, 1], ['Semicolcheia', 'cheia, haste e 2 bandeirolas', '¼ de tempo', 1, 1, 2]], g = '';
    d.forEach(function (r, i) {
      var y = 12 + i * 58, x = 40;
      g += '<ellipse cx="' + x + '" cy="' + (y + 38) + '" rx="12" ry="8.5" transform="rotate(-20 ' + x + ' ' + (y + 38) + ')" fill="' + (r[3] ? INK : '#fffdf6') + '" stroke="' + INK + '" stroke-width="2.4"/>';
      if (r[4]) g += '<line x1="' + (x + 11) + '" y1="' + (y + 35) + '" x2="' + (x + 11) + '" y2="' + (y + 2) + '" stroke="' + INK + '" stroke-width="2.4"/>';
      for (var k = 0; k < r[5]; k++) g += '<path d="M' + (x + 11) + ' ' + (y + 2 + k * 8) + ' q12 6 8 20" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
      g += '<text x="80" y="' + (y + 22) + '" font-weight="700" font-size="15">' + r[0] + '</text><text x="80" y="' + (y + 40) + '" font-size="12" fill="#6B5646">' + r[1] + '</text>';
      g += '<rect x="262" y="' + (y + 12) + '" width="108" height="30" rx="15" fill="' + GOLD + '" stroke="' + INK + '"/><text x="316" y="' + (y + 32) + '" text-anchor="middle" font-weight="700" font-size="14">' + r[2] + '</text>';
    });
    return svg(390, 300, g, 'As cinco figuras de nota e quantos tempos dura cada uma: semibreve 4, mínima 2, semínima 1, colcheia meia, semicolcheia um quarto');
  }
  MAP.notasfig = figNotas;

  function figNotasPauta() {
    var nomes = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si', 'Dó', 'Ré', 'Mi', 'Fá', 'Sol'], g = '', i;
    for (i = 0; i < 5; i++) g += '<line x1="60" y1="' + (40 + i * 20) + '" x2="372" y2="' + (40 + i * 20) + '" stroke="' + INK + '" stroke-width="1.6"/>';
    g += '<rect x="6" y="48" width="50" height="62" rx="8" fill="' + GOLD + '" stroke="' + INK + '"/><text x="31" y="76" text-anchor="middle" font-size="11" font-weight="700">clave</text><text x="31" y="92" text-anchor="middle" font-size="11" font-weight="700">de Sol</text>';
    nomes.forEach(function (n, k) {
      var x = 90 + k * 24, y = 140 - k * 10;
      if (k === 0) g += '<line x1="' + (x - 14) + '" y1="140" x2="' + (x + 14) + '" y2="140" stroke="' + INK + '" stroke-width="1.6"/>';
      g += '<ellipse cx="' + x + '" cy="' + y + '" rx="9" ry="6.5" transform="rotate(-20 ' + x + ' ' + y + ')" fill="' + INK + '"/><text x="' + x + '" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="' + RED + '">' + n + '</text>';
    });
    g += '<text x="190" y="14" text-anchor="middle" font-size="12">Cada nota sobe um degrau: linha, espaço, linha, espaço…</text>';
    g += '<text x="90" y="186" text-anchor="middle" font-size="10" fill="#6B5646">Dó central</text>';
    return svg(390, 196, g, 'Doze notas na clave de Sol, do Dó central ao Sol agudo, com o nome de cada uma por baixo');
  }
  MAP.notaspauta = figNotasPauta;
  var TECLAS = [['Dó', 60, 0], ['Ré', 62, 1], ['Mi', 64, 2], ['Fá', 65, 3], ['Sol', 67, 4], ['Lá', 69, 5], ['Si', 71, 6], ['Dó', 72, 7]], PRETAS = [['Dó♯', 61, 0], ['Mi♭', 63, 1], ['Fá♯', 66, 3], ['Sol♯', 68, 4], ['Si♭', 70, 5]];
  function tecladoHtml() {
    var h = '<div class="tkb" style="position:relative;height:150px;max-width:360px;margin:6px auto"><div style="display:flex;height:150px">';
    TECLAS.forEach(function (t) { h += '<button type="button" class="tk" data-m="' + t[1] + '" data-n="' + t[0] + '" aria-label="Tecla ' + t[0] + '" style="flex:1;border:1px solid #3A2412;background:#fffdf6;color:#3A2412;border-radius:0 0 8px 8px;font-weight:700;padding:0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px;font-size:.66rem;cursor:pointer">' + t[0] + '</button>'; });
    h += '</div>';
    PRETAS.forEach(function (t) { h += '<button type="button" class="tk" data-m="' + t[1] + '" data-n="' + t[0] + '" aria-label="Tecla preta ' + t[0] + '" style="position:absolute;top:0;left:' + ((t[2] + 1) * 12.5 - 4.2) + '%;width:8.4%;height:88px;border:0;border-radius:0 0 6px 6px;background:#2A180C;cursor:pointer"></button>'; });
    return h + '</div><p id="tk-nome" class="par" style="text-align:center;font-size:1.4rem;font-weight:700;margin:6px 0 0" aria-live="polite">Toca numa tecla</p>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.tk'); if (!b || !window.Som) return;
    var n = document.getElementById('tk-nome'); if (n) n.textContent = b.dataset.n;
    try { window.Som.parar(); window.Som.tocar('violino', +b.dataset.m, 1.6); } catch (x) {}
  });

  function figDuas() {
    var g = '', y;
    function pauta(x0, x1, yy) { var s = '', i; for (i = 0; i < 5; i++) s += '<line x1="' + x0 + '" y1="' + (yy + i * 14) + '" x2="' + x1 + '" y2="' + (yy + i * 14) + '" stroke="' + INK + '" stroke-width="1.4"/>'; return s; }
    function nota(x, yy, cheia, haste) { return '<ellipse cx="' + x + '" cy="' + yy + '" rx="8.5" ry="6" transform="rotate(-20 ' + x + ' ' + yy + ')" fill="' + (cheia ? INK : '#fffdf6') + '" stroke="' + INK + '" stroke-width="2"/>' + (haste ? '<line x1="' + (x + 8) + '" y1="' + (yy - 2) + '" x2="' + (x + 8) + '" y2="' + (yy - 32) + '" stroke="' + INK + '" stroke-width="2"/>' : ''); }
    g += '<text x="95" y="18" text-anchor="middle" font-weight="700" font-size="14" fill="' + RED + '">1.º ONDE está</text>' + pauta(10, 180, 34);
    g += nota(50, 90, 1, 1) + nota(140, 62, 1, 1);
    g += '<text x="50" y="118" text-anchor="middle" font-size="12">mais baixa:</text><text x="50" y="132" text-anchor="middle" font-size="12" font-weight="700">grave</text><text x="140" y="118" text-anchor="middle" font-size="12">mais alta:</text><text x="140" y="132" text-anchor="middle" font-size="12" font-weight="700">agudo</text>';
    g += '<text x="95" y="156" text-anchor="middle" font-size="12" font-weight="700">diz qual é a nota (Dó, Ré, Mi…)</text>';
    g += '<line x1="195" y1="10" x2="195" y2="170" stroke="' + GOLD + '" stroke-width="2" stroke-dasharray="4 4"/>';
    g += '<text x="295" y="18" text-anchor="middle" font-weight="700" font-size="14" fill="' + RED + '">2.º COMO é</text>' + pauta(210, 380, 34);
    g += nota(240, 76, 0, 0) + nota(290, 76, 0, 1) + nota(340, 76, 1, 1);
    g += '<text x="240" y="118" text-anchor="middle" font-size="11">semibreve</text><text x="240" y="132" text-anchor="middle" font-size="11">4 tempos</text><text x="290" y="118" text-anchor="middle" font-size="11">mínima</text><text x="290" y="132" text-anchor="middle" font-size="11">2 tempos</text><text x="340" y="118" text-anchor="middle" font-size="11">semínima</text><text x="340" y="132" text-anchor="middle" font-size="11">1 tempo</text>';
    g += '<text x="295" y="156" text-anchor="middle" font-size="12" font-weight="700">diz quanto tempo dura</text>';
    g += '<text x="195" y="188" text-anchor="middle" font-size="12" fill="#6B5646">Não são pontos: a posição nunca dá pontos, só diz que nota é.</text>';
    return svg(390, 198, g, 'Cada nota diz duas coisas: onde está na pauta diz qual é a nota; a forma diz quantos tempos dura');
  }
  MAP.duascoisas = figDuas;

  var C = window.CURSO; C.partituras = [
    /* ===== NÍVEL 0: do zero ===== */
    Lc('ler-0-0', 0, 'O que é tudo isto? As palavras básicas', 10, 'Nota, pauta, clave, compasso… explicados do zero', 'Perceber, em linguagem simples, o que significam as palavras que se ouvem sempre em música.',
      [P('Se nunca estudaste música, é normal não saberes nada: ninguém nasce a saber. Vamos explicar cada palavra <b>com calma e do zero</b>. Podes voltar a esta lição sempre que te esquecer de uma palavra.'),
        P('Uma <b>partitura</b> é a música escrita em papel (ou no ecrã), como um texto que se lê, mas em vez de letras tem símbolos. Quem sabe ler esses símbolos sabe que sons tocar e por que ordem.'),
        A('Uma partitura pequenina', 'C', '4/4', '1/4', 70, 'C D E F | G4 |]', 'Tem 5 notas. Por baixo de cada nota escrevemos o seu nome.'),
        P('Estes são os símbolos que vais ver sempre. Olha para cada desenho:'),
        SM([['c', 'Nota', 'o símbolo de um som'], ['z z z z', 'Pausa', 'silêncio: não tocar'], ['c', 'Clave de Sol', 'o desenho do início: diz como ler as notas'], ['c c c c | c c c c', 'Barra de compasso', 'o traço que separa os blocos (compassos)'], ['c c c c', 'Fórmula de compasso', 'os números 4/4: quantos tempos há em cada bloco', null, '4/4'], ['C c', 'Oitava', 'duas notas com o mesmo nome, uma mais aguda']]),
        P('A <b>pauta</b> são as 5 linhas onde as notas ficam. Quanto mais <b>alta</b> a nota, mais <b>aguda</b> (fininha) soa; quanto mais <b>baixa</b>, mais <b>grave</b> (grossa).'),
        P('Uma <b>nota</b> tem partes: a <b>cabeça</b> (a parte redonda), a <b>haste</b> (o traço vertical) e, nas notas mais rápidas, a <b>bandeirola</b> (o rabinho). Cada combinação tem um nome, que aprendes na lição dos valores.'),
        P('Por baixo de cada nota, neste curso, vês <b>o nome dela</b> (Dó, Ré, Mi…), para não teres de adivinhar. Aos poucos vais deixar de precisar.'),
        Q('Para que serve a pauta?', ['Para escrever as notas por altura (grave ou agudo)', 'Para dizer o nome da música', 'Para guardar a partitura'], 0, 'É nas 5 linhas da pauta que se escrevem as notas.'),
        Q('O que é uma clave?', ['O desenho no início que diz como ler as notas', 'Uma pausa', 'Um instrumento'], 0, 'A clave diz que nome tem cada linha e espaço da pauta.'),
        Q('O que é um compasso?', ['Um bloco da música, entre duas barras', 'Uma nota muito aguda', 'O nome do instrumento'], 0, 'O compasso é cada bloco entre duas barras verticais.'),
        D('Não tentes decorar tudo agora. Segue as lições por ordem: cada palavra volta a aparecer com exemplos, e por baixo de cada nota está sempre o nome.')]),
    Lc('ler-0-1', 0, 'As sete notas e o teclado', 8, 'Dó Ré Mi Fá Sol Lá Si', 'Saber os nomes das notas e a ordem em que se repetem.',
      [P('Toda a música ocidental usa apenas <b>sete nomes de notas</b>: <b>Dó, Ré, Mi, Fá, Sol, Lá, Si</b>. Depois do Si volta o Dó, mais agudo, e tudo se repete. Essa distância de um Dó ao Dó seguinte chama-se <b>oitava</b>.'),
        F('tecladonotas', 'O teclado de um piano mostra a ordem das notas com clareza: da esquerda para a direita o som fica mais agudo.'),
        P('<b>Experimenta:</b> toca em cada tecla e vê o nome que aparece. As teclas pretas são notas "entre" as brancas; por agora ignora-as.'),
        { t: 'html', x: tecladoHtml() },
        SM([['C', 'Dó'], ['D', 'Ré'], ['E', 'Mi'], ['F', 'Fá'], ['G', 'Sol'], ['A', 'Lá'], ['B', 'Si'], ['c', 'Dó agudo', 'a oitava']]),
        P('Nos países de língua inglesa usam-se letras em vez dos nomes: <b>C D E F G A B</b>. Ficam as duas tabelas: Dó=C, Ré=D, Mi=E, Fá=F, Sol=G, Lá=A, Si=B. Vais ver as letras em muitos livros e nas cifras.'),
        P('Ouve as sete notas a subir e voltar a descer:'),
        A('Sete notas', 'C', '4/4', '1/4', 70, 'C D E F | G A B c | B A G F | E D C2 |]', 'Sobe de Dó a Dó agudo e volta a descer.'),
        L(['<b>Grave</b> é o som mais baixo; <b>agudo</b> é o mais alto.', 'Subir é ir de Dó para Ré, Mi…; descer é o contrário.', 'Entre duas notas com o mesmo nome (oitava) o som é "parecido", só mais agudo ou mais grave.']),
        Q('Depois do Si, que nota vem?', ['Ré', 'Dó (mais agudo)', 'Lá'], 1, 'Depois do Si volta o Dó, uma oitava acima.'),
        Q('A letra G corresponde a que nota?', ['Sol', 'Mi', 'Dó'], 0, 'C D E F G A B = Dó Ré Mi Fá Sol Lá Si; G é o Sol.'),
        D('Diz os nomes em voz alta a subir e a descer, devagar, até saíres sem pensar.')]),
    Lc('ler-0-2', 0, 'A pauta: onde moram as notas', 8, 'Cinco linhas e quatro espaços', 'Reconhecer a pauta e saber contar as linhas e os espaços.',
      [P('Para mostrar se uma nota é grave ou aguda, escrevemo-la numa <b>pauta</b>: cinco linhas horizontais com quatro espaços entre elas. Quanto mais alta a nota está no desenho, mais aguda ela soa.'),
        F('pautaanat', 'As linhas e os espaços contam-se de baixo para cima: a 1.ª linha é a de baixo.'),
        SM([['E', '1.ª linha', 'a de baixo'], ['G', '2.ª linha'], ['B', '3.ª linha', 'a do meio'], ['d', '4.ª linha'], ['f', '5.ª linha', 'a de cima'], ['F', '1.º espaço', 'entre a 1.ª e a 2.ª linha'], ['A', '2.º espaço'], ['c', '3.º espaço'], ['e', '4.º espaço']]),
        L(['Uma nota pode estar <b>numa linha</b> (a linha atravessa-a) ou <b>num espaço</b> (fica entre duas linhas).', 'Mover a nota para cima ou para baixo, linha ou espaço seguinte, muda para a nota seguinte do alfabeto musical.', 'Os traços verticais que dividem a pauta chamam-se <b>barras de compasso</b>; a barra dupla no fim marca o final da peça.']),
        A('Subir passo a passo', 'C', '4/4', '1/4', 70, 'E F G A | B c d e |]', 'Cada nota está um degrau acima da anterior: linha, espaço, linha, espaço…'),
        Q('Como se contam as linhas da pauta?', ['De cima para baixo', 'De baixo para cima', 'Como quisermos'], 1, 'Conta-se sempre de baixo para cima: 1.ª linha é a de baixo.'),
        Q('Uma nota entre duas linhas está…', ['Numa linha', 'Num espaço', 'Fora da pauta'], 1, 'Está num espaço.'),
        D('Desenha uma pauta no caderno e põe notas ao acaso; diz se cada uma está numa linha ou num espaço.')]),
    Lc('ler-0-3', 0, 'A clave de Sol', 12, 'Dar nome às notas da pauta', 'Ler as notas de Dó central a Sol agudo na clave de Sol.',
      [P('<b>O que é uma clave?</b> A pauta sozinha não diz que nota é cada uma. Quem diz é a <b>clave</b>, o desenho enrolado no início da pauta: é a "chave" para a ler. A <b>clave de Sol</b> enrola-se à volta da <b>2.ª linha</b> e diz: "esta linha é a nota Sol". A partir daí todas as outras se deduzem. É a clave do violino, do saxofone, da flauta e das vozes agudas.'),
        P('Vê o desenho: é a partir do <b>Dó central</b> (a nota pequenina por baixo da pauta, com um traço) que as notas sobem, uma de cada vez, passando de linha para espaço e de espaço para linha.'),
        F('notaspauta', 'Cada nota tem o seu sítio. Por baixo, o nome de cada uma.'),
        P('As cinco <b>linhas</b>, de baixo para cima, são Mi, Sol, Si, Ré, Fá. Truque: <b>Mi Sol Si Ré Fá</b>.'),
        A('Notas nas linhas', 'C', '4/4', '1/4', 60, 'E2 G2 | B2 d2 | f4 |]', 'Mi, Sol, Si, Ré, Fá.'),
        P('Os quatro <b>espaços</b> são Fá, Lá, Dó, Mi: formam a palavra FACE em inglês (F A C E).'),
        A('Notas nos espaços', 'C', '4/4', '1/4', 60, 'F2 A2 | c2 e2 |]', 'Fá, Lá, Dó, Mi.'),
        P('Abaixo da pauta fica o <b>Dó central</b>, numa linha curta. A partir dele, a escala sobe grau a grau:'),
        A('Dó central ao Sol', 'C', '4/4', '1/4', 70, 'C D E F | G A B c | d e f g |]', 'Doze notas: tudo o que precisas para começar.'),
        S(['Procura o Sol (2.ª linha), onde a clave enrola.', 'Se vês uma nota na linha acima do Sol, é o Si; se está no espaço acima do Sol, é o Lá…', 'Conta os degraus a partir de uma nota que já conheces.']),
        Q('A clave de Sol enrola-se em que linha?', ['1.ª', '2.ª', '5.ª'], 1, 'Na 2.ª linha, que passa a ser a nota Sol.'),
        Q('Os espaços (de baixo para cima) são…', ['Fá Lá Dó Mi', 'Mi Sol Si Ré', 'Dó Ré Mi Fá'], 0, 'FACE: Fá, Lá, Dó, Mi.'),
        P('<b>Peça completa com acompanhamento:</b> agora que conheces as notas, ouve uma melodia inteira com os acordes por baixo (os nomes por cima da pauta são os acordes). É "Brilha, brilha, estrelinha", tradicional.'),
        AP('Brilha, brilha, estrelinha', 'C', '4/4', '1/4', 90, '"C"C C G G | "F"A A "C"G2 | "F"F F "C"E E | "G7"D D "C"C2 | "C"G G "F"F F | "C"E E "G7"D2 | "C"G G "F"F F | "C"E E "G7"D2 | "C"C C G G | "F"A A "C"G2 | "F"F F "C"E E | "G7"D D "C"C2 |]', 'Música tradicional (domínio público), com acordes.'),
        LK('#train', 'Treinar a leitura de notas'),
        D('Treina 5 minutos por dia. Em duas semanas lês a clave de Sol sem contar.')]),
    Lc('ler-0-4', 0, 'Quanto dura cada nota: tempos e figuras', 14, 'Semibreve, mínima, semínima, colcheia, semicolcheia', 'Saber os nomes das figuras e quantos tempos dura cada uma.',
      [P('Cada nota diz-nos <b>duas coisas diferentes</b>. É importante não as misturar:'),
        F('duascoisas', 'A posição diz qual é a nota. A forma diz quanto tempo dura.'),
        L(['<b>Onde a nota está na pauta</b> diz <b>qual é a nota</b> (Dó, Ré, Mi…): mais acima, som mais agudo; mais abaixo, som mais grave. <b>Não há pontos</b> nem notas positivas ou negativas.', '<b>A forma da nota</b> diz <b>quanto tempo</b> o som dura.']),
        P('A duração mede-se em <b>tempos</b>: as batidas regulares da música, como o bater do pé. A duração de uma nota chama-se também o seu <b>valor</b>. Nada tem a ver com dinheiro.'),
        P('Há <b>cinco figuras</b> (formas de nota). Cada uma tem nome:'),
        F('notasfig', 'As cinco figuras e quantos tempos dura cada uma.'),
        SM([['c4', 'Semibreve', '4 tempos'], ['c2', 'Mínima', '2 tempos'], ['c', 'Semínima', '1 tempo'], ['c/', 'Colcheia', '½ tempo'], ['c//', 'Semicolcheia', '¼ de tempo'], ['z', 'Pausa de semínima', '1 tempo de silêncio']]),
        L(['<b>Semibreve</b>: cabeça vazia, sem haste. Dura <b>4 tempos</b>.', '<b>Mínima</b>: cabeça vazia, com haste. Dura <b>2 tempos</b>.', '<b>Semínima</b>: cabeça cheia, com haste. Dura <b>1 tempo</b>.', '<b>Colcheia</b>: cabeça cheia, haste e 1 bandeirola. Dura <b>meio tempo</b> (duas colcheias fazem uma semínima).', '<b>Semicolcheia</b>: cabeça cheia, haste e 2 bandeirolas. Dura <b>um quarto de tempo</b> (quatro fazem uma semínima).']),
        P('Truque para lembrar: cabeça vazia = nota mais comprida; cabeça cheia = mais curta; cada bandeirola torna-a metade mais curta.'),
        P('Para sentires os tempos, bate o pé ou as palmas, uma vez por tempo, e ouve. Todas estas notas são a mesma nota (Dó): só muda a duração.'),
        A('As figuras com o nome por baixo', 'C', '4/4', '1/4', 70, 'C4 | C2 C2 | C C C C | C/C/ C/C/ C/C/ C/C/ | C4 |]\nw: semibreve | mínima mínima | semínima semínima semínima semínima | colcheia colcheia colcheia colcheia colcheia colcheia colcheia colcheia | semibreve', 'Uma semibreve (4 tempos), duas mínimas (2 tempos cada), quatro semínimas, oito colcheias e outra semibreve.'),
        A('Semicolcheias', 'C', '4/4', '1/4', 70, 'C//C//C//C// C C C | C4 |]\nw: semicolcheia semicolcheia semicolcheia semicolcheia semínima semínima semínima semibreve', 'Quatro semicolcheias cabem num só tempo.'),
        Q('Uma semínima dura…', ['1 tempo', '5 tempos', '10 tempos'], 0, 'A semínima dura 1 tempo.'),
        Q('Qual dura mais?', ['Semibreve (4 tempos)', 'Semínima (1 tempo)', 'Duram o mesmo'], 0, 'A semibreve dura 4 tempos; a semínima só 1.'),
        Q('A posição da nota na pauta diz…', ['Qual é a nota (Dó, Ré, Mi…)', 'Quantos pontos vale', 'Quanto tempo dura'], 0, 'A posição diz que nota é; a forma é que diz a duração.'),
        Q('Quantas colcheias cabem numa semínima?', ['2', '4', '1'], 0, 'Cada colcheia dura meio tempo: duas fazem uma semínima.'),
        LK('#metro', 'Treinar os tempos com o Ritmo'),
        D('Se te enganares, não faz mal: volta ao quadro das cinco figuras e tenta outra vez.')]),
    Lc('ler-0-5', 0, 'Compassos e a pulsação', 10, '4/4, 3/4 e 2/4', 'Saber o que dizem os números do compasso e contar os tempos.',
      [P('Imagina que contas os tempos assim: <b>1 2 3 4, 1 2 3 4, 1 2 3 4</b>. Cada grupo de 4 tempos é um <b>compasso</b>. A música está escrita em blocos assim, todos com o mesmo número de tempos, separados por um traço vertical (a <b>barra de compasso</b>). Isto serve para não nos perdermos.'),
        P('No início da música há dois números, um por cima do outro (como <b>4/4</b>): é a <b>fórmula de compasso</b>. O de cima diz quantos tempos há em cada bloco.'),
        SM([['c c c c', '4/4', '4 tempos por compasso', null, '4/4'], ['c c c', '3/4', '3 tempos (valsa)', null, '3/4'], ['c c', '2/4', '2 tempos (marcha)', null, '2/4'], ['c/c/c/c/c/c/', '6/8', 'duas vezes três', null, '6/8']]),
        L(['O número de <b>cima</b> diz quantos tempos há em cada compasso.', 'O número de <b>baixo</b> diz qual a figura que vale um tempo (4 = semínima).', '<b>4/4</b>: quatro semínimas por compasso (o mais comum). <b>3/4</b>: três (valsa). <b>2/4</b>: duas (marcha).']),
        A('4/4: 1 2 3 4', 'C', '4/4', '1/4', 80, 'C D E F | G2 G2 | A B c2 | c4 |]', 'Cada compasso soma 4 tempos.'),
        A('3/4: 1 2 3', 'C', '3/4', '1/4', 90, 'C D E | F G2 | A B c | c3 |]', 'Valsa: o primeiro tempo é o mais forte.'),
        P('O primeiro tempo de cada compasso é um pouco mais forte. Sentir isto é sentir o "balançar" da música.'),
        Q('Em 3/4 há…', ['3 semínimas por compasso', '4 semínimas por compasso', '3 mínimas por compasso'], 0, '3/4: três tempos de semínima.'),
        Q('O número de baixo diz…', ['O andamento', 'Qual a figura que vale um tempo', 'O nome da peça'], 1, '4 significa que a semínima vale um tempo.'),
        P('<b>Peça completa com acompanhamento:</b> "Frère Jacques", canção tradicional. Em 4/4, cada compasso soma 4 tempos.'),
        AP('Frère Jacques', 'C', '4/4', '1/4', 100, '"C"C D E C | C D E C | "F"E F "C"G2 | E F G2 | "C"G/A/G/F/ E C | G/A/G/F/ E C | "C"C "G7"G, "C"C2 | C "G7"G, "C"C2 |]', 'Canção tradicional (domínio público), com acordes.'),
        D('Se o compasso tem 4 tempos, soma sempre 4. Um compasso certo soma sempre o mesmo.')]),

    /* ===== NÍVEL 1: fundamentos ===== */
    Lc('ler-1-1', 1, 'A clave de Fá e as notas graves', 10, 'Para o grave, e para o piano', 'Ler notas na clave de Fá.',
      [P('Para sons graves usa-se a <b>clave de Fá</b> (a que tem dois pontinhos à volta da 4.ª linha: ali fica o Fá). Escreve-se para o violoncelo, fagote, trombone e a mão esquerda do piano. O violino e o saxofone não a usam, mas um músico completo reconhece-a.'),
        SM([['c', 'Clave de Sol', 'sons agudos: violino, saxofone', 'treble'], ['C', 'Clave de Fá', 'sons graves: violoncelo, piano (mão esquerda)', 'bass']]),
        L(['Linhas (de baixo para cima): <b>Sol Si Ré Fá Lá</b>.', 'Espaços: <b>Lá Dó Mi Sol</b>.', 'O Dó central fica uma linha suplementar <b>acima</b> da pauta.']),
        A('Clave de Fá', 'C clef=bass', '4/4', '1/4', 70, 'C,2 D,2 | E,2 F,2 | G,2 A,2 | B,2 C2 |]', 'Do Dó grave ao Dó central.'),
        Q('Que instrumento usa a clave de Fá?', ['Violino', 'Violoncelo', 'Flauta'], 1, 'O violoncelo escreve na clave de Fá (grave).'),
        D('Não precisas de dominar a clave de Fá para tocar violino ou saxofone; serve para teres cultura musical.')]),
    Lc('ler-1-2', 1, 'Linhas suplementares e extensão', 8, 'Notas acima e abaixo da pauta', 'Ler notas fora da pauta.',
      [P('Quando a nota é demasiado aguda ou grave para a pauta, escrevem-se <b>linhas suplementares</b>: pequenos traços acima ou abaixo. Contam-se como se a pauta continuasse.'),
        A('Notas agudas', 'C', '4/4', '1/4', 70, 'g a b c\' | d\' e\' f\' g\' |]', 'Do Sol agudo ao Sol sobreagudo, com linhas suplementares em cima.'),
        A('Notas graves', 'C', '4/4', '1/4', 70, 'C B, A, G, | F, E, D, C, |]', 'Do Dó central a descer, com linhas suplementares em baixo.'),
        P('O violino sobe muito acima da pauta e o saxofone também usa linhas suplementares nas notas mais graves e agudas. Em ambos, conhecer as primeiras linhas suplementares é essencial.'),
        SM([['C', 'Dó central', 'linha curta por baixo da pauta'], ['a', 'Lá agudo', 'linha curta por cima da pauta'], ['c\'', 'Dó agudo', 'duas linhas curtas por cima']]),
        Q('Para que servem as linhas suplementares?', ['Escrever notas fora da pauta', 'Dividir compassos', 'Mudar a clave'], 0, 'Estendem a pauta para cima e para baixo.'),
        D('Aprende de cor o Dó central (abaixo) e o Lá e o Dó seguintes (acima): são as âncoras de leitura.')]),
    Lc('ler-1-3', 1, 'Pausas: o silêncio também se escreve', 10, 'Cada figura tem a sua pausa', 'Reconhecer as pausas e contá-las com rigor.',
      [P('O silêncio faz parte da música, e tem a sua própria escrita: as <b>pausas</b>. Cada figura tem uma pausa com a mesma duração.'),
        SM([['z4', 'Pausa de semibreve', '4 tempos de silêncio'], ['z2', 'Pausa de mínima', '2 tempos'], ['z', 'Pausa de semínima', '1 tempo'], ['z/', 'Pausa de colcheia', 'meio tempo']]),
        L(['<b>Pausa de semibreve</b>: pendurada na 4.ª linha (4 tempos; também serve para um compasso inteiro).', '<b>Pausa de mínima</b>: pousada na 3.ª linha, como um chapéu (2 tempos).', '<b>Pausa de semínima</b>: um zigue-zague (1 tempo).', '<b>Pausa de colcheia</b>: um sete com uma cabeça redonda (½ tempo).']),
        A('Pausas', 'C', '4/4', '1/4', 80, 'C z D z | E2 z2 | F z2 G | z4 |]', 'As pausas contam-se: não pares de bater o pé.'),
        Q('Como se lê uma pausa pendurada numa linha?', ['É silêncio de 4 tempos (ou compasso inteiro)', 'É uma nota aguda', 'É uma repetição'], 0, 'Pendurada: semibreve (um compasso de silêncio em 4/4).'),
        D('Nas pausas continua a contar mentalmente. Quem pára de contar perde-se.')]),
    Lc('ler-1-4', 1, 'Sustenidos, bemóis e bequadros', 12, 'Tons, meios-tons e acidentes', 'Perceber o que fazem os símbolos que alteram uma nota.',
      [P('Entre algumas notas há notas intermédias: as teclas pretas do piano. A distância mais pequena é o <b>meio-tom</b>; dois meios-tons fazem um <b>tom</b>. Entre Mi e Fá e entre Si e Dó há só meio-tom; nos outros pares há um tom.'),
        SM([['^c', 'Sustenido ♯', 'sobe meio-tom'], ['_c', 'Bemol ♭', 'desce meio-tom'], ['=c', 'Bequadro ♮', 'volta à nota normal']]),
        L(['<b>♯ sustenido</b>: sobe a nota meio-tom.', '<b>♭ bemol</b>: desce a nota meio-tom.', '<b>♮ bequadro</b>: anula a alteração e volta à nota natural.', 'Uma alteração vale <b>até ao fim do compasso</b>, a não ser que seja cancelada.']),
        A('Subir em meios-tons', 'C', '4/4', '1/4', 70, 'C ^C D ^D | E F ^F G | ^G A ^A B | c4 |]', 'A escala cromática: todos os meios-tons.'),
        A('Sustenido, bemol, bequadro', 'C', '4/4', '1/4', 70, 'F ^F =F _B | B =B z2 |]', 'Fá, Fá♯, Fá natural, Si♭, Si, Si natural.'),
        P('Fá♯ e Sol♭ soam igual, mas escrevem-se de forma diferente: chamam-se notas <b>enarmónicas</b>.'),
        Q('Entre Mi e Fá há…', ['Um tom', 'Meio-tom', 'Dois tons'], 1, 'Mi–Fá e Si–Dó têm só meio-tom.'),
        Q('O que faz um bemol?', ['Sobe a nota meio-tom', 'Desce a nota meio-tom', 'Duplica a duração'], 1, 'O bemol baixa meio-tom.'),
        D('Aprende esta regra: <b>Mi–Fá</b> e <b>Si–Dó</b> são meios-tons naturais; o resto são tons.')]),
    Lc('ler-1-5', 1, 'Ponto de aumento e ligadura', 10, 'Notas mais longas', 'Somar durações com ponto e ligadura.',
      [SM([['c3', 'Ponto de aumento', 'soma metade: mínima com ponto = 3 tempos'], ['c2-c2', 'Ligadura', 'soma as duas notas iguais'], ['(c d e)', 'Ligadura de expressão', 'tocar ligado, sem cortar']]),
        L(['O <b>ponto</b> à direita de uma nota acrescenta metade do seu valor: mínima com ponto = 2 + 1 = 3 tempos.', 'A <b>ligadura de prolongamento</b> liga duas notas iguais e soma-as: toca-se uma vez, segura-se.', 'A <b>ligadura de expressão</b> liga notas diferentes: tocam-se seguidas, sem separar (legato).']),
        A('Ponto e ligadura', 'C', '4/4', '1/4', 80, 'C3 D | E3 F | G2- G2 | c4 |]', 'Mínimas com ponto e um Sol ligado, que dura 4 tempos.'),
        Q('Quantos tempos tem uma mínima com ponto?', ['2', '3', '4'], 1, '2 + 1 = 3 tempos.'),
        Q('Ligar duas notas iguais faz…', ['Tocar duas vezes', 'Somar as durações', 'Pausa'], 1, 'Toca-se só a primeira e segura-se o valor da segunda.'),
        P('<b>Peça completa com acompanhamento:</b> o tema da <i>Ode à Alegria</i> (9.ª Sinfonia), de Beethoven. Usa pontos e ligaduras.'),
        AP('Ode à Alegria', 'C', '4/4', '1/4', 100, '"C"E E F G | "G7"G F E D | "C"C C D E | "G7"E3/2 D/ D2 | "C"E E F G | "G7"G F E D | "C"C C D E | "G7"D3/2 C/ "C"C2 | "G7"D D E C | D E/F/ E C | D E/F/ E D | "C"C D "G7"G,2 | "C"E E F G | "G7"G F E D | "C"C C D E | "G7"D3/2 C/ "C"C2 |]', 'Beethoven (domínio público), com acordes.'),
        D('Ao ver um ponto, soma metade do valor. Ao ver uma ligadura entre notas iguais, soma tudo.')]),
    Lc('ler-1-6', 1, 'Tonalidades e armação de clave', 14, 'Os sustenidos e bemóis ao lado da clave', 'Perceber como se lê a armação e o tom da peça.',
      [P('Quando uma peça usa sempre os mesmos sustenidos ou bemóis, escrevem-se logo depois da clave: é a <b>armação de clave</b>. Aplica-se a todas as notas com esse nome, em todas as oitavas.'),
        SM([['c', 'Dó maior', 'sem alterações', null, null, 'C'], ['c', 'Sol maior', '1 sustenido: Fá♯', null, null, 'G'], ['c', 'Ré maior', '2 sustenidos: Fá♯ e Dó♯', null, null, 'D'], ['c', 'Lá maior', '3 sustenidos', null, null, 'A'], ['c', 'Fá maior', '1 bemol: Si♭', null, null, 'F'], ['c', 'Si♭ maior', '2 bemóis: Si♭ e Mi♭', null, null, 'Bb']]),
        L(['Sem acidentes: <b>Dó maior</b> (ou Lá menor).', '1 sustenido (Fá♯): <b>Sol maior</b>. 2 (Fá♯, Dó♯): <b>Ré maior</b>.', '1 bemol (Si♭): <b>Fá maior</b>. 2 (Si♭, Mi♭): <b>Si♭ maior</b>.']),
        A('Sol maior', 'G', '4/4', '1/4', 80, 'G A B c | d e f g |]', 'A armação de Sol maior tem um Fá♯.'),
        A('Fá maior', 'F', '4/4', '1/4', 80, 'F G A B | c d e f |]', 'A armação de Fá maior tem um Si♭.'),
        Q('Que armação tem Sol maior?', ['Um sustenido (Fá♯)', 'Um bemol (Si♭)', 'Nenhum'], 0, 'Sol maior tem Fá♯.'),
        D('Antes de tocar uma peça, olha para a armação e diz em voz alta que notas estão alteradas.')]),

    /* ===== NÍVEL 2: intermédio ===== */
    Lc('ler-2-1', 2, 'Clave de Dó e clave de Fá em pormenor', 12, 'Viola e violoncelo', 'Perceber como a clave de Dó se lê.',
      [P('A <b>clave de Dó</b> marca uma linha como Dó central. A de <b>alto</b> (3.ª linha) é a da viola; a de <b>tenor</b> (4.ª linha) é usada em violoncelo, fagote e trombone. É a mesma ideia da clave de Sol, só muda a linha que fixa a nota.'),
        SM([['C', 'Clave de Alto', 'viola', 'alto'], ['C', 'Clave de Tenor', 'fagote, trombone', 'tenor'], ['c', 'Clave de Sol', 'violino, saxofone', 'treble'], ['C', 'Clave de Fá', 'violoncelo', 'bass']]),
        A('Clave de alto', 'C clef=alto', '4/4', '1/4', 70, 'C D E F | G A B c |]', 'O Dó central está na linha do meio.'),
        A('Clave de tenor', 'C clef=tenor', '4/4', '1/4', 70, 'C D E F | G A B c |]', 'O Dó central está na 4.ª linha.'),
        Q('A clave de alto marca o Dó em que linha?', ['2.ª', '3.ª (a do meio)', '5.ª'], 1, 'A clave de alto fixa o Dó na linha do meio.'),
        D('Para professores e músicos de orquestra, ler claves de Dó é parte do ofício.')]),
    Lc('ler-2-2', 2, 'Semicolcheias e subdivisão', 12, 'Contar "1 e 2 e" e "1 e a 2 e a"', 'Contar e tocar figuras rápidas.',
      [P('Em andamento rápido, as colcheias e semicolcheias contam-se subdividindo o tempo. Para colcheias diz-se "<b>1 e 2 e 3 e 4 e</b>". Para semicolcheias, "<b>1 e a 2 e a</b>".'),
        SM([['c/c/', 'Colcheias', 'dizes "1 e"'], ['c//c//c//c//', 'Semicolcheias', 'dizes "1 e a e"'], ['c c c c', 'Semínimas', 'dizes "1 2 3 4"']]),
        A('Colcheias', 'C', '4/4', '1/4', 70, 'C/D/ E/F/ G/A/ B/c/ | c4 |]', 'Oito colcheias seguidas: duas por tempo.'),
        A('Semicolcheias', 'C', '4/4', '1/4', 60, 'C//D//E//F// G//A//B//c// C//D//E//F// G//A//B//c// | c4 |]', 'Quatro semicolcheias por tempo.'),
        Q('Quantas semicolcheias valem uma semínima?', ['2', '4', '8'], 1, 'Quatro semicolcheias = um tempo.'),
        D('Estuda devagar com metrónomo e só acelera quando o ritmo estiver certo.')]),
    Lc('ler-2-3', 2, 'Compassos compostos (6/8, 9/8, 12/8)', 12, 'O tempo dividido em três', 'Ler e sentir 6/8.',
      [SM([['c/c/c/c/c/c/', '6/8', 'seis colcheias: dois grupos de três', null, '6/8'], ['c/c/c/c/c/c/c/c/c/', '9/8', 'três grupos de três', null, '9/8'], ['c/c/c/c/c/c/c/c/c/c/c/c/', '12/8', 'quatro grupos de três', null, '12/8']]),
        P('Em 6/8 há seis colcheias por compasso, agrupadas em <b>dois grupos de três</b>: sente-se "1 2 3 4 5 6" com apoio em 1 e 4. É o ritmo das barcarolas e das jigas.'),
        A('6/8', 'C', '6/8', '1/8', 90, 'C D E F G A | c3 c3 |]', 'Dois grandes tempos, cada um com três colcheias.'),
        Q('6/8 sente-se como…', ['Seis tempos iguais', 'Dois tempos de três colcheias', 'Três tempos de duas colcheias'], 1, 'Sente-se em dois tempos (compasso composto).'),
        D('Em compassos compostos, bate o pé só no 1 e no 4.')]),
    Lc('ler-2-4', 2, 'Intervalos', 12, 'A distância entre duas notas', 'Contar e nomear intervalos.',
      [SM([['[CD]', '2.ª', 'Dó–Ré'], ['[CE]', '3.ª', 'Dó–Mi'], ['[CF]', '4.ª', 'Dó–Fá'], ['[CG]', '5.ª', 'Dó–Sol'], ['[CA]', '6.ª', 'Dó–Lá'], ['[CB]', '7.ª', 'Dó–Si'], ['[Cc]', '8.ª (oitava)', 'Dó–Dó']]),
        P('Um <b>intervalo</b> é a distância entre duas notas. Conta-se incluindo as duas: de Dó a Mi é uma <b>terceira</b> (Dó, Ré, Mi).'),
        L(['2.ª, 3.ª, 4.ª, 5.ª, 6.ª, 7.ª e 8.ª (oitava).', 'Terceira maior = 4 meios-tons; terceira menor = 3.', 'Quinta justa = 7 meios-tons.']),
        A('Intervalos a partir do Dó', 'C', '4/4', '1/4', 60, 'C2 D2 | C2 E2 | C2 F2 | C2 G2 | C2 A2 | C2 B2 | C2 c2 |]', 'Segunda, terceira, quarta, quinta, sexta, sétima e oitava.'),
        Q('De Dó a Sol é uma…', ['Terceira', 'Quinta', 'Sexta'], 1, 'Dó, Ré, Mi, Fá, Sol: quinta.'),
        D('Aprende a cantar a quinta e a oitava: são os intervalos de afinação do violino.')]),
    Lc('ler-2-5', 2, 'Dinâmica, andamento e articulação', 12, 'Os termos italianos', 'Ler e interpretar as indicações de expressão.',
      [SM([['!pp! c', 'pp', 'muito suave'], ['!p! c', 'p', 'suave'], ['!mf! c', 'mf', 'meio forte'], ['!f! c', 'f', 'forte'], ['!ff! c', 'ff', 'muito forte'], ['!crescendo(! c d e f !crescendo)!', 'Crescendo', 'cada vez mais forte'], ['.c .c .c', 'Staccato', 'notas curtas'], ['!accent!c', 'Acento', 'tocar com força'], ['!fermata!c', 'Fermata', 'segurar mais tempo']]),
        L(['<b>Dinâmica</b> (volume): <i>pp</i> (muito suave), <i>p</i> (suave), <i>mf</i> (médio), <i>f</i> (forte), <i>ff</i> (muito forte); <i>cresc.</i> e <i>dim.</i> mudam gradualmente.', '<b>Andamento</b> (velocidade): <i>Largo</i> (muito lento), <i>Adagio</i> (lento), <i>Andante</i> (a andar), <i>Moderato</i>, <i>Allegro</i> (rápido), <i>Presto</i> (muito rápido). <i>Rit.</i> abranda e <i>a tempo</i> volta ao normal.', '<b>Articulação</b>: <i>legato</i> (ligado), <i>staccato</i> (curto, com um ponto por cima), <i>acento</i> (ataque forte), <i>tenuto</i> (sustentado).']),
        Q('Que significa "Allegro"?', ['Lento', 'Rápido e alegre', 'Muito suave'], 1, 'Allegro indica andamento rápido.'),
        Q('Um ponto por cima da nota indica…', ['Staccato (curto)', 'Legato', 'Pausa'], 0, 'Staccato: nota curta e destacada.'),
        D('A partitura diz como tocar, não só o que tocar. Lê sempre o título, o andamento e a dinâmica antes de começar.')]),
    Lc('ler-2-6', 2, 'Repetições, anacruse e caminho da partitura', 12, 'Ritornelo, D.C., D.S., Coda', 'Saber seguir os sinais de repetição.',
      [SM([['|: c d e f :|', 'Ritornelo', 'repete o trecho'], ['G | c c c', 'Anacruse', 'começa a meio do compasso'], ['c c c c |]', 'Barra final', 'fim da peça']]),
        L(['<b>Ritornelo</b> (dois pontos junto à barra): repete o trecho.', '<b>Casas 1 e 2</b>: na repetição, salta a 1.ª e toca a 2.ª.', '<b>D.C.</b> (Da Capo): voltar ao início. <b>D.S.</b> (Dal Segno): voltar ao sinal.', '<b>Fine</b>: onde termina. <b>Coda</b>: final especial.', '<b>Anacruse</b>: a peça começa com um compasso incompleto, no fim do primeiro compasso completa-se.']),
        Q('D.C. al Fine quer dizer…', ['Voltar ao início e tocar até Fine', 'Parar já', 'Repetir só o último compasso'], 0, 'Da Capo al Fine: do início até à palavra Fine.'),
        D('Antes de tocar, segue com o dedo o caminho da partitura, repetições incluídas.')]),

    /* ===== NÍVEL 3: avançado ===== */
    Lc('ler-3-1', 3, 'Escalas maiores e menores', 14, 'A estrutura que organiza a música', 'Construir qualquer escala maior e menor.',
      [SM([['C D', 'Tom', 'dois meios-tons: Dó–Ré'], ['E F', 'Meio-tom', 'o mais pequeno: Mi–Fá'], ['C D E F | G A B c', 'Escala de Dó maior', 'T T S T T T S']]),
        P('A escala maior segue o padrão <b>T T S T T T S</b> (T = tom, S = meio-tom). A escala menor natural segue <b>T S T T S T T</b>. Quase toda a música tonal usa estas duas.'),
        A('Dó maior', 'C', '4/4', '1/4', 80, 'C D E F | G A B c |]', 'T T S T T T S.'),
        A('Lá menor', 'Am', '4/4', '1/4', 80, 'A, B, C D | E F G A |]', 'T S T T S T T.'),
        Q('Qual o padrão da escala maior?', ['T T S T T T S', 'T S T T S T T', 'S T T S T T T'], 0, 'Tom, tom, meio-tom, tom, tom, tom, meio-tom.'),
        D('Toca todas as escalas todos os dias: são a base da técnica e da leitura.')]),
    Lc('ler-3-2', 3, 'Acordes, arpejos e cifras', 14, 'Três notas ao mesmo tempo', 'Perceber acordes e a cifra americana.',
      [SM([['[CEG]4', 'Dó maior (C)', 'Dó Mi Sol'], ['[FAc]4', 'Fá maior (F)', 'Fá Lá Dó'], ['[GBd]4', 'Sol maior (G)', 'Sol Si Ré'], ['[ACE]4', 'Lá menor (Am)', 'Lá Dó Mi'], ['[GBdf]4', 'Sol com sétima (G7)', 'Sol Si Ré Fá']]),
        P('Um <b>acorde</b> é um conjunto de notas tocadas em conjunto. O mais simples, a <b>tríade</b>, junta uma nota com a terça e a quinta acima: Dó–Mi–Sol é o acorde de Dó maior. Tocadas uma a uma chamam-se <b>arpejo</b>.'),
        A('Arpejo de Dó maior', 'C', '4/4', '1/4', 80, 'C E G c | G E C2 |]', 'Dó, Mi, Sol, Dó.'),
        L(['<b>C</b> = Dó maior; <b>Am</b> = Lá menor; <b>G7</b> = Sol com sétima.', 'Em jazz, as cifras dão a harmonia para improvisar.']),
        P('Ouve uma sequência de acordes completa, os nomes por cima da pauta tocam por baixo da melodia:'),
        AP('Sequência I–IV–V–I', 'C', '4/4', '1/4', 80, '"C"C E G c | "F"A F A c | "G7"B G B d | "C"c4 |]', 'Acordes C, F, G7 e C.'),
        Q('Dó–Mi–Sol forma que acorde?', ['Dó maior', 'Lá menor', 'Sol maior'], 0, 'É a tríade de Dó maior (C).'),
        D('Aprende a tocar o arpejo de cada acorde da música antes de a tocar.')]),
    Lc('ler-3-3', 3, 'Instrumentos transpositores: o saxofone', 14, 'Escrito e soa não são a mesma nota', 'Perceber a transposição do saxofone.',
      [{ t: 'html', x: '<div class="simg" style="grid-template-columns:1fr"><div class="sim" style="align-items:stretch;text-align:left"><table style="width:100%;border-collapse:collapse;font-size:.95rem"><tr style="border-bottom:2px solid #D9A93F"><th style="text-align:left">Instrumento</th><th>Lê (escrito)</th><th>Soa</th></tr><tr style="border-bottom:1px solid #E3D5C0"><td><b>Violino</b></td><td>Dó</td><td>Dó</td></tr><tr style="border-bottom:1px solid #E3D5C0"><td><b>Sax alto</b></td><td>Dó</td><td>Mi♭</td></tr><tr><td><b>Sax tenor</b></td><td>Dó</td><td>Si♭</td></tr></table></div></div>' },
        P('Alguns instrumentos escrevem-se numa nota e soam noutra. O <b>saxofone alto</b> está em Mi♭: quando lê Dó, soa um Mi♭ (uma sexta maior abaixo). O <b>tenor</b> está em Si♭: lê Dó, soa Si♭ (uma nona maior abaixo). O violino não transpõe: lê Dó e soa Dó.'),
        L(['Alto: escreve-se uma sexta maior acima do que soa.', 'Tenor: escreve-se uma nona maior acima do que soa.', 'Para tocar em conjunto com um violino, é preciso ajustar a tonalidade escrita.']),
        Q('O saxofone alto lê Dó e soa…', ['Dó', 'Mi♭ (sexta maior abaixo)', 'Si♭'], 1, 'O alto soa uma sexta maior abaixo do escrito.'),
        D('O Paulo deve confirmar estas transposições com o professor de saxofone dele.')]),
    Lc('ler-3-4', 3, 'Treino de ouvido', 12, 'Escrever o que ouves', 'Reconhecer intervalos e ritmos de ouvido.',
      [P('Ler música é transformar símbolos em sons; o ouvido faz o caminho contrário. Treina os dois.'),
        S(['Ouve o exemplo e canta a primeira nota.', 'Descobre se a melodia sobe ou desce.', 'Escreve as notas no caderno e confere com a partitura.']),
        A('Dita', 'C', '4/4', '1/4', 70, 'C E G E | D F A F | E G c G | C4 |]', 'Tenta primeiro ouvir; depois confere com a pauta.'),
        D('Dez minutos de ditado todos os dias treinam mais do que uma hora por semana.')]),

    /* ===== NÍVEL 4: avançado+ ===== */
    Lc('ler-4-1', 4, 'Análise: cadências e harmonia', 15, 'Como a música "respira"', 'Reconhecer cadências e a função dos acordes.',
      [SM([['[GBd]2 [CEG]2', 'Perfeita (V–I)', 'sensação de fim'], ['[FAc]2 [CEG]2', 'Plagal (IV–I)', 'o "amém"'], ['[GBd]2 [ACE]2', 'De engano (V–VI)', 'surpresa'], ['[CEG]2 [GBd]2', 'Meia cadência (I–V)', 'pergunta, fica no ar']]),
        L(['<b>Cadência perfeita</b> (V–I): sensação de fim.', '<b>Cadência plagal</b> (IV–I): "amém".', '<b>Cadência de engano</b> (V–VI): surpresa.', '<b>Meia cadência</b> (…–V): suspensão, uma pergunta.']),
        A('V–I em Dó', 'C', '4/4', '1/4', 70, 'G B d2 | c e g2 |]', 'Sol maior resolve em Dó maior.'),
        Q('V–I é a cadência…', ['Perfeita', 'Plagal', 'De engano'], 0, 'V–I é a cadência perfeita.'),
        D('Ao analisar, marca no papel as cadências: dão a estrutura da frase.')]),
    Lc('ler-4-2', 4, 'Forma e fraseado', 14, 'Frases, períodos e secções', 'Perceber como a peça está construída.',
      [{ t: 'html', x: '<div class="simg" style="grid-template-columns:1fr"><div class="sim" style="align-items:stretch"><b>Binária (AB)</b><div style="display:flex;gap:4px"><div style="flex:1;background:#F0CD7E;border:2px solid #3A2412;border-radius:8px;padding:10px 0;text-align:center;font-weight:700;color:#2B1B12">A</div><div style="flex:1;background:#E3A94B;border:2px solid #3A2412;border-radius:8px;padding:10px 0;text-align:center;font-weight:700;color:#2B1B12">B</div></div></div><div class="sim" style="align-items:stretch"><b>Ternária (ABA)</b><div style="display:flex;gap:4px"><div style="flex:1;background:#F0CD7E;border:2px solid #3A2412;border-radius:8px;padding:10px 0;text-align:center;font-weight:700;color:#2B1B12">A</div><div style="flex:1;background:#E3A94B;border:2px solid #3A2412;border-radius:8px;padding:10px 0;text-align:center;font-weight:700;color:#2B1B12">B</div><div style="flex:1;background:#F0CD7E;border:2px solid #3A2412;border-radius:8px;padding:10px 0;text-align:center;font-weight:700;color:#2B1B12">A</div></div></div><div class="sim" style="align-items:stretch"><b>Rondó (ABACA)</b><div style="display:flex;gap:4px"><div style="flex:1;background:#F0CD7E;border:2px solid #3A2412;border-radius:8px;padding:10px 0;text-align:center;font-weight:700;color:#2B1B12">A</div><div style="flex:1;background:#E3A94B;border:2px solid #3A2412;border-radius:8px;padding:10px 0;text-align:center;font-weight:700;color:#2B1B12">B</div><div style="flex:1;background:#F0CD7E;border:2px solid #3A2412;border-radius:8px;padding:10px 0;text-align:center;font-weight:700;color:#2B1B12">A</div><div style="flex:1;background:#D98E5B;border:2px solid #3A2412;border-radius:8px;padding:10px 0;text-align:center;font-weight:700;color:#2B1B12">C</div><div style="flex:1;background:#F0CD7E;border:2px solid #3A2412;border-radius:8px;padding:10px 0;text-align:center;font-weight:700;color:#2B1B12">A</div></div></div></div>' },
        L(['<b>Frase</b>: unidade musical, normalmente 4 compassos, com uma "respiração" no fim.', '<b>Período</b>: pergunta e resposta (2 frases).', '<b>Formas</b>: binária (AB), ternária (ABA), rondó (ABACA), tema e variações.']),
        Q('Uma peça ABA tem forma…', ['Binária', 'Ternária', 'Rondó'], 1, 'ABA é forma ternária.'),
        D('Ao estudar, divide a peça em frases e decide onde respiras ou levantas o arco.')]),

    /* ===== NÍVEL 5: professor ===== */
    Lc('ler-5-1', 5, 'Ler à primeira vista', 14, 'Um método seguro', 'Aplicar um método para ler peças desconhecidas.',
      [S(['Olha o título, a clave, a armação, a fórmula de compasso e o andamento.', 'Procura repetições, mudanças de compasso e passagens difíceis.', 'Bate o ritmo primeiro, sem tocar.', 'Toca devagar, sem parar nem voltar atrás: o objetivo é manter a pulsação.', 'Só depois corrige o detalhe.']),
        D('Ler à primeira vista é treino: 5 minutos por dia com uma peça nova.')]),
    Lc('ler-5-2', 5, 'Ensinar a ler partituras', 14, 'Para quem quer ser professor', 'Planear aulas de leitura para principiantes.',
      [L(['Começa pelo som, depois pelo símbolo: cantar antes de ler.', 'Introduz uma ideia de cada vez, com exemplos e jogos curtos.', 'Usa o corpo: palmas, passos, balançar.', 'Reforça com repetição espaçada e quizzes curtos.', 'Avalia lendo à primeira vista pequenos excertos.']),
        D('Um bom professor torna difícil o que é fácil de explicar: usa imagens, sons e histórias.')])
  ];
})();

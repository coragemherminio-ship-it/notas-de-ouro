/* Dicionário de música para quem está a começar: palavras explicadas em linguagem simples. */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view;
  var T = [
    ['Acento', 'Tocar uma nota com mais força do que as outras, para se notar.'],
    ['Acorde', 'Várias notas tocadas ao mesmo tempo (normalmente três). É o "fundo" que acompanha a melodia.'],
    ['Agudo', 'Som alto, fininho, como o apito ou a voz de uma criança. Na pauta fica para cima.'],
    ['Allegro', 'Palavra italiana que quer dizer "rápido e alegre". Indica a velocidade da música.'],
    ['Altura', 'Se um som é agudo (alto) ou grave (baixo). Não tem a ver com força.'],
    ['Anacruse', 'Quando a música começa com um compasso "incompleto": só tem as últimas notas, e o resto vem no fim.'],
    ['Andamento', 'A velocidade da música: lenta, média ou rápida.'],
    ['Armação de clave', 'Os sustenidos (♯) ou bemóis (♭) escritos logo a seguir à clave. Dizem quais as notas que ficam sempre alteradas na peça.'],
    ['Arpejo', 'Tocar as notas de um acorde uma a uma, em vez de todas juntas.'],
    ['Articulação', 'A maneira de tocar cada nota: ligada, curta, com força… (legato, staccato, acento).'],
    ['Bandeirola', 'O "rabinho" que algumas notas têm na haste. Cada bandeirola faz a nota durar metade.'],
    ['Barra de compasso', 'O traço vertical que separa um compasso do seguinte.'],
    ['Barra dupla final', 'Dois traços, o segundo mais grosso, no fim da peça: quer dizer "acabou".'],
    ['Bemol (♭)', 'Símbolo que faz a nota descer um meio-tom (a distância mais pequena). Lê-se "bemol".'],
    ['Bequadro (♮)', 'Símbolo que cancela um sustenido ou um bemol e põe a nota normal outra vez.'],
    ['Cabeça da nota', 'A parte redonda da nota. Se é vazia ou cheia, diz quanto tempo ela dura.'],
    ['Cadência', 'Duas ou três notas ou acordes que fazem a música "descansar" ou terminar, como o ponto final numa frase.'],
    ['Clave', 'O desenho no início da pauta que diz como ler as notas, ou seja, que nome tem cada linha e espaço. As mais usadas são a clave de Sol (para sons agudos: violino, saxofone, mão direita do piano e viola) e a clave de Fá (para sons graves).'],
    ['Clave de Fá', 'Clave dos sons graves: tem dois pontinhos à volta da 4.ª linha (a nota Fá). É a do violoncelo, fagote e mão esquerda do piano.'],
    ['Clave de Dó', 'Clave que marca a linha onde está o Dó central. A de alto (3.ª linha) é a da viola.'],
    ['Clave de Sol', 'Clave com um desenho em espiral que se enrola na segunda linha, dizendo "esta linha é a nota Sol". É a do violino e do saxofone.'],
    ['Colcheia', 'Nota cheia com haste e um rabinho. Dura meio tempo (duas por cada tempo).'],
    ['Compasso', 'Cada bloco da música, entre duas barras. Cada compasso tem sempre o mesmo número de tempos.'],
    ['Crescendo', 'Ir aumentando o volume aos poucos, de baixinho para forte. Escreve-se "cresc.".'],
    ['Dinâmica', 'Se a música toca baixo (piano) ou forte (forte).'],
    ['Diminuendo', 'Ir diminuindo o volume aos poucos, de forte para baixinho. Escreve-se "dim.".'],
    ['Dó central', 'O Dó que fica no meio do piano e numa linha pequenina abaixo da pauta na clave de Sol. É o ponto de partida para ler.'],
    ['Escala', 'Uma fila de oito notas seguidas, a subir ou a descer, que formam um "caminho" musical. A mais conhecida é Dó Ré Mi Fá Sol Lá Si Dó.'],
    ['Espaço', 'O intervalo entre duas linhas da pauta. Há quatro espaços.'],
    ['Fermata', 'Um "olho" por cima de uma nota: quer dizer que a seguras mais tempo do que o normal.'],
    ['Forte', 'Tocar com força, em volume alto. Escreve-se f.'],
    ['Fórmula de compasso', 'Os dois números no início (por exemplo 4/4). O de cima diz quantos tempos há em cada compasso; o de baixo diz que nota vale um tempo.'],
    ['Grave', 'Som baixo, grosso, como a voz de um homem. Na pauta fica para baixo.'],
    ['Harmonia', 'Os acordes e as notas que acompanham a melodia.'],
    ['Haste', 'O pauzinho vertical da nota.'],
    ['Intervalo', 'A distância entre duas notas. De Dó a Mi, por exemplo, é um intervalo de terceira.'],
    ['Legato', 'Tocar as notas ligadas, uma a seguir à outra, sem cortar o som.'],
    ['Ligadura', 'Uma linha curva a juntar notas. Entre duas notas iguais, soma-as numa só mais comprida. Entre notas diferentes, quer dizer "toca-as ligadas".'],
    ['Linha', 'Cada uma das cinco linhas horizontais da pauta, contadas de baixo para cima.'],
    ['Linha suplementar', 'Um traço curtinho acima ou abaixo da pauta, para escrever notas que não cabem nas cinco linhas.'],
    ['Maior', 'Uma escala ou música com som alegre e claro (Dó maior, Sol maior…).'],
    ['Meio-tom', 'A distância mais pequena entre duas notas. Entre duas teclas vizinhas do piano (incluindo as pretas) há um meio-tom.'],
    ['Melodia', 'A "canção" propriamente dita: a sequência de notas que cantarias ou assobiarias.'],
    ['Menor', 'Uma escala ou música com som mais triste ou sério (Lá menor…).'],
    ['Metrónomo', 'Aparelho (ou aplicação) que faz um clique regular, para te ajudares a manter o tempo. Está no menu "Ritmo".'],
    ['Mínima', 'Nota com a cabeça vazia e haste. Dura 2 tempos.'],
    ['Nota', 'O símbolo que representa um som. A posição na pauta diz qual é a nota (Dó, Ré…); a forma diz quantos tempos dura. Não há pontos.'],
    ['Oitava', 'A distância de uma nota até à seguinte com o mesmo nome (de um Dó ao Dó seguinte). Soam "parecidas", mas uma é mais aguda.'],
    ['Pauta', 'As cinco linhas onde se escrevem as notas.'],
    ['Pausa', 'Símbolo de silêncio. Mostra que não deves tocar durante algum tempo; continua a contar mentalmente.'],
    ['Piano (p)', 'Em música, "piano" também quer dizer tocar baixinho, com pouca força. Escreve-se p.'],
    ['Ponto de aumento', 'Ponto à direita da nota: acrescenta metade do tempo dela. Mínima com ponto = 3 tempos.'],
    ['Pulsação', 'A batida regular da música, como o coração ou o bater do pé.'],
    ['Repetição (ritornelo)', 'Dois pontos junto a uma barra dupla: significa "repete este trecho".'],
    ['Ritmo', 'A combinação de notas longas e curtas, e de silêncios, ao longo do tempo.'],
    ['Semibreve', 'Nota com a cabeça vazia e sem haste. Dura 4 tempos, a mais comprida.'],
    ['Semicolcheia', 'Nota cheia com haste e dois rabinhos. Dura um quarto de tempo (quatro por cada tempo).'],
    ['Semínima', 'Nota com a cabeça cheia e haste. Dura 1 tempo. É a nota "normal".'],
    ['Staccato', 'Tocar a nota curta e destacada, com um ponto por cima.'],
    ['Sustenido (♯)', 'Símbolo que faz a nota subir um meio-tom. Lê-se "sustenido".'],
    ['Tempo', 'Cada batida da pulsação. Também se chama "tempo" à velocidade da música.'],
    ['Timbre', 'O "carácter" do som que faz o violino soar diferente do saxofone, mesmo na mesma nota.'],
    ['Tom', 'Uma distância entre notas (igual a dois meios-tons). Também se diz "tom" da peça, para a tonalidade.'],
    ['Tonalidade', 'A "família" de notas que a peça usa, por exemplo Dó maior ou Sol maior.'],
    ['Transposição', 'Escrever ou tocar a mesma música noutra altura. O saxofone está sempre transposto: lê uma nota, mas soa outra.'],
    ['Tríade', 'Acorde simples de três notas: a nota base, a terceira e a quinta acima dela.'],
    ['Unidade de tempo', 'A nota que vale um tempo; normalmente a semínima (uma palma).'],
    ['Valor de uma nota', 'Quanto tempo a nota dura. Nada tem a ver com dinheiro nem com notas da escola.']
  ];
  var SIM = {
    'Semibreve': ['c4'], 'Mínima': ['c2'], 'Semínima': ['c'], 'Colcheia': ['c/'], 'Semicolcheia': ['c//'],
    'Pausa': ['z4 z2 z z/'], 'Pauta': ['c'], 'Nota': ['c'], 'Cabeça da nota': ['c'], 'Haste': ['c'], 'Bandeirola': ['c/'],
    'Clave': ['c'], 'Clave de Sol': ['c'], 'Clave de Fá': ['C'], 'Clave de Dó': ['C'], 'Dó central': ['C'],
    'Sustenido (♯)': ['^c'], 'Bemol (♭)': ['_c'], 'Bequadro (♮)': ['=c'],
    'Ponto de aumento': ['c3'], 'Ligadura': ['(c d e)'],
    'Barra de compasso': ['c c c c | c c c c'], 'Barra dupla final': ['c c c c |]'],
    'Repetição (ritornelo)': ['|: c d e f :|'], 'Fermata': ['!fermata!c'], 'Staccato': ['.c .c .c .c'], 'Acento': ['!accent!c'],
    'Forte': ['!f! c'], 'Piano (p)': ['!p! c'], 'Crescendo': ['!crescendo(! c d e f !crescendo)!'], 'Diminuendo': ['!diminuendo(! f e d c !diminuendo)!'],
    'Fórmula de compasso': ['c c c c', null, '4/4'], 'Compasso': ['c c c c | c c c c', null, '4/4'], 'Linha suplementar': ['C'],
    'Escala': ['C D E F | G A B c'], 'Acorde': ['[CEG]4'], 'Arpejo': ['C E G c'], 'Intervalo': ['[CE]'], 'Tríade': ['[CEG]4'],
    'Linha': ['E'], 'Espaço': ['F'], 'Oitava': ['C c'], 'Meio-tom': ['E F'], 'Tom': ['C D'], 'Anacruse': ['G | c c c c'],
    'Legato': ['(c d e f)'], 'Armação de clave': ['G'], 'Grave': ['C,'], 'Agudo': ['g']
  };
  var CLV = { 'Clave de Fá': 'bass', 'Clave de Dó': 'alto', 'Clave': 'treble', 'Clave de Sol': 'treble', 'Armação de clave': 'treble' };
  var KEY = { 'Armação de clave': 'G' };
  function cel(t) {
    var m = SIM[t[0]]; if (!m) return '<div class="card"><h3 style="margin:0 0 4px">' + t[0] + '</h3><p class="par" style="margin:0">' + t[1] + '</p></div>';
    var ab = 'X:1\nL:1/4\nM:' + (m[2] || 'none') + '\nK:' + (KEY[t[0]] || 'C') + (CLV[t[0]] ? ' clef=' + CLV[t[0]] : '') + '\n' + m[0];
    return '<div class="card dcard"><div class="sim-abc" data-abc="' + encodeURIComponent(ab) + '" aria-hidden="true"></div><div><h3 style="margin:0 0 4px">' + t[0] + '</h3><p class="par" style="margin:0">' + t[1] + '</p></div></div>';
  }
  function pg() {
    view.innerHTML = '<div class="stack"><a class="back" href="#learn">‹ Voltar às lições</a><div><span class="kicker">Dicionário</span><h1>Palavras de música</h1><p class="muted">Todas as palavras que aparecem nas lições, explicadas de forma simples. Escreve para procurar.</p></div>' +
      '<input id="dq" type="search" placeholder="Procurar uma palavra (ex.: clave, compasso)" aria-label="Procurar uma palavra" style="width:100%;min-height:48px;padding:0 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:1rem">' +
      '<div id="dl"></div></div>';
    var q = document.getElementById('dq'), l = document.getElementById('dl');
    function lista() {
      var v = q.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      var r = T.filter(function (t) { return !v || (t[0] + ' ' + t[1]).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').indexOf(v) >= 0; });
      l.innerHTML = r.length ? r.map(cel).join('') : '<p class="muted">Nenhuma palavra encontrada.</p>'; A.simRender(l);
    }
    q.oninput = lista; lista();
  }
  window.NDO_DIC_T = T;
  window.NDO_ROTAS.dicionario = pg;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.dicionario = 'learn';
})();

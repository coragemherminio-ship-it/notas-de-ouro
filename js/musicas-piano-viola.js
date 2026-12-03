/* Repertório do piano (p) e da viola clássica (w): exercícios e peças originais do Saxovyon, mais as melodias tradicionais já existentes.
   Piano: pautas de mão direita (clave de Sol) e esquerda (clave de Fá). Viola: notas escritas no registo real da viola (Dó 3 a cima). */
(function () {
  'use strict';
  var M = window.MUSICAS; if (!M) return;
  var ORIG = { tipo: 'exercicio', autor: 'Saxovyon', anos: '', estado: 'Exercício original do Saxovyon, sem direitos de terceiros.', url: '', nota: '' };
  var ORIGP = { tipo: 'original', autor: 'Saxovyon', anos: '', estado: 'Peça original do Saxovyon, sem direitos de terceiros.', url: '', nota: '' };
  function DUAS(md, me) { return '%%score {1 2}\nV:2 clef=bass\nV:1 clef=treble\n[V:1] ' + md + '\n[V:2] ' + me + '\n'; }
  // 1) melodias tradicionais de domínio público
  M.forEach(function (m) { if (m.v && m.tipo !== 'exercicio' && m.nv && m.nv.v) { m.p = m.v; m.nv.p = m.nv.v; m.w = m.v; m.nv.w = m.nv.v; } });
  function add(k, id, titulo, nv, grupo, ex, hist, dica, tom, comp, un, tempo, corpo) {
    var o = { id: id, titulo: titulo, autor: ex ? 'Exercício original do Saxovyon' : 'Peça original do Saxovyon', nv: {}, fonte: ex ? ORIG : ORIGP, tipo: ex ? 'exercicio' : 'original', hist: hist, dica: dica };
    if (grupo) o.grupo = grupo;
    o.nv[k] = nv; o[k] = { tom: tom, compasso: comp, unidade: un, tempo: tempo, corpo: corpo };
    M.push(o);
  }
  var ESC = 'Escalas', ARP = 'Arpejos e acordes', COO = 'Coordenação';
  function PI(id, t, nv, g, ex, h, d, tom, c, u, tp, corpo) { add('p', id, t, nv, g, ex, h, d, tom, c, u, tp, corpo); }
  function VA(id, t, nv, g, ex, h, d, tom, c, u, tp, corpo) { add('w', id, t, nv, g, ex, h, d, tom, c, u, tp, corpo); }

  // ---- PIANO ----
  PI('pi-esc-c-md', 'Escala de Dó maior: mão direita', 1, ESC, true, 'A escala de Dó maior só tem teclas brancas: Dó, Ré, Mi, Fá, Sol, Lá, Si, Dó.', 'Toca com os dedos curvos e o pulso solto. Passa o polegar por baixo depois do 3.º dedo (Mi) quando fores para o Fá.', 'C', '4/4', '1/4', 60,
    'C D E F | G A B c | c B A G | F E D C |]');
  PI('pi-esc-c-me', 'Escala de Dó maior: mão esquerda', 1, ESC, true, 'A mão esquerda lê na clave de Fá. A escala começa no Dó mais grave.', 'Na mão esquerda o dedo 5 toca o Dó, no sentido ascendente. Passa o 3.º dedo por cima do polegar.', 'C clef=bass', '4/4', '1/4', 60,
    'C, D, E, F, | G, A, B, C | C B, A, G, | F, E, D, C, |]');
  PI('pi-esc-c-2m', 'Escala de Dó maior: duas mãos', 2, ESC, true, 'As duas mãos tocam a escala em movimento paralelo, com uma oitava de distância.', 'Começa muito devagar: as duas mãos têm de soar como uma só.', 'C', '4/4', '1/4', 60,
    DUAS('c d e f | g a b c\' | c\' b a g | f e d c |]', 'C, D, E, F, | G, A, B, C | C B, A, G, | F, E, D, C, |]'));
  PI('pi-esc-g', 'Escala de Sol maior: mão direita', 2, ESC, true, 'Sol maior tem uma tecla preta: o Fá sustenido.', 'Repara no Fá sustenido na armadura. Sobe e desce devagar, com som igual em todas as notas.', 'G', '4/4', '1/4', 60,
    'G A B c | d e f g | g f e d | c B A G |]');
  PI('pi-esc-f', 'Escala de Fá maior: mão direita', 2, ESC, true, 'Fá maior tem uma tecla preta: o Si bemol.', 'O polegar toca o Fá e o Si bemol é tocado pelo 4.º dedo. Mantém a mão arredondada.', 'F', '4/4', '1/4', 60,
    'F G A B | c d e f | f e d c | B A G F |]');
  PI('pi-esc-am', 'Escala de Lá menor harmónica: mão direita', 3, ESC, true, 'Na escala menor harmónica, o Sol sobe meio-tom (Sol sustenido).', 'Repara no salto entre o Fá e o Sol sustenido. Ouve a diferença antes de tocares.', 'Am', '4/4', '1/4', 60,
    'A B c d | e f ^g a | a ^g f e | d c B A |]');
  PI('pi-arp-c', 'Arpejo de Dó maior: duas mãos', 2, ARP, true, 'Um arpejo toca as notas do acorde, uma a uma: Dó, Mi, Sol, Dó.', 'Mantém a mão direita e a esquerda a tocar em conjunto. Deixa o pedal de fora no início.', 'C', '4/4', '1/4', 60,
    DUAS('C E G c | c G E C |]', 'C,2 G,2 | G,2 C,2 |]'));
  PI('pi-acordes', 'Dó, Fá, Sol, Dó: acordes e baixos', 2, ARP, true, 'Estes três acordes (graus I, IV e V) servem de base a milhares de canções.', 'Toca o acorde da mão direita com os três dedos ao mesmo tempo e deixa o baixo soar por baixo.', 'C', '4/4', '1/4', 60,
    DUAS('[CEG]4 | [FAc]4 | [GBd]4 | [CEG]4 |]', 'C,4 | F,4 | G,4 | C,4 |]'));
  PI('pi-alterna', 'Mãos alternadas', 2, COO, true, 'Uma mão toca enquanto a outra espera. Treina a independência das mãos.', 'Conta em voz alta. Quando a mão pára, mantém-na relaxada, sem a levantar do teclado.', 'C', '4/4', '1/4', 60,
    DUAS('C D E F | z4 | G A B c | z4 |]', 'z4 | C, D, E, F, | z4 | G, A, B, C |]'));
  PI('pi-p-manha', 'Manhã de domingo', 2, '', false, 'Melodia calma em Dó maior, com a mão esquerda a marcar o baixo.', 'Toca a melodia a cantar e deixa a mão esquerda mais suave. Respira no fim de cada frase.', 'C', '4/4', '1/4', 72,
    DUAS('E2 G2 | c3 B | A2 F2 | G4 | E2 G2 | c2 e2 | d2 B2 | c4 |]', 'C,4 | C,2 G,2 | F,4 | G,4 | C,4 | F,2 G,2 | G,4 | C,4 |]'));
  PI('pi-p-valsa', 'Valsa do jardim', 3, '', false, 'Pequena valsa em Sol maior: baixo no primeiro tempo, a melodia por cima.', 'O primeiro tempo é o mais forte: "UM-dois-três". Deixa a melodia cantar sobre o baixo.', 'G', '3/4', '1/4', 84,
    DUAS('B2 d | g2 d | e2 c | d3 | B2 d | g2 b | a2 f | g3 |]', 'G,3 | G,3 | C,3 | D,3 | G,3 | G,3 | D,3 | G,3 |]'));
  PI('pi-p-serao', 'Lá menor ao serão', 3, '', false, 'Peça em Lá menor, de carácter sereno, que acaba no acorde de repouso.', 'Escuta o Sol sustenido: é ele que pede a volta ao Lá. Mantém as dinâmicas suaves.', 'Am', '4/4', '1/4', 66,
    DUAS('E2 A2 | B2 c2 | d2 c B | A4 | ^G2 B2 | e2 d c | B A ^G A | A4 |]', 'A,,4 | A,,4 | D,4 | A,,4 | E,4 | E,4 | E,4 | A,,4 |]'));

  // ---- VIOLA ----
  VA('va-cordas', 'As quatro cordas soltas da viola', 1, 'Sons longos', true, 'A viola tem quatro cordas: Dó, Sol, Ré, Lá, uma quinta abaixo do violino.', 'Arco inteiro, do talão à ponta, com som liso. Ouve se a nota é a mesma do princípio ao fim.', 'C', '4/4', '1/4', 60,
    'C,4 | G,4 | D4 | A4 | D4 | G,4 | C,4 |]');
  VA('va-esc-c', 'Escala de Dó maior (1 oitava)', 2, ESC, true, 'A escala de Dó maior começa na corda mais grave da viola.', 'Usa o afinador. Cada nota tem de estar afinada; os dedos 1, 2, 3 e 4 caem sempre no mesmo sítio.', 'C', '4/4', '1/4', 60,
    'C, D, E, F, | G, A, B, C | C B, A, G, | F, E, D, C, |]');
  VA('va-esc-g', 'Escala de Sol maior (1 oitava)', 2, ESC, true, 'Sol maior começa na corda Sol. Tem um Fá sustenido.', 'O Fá sustenido está mais perto do Sol: afina de ouvido, com o afinador.', 'G', '4/4', '1/4', 60,
    'G, A, B, C | D E F G | G F E D | C B, A, G, |]');
  VA('va-esc-d', 'Escala de Ré maior (1 oitava)', 2, ESC, true, 'Ré maior começa na corda Ré e tem duas notas sustenidas: Fá e Dó.', 'Atenção aos dois sustenidos da armadura. Conta em voz alta.', 'D', '4/4', '1/4', 60,
    'D E F G | A B c d | d c B A | G F E D |]');
  VA('va-esc-am', 'Escala de Lá menor harmónica', 3, ESC, true, 'Na escala menor harmónica, o Sol sobe meio-tom.', 'Ouve a diferença entre a escala natural e a harmónica. O salto entre Fá e Sol sustenido pede atenção.', 'Am', '4/4', '1/4', 60,
    'A, B, C D | E F ^G A | A ^G F E | D C B, A, |]');
  VA('va-arp-c', 'Arpejo de Dó maior', 3, ARP, true, 'O arpejo toca as notas do acorde de Dó, uma a uma: Dó, Mi, Sol, Dó.', 'Liga as notas com o arco, mudando de corda com suavidade, sem cortar o som.', 'C', '4/4', '1/8', 60,
    'C,2 E,2 G,2 C2 | E2 C2 G,2 E,2 | C,8 |]');
  VA('va-p-cancao', 'Canção da viola', 2, '', false, 'Melodia simples em Dó maior, para tocar com o som cheio e grave da viola.', 'Deixa o arco cantar. Repara que a melodia está no registo médio, o mais bonito da viola.', 'C', '4/4', '1/4', 66,
    'E,2 G,2 | C2 B,2 | A,2 F,2 | G,4 | E,2 G,2 | C2 E2 | D2 B,2 | C4 |]');
  VA('va-p-inverno', 'Serenata de inverno', 3, '', false, 'Valsa lenta em Ré menor, com o som escuro e quente da viola.', 'O primeiro tempo é o mais fundo. Usa vibrato lento nas notas longas.', 'Dm', '3/4', '1/4', 72,
    'D2 F | A2 F | G2 E | F3 | D2 F | A2 d | c2 A | D3 |]');
  VA('va-p-rio', 'Passeio no rio', 2, '', false, 'Melodia fluida em Sol maior, em graus conjuntos e pequenos saltos.', 'Respira com a frase: cada duas barras é um pensamento. Atenção ao Fá sustenido.', 'G', '4/4', '1/4', 72,
    'G,2 B,2 | D2 B,2 | C2 E2 | D4 | G,2 B,2 | D2 G2 | F2 E2 | G4 |]');
})();

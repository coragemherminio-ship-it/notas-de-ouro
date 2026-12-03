/* Repertório da guitarra portuguesa: exercícios e peças originais do Saxovyon (escalas, arpejos, cadências, frases de fado) e as melodias tradicionais já existentes.
   g = versão para guitarra portuguesa (notas escritas na clave de Sol, como se leem). */
(function () {
  'use strict';
  var M = window.MUSICAS; if (!M) return;
  var ORIG = { tipo: 'exercicio', autor: 'Saxovyon', anos: '', estado: 'Exercício original do Saxovyon, sem direitos de terceiros.', url: '', nota: '' };
  // 1) melodias tradicionais (domínio público) que já existem passam também a poder tocar-se na guitarra
  M.forEach(function (m) { if (m.v && m.tipo !== 'exercicio' && m.nv && m.nv.v) { m.g = m.v; m.nv.g = m.nv.v; } });
  // 2) exercícios originais
  function E(id, titulo, nv, grupo, hist, dica, tom, comp, un, tempo, corpo) {
    M.push({ id: id, titulo: titulo, autor: 'Exercício original do Saxovyon', nv: { g: nv }, fonte: ORIG, tipo: 'exercicio', grupo: grupo, hist: hist, dica: dica,
      g: { tom: tom, compasso: comp, unidade: un, tempo: tempo, corpo: corpo } });
  }
  var ESC = 'Escalas', ARP = 'Arpejos e acordes', FAD = 'Frases de fado', RIT = 'Ritmo e ornamentos';
  E('gp-esc-am-nat', 'Escala de Lá menor natural', 1, ESC, 'A escala menor natural tem o desenho de tons e meios-tons 2-1-2-2-1-2-2. É o ponto de partida do fado.', 'Toca devagar, uma nota de cada vez, e canta o nome das notas em voz baixa. Dá a cada nota a mesma duração.', 'Am', '4/4', '1/4', 60,
    'A, B, C D | E F G A | A G F E | D C B, A, |]');
  E('gp-esc-am-harm', 'Escala de Lá menor harmónica', 2, ESC, 'Na escala harmónica o Sol sobe meio-tom (Sol sustenido). É esta nota que dá ao fado a sua cor característica.', 'Repara no salto entre Fá e Sol sustenido: é maior do que entre as outras notas. Ouve-o antes de o tocar.', 'Am', '4/4', '1/4', 60,
    'A, B, C D | E F ^G A | A ^G F E | D C B, A, |]');
  E('gp-esc-am-colch', 'Lá menor harmónica em colcheias', 2, ESC, 'A mesma escala, agora a duas notas por tempo.', 'As colcheias têm de sair todas iguais. Usa o metrónomo a 60 e só depois sobes.', 'Am', '4/4', '1/8', 60,
    'A,B,CD EF^GA | A^GFE DCB,A, |]');
  E('gp-esc-em-harm', 'Escala de Mi menor harmónica', 3, ESC, 'Mais uma escala menor, com o Ré sustenido a servir de sensível.', 'A armadura já traz o Fá sustenido. O Ré sustenido está escrito na pauta: não o esqueças.', 'Em', '4/4', '1/4', 60,
    'E F G A | B c ^d e | e ^d c B | A G F E |]');
  E('gp-esc-dm-harm', 'Escala de Ré menor harmónica', 3, ESC, 'Ré menor é um dos tons do fado e das variações da guitarra.', 'O Si é bemol e o Dó sobe para Dó sustenido. Ouve a diferença para a escala natural.', 'Dm', '4/4', '1/4', 60,
    'D E F G | A B ^c d | d ^c B A | G F E D |]');
  E('gp-arp-am', 'Arpejo de Lá menor', 2, ARP, 'Um arpejo toca as notas de um acorde, uma a uma: Lá, Dó, Mi.', 'Deixa cada nota soar até tocares a seguinte, como numa guitarra a ressoar.', 'Am', '4/4', '1/8', 60,
    'A,2 C2 E2 A2 | c2 A2 E2 C2 | A,8 |]');
  E('gp-cad-am', 'Cadência Lá menor, Ré menor, Mi, Lá menor', 2, ARP, 'A sequência Am, Dm, E7, Am é a base harmónica de muitos fados. Aqui tocas as notas de cada acorde.', 'Ouve como o Mi com Sol sustenido "pede" a volta ao Lá menor. É a sensação de repouso no fim da frase.', 'Am', '4/4', '1/4', 60,
    '"Am"A, C E A | "Dm"D F A d | "E7"E ^G B e | "Am"A4 |]');
  E('gp-arp-cad', 'Arpejos sobre a cadência', 4, ARP, 'Os mesmos acordes da cadência, agora em arpejos de colcheias.', 'Mantém a mão direita relaxada e as notas todas com o mesmo volume. Toca a 60 e só depois sobes.', 'Am', '4/4', '1/8', 60,
    '"Am"A,CEcEC A,2 | "Dm"DFAdAF D2 | "E7"E^GBeB^G E2 | "Am"A,CEAEC A,2 |]');
  E('gp-terceiras', 'Terceiras em Lá menor', 4, ARP, 'Notas com salto de terceira, muito usadas nas melodias de guitarra.', 'Lê o salto antes de o tocar: cada nota sobe uma terceira em relação à anterior. Se falhares, volta ao início da frase.', 'Am', '4/4', '1/4', 60,
    'A, C B, D | C E D F | E G F A | G B A c |]');
  E('gp-ritmo-fado', 'Ritmo "longa-curta" no fado', 2, RIT, 'A figura com ponto seguida de colcheia dá balanço a muitas melodias de fado.', 'A nota com ponto dura um tempo e meio. Diz em voz alta "1 (e) 2 (e)" e sente o balanço.', 'Am', '4/4', '1/4', 60,
    'A3/2 B/ c3/2 B/ | A2 E2 | A3/2 B/ c3/2 e/ | A4 |]');
  E('gp-apojatura', 'Apojaturas em Lá menor', 3, RIT, 'As notas pequenas são apojaturas: toca-as depressa, quase coladas à nota seguinte. Dão ao fado o seu "choro".', 'Treina primeiro sem apojaturas e depois junta-as. A nota pequena não tem tempo próprio: cai sobre a principal.', 'Am', '4/4', '1/4', 60,
    '"Am"{B}A2 E2 | {c}B2 ^G2 | "E7"{d}c2 B2 | "Am"{B}A4 |]');
  E('gp-fado-1', 'Frase de fado em Lá menor (lenta)', 2, FAD, 'Uma frase curta e calma, como as que se tocam entre os versos do fadista.', 'Notas longas e sem pressa. Termina em silêncio, como quem acaba uma frase cantada.', 'Am', '4/4', '1/4', 60,
    '"Am"E2 A2 | B c B A | "Dm"F2 A2 | "E7"^G B ^G E | "Am"A4 |]');
  E('gp-fado-2', 'Fado: pergunta e resposta', 3, FAD, 'No fado a voz canta e a guitarra responde. Aqui tocas a "pergunta" (compassos 1 a 3) e a "resposta" (a partir do compasso 5).', 'Respeita o silêncio do compasso 4: é a voz do fadista a cantar.', 'Am', '4/4', '1/4', 60,
    '"Am"c2 B A | "E7"^G B e2 | "Am"A4 | z4 | "Am"E A c e | "Dm"d2 c B | "E7"^G2 B2 | "Am"A4 |]');
  E('gp-fado-3', 'Fado menor: melodia lenta', 3, FAD, 'Melodia no estilo do fado menor, em tom menor e andamento lento, com a figura longa-curta.', 'Dá peso às notas longas e deixa as curtas "passar". O Sol sustenido pede um ouvido atento.', 'Am', '4/4', '1/4', 56,
    '"Am"A3/2 B/ c e | "Dm"d3/2 c/ B A | "E7"^G3/2 A/ B ^G | "Am"A4 |]');
  E('gp-serenata', 'Serenata em três tempos', 2, FAD, 'Uma melodia simples em compasso ternário, no carácter sereno das serenatas de Coimbra.', 'O primeiro tempo é o mais forte: "UM-dois-três". Mantém o som suave e igual.', 'Am', '3/4', '1/4', 66,
    '"Am"E2 A | "Dm"F2 D | "E7"^G2 B | "Am"A3 | "Am"c2 B | "Dm"A2 F | "E7"E2 ^G | "Am"A3 |]');

  // 3) peças curtas originais (não são exercícios): melodias no carácter do fado
  var ORIGP = { tipo: 'original', autor: 'Saxovyon', anos: '', estado: 'Peça original do Saxovyon, sem direitos de terceiros.', url: '', nota: '' };
  function P(id, titulo, nv, hist, dica, tom, comp, un, tempo, corpo) {
    M.push({ id: id, titulo: titulo, autor: 'Peça original do Saxovyon', nv: { g: nv }, fonte: ORIGP, tipo: 'original', hist: hist, dica: dica,
      g: { tom: tom, compasso: comp, unidade: un, tempo: tempo, corpo: corpo } });
  }
  P('gp-p-alfama', 'Noite em Alfama', 2, 'Melodia calma em Lá menor, de frases curtas e respostas, como uma noite de fado.', 'Toca com som cheio e sem pressa. Nos finais de frase deixa a nota respirar.', 'Am', '4/4', '1/4', 60,
    '"Am"E2 A2 | B2 c2 | "Dm"d2 c B | A4 | "E7"^G2 B2 | e2 d c | "Am"B A ^G A | A4 |]');
  P('gp-p-mouraria', 'Ladeira da Mouraria', 3, 'Peça em Lá menor com a figura longa-curta, que dá o passo irregular de quem sobe uma ladeira.', 'Conta com calma: a nota com ponto vale um tempo e meio. Liga as frases do 4.º para o 5.º compasso.', 'Am', '4/4', '1/4', 66,
    '"Am"A3/2 B/ c e | "Dm"f3/2 e/ d A | "E7"^G3/2 A/ B e | "Am"c3/2 B/ A2 | "Am"e3/2 f/ e d | "Dm"c3/2 B/ A F | "E7"E ^G B ^G | "Am"A4 |]');
  P('gp-p-embalar', 'Canção de embalar', 1, 'Melodia simples em três tempos, para tocar baixinho, como quem embala.', 'Toca muito suave e com o mesmo volume em todas as notas. O primeiro tempo é o mais leve.', 'Am', '3/4', '1/4', 60,
    '"Am"A2 B | c2 B | "E7"^G2 A | B3 | "Am"c2 B | A2 ^G | "E7"A B ^G | "Am"A3 |]');
  P('gp-p-entardecer', 'Coimbra ao entardecer', 3, 'Peça em Ré menor, em arpejos suaves, no carácter sereno da guitarra de Coimbra.', 'Deixa as notas soarem juntas, como numa harpa. Nota a nota, sem cortar o som.', 'Dm', '4/4', '1/8', 60,
    '"Dm"D2 F2 A2 d2 | "Gm"c2 B2 A2 G2 | "A7"^c2 E2 A2 ^c2 | "Dm"d6 z2 |]');
})();

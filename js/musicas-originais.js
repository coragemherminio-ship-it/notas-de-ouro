/* Peças originais do Saxovyon para violino (v), saxofone (s) e guitarra portuguesa (g).
   Música composta para o Saxovyon, sem direitos de terceiros. Notas escritas, como se leem em cada instrumento. */
(function () {
  'use strict';
  var M = window.MUSICAS; if (!M) return;
  var ORIGP = { tipo: 'original', autor: 'Saxovyon', anos: '', estado: 'Peça original do Saxovyon, sem direitos de terceiros.', url: '', nota: '' };
  function P(k, id, titulo, nv, hist, dica, tom, comp, un, tempo, corpo) {
    var o = { id: id, titulo: titulo, autor: 'Peça original do Saxovyon', nv: {}, fonte: ORIGP, tipo: 'original', hist: hist, dica: dica };
    o.nv[k] = nv; o[k] = { tom: tom, compasso: comp, unidade: un, tempo: tempo, corpo: corpo };
    M.push(o);
  }
  // ---- VIOLINO ----
  P('v', 'vi-p-amanhecer', 'Cantiga do amanhecer', 1, 'Melodia simples em Ré maior, feita só de graus conjuntos, como uma cantiga para acordar.', 'Usa arco inteiro e solta o som devagar. Na corda Lá, o Fá sustenido pede o 2.º dedo bem junto ao 3.º.', 'D', '4/4', '1/4', 72,
    'D E F G | A2 A2 | G F E D | E4 | F G A B | c2 A2 | B A G F | D4 |]');
  P('v', 'vi-p-valsa-alentejo', 'Valsa do Alentejo', 2, 'Valsa lenta em Sol maior, em duas partes de oito compassos, com o ritmo de três tempos de uma festa de aldeia.', 'Dá peso ao primeiro tempo de cada compasso e leveza aos outros dois. Na segunda parte sobes à corda Mi: prepara o dedo antes.', 'G', '3/4', '1/4', 96,
    'G B d | c2 B | A B c | B2 G | A c e | d2 c | B A G | G3 | d d e | d2 B | c c d | c2 A | B d g | f2 e | d B A | G3 |]');
  P('v', 'vi-p-polca-tejo', 'Polca do Tejo', 2, 'Polca viva em Ré maior, de compasso 2/4, feita de colcheias ligeiras.', 'Toca com arco curto, perto do meio, e mantém as colcheias todas iguais. Aumenta o andamento só quando estiver limpa.', 'D', '2/4', '1/8', 100,
    'DF AF | GB dB | AF DF | E4 | FA dA | GB eB | AF GE | D4 |]');
  P('v', 'vi-p-serenata-luar', 'Serenata ao luar', 3, 'Serenata em Lá menor, com arpejos que sobem e descem como uma voz a cantar de noite.', 'O Sol sustenido do 4.º compasso é a nota mais expressiva: toca-o com intenção e deixa-o respirar. Procura um vibrato calmo nas notas longas.', 'Am', '4/4', '1/8', 66,
    'A2 c2 e2 c2 | B2 G2 E4 | A2 c2 e2 a2 | ^g2 e2 B4 | c2 e2 a2 e2 | d2 f2 a2 f2 | e2 d2 c2 B2 | A8 |]');
  P('v', 'vi-p-barcarola', 'Barcarola em Ré menor', 3, 'Barcarola em 6/8: o balanço de duas ondas por compasso, como um barco a deslizar no rio.', 'Sente dois tempos por compasso, cada um com três colcheias. Liga bem as notas e deixa a melodia ondular.', 'Dm', '6/8', '1/8', 60,
    'D2 F A2 F | G2 B d2 B | A2 F D2 F | E3 A,3 | D2 F A2 d | c2 e g2 e | f2 e d2 c | D6 |]');
  P('v', 'vi-p-fado-violino', 'Fado do violino', 4, 'Peça em Lá menor com a figura longa-curta, que dá a pulsação irregular do fado, e uma nota alterada (Sol sustenido) que lhe dá a cor.', 'Conta a nota longa com calma e toca a curta já a pensar na seguinte. Ouve o Sol sustenido: tem de ficar bem alto, junto ao Lá.', 'Am', '4/4', '1/8', 58,
    'e3 d c2 B2 | A3 B c2 e2 | ^g3 a b2 ^g2 | a8 | f3 e d2 c2 | B3 c d2 f2 | e2 ^d2 e2 B2 | A8 |]');
  // ---- SAXOFONE ----
  P('s', 'sx-p-primeira-cancao', 'Primeira canção', 1, 'Canção de oito compassos em Dó maior, para as primeiras notas do saxofone.', 'Respira no fim de cada frase e mantém o ar constante. Quando subires ao Dó agudo, não apertes o lábio.', 'C', '4/4', '1/4', 72,
    'C D E F | G2 G2 | A G F E | D2 D2 | E F G A | c2 c2 | B A G F | E D C2 |]');
  P('s', 'sx-p-balada-cais', 'Balada do cais', 2, 'Balada lenta em Fá maior, em três tempos, com uma melodia que sobe e desce como a maré.', 'Mantém o som cheio nas notas longas, sem deixar cair no fim. Atenção ao Si bemol, que a armadura já pede.', 'F', '3/4', '1/4', 84,
    'F A c | f2 e | d c B | A3 | G B d | g2 f | e d c | F3 |]');
  P('s', 'sx-p-marcha-aprendiz', 'Marcha do aprendiz', 2, 'Marcha em Sol maior, com saltos de terça que treinam a mudança limpa entre notas.', 'Articula cada nota com a língua, sem a esmagar. Trabalha os saltos devagar antes de aumentar o andamento.', 'G', '4/4', '1/8', 88,
    'G2 B2 d2 B2 | c2 A2 F2 A2 | G2 B2 d2 g2 | d2 B2 G4 | A2 c2 e2 c2 | B2 d2 g2 d2 | c2 B2 A2 F2 | G8 |]');
  P('s', 'sx-p-blues', 'Blues do saxofone', 3, 'Blues em Dó, com as notas «azuis» (Mi bemol, Fá sustenido e Si bemol) que dão a este estilo o seu som.', 'Toca com balanço: as colcheias podem sair um pouco desiguais, como no jazz. Dá espaço ao silêncio do 4.º compasso.', 'C', '4/4', '1/8', 80,
    'C2 _E2 F2 ^F2 | G4 _B2 G2 | F2 _E2 C4 | z8 | F2 ^F2 G2 _B2 | c4 _B2 G2 | F2 _E2 C2 _E2 | C8 |]');
  P('s', 'sx-p-por-do-sol', 'Pôr do sol em Setúbal', 3, 'Peça em Ré menor, em três tempos, de frases longas que acompanham a luz a descer sobre o rio.', 'Sustenta o ar até ao fim de cada frase de quatro compassos. A subida do 5.º ao 6.º compasso pede mais ar, não mais força.', 'Dm', '3/4', '1/4', 66,
    'D F A | d2 c | B A G | A3 | F A d | f2 e | d c B | A3 | d e f | e2 d | c B A | D3 |]');
  P('s', 'sx-p-danca-vivaz', 'Dança vivaz', 4, 'Dança em 6/8 e Lá menor, com um andamento vivo e saltos largos entre os registos.', 'Sente dois tempos por compasso. Mantém a embocadura firme nos saltos e usa a língua leve nas colcheias.', 'Am', '6/8', '1/8', 66,
    'A2 c e2 c | d2 f a2 f | e2 d c2 B | A6 | A2 c e2 a | g2 e c2 e | d2 B G2 B | A6 |]');
  // ---- GUITARRA PORTUGUESA ----
  P('g', 'gp-p-primeiro-fado', 'Primeiro fado', 2, 'Melodia simples em Lá menor, com a repetição do início e a resolução na tónica, como o primeiro fado que se aprende.', 'Toca com som cheio e sem pressa. No Sol sustenido do 6.º compasso faz uma pequena pausa de expressão antes de resolver.', 'Am', '4/4', '1/4', 60,
    '"Am"E E E D | C2 B,2 | "Dm"A,2 C2 | "Am"E4 | "Dm"F E D C | "E7"B,2 ^G,2 | E2 B,2 | "Am"A,4 |]');
  P('g', 'gp-p-descida-se', 'Descida da Sé', 3, 'Peça em Ré menor, que desce e sobe em arpejos como o caminho a descer da Sé para o rio.', 'Mantém as colcheias todas iguais, com a mão direita relaxada. O Dó sustenido do 4.º compasso é a nota que pede resolução no Ré.', 'Dm', '4/4', '1/8', 58,
    '"Dm"D2 F2 A2 F2 | "Gm"E2 G2 B2 G2 | "Dm"F2 A2 d2 A2 | "A7"^C2 E2 A4 | "Dm"d2 f2 a2 f2 | "A7"e2 ^c2 A4 | "Dm"d2 A2 F2 E2 | "Dm"D8 |]');
})();

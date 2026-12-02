/* Repertório (2): melodias tradicionais e de domínio público, conferidas em fontes abertas.
   Cada peça é escrita uma vez em Dó (saxofone, altura escrita) e sobe um grau (Ré maior) para violino, piano e viola. */
(function () {
  'use strict';
  var M = window.MUSICAS = window.MUSICAS || [];
  function trad(nota) { return { tipo: 'tradicional', autor: 'Tradicional', anos: '', estado: 'Domínio público: tradicional, de autor desconhecido.', url: '', nota: nota || '' }; }
  var MAPA = { C: 'D', D: 'E', E: 'F', F: 'G', G: 'A', A: 'B', c: 'd', d: 'e', e: 'f', f: 'g', g: 'a', a: 'b' };
  function sobe(corpo) { return corpo.replace(/[A-Ga-g]/g, function (n) { return MAPA[n] || n; }); }
  function P(o) {
    var c = o.corpo;
    o.v = { tom: 'D', compasso: o.compasso, unidade: o.unidade, tempo: o.tempo, corpo: sobe(c) };
    o.s = { tom: 'C', compasso: o.compasso, unidade: o.unidade, tempo: o.tempo, corpo: c };
    o.tipo = o.fonte.tipo; M.push(o);
  }
  // Insere antes do filtro final: este ficheiro corre depois de repertorio.js, por isso refiltra no fim.
  P({ id: 'old-macdonald', titulo: 'Old MacDonald Had a Farm', autor: 'Tradicional', nv: { v: 1, s: 1 }, compasso: '4/4', unidade: '1/4', tempo: 100,
    fonte: trad('Canção tradicional, publicada nos EUA em 1917.'),
    hist: 'Canção de quinta muito conhecida, com versões em muitas línguas.',
    dica: 'Só cinco notas diferentes. Repara no salto de Dó para Sol: canta-o na cabeça antes de tocar.',
    corpo: 'C C C G | A A G2 | E E D D | C4 |]' });
  P({ id: 'row-row', titulo: 'Row, Row, Row Your Boat', autor: 'Tradicional', nv: { v: 2, s: 2 }, compasso: '6/8', unidade: '1/8', tempo: 100,
    fonte: trad('Melodia tradicional norte-americana (séc. XIX).'),
    hist: 'Canon muito cantado em grupo: cada voz entra uma frase depois da anterior.',
    dica: 'Compasso de seis tempos em dois grupos de três. As três notas repetidas ("merrily") têm de sair bem iguais.',
    corpo: 'C3 C3 | C2 D E3 | E2 D E2 F | G6 | c c c G G G | E E E C C C | G2 F E2 D | C6 |]' });
  P({ id: 'amazing-grace', titulo: 'Amazing Grace', autor: 'Tradicional (melodia "New Britain")', nv: { v: 3, s: 3 }, compasso: '3/4', unidade: '1/4', tempo: 72,
    fonte: trad('Melodia "New Britain", publicada nos EUA em 1831; letra de John Newton (1779).'),
    hist: 'Hino muito conhecido, tocado em todo o mundo.',
    dica: 'Começa com uma anacruse: a primeira nota é só o impulso para o primeiro tempo do compasso. Respira nas notas longas.',
    corpo: 'G | c2 e/c/ | e2 d | c2 A | G2 G | c2 e/c/ | e2 d | g3- | g z e | g2 e/c/ | e2 d | c2 A | G2 G | c2 e/c/ | e2 d | c3 |]' });
  P({ id: 'auld-lang-syne', titulo: 'Auld Lang Syne', autor: 'Tradicional escocesa', nv: { v: 3, s: 3 }, compasso: '4/4', unidade: '1/4', tempo: 80,
    fonte: trad('Melodia tradicional escocesa; letra de Robert Burns (1788).'),
    hist: 'Canção escocesa que se canta em muitos países na passagem de ano.',
    dica: 'Ritmo ponteado (longa-curta) em quase todos os compassos. Começa com uma anacruse.',
    corpo: 'G | c3/2 c/ c e | d3/2 c/ d e | c3/2 c/ e g | a3 a | g3/2 e/ e c | d3/2 c/ d e/d/ | c3/2 A/ A G | c3 |]' });
  window.MUSICAS = M.filter(function (m) { return m.fonte && m.fonte.estado; });
})();

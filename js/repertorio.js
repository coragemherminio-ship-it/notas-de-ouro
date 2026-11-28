/* Repertório alargado. Regra do site: nenhuma partitura aparece sem fonte e estado de direitos.
   - Peças: só melodias de domínio público (autor falecido há mais de 70 anos ou tradicionais).
   - Exercícios: escritos pelo Notas de Ouro, sem direitos de terceiros.
   As transcrições são feitas para estudo; a edição de referência é indicada em cada peça. */
(function () {
  'use strict';
  var M = window.MUSICAS = window.MUSICAS || [];
  var IMSLP = 'https://imslp.org/wiki/Category:';
  function pd(autor, anos, slug, nota) {
    return { tipo: 'classico', autor: autor, anos: anos, estado: 'Domínio público: autor falecido há mais de 70 anos.', url: slug ? IMSLP + slug : '', nota: nota || '' };
  }
  function trad(nota) { return { tipo: 'tradicional', autor: 'Tradicional', anos: '', estado: 'Domínio público: tradicional, de autor desconhecido.', url: '', nota: nota || '' }; }
  var ORIG = { tipo: 'exercicio', autor: 'Notas de Ouro', anos: '', estado: 'Exercício original do Notas de Ouro, sem direitos de terceiros.', url: '', nota: '' };

  // ---- fontes das peças que já existiam ----
  var F = {
    'hot-cross-buns': trad('Pregão de rua inglês, séc. XVIII.'),
    'au-clair': trad('Canção francesa do séc. XVIII.'),
    'mary-lamb': trad('Letra de Sarah Josepha Hale (1830); melodia tradicional.'),
    'brilha-brilha': trad('Melodia francesa "Ah! vous dirai-je, maman", publicada em 1761.'),
    'ode-alegria': pd('Ludwig van Beethoven', '1770–1827', 'Beethoven,_Ludwig_van', 'Tema do último andamento da Sinfonia n.º 9, Op. 125 (1824).'),
    'fra-martinho': trad('Canção francesa conhecida em muitas línguas.'),
    'parabens': pd('Mildred J. Hill e Patty Smith Hill', '1859–1916 e 1868–1946', '', '"Good Morning to All" (1893).'),
    'jingle-bells': pd('James Lord Pierpont', '1822–1893', '', '"One Horse Open Sleigh" (1857).')
  };
  M.forEach(function (m) { if (F[m.id]) m.fonte = F[m.id]; if (!m.tipo) m.tipo = m.fonte ? m.fonte.tipo : ''; });

  // ---- peças novas ----
  function P(o) { o.tipo = o.fonte.tipo; M.push(o); }

  P({ id: 'london-bridge', titulo: 'London Bridge Is Falling Down', autor: 'Tradicional inglesa', nv: { v: 1, s: 1 },
    fonte: trad('Cantiga infantil inglesa, registada desde o séc. XVII.'),
    hist: 'Cantiga infantil inglesa muito antiga, com versões em muitos países.',
    dica: 'Quase só notas vizinhas. Repara na primeira frase: a colcheia ponteada pede um balanço curto-longo.',
    v: { tom: 'D', compasso: '4/4', unidade: '1/4', tempo: 90, corpo: 'A3/2 B/ A G | F G A2 | E F G2 | F G A2 | A3/2 B/ A G | F G A2 | E A F D |]' },
    s: { tom: 'C', compasso: '4/4', unidade: '1/4', tempo: 90, corpo: 'G3/2 A/ G F | E F G2 | D E F2 | E F G2 | G3/2 A/ G F | E F G2 | D G E C |]' } });

  P({ id: 'lightly-row', titulo: 'Hänschen klein (Lightly Row)', autor: 'Tradicional alemã', nv: { v: 1, s: 1 },
    fonte: trad('Canção infantil alemã do séc. XIX, ensinada em muitas escolas de música.'),
    hist: 'Canção infantil alemã sobre um rapazinho que sai a conhecer o mundo.',
    dica: 'As frases descem por graus conjuntos. Procura um som igual do princípio ao fim.',
    v: { tom: 'D', compasso: '4/4', unidade: '1/4', tempo: 90, corpo: 'A F F2 | G E E2 | D E F G | A A A2 | A F F2 | G E E2 | D F A A | D4 |]' },
    s: { tom: 'C', compasso: '4/4', unidade: '1/4', tempo: 90, corpo: 'G E E2 | F D D2 | C D E F | G G G2 | G E E2 | F D D2 | C E G G | C4 |]' } });

  P({ id: 'minueto-sol', titulo: 'Minueto em Sol (primeira parte)', autor: 'Christian Petzold (c. 1725)', nv: { v: 3, s: 3 },
    fonte: pd('Christian Petzold', '1677–1733', 'Petzold,_Christian', 'Do Caderno de Anna Magdalena Bach (c. 1725), BWV Anh. 114. Durante muito tempo foi atribuído a J. S. Bach.'),
    hist: 'Dança elegante em compasso de 3 tempos, do Caderno de Anna Magdalena Bach. Durante muito tempo atribuída a Bach, é hoje atribuída a Christian Petzold.',
    dica: 'Conta "1-2-3" com o primeiro tempo mais forte. As colcheias devem soar leves e regulares.',
    v: { tom: 'G', compasso: '3/4', unidade: '1/8', tempo: 100, corpo: 'd4 G A B c | d4 G2 G2 | e4 c d e f | g4 G2 G2 | c4 d c B A | B4 c B A G | A4 B A G F | G6 |]' },
    s: { tom: 'G', compasso: '3/4', unidade: '1/8', tempo: 100, corpo: 'd4 G A B c | d4 G2 G2 | e4 c d e f | g4 G2 G2 | c4 d c B A | B4 c B A G | A4 B A G F | G6 |]' } });

  P({ id: 'greensleeves', titulo: 'Greensleeves', autor: 'Tradicional inglesa (séc. XVI)', nv: { v: 3, s: 3 },
    fonte: trad('Registada em Londres em 1580 como "A New Courtly Sonnet of the Lady Greensleeves".'),
    hist: 'Balada inglesa do séc. XVI, registada em 1580. Conhece-se em todo o mundo e tem inúmeras versões.',
    dica: 'Em Lá menor, compasso de 3 tempos. Presta atenção ao Sol sustenido, que dá o carácter à segunda parte.',
    v: { tom: 'Am', compasso: '3/4', unidade: '1/8', tempo: 84, corpo: 'A2 | c4 d2 | e3 f e2 | d4 B2 | G3 A B2 | c4 A2 | A3 ^G A2 | B4 ^G2 | E4 A2 | c4 d2 | e3 f e2 | d4 B2 | G3 A B2 | c3 B A2 | ^G3 F ^G2 | A6 |]' },
    s: { tom: 'Am', compasso: '3/4', unidade: '1/8', tempo: 84, corpo: 'A2 | c4 d2 | e3 f e2 | d4 B2 | G3 A B2 | c4 A2 | A3 ^G A2 | B4 ^G2 | E4 A2 | c4 d2 | e3 f e2 | d4 B2 | G3 A B2 | c3 B A2 | ^G3 F ^G2 | A6 |]' } });

  P({ id: 'fur-elise', titulo: 'Para Elisa (tema principal)', autor: 'Ludwig van Beethoven (c. 1810)', nv: { v: 4, s: 4 },
    fonte: pd('Ludwig van Beethoven', '1770–1827', 'Beethoven,_Ludwig_van', 'Bagatela WoO 59, composta por volta de 1810 e publicada depois da morte do autor, em 1867. Aqui só a linha melódica da mão direita.'),
    hist: 'Uma das peças mais conhecidas do piano. Aqui está só a melodia do tema principal, adaptada para um instrumento de uma voz.',
    dica: 'As primeiras notas (Mi, Ré sustenido) são um trilo lento: toca-as muito leves e ligadas. Estuda devagar, a 60 bpm.',
    v: { tom: 'Am', compasso: '3/8', unidade: '1/16', tempo: 60, corpo: 'e ^d | e ^d e B d c | A2 z C E A | B2 z E ^G B | c2 z E e ^d | e ^d e B d c | A2 z C E A | B2 z E c B | A6 |]' },
    s: { tom: 'Am', compasso: '3/8', unidade: '1/16', tempo: 60, corpo: 'e ^d | e ^d e B d c | A2 z C E A | B2 z E ^G B | c2 z E e ^d | e ^d e B d c | A2 z C E A | B2 z E c B | A6 |]' } });

  // ---- exercícios gerados (escalas e arpejos) ----
  var L7 = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  var NOMEPT = { C: 'Dó', D: 'Ré', E: 'Mi', F: 'Fá', G: 'Sol', A: 'Lá', B: 'Si' };
  function nota(i, o, alt) {
    var l = L7[i % 7], oc = o + Math.floor(i / 7), s = oc <= 4 ? l : l.toLowerCase(), k;
    if (oc < 4) for (k = 0; k < 4 - oc; k++) s += ',';
    if (oc > 5) for (k = 0; k < oc - 5; k++) s += "'";
    return (alt || '') + s;
  }
  function bars(tokens, unitosPorCompasso) {
    var out = [], bar = [], soma = 0;
    tokens.forEach(function (t) {
      bar.push(t[0] + (t[1] > 1 ? t[1] : '')); soma += t[1];
      if (soma >= unitosPorCompasso) { out.push(bar.join(' ')); bar = []; soma = 0; }
    });
    if (bar.length) out.push(bar.join(' '));
    return out.join(' | ') + ' |]';
  }
  function escala(sc, oit) {
    var i0 = L7.indexOf(sc.l), oo = (oit === 2 && sc.o2) ? sc.o2 : sc.o, N = function (k) { return nota(i0 + k, oo, sc.m && k % 7 === 6 ? sc.s7 : ''); }, t = [], k;
    if (oit === 1) {
      for (k = 0; k <= 7; k++) t.push([N(k), 1]);
      for (k = 6; k >= 1; k--) t.push([N(k), 1]);
      t.push([N(0), 2]);
      return { unidade: '1/4', corpo: bars(t, 4) };
    }
    for (k = 0; k <= 13; k++) t.push([N(k), 1]);
    t.push([N(14), 2]);
    for (k = 13; k >= 1; k--) t.push([N(k), 1]);
    t.push([N(0), 3]);
    return { unidade: '1/8', corpo: bars(t, 8) };
  }
  function arpejo(sc, oit) {
    var i0 = L7.indexOf(sc.l), oo = (oit === 2 && sc.o2) ? sc.o2 : sc.o, N = function (k) { return nota(i0 + k, oo, ''); }, t;
    if (oit === 1) t = [[N(0), 1], [N(2), 1], [N(4), 1], [N(7), 1], [N(4), 1], [N(2), 1], [N(0), 2]];
    else t = [[N(0), 1], [N(2), 1], [N(4), 1], [N(7), 1], [N(9), 1], [N(11), 1], [N(14), 1], [N(11), 1], [N(9), 1], [N(7), 1], [N(4), 1], [N(2), 1], [N(0), 4]];
    return { unidade: '1/4', corpo: bars(t, 4) };
  }
  // k = armadura ABC; l = letra da tónica; o = oitava da tónica (4 = Dó central); m = menor harmónica; s7 = acidente da sensível
  var KV = [
    { id: 'G', nome: 'Sol maior', k: 'G', l: 'G', o: 3, nv: 2, d2: true }, { id: 'D', nome: 'Ré maior', k: 'D', l: 'D', o: 4, nv: 2, d2: true },
    { id: 'A', nome: 'Lá maior', k: 'A', l: 'A', o: 4, o2: 3, nv: 2, d2: true }, { id: 'C', nome: 'Dó maior', k: 'C', l: 'C', o: 4, nv: 3, d2: true },
    { id: 'F', nome: 'Fá maior', k: 'F', l: 'F', o: 4, nv: 3 }, { id: 'Bb', nome: 'Si bemol maior', k: 'Bb', l: 'B', o: 3, nv: 3 },
    { id: 'Em', nome: 'Mi menor (harmónica)', k: 'Em', l: 'E', o: 4, nv: 3, m: true, s7: '^' }, { id: 'Am', nome: 'Lá menor (harmónica)', k: 'Am', l: 'A', o: 4, nv: 3, m: true, s7: '^' },
    { id: 'Dm', nome: 'Ré menor (harmónica)', k: 'Dm', l: 'D', o: 4, nv: 3, m: true, s7: '^' }, { id: 'Gm', nome: 'Sol menor (harmónica)', k: 'Gm', l: 'G', o: 3, nv: 4, m: true, s7: '^' }
  ];
  var KS = [
    { id: 'C', nome: 'Dó maior', k: 'C', l: 'C', o: 4, nv: 2, d2: true }, { id: 'G', nome: 'Sol maior', k: 'G', l: 'G', o: 4, nv: 2 },
    { id: 'F', nome: 'Fá maior', k: 'F', l: 'F', o: 4, nv: 2 }, { id: 'D', nome: 'Ré maior', k: 'D', l: 'D', o: 4, nv: 3 },
    { id: 'Bb', nome: 'Si bemol maior', k: 'Bb', l: 'B', o: 4, nv: 3 }, { id: 'Eb', nome: 'Mi bemol maior', k: 'Eb', l: 'E', o: 4, nv: 3 },
    { id: 'Am', nome: 'Lá menor (harmónica)', k: 'Am', l: 'A', o: 4, nv: 3, m: true, s7: '^' }, { id: 'Em', nome: 'Mi menor (harmónica)', k: 'Em', l: 'E', o: 4, nv: 3, m: true, s7: '^' },
    { id: 'Dm', nome: 'Ré menor (harmónica)', k: 'Dm', l: 'D', o: 4, nv: 4, m: true, s7: '^' }, { id: 'Gm', nome: 'Sol menor (harmónica)', k: 'Gm', l: 'G', o: 4, nv: 4, m: true, s7: '^' }
  ];
  function nomeTonica(sc) { return sc.nome.split(' (')[0]; }
  function gera(inst, lista) {
    lista.forEach(function (sc) {
      var kk = inst === 'v' ? 'violino' : 'saxofone';
      function junta(id, titulo, nv, dados, hist, dica) {
        var e = { id: id, titulo: titulo, autor: 'Exercício original do Notas de Ouro', nv: {}, fonte: ORIG, tipo: 'exercicio', hist: hist, dica: dica };
        e.nv[inst] = nv; e[inst] = { tom: sc.k, compasso: '4/4', unidade: dados.unidade, tempo: 60, corpo: dados.corpo };
        M.push(e);
      }
      var tipoEsc = sc.m ? 'A escala menor harmónica tem a sétima nota subida meio-tom (a "sensível"), que cria a vontade de chegar à tónica.' : 'Uma escala maior segue sempre o mesmo desenho de tons e meios-tons: 2-2-1-2-2-2-1.';
      junta('esc-' + inst + '-' + sc.id + '-1', 'Escala de ' + sc.nome + ' (1 oitava)', sc.nv, escala(sc, 1), tipoEsc,
        'Começa a 60 bpm, com som cheio e igual em todas as notas. Só aumentas a velocidade quando a afinação estiver certa (usa o afinador).');
      if (sc.d2) junta('esc-' + inst + '-' + sc.id + '-2', 'Escala de ' + sc.nome + ' (2 oitavas)', sc.nv + 1, escala(sc, 2), tipoEsc,
        'Em colcheias. Respira ou muda de arco nos sítios que combinares com o teu professor, sem cortar o ritmo.');
      junta('arp-' + inst + '-' + sc.id, 'Arpejo de ' + nomeTonica(sc), sc.nv, arpejo(sc, sc.d2 ? 2 : 1),
        'Um arpejo toca as notas do acorde (1.ª, 3.ª, 5.ª e oitava) uma a uma. É a base da harmonia e da improvisação.',
        'Canta mentalmente cada nota antes de a tocar. Os saltos pedem ouvido atento: confirma com o afinador.');
    });
  }
  gera('v', KV); gera('s', KS);

  // ---- ritmo e som (originais) ----
  function R(id, titulo, nv, hist, dica, vc, sc, comp) {
    M.push({ id: id, titulo: titulo, autor: 'Exercício original do Notas de Ouro', nv: { v: nv, s: nv }, fonte: ORIG, tipo: 'exercicio', hist: hist, dica: dica,
      v: { tom: 'C', compasso: comp || '4/4', unidade: '1/4', tempo: 70, corpo: vc }, s: { tom: 'C', compasso: comp || '4/4', unidade: '1/4', tempo: 70, corpo: sc } });
  }
  R('rit-1', 'Ritmo 1: semínimas e mínimas', 1, 'Um só som repetido, para ouvires e contares só a duração.', 'Bate o pé em cada tempo e conta 1-2-3-4 em voz alta. No violino usa a corda Lá solta.',
    'A A A A | A2 A2 | A4 | A A A2 |]', 'G G G G | G2 G2 | G4 | G G G2 |]');
  R('rit-2', 'Ritmo 2: colcheias', 1, 'Duas notas em cada tempo.', 'Diz "1-e 2-e 3-e 4-e". As colcheias têm de ser todas iguais.',
    'A/A/ A/A/ A/A/ A/A/ | A A A2 | A/A/A/A/ A2 | A4 |]', 'G/G/ G/G/ G/G/ G/G/ | G G G2 | G/G/G/G/ G2 | G4 |]');
  R('rit-3', 'Ritmo 3: ponto e colcheia', 2, 'A figura "longa-curta": uma nota com ponto seguida de uma colcheia.', 'A nota com ponto dura um tempo e meio. Diz "1 (e) 2 (e)", sentindo o balanço.',
    'A3/2 A/ A A | A3/2 A/ A2 | A A3/2 A/ A A | A4 |]', 'G3/2 G/ G G | G3/2 G/ G2 | G G3/2 G/ G G | G4 |]');
  R('rit-4', 'Ritmo 4: valsa em 3 tempos', 2, 'Compasso de três tempos, o da valsa e do minueto.', 'O primeiro tempo é o mais forte: "UM-dois-três".',
    'A A A | A2 A | A3 | A A A | A2 z | A3 |]', 'G G G | G2 G | G3 | G G G | G2 z | G3 |]', '3/4');
  M.push({ id: 'som-longo-v', titulo: 'Arcos longos nas cordas soltas', autor: 'Exercício original do Notas de Ouro', nv: { v: 1 }, fonte: ORIG, tipo: 'exercicio',
    hist: 'As quatro cordas soltas, uma nota por compasso.', dica: 'Arco inteiro, do talão à ponta, com som liso e sem apertar. Ouve se a nota é a mesma do princípio ao fim.',
    v: { tom: 'C', compasso: '4/4', unidade: '1/4', tempo: 60, corpo: 'G,4 | D4 | A4 | e4 | A4 | D4 | G,4 |]' } });
  M.push({ id: 'som-longo-s', titulo: 'Notas longas (respiração e som)', autor: 'Exercício original do Notas de Ouro', nv: { s: 1 }, fonte: ORIG, tipo: 'exercicio',
    hist: 'Notas longas em graus conjuntos, para trabalhar a respiração e a estabilidade do som.', dica: 'Respira fundo pela barriga e sopra uma coluna de ar constante. Mantém a embocadura firme e relaxada.',
    s: { tom: 'C', compasso: '4/4', unidade: '1/4', tempo: 60, corpo: 'C4 | D4 | E4 | F4 | G4 | F4 | E4 | D4 | C4 |]' } });

  // ---- regra: sem fonte, não se mostra ----
  window.MUSICAS = M.filter(function (m) { return m.fonte && m.fonte.estado; });
  window.NDO_IMSLP = IMSLP;
})();

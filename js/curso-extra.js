/* Acrescenta imagens às lições que só tinham texto (violino, saxofone e teoria). */
(function () {
  'use strict';
  var C = window.CURSO; if (!C) return;
  var INK = '#3A2412', GOLD = '#D9A93F', RED = '#B23A1C', GRN = '#2F7A44';
  function svg(w, h, g, d) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="' + d + '" font-family="Inter,Arial,sans-serif" font-size="13" fill="' + INK + '">' + g + '</svg>'; }
  function figPulso() {
    var g = '', i;
    for (i = 0; i < 8; i++) {
      var x = 30 + i * 46, f = i % 4 === 0;
      g += '<circle cx="' + x + '" cy="60" r="' + (f ? 20 : 14) + '" fill="' + (f ? GOLD : '#fffdf6') + '" stroke="' + INK + '" stroke-width="2.4"/><text x="' + x + '" y="' + (f ? 66 : 65) + '" text-anchor="middle" font-weight="700" font-size="' + (f ? 17 : 14) + '">' + (i % 4 + 1) + '</text>';
      g += '<text x="' + x + '" y="108" text-anchor="middle" font-size="11" fill="#6B5646">tempo</text>';
    }
    g += '<text x="190" y="22" text-anchor="middle" font-weight="700">Uma batida em cada círculo, sempre ao mesmo ritmo</text><text x="190" y="140" text-anchor="middle" font-size="12" fill="' + RED + '">O 1 é mais forte: é o começo de cada grupo de 4</text>';
    return svg(390, 152, g, 'Oito palmas seguidas, numeradas de 1 a 4 duas vezes; a primeira de cada grupo é mais forte');
  }
  function figAfinador() {
    var g = '<path d="M40 140 A140 140 0 0 1 340 140" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    g += '<path d="M165 25 A140 140 0 0 1 215 25" fill="none" stroke="' + GRN + '" stroke-width="12"/>';
    [['baixo', 60, 120], ['afinado', 190, 40], ['alto', 320, 120]].forEach(function (t) { g += '<text x="' + t[1] + '" y="' + t[2] + '" text-anchor="middle" font-weight="700" fill="' + (t[0] === 'afinado' ? GRN : RED) + '">' + t[0] + '</text>'; });
    g += '<line x1="190" y1="140" x2="190" y2="48" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><circle cx="190" cy="140" r="9" fill="' + INK + '"/>';
    g += '<text x="190" y="170" text-anchor="middle" font-size="12">Agulha ao meio: afinado. À esquerda: nota baixa (puxa a boquilha). À direita: nota alta (empurra).</text>';
    return svg(380, 184, g, 'Afinador: agulha ao centro significa afinado, à esquerda baixo, à direita alto');
  }
  function formas() {
    var rows = [['Binária (AB)', 'AB'], ['Ternária (ABA)', 'ABA'], ['Rondó (ABACA)', 'ABACA']], cor = { A: '#F0CD7E', B: '#E3A94B', C: '#D98E5B' };
    return '<div class="simg" style="grid-template-columns:1fr">' + rows.map(function (r) {
      return '<div class="sim" style="align-items:stretch"><b>' + r[0] + '</b><div style="display:flex;gap:4px">' + r[1].split('').map(function (l) { return '<div style="flex:1;background:' + cor[l] + ';border:2px solid #3A2412;border-radius:8px;padding:10px 0;text-align:center;font-weight:700;color:#2B1B12">' + l + '</div>'; }).join('') + '</div></div>';
    }).join('') + '</div>';
  }
  var X = window.NDO_FIG_X = window.NDO_FIG_X || {}; X.pulsofig = figPulso; X.afinadorfig = figAfinador;
  function F(n, leg) { return { t: 'fig', n: n, leg: leg }; }
  function acha(id) { var ks = ['partituras', 'teoria', 'violino', 'saxofone']; for (var k = 0; k < ks.length; k++) { var a = C[ks[k]] || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; } return null; }
  function poe(id, blocos) { var l = acha(id); if (l) { var at = Math.min(1, l.corpo.length); Array.prototype.splice.apply(l.corpo, [at, 0].concat(blocos)); } }
  function fim(id, txt) { var l = acha(id); if (l) l.corpo.push({ t: 'dica', x: '<b>Em resumo:</b> ' + txt }); }
  fim('ler-0-0', 'a <b>nota</b> é um som; a <b>pauta</b> são 5 linhas; a <b>clave</b> diz como ler; o <b>compasso</b> agrupa os tempos (por exemplo, 4 tempos).');
  fim('ler-0-1', 'há 7 notas: <b>Dó Ré Mi Fá Sol Lá Si</b>. Depois do Si volta o Dó, mais agudo (uma <b>oitava</b>).');
  fim('ler-0-2', 'a pauta tem <b>5 linhas</b> e <b>4 espaços</b>, contados de <b>baixo para cima</b>.');
  fim('ler-0-3', 'a clave de Sol enrola-se na 2.ª linha (Sol). Linhas: <b>Mi Sol Si Ré Fá</b>. Espaços: <b>Fá Lá Dó Mi</b>.');
  fim('ler-0-4', 'a <b>posição</b> diz qual é a nota; a <b>forma</b> diz quantos tempos dura: semibreve <b>4</b>, mínima <b>2</b>, semínima <b>1</b>, colcheia <b>½</b>, semicolcheia <b>¼</b>.');
  fim('ler-0-5', '<b>4/4</b> = 4 tempos por compasso; <b>3/4</b> = 3 tempos; <b>2/4</b> = 2 tempos.');
  fim('ler-1-1', 'a clave de Fá é para sons graves; linhas: <b>Sol Si Ré Fá Lá</b>.');
  fim('ler-1-3', 'cada nota tem uma pausa com a mesma duração: o silêncio também se conta.');
  fim('ler-1-4', '<b>♯</b> sobe meio-tom, <b>♭</b> desce meio-tom, <b>♮</b> volta ao normal.');
  poe('vio-0-1', [F('violino', 'As partes do violino.'), F('arco', 'O arco e as suas partes.')]);
  poe('vio-0-2', [F('postura', 'Em pé, com o violino no ombro.'), F('pegada', 'Como pegar no arco.'), F('animarco', 'Treina o arco devagar, a acompanhar o desenho.')]);
  poe('sax-0-1', [F('sax', 'As partes do saxofone.'), F('embocadura', 'Boquilha e palheta.')]);
  poe('sax-0-2', [F('montagem', 'Como montar o saxofone.'), F('respira', 'Respira fundo, para a barriga.')]);
  poe('vio-4-1', [F('braco', 'O braço do violino e o movimento do vibrato.')]);
  poe('vio-4-2', [F('braco', 'As posições sobem pelo braço, em direção ao corpo do violino.')]);
  poe('vio-4-3', [F('contacto', 'Toca de leve na corda, sem a carregar.')]);
  poe('vio-5-1', [F('arcadas', 'Diferentes arcadas.')]);
  poe('sax-3-3', [F('embocadura', 'O vibrato faz-se com a mandíbula, na boquilha.')]);
  poe('sax-2-7', [F('afinadorfig', 'Como ler o afinador.'), { t: 'link', a: '#tuner', x: 'Abrir o afinador' }]);
  poe('teo-0-1', [F('pulsofig', 'A pulsação: batidas certinhas, todas iguais.')]);
  poe('teo-4-5', [{ t: 'html', x: formas() }]);
  poe('teo-5-3', [{ t: 'sim', x: [['[GBd]2 [CEG]2', 'V–I', 'cadência perfeita: fim'], ['[CEG]2 [GBd]2', 'I–V', 'meia cadência: pergunta']] }]);
  poe('vio-5-2', [{ t: 'abc', s: { titulo: 'Duas vozes ao mesmo tempo', tom: 'C', compasso: '4/4', unidade: '1/4', tempo: 70, corpo: 'V:1\nc d e f | g4 |]\nV:2\nC2 E2 | [CG]4 |]' }, leg: 'O violino toca duas linhas ao mesmo tempo: a de cima (melodia) e a de baixo.' }]);
})();

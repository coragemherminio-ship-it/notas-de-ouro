/* Teclado de piano desenhado em código (SVG): nítido em qualquer ecrã, toca ao carregar, mostra o nome das notas,
   marca teclas, numera dedos e anima sequências (escalas, acordes). Sons do piano: FluidR3_GM (CC BY 3.0). */
(function () {
  'use strict';
  var BRANCA = { 0: 1, 2: 1, 4: 1, 5: 1, 7: 1, 9: 1, 11: 1 };
  var W = 28, H = 118, BW = 17, BH = 72;
  var NOMES = {
    pt: ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'], en: ['C', 'D', 'E', 'F', 'G', 'A', 'B'], fr: ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'],
    es: ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'], it: ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'], ru: ['до', 'ре', 'ми', 'фа', 'соль', 'ля', 'си'],
    de: ['C', 'D', 'E', 'F', 'G', 'A', 'H'], zh: ['C', 'D', 'E', 'F', 'G', 'A', 'B']
  };
  var IDX = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 };
  function lg() { var l = (window.NDO_I18N && window.NDO_I18N.lang) || 'pt'; return NOMES[l] ? l : 'pt'; }
  function branca(m) { return !!BRANCA[((m % 12) + 12) % 12]; }
  // nome da nota: brancas pelo nome; pretas em sustenido (ou bemol se pedido)
  function nome(m, bemol) {
    var pc = ((m % 12) + 12) % 12, N = NOMES[lg()];
    if (BRANCA[pc]) return N[IDX[pc]];
    return bemol ? N[IDX[pc + 1]] + '♭' : N[IDX[pc - 1]] + '♯';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* opções: de, ate (MIDI; 60 = Dó central), nomes ('brancas' | 'todas' | 'nenhum'), bemois, marca ([midi] ou {midi: 'b'}),
     dedos ({midi: n}), c4 (legenda "Dó central"), oitavas (legenda do Dó de cada oitava), seq ([midi...]) e ms (botão "Ouvir e ver"), leg */
  function html(o) {
    o = o || {};
    var de = o.de == null ? 60 : o.de, ate = o.ate == null ? 72 : o.ate, m, i;
    while (!branca(de)) de--; while (!branca(ate)) ate++;
    var bs = []; for (m = de; m <= ate; m++) if (branca(m)) bs.push(m);
    var n = bs.length, w = n * W, extra = (o.c4 || o.oitavas) ? 16 : 0;
    var marca = {}; if (o.marca) { if (Array.isArray(o.marca)) o.marca.forEach(function (x) { marca[x] = 'a'; }); else marca = o.marca; }
    var dedos = o.dedos || {}, nomes = o.nomes || 'brancas';
    var g = '', gp = '', xs = {};
    bs.forEach(function (mm, k) { xs[mm] = k * W; });
    bs.forEach(function (mm) {
      var x = xs[mm], mk = marca[mm];
      g += '<g class="k w' + (mk ? ' mk-' + mk : '') + '" data-n="' + mm + '" tabindex="0" role="button" aria-label="' + esc(nome(mm)) + '">' +
        '<rect x="' + (x + 0.5) + '" y="0.5" width="' + (W - 1) + '" height="' + (H - 1) + '" rx="3"/>';
      if (nomes !== 'nenhum') g += '<text x="' + (x + W / 2) + '" y="' + (H - 8) + '" text-anchor="middle" data-i18n-skip>' + esc(nome(mm)) + '</text>';
      if (dedos[mm]) g += '<circle cx="' + (x + W / 2) + '" cy="' + (H - 34) + '" r="9" class="dd"/><text x="' + (x + W / 2) + '" y="' + (H - 30) + '" text-anchor="middle" class="dn">' + dedos[mm] + '</text>';
      g += '</g>';
      if (o.c4 && mm === 60) g += '<text x="' + (x + W / 2) + '" y="' + (H + 12) + '" text-anchor="middle" class="lg" data-i18n-skip>▲ ' + (lg() === 'pt' ? 'Dó central' : 'C4') + '</text>';
      else if (o.oitavas && mm % 12 === 0) g += '<text x="' + (x + W / 2) + '" y="' + (H + 12) + '" text-anchor="middle" class="lg" data-i18n-skip>' + esc(nome(mm)) + (Math.floor(mm / 12) - 1) + '</text>';
    });
    for (m = de; m < ate; m++) {
      if (branca(m)) continue;
      var x0 = xs[m - 1] + W - BW / 2, mk2 = marca[m];
      gp += '<g class="k b' + (mk2 ? ' mk-' + mk2 : '') + '" data-n="' + m + '" tabindex="0" role="button" aria-label="' + esc(nome(m) + ' / ' + nome(m, true)) + '">' +
        '<rect x="' + x0 + '" y="0" width="' + BW + '" height="' + BH + '" rx="2.5"/>';
      if (nomes === 'todas') gp += '<text x="' + (x0 + BW / 2) + '" y="' + (BH - 7) + '" text-anchor="middle" class="bn" data-i18n-skip>' + esc(nome(m, o.bemois)) + '</text>';
      if (dedos[m]) gp += '<circle cx="' + (x0 + BW / 2) + '" cy="' + (BH - 20) + '" r="7.5" class="dd"/><text x="' + (x0 + BW / 2) + '" y="' + (BH - 17) + '" text-anchor="middle" class="dn">' + dedos[m] + '</text>';
      gp += '</g>';
    }
    var svg = '<svg class="tcl" viewBox="0 0 ' + w + ' ' + (H + extra) + '" width="100%" style="max-width:' + Math.max(260, w * 1.9) + 'px" role="group" aria-label="Teclado de piano">' + g + gp + '</svg>';
    var btn = o.seq ? '<div style="text-align:center;margin-top:8px"><button type="button" class="btn gold tcl-anim" data-seq="' + o.seq.map(function (x) { return Array.isArray(x) ? x.join('+') : x; }).join(',') + '" data-ms="' + (o.ms || 650) + '">▶ Ouvir e ver</button></div>' : '';
    return '<figure class="fig tcw">' + svg + btn + (o.leg ? '<figcaption>' + o.leg + '</figcaption>' : '') + '</figure>';
  }

  // ---- som e animação ----
  function toca(m, seg) { try { window.Som.tocar('piano', m, seg || 2.6); } catch (e) {} }
  function acende(el, ms) { el.classList.add('on'); setTimeout(function () { el.classList.remove('on'); }, ms || 380); }
  function tecla(svg, m) { return svg.querySelector('.k[data-n="' + m + '"]'); }

  document.addEventListener('pointerdown', function (e) {
    var k = e.target.closest && e.target.closest('.tcl .k'); if (!k) return;
    if (k.closest('.vi-wrap')) return;
    acende(k); toca(+k.getAttribute("data-n"));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var k = e.target.closest && e.target.closest('.tcl .k'); if (!k) return;
    e.preventDefault(); acende(k); toca(+k.getAttribute("data-n"));
  });
  var tm = null;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.tcl-anim'); if (!b) return;
    var fig = b.closest('.tcw'), svg = fig && fig.querySelector('.tcl'); if (!svg) return;
    if (tm) { clearTimeout(tm); tm = null; b.textContent = '▶ Ouvir e ver'; return; }
    var seq = b.getAttribute('data-seq').split(',').map(function (x) { return x.split('+').map(Number); }), ms = +b.getAttribute('data-ms') || 650, i = 0;
    b.textContent = '■ Parar';
    (function passo() {
      if (!document.body.contains(svg) || i >= seq.length) { tm = null; b.textContent = '▶ Ouvir e ver'; return; }
      seq[i++].forEach(function (m) { var k = tecla(svg, m); if (m > 0) { if (k) acende(k, ms * 0.9); toca(m, 2.4); } });
      tm = setTimeout(passo, ms);
    })();
  });
  window.addEventListener('hashchange', function () { if (tm) { clearTimeout(tm); tm = null; } });

  window.NDO_TECLADO = { html: html, nome: nome, branca: branca, tocar: toca };
})();

/* Braço da viola (guitarra clássica) e diagramas de acordes, desenhados em código (SVG), com som real. */
(function () {
  'use strict';
  var ABERTAS = [40, 45, 50, 55, 59, 64];            // 6.ª a 1.ª corda: Mi Lá Ré Sol Si Mi
  var NOMES = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'];
  var NOMES_EN = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  function lg() { return (window.NDO_I18N && window.NDO_I18N.lang) || 'pt'; }
  function nome(m) { var t = (lg() === 'pt' || lg() === 'fr' || lg() === 'es' || lg() === 'it') ? NOMES : NOMES_EN; return t[((m % 12) + 12) % 12]; }
  function toca(m, seg) { try { window.Som.tocar('viola', m, seg || 2.6); } catch (e) {} }

  /* opções: de, ate (trastes, 0 = corda ao ar), nomes (true: nome da nota em cada ponto), marca ([[corda,traste]], corda 6..1),
     dedos ({ 'corda-traste': n }), seq ([[corda,traste]...]) e leg */
  function html(o) {
    o = o || {};
    var de = o.de || 0, ate = o.ate == null ? 5 : o.ate, nf = ate - de + 1, i, j;
    var W = 40, X0 = 34, Y0 = 16, DY = 22, H = Y0 * 2 + DY * 5, w = X0 + nf * W + 8;
    var marca = {}; (o.marca || []).forEach(function (p) { marca[p[0] + '-' + p[1]] = 1; });
    var dedos = o.dedos || {};
    var g = '<rect x="' + X0 + '" y="' + (Y0 - 4) + '" width="' + (nf * W) + '" height="' + (DY * 5 + 8) + '" rx="3" class="bd"/>';
    // trastes
    for (i = 0; i <= nf; i++) g += '<line x1="' + (X0 + i * W) + '" y1="' + (Y0 - 4) + '" x2="' + (X0 + i * W) + '" y2="' + (Y0 + DY * 5 + 4) + '" class="' + (i === 0 && de === 0 ? 'nut' : 'fr') + '"/>';
    // pontos de referência (3, 5, 7, 9, 12)
    for (i = 0; i < nf; i++) { var t = de + i; if ([3, 5, 7, 9, 12].indexOf(t) >= 0) g += '<circle cx="' + (X0 + i * W + W / 2) + '" cy="' + (Y0 + DY * 2.5) + '" r="3" class="inl"/>'; }
    // cordas: 1.ª em cima, 6.ª em baixo
    for (j = 0; j < 6; j++) { var cord = j + 1, y = Y0 + j * DY; g += '<line x1="' + X0 + '" y1="' + y + '" x2="' + (X0 + nf * W) + '" y2="' + y + '" class="st" style="stroke-width:' + (0.8 + j * 0.28) + '"/><text x="' + (X0 - 14) + '" y="' + (y + 3.5) + '" text-anchor="middle" class="cn">' + cord + '</text>'; }
    // numeração dos trastes
    for (i = 0; i < nf; i++) g += '<text x="' + (X0 + i * W + W / 2) + '" y="' + (H + 11) + '" text-anchor="middle" class="tn2">' + (de + i) + '</text>';
    // zonas clicáveis e pontos
    for (j = 0; j < 6; j++) for (i = 0; i < nf; i++) {
      var tr = de + i, c = j + 1, midi = ABERTAS[6 - c] + tr, cx = X0 + i * W + W / 2, cy = Y0 + j * DY, mk = marca[c + '-' + tr];
      g += '<g class="k" data-n="' + midi + '" tabindex="0" role="button" aria-label="' + (j + 1) + 'ª corda, traste ' + tr + ': ' + nome(midi) + '"><rect x="' + (X0 + i * W) + '" y="' + (cy - DY / 2) + '" width="' + W + '" height="' + DY + '" fill="transparent"/>' +
        (mk ? '<circle cx="' + cx + '" cy="' + cy + '" r="8.5" class="pt2"/><text x="' + cx + '" y="' + (cy + 3.2) + '" text-anchor="middle" class="pn" data-i18n-skip>' + (dedos[(j + 1) + '-' + tr] || (o.nomes ? nome(midi) : '')) + '</text>' : '') + '</g>';
    }
    var svg = '<svg class="bcl" viewBox="0 0 ' + w + ' ' + (H + 16) + '" width="100%" style="max-width:' + Math.max(300, w * 1.7) + 'px" role="group" aria-label="Braço da viola">' + g + '</svg>';
    var btn = o.seq ? '<div style="text-align:center;margin-top:8px"><button type="button" class="btn gold bcl-anim" data-seq="' + o.seq.map(function (p) { return p.join('-'); }).join(',') + '" data-ms="' + (o.ms || 600) + '">▶ Ouvir e ver</button></div>' : '';
    return '<figure class="fig bcw">' + svg + btn + (o.leg ? '<figcaption>' + o.leg + '</figcaption>' : '') + '</figure>';
  }

  /* diagrama de acorde: frets = [6.ª,5.ª,4.ª,3.ª,2.ª,1.ª]: -1 = não tocar, 0 = ao ar, n = traste; dedos = mesmo formato */
  function acorde(nomeA, frets, dedos, base) {
    base = base || 1;
    var W = 17, DY = 17, X0 = 18, Y0 = 26, w = X0 * 2 + W * 5, n = 4, H = Y0 + DY * n + 8, i, g = '';
    g += '<text x="' + (w / 2) + '" y="12" text-anchor="middle" class="an" data-i18n-skip>' + nomeA + '</text>';
    for (i = 0; i < 6; i++) g += '<line x1="' + (X0 + i * W) + '" y1="' + Y0 + '" x2="' + (X0 + i * W) + '" y2="' + (Y0 + DY * n) + '" class="st2"/>';
    for (i = 0; i <= n; i++) g += '<line x1="' + X0 + '" y1="' + (Y0 + i * DY) + '" x2="' + (X0 + 5 * W) + '" y2="' + (Y0 + i * DY) + '" class="' + (i === 0 && base === 1 ? 'nut' : 'fr') + '"/>';
    if (base > 1) g += '<text x="' + (X0 + 5 * W + 4) + '" y="' + (Y0 + DY * 0.7) + '" class="tn2">' + base + 'ª</text>';
    frets.forEach(function (f, k) {
      var x = X0 + k * W;
      if (f < 0) g += '<text x="' + x + '" y="' + (Y0 - 5) + '" text-anchor="middle" class="xo">×</text>';
      else if (f === 0) g += '<circle cx="' + x + '" cy="' + (Y0 - 8) + '" r="3.4" class="oo"/>';
      else { var cy = Y0 + (f - base + 0.5) * DY; g += '<circle cx="' + x + '" cy="' + cy + '" r="6.6" class="pt2"/>' + ((dedos && dedos[k]) ? '<text x="' + x + '" y="' + (cy + 3.2) + '" text-anchor="middle" class="pn">' + dedos[k] + '</text>' : ''); }
    });
    var notas = frets.map(function (f, k) { return f < 0 ? null : ABERTAS[k] + f; }).filter(function (x) { return x != null; });
    return '<button type="button" class="acd" data-ac="' + notas.join(',') + '" aria-label="Acorde de ' + nomeA + '"><svg viewBox="0 0 ' + w + ' ' + H + '" width="100%" role="img" aria-label="' + nomeA + '">' + g + '</svg></button>';
  }
  function acordes(lista, leg) {
    return '<figure class="fig acw"><div class="acg">' + lista.map(function (a) { return acorde(a[0], a[1], a[2], a[3]); }).join('') + '</div>' + (leg ? '<figcaption>' + leg + '</figcaption>' : '') + '</figure>';
  }

  document.addEventListener('pointerdown', function (e) {
    var k = e.target.closest && e.target.closest('.bcl .k');
    if (k) { k.classList.add('on'); setTimeout(function () { k.classList.remove('on'); }, 300); toca(+k.getAttribute('data-n')); return; }
    var a = e.target.closest && e.target.closest('.acd:not(.gpd)');
    if (a) { a.classList.add('on'); setTimeout(function () { a.classList.remove('on'); }, 700); a.getAttribute('data-ac').split(',').forEach(function (m, i) { setTimeout(function () { toca(+m, 3); }, i * 60); }); }
  });
  var tm = null;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.bcl-anim'); if (!b) return;
    var fig = b.closest('.bcw'), svg = fig && fig.querySelector('.bcl'); if (!svg) return;
    if (tm) { clearTimeout(tm); tm = null; b.textContent = '▶ Ouvir e ver'; return; }
    var seq = b.getAttribute('data-seq').split(','), ms = +b.getAttribute('data-ms') || 600, i = 0;
    b.textContent = '■ Parar';
    (function passo() {
      if (!document.body.contains(svg) || i >= seq.length) { tm = null; b.textContent = '▶ Ouvir e ver'; return; }
      var p = seq[i++].split('-'), c = +p[0], t = +p[1], midi = ABERTAS[c === 1 ? 5 : 6 - c] + t;
      var k = svg.querySelector('.k[data-n="' + midi + '"]');
      // procura a zona certa pela corda: a linha é a (c-1)-ésima
      var gs = svg.querySelectorAll('.k'), nf = gs.length / 6;
      var alvo = gs[(c - 1) * nf + (t - (+svg.querySelector('.tn2').textContent))];
      if (alvo) { alvo.classList.add('on'); setTimeout(function () { alvo.classList.remove('on'); }, ms * 0.9); }
      toca(midi, 2.4); tm = setTimeout(passo, ms);
    })();
  });
  window.addEventListener('hashchange', function () { if (tm) { clearTimeout(tm); tm = null; } });


  /* imagem com pontos numerados + legenda: b = { f, alt, pts: [[x%, y%, nome, descrição]] } */
  function partes(b) {
    var id = 'pt' + Math.floor(Math.random() * 1e6);
    var pts = b.pts.map(function (p, i) { return '<button type="button" class="pt" data-p="' + id + '-' + i + '" style="left:' + p[0] + '%;top:' + p[1] + '%" aria-label="' + p[2].replace(/"/g, '') + '">' + (i + 1) + '</button>'; }).join('');
    var lst = b.pts.map(function (p, i) { return '<li data-p="' + id + '-' + i + '"><span class="n">' + (i + 1) + '</span><span><b>' + p[2] + '</b><span class="d">' + p[3] + '</span></span></li>'; }).join('');
    return '<figure class="fig"><div class="pts"><img src="' + b.f + '" alt="' + (b.alt || '').replace(/"/g, '') + '" loading="lazy">' + pts + '</div>' +
      '<figcaption>' + (b.leg || 'Toca num número ou numa parte da lista para a destacares.') + '</figcaption><ul class="ptl">' + lst + '</ul></figure>';
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-p]'); if (!t) return;
    var id = t.getAttribute('data-p'), fig = t.closest('figure'); if (!fig) return;
    var was = t.classList.contains('on');
    Array.prototype.forEach.call(fig.querySelectorAll('[data-p]'), function (x) { x.classList.remove('on'); });
    if (!was) Array.prototype.forEach.call(fig.querySelectorAll('[data-p="' + id + '"]'), function (x) { x.classList.add('on'); });
  });
  window.NDO_BRACO = { html: html, acorde: acorde, acordes: acordes, abertas: ABERTAS };
  window.NDO_PARTESIMG = partes;
})();

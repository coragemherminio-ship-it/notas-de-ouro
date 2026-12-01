/* Instrumentos virtuais (sem login): piano completo, viola, violino e saxofone, com som real (FluidR3_GM, CC BY 3.0). */
(function () {
  'use strict';
  var NOMES = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'];
  var NB = ['Dó', 'Ré♭', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Sol♭', 'Sol', 'Lá♭', 'Lá', 'Si♭', 'Si'];
  function nb(m) { return NB[((m % 12) + 12) % 12]; }
  function nm(m) { return NOMES[((m % 12) + 12) % 12]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function toca(voz, m, s) { try { window.Som.tocar(voz, m, s || 2.4); } catch (e) {} }
  function saxVoz() { try { return JSON.parse(localStorage.getItem('sax')) === 'tenor' ? 'tenor' : 'alto'; } catch (e) { return 'alto'; } }
  var TR = { alto: -9, tenor: -14 };
  function cartao(titulo, intro, corpo, nota) {
    return '<section class="card vi"><h3>' + titulo + '</h3><p class="muted small" style="margin:0 0 8px">' + intro + '</p>' + corpo + (nota ? '<p class="small muted" style="margin:8px 0 0">' + nota + '</p>' : '') + '</section>';
  }

  /* ---------- piano: 88 teclas, desliza para os lados ---------- */
  function piano() {
    var T = window.NDO_TECLADO; if (!T) return '';
    var de = 21, ate = 108, brancas = 0, m;
    for (m = de; m <= ate; m++) if (T.branca(m)) brancas++;
    var s = T.html({ de: de, ate: ate, nomes: 'todas', oitavas: true });
    s = s.replace(/width="100%" style="max-width:[0-9.]+px"/, 'style="width:' + (brancas * 46) + 'px;max-width:none;display:block"');
    return cartao('Piano virtual', 'O teclado completo, com 88 teclas. Toca nas teclas para ouvir e desliza para os lados para ir dos graves aos agudos.',
      '<div class="vi-go"><button type="button" class="btn ghost sm" data-vgo="33">Graves</button><button type="button" class="btn ghost sm" data-vgo="60">Dó central</button><button type="button" class="btn ghost sm" data-vgo="84">Agudos</button></div>' +
      '<div class="vi-wrap" data-vc="60">' + s + '</div>', 'As teclas pretas têm dois nomes: o sustenido (♯) é a nota da esquerda mais um meio-tom.');
  }

  /* ---------- viola: braço completo + acordes ---------- */
  var ACORDES = [['Mi menor', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0]], ['Lá menor', [-1, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0]], ['Dó', [-1, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0]],
    ['Sol', [3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3]], ['Ré', [-1, -1, 0, 2, 3, 2], [0, 0, 0, 1, 3, 2]], ['Mi', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0]]];
  function viola() {
    var B = window.NDO_BRACO; if (!B) return '';
    var s = B.html({ de: 0, ate: 12, nomes: true, leg: '' });
    return cartao('Viola virtual', 'O braço da viola até ao 12.º traste. Cada ponto é uma nota: toca para ouvir. As cordas estão numeradas à esquerda (1.ª = a mais fina). Desliza para os lados para ver mais trastes.',
      '<button type="button" class="btn gold sm" data-vstrum="1">▶ Tocar as 6 cordas ao ar</button><div class="vi-wrap vi-b">' + s + '</div>' +
      '<h4 style="margin:12px 0 4px">Acordes para experimentar</h4>' + B.acordes(ACORDES, 'Carrega num acorde para o ouvir, nota a nota.'));
  }

  /* ---------- violino: 4 cordas, sem trastes ---------- */
  var VC = [['Mi', 76, 28], ['Lá', 69, 62], ['Ré', 62, 96], ['Sol', 55, 130]];
  var VDEDO = { 0: 'ar', 1: '1♭', 2: '1', 3: '2♭', 4: '2', 5: '3', 6: '3♯', 7: '4', 8: '', 9: '', 10: '', 11: '', 12: '' };
  var VNAT = { 0: 1, 2: 1, 4: 1, 5: 1, 7: 1 };
  function violino() {
    var X0 = 48, W = 34, n = 13, w = X0 + n * W + 10, h = 168, i, j, g = '';
    g += '<rect x="' + (X0 - 2) + '" y="6" width="' + (n * W + 6) + '" height="150" rx="10" class="vb"/>';
    g += '<line x1="' + X0 + '" y1="6" x2="' + X0 + '" y2="156" class="vnut"/>';
    for (j = 0; j < 4; j++) {
      g += '<line x1="' + (X0 - 2) + '" y1="' + VC[j][2] + '" x2="' + (X0 + n * W + 2) + '" y2="' + VC[j][2] + '" class="vst" style="stroke-width:' + (1 + j * 0.55) + '"/>';
      g += '<text x="14" y="' + (VC[j][2] + 4) + '" class="vcn">' + VC[j][0] + '</text>';
    }
    for (i = 0; i < n; i++) g += '<text x="' + (X0 + i * W + W / 2 + (i ? 0 : -2)) + '" y="' + (h - 2) + '" text-anchor="middle" class="vdd">' + VDEDO[i] + '</text>';
    for (j = 0; j < 4; j++) for (i = 0; i < n; i++) {
      var m = VC[j][1] + i, cx = X0 + i * W + W / 2 - (i ? 0 : 10);
      g += '<g class="vv' + (VNAT[i] ? ' nat' : '') + '" data-vm="' + m + '" data-vs="' + j + '" tabindex="0" role="button" aria-label="' + esc(nm(m)) + '"><circle cx="' + cx + '" cy="' + VC[j][2] + '" r="14"/><text x="' + cx + '" y="' + (VC[j][2] + 3.5) + '" text-anchor="middle">' + nm(m) + '</text></g>';
    }
    var svg = '<svg class="vsv" viewBox="0 0 ' + w + ' ' + h + '" style="width:' + w + 'px;max-width:none;display:block" role="group" aria-label="Braço do violino">' + g + '</svg>';
    return cartao('Violino virtual', 'As 4 cordas do violino (Mi, Lá, Ré, Sol). O violino não tem trastes: cada dedo vai a um sítio certo da corda. Toca num ponto para ouvir. Os pontos dourados são as notas da 1.ª posição, e o número por baixo é o dedo.',
      '<button type="button" class="btn gold sm" data-vesc="62,64,66,67,69,71,73,74">▶ Ouvir a escala de Ré maior</button><div class="vi-wrap">' + svg + '</div>',
      'Desliza para os lados para ver as notas mais agudas. Sons do violino: FluidR3_GM (CC BY 3.0).');
  }

  /* ---------- saxofone: dedilhados com sopro ---------- */
  var SXK = [[0, 74, 62, 'oitava', 1], [1, 78, 112, '1', 0], [2, 78, 158, '2', 0], [3, 78, 204, '3', 0], [4, 214, 246, '1', 0], [5, 214, 292, '2', 0], [6, 214, 338, '3', 0]];
  function saxofone() {
    var g = '<defs><linearGradient id="vsxg" x1="0" x2="1"><stop offset="0" stop-color="#7a4d0e"/><stop offset=".45" stop-color="#f3d27f"/><stop offset="1" stop-color="#7a4d0e"/></linearGradient></defs>';
    g += '<path d="M118 22 C112 6 128 -2 150 6 L184 14 C206 20 206 44 196 50 L186 40 C180 34 168 30 150 28 L134 28 Z" fill="url(#vsxg)" stroke="#5b3a08" stroke-width="2"/>';
    g += '<rect x="112" y="44" width="68" height="290" rx="24" fill="url(#vsxg)" stroke="#5b3a08" stroke-width="2.5"/>';
    g += '<path d="M112 320 L180 320 C186 380 160 420 112 420 C70 420 52 392 66 366 L90 376 C88 390 100 398 112 394 C120 392 120 350 112 320 Z" fill="url(#vsxg)" stroke="#5b3a08" stroke-width="2.5"/>';
    g += '<ellipse cx="130" cy="402" rx="40" ry="8" fill="#3a2406" opacity=".45"/>';
    SXK.forEach(function (k) {
      var ov = k[0] === 0;
      g += '<g class="vk" data-vi="' + k[0] + '" tabindex="0" role="button" aria-pressed="false" aria-label="' + (ov ? 'Chave da oitava' : 'Dedo ' + k[3]) + '">' +
        (ov ? '<rect x="' + (k[1] - 34) + '" y="' + (k[2] - 15) + '" width="68" height="30" rx="15"/><text x="' + k[1] + '" y="' + (k[2] + 5) + '" text-anchor="middle">oitava</text>'
          : '<circle cx="' + k[1] + '" cy="' + k[2] + '" r="19"/><text x="' + k[1] + '" y="' + (k[2] + 5) + '" text-anchor="middle">' + k[3] + '</text>') + '</g>';
    });
    g += '<text x="30" y="150" class="vsl" text-anchor="middle">mão</text><text x="30" y="164" class="vsl" text-anchor="middle">esquerda</text>';
    g += '<text x="262" y="284" class="vsl" text-anchor="middle">mão</text><text x="262" y="298" class="vsl" text-anchor="middle">direita</text>';
    var svg = '<svg class="vsx" viewBox="0 0 300 430" role="group" aria-label="Saxofone virtual">' + g + '</svg>';
    var voz = saxVoz();
    var chips = '';
    return cartao('Saxofone virtual', 'Carrega nos dedos e na chave da oitava para os "tapar", como num saxofone a sério. Depois carrega em Soprar (ou nos dedos) para ouvir a nota que sai.',
      '<div class="seg sm vsx-tipo" role="group" aria-label="Tipo de saxofone"><button type="button" data-vsv="alto" aria-pressed="' + (voz === 'alto') + '">Alto</button><button type="button" data-vsv="tenor" aria-pressed="' + (voz === 'tenor') + '">Tenor</button></div>' +
      '<div class="vsx-box">' + svg + '</div>' +
      '<div class="vsx-nota" aria-live="polite"><b>—</b><span>Tapa os dedos e sopra.</span></div>' +
      '<div class="vsx-extra" hidden></div>' +
      '<div style="text-align:center;margin-top:8px"><button type="button" class="btn gold" data-vblow="1">🎷 Soprar</button> <button type="button" class="btn ghost sm" data-vclear="1">Levantar os dedos</button></div>' +
      '<details class="vsx-lista"><summary>Ou escolhe a nota</summary><div class="chips" id="vsx-chips"></div></details>',
      'A nota mostrada é a que lês na pauta; o som que sai é mais grave (alto: sexta maior; tenor: nona maior), como nos saxofones a sério.');
  }

  function card(inst) { return inst === 'piano' ? piano() : inst === 'viola' ? viola() : inst === 'violino' ? violino() : inst === 'saxofone' ? saxofone() : ''; }

  /* ---------- comportamento ---------- */
  function acende(el, ms) { el.classList.add('on'); setTimeout(function () { el.classList.remove('on'); }, ms || 380); }
  function saxCard(el) { return el.closest('.vi'); }
  function saxLer(c) {
    var d = [0, 1, 2, 3, 4, 5, 6].map(function (i) { var k = c.querySelector('.vk[data-vi="' + i + '"]'); return k && k.classList.contains('on') ? 1 : 0; });
    var SAX = window.NDO_SAXDATA || [], cand = SAX.filter(function (r) { return r[1].join() === d.join(); });
    return { d: d, cand: cand };
  }
  function saxMostra(c, sel, toque) {
    var r = saxLer(c), el = c.querySelector('.vsx-nota'), ex = c.querySelector('.vsx-extra'), voz = c.getAttribute('data-voz') || saxVoz(), pick = null;
    if (!r.cand.length) { el.innerHTML = '<b>—</b><span>Esta posição não dá uma nota certa. Experimenta outra.</span>'; ex.hidden = true; c.removeAttribute('data-vm'); return; }
    if (sel != null && r.cand[sel]) pick = r.cand[sel]; else pick = r.cand.filter(function (x) { return !x[2]; })[0] || r.cand[0];
    c.setAttribute('data-vm', pick[0]);
    var snd = pick[0] + TR[voz];
    el.innerHTML = '<b>' + nm(pick[0]) + '</b><span>Lês <b>' + nm(pick[0]) + '</b> na pauta e sai um <b>' + nb(snd) + '</b>.' + (pick[2] ? ' ' + esc(pick[2]) + '.' : '') + '</span>';
    var extras = r.cand.filter(function (x) { return x[2]; });
    if (r.cand.length > 1) {
      ex.hidden = false;
      ex.innerHTML = '<span class="small muted">Mais teclas para esta posição:</span> ' + r.cand.map(function (x, i) { return '<button type="button" class="chip' + (x === pick ? ' on' : '') + '" data-vex="' + i + '" aria-pressed="' + (x === pick) + '">' + nm(x[0]) + (x[2] ? '' : ' (só os dedos)') + '</button>'; }).join(' ');
    } else ex.hidden = true;
    if (toque) toca(voz, snd, 2.8);
  }
  function saxPoe(c, d) { [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { var k = c.querySelector('.vk[data-vi="' + i + '"]'); if (k) { k.classList.toggle('on', !!d[i]); k.setAttribute('aria-pressed', String(!!d[i])); } }); }
  function saxChips(c) {
    var box = c.querySelector('#vsx-chips'); if (!box || box.children.length) return;
    var SAX = window.NDO_SAXDATA || [];
    box.innerHTML = SAX.map(function (r, i) { return '<button type="button" class="chip" data-vnota="' + i + '">' + nm(r[0]) + (r[0] % 12 === 0 ? ' ' + (Math.floor(r[0] / 12) - 1) : '') + '</button>'; }).join('');
  }

  var tmEsc = null;
  document.addEventListener('pointerdown', function (e) {
    var t = e.target; if (!t.closest) return;
    var k = t.closest('.vsx .vk');
    if (k) {
      e.preventDefault(); var c = saxCard(k); k.classList.toggle('on'); k.setAttribute('aria-pressed', String(k.classList.contains('on')));
      saxMostra(c, null, true); return;
    }
    var b = t.closest('[data-vblow]');
    if (b) { var c2 = saxCard(b), m = +c2.getAttribute('data-vm'); if (m) toca(c2.getAttribute('data-voz') || saxVoz(), m + TR[c2.getAttribute('data-voz') || saxVoz()], 3); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var v = e.target.closest && e.target.closest('.vsv .vv'); if (v) { e.preventDefault(); acende(v, 420); toca('violino', +v.getAttribute('data-vm'), 2.6); return; }
    var k = e.target.closest && e.target.closest('.vsx .vk'); if (k) { e.preventDefault(); var c = saxCard(k); k.classList.toggle('on'); saxMostra(c, null, true); }
  });
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var v = t.closest('.vsv .vv');
    if (v) { acende(v, 420); toca('violino', +v.getAttribute('data-vm'), 2.6); return; }
    var kp = t.closest('.vi-wrap .tcl .k');
    if (kp) { acende(kp, 380); try { window.Som.tocar('piano', +kp.getAttribute('data-n'), 2.6); } catch (x) {} return; }
    var go = t.closest('[data-vgo]');
    if (go) { var c = go.closest('.vi'), w = c.querySelector('.vi-wrap'), key = w.querySelector('.k[data-n="' + go.getAttribute('data-vgo') + '"]'); if (key) { var kr = key.getBoundingClientRect(), wr = w.getBoundingClientRect(); w.scrollTo({ left: w.scrollLeft + (kr.left - wr.left) - wr.width / 2 + kr.width / 2, behavior: 'smooth' }); } return; }
    var st = t.closest('[data-vstrum]');
    if (st) { [40, 45, 50, 55, 59, 64].forEach(function (m, i) { setTimeout(function () { toca('viola', m, 2.8); var d = st.closest('.vi').querySelector('.bcl [data-m="' + m + '"]'); }, i * 260); }); return; }
    var es = t.closest('[data-vesc]');
    if (es) {
      var c3 = es.closest('.vi'); if (tmEsc) { clearTimeout(tmEsc); tmEsc = null; es.textContent = '▶ Ouvir a escala de Ré maior'; return; }
      var seq = es.getAttribute('data-vesc').split(',').map(Number), i = 0; es.textContent = '■ Parar';
      (function passo() {
        if (!document.body.contains(c3) || i >= seq.length) { tmEsc = null; es.textContent = '▶ Ouvir a escala de Ré maior'; return; }
        var m = seq[i++], pref = [2, 1, 0, 3], dot = null; pref.forEach(function (s) { if (!dot) dot = c3.querySelector('.vv[data-vm="' + m + '"][data-vs="' + s + '"]'); });
        if (dot) acende(dot, 420); toca('violino', m, 1.8); tmEsc = setTimeout(passo, 520);
      })(); return;
    }
    var vs = t.closest('[data-vsv]');
    if (vs) {
      var c4 = vs.closest('.vi'), voz = vs.getAttribute('data-vsv'); c4.setAttribute('data-voz', voz);
      [].forEach.call(c4.querySelectorAll('[data-vsv]'), function (b) { b.setAttribute('aria-pressed', String(b === vs)); });
      try { localStorage.setItem('sax', JSON.stringify(voz)); if (window.NDO && window.NDO.setSax) window.NDO.setSax(voz); } catch (x) {}
      saxMostra(c4, null, true); return;
    }
    var cl = t.closest('[data-vclear]'); if (cl) { var c5 = cl.closest('.vi'); saxPoe(c5, [0, 0, 0, 0, 0, 0, 0]); saxMostra(c5, null, true); return; }
    var ex = t.closest('[data-vex]'); if (ex) { var c6 = ex.closest('.vi'); saxMostra(c6, +ex.getAttribute('data-vex'), true); return; }
    var vn = t.closest('[data-vnota]');
    if (vn) { var c7 = vn.closest('.vi'), r = (window.NDO_SAXDATA || [])[+vn.getAttribute('data-vnota')]; if (r) { saxPoe(c7, r[1]); var cand = saxLer(c7).cand, ix = cand.indexOf(r); saxMostra(c7, ix < 0 ? null : ix, true); } }
  });

  function inicia(r) {
    [].forEach.call((r || document).querySelectorAll('.vi-wrap[data-vc]:not([data-ok])'), function (w) {
      w.setAttribute('data-ok', '1');
      var key = w.querySelector('.k[data-n="' + w.getAttribute('data-vc') + '"]'); if (!key) return;
      var kr = key.getBoundingClientRect(), wr = w.getBoundingClientRect();
      if (wr.width) w.scrollLeft = w.scrollLeft + (kr.left - wr.left) - wr.width / 2 + kr.width / 2;
    });
    [].forEach.call((r || document).querySelectorAll('.vi:not([data-ok])'), function (c) { if (c.querySelector('.vsx')) { c.setAttribute('data-ok', '1'); saxChips(c); } });
  }
  new MutationObserver(function () { inicia(); }).observe(document.body, { childList: true, subtree: true });
  window.NDO_VIRTUAL = { card: card, inicia: inicia };
})();

/* Instrumentos virtuais (sem login): piano completo, viola, violino e saxofone, com som real (FluidR3_GM, CC BY 3.0). */
(function () {
  'use strict';
  var NOMES = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'];
  var NB = ['Dó', 'Ré♭', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Sol♭', 'Sol', 'Lá♭', 'Lá', 'Si♭', 'Si'];
  function nb(m) { return NB[((m % 12) + 12) % 12]; }
  function nm(m) { return NOMES[((m % 12) + 12) % 12]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function marca(svg) { var base = svg.querySelector('#vtap'), t = base.cloneNode(false); t.removeAttribute('id'); base.parentNode.appendChild(t); return t; }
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
    return cartao('Piano virtual', 'O teclado completo, com 88 teclas. A nota toca enquanto tens o dedo na tecla. Desliza o dedo pelas teclas para as tocares seguidas, e usa as setas para ir dos graves aos agudos.',
      '<div class="vi-go"><button type="button" class="btn ghost sm" data-vgo="33">Graves</button><button type="button" class="btn ghost sm" data-vgo="60">Dó central</button><button type="button" class="btn ghost sm" data-vgo="84">Agudos</button><button type="button" class="btn ghost sm" data-vscr="-1" aria-label="Teclado para a esquerda">◀</button><button type="button" class="btn ghost sm" data-vscr="1" aria-label="Teclado para a direita">▶</button></div>' +
      '<div class="vi-wrap" data-vc="60">' + s + '</div>', 'As teclas pretas têm dois nomes: o sustenido (♯) é a nota da esquerda mais um meio-tom.');
  }

  /* ---------- viola: foto real, toca na corda e no traste ---------- */
  var ACORDES = [['Mi menor', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0]], ['Lá menor', [-1, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0]], ['Dó', [-1, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0]],
    ['Sol', [3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3]], ['Ré', [-1, -1, 0, 2, 3, 2], [0, 0, 0, 1, 3, 2]], ['Mi', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0]]];
  var GS = [['Mi', 40, 477, -0.0167], ['Lá', 45, 510, -0.011], ['Ré', 50, 544, -0.0078], ['Sol', 55, 576, -0.0022], ['Si', 59, 609, 0.001], ['Mi', 64, 642, 0.0044]];
  var GF = [108, 241, 360, 473, 580, 680, 776, 866, 952, 1032, 1107, 1180, 1248];
  function gx(j, y) { return GS[j][2] + GS[j][3] * (y - 200); }
  function viola() {
    var B = window.NDO_BRACO; if (!B) return '';
    var g = '<image href="img/viola-braco.jpg" x="380" y="0" width="360" height="1300"/>', j, n;
    [1, 2, 3, 4, 5, 7, 9, 12].forEach(function (k) { g += '<text x="388" y="' + (((GF[k - 1] + GF[k]) / 2) + 5).toFixed(0) + '" class="vdd">traste ' + k + '</text>'; });
    for (n = 1; n <= 12; n++) { var yc = (GF[n - 1] + GF[n]) / 2; for (j = 0; j < 6; j++) g += '<g class="vv"><circle cx="' + gx(j, yc).toFixed(1) + '" cy="' + yc.toFixed(1) + '" r="10"/><text x="' + gx(j, yc).toFixed(1) + '" y="' + (yc + 3.5).toFixed(1) + '" text-anchor="middle">' + nm(GS[j][1] + n) + '</text></g>'; }
    g += '<circle id="vtap" r="15" class="vtap" cx="-50" cy="-50"/>';
    for (j = 0; j < 6; j++) g += '<text x="' + (gx(j, 60) - 8).toFixed(1) + '" y="70" class="vcn">' + GS[j][0] + '</text>';
    g += '<rect x="380" y="0" width="360" height="1290" fill="transparent"/>';
    var svg = '<svg class="vsv vgt" viewBox="380 0 360 1290" role="group" aria-label="Viola: toca nas cordas">' + g + '</svg>';
    return cartao('Viola virtual', 'A viola clássica vista de frente, com os trastes verdadeiros. Passa o dedo por todas as cordas para as tocares seguidas, como num rasgueado. Ou toca numa corda: no topo (junto aos nomes) sai a corda solta; quanto mais abaixo tocares, mais trastes subes e mais aguda é a nota. A corda da esquerda é a mais grave.',
      '<button type="button" class="btn gold sm" data-vstrum="1">▶ Tocar as 6 cordas ao ar</button><div class="vsv-box">' + svg + '</div><div class="vsx-nota vv-nota" aria-live="polite"><b>—</b><span>Toca numa corda.</span></div>' +
      '<h4 style="margin:12px 0 4px">Acordes para experimentar</h4>' + B.acordes(ACORDES, 'Carrega num acorde para o ouvir, nota a nota.'), 'Sons da viola: FluidR3_GM (CC BY 3.0).');
  }
  function violaToca(svg, e, jf) {
    var r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
    var X = vb.x + (e.clientX - r.left) * vb.width / r.width, Y = vb.y + (e.clientY - r.top) * vb.height / r.height;
    var j, best = 0, bd = 1e9; for (j = 0; j < 6; j++) { var d = Math.abs(gx(j, Y) - X); if (d < bd) { bd = d; best = j; } }
    if (jf != null) best = jf;
    var n = 0; if (Y >= GF[0] - 125 + 10) { n = 12; for (var k = 1; k <= 12; k++) if (Y < GF[k]) { n = k; break; } } 
    if (Y < 115) n = 0;
    var yy = n ? (GF[n - 1] + GF[n]) / 2 : 70, m = GS[best][1] + n, t = marca(svg);
    t.setAttribute('cx', gx(best, yy).toFixed(1)); t.setAttribute('cy', yy.toFixed(1)); t.classList.add('on'); setTimeout(function () { t.remove(); }, 600);
    var o = svg.closest('.vi').querySelector('.vv-nota'); if (o) o.innerHTML = '<b>' + nm(m) + '</b><span>Corda ' + (6 - best) + ' (' + GS[best][0] + ')' + (n ? ', traste ' + n : ' solta') + '.</span>';
    toca('viola', m, 2.8);
  }


  /* ---------- guitarra portuguesa: foto real do braço, toca na ordem (par de cordas) e no traste ---------- */
  // ordens da esquerda (6.ª, a mais grave) para a direita (1.ª). [nome, nota principal, nota da corda grave do par (ou 0)]
  var GP = [['Ré', 62, 50], ['Lá', 57, 45], ['Si', 59, 47], ['Mi', 64, 0], ['Lá', 69, 0], ['Si', 71, 0]];
  var GPF = [500, 576, 654, 725, 794, 858, 918, 975, 1029, 1079, 1127, 1174, 1217];
  function gpx(j, y) { var L = 457 - (y - 500) * 0.0225, R = 640 + (y - 500) * 0.0256; return L + (R - L) * (0.09 + j * 0.164); }
  var GPAC = [['Lá menor', [2, 0, 1, 0, 0, 1]], ['Mi menor', [2, 2, 0, 3, 2, 0]], ['Si menor', [0, 2, 0, 2, 2, 0]], ['Sol', [0, 2, 0, 3, 2, 0]], ['Ré', [0, 0, 3, 2, 0, 3]], ['Lá', [2, 0, 2, 0, 0, 2]], ['Ré menor', [0, 0, 3, 1, 0, 3]], ['Si com sétima', [1, 0, 0, 2, 0, 0]]];
  function gpAcorde(nomeA, frets) {
    var W = 17, DY = 17, X0 = 18, Y0 = 26, w = X0 * 2 + W * 5, n = 4, H = Y0 + DY * n + 8, i, g = '<text x="' + (w / 2) + '" y="12" text-anchor="middle" class="an" data-i18n-skip>' + nomeA + '</text>';
    for (i = 0; i < 6; i++) g += '<line x1="' + (X0 + i * W) + '" y1="' + Y0 + '" x2="' + (X0 + i * W) + '" y2="' + (Y0 + DY * n) + '" class="st2"/>';
    for (i = 0; i <= n; i++) g += '<line x1="' + X0 + '" y1="' + (Y0 + i * DY) + '" x2="' + (X0 + 5 * W) + '" y2="' + (Y0 + i * DY) + '" class="' + (i === 0 ? 'nut' : 'fr') + '"/>';
    frets.forEach(function (f, k) {
      var x = X0 + k * W;
      if (f < 0) g += '<text x="' + x + '" y="' + (Y0 - 5) + '" text-anchor="middle" class="xo">×</text>';
      else if (f === 0) g += '<circle cx="' + x + '" cy="' + (Y0 - 8) + '" r="3.4" class="oo"/>';
      else g += '<circle cx="' + x + '" cy="' + (Y0 + (f - 0.5) * DY) + '" r="6.6" class="pt2"/>';
    });
    return '<button type="button" class="acd gpd" data-gp="' + frets.join(',') + '" aria-label="Acorde de ' + nomeA + '"><svg viewBox="0 0 ' + w + ' ' + H + '" width="100%" role="img" aria-label="' + nomeA + '">' + g + '</svg></button>';
  }
  function guitarra() {
    var g = '<image href="img/guitarra-portuguesa-braco.jpg" x="0" y="0" width="1097" height="1434"/>', j, n;
    [1, 2, 3, 5, 7, 9, 12].forEach(function (k) { g += '<text x="' + (gpx(0, (GPF[k - 1] + GPF[k]) / 2) - 62).toFixed(0) + '" y="' + (((GPF[k - 1] + GPF[k]) / 2) + 5).toFixed(0) + '" class="vdd" text-anchor="end">traste ' + k + '</text>'; });
    for (n = 1; n <= 12; n++) { var yc = (GPF[n - 1] + GPF[n]) / 2; for (j = 0; j < 6; j++) g += '<g class="vv"><circle cx="' + gpx(j, yc).toFixed(1) + '" cy="' + yc.toFixed(1) + '" r="13"/><text x="' + gpx(j, yc).toFixed(1) + '" y="' + (yc + 4).toFixed(1) + '" text-anchor="middle">' + nm(GP[j][1] + n) + '</text></g>'; }
    g += '<circle id="vtap" r="18" class="vtap" cx="-50" cy="-50"/>';
    for (j = 0; j < 6; j++) g += '<text x="' + (gpx(j, 500) - 9).toFixed(1) + '" y="492" class="vcn">' + GP[j][0] + '</text>';
    g += '<rect x="340" y="0" width="420" height="1434" fill="transparent"/>';
    var svg = '<svg class="vsv vgg" viewBox="340 0 420 1434" role="group" aria-label="Guitarra portuguesa: toca nas ordens">' + g + '</svg>';
    return cartao('Guitarra portuguesa virtual', 'O braço da guitarra portuguesa, visto de frente, com os trastes verdadeiros. Cada ordem é um par de cordas e toca-se como se fosse uma só. Passa o dedo por todas as ordens para as tocares seguidas, como num rasgueado. Toca no topo (junto aos nomes) para ouvir a ordem solta e, quanto mais abaixo tocares, mais trastes subes e mais aguda é a nota. A ordem da esquerda é a mais grave.',
      '<button type="button" class="btn gold sm" data-vgp="1">▶ Tocar as 6 ordens soltas</button><div class="vsv-box">' + svg + '</div><div class="vsx-nota vv-nota" aria-live="polite"><b>—</b><span>Toca numa ordem.</span></div>' +
      '<h4 style="margin:12px 0 4px">Acordes para experimentar</h4><figure class="fig acw"><div class="acg">' + GPAC.map(function (a) { return gpAcorde(a[0], a[1]); }).join('') + '</div><figcaption>Carrega num acorde para o ouvir, ordem a ordem. Os diagramas vão da 6.ª ordem (à esquerda) à 1.ª (à direita).</figcaption></figure>',
      'Afinação de Lisboa (Ré, Lá, Si, Mi, Lá, Si). Sons: guitarra de aço do FluidR3_GM (CC BY 3.0), que é só uma aproximação ao som da guitarra portuguesa.');
  }
  function guitarraToca(svg, e, jf) {
    var r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
    var X = vb.x + (e.clientX - r.left) * vb.width / r.width, Y = vb.y + (e.clientY - r.top) * vb.height / r.height;
    var j, best = 0, bd = 1e9; for (j = 0; j < 6; j++) { var d = Math.abs(gpx(j, Math.max(Y, 500)) - X); if (d < bd) { bd = d; best = j; } }
    if (jf != null) best = jf;
    var n = 0; if (Y >= GPF[0]) { n = 12; for (var k = 1; k <= 12; k++) if (Y < GPF[k]) { n = k; break; } }
    var yy = n ? (GPF[n - 1] + GPF[n]) / 2 : 488, m = GP[best][1] + n, t = marca(svg);
    t.setAttribute('cx', gpx(best, yy).toFixed(1)); t.setAttribute('cy', yy.toFixed(1)); t.classList.add('on'); setTimeout(function () { t.remove(); }, 600);
    var o = svg.closest('.vi').querySelector('.vv-nota'); if (o) o.innerHTML = '<b>' + nm(m) + '</b><span>' + (6 - best) + '.ª ordem (' + GP[best][0] + ')' + (n ? ', traste ' + n : ' solta') + (GP[best][2] ? '. Esta ordem tem uma corda mais grave e outra uma oitava acima: ouves as duas.' : '.') + '</span>';
    toca('guitarra', m, 2.8); if (GP[best][2]) toca('guitarra', GP[best][2] + n, 2.8);
  }

  /* ---------- violino: foto real, toca na corda ---------- */
  var VS = [['Sol', 55, 484, -0.0278], ['Ré', 62, 512, -0.0086], ['Lá', 69, 540, 0.0111], ['Mi', 76, 566, 0.0296]];
  var VY0 = 490, VL = 1650, VMAX = 19, VDED = { 2: '1', 4: '2', 5: '3', 7: '4' };
  function vx(j, y) { return VS[j][2] + VS[j][3] * (y - 480); }
  function vy(n) { return VY0 + VL * (1 - Math.pow(2, -n / 12)); }
  function violino() {
    var g = '<image href="img/violino-braco.jpg" x="340" y="400" width="400" height="1360"/>', j, n;
    for (var k = 1; k <= VMAX; k++) (function (k) {
      var y = vy(k);
      if (VDED[k]) g += '<text x="346" y="' + (y + 5) + '" class="vdd">dedo ' + VDED[k] + '</text>';
      for (j = 0; j < 4; j++) g += '<g class="vv" data-vm="' + (VS[j][1] + k) + '" data-vs="' + j + '"><circle cx="' + vx(j, y).toFixed(1) + '" cy="' + y.toFixed(1) + '" r="11"/><text x="' + vx(j, y).toFixed(1) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="middle">' + nm(VS[j][1] + k) + '</text></g>';
    })(k);
    g += '<circle id="vtap" r="16" class="vtap" cx="-50" cy="-50"/>';
    for (j = 0; j < 4; j++) g += '<text x="' + (vx(j, 462) - 9).toFixed(1) + '" y="458" class="vcn">' + VS[j][0] + '</text>';
    g += '<rect x="340" y="400" width="400" height="1300" fill="transparent" class="vhit"/>';
    var svg = '<svg class="vsv" viewBox="340 400 400 1300" role="group" aria-label="Violino: toca nas cordas">' + g + '</svg>';
    return cartao('Violino virtual', 'O violino a sério, visto de frente. Mantém o dedo numa corda: a nota toca enquanto o dedo estiver lá, como o arco, e deslizar o dedo muda a nota. No topo (junto aos nomes) sai a corda solta, sem dedo; quanto mais abaixo tocares, mais aguda é a nota. Os círculos mostram as notas da 1.ª posição e o dedo que as toca.',
      '<button type="button" class="btn gold sm" data-vesc="62,64,66,67,69,71,73,74">▶ Ouvir a escala de Ré maior</button><div class="vsv-box">' + svg + '</div><div class="vsx-nota vv-nota" aria-live="polite"><b>—</b><span>Toca numa corda.</span></div>',
      'Sons do violino: FluidR3_GM (CC BY 3.0).');
  }
  function violinoNota(svg, e) {
    var r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
    var X = vb.x + (e.clientX - r.left) * vb.width / r.width, Y = vb.y + (e.clientY - r.top) * vb.height / r.height;
    var j, best = 0, bd = 1e9;
    for (j = 0; j < 4; j++) { var d = Math.abs(vx(j, Y) - X); if (d < bd) { bd = d; best = j; } }
    var n = 0, nd = 1e9, k; for (k = 0; k <= VMAX; k++) { var dd = Math.abs(vy(k) - Y); if (dd < nd) { nd = dd; n = k; } }
    if (Y < VY0 + 25) n = 0;
    return { m: VS[best][1] + n, best: best, n: n };
  }
  function violinoMostra(svg, nt, t) {
    t.setAttribute('cx', vx(nt.best, vy(nt.n)).toFixed(1)); t.setAttribute('cy', vy(nt.n).toFixed(1)); t.classList.add('on');
    var o = svg.closest('.vi').querySelector('.vv-nota'); if (o) o.innerHTML = '<b>' + nm(nt.m) + '</b><span>Corda ' + VS[nt.best][0] + (nt.n ? ', ' + nt.n + ' meio-tom' + (nt.n > 1 ? 's' : '') + ' acima da corda solta' : ' solta') + '. A nota dura enquanto o dedo estiver na corda.</span>';
  }

  /* ---------- notas que duram enquanto o dedo está em cima (piano e violino) ---------- */
  var HOLD = {};
  function largaHold(id, rel) {
    var h = HOLD[id]; if (!h) return; delete HOLD[id];
    try { if (h.nota) h.nota.parar(rel == null ? (h.tipo === 'piano' ? 0.28 : 0.12) : rel); } catch (x) {}
    if (h.el) h.el.classList.remove('on'); if (h.marca) h.marca.remove();
  }
  function largaTudo() { Object.keys(HOLD).forEach(function (id) { largaHold(id, 0.08); }); try { saxSoltaTudo(); } catch (x) {} }
  function pianoNota(h, k) {
    if (h.nota) h.nota.parar(0.28); if (h.el) h.el.classList.remove('on');
    h.el = k; if (!k) { h.nota = null; return; }
    k.classList.add('on'); try { h.nota = window.Som.segurar('piano', +k.getAttribute('data-n'), { loop: false, vol: 0.85 }); } catch (x) { h.nota = null; }
  }
  function violinoNotaHold(h, nt) {
    if (h.nota) h.nota.parar(0.08);
    h.m = nt.m; try { h.nota = window.Som.segurar('violino', nt.m, { loop: true, vol: 0.8 }); } catch (x) { h.nota = null; }
    violinoMostra(h.svg, nt, h.marca);
  }
  /* viola e guitarra portuguesa: passar o dedo pelas cordas toca-as todas, uma a seguir à outra (rasgueado) */
  var STRUM = {};
  function cordaDe(svg, e, gg) {
    var r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
    var X = vb.x + (e.clientX - r.left) * vb.width / r.width, Y = vb.y + (e.clientY - r.top) * vb.height / r.height, j, best = 0, bd = 1e9;
    for (j = 0; j < 6; j++) { var d = Math.abs((gg ? gpx(j, Math.max(Y, 500)) : gx(j, Y)) - X); if (d < bd) { bd = d; best = j; } }
    return best;
  }
  document.addEventListener('pointermove', function (e) {
    var sg = STRUM[e.pointerId];
    if (sg) {
      var b = cordaDe(sg.svg, e, sg.gg);
      if (b !== sg.j) {
        var passo = b > sg.j ? 1 : -1, k = 0, ev = { clientX: e.clientX, clientY: e.clientY };
        for (var q = sg.j + passo; ; q += passo) {
          (function (q, k) { setTimeout(function () { try { if (sg.gg) guitarraToca(sg.svg, ev, q); else violaToca(sg.svg, ev, q); } catch (x) {} }, k * 16); })(q, k++);
          if (q === b) break;
        }
        sg.j = b;
      }
    }
    var h = HOLD[e.pointerId]; if (!h) return;
    if (h.tipo === 'piano') {
      var el = document.elementFromPoint(e.clientX, e.clientY), k = el && el.closest ? el.closest('.vi-wrap .tcl .k') : null;
      if (k !== h.el) pianoNota(h, k);
    } else if (h.tipo === 'violino') {
      var nt = violinoNota(h.svg, e); if (nt.m !== h.m) violinoNotaHold(h, nt);
    }
  });
  ['pointerup', 'pointercancel'].forEach(function (ev) { document.addEventListener(ev, function (e) { delete STRUM[e.pointerId]; saxSolta(e.pointerId); largaHold(e.pointerId); }); });
  window.addEventListener('blur', largaTudo); window.addEventListener('hashchange', largaTudo);
  document.addEventListener('visibilitychange', function () { if (document.hidden) largaTudo(); });

  /* ---------- saxofone: foto real, toca nas chaves ---------- */
  var SXK = [[0, 378, 214, 'oitava'], [1, 362, 372, '1'], [2, 358, 430, '2'], [3, 366, 483, '3'], [4, 356, 538, '1'], [5, 352, 596, '2'], [6, 354, 660, '3']];
  function saxofone() {
    var g = '<image href="img/saxofone.jpg" x="0" y="0" width="740" height="740"/>';
    SXK.forEach(function (k) {
      g += '<g class="vk" data-vi="' + k[0] + '" tabindex="0" role="button" aria-pressed="false" aria-label="' + (k[0] === 0 ? 'Chave da oitava' : (k[0] < 4 ? 'Mão esquerda, dedo ' : 'Mão direita, dedo ') + k[3]) + '"><circle cx="' + k[1] + '" cy="' + k[2] + '" r="' + (k[0] === 0 ? 14 : 19) + '"/><text x="' + k[1] + '" y="' + (k[2] + 5) + '" text-anchor="middle">' + (k[0] === 0 ? 'O' : k[3]) + '</text></g>';
    });
    g += '<text x="252" y="400" class="vsl">mão</text><text x="252" y="414" class="vsl">esquerda</text><text x="252" y="560" class="vsl">mão</text><text x="252" y="574" class="vsl">direita</text><text x="256" y="212" class="vsl">oitava</text>';
    var svg = '<svg class="vsx" viewBox="240 170 200 540" role="group" aria-label="Saxofone virtual">' + g + '</svg>';
    var voz = saxVoz();
    return cartao('Saxofone virtual', 'Carrega nas chaves do saxofone para as "tapar", como se pusesses os dedos. Os números 1, 2 e 3 de cima são a mão esquerda, os de baixo a direita, e o "O" é a chave da oitava. Enquanto manténs o dedo numa chave, ou em Soprar, a nota soa. Muda os dedos para mudar de nota.',
      '<div class="seg sm vsx-tipo" role="group" aria-label="Tipo de saxofone"><button type="button" data-vsv="alto" aria-pressed="' + (voz === 'alto') + '">Alto</button><button type="button" data-vsv="tenor" aria-pressed="' + (voz === 'tenor') + '">Tenor</button></div>' +
      '<div class="vsx-area"><div class="vsx-box">' + svg + '</div><div class="vsx-lado">' +
      '<div class="vsx-nota" aria-live="polite"><b>—</b><span>Tapa os dedos e sopra.</span></div>' +
      '<button type="button" class="btn gold vsx-sop" data-vblow="1">🎷<br>Segura para soprar</button>' +
      '<button type="button" class="btn ghost sm vsx-lev" data-vclear="1">Levantar os dedos</button></div></div>' +
      '<div class="vsx-extra" hidden></div>' +
      '<details class="vsx-lista" open><summary>Ou escolhe a nota</summary><div class="chips" id="vsx-chips"></div></details>',
      'Os círculos estão sobre a fotografia de forma aproximada: servem para treinar o dedilhado, não são um diagrama técnico. A nota mostrada é a que lês na pauta; o som que sai é mais grave (alto: sexta maior; tenor: nona maior), como nos saxofones a sério.');
  }

  function card(inst) { return inst === 'bateria' ? (window.NDO_BAT ? window.NDO_BAT.cartao() : '') : inst === 'guitarra' ? guitarra() : inst === 'piano' ? piano() : inst === 'viola' ? viola() : inst === 'violino' ? violino() : inst === 'saxofone' ? saxofone() : ''; }

  /* ---------- comportamento ---------- */
  function acende(el, ms) { el.classList.add('on'); setTimeout(function () { el.classList.remove('on'); }, ms || 380); }
  function saxCard(el) { return el.closest('.vi'); }
  function saxLer(c) {
    var d = [0, 1, 2, 3, 4, 5, 6].map(function (i) { var k = c.querySelector('.vk[data-vi="' + i + '"]'); return k && k.classList.contains('on') ? 1 : 0; });
    var SAX = window.NDO_SAXDATA || [], cand = SAX.filter(function (r) { return r[1].join() === d.join(); }), aprox = false;
    if (!cand.length && SAX.length) {   // combinação que não existe no saxofone: usa a mais parecida, para nunca ficar mudo
      var best = 99; SAX.forEach(function (r) { var k = 0; for (var i = 0; i < 7; i++) if (r[1][i] !== d[i]) k++; r._d = k; if (k < best) best = k; });
      cand = SAX.filter(function (r) { return r._d === best; }); aprox = true;
    }
    return { d: d, cand: cand, aprox: aprox };
  }
  function saxMostra(c, sel, toque) {
    var r = saxLer(c), el = c.querySelector('.vsx-nota'), ex = c.querySelector('.vsx-extra'), voz = c.getAttribute('data-voz') || saxVoz(), pick = null;
    if (!r.cand.length) { el.innerHTML = '<b>—</b><span>Sem dados do saxofone.</span>'; ex.hidden = true; c.removeAttribute('data-vm'); return; }
    if (sel != null && r.cand[sel]) pick = r.cand[sel]; else pick = r.cand.filter(function (x) { return !x[2]; })[0] || r.cand[0];
    c.setAttribute('data-vm', pick[0]);
    var snd = pick[0] + TR[voz];
    var dd = r.d, esq = [1, 2, 3].filter(function (i) { return dd[i]; }).join(', ') || '—', dir = [4, 5, 6].filter(function (i) { return dd[i]; }).map(function (i) { return i - 3; }).join(', ') || '—';
    el.innerHTML = '<b>' + nm(pick[0]) + '</b><span>Mão esquerda: ' + esq + ' · mão direita: ' + dir + (dd[0] ? ' · oitava' : '') + '.<br>Lês <b>' + nm(pick[0]) + '</b> na pauta e sai um <b>' + nb(snd) + '</b>.' + (pick[2] ? ' ' + esc(pick[2]) + '.' : '') + (r.aprox ? '<br><i>Esta combinação de dedos não existe no saxofone: ouves a posição mais parecida.</i>' : '') + '</span>';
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

  // Manter o dedo carregado não pode abrir o menu «Transferir imagem».
  document.addEventListener('contextmenu', function (e) { if (e.target.closest && e.target.closest('.vi')) e.preventDefault(); });
  document.addEventListener('selectstart', function (e) { var t = e.target && e.target.nodeType === 1 ? e.target : e.target && e.target.parentNode; if (t && t.closest && t.closest('.vi button, .vi svg, .vsx-lado')) e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { if (e.target.closest && e.target.closest('.vi')) e.preventDefault(); });
  function precarrega(r) {
    [].forEach.call((r || document).querySelectorAll('.vi:not([data-pre])'), function (c) {
      if (c.querySelector('.vsx')) { c.setAttribute('data-pre', '1'); try { window.Som.precarregar(saxVoz()); } catch (x) {} return; }
      var v = c.querySelector('.vgt') ? 'viola' : c.querySelector('.vgg') ? 'guitarra' : c.querySelector('.vsv') ? 'violino' : c.querySelector('.tcl') ? 'piano' : null;
      if (!v) return; c.setAttribute('data-pre', '1');
      try { window.Som.precarregar(v); } catch (x) {}
    });
  }
  /* saxofone: a nota soa enquanto tens o dedo numa chave ou em «Soprar»; mudar os dedos muda a nota sem parar o sopro */
  var SAXH = {};
  function saxParaNota(c, rel) { if (c._sn) { try { c._sn.parar(rel == null ? 0.12 : rel); } catch (x) {} c._sn = null; } }
  function saxSoa(c) {
    saxParaNota(c, 0.05);
    var m = +c.getAttribute('data-vm'); if (!m) return;
    var voz = c.getAttribute('data-voz') || saxVoz();
    try { c._sn = window.Som.segurar(voz, m + TR[voz], { loop: true, vol: 0.85 }); } catch (x) {}
  }
  function saxSolta(id) {
    var c = SAXH[id]; if (!c) return; delete SAXH[id];
    var resta = Object.keys(SAXH).some(function (k) { return SAXH[k] === c; });
    if (!resta) saxParaNota(c, 0.18);
    if (c.querySelector('[data-vblow]')) c.querySelector('[data-vblow]').classList.remove('on');
  }
  function saxSoltaTudo() { Object.keys(SAXH).forEach(saxSolta); }
  var tmEsc = null;
  document.addEventListener('pointerdown', function (e) {
    var t = e.target; if (!t.closest) return;
    var vp = t.closest('.vgg');
    if (vp) { guitarraToca(vp, e); STRUM[e.pointerId] = { svg: vp, gg: true, j: cordaDe(vp, e, true) }; return; }
    var vg = t.closest('.vgt');
    if (vg) { violaToca(vg, e); STRUM[e.pointerId] = { svg: vg, gg: false, j: cordaDe(vg, e, false) }; return; }
    var ga = t.closest('.gpd');
    if (ga) { ga.classList.add('on'); setTimeout(function () { ga.classList.remove('on'); }, 700); ga.getAttribute('data-gp').split(',').forEach(function (f, i) { f = +f; if (f < 0) return; setTimeout(function () { toca('guitarra', GP[i][1] + f, 3); if (GP[i][2]) toca('guitarra', GP[i][2] + f, 3); }, i * 55); }); return; }
    var vh = t.closest('.vsv');
    if (vh) { e.preventDefault(); largaHold(e.pointerId, 0.05); var hv = HOLD[e.pointerId] = { tipo: 'violino', svg: vh, marca: marca(vh) }; violinoNotaHold(hv, violinoNota(vh, e)); return; }
    var kp = t.closest('.vi-wrap .tcl .k');
    if (kp) { e.preventDefault(); largaHold(e.pointerId, 0.05); var hp = HOLD[e.pointerId] = { tipo: 'piano' }; pianoNota(hp, kp); return; }
    var k = t.closest('.vsx .vk');
    if (k) {
      e.preventDefault(); var c = saxCard(k); k.classList.toggle('on'); k.setAttribute('aria-pressed', String(k.classList.contains('on')));
      saxMostra(c, null, false); SAXH[e.pointerId] = c; saxSoa(c); return;
    }
    var b = t.closest('[data-vblow]');
    if (b) { e.preventDefault(); var c2 = saxCard(b); b.classList.add('on'); saxMostra(c2, null, false); SAXH[e.pointerId] = c2; saxSoa(c2); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var k = e.target.closest && e.target.closest('.vsx .vk'); if (k) { e.preventDefault(); var c = saxCard(k); k.classList.toggle('on'); saxMostra(c, null, true); }
  });
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var sc = t.closest('[data-vscr]');
    if (sc) { var w0 = sc.closest('.vi').querySelector('.vi-wrap'); if (w0) w0.scrollBy({ left: 322 * (+sc.getAttribute('data-vscr')), behavior: 'smooth' }); return; }
    var go = t.closest('[data-vgo]');
    if (go) { var c = go.closest('.vi'), w = c.querySelector('.vi-wrap'), key = w.querySelector('.k[data-n="' + go.getAttribute('data-vgo') + '"]'); if (key) { var kr = key.getBoundingClientRect(), wr = w.getBoundingClientRect(); w.scrollTo({ left: w.scrollLeft + (kr.left - wr.left) - wr.width / 2 + kr.width / 2, behavior: 'smooth' }); } return; }
    var gps = t.closest('[data-vgp]');
    if (gps) { GP.forEach(function (c, i) { setTimeout(function () { toca('guitarra', c[1], 2.6); if (c[2]) toca('guitarra', c[2], 2.6); }, i * 300); }); return; }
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
      try { window.Som.precarregar(voz); } catch (x) {}
      try { localStorage.setItem('sax', JSON.stringify(voz)); if (window.NDO && window.NDO.setSax) window.NDO.setSax(voz); } catch (x) {}
      saxMostra(c4, null, true); return;
    }
    var cl = t.closest('[data-vclear]'); if (cl) { var c5 = cl.closest('.vi'); saxPoe(c5, [0, 0, 0, 0, 0, 0, 0]); saxMostra(c5, null, true); return; }
    var ex = t.closest('[data-vex]'); if (ex) { var c6 = ex.closest('.vi'); saxMostra(c6, +ex.getAttribute('data-vex'), true); return; }
    var vn = t.closest('[data-vnota]');
    if (vn) { var c7 = vn.closest('.vi'), r = (window.NDO_SAXDATA || [])[+vn.getAttribute('data-vnota')]; if (r) { saxPoe(c7, r[1]); var cand = saxLer(c7).cand, ix = cand.indexOf(r); saxMostra(c7, ix < 0 ? null : ix, true); } }
  });

  function inicia(r) {
    precarrega(r);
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

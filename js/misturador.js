/* Misturador: ritmo, baixo, acordes, metrónomo e nota de fundo para tocar por cima. */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, $ = A.$, $$ = A.$$;

  var NOTAS = ['Dó', 'Dó♯', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Si♭', 'Si'];
  var COMPASSOS = { '2/4': { passos: 8, pulso: 4, tempos: 2 }, '3/4': { passos: 12, pulso: 4, tempos: 3 }, '4/4': { passos: 16, pulso: 4, tempos: 4 }, '6/8': { passos: 12, pulso: 6, tempos: 2 } };
  var ACORDES = { M: [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11] };
  // progressões: [grau em semitons, qualidade]
  var PROGS = {
    nenhuma: { n: 'Só ritmo (sem acordes)', c: [[0, 'M']] },
    i4: { n: 'I – IV – V – I', c: [[0, 'M'], [5, 'M'], [7, 'M'], [0, 'M']] },
    pop: { n: 'I – V – vi – IV (pop)', c: [[0, 'M'], [7, 'M'], [9, 'm'], [5, 'M']] },
    canon: { n: 'Cânone (Pachelbel)', c: [[0, 'M'], [7, 'M'], [9, 'm'], [4, 'm'], [5, 'M'], [0, 'M'], [5, 'M'], [7, 'M']] },
    blues: { n: 'Blues de 12 compassos', c: [[0, '7'], [0, '7'], [0, '7'], [0, '7'], [5, '7'], [5, '7'], [0, '7'], [0, '7'], [7, '7'], [5, '7'], [0, '7'], [7, '7']] },
    jazz: { n: 'ii – V – I (jazz)', c: [[2, 'm7'], [7, '7'], [0, 'M7'], [0, 'M7']] },
    menor: { n: 'Menor: i – iv – V – i', c: [[0, 'm'], [5, 'm'], [7, '7'], [0, 'm']] },
    andaluza: { n: 'Andaluza: i – ♭VII – ♭VI – V', c: [[0, 'm'], [10, 'M'], [8, 'M'], [7, 'M']] }
  };
  // estilos: padrões em passos (semicolcheias). k=bombo s=caixa h=prato/hat. bs=baixo (passos), ch=acordes (passos), sw=swing
  var ESTILOS = {
    rock: { n: 'Rock', c: ['4/4'], sw: 0, '4/4': { k: [0, 8, 10], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14], bs: [0, 4, 8, 12], ch: [0, 8] } },
    pop: { n: 'Pop', c: ['4/4'], sw: 0, '4/4': { k: [0, 6, 8], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14], bs: [0, 6, 8, 12], ch: [0, 4, 8, 12] } },
    swing: { n: 'Swing / jazz', c: ['4/4'], sw: 1, '4/4': { k: [0, 8], s: [6, 14], h: [0, 4, 6, 8, 12, 14], bs: [0, 4, 8, 12], ch: [0, 6, 8] } },
    blues: { n: 'Shuffle (blues)', c: ['4/4'], sw: 1, '4/4': { k: [0, 8], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14], bs: [0, 2, 4, 6, 8, 10, 12, 14], ch: [0, 8] } },
    bossa: { n: 'Bossa nova', c: ['4/4'], sw: 0, '4/4': { k: [0, 6, 8, 14], s: [3, 6, 10, 12], h: [0, 2, 4, 6, 8, 10, 12, 14], bs: [0, 6, 8, 14], ch: [2, 6, 10, 14] } },
    balada: { n: 'Balada', c: ['4/4'], sw: 0, '4/4': { k: [0, 10], s: [8], h: [0, 4, 8, 12], bs: [0, 8], ch: [0] } },
    marcha: { n: 'Marcha', c: ['2/4'], sw: 0, '2/4': { k: [0, 4], s: [2, 6], h: [0, 2, 4, 6], bs: [0, 4], ch: [2, 6] } },
    valsa: { n: 'Valsa', c: ['3/4'], sw: 0, '3/4': { k: [0], s: [4, 8], h: [0, 4, 8], bs: [0], ch: [4, 8] } },
    seis8: { n: '6/8 (compasso composto)', c: ['6/8'], sw: 0, '6/8': { k: [0], s: [6], h: [0, 2, 4, 6, 8, 10], bs: [0, 6], ch: [0, 6] } },
    pulso: { n: 'Só pulso (sem bateria)', c: ['2/4', '3/4', '4/4', '6/8'], sw: 0, def: { k: [], s: [], h: [], bs: [0], ch: [0] } }
  };

  var cfg = { bpm: 80, comp: '4/4', estilo: 'pop', prog: 'pop', tom: 0, vol: { met: 0.7, bat: 0.7, bai: 0.7, ace: 0.5, dro: 0, mestre: 0.9 }, mudo: {}, contagem: true };
  try { var g = JSON.parse(localStorage.getItem('ndo_mix') || '{}'); for (var k in g) if (k !== 'vol') cfg[k] = g[k]; if (g.vol) for (var j in g.vol) cfg.vol[j] = g.vol[j]; } catch (e) {}
  function grava() { try { localStorage.setItem('ndo_mix', JSON.stringify(cfg)); } catch (e) {} }

  var ctx = null, saida = null, ruido = null, a = null;
  var tocando = false, timer = null, proxT = 0, passo = 0, compasso = 0, contagem = 0, fila = [];
  var busses = {};
  function audio() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext; ctx = new AC();
      saida = ctx.createGain(); saida.connect(ctx.destination);
      ['met', 'bat', 'bai', 'ace', 'dro'].forEach(function (n) { var b = ctx.createGain(); b.connect(saida); busses[n] = b; });
      var len = ctx.sampleRate * 0.5, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      ruido = buf;
    }
    if (ctx.state === 'suspended') ctx.resume();
    aplicaVol();
    return ctx;
  }
  function aplicaVol() {
    if (!ctx) return;
    saida.gain.value = cfg.vol.mestre;
    ['met', 'bat', 'bai', 'ace', 'dro'].forEach(function (n) { busses[n].gain.value = cfg.mudo[n] ? 0 : cfg.vol[n]; });
  }
  function env(g, t, atq, dec, pico) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(pico, t + atq); g.gain.exponentialRampToValueAtTime(0.0001, t + atq + dec); }
  function clique(t, forte) {
    var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'square'; o.frequency.value = forte ? 1500 : 1000;
    env(g, t, 0.001, 0.05, forte ? 0.5 : 0.28); o.connect(g); g.connect(busses.met); o.start(t); o.stop(t + 0.08);
  }
  function bombo(t, v) {
    var o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    env(g, t, 0.002, 0.2, 0.9 * v); o.connect(g); g.connect(busses.bat); o.start(t); o.stop(t + 0.25);
  }
  function ruidoVoz(t, dur, freq, pico, tipo) {
    var s = ctx.createBufferSource(); s.buffer = ruido; var f = ctx.createBiquadFilter(); f.type = tipo; f.frequency.value = freq;
    var g = ctx.createGain(); env(g, t, 0.001, dur, pico); s.connect(f); f.connect(g); g.connect(busses.bat); s.start(t); s.stop(t + dur + 0.05);
  }
  function nota(bus, t, midi, dur, tipo, pico, filtro) {
    var o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = tipo; o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12); f.type = 'lowpass'; f.frequency.value = filtro || 1800;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(pico, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(busses[bus]); o.start(t); o.stop(t + dur + 0.05);
  }
  function estiloAtual() {
    var e = ESTILOS[cfg.estilo]; var p = e[cfg.comp] || e.def;
    if (!p) { e = ESTILOS.pulso; p = e.def; }
    return { e: e, p: p };
  }
  function acordeDe(c) {
    var ac = PROGS[cfg.prog].c[c % PROGS[cfg.prog].c.length];
    return { raiz: (cfg.tom + ac[0]) % 12, q: ac[1] };
  }
  function agenda(t, n, c) {
    var C = COMPASSOS[cfg.comp], st = estiloAtual(), p = st.p, pas = 60 / cfg.bpm / C.pulso;
    var atraso = st.e.sw && n % 4 === 2 ? pas * 0.667 : 0; var tt = t + atraso;
    // metrónomo: um clique por pulso
    if (n % C.pulso === 0) clique(t, n === 0);
    if (contagem > 0) return;
    if (p.k.indexOf(n) >= 0) bombo(tt, n === 0 ? 1 : 0.8);
    if (p.s.indexOf(n) >= 0) ruidoVoz(tt, 0.13, 1800, 0.55, 'highpass');
    if (p.h.indexOf(n) >= 0) ruidoVoz(tt, 0.04, 7000, n % C.pulso === 0 ? 0.28 : 0.16, 'highpass');
    var ac = acordeDe(c), iv = ACORDES[ac.q] || ACORDES.M;
    var raiz = 36 + ac.raiz; if (raiz > 42) raiz -= 12;
    if (cfg.prog !== 'nenhuma') {
      var bi = p.bs.indexOf(n);
      if (bi >= 0) {
        var m = raiz; if (cfg.estilo === 'swing' || cfg.estilo === 'blues') { var seq = [0, iv[1], iv[2], iv[2] === 7 ? 9 : iv[2]]; m = raiz + (cfg.estilo === 'swing' ? seq[bi % 4] : [0, 0, 4, 7, 9, 7, 4, 0][bi % 8] - (cfg.estilo === 'blues' && iv[1] === 3 ? 1 : 0)); }
        nota('bai', tt, m, pas * 3.4, 'triangle', 0.55, 700);
      }
      if (p.ch.indexOf(n) >= 0) iv.forEach(function (i) { nota('ace', tt, 60 + ac.raiz + i - (ac.raiz > 6 ? 12 : 0), pas * (cfg.estilo === 'balada' ? 14 : 3), 'sawtooth', 0.12, 1300); });
    }
    if (cfg.vol.dro > 0 && n === 0 && c % 1 === 0) { var r = 48 + cfg.tom; nota('dro', t, r, pas * C.passos * 1.02, 'sine', 0.6, 900); nota('dro', t, r + 7, pas * C.passos * 1.02, 'sine', 0.3, 900); }
  }
  function ciclo() {
    var C = COMPASSOS[cfg.comp], pas = 60 / cfg.bpm / C.pulso;
    while (proxT < ctx.currentTime + 0.15) {
      var n = passo, c = compasso;
      agenda(proxT, n, c);
      fila.push({ t: proxT, n: n, c: c, ct: contagem });
      proxT += pas; passo++;
      if (passo >= C.passos) { passo = 0; if (contagem > 0) contagem--; else compasso++; }
    }
  }
  function quadro() {
    if (!tocando) return;
    var agora = ctx.currentTime;
    while (fila.length && fila[0].t <= agora) { var f = fila.shift(); mostra(f); }
    requestAnimationFrame(quadro);
  }
  function mostra(f) {
    var C = COMPASSOS[cfg.comp];
    if (f.n % C.pulso === 0) {
      var k = f.n / C.pulso; $$('#mxdots i').forEach(function (d, i) { d.classList.toggle('on', i === k); });
    }
    var ci = $('#mxacorde'); if (!ci) return;
    if (f.ct > 0) { ci.textContent = 'Contagem…'; return; }
    if (cfg.prog === 'nenhuma') { ci.textContent = '♩'; return; }
    var ac = acordeDe(f.c), q = ac.q === 'M' ? '' : ac.q === 'M7' ? 'maj7' : ac.q;
    ci.textContent = NOTAS[ac.raiz] + q;
    var nx = acordeDe(f.c + 1); var pn = $('#mxprox'); if (pn) pn.textContent = 'Depois: ' + NOTAS[nx.raiz] + (nx.q === 'M' ? '' : nx.q === 'M7' ? 'maj7' : nx.q);
    var b = $('#mxbarra'); if (b) b.textContent = 'Compasso ' + (f.c % PROGS[cfg.prog].c.length + 1) + ' de ' + PROGS[cfg.prog].c.length;
  }
  function inicia() {
    audio(); parar(true); tocando = true; passo = 0; compasso = 0; contagem = cfg.contagem ? 1 : 0; fila = []; proxT = ctx.currentTime + 0.08;
    ciclo(); timer = setInterval(ciclo, 25); requestAnimationFrame(quadro);
    var b = $('#mxplay'); if (b) { b.textContent = '■ Parar'; b.classList.add('on'); }
  }
  function parar(sem) {
    tocando = false; clearInterval(timer); timer = null; fila = [];
    if (!sem) { var b = $('#mxplay'); if (b) { b.textContent = '▶ Começar'; b.classList.remove('on'); } $$('#mxdots i').forEach(function (d) { d.classList.remove('on'); }); var ci = $('#mxacorde'); if (ci) ci.textContent = '—'; }
    if (ctx && saida) { /* corta o que está agendado */ var s = saida; saida = ctx.createGain(); saida.gain.value = cfg.vol.mestre; saida.connect(ctx.destination); ['met', 'bat', 'bai', 'ace', 'dro'].forEach(function (n) { try { busses[n].disconnect(); } catch (e) {} busses[n].connect(saida); }); try { s.disconnect(); } catch (e) {} }
  }
  function aplicaMudanca() { grava(); if (tocando) { var C = COMPASSOS[cfg.comp]; if (passo >= C.passos) passo = 0; } }

  function pgMix(p) {
    // hash: #mix/<bpm>/<compasso com - em vez de />
    if (p && p[1] && +p[1] >= 40 && +p[1] <= 220) cfg.bpm = +p[1];
    if (p && p[2]) { var c = p[2].replace('-', '/'); if (COMPASSOS[c]) { cfg.comp = c; if (ESTILOS[cfg.estilo].c.indexOf(c) < 0 && cfg.estilo !== 'pulso') cfg.estilo = Object.keys(ESTILOS).filter(function (k) { return ESTILOS[k].c.indexOf(c) >= 0; })[0]; } }
    parar();
    var ests = Object.keys(ESTILOS).filter(function (k) { return ESTILOS[k].c.indexOf(cfg.comp) >= 0; });
    if (ests.indexOf(cfg.estilo) < 0) cfg.estilo = ests[0];
    var h = '<div class="stack"><div><span class="kicker">Ferramentas</span><h1>Misturador</h1><p class="muted" style="margin:6px 0 0">Põe o ritmo, o baixo e os acordes a tocar e toca por cima, como com uma banda. Usa auscultadores para ouvires melhor o teu instrumento.</p></div>' +
      '<div class="card mxtopo"><div class="mxdots" id="mxdots">' + Array.apply(null, Array(COMPASSOS[cfg.comp].tempos)).map(function () { return '<i></i>'; }).join('') + '</div>' +
      '<div class="mxacorde" id="mxacorde">—</div><div class="muted small" id="mxprox"> </div><div class="muted small" id="mxbarra"> </div>' +
      '<button class="btn gold mxplay" id="mxplay">▶ Começar</button></div>' +
      '<div class="card"><h3>Andamento e compasso</h3><div class="mxbpm"><button class="round" id="mxm" aria-label="Mais devagar">−</button><div><b id="mxb">' + cfg.bpm + '</b><small>batidas por minuto</small></div><button class="round" id="mxmais" aria-label="Mais depressa">+</button></div>' +
      '<input id="mxr" type="range" min="40" max="200" value="' + cfg.bpm + '" aria-label="Andamento" style="width:100%"><div class="mxrow"><button class="chip" id="mxtap">Bater o ritmo</button><label class="chip"><input type="checkbox" id="mxcont"' + (cfg.contagem ? ' checked' : '') + '> Contagem de entrada</label></div>' +
      '<div class="chips mxc" id="mxcomp">' + Object.keys(COMPASSOS).map(function (c) { return '<button class="chip' + (c === cfg.comp ? ' on' : '') + '" data-c="' + c + '">' + c + '</button>'; }).join('') + '</div></div>' +
      '<div class="card"><h3>Estilo de ritmo</h3><div class="chips mxc" id="mxest" style="flex-wrap:wrap">' + ests.map(function (k) { return '<button class="chip' + (k === cfg.estilo ? ' on' : '') + '" data-e="' + k + '">' + ESTILOS[k].n + '</button>'; }).join('') + '</div></div>' +
      '<div class="card"><h3>Tonalidade e acordes</h3><label class="small muted">Tonalidade</label><select id="mxtom" class="mxsel">' + NOTAS.map(function (n, i) { return '<option value="' + i + '"' + (i === cfg.tom ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select>' +
      '<label class="small muted" style="margin-top:8px;display:block">Sequência de acordes (um acorde por compasso)</label><select id="mxprog" class="mxsel">' + Object.keys(PROGS).map(function (k) { return '<option value="' + k + '"' + (k === cfg.prog ? ' selected' : '') + '>' + PROGS[k].n + '</option>'; }).join('') + '</select>' +
      '<p class="muted small" style="margin:8px 0 0">Para tocar com a melodia, escolhe a tonalidade da tua peça. As progressões menores e a "Andaluza" pedem tonalidades menores (a tónica é a nota escolhida).</p></div>' +
      '<div class="card"><h3>Mistura</h3>' + [['met', 'Metrónomo'], ['bat', 'Bateria'], ['bai', 'Baixo'], ['ace', 'Acordes'], ['dro', 'Nota de fundo (tónica)'], ['mestre', 'Volume geral']].map(function (r) {
        return '<div class="mxm"><label for="v_' + r[0] + '">' + r[1] + '</label><input id="v_' + r[0] + '" data-v="' + r[0] + '" type="range" min="0" max="1" step="0.05" value="' + cfg.vol[r[0]] + '">' + (r[0] === 'mestre' ? '' : '<button class="chip' + (cfg.mudo[r[0]] ? ' on' : '') + '" data-mu="' + r[0] + '" aria-pressed="' + !!cfg.mudo[r[0]] + '">Mudo</button>') + '</div>';
      }).join('') + '</div>' +
      '<div class="card"><h3>Como usar</h3><ul class="lista"><li>Escolhe o compasso da tua peça (está escrito a seguir à clave) e o andamento. Começa devagar.</li><li>Carrega em Começar: ouves um compasso de contagem e depois a banda.</li><li>Toca a melodia por cima. Podes pôr a partitura a tocar noutro separador ao mesmo tempo, ou tocar tu.</li><li>A "nota de fundo" ajuda a afinar: toca a tónica da tonalidade em contínuo.</li></ul></div></div>';
    view.innerHTML = h;
    var bx = $('#mxplay'); bx.onclick = function () { if (tocando) parar(); else inicia(); };
    function setBpm(v) { cfg.bpm = Math.max(40, Math.min(200, Math.round(v))); $('#mxb').textContent = cfg.bpm; $('#mxr').value = cfg.bpm; aplicaMudanca(); }
    $('#mxm').onclick = function () { setBpm(cfg.bpm - 2); }; $('#mxmais').onclick = function () { setBpm(cfg.bpm + 2); };
    $('#mxr').oninput = function () { setBpm(+this.value); };
    var taps = []; $('#mxtap').onclick = function () { var n = Date.now(); if (taps.length && n - taps[taps.length - 1] > 2000) taps = []; taps.push(n); if (taps.length > 1) { var d = (taps[taps.length - 1] - taps[0]) / (taps.length - 1); setBpm(60000 / d); } };
    $('#mxcont').onchange = function () { cfg.contagem = this.checked; grava(); };
    $$('#mxcomp .chip').forEach(function (b) { b.onclick = function () { cfg.comp = b.dataset.c; var ok = Object.keys(ESTILOS).filter(function (k) { return ESTILOS[k].c.indexOf(cfg.comp) >= 0; }); if (ok.indexOf(cfg.estilo) < 0) cfg.estilo = ok[0]; grava(); pgMix(); }; });
    $$('#mxest .chip').forEach(function (b) { b.onclick = function () { cfg.estilo = b.dataset.e; grava(); $$('#mxest .chip').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    $('#mxtom').onchange = function () { cfg.tom = +this.value; grava(); };
    $('#mxprog').onchange = function () { cfg.prog = this.value; compasso = 0; grava(); };
    $$('input[data-v]').forEach(function (r) { r.oninput = function () { cfg.vol[r.dataset.v] = +r.value; aplicaVol(); grava(); }; });
    $$('button[data-mu]').forEach(function (b) { b.onclick = function () { cfg.mudo[b.dataset.mu] = !cfg.mudo[b.dataset.mu]; b.classList.toggle('on', !!cfg.mudo[b.dataset.mu]); b.setAttribute('aria-pressed', String(!!cfg.mudo[b.dataset.mu])); aplicaVol(); grava(); }; });
  }
  window.addEventListener('hashchange', function () { if (!/^#mix/.test(location.hash)) parar(true); });
  window.NDO_ROTAS = window.NDO_ROTAS || {}; window.NDO_ROTAS.mix = pgMix;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.mix = '';
  if (/^#mix(\/|$)/.test(location.hash)) A.route();
})();

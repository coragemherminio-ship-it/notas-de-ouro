/* Afinador profissional: ponteiro, cêntimos, histórico, onda, referência ajustável, gravação e metrónomo. */
(function () {
  'use strict';
  var P = window.Pitch, NDO = window.NDO;
  if (!P || !NDO) return;
  var $ = NDO.$, $$ = NDO.$$;
  function ls(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function ss(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lg() { return (window.NDO_I18N && window.NDO_I18N.lang) || 'pt'; }
  function tr(s) { return window.NDO_I18N ? window.NDO_I18N.t(s) : s; }

  var NOMES = {
    pt: ['Dó', 'Ré♭', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Sol♭', 'Sol', 'Lá♭', 'Lá', 'Si♭', 'Si'],
    fr: ['Do', 'Ré♭', 'Ré', 'Mi♭', 'Mi', 'Fa', 'Sol♭', 'Sol', 'La♭', 'La', 'Si♭', 'Si'],
    es: ['Do', 'Re♭', 'Re', 'Mi♭', 'Mi', 'Fa', 'Sol♭', 'Sol', 'La♭', 'La', 'Si♭', 'Si'],
    it: ['Do', 'Re♭', 'Re', 'Mi♭', 'Mi', 'Fa', 'Sol♭', 'Sol', 'La♭', 'La', 'Si♭', 'Si'],
    ru: ['до', 'ре♭', 'ре', 'ми♭', 'ми', 'фа', 'соль♭', 'соль', 'ля♭', 'ля', 'си♭', 'си'],
    en: ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'],
    de: ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'H'],
    zh: ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B']
  };
  var LETRAS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
  function nome(m) { return (NOMES[lg()] || NOMES.pt)[((m % 12) + 12) % 12]; }
  function letra(m) { return LETRAS[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1); }

  var CS = { violino: [{ m: 55 }, { m: 62 }, { m: 69 }, { m: 76 }], viola: [{ m: 40 }, { m: 45 }, { m: 50 }, { m: 55 }, { m: 59 }, { m: 64 }],
    guitarra: [45, 47, 50, 57, 59, 62, 64, 69, 71].map(function (m) { return { m: m }; }),
    guitarraC: [43, 45, 48, 55, 57, 60, 62, 67, 69].map(function (m) { return { m: m }; }) };
  var CDEF = { violino: 2, viola: 1, guitarra: 7, guitarraC: 7 };
  var INSTS = { violino: { add: 0, fmin: 170, fmax: 1500, n: 'Violino' }, alto: { add: 9, fmin: 100, fmax: 1000, n: 'Sax alto' }, tenor: { add: 14, fmin: 85, fmax: 900, n: 'Sax tenor' }, viola: { add: 0, fmin: 70, fmax: 1400, n: 'Viola' }, piano: { add: 0, fmin: 60, fmax: 2200, n: 'Piano' }, guitarra: { add: 0, fmin: 90, fmax: 1100, n: 'Guit. Lisboa' }, guitarraC: { add: 0, fmin: 80, fmax: 1000, n: 'Guit. Coimbra' }, cromatico: { add: 0, fmin: 70, fmax: 1600, n: 'Cromático' } };
  var C = { inst: ls('afin_inst', null), ref: ls('afin_ref', 440), lock: -1 };
  if (!C.inst) { var v = NDO.voz(); C.inst = (v === 'violino' || v === 'viola' || v === 'piano' || v === 'guitarra') ? v : v; }
  if (!INSTS[C.inst]) C.inst = 'violino';

  var T = { ctx: null, stream: null, an: null, buf: null, timer: null, raf: 0, hist: [], last: 0, cents: null, agulha: 0, alvo: 0, trace: [], on: false, drone: null, rec: null, recChunks: [], recT0: 0, recTimer: null };
  var M = { on: false, ctx: null, timer: null, next: 0, bpm: ls('bpm', 60), i: 0 };

  function freqDe(m) { return C.ref * Math.pow(2, (m - 69) / 12); }
  function midiDe(f) { return 69 + 12 * Math.log2(f / C.ref); }
  function fmt(f) { return f.toFixed(1).replace('.', ','); }
  function mediana(a) { var s = a.slice().sort(function (x, y) { return x - y; }); return s[s.length >> 1]; }

  // ---------- microfone ----------
  function parar() {
    if (T.rec) pararRec(true);
    if (T.timer) clearInterval(T.timer); T.timer = null;
    if (T.raf) cancelAnimationFrame(T.raf); T.raf = 0;
    T.on = false; T.hist = []; T.cents = null;
    if (T.stream) T.stream.getTracks().forEach(function (t) { t.stop(); });
    if (T.ctx) { try { T.ctx.close(); } catch (e) {} }
    T.stream = null; T.ctx = null; T.an = null; pararDrone();
  }
  function erro(e) {
    var m = 'Não consegui ligar o microfone.';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) m = 'Este navegador ou endereço não permite usar o microfone. O site tem de abrir em https.';
    else if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) m = 'O microfone está bloqueado. Permite o microfone para este site nas definições do navegador e tenta outra vez.';
    else if (e && e.name === 'NotFoundError') m = 'Não encontrei nenhum microfone neste aparelho.';
    var el = $('#micerr'); if (el) { el.textContent = tr(m); el.hidden = false; }
  }
  async function ligar() {
    var er = $('#micerr'); if (er) er.hidden = true;
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('sem');
      T.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      var AC = window.AudioContext || window.webkitAudioContext;
      T.ctx = new AC(); if (T.ctx.resume) await T.ctx.resume();
      var src = T.ctx.createMediaStreamSource(T.stream);
      T.an = T.ctx.createAnalyser(); T.an.fftSize = 4096; src.connect(T.an);
      T.buf = new Float32Array(T.an.fftSize); T.on = true; T.hist = []; T.last = 0; T.trace = [];
      T.timer = setInterval(tick, 33); T.raf = requestAnimationFrame(anima);
      botoes();
      return true;
    } catch (e) { parar(); erro(e); botoes(); return false; }
  }
  function tick() {
    if (!T.an) return;
    T.an.getFloatTimeDomainData(T.buf);
    var I = INSTS[C.inst], now = Date.now();
    var r = P.yin(T.buf, T.ctx.sampleRate, { fmin: I.fmin, fmax: I.fmax, minRms: 0.0015, threshold: 0.15, fallback: 0.65 });
    var rms = 0, k; for (k = 0; k < T.buf.length; k += 4) rms += T.buf[k] * T.buf[k]; rms = Math.sqrt(rms / (T.buf.length / 4));
    var nv = $('#tnivel'); if (nv) nv.style.width = Math.min(100, rms * 2500) + '%';
    if (rms > 0.0015) T.semSom = 0; else T.semSom = (T.semSom || 0) + 1;
    if (T.semSom > 100 && $('#tstatus') && T.cents === null) estado(tr('Não ouço som. Aproxima o instrumento do microfone.'), 'idle');
    if (r && r.prob > 0.5) { T.hist.push(r.freq); if (T.hist.length > 7) T.hist.shift(); T.last = now; }
    else if (now - T.last > 700) { T.hist = []; T.fs = null; }
    var f = T.hist.length >= 3 ? mediana(T.hist) : null;
    // suaviza a frequência para o ponteiro não tremer
    if (f !== null) { if (T.fs && Math.abs(1200 * Math.log2(f / T.fs)) < 80) T.fs = Math.exp(Math.log(T.fs) + 0.25 * (Math.log(f) - Math.log(T.fs))); else T.fs = f; f = T.fs; } else T.fs = null;
    leitura(f);
    T.trace.push(f === null ? null : T.cents); if (T.trace.length > 220) T.trace.shift();
  }

  // ---------- leitura ----------
  function alvoMidi(f) {
    var m = midiDe(f);
    if (CS[C.inst] && C.lock >= 0) return CS[C.inst][C.lock].m;
    if (T.nota != null && Math.abs(m - T.nota) < 0.7) return T.nota; // não muda de nota por oscilações pequenas
    T.nota = Math.round(m); return T.nota;
  }
  function leitura(f) {
    var big = $('#tn'), sub = $('#ts'), hzv = $('#thz'), alt = $('#talvo'), box = $('#tcents');
    if (!big) return;
    if (f === null) {
      T.cents = null; T.nota = null; big.textContent = '–'; big.className = 'tn off'; sub.textContent = ''; hzv.textContent = ''; box.textContent = '—'; alt.textContent = '';
      $$('.cordas button').forEach(function (b) { b.classList.remove('hit'); });
      if (!(T.semSom > 100)) estado(tr('A ouvir… toca uma nota.'), 'idle'); return;
    }
    var m = alvoMidi(f), alvoF = freqDe(m), c = 1200 * Math.log2(f / alvoF);
    T.cents = c; T.alvo = Math.max(-50, Math.min(50, c));
    var I = INSTS[C.inst], esc = m + I.add;
    big.textContent = nome(I.add ? esc : m); big.className = 'tn ' + (Math.abs(c) <= 5 ? 'ok' : Math.abs(c) <= 15 ? 'near' : 'bad');
    sub.textContent = I.add ? (tr('Escreves') + ' ' + letra(esc) + ' · ' + tr('Soa') + ' ' + letra(m)) : letra(m);
    hzv.textContent = fmt(f) + ' Hz';
    alt.textContent = letra(m) + ': ' + fmt(alvoF) + ' Hz';
    var cr = Math.round(c); box.textContent = (cr > 0 ? '+' : '') + cr + '¢';
    if (CS[C.inst]) {
      var idx = 0, best = 1e9; CS[C.inst].forEach(function (x, i) { var d = Math.abs(m - x.m); if (d < best) { best = d; idx = i; } });
      $$('.cordas button').forEach(function (b, i) { b.classList.toggle('hit', i === idx && best === 0); });
    }
    var a = Math.abs(c);
    if (a <= 5) estado(tr('Afinada. Muito bem!'), 'ok');
    else estado((a > 25 ? tr('Muito') + ' ' : '') + (c < 0 ? tr('baixa') : tr('alta')) + '. ' + (c < 0 ? tr('Sobe a afinação.') : tr('Desce a afinação.')), '');
  }
  function estado(t, cls) { var s = $('#tstatus'); if (s) { s.textContent = t; s.className = 'status ' + (cls || 'idle'); } }

  // ---------- desenho ----------
  var ANG = 78; // graus para ±50 cêntimos
  function gaugeSvg() {
    var cx = 160, cy = 168, r = 128, s = '';
    s += '<path d="' + arco(cx, cy, r + 14, -5 * ANG / 50, 5 * ANG / 50) + '" class="gzone"/>';
    for (var c = -50; c <= 50; c += 2) {
      var maj = c % 10 === 0, a = (c * ANG / 50 - 90) * Math.PI / 180, r1 = r - (maj ? 18 : 9), r2 = r;
      var col = Math.abs(c) <= 5 ? ' ok' : '';
      s += '<line x1="' + (cx + r1 * Math.cos(a)).toFixed(1) + '" y1="' + (cy + r1 * Math.sin(a)).toFixed(1) + '" x2="' + (cx + r2 * Math.cos(a)).toFixed(1) + '" y2="' + (cy + r2 * Math.sin(a)).toFixed(1) + '" class="gt' + (maj ? ' maj' : '') + col + '"/>';
      if (maj) { var rl = r + 18; s += '<text x="' + (cx + rl * Math.cos(a)).toFixed(1) + '" y="' + (cy + rl * Math.sin(a) + 4).toFixed(1) + '" class="gl' + col + '" text-anchor="middle">' + Math.abs(c) + '</text>'; }
    }
    s += '<g id="agulha" style="transform-origin:' + cx + 'px ' + cy + 'px"><line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - r + 4) + '" class="gagulha"/><circle cx="' + cx + '" cy="' + cy + '" r="9" class="gpivo"/></g>';
    return '<svg viewBox="0 8 320 174" class="gauge" aria-hidden="true">' + s + '</svg>';
  }
  function arco(cx, cy, r, a1, a2) {
    function p(a) { var x = (a - 90) * Math.PI / 180; return (cx + r * Math.cos(x)).toFixed(1) + ' ' + (cy + r * Math.sin(x)).toFixed(1); }
    return 'M ' + p(a1) + ' A ' + r + ' ' + r + ' 0 0 1 ' + p(a2);
  }
  function anima() {
    if (!T.on) return;
    var alvo = T.cents === null ? 0 : T.alvo;
    T.agulha += (alvo - T.agulha) * 0.18;
    var g = $('#agulha');
    if (g) { g.style.transform = 'rotate(' + (T.agulha * ANG / 50).toFixed(2) + 'deg)'; g.classList.toggle('ok', T.cents !== null && Math.abs(T.cents) <= 5); g.classList.toggle('off', T.cents === null); }
    desenha();
    T.raf = requestAnimationFrame(anima);
  }
  function desenha() {
    var h = $('#thist'), w = $('#tonda');
    if (h) {
      var x = h.getContext('2d'), W = h.width, H = h.height;
      x.clearRect(0, 0, W, H);
      x.fillStyle = 'rgba(111,200,140,.14)'; x.fillRect(0, H * 0.45, W, H * 0.1);
      x.strokeStyle = 'rgba(212,170,82,.18)'; x.lineWidth = 1;
      for (var k = 0; k <= 8; k++) { var yy = H * k / 8; x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke(); }
      x.fillStyle = 'rgba(245,232,204,.6)'; x.font = '11px Inter,sans-serif';
      [40, 20, 0, -20, -40].forEach(function (c) { x.fillText(String(c), 3, H * (0.5 - c / 100) + 4); });
      var n = T.trace.length, step = W / 220; x.lineWidth = 2.5; x.lineCap = 'round';
      var prev = null;
      T.trace.forEach(function (c, i) {
        if (c === null) { prev = null; return; }
        var cc = Math.max(-50, Math.min(50, c)), px = W - (n - i) * step, py = H * (0.5 - cc / 100);
        x.strokeStyle = Math.abs(c) <= 5 ? '#8FD3A0' : '#E9C976';
        if (prev) { x.beginPath(); x.moveTo(prev[0], prev[1]); x.lineTo(px, py); x.stroke(); }
        prev = [px, py];
      });
    }
    if (w && T.buf) {
      var y = w.getContext('2d'), WW = w.width, HH = w.height; y.clearRect(0, 0, WW, HH);
      y.strokeStyle = '#D4AA52'; y.lineWidth = 1.5; y.beginPath();
      var len = T.buf.length, st = Math.floor(len / WW) || 1;
      for (var i = 0; i < WW; i++) { var v = T.buf[i * st] || 0; var yy2 = HH / 2 - v * HH * 1.6; if (i === 0) y.moveTo(i, yy2); else y.lineTo(i, yy2); }
      y.stroke();
    }
  }

  // ---------- nota de referência (diapasão) ----------
  function alvoDrone() {
    if (CS[C.inst]) return CS[C.inst][C.lock >= 0 ? C.lock : CDEF[C.inst]].m;
    if (C.inst === 'cromatico' || C.inst === 'piano') return 69;
    return 58;
  }
  function pararDrone() { if (T.drone) { try { T.drone.g.gain.setTargetAtTime(0.0001, T.drone.c.currentTime, 0.05); T.drone.o.stop(T.drone.c.currentTime + 0.3); } catch (e) {} T.drone = null; } var b = $('#fork'); if (b) b.setAttribute('aria-pressed', 'false'); }
  function drone() {
    if (T.drone) { pararDrone(); return; }
    var AC = window.AudioContext || window.webkitAudioContext, c = (window.Som && Som.ctx) ? Som.ctx() : new AC();
    var o = c.createOscillator(), g = c.createGain(), o2 = c.createOscillator(), g2 = c.createGain();
    o.type = 'sine'; o.frequency.value = freqDe(alvoDrone()); o2.type = 'triangle'; o2.frequency.value = freqDe(alvoDrone()); g2.gain.value = 0.18;
    g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.exponentialRampToValueAtTime(0.5, c.currentTime + 0.05);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(c.destination); o.start(); o2.start();
    T.drone = { c: c, o: { stop: function (t) { o.stop(t); o2.stop(t); } }, g: g }; var b = $('#fork'); if (b) b.setAttribute('aria-pressed', 'true');
  }

  // ---------- gravação (IndexedDB) ----------
  var DB = null;
  function db() {
    return new Promise(function (res, rej) {
      if (DB) return res(DB);
      var q = indexedDB.open('notasdeouro', 1);
      q.onupgradeneeded = function () { q.result.createObjectStore('gravacoes', { keyPath: 'id' }); };
      q.onsuccess = function () { DB = q.result; res(DB); }; q.onerror = function () { rej(q.error); };
    });
  }
  function dbOp(modo, fn) { return db().then(function (d) { return new Promise(function (res, rej) { var t = d.transaction('gravacoes', modo), s = t.objectStore('gravacoes'), r = fn(s); t.oncomplete = function () { res(r && r.result); }; t.onerror = function () { rej(t.error); }; }); }); }
  function listaRec() { return dbOp('readonly', function (s) { return s.getAll(); }).then(function (a) { return (a || []).sort(function (x, y) { return y.id - x.id; }); }).catch(function () { return []; }); }
  function mmss(s) { s = Math.round(s); return ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + s % 60).slice(-2); }
  async function iniciarRec() {
    if (typeof MediaRecorder === 'undefined') { var e = $('#micerr'); if (e) { e.textContent = tr('O teu navegador não permite gravar.'); e.hidden = false; } return; }
    if (!T.on) { var ok = await ligar(); if (!ok) return; }
    var mime = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0];
    try { T.rec = new MediaRecorder(T.stream, mime ? { mimeType: mime } : undefined); } catch (e2) { T.rec = null; return; }
    T.recChunks = [];
    T.rec.ondataavailable = function (e3) { if (e3.data && e3.data.size) T.recChunks.push(e3.data); };
    T.rec.onstop = function () {
      var dur = (Date.now() - T.recT0) / 1000, tipo = T.rec ? T.rec.mimeType : 'audio/webm', chunks = T.recChunks; T.rec = null;
      if (T.recTimer) clearInterval(T.recTimer); T.recTimer = null;
      if (T.descarta) { T.descarta = false; return botoes(); }
      var blob = new Blob(chunks, { type: tipo || 'audio/webm' });
      dbOp('readwrite', function (s) { return s.put({ id: Date.now(), dur: dur, tipo: blob.type, blob: blob, inst: C.inst }); }).then(function () { botoes(); mostraRec(); }).catch(function () { botoes(); });
    };
    T.recT0 = Date.now(); T.rec.start(1000);
    T.recTimer = setInterval(function () { var t = $('#rectime'); if (t) t.textContent = mmss((Date.now() - T.recT0) / 1000); }, 500);
    botoes();
  }
  function pararRec(descarta) { if (T.rec) { T.descarta = !!descarta; try { T.rec.stop(); } catch (e) {} } }
  function mostraRec() {
    var box = $('#reclist'); if (!box) return;
    listaRec().then(function (a) {
      if (!a.length) { box.innerHTML = '<p class="muted">Ainda não tens gravações.</p>'; return; }
      box.innerHTML = '';
      a.slice(0, 20).forEach(function (r) {
        var url = URL.createObjectURL(r.blob), d = new Date(r.id), ext = /mp4/.test(r.tipo) ? 'm4a' : /ogg/.test(r.tipo) ? 'ogg' : 'webm';
        var li = document.createElement('div'); li.className = 'rec'; li.setAttribute('data-i18n-skip', '');
        li.innerHTML = '<div class="rh"><b>' + d.toLocaleDateString() + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + '</b><span>' + mmss(r.dur) + '</span></div><audio controls preload="none" src="' + url + '"></audio>' +
          '<div class="row"><a class="btn ghost sm" download="saxovyon-' + r.id + '.' + ext + '" href="' + url + '">' + tr('Descarregar') + '</a><button type="button" class="btn ghost sm" data-del="' + r.id + '">' + tr('Apagar') + '</button></div>';
        box.appendChild(li);
      });
      $$('[data-del]', box).forEach(function (b) { b.onclick = function () { dbOp('readwrite', function (s) { return s.delete(+b.dataset.del); }).then(mostraRec); }; });
    });
  }

  // ---------- metrónomo ----------
  function clique(t, forte) {
    var o = M.ctx.createOscillator(), g = M.ctx.createGain();
    o.frequency.value = forte ? 1500 : 1000; g.gain.setValueAtTime(0.7, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    o.connect(g); g.connect(M.ctx.destination); o.start(t); o.stop(t + 0.07);
  }
  function agenda() { while (M.next < M.ctx.currentTime + 0.12) { clique(M.next, M.i % 4 === 0); M.next += 60 / M.bpm; M.i++; } }
  function metro() {
    if (M.on) { M.on = false; clearInterval(M.timer); } else {
      var AC = window.AudioContext || window.webkitAudioContext; M.ctx = M.ctx || new AC(); if (M.ctx.resume) M.ctx.resume();
      M.on = true; M.i = 0; M.next = M.ctx.currentTime + 0.08; M.timer = setInterval(agenda, 25); agenda();
    }
    botoes();
  }
  function pararMetro() { M.on = false; clearInterval(M.timer); }

  // ---------- página ----------
  function botoes() {
    var m = $('#mic'), r = $('#rec'), pl = $('#mplay');
    if (m) { m.textContent = T.on ? tr('Parar') : tr('Ouvir'); m.className = 'tbtn mic' + (T.on ? ' on' : ''); }
    if (r) { r.className = 'tbtn rec' + (T.rec ? ' on' : ''); r.innerHTML = '<i></i><span data-i18n-skip>' + (T.rec ? '<b id="rectime">' + mmss((Date.now() - T.recT0) / 1000) + '</b>' : 'REC') + '</span>'; }
    if (pl) pl.textContent = M.on ? '■' : '▶';
  }
  function pagina() {
    var vz0 = NDO.voz(); if (vz0 !== C.seenVoz) { C.seenVoz = vz0; if (INSTS[vz0]) { C.inst = vz0; C.lock = -1; } }
    var I = INSTS[C.inst];
    var h = '<div class="afin"><div class="stack">' +
      '<div class="seg four six" role="group" aria-label="' + tr('Instrumento') + '">' + ['violino', 'viola', 'guitarra', 'guitarraC', 'piano', 'alto', 'tenor', 'cromatico'].map(function (k) { return '<button data-ai="' + k + '" aria-pressed="' + (C.inst === k) + '">' + tr(INSTS[k].n) + '</button>'; }).join('') + '</div>' +
      '<div class="tbar"><button type="button" id="mic" class="tbtn mic"></button><button type="button" id="rec" class="tbtn rec" aria-label="REC"></button>' +
      '<button type="button" id="fork" class="tbtn fork" aria-pressed="false" aria-label="' + tr('Ouvir a nota') + '"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 3v8a4 4 0 0 0 8 0V3M12 15v6"/><path d="M4 7c-1 2-1 4 0 6M20 7c1 2 1 4 0 6" opacity=".6"/></svg></button></div>' +
      '<div class="status idle" id="tstatus" role="status" aria-live="polite">' + tr('Carrega em Ouvir e toca uma nota.') + '</div><div class="nivel" aria-hidden="true"><i id="tnivel"></i></div>' +
      '<div class="tmet"><span data-i18n-skip>♩ = <b id="bpmv">' + M.bpm + '</b></span><button type="button" id="mmenos" aria-label="−">−</button><button type="button" id="mplay" aria-label="' + tr('Metrónomo') + '">▶</button><button type="button" id="mmais" aria-label="+">+</button></div>' +
      '<div class="tcard" data-i18n-skip><div class="thead"><span>A4 = <button type="button" id="rmenos" aria-label="−">−</button><b id="refv">' + C.ref + '</b> Hz<button type="button" id="rmais" aria-label="+">+</button></span><span id="talvo" class="talvo"></span></div>' +
      '<div class="gwrap">' + gaugeSvg() + '<div class="tcents" id="tcents">—</div></div>' +
      '<div class="tn off" id="tn">–</div><div class="ts" id="ts"></div><div class="thz" id="thz"></div></div>' +
      '';
    if (CS[C.inst]) h += '<div class="cordas c' + CS[C.inst].length + '" data-i18n-skip>' + CS[C.inst].map(function (c, i) { return '<button type="button" data-c="' + i + '" aria-pressed="' + (C.lock === i) + '"><b>' + nome(c.m) + '</b><small>' + letra(c.m) + '</small></button>'; }).join('') + '</div><p class="muted sm">' + tr('Toca numa corda para afinar só essa.') + '</p>' + ((C.inst === 'guitarra' || C.inst === 'guitarraC') ? '<div class="tip">' + tr('Guitarra portuguesa: tem 12 cordas em 6 ordens (pares). Nas ordens mais graves, cada par tem uma corda grave e outra uma oitava acima, por isso há duas notas iguais com alturas diferentes. Afina uma corda de cada vez, tapando as outras com a mão. Afinação de Lisboa: Lá Si Ré (graves) e Mi, Lá, Si (agudas). A de Coimbra é um tom abaixo.') + '</div>' : '');
    else if (C.inst === 'piano') h += '<div class="tip">' + tr('Piano: toca uma tecla e vê se está afinada. Um piano acústico só deve ser afinado por um afinador de pianos; este afinador serve para um teclado ou piano digital, para treinar o ouvido e para confirmar a altura de uma nota. Toca no diapasão (Lá 440) para comparares.') + '</div>';
    else if (C.inst !== 'cromatico') h += '<div class="tip">' + tr('Afinação do saxofone: toca') + ' <b data-i18n-skip>' + nome((C.inst === 'alto' ? 58 + 9 : 58 + 14)) + '</b> ' + tr('no teu saxofone. Deve soar Si♭ (A4 ajustado acima). Se estiver baixo, empurra a boquilha para dentro; se estiver alto, puxa-a para fora.') + '</div>';
    h += '<div id="micerr" class="note-err" hidden role="alert"></div>' +
      '<h3>' + tr('Histórico') + '</h3><canvas id="thist" width="640" height="220" class="tcv"></canvas><canvas id="tonda" width="640" height="70" class="tcv"></canvas>' +
      '<h3>' + tr('Gravações') + '</h3><div id="reclist"></div></div></div>';
    NDO.view.innerHTML = h;
    ligaEv(); botoes(); mostraRec(); desenha();
  }
  function ligaEv() {
    $$('[data-ai]').forEach(function (b) { b.onclick = function () { C.inst = b.dataset.ai; C.lock = -1; ss('afin_inst', C.inst); var on = T.on; pararDrone(); T.hist = []; pagina(); }; });
    $$('[data-c]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.c; C.lock = C.lock === i ? -1 : i; $$('[data-c]').forEach(function (x, k) { x.setAttribute('aria-pressed', String(C.lock === k)); }); if (T.drone) { pararDrone(); drone(); } }; });
    $('#mic').onclick = function () { if (T.on) { parar(); leitura(null); botoes(); } else ligar(); };
    $('#rec').onclick = function () { if (T.rec) pararRec(); else iniciarRec(); };
    $('#fork').onclick = drone;
    function bpm(v) { M.bpm = Math.max(30, Math.min(240, v)); ss('bpm', M.bpm); $('#bpmv').textContent = M.bpm; }
    $('#mmenos').onclick = function () { bpm(M.bpm - 2); }; $('#mmais').onclick = function () { bpm(M.bpm + 2); }; $('#mplay').onclick = metro;
    function ref(v) { C.ref = Math.max(415, Math.min(466, v)); ss('afin_ref', C.ref); $('#refv').textContent = C.ref; if (T.drone) { pararDrone(); drone(); } }
    $('#rmenos').onclick = function () { ref(C.ref - 1); }; $('#rmais').onclick = function () { ref(C.ref + 1); };
  }
  function sai() { parar(); pararMetro(); }
  window.addEventListener('hashchange', function () { if (!/^#tuner/.test(location.hash)) sai(); });
  window.addEventListener('pagehide', sai);
  document.addEventListener('visibilitychange', function () { if (document.hidden && !T.rec) { if (T.on) { parar(); botoes(); } pararMetro(); } });
  window.NDO_ROTAS = window.NDO_ROTAS || {};
  window.NDO_ROTAS.tuner = function () { pagina(); };
  if (/^#tuner/.test(location.hash)) NDO.route();
})();

/* Misturador: banda de acompanhamento (bateria, baixo, acordes), metrónomo, nota de fundo e gravação. */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, $ = A.$, $$ = A.$$;

  var NOTAS = ['Dó', 'Dó♯', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Si♭', 'Si'];
  var LETRAS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11, DO: 0, RE: 2, MI: 4, FA: 5, SOL: 7, LA: 9, SI: 11 };
  var COMPASSOS = {
    '2/4': { passos: 8, pulso: 4, tempos: 2 }, '3/4': { passos: 12, pulso: 4, tempos: 3 }, '4/4': { passos: 16, pulso: 4, tempos: 4 },
    '5/4': { passos: 20, pulso: 4, tempos: 5 }, '6/8': { passos: 12, pulso: 6, tempos: 2 }, '12/8': { passos: 24, pulso: 6, tempos: 4 }
  };
  var QUAL = {
    '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], dim: [0, 3, 6], dim7: [0, 3, 6, 9], m7b5: [0, 3, 6, 10],
    aug: [0, 4, 8], sus4: [0, 5, 7], sus2: [0, 2, 7], '6': [0, 4, 7, 9], m6: [0, 3, 7, 9], '9': [0, 4, 7, 10, 14], add9: [0, 4, 7, 14], m9: [0, 3, 7, 10, 14], maj9: [0, 4, 7, 11, 14]
  };
  var ESCALA = { '': 'maior (jónico)', m: 'dórica ou menor natural', '7': 'mixolídia ou blues', m7: 'dórica', maj7: 'lídia ou maior', dim: 'diminuta', dim7: 'diminuta', m7b5: 'lócria', aug: 'tons inteiros', sus4: 'mixolídia', sus2: 'maior', '6': 'maior', m6: 'dórica', '9': 'mixolídia', add9: 'maior', m9: 'dórica', maj9: 'lídia' };
  function qNome(q) { return q === 'maj7' ? 'maj7' : q; }
  function nomeAc(c) { return NOTAS[c.r] + qNome(c.q) + (c.b != null && c.b !== c.r ? '/' + NOTAS[c.b] : ''); }

  /* Progressões em graus: [semitons, qualidade] por compasso (vários acordes no mesmo compasso com +) */
  var PROGS = {
    nenhuma: { n: 'Só ritmo (sem acordes)', c: [[[0, '']]] },
    i4: { n: 'I – IV – V – I', c: [[[0, '']], [[5, '']], [[7, '']], [[0, '']]] },
    pop: { n: 'I – V – vi – IV (pop)', c: [[[0, '']], [[7, '']], [[9, 'm']], [[5, '']]] },
    cinq: { n: 'I – vi – IV – V (anos 50)', c: [[[0, '']], [[9, 'm']], [[5, '']], [[7, '']]] },
    canon: { n: 'Cânone (Pachelbel)', c: [[[0, '']], [[7, '']], [[9, 'm']], [[4, 'm']], [[5, '']], [[0, '']], [[5, '']], [[7, '']]] },
    rock: { n: 'Rock: I – ♭VII – IV', c: [[[0, '']], [[10, '']], [[5, '']], [[5, '']]] },
    blues: { n: 'Blues de 12 compassos', c: [[[0, '7']], [[5, '7']], [[0, '7']], [[0, '7']], [[5, '7']], [[5, '7']], [[0, '7']], [[0, '7']], [[7, '7']], [[5, '7']], [[0, '7']], [[7, '7']]] },
    bluesj: { n: 'Blues de jazz (12 compassos)', c: [[[0, '7']], [[5, '7']], [[0, '7']], [[7, 'm7'], [0, '7']], [[5, '7']], [[5, 'dim7']], [[0, '7']], [[9, '7']], [[2, 'm7']], [[7, '7']], [[0, '7'], [9, '7']], [[2, 'm7'], [7, '7']]] },
    bluesm: { n: 'Blues menor (12 compassos)', c: [[[0, 'm7']], [[0, 'm7']], [[0, 'm7']], [[0, 'm7']], [[5, 'm7']], [[5, 'm7']], [[0, 'm7']], [[0, 'm7']], [[8, '']], [[7, '7']], [[0, 'm7']], [[7, '7']]] },
    jazz: { n: 'ii – V – I (jazz)', c: [[[2, 'm7']], [[7, '7']], [[0, 'maj7']], [[0, 'maj7']]] },
    jazz2: { n: 'I – vi – ii – V (jazz)', c: [[[0, 'maj7']], [[9, 'm7']], [[2, 'm7']], [[7, '7']]] },
    bossa: { n: 'Bossa: ii – V – I – VI', c: [[[2, 'm7']], [[7, '7']], [[0, 'maj7']], [[9, '7']]] },
    menor: { n: 'Menor: i – iv – V – i', c: [[[0, 'm']], [[5, 'm']], [[7, '7']], [[0, 'm']]] },
    menor2: { n: 'Menor: i – ♭VI – ♭III – ♭VII', c: [[[0, 'm']], [[8, '']], [[3, '']], [[10, '']]] },
    andaluza: { n: 'Andaluza: i – ♭VII – ♭VI – V', c: [[[0, 'm']], [[10, '']], [[8, '']], [[7, '']]] },
    uma: { n: 'Um só acorde (para improvisar)', c: [[[0, '']]] },
    umam: { n: 'Um só acorde menor (para improvisar)', c: [[[0, 'm7']]] },
    fadomenor: { n: 'Fado menor: i – iv – V7 – i – ♭VI – iv – V7 – i', c: [[[0, 'm']], [[5, 'm']], [[7, '7']], [[0, 'm']], [[8, '']], [[5, 'm']], [[7, '7']], [[0, 'm']]] },
    fadocorrido: { n: 'Fado corrido: i – V7 – i – V7 – i – iv – V7 – i', c: [[[0, 'm']], [[7, '7']], [[0, 'm']], [[7, '7']], [[0, 'm']], [[5, 'm']], [[7, '7']], [[0, 'm']]] },
    fadomaior: { n: 'Fado em tom maior: I – V7 – I – IV – V7 – I', c: [[[0, '']], [[7, '7']], [[0, '']], [[5, '']], [[7, '7']], [[0, '']]] }
  };

  /* Estilos por compasso: k bombo, s caixa, r aro (rim), h hat fechado, o hat aberto, d ride, bs baixo, ch acordes */
  var ESTILOS = {
    rock: { n: 'Rock', sw: 0, '4/4': { k: [0, 8, 10], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14], bs: [0, 2, 4, 6, 8, 10, 12, 14], br: 'r8', ch: [0, 8], cm: 'stab' }, '5/4': { k: [0, 12], s: [8, 16], h: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18], bs: [0, 4, 8, 12, 16], br: 'r', ch: [0, 12], cm: 'stab' } },
    pop: { n: 'Pop', sw: 0, '4/4': { k: [0, 6, 8], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14], bs: [0, 6, 8, 12], br: 'rf', ch: [0, 6, 8, 12], cm: 'stab' } },
    funk: { n: 'Funk', sw: 0, '4/4': { k: [0, 3, 10], s: [4, 12], g: [7, 9, 15], h: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], bs: [0, 3, 6, 10, 12], br: 'funk', ch: [2, 6, 10, 14], cm: 'stab' } },
    reggae: { n: 'Reggae', sw: 0, '4/4': { k: [8], r: [8], h: [0, 2, 4, 6, 8, 10, 12, 14], bs: [0, 6, 8, 12], br: 'r', ch: [2, 6, 10, 14], cm: 'stab' } },
    country: { n: 'Country', sw: 0, '4/4': { k: [0, 8], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14], bs: [0, 4, 8, 12], br: 'rf2', ch: [2, 6, 10, 14], cm: 'strum' } },
    swing: { n: 'Swing (jazz)', sw: 1, '4/4': { k: [0, 4, 8, 12], kv: 0.35, d: [0, 4, 6, 8, 12, 14], h: [4, 12], bs: [0, 4, 8, 12], br: 'walk', ch: [6, 14], cm: 'stab' } },
    shuffle: { n: 'Shuffle (blues)', sw: 1, '4/4': { k: [0, 8], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14], bs: [0, 2, 4, 6, 8, 10, 12, 14], br: 'boogie', ch: [0, 8], cm: 'stab' } },
    bossa: { n: 'Bossa nova', sw: 0, '4/4': { k: [0, 6, 8, 14], r: [0, 6, 12], h: [0, 2, 4, 6, 8, 10, 12, 14], bs: [0, 6, 8, 14], br: 'rf', ch: [0, 3, 6, 10, 12], cm: 'stab' } },
    balada: { n: 'Balada', sw: 0, '4/4': { k: [0, 10], s: [8], h: [0, 4, 8, 12], bs: [0, 8], br: 'r', ch: [0, 2, 4, 6, 8, 10, 12, 14], cm: 'arp' } },
    samba: { n: 'Samba', sw: 0, '2/4': { k: [0, 4], r: [2, 5, 7], h: [0, 1, 2, 3, 4, 5, 6, 7], bs: [0, 3, 4, 7], br: 'rf', ch: [0, 3, 4, 6], cm: 'stab' } },
    fado: { n: 'Fado (viola e baixo)', sw: 0, '4/4': { k: [], s: [], h: [], bs: [0, 8], br: 'r', ch: [4, 6, 12, 14], cm: 'strum' }, '2/4': { k: [], s: [], h: [], bs: [0], br: 'r', ch: [2, 3, 6, 7], cm: 'strum' } },
    tango: { n: 'Tango / habanera', sw: 0, '2/4': { k: [0, 4], s: [3, 7], h: [0, 3, 4, 6], bs: [0, 3, 4, 6], br: 'r', ch: [0, 3, 4, 6], cm: 'stab' } },
    marcha: { n: 'Marcha', sw: 0, '2/4': { k: [0, 4], s: [2, 6], h: [0, 2, 4, 6], bs: [0, 4], br: 'rf', ch: [2, 6], cm: 'stab' } },
    polca: { n: 'Polca', sw: 0, '2/4': { k: [0, 4], s: [2, 6], h: [0, 2, 4, 6], bs: [0, 4], br: 'rf', ch: [2, 6], cm: 'stab' } },
    valsa: { n: 'Valsa', sw: 0, '3/4': { k: [0], s: [], h: [0, 4, 8], bs: [0], br: 'r', ch: [4, 8], cm: 'stab' } },
    jvalsa: { n: 'Valsa de jazz', sw: 1, '3/4': { k: [0], kv: 0.4, d: [0, 4, 6, 8], h: [4], bs: [0, 4, 8], br: 'walk', ch: [4, 8], cm: 'stab' } },
    seis8: { n: '6/8 (balada)', sw: 0, '6/8': { k: [0], s: [6], h: [0, 2, 4, 6, 8, 10], bs: [0, 6], br: 'rf', ch: [0, 2, 4, 6, 8, 10], cm: 'arp' } },
    blues128: { n: 'Blues lento 12/8', sw: 0, '12/8': { k: [0, 12], s: [6, 18], h: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], bs: [0, 6, 12, 18], br: 'r', ch: [0, 12], cm: 'stab' } },
    pulso: { n: 'Só pulso (sem bateria)', sw: 0, def: { k: [], s: [], h: [], bs: [0], br: 'r', ch: [0], cm: 'stab' } }
  };
  var SONS_BAIXO = { eletrico: 'Baixo elétrico', contra: 'Contrabaixo', sint: 'Sintetizador' };
  var SONS_ACORDE = { piano: 'Piano', guitarra: 'Guitarra', cordas: 'Cordas', orgao: 'Órgão' };
  var SONS_MET = { click: 'Clique', madeira: 'Madeira', sino: 'Sino' };

  var PADRAO = { bpm: 80, comp: '4/4', estilo: 'pop', prog: 'pop', custom: 'C Am F G', tom: 0, bai: 'eletrico', ace: 'piano', met: 'click', sub: 0, balanco: -1, humano: true, viradas: true, contagem: true,
    treino: { on: false, passo: 4, cada: 4, max: 140 }, vol: { met: 0.6, bat: 0.7, bai: 0.7, ace: 0.55, dro: 0, mestre: 0.9 }, mudo: {} };
  var cfg = JSON.parse(JSON.stringify(PADRAO));
  try { var g = JSON.parse(localStorage.getItem('ndo_mix2') || '{}'); for (var k in g) if (typeof g[k] !== 'object') cfg[k] = g[k]; ['vol', 'mudo', 'treino'].forEach(function (o) { if (g[o]) for (var j in g[o]) cfg[o][j] = g[o][j]; }); } catch (e) {}
  function grava() { try { localStorage.setItem('ndo_mix2', JSON.stringify(cfg)); } catch (e) {} }

  /* ---------- acordes ---------- */
  function lerAcorde(t) {
    t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    var m = /^(do|re|mi|fa|sol|la|si|[a-g])([#♯b♭]?)([^\/]*)(?:\/(do|re|mi|fa|sol|la|si|[a-g])([#♯b♭]?))?$/i.exec(t.trim());
    if (!m) return null;
    var r = LETRAS[m[1].toUpperCase()]; if (r == null) return null;
    if (m[2] === '#' || m[2] === '♯') r++; else if (m[2] === 'b' || m[2] === '♭') r--;
    var q = m[3].replace('min', 'm').replace('M7', 'maj7').replace('Maj7', 'maj7').replace('Δ', 'maj7').replace('°', 'dim').replace('ø', 'm7b5').replace('-m', 'm').replace('-', 'm'); if (q === 'M') q = '';
    if (!QUAL[q]) return null;
    var b = null; if (m[4]) { b = LETRAS[m[4].toUpperCase()]; if (b == null) return null; if (m[5] === '#' || m[5] === '♯') b++; else if (m[5] === 'b' || m[5] === '♭') b--; b = ((b % 12) + 12) % 12; }
    return { r: ((r % 12) + 12) % 12, q: q, b: b };
  }
  var barras = [];
  function montaBarras() {
    barras = [];
    if (cfg.prog === 'custom') {
      cfg.custom.split(/[\s|,]+/).filter(Boolean).forEach(function (tk) {
        var cs = tk.split('+').map(lerAcorde).filter(Boolean); if (cs.length) barras.push(cs);
      });
      if (!barras.length) barras.push([{ r: 0, q: '', b: null }]);
    } else {
      PROGS[cfg.prog].c.forEach(function (bar) { barras.push(bar.map(function (a) { return { r: (cfg.tom + a[0]) % 12, q: a[1], b: null }; })); });
    }
  }
  function acordeEm(c, n) { var b = barras[c % barras.length], C = COMPASSOS[cfg.comp]; var i = Math.min(b.length - 1, Math.floor(n / (C.passos / b.length))); return b[i]; }

  /* ---------- áudio ---------- */
  var ctx = null, saida = null, ruido = null, gravDest = null, busses = {};
  var tocando = false, timer = null, proxT = 0, passo = 0, compasso = 0, contagem = 0, fila = [], arpI = 0;
  function audio() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext; ctx = new AC();
      saida = ctx.createGain(); var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; saida.connect(comp); comp.connect(ctx.destination); saida._comp = comp;
      ['met', 'bat', 'bai', 'ace', 'dro'].forEach(function (n) { var b = ctx.createGain(); b.connect(saida); busses[n] = b; });
      var len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      ruido = buf;
    }
    if (ctx.state === 'suspended') ctx.resume();
    aplicaVol(); return ctx;
  }
  function aplicaVol() {
    if (!ctx) return; saida.gain.value = cfg.vol.mestre;
    ['met', 'bat', 'bai', 'ace', 'dro'].forEach(function (n) { busses[n].gain.value = cfg.mudo[n] ? 0 : cfg.vol[n]; });
  }
  function adsr(g, t, atq, pico, dec, sust, dur, rel) {
    g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(pico, t + atq);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, pico * sust), t + atq + dec);
    g.gain.setValueAtTime(Math.max(0.0002, pico * sust), t + Math.max(atq + dec, dur)); g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(atq + dec, dur) + rel);
  }
  function osc(tipo, f, t, fim, destino, detune) { var o = ctx.createOscillator(); o.type = tipo; o.frequency.value = f; if (detune) o.detune.value = detune; o.connect(destino); o.start(t); o.stop(fim); return o; }
  var hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };
  function ruidoVoz(bus, t, dur, freq, q, pico, tipo) {
    var s = ctx.createBufferSource(); s.buffer = ruido; s.playbackRate.value = 0.8 + Math.random() * 0.4; var f = ctx.createBiquadFilter(); f.type = tipo; f.frequency.value = freq; f.Q.value = q || 0.7;
    var g = ctx.createGain(); g.gain.setValueAtTime(pico, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(busses[bus]); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  /* bateria */
  function bombo(t, v) { var g = ctx.createGain(); g.connect(busses.bat); var o = osc('sine', 160, t, t + 0.35, g); o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.1); g.gain.setValueAtTime(0.9 * v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); ruidoVoz('bat', t, 0.02, 3000, 1, 0.25 * v, 'highpass'); }
  function caixa(t, v) { var g = ctx.createGain(); g.connect(busses.bat); var o = osc('triangle', 190, t, t + 0.15, g); g.gain.setValueAtTime(0.35 * v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1); ruidoVoz('bat', t, 0.2, 2200, 0.8, 0.55 * v, 'bandpass'); ruidoVoz('bat', t, 0.12, 5000, 0.5, 0.2 * v, 'highpass'); }
  function aro(t, v) { var g = ctx.createGain(); g.connect(busses.bat); osc('square', 820, t, t + 0.06, g); g.gain.setValueAtTime(0.18 * v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04); ruidoVoz('bat', t, 0.03, 3000, 2, 0.2 * v, 'bandpass'); }
  function hat(t, v, aberto) { ruidoVoz('bat', t, aberto ? 0.28 : 0.05, 7500, 0.8, 0.24 * v, 'highpass'); }
  function ride(t, v) { var g = ctx.createGain(); g.connect(busses.bat); [3500, 5200, 6800, 8400].forEach(function (f) { osc('square', f, t, t + 0.4, g); }); g.gain.setValueAtTime(0.025 * v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); ruidoVoz('bat', t, 0.3, 8500, 0.6, 0.1 * v, 'highpass'); }
  function tom(t, f, v) { var g = ctx.createGain(); g.connect(busses.bat); var o = osc('sine', f, t, t + 0.3, g); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.2); g.gain.setValueAtTime(0.7 * v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25); }
  function prato(t, v) { ruidoVoz('bat', t, 1.4, 5200, 0.5, 0.4 * v, 'highpass'); }
  /* metrónomo */
  function clique(t, forte, vol) {
    var g = ctx.createGain(); g.connect(busses.met);
    if (cfg.met === 'madeira') { osc('sine', forte ? 1250 : 900, t, t + 0.08, g); g.gain.setValueAtTime((forte ? 0.8 : 0.5) * vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05); ruidoVoz('met', t, 0.015, 3500, 2, 0.2 * vol, 'bandpass'); }
    else if (cfg.met === 'sino') { [1, 2.76, 5.4].forEach(function (m, i) { var gi = ctx.createGain(); gi.connect(busses.met); osc('sine', (forte ? 1320 : 990) * m, t, t + 0.5, gi); gi.gain.setValueAtTime(0.4 * vol / (i + 1), t); gi.gain.exponentialRampToValueAtTime(0.0001, t + 0.4); }); }
    else { osc('square', forte ? 1500 : 1000, t, t + 0.06, g); g.gain.setValueAtTime((forte ? 0.5 : 0.28) * vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045); }
  }
  /* baixo */
  function baixo(t, m, dur, v) {
    var f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'lowpass'; f.connect(g); g.connect(busses.bai);
    if (cfg.bai === 'contra') { osc('triangle', hz(m), t, t + dur + 0.2, f); osc('sine', hz(m), t, t + dur + 0.2, f); f.frequency.value = 500; adsr(g, t, 0.006, 0.9 * v, 0.12, 0.35, dur, 0.08); }
    else if (cfg.bai === 'sint') { osc('square', hz(m), t, t + dur + 0.2, f); osc('sawtooth', hz(m), t, t + dur + 0.2, f, 7); f.frequency.setValueAtTime(1400, t); f.frequency.exponentialRampToValueAtTime(260, t + 0.22); adsr(g, t, 0.004, 0.5 * v, 0.1, 0.6, dur, 0.06); }
    else { osc('sawtooth', hz(m), t, t + dur + 0.2, f); osc('sine', hz(m), t, t + dur + 0.2, f); f.frequency.setValueAtTime(1100, t); f.frequency.exponentialRampToValueAtTime(260, t + 0.18); adsr(g, t, 0.005, 0.65 * v, 0.15, 0.5, dur, 0.07); }
  }
  /* acordes */
  function notaAcorde(t, m, dur, v) {
    var g = ctx.createGain(), f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.connect(g); g.connect(busses.ace);
    var fim = t + dur + 1.6;
    if (cfg.ace === 'piano') {
      [[1, 1], [2, 0.45], [3, 0.22], [4, 0.1], [6, 0.05]].forEach(function (p) { var gi = ctx.createGain(); gi.gain.value = p[1]; gi.connect(f); osc('sine', hz(m) * p[0], t, fim, gi, (Math.random() - 0.5) * 4); });
      f.frequency.value = 3200; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.4 * v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(2.2, 0.5 + dur * 1.1));
    } else if (cfg.ace === 'guitarra') {
      osc('sawtooth', hz(m), t, fim, f); osc('triangle', hz(m) * 2, t, fim, f, 3); f.frequency.setValueAtTime(3600, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.45);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.28 * v, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(1.6, 0.4 + dur));
    } else if (cfg.ace === 'cordas') {
      osc('sawtooth', hz(m), t, fim, f, -7); osc('sawtooth', hz(m), t, fim, f, 7); f.frequency.value = 1500; adsr(g, t, 0.18, 0.2 * v, 0.2, 0.8, dur, 0.5);
    } else {
      [1, 2, 3, 4, 6].forEach(function (p, i) { var gi = ctx.createGain(); gi.gain.value = [1, 0.7, 0.45, 0.3, 0.15][i]; gi.connect(f); osc('sine', hz(m) * p * (i === 0 ? 0.5 : 1) * (i === 0 ? 2 : 1), t, fim, gi); });
      f.frequency.value = 4000; adsr(g, t, 0.012, 0.22 * v, 0.05, 0.9, dur, 0.1);
    }
  }
  function voz(ac) {
    var iv = QUAL[ac.q] || QUAL[''], r = ac.r; var base = 48 + r; if (base > 58) base -= 12;
    var notas = iv.map(function (i) { return base + i; });
    return notas.map(function (m) { while (m > 78) m -= 12; return m; });
  }
  function raizBaixo(pc) { var m = 28 + (((pc - 28) % 12) + 12) % 12; return m; }
  function notaBaixo(ac, prox, bi, nbs, regra, passoN) {
    var r = raizBaixo(ac.b != null ? ac.b : ac.r), iv = QUAL[ac.q] || QUAL[''], terca = iv[1], quinta = iv[2] || 7;
    switch (regra) {
      case 'rf': return bi % 2 === 0 ? r : r + (quinta === 6 ? 6 : 7) - (r + 7 > 43 ? 12 : 0);
      case 'rf2': return bi % 2 === 0 ? r : r + 7 - (r + 7 > 43 ? 12 : 0);
      case 'r8': return bi % 4 === 3 ? r + 12 : r;
      case 'walk': var pr = raizBaixo(prox.r); if (bi % 4 === 0) return r; if (bi % 4 === 1) return r + terca; if (bi % 4 === 2) return r + quinta; return pr + (pr > r ? -1 : 1) * (pr === r ? 0 : 1);
      case 'boogie': return r + [0, 0, 4, 4, 7, 7, 9, 9][bi % 8] - (terca === 3 ? [0, 0, 1, 1, 0, 0, 0, 0][bi % 8] : 0);
      case 'funk': return r + [0, 0, 12, 0, 7][bi % 5];
      default: return r;
    }
  }
  function estiloAtual() {
    var e = ESTILOS[cfg.estilo]; var p = e && (e[cfg.comp] || e.def);
    if (!p) { e = ESTILOS.pulso; p = e.def; }
    ['k', 's', 'h', 'bs', 'ch'].forEach(function (x) { if (!p[x]) p[x] = []; });
    return { e: e, p: p };
  }
  function rnd(a) { return cfg.humano ? (Math.random() - 0.5) * a : 0; }
  function agenda(t, n, c) {
    var C = COMPASSOS[cfg.comp], st = estiloAtual(), p = st.p, pas = 60 / cfg.bpm / (C.pulso === 6 ? 6 : 4);
    var subdiv = cfg.sub; if (n % C.pulso === 0) clique(t, n === 0, 1);
    else if (subdiv === 1 && n % (C.pulso === 6 ? 2 : 2) === 0) clique(t, false, 0.35); else if (subdiv === 2 && n % 1 === 0 && C.pulso === 4) clique(t, false, 0.25);
    if (subdiv === 1 && n % C.pulso !== 0 && C.pulso === 4 && n % 2 !== 0) { /* nada */ }
    if (contagem > 0) return;
    var sw = cfg.balanco >= 0 ? cfg.balanco : st.e.sw, atraso = 0;
    if (sw > 0 && C.pulso === 4 && n % 4 === 2) atraso = pas * 0.667 * sw; var tt = t + atraso + Math.abs(rnd(0.012));
    var vb = 0.85 + rnd(0.3), fim = st.p.fill;
    var viragem = cfg.viradas && (c % 4 === 3) && C.passos >= 12 && (C.pulso === 4), ult = C.passos - 4;
    if (p.k.indexOf(n) >= 0) bombo(tt, (p.kv || 1) * vb * (n === 0 ? 1.05 : 0.9));
    if (viragem && n >= ult) {
      var k = n - ult; if (C.passos === 16) { if (k === 0) tom(tt, 220, vb); else if (k === 1) tom(tt, 180, vb * 0.9); else if (k === 2) tom(tt, 140, vb); else caixa(tt, vb); }
      else caixa(tt, vb * (0.6 + k * 0.1));
    } else {
      if (p.s.indexOf(n) >= 0) caixa(tt, vb);
      if (p.g && p.g.indexOf(n) >= 0) caixa(tt, 0.22 * vb);
    }
    if (p.r && p.r.indexOf(n) >= 0) aro(tt, vb);
    if (p.d && p.d.indexOf(n) >= 0) ride(tt, vb * (n % 8 === 0 ? 1 : 0.8));
    if (p.h.indexOf(n) >= 0) hat(tt, vb * (n % C.pulso === 0 ? 1 : 0.55), false);
    if (c % 4 === 0 && n === 0 && compasso >= 0 && cfg.viradas && c > 0 && C.pulso === 4) prato(tt, 0.7);
    var ac = acordeEm(c, n);
    if (cfg.prog !== 'nenhuma') {
      var bi = p.bs.indexOf(n);
      if (bi >= 0) {
        var ni = acordeEm(c + (n + 4 >= C.passos ? 1 : 0), (n + 4) % C.passos);
        baixo(tt, notaBaixo(ac, ni, bi, p.bs.length, p.br, n), pas * (p.br === 'walk' ? 3.6 : 3), 0.85 + rnd(0.2));
      }
      var ci = p.ch.indexOf(n);
      if (ci >= 0) {
        var vz = voz(ac), dur = pas * ((p.ch[ci + 1] != null ? p.ch[ci + 1] : C.passos) - n) * 0.95;
        if (p.cm === 'arp') { notaAcorde(tt, vz[arpI % vz.length] + (arpI % (vz.length * 2) >= vz.length ? 12 : 0), pas * 8, 0.9); arpI++; }
        else vz.forEach(function (m, i) { notaAcorde(tt + (p.cm === 'strum' ? i * 0.014 : 0), m, dur, 0.8 + rnd(0.2)); });
      }
    }
    if (cfg.vol.dro > 0 && n === 0 && (c % barras.length === 0 || true)) {
      var rt = 48 + (barras[0][0].r); var g1 = ctx.createGain(); g1.connect(busses.dro); var d = pas * C.passos * 1.02;
      osc('sine', hz(rt), t, t + d, g1); osc('sine', hz(rt + 7), t, t + d, g1); osc('sine', hz(rt + 12), t, t + d, g1);
      g1.gain.setValueAtTime(0.0001, t); g1.gain.linearRampToValueAtTime(0.28, t + 0.15); g1.gain.setValueAtTime(0.28, t + d - 0.12); g1.gain.linearRampToValueAtTime(0.0001, t + d);
    }
  }
  function ciclo() {
    var C = COMPASSOS[cfg.comp], pas = 60 / cfg.bpm / (C.pulso === 6 ? 6 : 4);
    while (proxT < ctx.currentTime + 0.18) {
      var n = passo, c = compasso;
      agenda(proxT, n, c);
      fila.push({ t: proxT, n: n, c: c, ct: contagem });
      proxT += pas; passo++;
      if (passo >= C.passos) {
        passo = 0;
        if (contagem > 0) contagem--;
        else {
          compasso++;
          if (cfg.treino.on && compasso % cfg.treino.cada === 0 && cfg.bpm < cfg.treino.max) { cfg.bpm = Math.min(cfg.treino.max, cfg.bpm + cfg.treino.passo); fila.push({ t: proxT, bpm: cfg.bpm }); }
        }
      }
    }
  }
  function quadro() {
    if (!tocando) return;
    var agora = ctx.currentTime;
    while (fila.length && fila[0].t <= agora) mostra(fila.shift());
    requestAnimationFrame(quadro);
  }
  function mostra(f) {
    if (f.bpm) { var b = $('#mxb'); if (b) b.textContent = f.bpm; var r = $('#mxr'); if (r) r.value = f.bpm; return; }
    var C = COMPASSOS[cfg.comp];
    if (f.n % C.pulso === 0) { var k = f.n / C.pulso; $$('#mxdots i').forEach(function (d, i) { d.classList.toggle('on', i === k); }); }
    var cd = $('#mxd-ac'); if (cd && f.ct > 0) cd.textContent = 'Contagem';
    var ci = $('#mxacorde'); if (!ci) return;
    if (f.ct > 0) { ci.textContent = 'Contagem'; return; }
    var ac = acordeEm(f.c, f.n);
    if (cfg.prog === 'nenhuma') { ci.textContent = '♩'; return; }
    ci.textContent = nomeAc(ac); if (cd) cd.textContent = nomeAc(ac);
    var nx = acordeEm(f.c + 1, 0), pn = $('#mxprox'); if (pn) pn.textContent = 'A seguir: ' + nomeAc(nx);
    var bl = f.c % barras.length; $$('#mxgrelha .cel').forEach(function (e, i) { e.classList.toggle('on', i === bl); });
    var no = $('#mxnotas'); if (no) { var key = ac.r + ac.q; if (no.dataset.k !== key) { no.dataset.k = key; no.innerHTML = notasAcorde(ac); } }
  }
  function notasAcorde(ac) {
    var iv = QUAL[ac.q] || QUAL[''], nn = iv.map(function (i) { return NOTAS[(ac.r + i) % 12]; });
    return '<b>' + nomeAc(ac) + '</b>: ' + nn.join(' – ') + '<br><span class="muted small">Escala para improvisar: ' + NOTAS[ac.r] + ' ' + (ESCALA[ac.q] || 'maior') + '</span>' + teclado(iv.map(function (i) { return (ac.r + i) % 12; }), ac.r);
  }
  function teclado(pcs, raiz) {
    var brancas = [0, 2, 4, 5, 7, 9, 11], pretas = [[1, 0], [3, 1], [6, 3], [8, 4], [10, 5]], w = 22, s = '<svg viewBox="0 0 ' + (w * 14) + ' 60" width="100%" style="max-width:340px;display:block;margin:8px auto 0" aria-hidden="true">';
    for (var o = 0; o < 2; o++) brancas.forEach(function (pc, i) { var on = pcs.indexOf(pc) >= 0; s += '<rect x="' + ((o * 7 + i) * w) + '" y="0" width="' + w + '" height="60" fill="' + (on ? (pc === raiz ? '#E4572E' : '#F0CD7E') : '#FFF8E5') + '" stroke="#3A2412"/>'; });
    for (var o2 = 0; o2 < 2; o2++) pretas.forEach(function (p) { var on = pcs.indexOf(p[0]) >= 0; s += '<rect x="' + ((o2 * 7 + p[1]) * w + w * 0.68) + '" y="0" width="' + (w * 0.64) + '" height="36" fill="' + (on ? (p[0] === raiz ? '#E4572E' : '#C9A24B') : '#241913') + '" stroke="#000"/>'; });
    return s + '</svg>';
  }
  function inicia() {
    audio(); parar(true); tocando = true; passo = 0; compasso = 0; arpI = 0; contagem = cfg.contagem ? 1 : 0; fila = []; montaBarras(); proxT = ctx.currentTime + 0.1;
    ciclo(); timer = setInterval(ciclo, 25); requestAnimationFrame(quadro);
    var b = $('#mxplay'); if (b) { b.textContent = '■ Parar'; b.classList.add('on'); }
    miniSync();
  }
  function parar(sem) {
    tocando = false; clearInterval(timer); timer = null; fila = [];
    if (!sem) { var b = $('#mxplay'); if (b) { b.textContent = '▶ Começar'; b.classList.remove('on'); } $$('#mxdots i,#mxgrelha .cel').forEach(function (d) { d.classList.remove('on'); }); var ci = $('#mxacorde'); if (ci) ci.textContent = '—'; }
    miniSync();
    if (ctx && saida) {
      var velho = saida; saida = ctx.createGain(); saida.gain.value = cfg.vol.mestre; saida.connect(velho._comp); saida._comp = velho._comp;
      ['met', 'bat', 'bai', 'ace', 'dro'].forEach(function (n) { try { busses[n].disconnect(); } catch (e) {} busses[n].connect(saida); });
      if (gravDest) saida.connect(gravDest); try { velho.disconnect(); } catch (e) {}
    }
  }

  /* ---------- gravação (microfone + acompanhamento) ---------- */
  var rec = null, recChunks = [], micStream = null;
  var recT0 = 0;
  function gravar(btn, saidaEl) {
    if (rec) { rec.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { saidaEl.textContent = 'O teu navegador não permite gravar aqui.'; return; }
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(function (st) {
      audio(); micStream = st; gravDest = ctx.createMediaStreamDestination(); saida.connect(gravDest);
      var src = ctx.createMediaStreamSource(st), mg = ctx.createGain(); mg.gain.value = 1; src.connect(mg); mg.connect(gravDest);
      recChunks = []; rec = new MediaRecorder(gravDest.stream); rec.ondataavailable = function (e) { if (e.data.size) recChunks.push(e.data); };
      rec.onstop = function () {
        var blob = new Blob(recChunks, { type: rec.mimeType || 'audio/webm' }), url = URL.createObjectURL(blob), ext = /ogg/.test(blob.type) ? 'ogg' : /mp4/.test(blob.type) ? 'm4a' : 'webm';
        if (window.NDO_GRAV) window.NDO_GRAV.guardarUI(saidaEl, blob, ext, (Date.now() - recT0) / 1000, location.hash);
        else saidaEl.innerHTML = '<audio controls src="' + url + '" style="width:100%"></audio><a class="btn ghost full" style="margin-top:8px" download="gravacao-saxovyon.' + ext + '" href="' + url + '">Guardar a gravação</a>';
        st.getTracks().forEach(function (t) { t.stop(); }); rec = null; gravDest = null; btn.textContent = '● Gravar-me a tocar'; btn.classList.remove('on');
      };
      recT0 = Date.now(); rec.start(); btn.textContent = '■ Parar a gravação'; btn.classList.add('on'); saidaEl.textContent = 'A gravar o microfone e o acompanhamento… usa auscultadores para não haver eco.';
      if (!tocando) inicia();
    }).catch(function () { saidaEl.textContent = 'Não consegui aceder ao microfone. Permite o acesso nas definições do navegador.'; });
  }

  /* ---------- página ---------- */
  function sel(id, mapa, atual) { return '<select id="' + id + '" class="mxsel">' + Object.keys(mapa).map(function (k) { return '<option value="' + k + '"' + (k === atual ? ' selected' : '') + '>' + (typeof mapa[k] === 'string' ? mapa[k] : mapa[k].n) + '</option>'; }).join('') + '</select>'; }
  function pgMix(p, alvo) {
    if (window.NDO_MIX_PRE) { var pre = window.NDO_MIX_PRE; window.NDO_MIX_PRE = null; for (var kk in pre) cfg[kk] = pre[kk]; grava(); }
    if (p && p[1] && +p[1] >= 40 && +p[1] <= 220) cfg.bpm = +p[1];
    if (p && p[2]) { var cc = p[2].replace('-', '/'); if (COMPASSOS[cc]) cfg.comp = cc; }
    if (!alvo) { fechaDock(); modo = 'pag'; parar(); }
    var ests = Object.keys(ESTILOS).filter(function (k) { return k === 'pulso' || ESTILOS[k][cfg.comp]; });
    if (ests.indexOf(cfg.estilo) < 0) cfg.estilo = ests[0];
    montaBarras();
    var h = '<div class="stack"><div><span class="kicker">Ferramentas</span><h1>Misturador</h1><p class="muted" style="margin:6px 0 0">A tua banda de estudo: bateria, baixo e acordes a tocar à tua escolha. Toca o teu instrumento por cima. Usa auscultadores.</p></div>' +
      '<div class="card mxtopo"><div class="mxdots" id="mxdots">' + Array.apply(null, Array(COMPASSOS[cfg.comp].tempos)).map(function () { return '<i></i>'; }).join('') + '</div>' +
      '<div class="mxacorde" id="mxacorde">—</div><div class="muted small" id="mxprox">&nbsp;</div>' +
      '<button class="btn gold mxplay" id="mxplay">▶ Começar</button>' +
      '<div class="mxgrelha" id="mxgrelha"></div><div class="mxnotas" id="mxnotas"></div></div>' +
      '<div class="card"><h3>Andamento e compasso</h3><div class="mxbpm"><button class="round" id="mxm" aria-label="Mais devagar">−</button><div><b id="mxb">' + cfg.bpm + '</b><small>batidas por minuto</small></div><button class="round" id="mxmais" aria-label="Mais depressa">+</button></div>' +
      '<input id="mxr" type="range" min="40" max="220" value="' + cfg.bpm + '" aria-label="Andamento" style="width:100%"><div class="mxrow"><button class="chip" id="mxtap">Bater o ritmo</button><label class="chip"><input type="checkbox" id="mxcont"' + (cfg.contagem ? ' checked' : '') + '> Contagem de entrada</label></div>' +
      '<div class="chips mxc" id="mxcomp">' + Object.keys(COMPASSOS).map(function (c) { return '<button class="chip' + (c === cfg.comp ? ' on' : '') + '" data-c="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
      '<details class="mxdet"><summary>Treino de andamento (sobe sozinho)</summary><label class="chip" style="display:inline-flex;gap:8px;margin:8px 0"><input type="checkbox" id="mxtr"' + (cfg.treino.on ? ' checked' : '') + '> Ligar</label><p class="muted small" style="margin:0 0 6px">Sobe <input id="mxtp" type="number" min="1" max="20" value="' + cfg.treino.passo + '" class="mxnum"> batidas por minuto a cada <input id="mxtc" type="number" min="1" max="32" value="' + cfg.treino.cada + '" class="mxnum"> compassos, até <input id="mxtm" type="number" min="60" max="220" value="' + cfg.treino.max + '" class="mxnum">.</p></details></div>' +
      '<div class="card"><h3>Ritmo</h3><div class="chips mxc" id="mxest">' + ests.map(function (k) { return '<button class="chip' + (k === cfg.estilo ? ' on' : '') + '" data-e="' + k + '">' + ESTILOS[k].n + '</button>'; }).join('') + '</div>' +
      '<div class="mxm"><label for="mxbal">Balanço (swing)</label><input id="mxbal" type="range" min="0" max="1" step="0.1" value="' + (cfg.balanco < 0 ? ESTILOS[cfg.estilo].sw : cfg.balanco) + '"><span></span></div>' +
      '<div class="mxrow"><label class="chip"><input type="checkbox" id="mxvir"' + (cfg.viradas ? ' checked' : '') + '> Viradas de bateria</label><label class="chip"><input type="checkbox" id="mxhum"' + (cfg.humano ? ' checked' : '') + '> Toque humano</label></div></div>' +
      '<div class="card"><h3>Tonalidade e acordes</h3><label class="small muted">Tonalidade</label><select id="mxtom" class="mxsel">' + NOTAS.map(function (n, i) { return '<option value="' + i + '"' + (i === cfg.tom ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select>' +
      '<label class="small muted" style="margin-top:8px;display:block">Sequência de acordes (um acorde por compasso)</label><select id="mxprog" class="mxsel">' + Object.keys(PROGS).map(function (k) { return '<option value="' + k + '"' + (k === cfg.prog ? ' selected' : '') + '>' + PROGS[k].n + '</option>'; }).join('') + '<option value="custom"' + (cfg.prog === 'custom' ? ' selected' : '') + '>Escrever os meus acordes…</option></select>' +
      '<div id="mxcustom" style="' + (cfg.prog === 'custom' ? '' : 'display:none') + ';margin-top:8px"><input id="mxcin" class="mxsel" value="' + cfg.custom.replace(/"/g, '&quot;') + '" aria-label="Os meus acordes" autocomplete="off" autocapitalize="off"><p class="muted small" style="margin:6px 0 0">Um acorde por compasso, separados por espaços. Dois acordes no mesmo compasso: Dm7+G7. Exemplos: C Am F G · Dm7 G7 Cmaj7 · Am E7/G# · Dó Lá-m Fá Sol. Qualidades: m, 7, m7, maj7, dim, aug, sus4, 6, 9, m7b5.</p><div class="small" id="mxerr" style="color:#E4572E"></div></div></div>' +
      '<div class="card"><h3>Sons</h3><label class="small muted">Acordes</label>' + sel('mxsa', SONS_ACORDE, cfg.ace) + '<label class="small muted" style="margin-top:8px;display:block">Baixo</label>' + sel('mxsb', SONS_BAIXO, cfg.bai) + '<label class="small muted" style="margin-top:8px;display:block">Metrónomo</label>' + sel('mxsm', SONS_MET, cfg.met) +
      '<label class="small muted" style="margin-top:8px;display:block">Subdivisão do metrónomo</label><select id="mxsub" class="mxsel"><option value="0"' + (cfg.sub === 0 ? ' selected' : '') + '>Só os tempos</option><option value="1"' + (cfg.sub === 1 ? ' selected' : '') + '>Com colcheias</option><option value="2"' + (cfg.sub === 2 ? ' selected' : '') + '>Com semicolcheias</option></select></div>' +
      '<div class="card"><h3>Mistura</h3>' + [['met', 'Metrónomo'], ['bat', 'Bateria'], ['bai', 'Baixo'], ['ace', 'Acordes'], ['dro', 'Nota de fundo'], ['mestre', 'Volume geral']].map(function (r) {
        return '<div class="mxm"><label for="v_' + r[0] + '">' + r[1] + '</label><input id="v_' + r[0] + '" data-v="' + r[0] + '" type="range" min="0" max="1" step="0.05" value="' + cfg.vol[r[0]] + '">' + (r[0] === 'mestre' ? '<span></span>' : '<button class="chip' + (cfg.mudo[r[0]] ? ' on' : '') + '" data-mu="' + r[0] + '" aria-pressed="' + !!cfg.mudo[r[0]] + '">Mudo</button>') + '</div>';
      }).join('') + '</div>' +
      '<div class="card"><h3>Gravar</h3><p class="muted small" style="margin:0 0 8px">Grava o teu instrumento (pelo microfone) por cima do acompanhamento e ouve-te depois. Usa auscultadores para não haver eco.</p><button class="btn ghost full" id="mxrec">● Gravar-me a tocar</button><div id="mxrecout" class="small" style="margin-top:8px"></div></div>' +
      '<a class="card" href="#externa" style="text-decoration:none;color:inherit"><h3>Tenho uma partitura minha</h3><span class="muted small">Abre um PDF, uma fotografia ou um ficheiro ABC e toca por cima do misturador. Só tu a vês.</span></a>' +
      '<a class="card" href="#gravacoes" style="text-decoration:none;color:inherit"><h3>As minhas gravações</h3><span class="muted small">Ouve o que gravaste, corrige-te e envia ao professor. Privado.</span></a>' +
      '<div class="card"><h3>As minhas bandas</h3><div class="mxrow"><button class="chip" id="mxsave">Guardar esta mistura</button></div><div id="mxsaved"></div></div></div>';
    (alvo || view).innerHTML = h;
    desenhaGrelha(); var ac0 = barras[0][0]; $('#mxnotas').innerHTML = cfg.prog === 'nenhuma' ? '' : notasAcorde(ac0); $('#mxnotas').dataset.k = ac0.r + ac0.q;
    function setBpm(v) { cfg.bpm = Math.max(40, Math.min(220, Math.round(v))); $('#mxb').textContent = cfg.bpm; $('#mxr').value = cfg.bpm; grava(); }
    $('#mxplay').onclick = function () { if (tocando) parar(); else inicia(); };
    $('#mxm').onclick = function () { setBpm(cfg.bpm - 2); }; $('#mxmais').onclick = function () { setBpm(cfg.bpm + 2); }; $('#mxr').oninput = function () { setBpm(+this.value); };
    var taps = []; $('#mxtap').onclick = function () { var n = Date.now(); if (taps.length && n - taps[taps.length - 1] > 2000) taps = []; taps.push(n); if (taps.length > 1) setBpm(60000 / ((taps[taps.length - 1] - taps[0]) / (taps.length - 1))); };
    $('#mxcont').onchange = function () { cfg.contagem = this.checked; grava(); };
    $$('#mxcomp .chip').forEach(function (b) { b.onclick = function () { cfg.comp = b.dataset.c; var ok = Object.keys(ESTILOS).filter(function (k) { return k === 'pulso' || ESTILOS[k][cfg.comp]; }); if (ok.indexOf(cfg.estilo) < 0) cfg.estilo = ok[0]; cfg.balanco = -1; grava(); pgMix(null, alvo); }; });
    $$('#mxest .chip').forEach(function (b) { b.onclick = function () { cfg.estilo = b.dataset.e; cfg.balanco = -1; $('#mxbal').value = ESTILOS[cfg.estilo].sw; grava(); $$('#mxest .chip').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    $('#mxbal').oninput = function () { cfg.balanco = +this.value; grava(); };
    $('#mxvir').onchange = function () { cfg.viradas = this.checked; grava(); }; $('#mxhum').onchange = function () { cfg.humano = this.checked; grava(); };
    $('#mxtr').onchange = function () { cfg.treino.on = this.checked; grava(); };
    [['mxtp', 'passo'], ['mxtc', 'cada'], ['mxtm', 'max']].forEach(function (x) { $('#' + x[0]).onchange = function () { cfg.treino[x[1]] = Math.max(1, +this.value || 1); grava(); }; });
    $('#mxtom').onchange = function () { cfg.tom = +this.value; montaBarras(); desenhaGrelha(); grava(); };
    $('#mxprog').onchange = function () { cfg.prog = this.value; $('#mxcustom').style.display = cfg.prog === 'custom' ? '' : 'none'; compasso = 0; montaBarras(); desenhaGrelha(); grava(); };
    $('#mxcin').oninput = function () { cfg.custom = this.value; var tk = this.value.split(/[\s|,]+/).filter(Boolean), mal = tk.filter(function (t) { return t.split('+').some(function (x) { return !lerAcorde(x); }); }); $('#mxerr').textContent = mal.length ? 'Não percebi: ' + mal.join(', ') : ''; montaBarras(); desenhaGrelha(); grava(); };
    $('#mxsa').onchange = function () { cfg.ace = this.value; grava(); }; $('#mxsb').onchange = function () { cfg.bai = this.value; grava(); }; $('#mxsm').onchange = function () { cfg.met = this.value; grava(); }; $('#mxsub').onchange = function () { cfg.sub = +this.value; grava(); };
    $$('input[data-v]').forEach(function (r) { r.oninput = function () { cfg.vol[r.dataset.v] = +r.value; aplicaVol(); grava(); }; });
    $$('button[data-mu]').forEach(function (b) { b.onclick = function () { cfg.mudo[b.dataset.mu] = !cfg.mudo[b.dataset.mu]; b.classList.toggle('on', !!cfg.mudo[b.dataset.mu]); b.setAttribute('aria-pressed', String(!!cfg.mudo[b.dataset.mu])); aplicaVol(); grava(); }; });
    $('#mxrec').onclick = function () { gravar(this, $('#mxrecout')); };
    function lista() { var s = {}; try { s = JSON.parse(localStorage.getItem('ndo_mix_pre') || '{}'); } catch (e) {} var el = $('#mxsaved'); el.innerHTML = Object.keys(s).map(function (n) { return '<div class="mxrow" style="margin:6px 0"><button class="chip" data-l="' + n.replace(/"/g, '&quot;') + '">' + n + '</button><button class="chip" data-x="' + n.replace(/"/g, '&quot;') + '" aria-label="Apagar ' + n + '">Apagar</button></div>'; }).join('') || '<p class="muted small" style="margin:6px 0 0">Ainda não guardaste nenhuma.</p>';
      $$('button[data-l]', el).forEach(function (b) { b.onclick = function () { var d = s[b.dataset.l]; for (var k in d) cfg[k] = d[k]; ['vol', 'mudo', 'treino'].forEach(function (o) { cfg[o] = Object.assign({}, PADRAO[o], d[o] || {}); }); grava(); pgMix(null, alvo); }; });
      $$('button[data-x]', el).forEach(function (b) { b.onclick = function () { delete s[b.dataset.x]; localStorage.setItem('ndo_mix_pre', JSON.stringify(s)); lista(); }; }); }
    $('#mxsave').onclick = function () { var n = prompt('Nome desta mistura:'); if (!n) return; var s = {}; try { s = JSON.parse(localStorage.getItem('ndo_mix_pre') || '{}'); } catch (e) {} s[n.slice(0, 30)] = JSON.parse(JSON.stringify(cfg)); localStorage.setItem('ndo_mix_pre', JSON.stringify(s)); lista(); };
    lista();
  }
  function desenhaGrelha() {
    var el = $('#mxgrelha'); if (!el) return;
    el.innerHTML = cfg.prog === 'nenhuma' ? '' : barras.map(function (b, i) { return '<div class="cel">' + b.map(nomeAc).join(' · ') + '</div>'; }).join('');
  }
  window.addEventListener('hashchange', function () { if (modo === 'pag' && !/^#mix/.test(location.hash)) { parar(true); if (rec) rec.stop(); modo = ''; } });

  /* ---------- painel do misturador por cima de qualquer página (não para ao mudar de página) ---------- */
  var modo = '', dock = null, dcorpo = null, dmin = false;
  function miniSync() {
    var b = document.getElementById('mxd-play'); if (!b) return;
    b.textContent = tocando ? '■' : '▶'; b.setAttribute('aria-label', tocando ? 'Parar o acompanhamento' : 'Começar o acompanhamento'); b.classList.toggle('on', !!tocando);
    var i = document.getElementById('mxd-bpm'); if (i) i.textContent = cfg.comp + ' · ' + cfg.bpm + ' bpm';
    if (!tocando) { var a = document.getElementById('mxd-ac'); if (a) a.textContent = 'Acompanhamento'; }
  }
  function estadoDock() {
    if (!dock) return;
    document.body.classList.toggle('mxd-open', !dock.hidden && !dmin); document.body.classList.toggle('mxd-min', !dock.hidden && dmin);
    dock.classList.toggle('min', dmin);
    var m = document.getElementById('mxd-min'); if (m) { m.textContent = dmin ? '▴' : '▾'; m.setAttribute('aria-label', dmin ? 'Abrir o misturador' : 'Minimizar o misturador'); m.setAttribute('aria-expanded', String(!dmin)); }
  }
  function criaDock() {
    if (dock) return dock;
    dock = document.createElement('div'); dock.id = 'mxdock'; dock.hidden = true; dock.setAttribute('role', 'region'); dock.setAttribute('aria-label', 'Misturador');
    dock.innerHTML = '<div class="mxbarra"><button id="mxd-play" class="mxd-b" aria-label="Começar o acompanhamento">▶</button><div class="mxd-info"><b id="mxd-ac">Acompanhamento</b><small id="mxd-bpm"></small></div>' +
      '<button id="mxd-min" class="mxd-b sec" aria-label="Minimizar o misturador" aria-expanded="true">▾</button><button id="mxd-x" class="mxd-b sec" aria-label="Fechar o misturador">✕</button></div><div class="mxcorpo" id="mxd-corpo"></div>';
    document.body.appendChild(dock); dcorpo = document.getElementById('mxd-corpo');
    document.getElementById('mxd-play').onclick = function () { if (tocando) parar(); else inicia(); };
    document.getElementById('mxd-min').onclick = function () { dmin = !dmin; estadoDock(); };
    document.getElementById('mxd-x').onclick = function () { fechaDock(); };
    return dock;
  }
  function fechaDock() {
    if (!dock || dock.hidden) return;
    if (modo === 'dock') { parar(); if (rec) rec.stop(); modo = ''; }
    dcorpo.innerHTML = ''; dock.hidden = true; dmin = false; estadoDock();
  }
  function abreDock(o) {
    o = o || {}; criaDock();
    if (modo === 'pag') return false;
    if (!dock.hidden && !o.novo) { dmin = false; estadoDock(); return true; }
    if (o.tom != null && o.tom >= 0 && o.tom < 12) cfg.tom = o.tom;
    if (o.prog && PROGS[o.prog]) cfg.prog = o.prog;
    var args = ['mix', o.bpm && o.bpm >= 40 && o.bpm <= 220 ? Math.round(o.bpm) : null, o.comp ? String(o.comp).replace('/', '-') : null];
    parar(); modo = 'dock'; dock.hidden = false; dmin = false;
    pgMix(args, dcorpo); miniSync(); estadoDock();
    try { var pa = document.querySelector('#view .pauta'); if (pa) { pa.style.scrollMarginTop = '78px'; pa.scrollIntoView({ block: 'start' }); } } catch (er) {}
    return true;
  }
  window.NDO_MIXDOCK = { abre: abreDock, fecha: fechaDock };
  /* qualquer ligação "#mix/…" dentro de uma partitura abre o painel em vez de mudar de página */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#mix/"]'); if (!a || e.defaultPrevented) return;
    var m = /^#mix\/(\d+)\/([\d]+-[\d]+)$/.exec(a.getAttribute('href')); if (!m) return;
    e.preventDefault(); abreDock({ bpm: +m[1], comp: m[2], novo: true });
  }, true);
  /* botão "Acompanhamento" em todas as partituras (obras, coleções, fado…) */
  function juntaBotao(caixa, texto) {
    try {
      if (!caixa || caixa.querySelector('.mxabrir')) return;
      var host = caixa.parentNode; if (host && host.querySelector && host.querySelector('a[href^="#mix/"]')) return;
      var M = /^M:\s*(\d+\/\d+)/m.exec(texto || ''), Q = /^Q:\s*(?:\d+\/\d+\s*=\s*|[^\n=]*=\s*)?(\d+)/m.exec(texto || ''), K = /^K:\s*([A-G])([#b]?)\s*(m|min|minor)?/mi.exec(texto || '');
      var comp = M && COMPASSOS[M[1]] ? M[1] : '4/4', bpm = Q ? Math.round(+Q[1] * 0.75) : 70;
      var tom = K ? ({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[K[1].toUpperCase()] + (K[2] === '#' ? 1 : K[2] === 'b' ? -1 : 0) + 12) % 12 : 0;
      var menor = K && K[3];
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost full mxabrir'; b.textContent = '🎼 Tocar com acompanhamento';
      b.onclick = function () { abreDock({ bpm: bpm, comp: comp, tom: tom, prog: menor ? 'menor' : null, novo: !(dock && !dock.hidden) }); };
      caixa.appendChild(b);
    } catch (er) {}
  }
  if (window.Partitura && window.Partitura.montar && !window.Partitura._mx) {
    var mont0 = window.Partitura.montar;
    window.Partitura.montar = function (caixa, texto) { var r = mont0.apply(this, arguments); juntaBotao(caixa, texto); return r; };
    window.Partitura._mx = 1;
  }
  window.NDO_ROTAS = window.NDO_ROTAS || {}; window.NDO_ROTAS.mix = pgMix;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.mix = '';
  if (/^#mix(\/|$)/.test(location.hash)) A.route();
})();

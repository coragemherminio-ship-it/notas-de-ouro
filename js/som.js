/* Sons reais do violino e do saxofone (amostras FluidR3_GM, licença CC BY 3.0). */
(function () {
  'use strict';
  var BASE = 'snd/FluidR3_GM/';
  var PASTA = { violino: 'violin', alto: 'alto_sax', tenor: 'tenor_sax', piano: 'acoustic_grand_piano', viola: 'acoustic_guitar_nylon', guitarra: 'acoustic_guitar_steel' };
  var NOMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  var FAIXA = { violino: [53, 103], alto: [45, 86], tenor: [40, 82], piano: [36, 96], viola: [40, 88], guitarra: [40, 88] };
  var ctx = null, master = null, cache = {}, atual = [];

  function ac() {
    if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; ctx = new AC(); try { master = ctx.createDynamicsCompressor(); master.threshold.value = -14; master.knee.value = 20; master.ratio.value = 6; master.attack.value = 0.003; master.release.value = 0.2; master.connect(ctx.destination); } catch (e) { master = null; } }
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    return ctx;
  }
  function saida() { ac(); return master || ctx.destination; }
  function nomeNota(m) { return NOMES[m % 12] + (Math.floor(m / 12) - 1); }
  function chave(voz) { return voz === 'guitarra' ? 'guitarra' : voz === 'viola' ? 'viola' : voz === 'piano' ? 'piano' : voz === 'violino' ? 'violino' : (voz === 'tenor' ? 'tenor' : 'alto'); }

  // carrega uma amostra (devolve Promise<AudioBuffer> ou null)
  function carregar(voz, midi) {
    var k = chave(voz) + midi;
    if (cache[k]) return cache[k];
    cache[k] = fetch(BASE + PASTA[chave(voz)] + '-mp3/' + nomeNota(midi) + '.mp3')
      .then(function (r) { if (!r.ok) throw new Error('x'); return r.arrayBuffer(); })
      .then(function (b) {
        return new Promise(function (res, rej) { var p = ac().decodeAudioData(b, res, rej); if (p && p.catch) p.catch(rej); });
      })
      .catch(function () { delete cache[k]; return null; });
    return cache[k];
  }

  // nota mais próxima que existe como amostra
  function amostraMaisProxima(voz, midi) {
    var f = FAIXA[chave(voz)];
    return Math.max(f[0], Math.min(f[1], midi));
  }

  // carrega já todas as notas de um instrumento, para a primeira vez que se toca não haver espera nem silêncio
  var pre = {};
  function precarregar(voz) {
    var k = chave(voz); if (pre[k]) return pre[k];
    var f = FAIXA[k], lista = [], i; for (i = f[0]; i <= f[1]; i++) lista.push(i);
    function lote(n) { if (n >= lista.length) return Promise.resolve(); return Promise.all(lista.slice(n, n + 6).map(function (m) { return carregar(k, m); })).then(function () { return lote(n + 6); }); }
    return (pre[k] = lote(0));
  }

  function parar() { atual.forEach(function (n) { try { n.stop(); } catch (e) {} }); atual = []; }

  function sintetica(freq, seg) {
    var c = ac(), t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.05);
    g.gain.setValueAtTime(0.3, t + seg - 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + seg);
    o.connect(g); g.connect(saida()); o.start(t); o.stop(t + seg); atual.push(o);
  }

  // toca uma nota real (midi = altura que SOA). Devolve Promise.
  function tocar(voz, midi, seg, quando) {
    seg = seg || 2;
    var m = amostraMaisProxima(voz, midi);
    return carregar(voz, m).then(function (buf) {
      var c = ac();
      if (!buf) { sintetica(440 * Math.pow(2, (midi - 69) / 12), seg); return; }
      var s = c.createBufferSource(), g = c.createGain(), t = (quando || c.currentTime);
      s.buffer = buf; s.playbackRate.value = Math.pow(2, (midi - m) / 12);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9, t + 0.03);
      g.gain.setValueAtTime(0.9, t + Math.max(0.1, seg - 0.35)); g.gain.exponentialRampToValueAtTime(0.0001, t + seg);
      s.connect(g); g.connect(saida()); s.start(t); s.stop(t + seg + 0.05); atual.push(s);
    });
  }


  // nota que dura enquanto o dedo (ou o arco) estiver em cima. opts.loop: repete o trecho estável da amostra (violino, sax).
  // Devolve { parar(seg) }: ao largar, o som baixa e pára.
  function segurar(voz, midi, opts) {
    opts = opts || {};
    var h = { parado: false, seg: [], tim: null }, vol = opts.vol == null ? 0.85 : opts.vol;
    var m = amostraMaisProxima(voz, midi);
    function fim(o, t, rel) { try { o.g.gain.cancelScheduledValues(t); o.g.gain.setValueAtTime(Math.max(o.g.gain.value, 0.0001), t); o.g.gain.linearRampToValueAtTime(0.0001, t + rel); o.s.stop(t + rel + 0.03); } catch (e) {} }
    carregar(voz, m).then(function (buf) {
      var c = ac(), pr = Math.pow(2, (midi - m) / 12);
      if (h.parado) {   // o dedo já saiu antes de o som carregar: toca um toque curto em vez de ficar mudo
        if (buf) { var s0 = c.createBufferSource(), g0 = c.createGain(), t0 = c.currentTime; s0.buffer = buf; s0.playbackRate.value = pr; g0.gain.setValueAtTime(0.0001, t0); g0.gain.linearRampToValueAtTime(vol, t0 + 0.02); g0.gain.linearRampToValueAtTime(0.0001, t0 + 0.7); s0.connect(g0); g0.connect(saida()); s0.start(t0); s0.stop(t0 + 0.75); }
        return;
      }
      if (!buf) {
        var o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime;
        o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(0.25, t0 + 0.04); o.connect(g); g.connect(saida()); o.start(t0); h.seg.push({ s: o, g: g }); return;
      }
      var DUR = buf.duration, LS = Math.min(0.8, DUR * 0.25), OV = 0.2;
      function seg(offset, t, atq) {
        var s = c.createBufferSource(), g = c.createGain();
        s.buffer = buf; s.playbackRate.value = pr;
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + atq);
        s.connect(g); g.connect(saida()); s.start(t, offset);
        var o = { s: s, g: g, fim: t + (DUR - offset) / pr }; h.seg.push(o); atual.push(s); return o;
      }
      var t = c.currentTime, cur = seg(0, t, 0.03);
      if (!opts.loop) return;
      (function prox() {
        var cc = ac(), tn = cur.fim - OV, esp = (tn - cc.currentTime - 0.08) * 1000;
        h.tim = setTimeout(function () {
          if (h.parado) return;
          var ant = cur; cur = seg(LS, tn, OV);
          ant.g.gain.setValueAtTime(vol, tn); ant.g.gain.linearRampToValueAtTime(0.0001, tn + OV); try { ant.s.stop(tn + OV + 0.03); } catch (e) {}
          h.seg = h.seg.filter(function (x) { return x !== ant; }); prox();
        }, Math.max(0, esp));
      })();
    });
    h.parar = function (rel) {
      if (h.parado) return; h.parado = true; clearTimeout(h.tim); rel = rel == null ? 0.15 : rel;
      var c = ctx; if (!c) return; var t = c.currentTime;
      h.seg.forEach(function (o) { fim(o, t, rel); }); h.seg = [];
    };
    return h;
  }

  // toca uma sequência de notas [{m, d}] (d em segundos)
  function sequencia(voz, notas) {
    parar();
    return Promise.all(notas.map(function (n) { return carregar(voz, amostraMaisProxima(voz, n.m)); })).then(function () {
      var c = ac(), t = c.currentTime + 0.12;
      notas.forEach(function (n) { tocar(voz, n.m, n.d, t); t += n.d; });
    });
  }


  /* ---------- bateria: sons sintetizados no próprio aparelho (não há amostras de bateria) ---------- */
  var ruido = null;
  function bufRuido(c) {
    if (ruido && ruido.sampleRate === c.sampleRate) return ruido;
    var n = c.sampleRate * 2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return (ruido = b);
  }
  function env(g, t, pico, dur) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(pico, 0.0002), t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
  function ruidoFiltro(c, t, tipo, f, q, pico, dur, saida) {
    var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    s.buffer = bufRuido(c); s.loop = true; fl.type = tipo; fl.frequency.value = f; fl.Q.value = q || 0.7;
    env(g, t, pico, dur); s.connect(fl); fl.connect(g); g.connect(saida || c.destination); s.start(t); s.stop(t + dur + 0.05);
  }
  function tom(c, t, f, pico, dur, saida) {
    var o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f * 1.7, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.09);
    env(g, t, pico, dur); o.connect(g); g.connect(saida || c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function metal(c, t, base, pico, dur, saida) {
    var g = c.createGain(), hp = c.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 6500; env(g, t, pico, dur);
    [1, 1.4471, 1.617, 1.9265, 2.5028, 2.6637].forEach(function (r) { var o = c.createOscillator(); o.type = 'square'; o.frequency.value = base * r; o.connect(hp); o.start(t); o.stop(t + dur + 0.05); });
    hp.connect(g); g.connect(saida || c.destination);
  }
  // pecas: bumbo, caixa, aro, hh (fechado), hha (aberto), pedal (hi-hat com o pé), tom1, tom2, tomc (tom de chão), prato (crash), ride
  function bateria(peca, quando, vol) {
    var c = ac(), t = quando || c.currentTime, v = vol == null ? 1 : vol, m = c.createGain(); m.gain.value = 0.9 * v; m.connect(saida());
    switch (peca) {
      case 'bumbo': tom(c, t, 52, 1.0, 0.42, m); ruidoFiltro(c, t, 'lowpass', 900, 0.5, 0.25, 0.03, m); break;
      case 'caixa': ruidoFiltro(c, t, 'bandpass', 2000, 0.6, 0.55, 0.2, m); ruidoFiltro(c, t, 'highpass', 5000, 0.5, 0.18, 0.12, m); tom(c, t, 185, 0.55, 0.12, m); break;
      case 'aro': ruidoFiltro(c, t, 'bandpass', 3200, 1.2, 0.35, 0.05, m); tom(c, t, 420, 0.4, 0.05, m); break;
      case 'hh': ruidoFiltro(c, t, 'highpass', 7500, 0.8, 0.4, 0.06, m); metal(c, t, 320, 0.05, 0.05, m); break;
      case 'hha': ruidoFiltro(c, t, 'highpass', 7000, 0.8, 0.35, 0.4, m); metal(c, t, 320, 0.05, 0.4, m); break;
      case 'pedal': ruidoFiltro(c, t, 'highpass', 6000, 0.8, 0.22, 0.05, m); tom(c, t, 120, 0.2, 0.05, m); break;
      case 'tom1': tom(c, t, 190, 0.9, 0.4, m); ruidoFiltro(c, t, 'bandpass', 1500, 0.8, 0.12, 0.05, m); break;
      case 'tom2': tom(c, t, 145, 0.9, 0.45, m); ruidoFiltro(c, t, 'bandpass', 1200, 0.8, 0.12, 0.05, m); break;
      case 'tomc': tom(c, t, 100, 0.95, 0.6, m); ruidoFiltro(c, t, 'bandpass', 900, 0.8, 0.12, 0.06, m); break;
      case 'prato': ruidoFiltro(c, t, 'highpass', 4500, 0.6, 0.45, 1.6, m); metal(c, t, 300, 0.07, 1.6, m); break;
      case 'ride': ruidoFiltro(c, t, 'highpass', 8000, 0.8, 0.14, 0.9, m); metal(c, t, 380, 0.09, 1.0, m); tom(c, t, 2100, 0.07, 0.3, m); break;
    }
  }

  window.Som = { precarregar: precarregar, segurar: segurar, saida: saida, bateria: bateria, tocar: tocar, sequencia: sequencia, parar: parar, ctx: ac, nomeNota: nomeNota, carregar: carregar, base: BASE };
})();

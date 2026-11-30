/* Sons reais do violino e do saxofone (amostras FluidR3_GM, licença CC BY 3.0). */
(function () {
  'use strict';
  var BASE = 'snd/FluidR3_GM/';
  var PASTA = { violino: 'violin', alto: 'alto_sax', tenor: 'tenor_sax', piano: 'acoustic_grand_piano', viola: 'acoustic_guitar_nylon' };
  var NOMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  var FAIXA = { violino: [53, 103], alto: [45, 86], tenor: [40, 82], piano: [36, 96], viola: [40, 88] };
  var ctx = null, cache = {}, atual = [];

  function ac() {
    if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; ctx = new AC(); }
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    return ctx;
  }
  function nomeNota(m) { return NOMES[m % 12] + (Math.floor(m / 12) - 1); }
  function chave(voz) { return voz === 'viola' ? 'viola' : voz === 'piano' ? 'piano' : voz === 'violino' ? 'violino' : (voz === 'tenor' ? 'tenor' : 'alto'); }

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

  function parar() { atual.forEach(function (n) { try { n.stop(); } catch (e) {} }); atual = []; }

  function sintetica(freq, seg) {
    var c = ac(), t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.05);
    g.gain.setValueAtTime(0.3, t + seg - 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + seg);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + seg); atual.push(o);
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
      s.connect(g); g.connect(c.destination); s.start(t); s.stop(t + seg + 0.05); atual.push(s);
    });
  }

  // toca uma sequência de notas [{m, d}] (d em segundos)
  function sequencia(voz, notas) {
    parar();
    return Promise.all(notas.map(function (n) { return carregar(voz, amostraMaisProxima(voz, n.m)); })).then(function () {
      var c = ac(), t = c.currentTime + 0.12;
      notas.forEach(function (n) { tocar(voz, n.m, n.d, t); t += n.d; });
    });
  }

  window.Som = { tocar: tocar, sequencia: sequencia, parar: parar, ctx: ac, nomeNota: nomeNota, carregar: carregar, base: BASE };
})();

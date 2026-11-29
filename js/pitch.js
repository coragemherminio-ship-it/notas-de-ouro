(function (root) {
  var NOMES = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'];

  // Deteção de altura (algoritmo YIN) com interpolação parabólica.
  function yin(buf, sr, opts) {
    opts = opts || {};
    var fmin = opts.fmin || 80, fmax = opts.fmax || 1500, thr = opts.threshold || 0.12;
    var n = buf.length, W = n >> 1, i, j, tau;
    var rms = 0;
    for (i = 0; i < n; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / n);
    if (rms < (opts.minRms || 0.008)) return null;
    var tauMin = Math.max(2, Math.floor(sr / fmax));
    var tauMax = Math.min(W - 2, Math.ceil(sr / fmin));
    var c = new Float32Array(tauMax + 2);
    c[0] = 1;
    var run = 0;
    for (tau = 1; tau <= tauMax + 1; tau++) {
      var s = 0;
      for (j = 0; j < W; j++) { var x = buf[j] - buf[j + tau]; s += x * x; }
      run += s;
      c[tau] = run === 0 ? 1 : (s * tau) / run;
    }
    var found = -1;
    for (tau = tauMin; tau <= tauMax; tau++) {
      if (c[tau] < thr) {
        while (tau + 1 <= tauMax && c[tau + 1] < c[tau]) tau++;
        found = tau;
        break;
      }
    }
    if (found < 0 && opts.fallback) {
      var bm = 1e9, bt = -1;
      for (tau = tauMin; tau <= tauMax; tau++) if (c[tau] < bm) { bm = c[tau]; bt = tau; }
      if (bt > 1 && bm < opts.fallback) found = bt;
    }
    if (found < 0) return null;
    var a = c[found - 1], b = c[found], d = c[found + 1];
    var den = a + d - 2 * b;
    var shift = den !== 0 ? (a - d) / (2 * den) : 0;
    return { freq: sr / (found + shift), prob: 1 - b, rms: rms };
  }

  function midiDe(freq) { return 69 + 12 * Math.log2(freq / 440); }
  function freqDe(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }
  function nome(midi) { return NOMES[((Math.round(midi) % 12) + 12) % 12]; }
  function oitava(midi) { return Math.floor(Math.round(midi) / 12) - 1; }
  // Nota mais próxima e desvio em cêntimos
  function nota(freq) {
    var m = midiDe(freq), r = Math.round(m);
    return { midi: r, nome: nome(r), oitava: oitava(r), cents: Math.round((m - r) * 100), freq: freq };
  }
  function cents(freq, alvo) { return 1200 * Math.log2(freq / alvo); }

  var api = { yin: yin, nota: nota, cents: cents, midiDe: midiDe, freqDe: freqDe, nome: nome, oitava: oitava, NOMES: NOMES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Pitch = api;
})(typeof self !== 'undefined' ? self : this);

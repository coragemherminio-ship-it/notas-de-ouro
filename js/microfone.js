/* "Toca e eu ouço": o microfone ouve a nota que tocas e diz se é a que a aula pediu.
   Tudo no próprio aparelho, nada é gravado nem enviado. */
(function () {
  'use strict';
  var P = window.Pitch; if (!P) return;
  var NOMES = P.NOMES, T = null;
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sax() { try { return window.__app.S.sax === 'alto' ? 'alto' : 'tenor'; } catch (e) { return 'tenor'; } }
  // semitons entre o que está escrito e o que soa
  function trans(inst) { return inst === 'viola' ? -12 : inst === 'saxofone' ? (sax() === 'alto' ? -9 : -14) : 0; }
  function nomeDe(m) { return NOMES[((Math.round(m) % 12) + 12) % 12]; }

  function html(b, inst) {
    var notas = b.n || [];
    var dados = encodeURIComponent(JSON.stringify(notas));
    return '<div class="card mic" data-mic="' + dados + '" data-inst="' + esc(inst) + '"><h3>' + esc(b.titulo || 'Toca e eu ouço') + '</h3>' +
      '<p class="muted small" style="margin:0 0 8px">' + esc(b.x || 'Liga o microfone e toca cada nota pela ordem. Eu digo-te se está certa.') + '</p>' +
      '<div class="mic-n">' + notas.map(function (n, i) { return '<span class="mic-c" data-i="' + i + '">' + esc(n[0]) + '</span>'; }).join('') + '</div>' +
      '<div class="mic-big" aria-live="polite">–</div><p class="mic-msg muted small" aria-live="polite"></p>' +
      '<button class="btn full" data-mic-go>Ligar o microfone</button></div>';
  }
  function parar() {
    if (!T) return;
    clearInterval(T.timer);
    try { T.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    try { T.ctx.close(); } catch (e) {}
    var b = T.el && T.el.querySelector('[data-mic-go]'); if (b) b.textContent = T.fim ? 'Tocar outra vez' : 'Ligar o microfone';
    T = null;
  }
  function msg(el, t) { var m = el.querySelector('.mic-msg'); if (m) m.textContent = t; }
  function erro(el, e) {
    var m = 'Não consegui ligar o microfone.';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) m = 'Este navegador ou endereço não permite usar o microfone. O site tem de abrir em https.';
    else if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) m = 'O microfone está bloqueado. Permite o microfone para este site nas definições do navegador e tenta outra vez.';
    else if (e && e.name === 'NotFoundError') m = 'Não encontrei nenhum microfone neste aparelho.';
    msg(el, m);
  }
  function chips(el, feitas, atual) {
    Array.prototype.forEach.call(el.querySelectorAll('.mic-c'), function (c, i) {
      c.className = 'mic-c' + (i < feitas ? ' ok' : i === atual ? ' now' : '');
    });
  }
  function mediana(a) { var s = a.slice().sort(function (x, y) { return x - y; }); return s[s.length >> 1]; }

  async function ligar(el) {
    parar();
    var inst = el.dataset.inst, notas = JSON.parse(decodeURIComponent(el.dataset.mic));
    if (!notas.length) return;
    msg(el, 'A pedir o microfone…');
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('sem');
      var stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      var AC = window.AudioContext || window.webkitAudioContext, ctx = new AC();
      if (ctx.resume) await ctx.resume();
      var an = ctx.createAnalyser(); an.fftSize = 4096; ctx.createMediaStreamSource(stream).connect(an);
      T = { el: el, stream: stream, ctx: ctx, an: an, buf: new Float32Array(an.fftSize), i: 0, hold: 0, hist: [], last: 0, semSom: 0, inst: inst, notas: notas, fim: false };
      el.querySelector('[data-mic-go]').textContent = 'Parar';
      chips(el, 0, 0); msg(el, 'Toca: ' + notas[0][0]);
      T.timer = setInterval(tick, 33);
    } catch (e) { parar(); erro(el, e); }
  }
  function tick() {
    if (!T) return;
    if (!document.body.contains(T.el)) { parar(); return; }
    T.an.getFloatTimeDomainData(T.buf);
    var now = Date.now();
    var r = P.yin(T.buf, T.ctx.sampleRate, { fmin: 80, fmax: 1500, minRms: 0.0003, threshold: 0.2, fallback: 0.65 });
    if (r && r.prob > 0.35) { T.hist.push(r.freq); if (T.hist.length > 3) T.hist.shift(); T.last = now; T.semSom = 0; }
    else { T.semSom++; if (now - T.last > 450) T.hist = []; }
    var big = T.el.querySelector('.mic-big');
    if (!T.hist.length) {
      big.textContent = '–'; T.hold = 0;
      if (T.semSom > 90) msg(T.el, 'Não ouço som. Aproxima o instrumento do microfone e toca mais forte.');
      return;
    }
    var tr = trans(T.inst), f = mediana(T.hist), m = P.midiDe(f) - tr;           // m: nota escrita
    var alvo = T.notas[T.i][1], d = m - alvo, dm = ((d % 12) + 18) % 12 - 6;     // diferença sem contar oitavas
    big.textContent = nomeDe(m);
    if (Math.abs(dm) <= 0.35) {
      T.hold++;
      msg(T.el, 'Boa! Aguenta a nota…');
      if (T.hold >= 6) {
        var oit = Math.round(d / 12);
        T.i++; T.hold = 0; T.hist = []; T.last = 0;
        if (T.i >= T.notas.length) {
          T.fim = true; chips(T.el, T.notas.length, -1);
          msg(T.el, 'Muito bem! Tocaste todas as notas.' + (oit ? ' (A última estava numa oitava diferente, mas a nota é a certa.)' : ''));
          parar(); return;
        }
        chips(T.el, T.i, T.i);
        msg(T.el, (oit ? 'Certa, noutra oitava. ' : 'Certa! ') + 'Agora toca: ' + T.notas[T.i][0]);
      }
    } else {
      T.hold = 0;
      msg(T.el, 'Ouço ' + nomeDe(m) + '. Procura ' + T.notas[T.i][0] + (dm > 0 ? (dm > 1.5 ? ' (mais grave)' : ' (um pouco mais grave)') : (dm < -1.5 ? ' (mais agudo)' : ' (um pouco mais agudo)')) + '.');
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-mic-go]'); if (!b) return;
    var el = b.closest('.mic'); if (!el) return;
    if (T && T.el === el) { T.fim = false; parar(); msg(el, ''); chips(el, 0, -1); el.querySelector('.mic-big').textContent = '–'; return; }
    ligar(el);
  });
  window.addEventListener('hashchange', parar);
  document.addEventListener('visibilitychange', function () { if (document.hidden) parar(); });
  window.NDO_MIC = { html: html, parar: parar, _t: function () { return T; } };
})();

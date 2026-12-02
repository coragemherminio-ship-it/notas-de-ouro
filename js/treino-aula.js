/* Exercícios dentro das aulas: "Bate o ritmo" (tocas no ecrã a tempo) e "Treino de ouvido" (sobe, desce ou igual; que nota é).
   Tudo no aparelho, sem gravar nada. */
(function () {
  'use strict';
  var N = window.NDO; if (!N) return;
  var ctx = null, R = null, E = {}, idn = 0;
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ac() { if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; ctx = new AC(); } if (ctx.state === 'suspended' && ctx.resume) ctx.resume(); return ctx; }
  function bip(t, freq, dur, vol) {
    var c = ac(), o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.value = freq; g.gain.setValueAtTime(vol || 0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + (dur || 0.08));
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + (dur || 0.08) + 0.02);
  }
  function msg(el, t) { var m = el.querySelector('.ta-msg'); if (m) m.textContent = t; }

  // ---------- ritmo ----------
  // p: lista de durações em tempos; um número negativo é uma pausa
  function abcDe(p) {
    return p.map(function (d) {
      var a = Math.abs(d), n = d < 0 ? 'z' : 'B';
      var s = a === 0.25 ? '/2' : a === 0.5 ? '/' : a === 1 ? '' : a === 1.5 ? '3/2' : String(a);
      return n + s;
    }).join(' ') + ' |]';
  }
  function ritmoHtml(b) {
    var id = 'ta' + (++idn); E[id] = b;
    var abc = (b.m === '3/4' ? 'X:1\nL:1/4\nM:3/4\nK:C\n' : 'X:1\nL:1/4\nM:4/4\nK:C\n') + abcDe(b.p);
    return '<div class="card ta" data-ta="ritmo" data-id="' + id + '"><h3>' + esc(b.titulo || 'Bate o ritmo') + '</h3>' +
      '<p class="muted small" style="margin:0 0 8px">' + esc(b.x || 'Ouve os 4 tempos de contagem e bate no botão a tempo com o ritmo da pauta.') + '</p>' +
      '<div class="sim"><div class="sim-abc" data-abc="' + encodeURIComponent(abc) + '" aria-hidden="true"></div></div>' +
      '<button class="ta-bate" data-ta-bate disabled aria-label="Bater">Bate aqui</button><p class="ta-msg muted small" aria-live="polite"></p>' +
      '<button class="btn full" data-ta-go>Começar (' + (b.bpm || 60) + ' batidas por minuto)</button></div>';
  }
  function pararR() { if (R) { clearTimeout(R.fim); R.el.querySelector('[data-ta-bate]').disabled = true; R = null; } }
  function comecaR(el) {
    pararR();
    var b = E[el.dataset.id], beat = 60 / (b.bpm || 60), c = ac(), t0 = c.currentTime + 0.4, on = [], pos = 0;
    b.p.forEach(function (d) { if (d > 0) on.push(pos); pos += Math.abs(d); });
    var total = pos, n = 4;
    for (var i = 0; i < n + Math.ceil(total); i++) bip(t0 + i * beat, i < n ? (i === 0 ? 1000 : 800) : 600, 0.06, i < n ? 0.4 : 0.15);
    R = { el: el, b: b, beat: beat, t0: t0, on: on.map(function (x) { return t0 + (n + x) * beat; }), taps: [] };
    var bt = el.querySelector('[data-ta-bate]'); bt.disabled = false;
    msg(el, 'Contagem… 1, 2, 3, 4. Começa a bater no 5.');
    R.fim = setTimeout(avalia, (t0 - c.currentTime + (n + total + 1) * beat) * 1000);
  }
  function bate() {
    if (!R) return;
    var t = ctx.currentTime; R.taps.push(t); bip(t, 1200, 0.04, 0.2);
    var bt = R.el.querySelector('[data-ta-bate]'); bt.classList.add('on'); setTimeout(function () { bt.classList.remove('on'); }, 90);
  }
  function avalia() {
    if (!R) return;
    var el = R.el, j = Math.min(0.25, 0.3 * R.beat), usados = {}, ok = 0, soma = 0;
    R.on.forEach(function (t) {
      var bi = -1, bd = 9;
      R.taps.forEach(function (x, i) { var d = Math.abs(x - t); if (!usados[i] && d < bd) { bd = d; bi = i; } });
      if (bi >= 0 && bd <= j) { usados[bi] = 1; ok++; soma += R.taps[bi] - t; }
    });
    var extra = R.taps.length - ok, tot = R.on.length;
    var m = 'Acertaste ' + ok + ' de ' + tot + ' batidas.' + (ok ? ' Em média ' + (Math.abs(soma / ok * 1000) < 25 ? 'em cima do tempo' : soma > 0 ? 'um pouco atrasado (' + Math.round(soma / ok * 1000) + ' ms)' : 'um pouco adiantado (' + Math.round(-soma / ok * 1000) + ' ms)') + '.' : '') + (extra > 0 ? ' Bateste ' + extra + ' a mais.' : '');
    m += ok === tot && extra === 0 ? ' Perfeito!' : ok >= tot * 0.7 ? ' Muito bem!' : ' Tenta outra vez, mais devagar.';
    R.el.querySelector('[data-ta-bate]').disabled = true; msg(el, m);
    var g = el.querySelector('[data-ta-go]'); if (g) g.textContent = 'Tentar outra vez'; R = null;
  }

  // ---------- ouvido ----------
  var NOMES5 = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol'], MID5 = [60, 62, 64, 65, 67];
  function ouvidoHtml(b) {
    var id = 'ta' + (++idn); E[id] = b;
    return '<div class="card ta" data-ta="ouvido" data-id="' + id + '"><h3>' + esc(b.titulo || 'Treino de ouvido') + '</h3>' +
      '<p class="muted small" style="margin:0 0 8px">' + esc(b.x || (b.tipo === 'nota' ? 'Ouve a nota de referência (Dó) e depois a nota misteriosa. Qual é?' : 'Ouve duas notas. A segunda é mais aguda, mais grave ou igual à primeira?')) + '</p>' +
      '<div class="ta-op"></div><p class="ta-msg muted small" aria-live="polite"></p><button class="btn full" data-ta-go>Começar</button></div>';
  }
  function toca(m, s) { try { window.Som.tocar('piano', m, s || 1.1); } catch (e) {} }
  function pergunta(el) {
    var S = el.__s, b = E[el.dataset.id], op = el.querySelector('.ta-op');
    if (S.i >= S.n) {
      op.innerHTML = ''; msg(el, 'Resultado: ' + S.ok + ' certas em ' + S.n + '.' + (S.ok === S.n ? ' Perfeito!' : S.ok >= S.n * 0.7 ? ' Muito bem!' : ' Continua a treinar, o ouvido melhora com a prática.'));
      el.querySelector('[data-ta-go]').textContent = 'Treinar outra vez'; el.__s = null; return;
    }
    if (b.tipo === 'nota') {
      var k = Math.floor(Math.random() * 5); S.cert = k;
      op.innerHTML = '<button class="mini" data-ta-ref>Ouvir Dó (referência)</button> <button class="mini" data-ta-rep>Ouvir a nota misteriosa</button><div class="ta-ops">' + NOMES5.map(function (x, j) { return '<button data-ta-r="' + j + '">' + x + '</button>'; }).join('') + '</div>';
      msg(el, 'Pergunta ' + (S.i + 1) + ' de ' + S.n);
      toca(60, 1); setTimeout(function () { toca(MID5[k], 1.2); }, 1100);
    } else {
      var A = [60, 62, 64, 65, 67, 69], D = [-7, -4, -2, 0, 2, 4, 7], a = A[Math.floor(Math.random() * A.length)], d = D[Math.floor(Math.random() * D.length)];
      S.a = a; S.d = d; S.cert = d > 0 ? 0 : d < 0 ? 1 : 2;
      op.innerHTML = '<button class="mini" data-ta-rep>Ouvir outra vez</button><div class="ta-ops"><button data-ta-r="0">Mais aguda</button><button data-ta-r="1">Mais grave</button><button data-ta-r="2">Igual</button></div>';
      msg(el, 'Pergunta ' + (S.i + 1) + ' de ' + S.n);
      toca(a, 0.9); setTimeout(function () { toca(a + d, 1.1); }, 900);
    }
  }
  function repete(el) {
    var S = el.__s, b = E[el.dataset.id]; if (!S) return;
    if (b.tipo === 'nota') toca(MID5[S.cert], 1.2); else { toca(S.a, 0.9); setTimeout(function () { toca(S.a + S.d, 1.1); }, 900); }
  }
  function responde(el, j) {
    var S = el.__s; if (!S || S.fechada) return; S.fechada = true;
    var b = E[el.dataset.id], certo = j === S.cert;
    if (certo) S.ok++;
    var nomes = b.tipo === 'nota' ? NOMES5 : ['mais aguda', 'mais grave', 'igual'];
    msg(el, (certo ? 'Certo! ' : 'Não era essa. ') + (b.tipo === 'nota' ? 'Era ' + nomes[S.cert] + '.' : 'A segunda nota era ' + nomes[S.cert] + '.'));
    el.querySelectorAll('.ta-ops button').forEach(function (x) { x.disabled = true; if (+x.dataset.taR === S.cert) x.classList.add('okk'); else if (+x.dataset.taR === j) x.classList.add('nok'); });
    setTimeout(function () { if (el.__s !== S) return; S.i++; S.fechada = false; pergunta(el); }, 1400);
  }

  document.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('[data-ta-bate]')) { e.preventDefault(); bate(); } });
  document.addEventListener('click', function (e) {
    var t = e.target, el = t.closest && t.closest('.ta'); if (!el) return;
    if (t.closest('[data-ta-go]')) { if (el.dataset.ta === 'ritmo') comecaR(el); else { var b = E[el.dataset.id]; ac(); el.__s = { i: 0, n: b.n || 5, ok: 0 }; el.querySelector('[data-ta-go]').textContent = 'Recomeçar'; pergunta(el); } }
    else if (t.closest('[data-ta-ref]')) toca(60, 1);
    else if (t.closest('[data-ta-rep]')) repete(el);
    else if (t.closest('[data-ta-r]')) responde(el, +t.closest('[data-ta-r]').dataset.taR);
  });
  window.addEventListener('hashchange', pararR);
  window.NDO_TA = { ritmo: ritmoHtml, ouvido: ouvidoHtml };
})();

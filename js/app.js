(function () {
  'use strict';
  var P = window.Pitch, LIC = window.LICOES;
  var view = document.getElementById('view');
  var INST = {
    violino: { nome: 'Violino', aluno: 'Herminio Coragem' },
    saxofone: { nome: 'Saxofone', aluno: 'Paulo Moleiro' }
  };
  var VCORDAS = [
    { nome: 'Sol', letra: 'G', f: 196.0 }, { nome: 'Ré', letra: 'D', f: 293.66 },
    { nome: 'Lá', letra: 'A', f: 440.0 }, { nome: 'Mi', letra: 'E', f: 659.25 }];
  var BEMOL = ['Dó', 'Ré♭', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Sol♭', 'Sol', 'Lá♭', 'Lá', 'Si♭', 'Si'];
  var SI_BEMOL_3 = 233.08; // Si♭ de afinação (soa igual no alto e no tenor)

  // ---------- armazenamento ----------
  function ls(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function ss(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var S = { inst: ls('inst', 'violino'), sax: ls('sax', 'alto'), done: ls('done', { violino: [], saxofone: [] }), bpm: ls('bpm', 60), beats: ls('beats', 4) };
  function hz(f) { return f.toFixed(1).replace('.', ','); }
  function nm(midi) { return BEMOL[((midi % 12) + 12) % 12]; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  // ---------- áudio comum ----------
  var tonCtx = null, tonOsc = null;
  function tocarNota(freq, seg) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      tonCtx = tonCtx || new AC();
      if (tonCtx.resume) tonCtx.resume();
      if (tonOsc) { try { tonOsc.stop(); } catch (e) {} }
      var t = tonCtx.currentTime, o = tonCtx.createOscillator(), o2 = tonCtx.createOscillator();
      var g = tonCtx.createGain(), lp = tonCtx.createBiquadFilter();
      o.type = 'triangle'; o.frequency.value = freq; o2.type = 'sine'; o2.frequency.value = freq * 2;
      lp.type = 'lowpass'; lp.frequency.value = 2500;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.05);
      g.gain.setValueAtTime(0.35, t + seg - 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + seg);
      var g2 = tonCtx.createGain(); g2.gain.value = 0.25;
      o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(tonCtx.destination);
      o.start(t); o2.start(t); o.stop(t + seg); o2.stop(t + seg); tonOsc = o;
    } catch (e) {}
  }

  // ---------- afinador ----------
  var T = { ctx: null, stream: null, an: null, buf: null, timer: null, hist: [], last: 0, lock: -1, on: false };

  function pararMic() {
    if (T.timer) clearInterval(T.timer);
    T.timer = null; T.on = false; T.hist = [];
    if (T.stream) T.stream.getTracks().forEach(function (t) { t.stop(); });
    if (T.ctx) { try { T.ctx.close(); } catch (e) {} }
    T.stream = null; T.ctx = null; T.an = null;
  }

  function erroMic(e) {
    var m = 'Não consegui ligar o microfone.';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) m = 'Este navegador ou endereço não permite usar o microfone. O site tem de abrir em https.';
    else if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) m = 'O microfone está bloqueado. Permite o microfone para este site nas definições do navegador e tenta outra vez.';
    else if (e && e.name === 'NotFoundError') m = 'Não encontrei nenhum microfone neste aparelho.';
    var el = $('#micerr'); if (el) { el.textContent = m; el.hidden = false; }
  }

  async function ligarMic() {
    var er = $('#micerr'); if (er) er.hidden = true;
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('sem');
      T.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      var AC = window.AudioContext || window.webkitAudioContext;
      T.ctx = new AC(); if (T.ctx.resume) await T.ctx.resume();
      var src = T.ctx.createMediaStreamSource(T.stream);
      T.an = T.ctx.createAnalyser(); T.an.fftSize = 4096; src.connect(T.an);
      T.buf = new Float32Array(T.an.fftSize);
      T.on = true; T.hist = []; T.last = 0;
      T.timer = setInterval(tick, 60);
      botaoMic();
    } catch (e) { pararMic(); erroMic(e); botaoMic(); }
  }

  function botaoMic() {
    var b = $('#mic'); if (!b) return;
    b.textContent = T.on ? 'Parar de ouvir' : 'Começar a ouvir';
    b.className = 'btn ' + (T.on ? 'ghost' : '') + ' full';
  }

  function mediana(a) { var s = a.slice().sort(function (x, y) { return x - y; }); return s[s.length >> 1]; }

  function tick() {
    if (!T.an) return;
    T.an.getFloatTimeDomainData(T.buf);
    var sax = S.inst === 'saxofone';
    var r = P.yin(T.buf, T.ctx.sampleRate, { fmin: sax ? 90 : 170, fmax: sax ? 1000 : 1400 });
    var now = Date.now();
    if (r && r.prob > 0.9) { T.hist.push(r.freq); if (T.hist.length > 5) T.hist.shift(); T.last = now; }
    else if (now - T.last > 700) T.hist = [];
    if (T.hist.length >= 2) mostrar(mediana(T.hist));
    else if (!T.hist.length) mostrar(null);
  }

  function estado(txt, cls) { var s = $('#status'); if (s) { s.textContent = txt; s.className = 'status ' + (cls || ''); } }
  function ponto(c) { var d = $('#dot'); if (!d) return; var v = c === null ? 0 : Math.max(-50, Math.min(50, c)); d.style.left = (50 + v) + '%'; d.style.background = c === null ? '#B9A88F' : (Math.abs(c) <= 5 ? '#2D6A3E' : '#A63F18'); }
  function textoDesvio(c, extra) {
    var a = Math.abs(c);
    if (a <= 5) return ['Afinada. Muito bem!', 'ok'];
    var mt = a > 25 ? 'Muito ' : 'Um pouco ';
    var ex = extra[c < 0 ? 0 : 1]; if (a > 25) ex = ex.replace(' ligeiramente', '').replace(' um pouco', ' mais');
    return [mt + (c < 0 ? 'baixa. ' : 'alta. ') + ex, ''];
  }

  function mostrar(f) {
    var big = $('#big'), sub = $('#sub');
    if (!big) return;
    if (f === null) { big.textContent = '–'; sub.textContent = ''; ponto(null); estado('Toca uma nota e eu ouço…', 'idle'); $$('.strings button').forEach(function (b) { b.classList.remove('hit'); }); return; }
    if (S.inst === 'violino') {
      var idx = T.lock >= 0 ? T.lock : 0, best = 1e9, i;
      if (T.lock < 0) for (i = 0; i < 4; i++) { var d = Math.abs(P.cents(f, VCORDAS[i].f)); if (d < best) { best = d; idx = i; } }
      var c = Math.round(P.cents(f, VCORDAS[idx].f));
      if (T.lock < 0 && Math.abs(c) > 150) {
        var n = P.nota(f);
        big.textContent = n.nome; sub.textContent = hz(f) + ' Hz · esta nota não é uma corda solta';
        ponto(n.cents); estado('Estás a tocar a nota ' + n.nome + ' (' + (n.cents > 0 ? '+' : '') + n.cents + ' cêntimos).', 'idle');
        $$('.strings button').forEach(function (b) { b.classList.remove('hit'); });
        return;
      }
      big.textContent = VCORDAS[idx].nome; sub.textContent = hz(f) + ' Hz · corda ' + VCORDAS[idx].nome;
      ponto(c);
      var t = textoDesvio(c, ['Aumenta ligeiramente a tensão da corda.', 'Diminui ligeiramente a tensão da corda.']);
      estado(t[0], t[1]);
      $$('.strings button').forEach(function (b, k) { b.classList.toggle('hit', k === idx && Math.abs(c) <= 50); });
    } else {
      var n2 = P.nota(f), add = S.sax === 'alto' ? 9 : 14;
      big.textContent = nm(n2.midi + add);
      sub.textContent = 'escreves ' + nm(n2.midi + add) + ' · soa ' + nm(n2.midi) + ' · ' + hz(f) + ' Hz';
      ponto(n2.cents);
      var afin = n2.midi === 58;
      var t2 = textoDesvio(n2.cents, afin ? ['Empurra a boquilha um pouco para dentro.', 'Puxa a boquilha um pouco para fora.'] : ['Ajusta o sopro e a embocadura.', 'Ajusta o sopro e a embocadura.']);
      estado(afin && t2[1] === 'ok' ? 'Si♭ de afinação certo. Muito bem!' : t2[0], t2[1]);
    }
  }

  function pgAfinador() {
    var sax = S.inst === 'saxofone', I = INST[S.inst];
    var h = '<div class="stack"><div><span class="kicker">Afinador</span><h1>Afinar o ' + I.nome.toLowerCase() + '</h1></div>' + segInst();
    if (sax) h += '<div class="seg sm" role="group" aria-label="Tipo de saxofone"><button data-sax="alto" aria-pressed="' + (S.sax === 'alto') + '">Alto</button><button data-sax="tenor" aria-pressed="' + (S.sax === 'tenor') + '">Tenor</button></div>' +
      '<div class="tip">Para afinar, toca <b>' + (S.sax === 'alto' ? 'Sol' : 'Dó') + '</b> no ' + S.sax + '. Deve soar <b>Si♭</b>. Se estiver baixo, empurra a boquilha para dentro; se estiver alto, puxa-a para fora. O saxofone lê notas diferentes das que soam, por isso o ecrã mostra as duas.</div>';
    else h += '<p class="muted" style="margin:0">Toca uma corda ao ar. Eu ouço e digo se está certa. Toca numa corda em baixo se quiseres afinar só essa.</p>';
    h += '<div class="notebox"><div class="bignote" id="big" aria-hidden="true">–</div><div class="sub" id="sub"></div>' +
      '<div class="meter"><div class="mid"></div><div class="dot" id="dot"></div></div><div class="scale"><span>Baixa</span><span>Certa</span><span>Alta</span></div>' +
      '<div class="status idle" id="status" role="status" aria-live="polite">Carrega em "Começar a ouvir".</div></div>';
    if (!sax) h += '<div class="strings">' + VCORDAS.map(function (c, i) { return '<button data-corda="' + i + '" aria-pressed="' + (T.lock === i) + '"><b>' + c.nome + '</b><small>' + c.letra + '</small></button>'; }).join('') + '</div>';
    h += '<div id="micerr" class="note-err" hidden role="alert"></div>';
    h += '<button id="mic" class="btn full">Começar a ouvir</button><button id="ouvir" class="btn ghost full"></button></div>';
    view.innerHTML = h;
    ligaSeg();
    $$('[data-sax]').forEach(function (b) { b.onclick = function () { S.sax = b.dataset.sax; ss('sax', S.sax); pgAfinador(); }; });
    $$('[data-corda]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.corda; T.lock = T.lock === i ? -1 : i; $$('[data-corda]').forEach(function (x, k) { x.setAttribute('aria-pressed', String(T.lock === k)); }); rotuloOuvir(); }; });
    $('#mic').onclick = function () { if (T.on) { pararMic(); mostrar(null); estado('Carrega em "Começar a ouvir".', 'idle'); botaoMic(); } else ligarMic(); };
    $('#ouvir').onclick = function () { var a = alvoTom(); tocarNota(a.f, 3); };
    rotuloOuvir();
  }
  function alvoTom() {
    if (S.inst === 'saxofone') return { f: SI_BEMOL_3, n: 'Si♭ de afinação' };
    var c = VCORDAS[T.lock >= 0 ? T.lock : 2]; return { f: c.f, n: c.nome };
  }
  function rotuloOuvir() { var b = $('#ouvir'); if (b) b.textContent = 'Ouvir a nota: ' + alvoTom().n; }

  // ---------- instrumento (seletor) ----------
  function segInst() {
    return '<div class="seg" role="group" aria-label="Instrumento">' + Object.keys(INST).map(function (k) {
      return '<button data-inst="' + k + '" aria-pressed="' + (S.inst === k) + '">' + INST[k].nome + '<small>' + INST[k].aluno + '</small></button>';
    }).join('') + '</div>';
  }
  function ligaSeg() {
    $$('.seg [data-inst]').forEach(function (b) { b.onclick = function () { S.inst = b.dataset.inst; ss('inst', S.inst); T.lock = -1; route(); }; });
  }

  // ---------- capa ----------
  function pgCapa() {
    document.body.classList.add('com-capa');
    view.innerHTML = '<section class="capa"><img src="img/capa.jpg?v=3" alt="Violino e saxofone dourados sobre uma mesa de mármore preto, com os nomes Herminio Coragem e Paulo Moleiro gravados"><div class="shade"></div><div class="txt"><span class="kicker">Violino · Saxofone</span><h1>Notas de Ouro</h1><p>Aprende a tocar de graça, passo a passo, mesmo sem saber música.</p><button class="btn gold full" id="entrar">Entrar</button></div></section>';
    $('#entrar').onclick = function () { try { sessionStorage.setItem('capa', '1'); } catch (e) {} location.hash = '#home'; };
  }

  // ---------- início ----------
  function pgInicio() {
    view.innerHTML = '<section class="hero"><img src="img/capa.jpg?v=3" alt="Violino e saxofone dourados sobre uma mesa de mármore preto, com os nomes Herminio Coragem e Paulo Moleiro gravados"><div class="shade"></div><div class="txt"><span class="kicker">Aprende de graça</span><h1>Notas de Ouro</h1><p>Violino e saxofone, do zero, passo a passo, mesmo sem saber música.</p><button class="btn gold full" id="comecar">Começar</button></div></section>' +
      '<div class="stack" id="instrumentos" style="margin-top:26px"><h2>Escolhe o instrumento</h2>' +
      '<div class="card photo"><img src="img/violino.jpg" alt="Violino dourado com o nome Herminio Coragem gravado"><div class="body"><span class="kicker">Violino</span><h2>Herminio Coragem</h2><div class="row"><a class="btn" href="#tuner" data-set="violino">Afinar</a><a class="btn ghost" href="#lessons" data-set="violino">Lições</a></div></div></div>' +
      '<div class="card photo"><img class="sq" src="img/saxofone.jpg" alt="Saxofone dourado com o nome Paulo Moleiro gravado"><div class="body"><span class="kicker">Saxofone</span><h2>Paulo Moleiro</h2><div class="row"><a class="btn" href="#tuner" data-set="saxofone">Afinar</a><a class="btn ghost" href="#lessons" data-set="saxofone">Lições</a></div></div></div>' +
      '<a class="card" href="#metro" style="text-decoration:none;color:inherit"><h3>Ritmo</h3><span class="muted">Metrónomo com som, para treinares o tempo.</span></a></div>';
    $('#comecar').onclick = function () { $('#instrumentos').scrollIntoView({ behavior: 'smooth' }); };
    $$('[data-set]').forEach(function (a) { a.addEventListener('click', function () { S.inst = a.dataset.set; ss('inst', S.inst); T.lock = -1; }); });
  }

  // ---------- lições ----------
  function feitas() { return S.done[S.inst] || []; }
  function pgLicoes() {
    var L = LIC[S.inst], f = feitas();
    view.innerHTML = '<div class="stack"><div><span class="kicker">Lições</span><h1>' + INST[S.inst].nome + '</h1></div>' + segInst() +
      '<p class="muted" style="margin:0">' + f.length + ' de ' + L.length + ' lições concluídas</p>' +
      L.map(function (l, i) { return '<a class="lesson" href="#lesson/' + S.inst + '/' + i + '"><span class="n">' + (i + 1) + '</span><span class="t"><b>' + l.titulo + '</b><span>' + l.sub + ' · ' + l.min + ' min</span></span>' + (f.indexOf(i) >= 0 ? '<span class="ck">Feita</span>' : '') + '</a>'; }).join('') + '</div>';
    ligaSeg();
  }
  function circ(x, on) { return '<circle cx="' + x + '" cy="15" r="10" fill="' + (on ? '#A63F18' : '#fff') + '" stroke="#A63F18" stroke-width="2"/>'; }
  function tabelaDedos(ate) {
    var rows = window.DEDOS_SAX.slice(0, ate).map(function (r) {
      var xs = [14, 48, 76, 104, 144, 172, 200], svg = '<svg viewBox="0 0 216 30" width="216" height="30" role="img" aria-label="Dedos para ' + r[0] + '">';
      for (var i = 0; i < 7; i++) svg += circ(xs[i], !!r[i + 1]);
      return '<div class="nm">' + r[0] + '</div>' + svg + '</svg>';
    }).join('');
    return '<div class="card"><h3>Tabela de dedos</h3><div class="fing">' + rows + '</div><p class="muted" style="margin:6px 0 0;font-size:14px">Círculo cheio = tapa. Da esquerda para a direita: polegar esquerdo (botão da oitava), 3 dedos da mão esquerda, 3 dedos da mão direita. Vale para o alto e para o tenor.</p></div>';
  }
  function pgLicao(inst, i) {
    S.inst = inst; ss('inst', inst);
    var l = (LIC[inst] || [])[i];
    if (!l) { location.hash = '#lessons'; return; }
    var f = feitas(), feita = f.indexOf(i) >= 0, ultimo = i === LIC[inst].length - 1;
    var h = '<div class="stack"><a class="back" href="#lessons">‹ Voltar às lições</a><div><span class="kicker">' + INST[inst].nome + ' · Lição ' + (i + 1) + ' · ' + l.min + ' min</span><h1 style="margin-top:6px">' + l.titulo + '</h1></div>' +
      l.passos.map(function (p, k) { return '<div class="step"><span class="n">' + (k + 1) + '</span><span>' + p + '</span></div>'; }).join('');
    if (inst === 'saxofone' && i >= 2) h += tabelaDedos(i === 2 ? 1 : i === 3 ? 3 : 6);
    if (inst === 'violino' && i === 3) h += '<div class="card"><h3>Corda Lá</h3><div class="chips"><span class="chip">ao ar: Lá</span><span class="chip">dedo 1: Si</span><span class="chip">dedo 2: Dó♯</span><span class="chip">dedo 3: Ré</span><span class="chip">dedo 4: Mi</span></div></div>';
    h += '<div class="tip"><b>Dica:</b> ' + l.dica + '</div><div class="row"><a class="btn ghost" href="#tuner">Abrir o Afinador</a>' + (i >= 1 ? '<a class="btn ghost" href="#metro">Abrir o Ritmo</a>' : '') + '</div>' +
      '<button class="btn ' + (feita ? 'ok' : '') + ' full" id="fim">' + (feita ? 'Lição concluída (tocar para desfazer)' : 'Concluir lição') + '</button>' +
      (!ultimo ? '<a class="btn ghost full" href="#lesson/' + inst + '/' + (i + 1) + '">Próxima lição ›</a>' : '') + '</div>';
    view.innerHTML = h;
    $('#fim').onclick = function () { var a = S.done[inst] || []; var k = a.indexOf(i); if (k >= 0) a.splice(k, 1); else a.push(i); S.done[inst] = a; ss('done', S.done); pgLicao(inst, i); };
  }

  // ---------- metrónomo ----------
  var M = { ctx: null, on: false, next: 0, idx: 0, timer: null, raf: null, q: [] };
  function clique(t, ac) {
    var o = M.ctx.createOscillator(), g = M.ctx.createGain();
    o.frequency.value = ac ? 1400 : 900; o.type = 'sine';
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.7, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(g); g.connect(M.ctx.destination); o.start(t); o.stop(t + 0.09);
  }
  function agendar() {
    while (M.next < M.ctx.currentTime + 0.12) {
      clique(M.next, M.idx === 0); M.q.push({ t: M.next, i: M.idx });
      M.next += 60 / S.bpm; M.idx = (M.idx + 1) % S.beats;
    }
  }
  function pintar() {
    if (!M.on) return;
    while (M.q.length && M.q[0].t <= M.ctx.currentTime) { var c = M.q.shift(); $$('.beats i').forEach(function (d, k) { d.classList.toggle('on', k === c.i); }); }
    M.raf = requestAnimationFrame(pintar);
  }
  function pararMetro() {
    M.on = false; clearInterval(M.timer); cancelAnimationFrame(M.raf); M.q = [];
    $$('.beats i').forEach(function (d) { d.classList.remove('on'); });
    var b = $('#play'); if (b) b.textContent = 'Começar';
  }
  function ligarMetro() {
    var AC = window.AudioContext || window.webkitAudioContext;
    M.ctx = M.ctx || new AC(); if (M.ctx.resume) M.ctx.resume();
    M.on = true; M.idx = 0; M.q = []; M.next = M.ctx.currentTime + 0.1;
    M.timer = setInterval(agendar, 25); agendar(); pintar();
    var b = $('#play'); if (b) b.textContent = 'Parar';
  }
  function pgRitmo() {
    function pts() { return Array.apply(null, Array(S.beats)).map(function (_, k) { return '<i class="' + (k === 0 ? 'first' : '') + '"></i>'; }).join(''); }
    view.innerHTML = '<div class="stack"><div><span class="kicker">Ritmo</span><h1>Metrónomo</h1></div><p class="muted" style="margin:0">Começa devagar. 60 batidas por minuto é um bom início.</p>' +
      '<div class="bpm" id="bpm" aria-live="polite">' + S.bpm + '</div><div class="sub" style="text-align:center;margin-top:-8px">batidas por minuto</div><div class="beats" id="beats">' + pts() + '</div>' +
      '<div class="row" style="justify-content:center;align-items:center;gap:18px"><button class="round" id="menos" aria-label="Mais devagar">−</button><button class="btn" id="play" style="min-width:150px;min-height:64px;border-radius:32px;font-size:19px">Começar</button><button class="round" id="mais" aria-label="Mais depressa">+</button></div>' +
      '<input id="rg" type="range" min="40" max="200" value="' + S.bpm + '" aria-label="Batidas por minuto" style="width:100%">' +
      '<div class="seg sm three" role="group" aria-label="Compasso"><button data-b="2" aria-pressed="' + (S.beats === 2) + '">2 tempos</button><button data-b="3" aria-pressed="' + (S.beats === 3) + '">3 tempos</button><button data-b="4" aria-pressed="' + (S.beats === 4) + '">4 tempos</button></div></div>';
    function set(v) { S.bpm = Math.max(40, Math.min(200, v)); ss('bpm', S.bpm); $('#bpm').textContent = S.bpm; $('#rg').value = S.bpm; }
    $('#menos').onclick = function () { set(S.bpm - 2); }; $('#mais').onclick = function () { set(S.bpm + 2); };
    $('#rg').oninput = function () { set(+this.value); };
    $('#play').onclick = function () { M.on ? pararMetro() : ligarMetro(); };
    $$('[data-b]').forEach(function (b) { b.onclick = function () { S.beats = +b.dataset.b; ss('beats', S.beats); var was = M.on; pararMetro(); pgRitmo(); if (was) ligarMetro(); }; });
  }

  // ---------- rotas ----------
  function route() {
    pararMic(); pararMetro();
    var vista = false; try { vista = !!sessionStorage.getItem('capa'); } catch (e) {}
    if (!location.hash && !vista) { pgCapa(); window.scrollTo(0, 0); return; }
    document.body.classList.remove('com-capa');
    var h = (location.hash || '#home').replace(/^#/, ''), p = h.split('/');
    var nav = p[0] === 'tuner' ? 'tuner' : (p[0] === 'lessons' || p[0] === 'lesson') ? 'lessons' : p[0] === 'metro' ? 'metro' : 'home';
    $$('#nav a').forEach(function (a) { if (a.dataset.n === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (p[0] === 'tuner') pgAfinador();
    else if (p[0] === 'lessons') pgLicoes();
    else if (p[0] === 'lesson') pgLicao(p[1], parseInt(p[2], 10) || 0);
    else if (p[0] === 'metro') pgRitmo();
    else pgInicio();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('pagehide', function () { pararMic(); pararMetro(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { pararMic(); pararMetro(); var m = $('#mic'); if (m) botaoMic(); } });
  window.__app = { S: S, route: route };
  route();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(function () {});
})();

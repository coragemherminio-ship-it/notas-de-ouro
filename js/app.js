(function () {
  'use strict';
  var P = window.Pitch, ST = window.Store, SOM = window.Som, PT = window.Partitura, CU = window.CURSO, MUS = window.MUSICAS || [];
  var view = document.getElementById('view');
  var INST = {
    violino: { nome: 'Violino', aluno: '' },
    saxofone: { nome: 'Saxofone', aluno: '' },
    piano: { nome: 'Piano', aluno: '' },
    viola: { nome: 'Viola', aluno: '' },
    guitarra: { nome: 'Guitarra portuguesa', aluno: '' },
    bateria: { nome: 'Bateria', aluno: '' }
  };
  var VCORDAS = [
    { nome: 'Sol', letra: 'G', f: 196.0, m: 55 }, { nome: 'Ré', letra: 'D', f: 293.66, m: 62 },
    { nome: 'Lá', letra: 'A', f: 440.0, m: 69 }, { nome: 'Mi', letra: 'E', f: 659.25, m: 76 }];
  var BEMOL = ['Dó', 'Ré♭', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Sol♭', 'Sol', 'Lá♭', 'Lá', 'Si♭', 'Si'];
  var NIVEIS = ['Primeiros passos', 'Fundamentos', 'Intermédio', 'Avançado', 'Profissional'];

  function ls(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function ss(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var S = { inst: ls('inst', 'violino'), sax: ls('sax', 'tenor'), bpm: ls('bpm', 60), beats: ls('beats', 4) };
  function hz(f) { return f.toFixed(1).replace('.', ','); }
  function nm(midi) { return BEMOL[((midi % 12) + 12) % 12]; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function voz() { return S.inst === 'guitarra' ? 'guitarra' : S.inst === 'bateria' ? 'piano' : S.inst === 'viola' ? 'viola' : S.inst === 'piano' ? 'piano' : S.inst === 'violino' ? 'violino' : (S.sax === 'tenor' ? 'tenor' : 'alto'); }
  function sync() { var p = ST.atual(); if (p) { S.inst = p.inst; S.sax = p.sax; } }
  function setInst(k) { S.inst = k; ss('inst', k); var p = ST.atual(); if (p) { p.inst = k; ST.guardar(); } }
  function setSax(k) { S.sax = k; ss('sax', k); var p = ST.atual(); if (p) { p.sax = k; ST.guardar(); } }
  function tocar(m, seg) { try { SOM.parar(); SOM.tocar(voz(), m, seg || 2.5); } catch (e) {} }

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
    $$('[data-sax]').forEach(function (b) { b.onclick = function () { setSax(b.dataset.sax); pgAfinador(); }; });
    $$('[data-corda]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.corda; T.lock = T.lock === i ? -1 : i; $$('[data-corda]').forEach(function (x, k) { x.setAttribute('aria-pressed', String(T.lock === k)); }); rotuloOuvir(); }; });
    $('#mic').onclick = function () { if (T.on) { pararMic(); mostrar(null); estado('Carrega em "Começar a ouvir".', 'idle'); botaoMic(); } else ligarMic(); };
    $('#ouvir').onclick = function () { tocar(alvoTom().m, 3); };
    rotuloOuvir();
  }
  function alvoTom() {
    if (S.inst === 'saxofone') return { m: 58, n: 'Si♭ de afinação' };
    if (S.inst === 'piano') return { m: 69, n: 'Lá 440' };
    if (S.inst === 'viola') return { m: 45, n: 'Lá (5.ª corda)' };
    if (S.inst === 'guitarra') return { m: 69, n: 'Lá (2.ª ordem)' };
    var c = VCORDAS[T.lock >= 0 ? T.lock : 2]; return { m: c.m, n: c.nome };
  }
  function rotuloOuvir() { var b = $('#ouvir'); if (b) b.textContent = 'Ouvir a nota: ' + alvoTom().n; }

  // ---------- instrumento (seletor) ----------
  function segInst() {
    return '<div class="seg" role="group" aria-label="Instrumento">' + Object.keys(INST).map(function (k) {
      return '<button data-inst="' + k + '" aria-pressed="' + (S.inst === k) + '">' + INST[k].nome + '</button>';
    }).join('') + '</div>';
  }
  function ligaSeg() {
    $$('.seg [data-inst]').forEach(function (b) { b.onclick = function () { setInst(b.dataset.inst); T.lock = -1; route(); }; });
  }

  // ---------- capa ----------
  function pgCapa() {
    document.body.classList.add('com-capa');
    view.innerHTML = '<section class="capa"><img src="img/capa-instrumentos.jpg?v=1" alt="Piano, viola, guitarra portuguesa, violino, bateria e saxofone dourados num palco de mármore preto"><div class="shade"></div><div class="txt"><span class="kicker">Piano · Viola · Guitarra portuguesa · Violino · Bateria · Saxofone</span><h1>Saxovyon</h1><p>Aprende a tocar de graça, passo a passo, mesmo sem saber música.</p><button class="btn gold full" id="entrar">Entrar</button></div></section>';
    $('#entrar').onclick = function () { try { sessionStorage.setItem('capa', '1'); } catch (e) {} location.hash = '#home'; };
  }

  // ---------- início ----------
  function proxima() {
    if (window.NDO_PERCURSO) { var pn = window.NDO_PERCURSO.proxima(S.inst); if (pn || pn === null) return pn; }
    var tec = CU[S.inst] || [], todas = (CU.partituras || []).concat(tec, CU.teoria || []);
    for (var i = 0; i < todas.length; i++) if (!ST.feita(todas[i].id)) return todas[i];
    return null;
  }
  function blocoPerfil() {
    var N = window.Nuvem, dentro = N && N.dentro && N.dentro();
    if (!dentro) return '<div class="card"><h3>Guarda o teu progresso</h3><span class="muted">Cria a tua conta gratuita para guardares as lições, as músicas que sabes e o tempo que praticas, e para usares o fórum e o estúdio.</span>' +
      '<a class="btn full" href="#entrar">Entrar ou criar conta</a></div>';
    var p = ST.atual(), nome = (N.perfil && N.perfil.nome) || (p && p.nome) || '', n = proxima();
    return '<div class="card"><span class="kicker">Olá' + (nome ? ', ' + esc(nome.split(' ')[0]) : '') + '</span><h3>' + ST.minutosHoje() + ' min hoje · ' + ST.sequencia() + ' dia(s) seguido(s)</h3>' +
      (n ? '<a class="btn full" href="#lesson/' + n.id + '">Continuar: ' + n.titulo + '</a>' : '<span class="muted">Concluíste todas as lições disponíveis. Mais níveis a caminho.</span>') +
      '<a class="btn ghost full" href="#profile">O meu perfil</a></div>';
  }
  function pgInicio() {
    view.innerHTML = '<section class="hero"><img src="img/capa-instrumentos.jpg?v=1" alt="Piano, viola, guitarra portuguesa, violino, bateria e saxofone dourados num palco de mármore preto"><div class="shade"></div><div class="txt"><span class="kicker">Aprende de graça</span><h1>Saxovyon</h1><p>Piano, viola, guitarra portuguesa, violino, bateria e saxofone, do zero, passo a passo, mesmo sem saber música.</p><button class="btn gold full" id="comecar">Começar</button></div></section>' +
      '<div class="stack" id="instrumentos" style="margin-top:26px">' + blocoPerfil() + '<h2>Escolhe o instrumento</h2>' +
      '<div class="card photo"><img src="img/violino.jpg" alt="Violino dourado"><div class="body"><span class="kicker">Cordas</span><h2>Violino</h2><div class="row"><a class="btn" href="#tuner" data-set="violino">Afinar</a><a class="btn ghost" href="#learn" data-set="violino">Aprender</a><a class="btn ghost" href="#songs" data-set="violino">Músicas</a></div></div></div>' +
      '<div class="card photo"><img class="sq" src="img/saxofone.jpg?v=5" alt="Saxofone dourado"><div class="body"><span class="kicker">Sopro</span><h2>Saxofone</h2><div class="row"><a class="btn" href="#tuner" data-set="saxofone">Afinar</a><a class="btn ghost" href="#learn" data-set="saxofone">Aprender</a><a class="btn ghost" href="#songs" data-set="saxofone">Músicas</a></div></div></div>' +
      '<div class="card photo"><img src="img/piano.jpg" alt="Piano de cauda dourado com o nome Saxovyon"><div class="body"><span class="kicker">Teclas</span><h2>Piano</h2><div class="row"><a class="btn" href="#tuner" data-set="piano">Afinar</a><a class="btn ghost" href="#learn" data-set="piano">Aprender</a><a class="btn ghost" href="#songs" data-set="piano">Músicas</a></div></div></div>' +
      '<div class="card photo"><img src="img/viola.jpg" alt="Viola clássica dourada com o nome Saxovyon"><div class="body"><span class="kicker">Cordas dedilhadas</span><h2>Viola clássica</h2><div class="row"><a class="btn" href="#tuner" data-set="viola">Afinar</a><a class="btn ghost" href="#learn" data-set="viola">Aprender</a><a class="btn ghost" href="#songs" data-set="viola">Músicas</a></div></div></div>' +
      '<div class="card photo"><img src="img/guitarra-portuguesa.jpg" alt="Guitarra portuguesa dourada com o nome Saxovyon"><div class="body"><span class="kicker">Cordas e fado</span><h2>Guitarra portuguesa</h2><div class="row"><a class="btn" href="#tuner" data-set="guitarra">Afinar</a><a class="btn ghost" href="#learn" data-set="guitarra">Aprender</a><a class="btn ghost" href="#songs" data-set="guitarra">Músicas</a></div></div></div>' +
      '<div class="card photo"><img src="img/bateria.jpg?v=208" alt="Bateria dourada e preta com o nome Saxovyon"><div class="body"><span class="kicker">Percussão</span><h2>Bateria</h2><div class="row"><a class="btn" href="#learn" data-set="bateria">Aprender</a><a class="btn ghost" href="#mapas" data-set="bateria">Tocar</a><a class="btn ghost" href="#songs" data-set="bateria">Músicas</a></div></div></div>' +
      '<div class="grid2"><a class="card" href="#train" style="text-decoration:none;color:inherit"><h3>Treino</h3><span class="muted">Ler notas e treinar o ouvido.</span></a><a class="card" href="#metro" style="text-decoration:none;color:inherit"><h3>Ritmo</h3><span class="muted">Metrónomo com som.</span></a></div><a class="card" href="#mix" style="text-decoration:none;color:inherit"><h3>Misturador</h3><span class="muted">Bateria, baixo e acordes para tocares por cima.</span></a>' +
      '<a class="card" href="#plano" style="text-decoration:none;color:inherit"><h3>Plano de estudo</h3><span class="muted">O que estudar cada dia da semana, com desafio semanal.</span></a>' +
      '<a class="card" href="#fado" style="text-decoration:none;color:inherit"><h3>Fado</h3><span class="muted">Música portuguesa: estilos, instrumentos e exercícios para violino e saxofone.</span></a>' +
      '<a class="card" href="#agenda" style="text-decoration:none;color:inherit"><h3>Agenda</h3><span class="muted">Concertos e festivais, atualizados todos os dias.</span></a>' +
      '<a class="small" href="#about" style="text-align:center">Sobre e créditos</a></div>';
    $('#comecar').onclick = function () { $('#instrumentos').scrollIntoView({ behavior: 'smooth' }); };
    $$('[data-set]').forEach(function (a) { a.addEventListener('click', function () { setInst(a.dataset.set); T.lock = -1; }); });
    $$('[data-rapido]').forEach(function (b) { b.onclick = function () { var q = b.dataset.rapido.split('|'); ST.criar(q[0], q[1], q[2], 1); sync(); route(); }; });
  }

  // ---------- aprender ----------
  var CURSO_ABERTO = null;
  function lessonById(id) {
    var ks = ['partituras', 'teoria', 'ensino', 'superior', 'violino', 'saxofone', 'piano', 'viola', 'guitarra', 'bateria'];
    for (var k = 0; k < ks.length; k++) { var a = CU[ks[k]] || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return { l: a[i], arr: a, i: i, curso: ks[k] }; }
    return null;
  }
  function listaNiveis(arr) {
    var h = '';
    for (var n = 0; n <= 5; n++) {
      var ls_ = arr.filter(function (l) { return l.nivel === n; });
      if (n === 0 && !ls_.length) continue;
      h += '<h3 class="nivelh">Nível ' + n + ' · ' + (n === 0 ? 'Iniciação' : NIVEIS[n - 1]) + '</h3>';
      if (!ls_.length) { h += '<a class="lesson" href="#songs"><span class="t"><b>Estudos de nível ' + n + '</b><span>Partituras para tocar em Músicas › Exercícios</span></span></a>'; continue; }
      h += ls_.map(function (l) {
        var f = ST.feita(l.id);
        return '<a class="lesson" href="#lesson/' + l.id + '"><span class="t"><b>' + l.titulo + '</b><span>' + l.sub + ' · ' + l.min + ' min</span></span>' + (f ? '<span class="ck">Feita</span>' : '') + '</a>';
      }).join('');
    }
    var pr = arr.filter(function (l) { return l.nivel === 6; });
    if (pr.length) {
      h += '<h3 class="nivelh">Prática e conselhos</h3><p class="muted small" style="margin:0 0 6px">Antes de tocar, afinar, guardar, rotina de estudo e como melhorar.</p>' + pr.map(function (l) {
        return '<a class="lesson" href="#lesson/' + l.id + '"><span class="t"><b>' + l.titulo + '</b><span>' + l.sub + ' · ' + l.min + ' min</span></span>' + (ST.feita(l.id) ? '<span class="ck">Feita</span>' : '') + '</a>';
      }).join('');
    }
    return h;
  }
  function feitasDe(arr) { return arr.filter(function (l) { return ST.feita(l.id); }).length; }
  function pgAprender() {
    var tec = CU[S.inst] || [], teo = CU.teoria || [], par = CU.partituras || [], nx = proxima(), NP = window.NDO_PERCURSO, PP = NP ? NP.constroi(S.inst) : null;
    var aviso = ST.atual() ? '' : '<div class="tip">Cria um <a href="#profile">perfil</a> para guardares o teu progresso.</div>';
    var nome = INST[S.inst].nome, feitasP = PP ? PP.ordem.filter(function (l) { return ST.feita(l.id); }).length : 0, pctP = PP ? Math.round(feitasP * 100 / PP.ordem.length) : 0;
    var sw = nx && NP ? NP.semanaDe(S.inst, nx.id) : null;
    var card = function (href, t, d) { return '<a class="card" href="' + href + '" style="text-decoration:none;color:inherit"><h3>' + t + '</h3><span class="muted">' + d + '</span></a>'; };
    var h = '<div class="stack"><div><span class="kicker">Aprender</span><h1>A tua escola de ' + nome.toLowerCase() + '</h1></div>' + segInst() + aviso;
    if (PP) {
      h += '<div class="card pc-hero"><span class="kicker">Percurso completo · ' + PP.semanas.length + ' semanas · 6 fases</span><h3>' + (nx ? (sw ? 'Semana ' + sw.n + ': ' : '') + nx.titulo : 'Percurso concluído, parabéns!') + '</h3>' +
        '<div class="pc-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pctP + '"><i style="width:' + pctP + '%"></i></div><span class="muted small">' + feitasP + ' de ' + PP.ordem.length + ' aulas · ' + pctP + '%</span>' +
        (nx ? '<a class="btn full" href="#lesson/' + nx.id + '">Continuar</a>' : '') + '<a class="btn ghost full" href="#percurso">Ver o percurso todo</a></div>';
    } else if (nx) h += '<a class="btn full" href="#lesson/' + nx.id + '">Próxima lição: ' + nx.titulo + '</a>';
    h += '<h2 class="sec-h">Toca já, sem conta</h2>' +
      card('#lesson/' + (S.inst === 'saxofone' ? 'sax-1-1' : S.inst === 'piano' ? 'pia-1-1' : S.inst === 'viola' ? 'via-1-1' : S.inst === 'guitarra' ? 'gui-1-1' : S.inst === 'bateria' ? 'bat-1-1' : 'vio-1-1'), S.inst === 'saxofone' ? 'As partes do saxofone' : S.inst === 'piano' ? 'Conhecer o piano' : S.inst === 'viola' ? 'As partes da viola' : S.inst === 'guitarra' ? 'As partes da guitarra portuguesa' : S.inst === 'bateria' ? 'As partes da bateria' : 'As partes do violino', 'Fotos com o nome de cada parte. Começa aqui.') +
      (window.NDO_VIRTUAL ? window.NDO_VIRTUAL.card(S.inst) : '') +
      '<h2 class="sec-h">O curso de ' + nome.toLowerCase() + '</h2><p class="muted small" style="margin:0">Todas as aulas deste instrumento, por nível, do zero ao profissional. O percurso acima já as põe por ordem.</p>' +
      '<details class="curso" ' + (CURSO_ABERTO === 'tec' || CURSO_ABERTO === null ? 'open' : '') + ' data-c="tec"><summary><b>Aulas de ' + nome.toLowerCase() + '</b><span>' + feitasDe(tec) + ' de ' + tec.length + '</span></summary>' + listaNiveis(tec) + '</details>' +
      (S.inst === 'bateria' ? '' : '<h2 class="sec-h">Ler música e teoria</h2><p class="muted small" style="margin:0">Serve para todos os instrumentos de notas. Faz estas aulas ao lado das do curso.</p>' +
      '<details class="curso" ' + (CURSO_ABERTO === 'par' ? 'open' : '') + ' data-c="par"><summary><b>Ler partituras: do zero ao professor</b><span>' + feitasDe(par) + ' de ' + par.length + '</span></summary><p class="muted small" style="margin:6px 0">Desde nunca ter tido música até ensinar: notas, claves, valores, compassos, tons e muito mais. Tudo com som, imagens e leitura em voz alta (botão Ouvir).</p>' + listaNiveis(par) + '</details>' +
      '<details class="curso" ' + (CURSO_ABERTO === 'teo' ? 'open' : '') + ' data-c="teo"><summary><b>Teoria extra (para depois de "Ler partituras")</b><span>' + feitasDe(teo) + ' de ' + teo.length + '</span></summary>' + listaNiveis(teo) + '</details>') +
      '<h2 class="sec-h">Para ir mais longe</h2>' +
      '<details class="curso" ' + (CURSO_ABERTO === 'ens' ? 'open' : '') + ' data-c="ens"><summary><b>Para professores: ensinar música</b><span>' + feitasDe(CU.ensino || []) + ' de ' + (CU.ensino || []).length + '</span></summary><p class="muted small" style="margin:6px 0">Pedagogia, planeamento de aulas, métodos de referência, avaliação e ética. Para quem ensina ou quer vir a ensinar.</p>' + listaNiveis(CU.ensino || []) + '</details>' +
      (S.inst === 'bateria' ? '' : '<details class="curso" ' + (CURSO_ABERTO === 'sup' ? 'open' : '') + ' data-c="sup"><summary><b>Nível superior: harmonia, análise e profissão</b><span>' + feitasDe(CU.superior || []) + ' de ' + (CU.superior || []).length + '</span></summary><p class="muted small" style="margin:6px 0">Harmonia funcional, contraponto, formas, análise, acústica, direção, provas de acesso e carreira. Para estudantes avançados e profissionais.</p>' + listaNiveis(CU.superior || []) + '</details>') +
      '<h2 class="sec-h">Tocar e ouvir</h2>' +
      card('#songs', S.inst === 'bateria' ? 'Ritmos para tocar' : 'Músicas para tocar', S.inst === 'bateria' ? 'Ritmos com grelha e som, do rock básico aos preenchimentos.' : 'Partituras com som, por nível, para o ' + nome.toLowerCase() + '.') +
      card('#artistas', 'Mestres e intérpretes', 'Quem foram os grandes nomes do ' + nome.toLowerCase() + ' e o que ouvir.') +
      (S.inst === 'bateria' ? '' : card('#fado', 'Fado', S.inst === 'piano' ? 'Música portuguesa para tocar ao piano.' : 'Música portuguesa: estilos, instrumentos e exercícios.')) +
      '<h2 class="sec-h">Ferramentas</h2>' +
      card('#mapas', 'Onde fica cada nota', S.inst === 'guitarra' ? 'O braço da guitarra portuguesa: cada ordem e cada traste, com som.' : S.inst === 'bateria' ? 'A bateria virtual e a leitura de partitura de bateria, com som.' : S.inst === 'viola' ? 'O braço da viola: cada corda e cada traste, com som.' : S.inst === 'piano' ? 'O teclado inteiro, com nomes, pauta e som.' : S.inst === 'violino' ? 'As 4 cordas, os dedos e a pauta, com som.' : 'As chaves e os dedos de cada nota, com pauta e som.') +
      card('#dicionario', 'Dicionário de música', 'Clave, compasso, nota… cada palavra explicada de forma simples.') +
      '<div class="grid2">' + card('#train', 'Treino', 'Ler notas e treinar o ouvido.') + card('#metro', 'Ritmo', 'Metrónomo com som.') + '</div>' +
      '<h2 class="sec-h">Ajuda e comunidade</h2>' +
      card('#assistente', 'Pergunta ao Professor', 'Um assistente de IA que ensina e responde às tuas dúvidas.') +
      card('#professores', 'Professores', 'Encontra um professor, ou inscreve-te como professor.') +
      card('#salas', 'Salas de vídeo', 'Estuda e toca em direto com outras pessoas e com professores.') +
      '</div>';
    view.innerHTML = h;
    ligaSeg();
    $$('details.curso').forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) CURSO_ABERTO = d.dataset.c; }); });
  }

  // ---------- blocos de lição ----------
  var TAB_CORDAS = {
    G: { n: 'Sol', notas: [['ao ar', 'Sol', 55], ['dedo 1', 'Lá', 57], ['dedo 2', 'Si', 59], ['dedo 3', 'Dó', 60], ['dedo 4', 'Ré', 62]] },
    D: { n: 'Ré', notas: [['ao ar', 'Ré', 62], ['dedo 1', 'Mi', 64], ['dedo 2', 'Fá♯', 66], ['dedo 3', 'Sol', 67], ['dedo 4', 'Lá', 69]] },
    A: { n: 'Lá', notas: [['ao ar', 'Lá', 69], ['dedo 1', 'Si', 71], ['dedo 2', 'Dó♯', 73], ['dedo 3', 'Ré', 74], ['dedo 4', 'Mi', 76]] },
    E: { n: 'Mi', notas: [['ao ar', 'Mi', 76], ['dedo 1', 'Fá♯', 78], ['dedo 2', 'Sol♯', 80], ['dedo 3', 'Lá', 81], ['dedo 4', 'Si', 83]] }
  };
  var MIDI_ESCRITA = { 'Si': 71, 'Lá': 69, 'Sol': 67, 'Fá': 65, 'Mi': 64, 'Ré': 62, 'Dó agudo': 72, 'Dó grave': 60, 'Fá♯': 66, 'Si♭': 70 };
  var TRANS_SOA = { violino: 0, alto: -9, tenor: -14, piano: 0, viola: -12, guitarra: 0, bateria: 0 };
  function circ(x, on) { return '<circle cx="' + x + '" cy="15" r="10" fill="' + (on ? '#A63F18' : '#fff') + '" stroke="#A63F18" stroke-width="2"/>'; }
  function blocoDedos(notas) {
    var xs = [14, 48, 76, 104, 144, 172, 200];
    var rows = notas.map(function (n) {
      var r = window.DEDOS_SAX[n]; if (!r) return '';
      var svg = '<svg viewBox="0 0 216 30" width="216" height="30" role="img" aria-label="Dedos para ' + n + '">';
      for (var i = 0; i < 7; i++) svg += circ(xs[i], !!r.d[i]);
      return '<div class="nm">' + n + '</div><div>' + svg + '</svg>' + (r.extra ? '<div class="small">' + r.extra + '</div>' : '') + '</div><button class="mini" data-ouve="' + n + '" aria-label="Ouvir ' + n + '">▶</button>';
    }).join('');
    return '<div class="card"><h3>Tabela de dedos</h3><div class="fing3">' + rows + '</div><p class="muted small" style="margin:6px 0 0">Círculo cheio = tapa. Da esquerda para a direita: polegar esquerdo (chave da oitava), 3 dedos da mão esquerda, 3 dedos da mão direita. Vale para o alto e para o tenor.</p></div>';
  }
  function blocoCordas(c) {
    var t = TAB_CORDAS[c]; if (!t) return '';
    return '<div class="card"><h3>Corda ' + t.n + '</h3><div class="chips">' + t.notas.map(function (x) { return '<button class="chip" data-m="' + x[2] + '">' + x[0] + ': ' + x[1] + ' ▶</button>'; }).join('') + '</div></div>';
  }
  function blocoQuiz(b, k) {
    return '<div class="quiz" data-k="' + k + '"><p><b>' + b.q + '</b></p><div class="opts">' + b.o.map(function (o, j) { return '<button data-j="' + j + '">' + o + '</button>'; }).join('') + '</div><p class="fb" hidden></p></div>';
  }
  // Símbolos desenhados (pauta pequena) para ver cada coisa em vez de só a ler.
  function simAbc(b, clef, metro, key) {
    return 'X:1\nL:1/4\nM:' + (metro || 'none') + '\n%%leftmargin 2\n%%rightmargin 2\nK:' + (key || 'C') + (clef ? ' clef=' + clef : '') + '\n' + b;
  }
  function simCelula(s) {
    return '<div class="sim"><div class="sim-abc" data-abc="' + encodeURIComponent(simAbc(s[0], s[3], s[4], s[5])) + '" aria-hidden="true"></div><b>' + s[1] + '</b><span>' + (s[2] || '') + '</span></div>';
  }
  function simRender(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('.sim-abc:not([data-ok])'), function (el) {
      el.dataset.ok = 1;
      try { PT.desenhar(el, decodeURIComponent(el.dataset.abc), { staffwidth: 110, scale: 1.15, paddingtop: 2, paddingbottom: 2, paddingleft: 0, paddingright: 0, responsive: undefined }); } catch (e) {}
    });
  }
  function pgLicao(id) {
    var r = lessonById(id);
    if (!r) { location.hash = '#learn'; return; }
    var NN = window.Nuvem;
    if (r.i > 0 && NN && NN.sb && !NN.dentro()) {
      view.innerHTML = '<div class="stack"><a class="back" href="#learn">‹ Voltar às lições</a><p class="muted">A verificar…</p></div>';
      Promise.resolve(NN.espera).then(function () {
        if (NN.dentro()) return pgLicao(id);
        try { localStorage.setItem('volta', JSON.stringify({ h: location.hash, t: Date.now() })); } catch (x) {}
        view.innerHTML = '<div class="stack"><a class="back" href="#learn">‹ Voltar às lições</a><div><span class="kicker">Lição ' + (r.i + 1) + '</span><h1 style="margin-top:6px">' + r.l.titulo + '</h1></div><div class="card"><h3>Cria a tua conta gratuita</h3><p class="muted">A primeira lição de cada curso é livre. Para continuares a aprender, cria o teu perfil (é grátis) e aceita os Termos. Assim guardas o progresso e usas o fórum, o estúdio e as salas.</p><a class="btn full" href="#entrar">Entrar ou criar conta</a><p class="small" style="text-align:center;margin:0"><a href="#legal/termos">Termos</a> · <a href="#legal/privacidade">Privacidade</a></p></div></div>';
      });
      return;
    }
    var l = r.l, feita = ST.feita(id), v = r.curso === 'violino' ? 'violino' : (r.curso === 'piano' || r.curso === 'viola' || r.curso === 'guitarra') ? r.curso : r.curso === 'bateria' ? 'piano' : voz(); window.__licaoAtual = l;
    var h = '<div class="stack"><a class="back" href="#learn">‹ Voltar às lições</a><div><span class="kicker">' + (l.nivel === 6 ? 'Prática' : 'Nível ' + l.nivel) + ' · ' + l.min + ' min</span><h1 style="margin-top:6px">' + l.titulo + '</h1></div>' +
      '<div class="tip"><b>Objetivo:</b> ' + l.obj + '</div><a class="btn ghost full" href="#dicionario">Não sabes uma palavra? Abre o dicionário</a>';
    l.corpo.forEach(function (b, k) {
      if (b.so && b.so.indexOf(/^(violino|saxofone|piano|viola|guitarra|bateria)$/.test(r.curso) ? r.curso : S.inst) < 0) return;
      if (b.t === 'virtual') { h += window.NDO_VIRTUAL ? window.NDO_VIRTUAL.card(/^(violino|saxofone|piano|viola|guitarra|bateria)$/.test(r.curso) ? r.curso : S.inst) : ''; return; }
      if (b.t === 'p') h += '<p class="par">' + b.x + '</p>';
      else if (b.t === 'l') h += '<ul class="lst">' + b.x.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      else if (b.t === 'passos') h += b.x.map(function (p, i) { return '<div class="step"><span class="n">' + (i + 1) + '</span><span>' + p + '</span></div>'; }).join('');
      else if (b.t === 'dica') h += '<div class="tip"><b>Dica:</b> ' + b.x + '</div>';
      else if (b.t === 'abc') h += '<figure class="fig"><div class="abc" data-k="' + k + '"></div>' + (b.leg ? '<figcaption>' + b.leg + '</figcaption>' : '') + '</figure>';
      else if (b.t === 'quiz') h += blocoQuiz(b, k);
      else if (b.t === 'ritmo' || b.t === 'ouvido') h += window.NDO_TA ? window.NDO_TA[b.t](b) : '';
      else if (b.t === 'ouve') h += window.NDO_MIC ? window.NDO_MIC.html(b, /^(violino|saxofone|piano|viola|guitarra|bateria)$/.test(r.curso) ? r.curso : S.inst) : '';
      else if (b.t === 'link') h += '<a class="btn ghost full" href="' + b.a + '">' + b.x + '</a>';
      else if (b.t === 'fig' && /^(violino|arco|arcadas|pegada|contacto|braco|postura|sax|embocadura|montagem|respira|regua|animarco|animrespira)$/.test(b.n)) { /* desenhos de instrumentos retirados: só fotos reais */ }
      else if (b.t === 'fig') h += '<figure class="fig fig-svg">' + (window.NDO_FIG_X && window.NDO_FIG_X[b.n] ? window.NDO_FIG_X[b.n]() : (window.NDO_FIG ? window.NDO_FIG(b.n) : '')) + (b.leg ? '<figcaption>' + b.leg + '</figcaption>' : '') + '</figure>';
      else if (b.t === 'dedos') h += blocoDedos(b.notas);
      else if (b.t === 'cordas') h += blocoCordas(b.corda);
      else if (b.t === 'partes') h += window.NDO_PARTESIMG ? window.NDO_PARTESIMG(b) : '';
      else if (b.t === 'braco') h += window.NDO_BRACO ? window.NDO_BRACO.html(b.o) : '';
      else if (b.t === 'acordes') h += window.NDO_BRACO ? window.NDO_BRACO.acordes(b.l, b.leg) : '';
      else if (b.t === 'teclado') h += window.NDO_TECLADO ? window.NDO_TECLADO.html(b.o) : '';
      else if (b.t === 'html') h += b.x;
      else if (b.t === 'foto') h += '<figure class="fig foto"><img loading="lazy" referrerpolicy="no-referrer" alt="' + (b.leg || '').replace(/"/g, '') + '" src="' + (b.f.indexOf('img/') === 0 ? b.f : 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(b.f) + '?width=900') + '" onerror="var f=this.closest(\'figure\');if(f)f.remove()">' + (b.leg ? '<figcaption>' + b.leg + '</figcaption>' : '') + (b.cred ? '<div class="cred">' + b.cred + '</div>' : '') + '</figure>';
      else if (b.t === 'rbat') h += window.NDO_BAT ? window.NDO_BAT.bloco(b) : '';
      else if (b.t === 'sim') h += '<div class="simg">' + b.x.map(simCelula).join('') + '</div>';
    });
    var yq = encodeURIComponent((r.curso === 'superior' ? 'música nível superior ' : r.curso === 'ensino' ? 'ensinar música ' : r.curso === 'partituras' ? 'ler partituras ' : r.curso === 'teoria' ? 'teoria musical ' : (r.curso === 'violino' ? 'violino ' : r.curso === 'piano' ? 'piano ' : r.curso === 'viola' ? 'viola clássica ' : r.curso === 'guitarra' ? 'guitarra portuguesa ' : r.curso === 'bateria' ? 'bateria ' : 'saxofone ')) + l.titulo + ' aula iniciante');
    h += window.NDO_VIDEO ? window.NDO_VIDEO.cartao(l.id, yq, r.curso) : '<div class="card"><h3>Ver em vídeo</h3><p class="muted small" style="margin:0">Ainda não há vídeo verificado para esta aula.</p></div>';
    var arr = r.arr, sg = window.NDO_FESTA ? window.NDO_FESTA.seguinte(id, r) : { l: arr[r.i + 1] || null }, prox = sg.l, pEu = ST.atual();
    h += '<button class="btn ' + (feita ? 'ok' : '') + ' full" id="fim">' + (feita ? 'Lição concluída (tocar para desfazer)' : 'Concluir lição') + '</button>' +
      (prox ? '<a class="btn ' + (feita ? 'gold' : 'ghost') + ' full" href="#lesson/' + prox.id + '">Próxima lição: ' + prox.titulo + ' ›</a>' : (sg.fim ? ((pEu && pEu.diplomas && pEu.diplomas[sg.inst]) ? '<a class="btn gold full" href="#diploma/' + sg.inst + '">🎓 Ver o meu diploma</a>' : '<a class="btn ghost full" href="#percurso">Ver o percurso e o que falta</a>') : '<a class="btn ghost full" href="#learn">Voltar às lições</a>')) + '</div>';
    view.innerHTML = h;
    simRender(view);
    $$('.abc').forEach(function (box) {
      var b = l.corpo[+box.dataset.k];
      PT.montar(box, PT.abc(b.s, v), v);
    });
    $$('.quiz').forEach(function (q) {
      var b = l.corpo[+q.dataset.k], feito = false;
      $$('button', q).forEach(function (bt) {
        bt.onclick = function () {
          var j = +bt.dataset.j, ok = j === b.c;
          if (!feito) { feito = true; ST.treino('quiz', ok); }
          $$('button', q).forEach(function (x, i) { x.classList.toggle('certo', i === b.c); x.classList.toggle('errado', i === j && !ok); });
          var fb = $('.fb', q); fb.hidden = false; fb.innerHTML = (ok ? '<b>Certo!</b> ' : '<b>Ainda não.</b> ') + b.e;
        };
      });
    });
    $$('[data-m]').forEach(function (c) { c.onclick = function () { SOM.parar(); SOM.tocar('violino', +c.dataset.m, 2.5); }; });
    $$('[data-ouve]').forEach(function (c) { c.onclick = function () { var vz = voz(); SOM.parar(); SOM.tocar(vz, MIDI_ESCRITA[c.dataset.ouve] + TRANS_SOA[vz], 2.5); }; });
    $('#fim').onclick = function () {
      if (!ST.atual()) { location.hash = '#profile'; return; }
      var novo = !ST.feita(id); ST.marcar(id, novo); ST.praticar(novo ? l.min : -l.min); var nvc = novo && window.NDO_CERT ? window.NDO_CERT.verifica() : []; var ev = novo && window.NDO_FESTA ? window.NDO_FESTA.evento(id, nvc) : null; if (ev) { location.hash = ev; return; } if (nvc.length) { location.hash = '#certificado/' + nvc[0] + '/novo'; return; } pgLicao(id); if (novo && window.NDO_FESTA) window.NDO_FESTA.toast(id);
    };
  }

  // ---------- músicas ----------
  var FM = 'pecas';
  function pgMusicas() {
    if (S.inst === 'bateria' && window.NDO_BAT && window.NDO_BAT.pagina) { view.innerHTML = '<div class="stack"><div><span class="kicker">Ritmos</span><h1>Para tocar</h1></div>' + segInst() + window.NDO_BAT.pagina() + '</div>'; ligaSeg(); return; }
    var k = S.inst === 'saxofone' ? 's' : S.inst === 'guitarra' ? 'g' : S.inst === 'piano' ? 'p' : S.inst === 'viola' ? 'w' : 'v';
    var tudo = MUS.filter(function (m) { return m[k] && m.nv[k] && m.fonte; });
    var lst = tudo.filter(function (m) { return FM === 'todas' || (FM === 'ex' ? m.tipo === 'exercicio' : m.tipo !== 'exercicio'); });
    var np = tudo.filter(function (m) { return m.tipo !== 'exercicio'; }).length, ne = tudo.length - np;
    var h = '<div class="stack"><div><span class="kicker">Músicas</span><h1>Para tocar</h1></div>' + segInst() +
      '<p class="muted" style="margin:0">' + ({ piano: 'Melodias e exercícios para tocar ao piano, com o som do piano. Começa com a mão direita e depois junta a esquerda.', viola: 'Melodias e exercícios para a viola clássica, com o som da viola. A clave de Dó treina-se em Treino, «Ler notas».', guitarra: 'Melodias e exercícios para a guitarra portuguesa, com o som de guitarra de cordas de aço. São linhas melódicas simples, boas para treinar a leitura e o dedilhado.', saxofone: 'Melodias e exercícios para saxofone, escritos para o teu saxofone (alto ou tenor).' }[S.inst] || 'Partituras com som real: podes abrandar, repetir e ouvir a contagem.') + ' Cada peça mostra o autor, a fonte e o estado de direitos. Só entra domínio público e exercícios nossos.</p>' +
      (S.inst === 'guitarra' ? '<a class="lesson" href="#fado"><span class="t"><b>Fado e guitarra portuguesa</b><span>História, vozes, guitarristas e glossário</span></span></a>' : '') +
      (S.inst === 'piano' ? '<a class="lesson" href="#instrumento/piano"><span class="t"><b>Curso de piano</b><span>Do primeiro dia às peças a duas mãos</span></span></a>' : '') +
      (S.inst === 'viola' ? '<a class="lesson" href="#instrumento/viola"><span class="t"><b>Curso de viola clássica</b><span>Clave de Dó, arco e repertório</span></span></a>' : '') +
      '<a class="lesson" href="#obras"><span class="t"><b>Obras completas</b><span>Beethoven, Mozart, Haydn, Bach, Joplin e mais, com partitura e som</span></span></a>' +
      '<a class="lesson" href="#biblioteca"><span class="t"><b>Compositores</b><span>Fotografia e todas as suas peças para tocar</span></span></a>' +
      '<a class="lesson" href="#colecoes"><span class="t"><b>Coleções</b><span>Quase 3000 partituras para tocar, com som, por nível</span></span></a>' +
      '<div class="chips" role="group" aria-label="Tipo"><button type="button" data-f="pecas" aria-pressed="' + (FM === 'pecas') + '">Peças (' + np + ')</button><button type="button" data-f="ex" aria-pressed="' + (FM === 'ex') + '">Exercícios (' + ne + ')</button><button type="button" data-f="todas" aria-pressed="' + (FM === 'todas') + '">Tudo</button></div>';
    var linha = function (m) {
      return '<a class="lesson" href="#song/' + m.id + '"><span class="t"><b>' + esc(m.titulo) + '</b><span>' + esc(m.autor) + '</span></span>' + (ST.sei(m.id) ? '<span class="ck">Sei</span>' : '') + '</a>';
    };
    if (FM === 'ex') {
      var grupos = [], gm = {};
      lst.forEach(function (m) { var gn = m.grupo || 'Sons longos'; if (!gm[gn]) { gm[gn] = []; grupos.push(gn); } gm[gn].push(m); });
      var OG = ['Sons longos', 'Escalas', 'Escalas maiores', 'Escalas menores', 'Arpejos', 'Arpejos e acordes', 'Terças e padrões', 'Escalas rápidas', 'Coordenação', 'Ritmos', 'Ritmo e ornamentos', 'Frases de fado'];
      grupos.sort(function (x, y) { var a1 = OG.indexOf(x), b1 = OG.indexOf(y); return (a1 < 0 ? 99 : a1) - (b1 < 0 ? 99 : b1); });
      grupos.forEach(function (gn) {
        var arr = gm[gn].slice().sort(function (a, b) { return a.nv[k] - b.nv[k]; });
        h += '<details class="curso"><summary><b>' + esc(gn) + '</b><span>' + arr.length + '</span></summary>' + arr.map(function (m) {
          return '<a class="lesson" href="#song/' + m.id + '"><span class="t"><b>' + esc(m.titulo) + '</b><span>Nível ' + m.nv[k] + ' · ' + NIVEIS[m.nv[k] - 1] + '</span></span>' + (ST.sei(m.id) ? '<span class="ck">Sei</span>' : '') + '</a>';
        }).join('') + '</details>';
      });
    } else {
      for (var n = 1; n <= 5; n++) {
        var g = lst.filter(function (m) { return m.nv[k] === n; });
        if (!g.length) continue;
        h += '<h3 class="nivelh">Nível ' + n + ' · ' + NIVEIS[n - 1] + '</h3>' + g.map(linha).join('');
      }
    }
    if (!lst.length) h += '<div class="soon">Ainda não há músicas neste filtro.</div>';
    h += '<div class="soon">Mais músicas a caminho. Cada nova peça só entra com fonte e direitos confirmados.</div></div>';
    view.innerHTML = h; ligaSeg();
    $$('[data-f]').forEach(function (b) { b.onclick = function () { FM = b.getAttribute('data-f'); pgMusicas(); }; });
  }
  function fonteHtml(m) {
    var f = m.fonte; if (!f) return '';
    var ex = f.tipo === 'exercicio', og = f.tipo === 'original';
    return '<div class="fonte"><h3>Fonte e direitos</h3><dl><dt>Autor</dt><dd>' + esc(f.autor) + (f.anos ? ' (' + esc(f.anos) + ')' : '') + '</dd><dt>Estado</dt><dd>' + esc(f.estado) + '</dd>' +
      (f.nota ? '<dt>Origem</dt><dd>' + esc(f.nota) + '</dd>' : '') +
      (f.url ? '<dt>Edição de referência</dt><dd><a href="' + encodeURI(f.url) + '" target="_blank" rel="noopener noreferrer">Partituras no IMSLP</a></dd>' : '') + '</dl>' +
      '<p class="small muted">' + (ex ? 'Exercício criado por nós. Podes usá-lo à vontade para estudar.' : og ? 'Peça criada por nós. Podes usá-la à vontade para estudar.' : 'Transcrição simplificada para estudo, feita por nós. Confirma sempre com a edição de referência.') +
      ' Há algo errado ou que não devia estar aqui? <a href="mailto:contacto@saxovyon.com?subject=' + encodeURIComponent('Partitura: ' + m.titulo) + '">Escreve-nos</a>.</p></div>';
  }
  function TT(x) { return window.NDO_I18N ? window.NDO_I18N.t(x) : x; }
  function pgMusica(id) {
    var m = MUS.filter(function (x) { return x.id === id; })[0];
    if (!m) { location.hash = '#songs'; return; }
    var k = S.inst === 'saxofone' ? 's' : S.inst === 'guitarra' ? 'g' : S.inst === 'piano' ? 'p' : S.inst === 'viola' ? 'w' : 'v', fonte = m[k] || m.v, vz = m[k] ? voz() : 'violino', sei = ST.sei(id);
    view.innerHTML = '<div class="stack"><a class="back" href="#songs">‹ Voltar às músicas</a><div><span class="kicker">' + INST[S.inst].nome + ' · ' + m.autor + '</span><h1 style="margin-top:6px">' + m.titulo + '</h1></div>' +
      '<figure class="fig"><div class="abc" id="pauta"></div></figure>' + (m.hist ? '<p class="par">' + m.hist + '</p>' : '') + '<div class="tip"><b>Dica:</b> ' + m.dica + '</div>' + fonteHtml(m) +
      '<button class="btn ' + (sei ? 'ok' : 'ghost') + ' full" id="sei">' + (sei ? 'Já sei tocar (tocar para desfazer)' : 'Marcar como "já sei tocar"') + '</button></div>';
    PT.montar($('#pauta'), PT.abc(Object.assign({ titulo: '', compositor: '' }, fonte), vz), vz);
    $('#sei').onclick = function () { if (!ST.atual()) { location.hash = '#profile'; return; } ST.marcarMusica(id, !ST.sei(id)); pgMusica(id); };
  }

  // ---------- treino ----------
  var TR = { modo: 'ler', ac: 0, tot: 0, q: null, clave: 'sol' };
  var LETRAS_F = ['C,', 'D,', 'E,', 'F,', 'G,', 'A,', 'B,', 'C', 'D', 'E', 'F', 'G'], MIDI_F = [48, 50, 52, 53, 55, 57, 59, 60, 62, 64, 65, 67];
  var LETRAS = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'c', 'd', 'e', 'f', 'g'], MIDI_L = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79];
  var NOMES7 = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'];
  var INTERV = [{ n: '2.ª', s: 2 }, { n: '3.ª', s: 4 }, { n: '4.ª', s: 5 }, { n: '5.ª', s: 7 }, { n: 'Oitava', s: 12 }];
  function rnd(n) { return Math.floor(Math.random() * n); }
  function embaralha(a) { return a.sort(function () { return Math.random() - 0.5; }); }
  function pgTreino() {
    var q = TR.q;
    var h = '<div class="stack"><div><span class="kicker">Treino</span><h1>' + (TR.modo === 'ler' ? 'Ler notas' : 'Treinar o ouvido') + '</h1></div>' +
      '<div class="seg sm" role="group"><button data-modo="ler" aria-pressed="' + (TR.modo === 'ler') + '">Ler notas</button><button data-modo="ouvido" aria-pressed="' + (TR.modo === 'ouvido') + '">Ouvido</button></div>' +
      '<div class="seg five s6" role="group" aria-label="Instrumento do treino">' + [['violino', 'Violino'], ['alto', 'Sax alto'], ['tenor', 'Sax tenor'], ['piano', 'Piano'], ['viola', 'Viola'], ['guitarra', 'Guitarra port.']].map(function (x) { return '<button data-ti="' + x[0] + '" aria-pressed="' + (voz() === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      (TR.modo === 'ler' && voz() === 'piano' ? '<div class="seg sm" role="group" aria-label="Clave"><button data-clave="sol" aria-pressed="' + (TR.clave === 'sol') + '">Clave de Sol</button><button data-clave="fa" aria-pressed="' + (TR.clave === 'fa') + '">Clave de Fá</button></div>' : '') +
      (TR.modo === 'ler' && voz() === 'viola' ? '<p class="muted small" style="margin:0">A viola lê-se em clave de Dó (3.ª linha): o Dó central fica na linha do meio.</p>' : '') +
      '<p class="muted" style="margin:0">' + TR.ac + ' certas em ' + TR.tot + ' nesta sessão</p>';
    if (TR.modo === 'ler') {
      var vio = S.inst !== 'saxofone', ini = vio ? 1 : 0, fa = voz() === 'piano' && TR.clave === 'fa', alto = voz() === 'viola';
      if (q && q.modo === 'ler' && q.fa !== fa) q = TR.q = null;
      if (!q || q.modo !== 'ler') { var i = ini + rnd(LETRAS.length - ini), certo = NOMES7[[0, 1, 2, 3, 4, 5, 6][i % 7]]; q = TR.q = { modo: 'ler', i: i, certo: certo, resp: null, fa: fa }; }
      var op = embaralha([q.certo].concat(embaralha(NOMES7.filter(function (x) { return x !== q.certo; })).slice(0, 3)));
      q.op = q.op || op;
      h += '<p class="par">Que nota é esta?</p><figure class="fig"><div class="abc" id="nota"></div></figure><div class="opts">' + q.op.map(function (o) { return '<button data-o="' + o + '">' + o + '</button>'; }).join('') + '</div><p class="fb" id="fb" hidden></p><div class="row"><button class="btn ghost" id="ouve">Ouvir</button><button class="btn" id="seg">Outra nota</button></div></div>';
      view.innerHTML = h; ligaTreino();
      PT.desenhar($('#nota'), 'X:1\nM:4/4\nL:1/1\nK:C' + (fa ? ' clef=bass' : alto ? ' clef=alto' : '') + '\n' + (fa ? LETRAS_F : LETRAS)[q.i] + ' |]', { staffwidth: 120, scale: 1.3 });
      $('#ouve').onclick = function () { var vz = voz(); SOM.parar(); SOM.tocar(vz, fa ? MIDI_F[q.i] : alto ? MIDI_L[q.i] : MIDI_L[q.i] + TRANS_SOA[vz], 2); };
      $$('.opts button').forEach(function (b) { b.onclick = function () { resp(b.dataset.o === q.certo, b.dataset.o, q.certo, 'ler'); }; });
    } else {
      var base = { violino: 60, alto: 55, tenor: 48, piano: 60, viola: 55, guitarra: 57 }[voz()];
      if (!q || q.modo !== 'ouvido') q = TR.q = { modo: 'ouvido', root: base + rnd(8), it: INTERV[rnd(INTERV.length)], resp: null };
      h += '<p class="par">Ouve as duas notas. Qual é o salto (intervalo) de subida?</p><button class="btn full" id="ouve">Ouvir</button><div class="opts">' + INTERV.map(function (o) { return '<button data-o="' + o.n + '">' + o.n + '</button>'; }).join('') + '</div><p class="fb" id="fb" hidden></p><button class="btn ghost full" id="seg">Outro intervalo</button></div>';
      view.innerHTML = h; ligaTreino();
      var toca = function () { SOM.sequencia(voz(), [{ m: q.root, d: 1.1 }, { m: q.root + q.it.s, d: 1.6 }]); };
      $('#ouve').onclick = toca;
      $$('.opts button').forEach(function (b) { b.onclick = function () { resp(b.dataset.o === q.it.n, b.dataset.o, q.it.n, 'ouvido'); }; });
    }
    function resp(ok, esc_, certo, tipo) {
      if (q.resp !== null) return; q.resp = esc_; TR.tot++; if (ok) TR.ac++; ST.treino(tipo, ok);
      $$('.opts button').forEach(function (b) { b.classList.toggle('certo', b.dataset.o === certo); b.classList.toggle('errado', b.dataset.o === esc_ && !ok); });
      var fb = $('#fb'); fb.hidden = false; fb.innerHTML = ok ? '<b>Certo!</b>' : '<b>Ainda não.</b> Era ' + certo + '.';
      if (tipo === 'ouvido' && q) SOM.sequencia(voz(), [{ m: q.root, d: 1.1 }, { m: q.root + q.it.s, d: 1.6 }]);
    }
  }
  function ligaTreino() {
    $$('[data-clave]').forEach(function (b) { b.onclick = function () { TR.clave = b.dataset.clave; TR.q = null; pgTreino(); }; });
    $$('[data-modo]').forEach(function (b) { b.onclick = function () { TR.modo = b.dataset.modo; TR.q = null; pgTreino(); }; });
    $$('[data-ti]').forEach(function (b) { b.onclick = function () { var k = b.dataset.ti; if (k === 'alto' || k === 'tenor') { setInst('saxofone'); setSax(k); } else setInst(k); T.lock = -1; TR.q = null; pgTreino(); }; });
    $('#seg').onclick = function () { TR.q = null; pgTreino(); };
  }

  // ---------- perfil ----------
  function pgPerfil() {
    var p = ST.atual(), ps = ST.perfis(), h = '<div class="stack"><div><span class="kicker">Perfil</span><h1>' + (window.Nuvem && window.Nuvem.sb ? 'O meu perfil' : (p ? esc(p.nome) : 'Cria o teu perfil')) + '</h1></div>';
    if (p) {
      var f = Object.keys(p.feitas).length, ms = Object.keys(p.musicas).length, tl = p.treino.ler || { ok: 0, total: 0 }, to = p.treino.ouvido || { ok: 0, total: 0 };
      h += '<div class="grid2"><div class="card stat"><b>' + ST.minutosHoje() + '</b><span>min hoje</span></div><div class="card stat"><b>' + ST.minutosSemana() + '</b><span>min na semana</span></div>' +
        '<div class="card stat"><b>' + ST.sequencia() + '</b><span>dias seguidos</span></div><div class="card stat"><b>' + ST.minutosTotal() + '</b><span>min no total</span></div>' +
        '<div class="card stat"><b>' + f + '</b><span>lições feitas</span></div><div class="card stat"><b>' + ms + '</b><span>músicas que sei</span></div></div>' +
        (window.NDO_CERT ? window.NDO_CERT.bloco(p) : '') +
        '<div id="esc-cartoes"></div>' +
        '<div id="seg-2fa"></div>' +
        '<div id="cor-cartoes"></div>' +
        (window.NDO_TURMAS ? window.NDO_TURMAS.cartao() : '') +
        (window.NDO_MATERIAL_PG ? window.NDO_MATERIAL_PG.cartao() : '') +
        (window.NDO_GRAV ? window.NDO_GRAV.cartao() : '') +
        '<a class="card" href="#externa" style="text-decoration:none;color:inherit"><h3>Partitura minha (PDF ou foto)</h3><span class="muted">Abre uma partitura tua para estudar. Fica só no teu aparelho.</span></a>' +
        '<div class="card"><h3>Treino</h3><span class="muted">Ler notas: ' + tl.ok + ' de ' + tl.total + ' · Ouvido: ' + to.ok + ' de ' + to.total + '</span></div>' +
        '<div class="card"><h3>Estudei hoje</h3><span class="muted">Acrescenta o tempo que praticaste com o instrumento.</span><div class="row"><button class="btn ghost" data-min="5">+5 min</button><button class="btn ghost" data-min="10">+10</button><button class="btn ghost" data-min="15">+15</button><button class="btn ghost" data-min="-5">−5</button></div></div>';
    }
    var nuvem = !!(window.Nuvem && window.Nuvem.sb);
    if (!nuvem && (ps.length > 1 || (ps.length === 1 && !p))) h += '<div class="card"><h3>Perfis neste aparelho</h3>' + ps.map(function (x) { return '<button class="btn ' + (p && x.id === p.id ? '' : 'ghost') + ' full" data-perfil="' + x.id + '">' + esc(x.nome) + ' · ' + INST[x.inst].nome + '</button>'; }).join('') + '</div>';
    if (!nuvem) h += '<div class="card"><h3>' + (ps.length ? 'Novo perfil' : 'Criar perfil') + '</h3><label class="small" for="pn">O teu nome</label><input id="pn" class="inp" autocomplete="off" maxlength="40">' +
      '<div class="seg" id="pi"><button data-pinst="violino" aria-pressed="true">Violino</button><button data-pinst="saxofone" aria-pressed="false">Saxofone</button><button data-pinst="piano" aria-pressed="false">Piano</button><button data-pinst="viola" aria-pressed="false">Viola</button><button data-pinst="guitarra" aria-pressed="false">Guitarra port.</button><button data-pinst="bateria" aria-pressed="false">Bateria</button></div>' +
      '<div class="seg sm" id="ps" hidden><button data-psax="alto" aria-pressed="false">Alto</button><button data-psax="tenor" aria-pressed="true">Tenor</button></div>' +
      '<button class="btn full" id="cria">Criar perfil</button></div>';
    if (p && !nuvem) h += '<div class="card"><h3>Guardar e passar para outro aparelho</h3><span class="muted small">O progresso fica só neste telemóvel. Copia este texto para o guardares, e cola-o noutro aparelho.</span><textarea class="inp" id="exp" rows="3" readonly></textarea><button class="btn ghost full" id="copia">Copiar</button><textarea class="inp" id="imp" rows="3" placeholder="Cola aqui para importar"></textarea><button class="btn ghost full" id="importa">Importar</button><p class="fb" id="msg" hidden></p>' +
      '<button class="btn ghost full" id="apaga" style="color:#7A2A0C;border-color:#7A2A0C">Apagar este perfil</button></div>';
    h += '</div>'; view.innerHTML = h;
    if (window.NDO_2FA && document.getElementById('seg-2fa')) window.NDO_2FA.cartao(document.getElementById('seg-2fa'));
    if (window.NDO_CORREIO && document.getElementById('cor-cartoes')) window.NDO_CORREIO.cartoes(document.getElementById('cor-cartoes'));
    if (window.NDO_ESCOLA && document.getElementById('esc-cartoes')) window.NDO_ESCOLA.cartoes(document.getElementById('esc-cartoes'));
    if (window.NDO_CONTA) window.NDO_CONTA(view.firstChild);
    var inst = 'violino', sax = 'tenor';
    $$('[data-pinst]').forEach(function (b) { b.onclick = function () { inst = b.dataset.pinst; $$('[data-pinst]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); $('#ps').hidden = inst !== 'saxofone'; }; });
    $$('[data-psax]').forEach(function (b) { b.onclick = function () { sax = b.dataset.psax; $$('[data-psax]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }; });
    if ($('#cria')) $('#cria').onclick = function () { var n = $('#pn').value.trim(); if (!n) { $('#pn').focus(); return; } ST.criar(n, inst, sax, 1); sync(); pgPerfil(); };
    $$('[data-perfil]').forEach(function (b) { b.onclick = function () { ST.escolher(b.dataset.perfil); sync(); pgPerfil(); }; });
    $$('[data-min]').forEach(function (b) { b.onclick = function () { ST.praticar(+b.dataset.min); pgPerfil(); }; });
    if (p && $('#exp')) {
      $('#exp').value = ST.exportar();
      $('#copia').onclick = function () { var e = $('#exp'); e.select(); try { document.execCommand('copy'); } catch (x) {} if (navigator.clipboard) navigator.clipboard.writeText(e.value).catch(function () {}); var m = $('#msg'); m.hidden = false; m.textContent = 'Copiado.'; };
      $('#importa').onclick = function () { var ok = ST.importar($('#imp').value.trim()), m = $('#msg'); m.hidden = false; if (ok) { sync(); pgPerfil(); } else m.textContent = 'Esse texto não é válido.'; };
      if ($('#apaga')) $('#apaga').onclick = function () { if (confirm('Apagar o perfil de ' + p.nome + '? Não dá para desfazer.')) { ST.apagar(p.id); sync(); pgPerfil(); } };
    }
  }

  // ---------- sobre ----------
  function pgSobre() {
    view.innerHTML = '<div class="stack"><a class="back" href="#home">‹ Início</a><div><span class="kicker">Sobre</span><h1>Saxovyon</h1></div>' +
      '<p class="par">Um site gratuito para aprender piano, viola, guitarra portuguesa, violino, bateria e saxofone, do zero.</p>' +
      '<div class="card"><h3>Créditos</h3><p class="small" style="margin:0"><b>Sons:</b> amostras FluidR3_GM de Frank Wen, licença Creative Commons Atribuição 3.0 (CC BY 3.0), em formato mp3 do projeto midi-js-soundfonts.</p><p class="small" style="margin:0"><b>Partituras:</b> abcjs, licença MIT.</p><p class="small" style="margin:0"><b>Músicas:</b> melodias tradicionais e de domínio público.</p></div>' +
      '<p class="muted small">Um site não substitui um professor. Para chegar ao nível profissional, as aulas presenciais e muitas horas de prática são essenciais.</p></div>';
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
  function pgNaoExiste() {
    if (document.readyState !== 'complete') { view.innerHTML = '<div class="stack" style="text-align:center;padding-top:60px"><p class="muted">A carregar…</p></div>'; window.addEventListener('load', function () { setTimeout(route, 50); }, { once: true }); return; }
    view.innerHTML = '<div class="stack" style="text-align:center;padding-top:30px"><span class="kicker">Erro 404</span><h1>Página não encontrada</h1><p class="muted">O endereço que abriste não existe ou já não está neste site.</p><a class="btn full" href="#home">Ir para o início</a><a class="btn ghost full" href="#learn">Ver as lições</a></div>';
  }
  // ligação que vem do email (recuperar palavra-passe): o hash traz o token ou um erro
  function pgLigacaoConta(h) {
    var erro = /(^|&)error/.test(h), N = window.Nuvem;
    function falha() { view.innerHTML = '<div class="stack" style="text-align:center;padding-top:30px"><span class="kicker">Conta</span><h1>Esta ligação já não serve</h1><p class="muted">Terminou o tempo ou já foi usada. Pede uma nova em "Entrar", opção "Esqueci a palavra-passe", e abre o email logo a seguir.</p><a class="btn full" href="#entrar">Pedir nova ligação</a></div>'; }
    if (erro) { falha(); return; }
    var at = (h.match(/access_token=([^&]+)/) || [])[1], rt = (h.match(/refresh_token=([^&]+)/) || [])[1];
    if (at && rt && N && N.sb) {
      view.innerHTML = '<div class="stack" style="text-align:center;padding-top:60px"><p class="muted">A confirmar o teu pedido…</p></div>';
      N.sb.auth.setSession({ access_token: at, refresh_token: rt }).then(function (r) { if (r && r.error) falha(); else { try { history.replaceState(null, '', '#nova-senha'); } catch (e) { location.hash = '#nova-senha'; } route(); } }, falha);
      return;
    }
    view.innerHTML = '<div class="stack" style="text-align:center;padding-top:60px"><p class="muted">A confirmar o teu pedido…</p></div>';
    var t0 = Date.now(), iv = setInterval(function () {
      if (location.hash.replace(/^#/, '') !== h) { clearInterval(iv); return; }
      if (N && N.dentro && N.dentro()) { clearInterval(iv); location.hash = '#nova-senha'; return; }
      if (Date.now() - t0 > 6000) { clearInterval(iv); falha(); }
    }, 300);
  }
  function route() {
    pararMic(); pararMetro();
    try { PT.parar(); SOM.parar(); } catch (e) {}
    sync();
    var vista = false; try { vista = !!sessionStorage.getItem('capa'); } catch (e) {}
    if (!location.hash && !vista) { pgCapa(); window.scrollTo(0, 0); return; }
    document.body.classList.remove('com-capa');
    var h = (location.hash || '#home').replace(/^#/, ''), p = h.split('/');
    if (p[0] === 'mestres') { location.replace('#biblioteca'); return; }
    if (/(^|[#&?])(access_token=|error=|error_code=|error_description=)/.test(h) || /^nova-senha[#&]/.test(h)) { pgLigacaoConta(h); return; }
    document.body.setAttribute('data-rota', p[0]);
    var nav = { tuner: 'tuner', learn: 'learn', lesson: 'learn', train: 'learn', songs: 'songs', song: 'songs', profile: 'profile' }[p[0]];
    if (nav === undefined && window.NDO_NAV && window.NDO_NAV[p[0]] !== undefined) nav = window.NDO_NAV[p[0]];
    if (nav === undefined) nav = p[0] === 'metro' ? '' : 'home';
    $$('#nav a').forEach(function (a) { if (a.dataset.n === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (S.inst === 'bateria' && window.NDO_BAT && /^(obras|obra|biblioteca|compositor|colecoes|colecao)$/.test(p[0])) { view.innerHTML = '<div class="stack"><div><span class="kicker">Bateria</span><h1>Música para bateria</h1></div>' + window.NDO_BAT.aviso() + '</div>'; window.scrollTo(0, 0); return; }
    if (S.inst === 'bateria' && window.NDO_BAT && p[0] === 'train') { view.innerHTML = '<div class="stack"><div><span class="kicker">Treino</span><h1>Ouvir ritmos</h1></div>' + segInst() + window.NDO_BAT.treino() + '</div>'; ligaSeg(); window.scrollTo(0, 0); return; }
    if (window.NDO_ROTAS && window.NDO_ROTAS[p[0]]) window.NDO_ROTAS[p[0]](p);
    else if (p[0] === 'tuner') pgAfinador();
    else if (p[0] === 'learn') pgAprender();
    else if (p[0] === 'lesson') pgLicao(p[1]);
    else if (p[0] === 'songs') pgMusicas();
    else if (p[0] === 'song') pgMusica(p[1]);
    else if (p[0] === 'train') pgTreino();
    else if (p[0] === 'profile') pgPerfil();
    else if (p[0] === 'about') pgSobre();
    else if (p[0] === 'metro') pgRitmo();
    else if (!h || h === 'home' || p[0] === 'home') pgInicio();
    else pgNaoExiste();
    var at = document.querySelector('#nav a[aria-current=page]'); if (at && at.scrollIntoView) { try { at.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('pagehide', function () { pararMic(); pararMetro(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { pararMic(); pararMetro(); var m = $('#mic'); if (m) botaoMic(); } });
  if (!ST.atual() && window.Nuvem && window.Nuvem.sb) { ST.criar('Visitante', 'violino', 'tenor', 1); }
  window.__app = { S: S, route: route };
  window.NDO = { S: function () { return S; }, setInst: function (k) { setInst(k); T.lock = -1; }, setSax: function (k) { setSax(k); }, simCelula: simCelula, simRender: simRender, view: view, $: $, $$: $$, esc: esc, voz: voz, route: route };
  route();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(function () {});
})();

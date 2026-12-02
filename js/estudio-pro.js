/* Estúdio completo: teclado de notas, gravação multipista, mistura, exportação (WAV, MIDI, PDF) e vídeo clipe. */
(function () {
  'use strict';
  var AC = null, TR = [], REC = null, VIVO = null, STREAM = null, ID = 0, ANA = null;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function ctx() { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; }
  function baixa(blob, nome) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
  function limpoNome(t) { return (String(t || 'musica').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'musica'); }

  // ---------- áudio ----------
  function wav(buf) {
    var n = buf.length, ch = Math.min(2, buf.numberOfChannels), sr = buf.sampleRate, o = new DataView(new ArrayBuffer(44 + n * ch * 2));
    function s(p, t) { for (var i = 0; i < t.length; i++) o.setUint8(p + i, t.charCodeAt(i)); }
    s(0, 'RIFF'); o.setUint32(4, 36 + n * ch * 2, true); s(8, 'WAVEfmt '); o.setUint32(16, 16, true); o.setUint16(20, 1, true); o.setUint16(22, ch, true); o.setUint32(24, sr, true); o.setUint32(28, sr * ch * 2, true); o.setUint16(32, ch * 2, true); o.setUint16(34, 16, true); s(36, 'data'); o.setUint32(40, n * ch * 2, true);
    var d = []; for (var c = 0; c < ch; c++) d.push(buf.getChannelData(c)); var p = 44;
    for (var i = 0; i < n; i++) for (c = 0; c < ch; c++) { var v = Math.max(-1, Math.min(1, d[c][i])); o.setInt16(p, v < 0 ? v * 0x8000 : v * 0x7fff, true); p += 2; }
    return new Blob([o], { type: 'audio/wav' });
  }
  function carrega(src) { return new Promise(function (ok, no) { if (window.lamejs) return ok(); var e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no; document.head.appendChild(e); }); }
  async function mp3(buf) {
    await carrega("js/lame.min.js?v=166"); var ch = Math.min(2, buf.numberOfChannels), enc = new lamejs.Mp3Encoder(ch, buf.sampleRate, 160), out = [], n = buf.length;
    function pcm(a) { var r = new Int16Array(a.length); for (var i = 0; i < a.length; i++) { var v = Math.max(-1, Math.min(1, a[i])); r[i] = v < 0 ? v * 0x8000 : v * 0x7fff; } return r; }
    var L = pcm(buf.getChannelData(0)), R = ch > 1 ? pcm(buf.getChannelData(1)) : null;
    for (var i = 0, k = 0; i < n; i += 1152, k++) { var a = enc.encodeBuffer(L.subarray(i, i + 1152), R ? R.subarray(i, i + 1152) : undefined); if (a.length) out.push(new Uint8Array(a)); if (k % 60 === 0) await new Promise(function (r) { setTimeout(r, 0); }); }
    var f = enc.flush(); if (f.length) out.push(new Uint8Array(f)); return new Blob(out, { type: 'audio/mpeg' });
  }
  function impulso(c, seg) { var n = Math.floor(c.sampleRate * seg), b = c.createBuffer(2, n, c.sampleRate); for (var k = 0; k < 2; k++) { var d = b.getChannelData(k); for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.4); } return b; }
  function algumSolo() { return TR.some(function (t) { return t.solo; }); }
  function duracao() { return TR.reduce(function (m, t) { return Math.max(m, t.buf.duration - t.atraso / 1000); }, 0); }
  // Liga as pistas a "saida" a partir de "quando". Devolve as fontes.
  function liga(c, saida, quando, rev) {
    var master = c.createGain(), conv = c.createConvolver(), rg = c.createGain(); conv.buffer = impulso(c, 2.2); rg.gain.value = 1; conv.connect(rg); rg.connect(master); master.connect(saida);
    var srcs = [], solo = algumSolo();
    TR.forEach(function (t) {
      if (t.mudo || (solo && !t.solo)) return;
      var s = c.createBufferSource(); s.buffer = t.buf; var g = c.createGain(); g.gain.value = t.vol;
      var p = c.createStereoPanner ? c.createStereoPanner() : null; if (p) p.pan.value = t.pan;
      var sr = c.createGain(); sr.gain.value = (t.rev / 100) * 0.9;
      s.connect(g); if (p) { g.connect(p); p.connect(master); p.connect(sr); } else { g.connect(master); g.connect(sr); } sr.connect(conv);
      var off = Math.max(0, t.atraso / 1000); s.start(quando, off); srcs.push(s);
    });
    return srcs;
  }
  function toca() {
    para(); if (!TR.length) return; var c = ctx(); ANA = c.createAnalyser(); ANA.fftSize = 256; ANA.connect(c.destination);
    var srcs = liga(c, ANA, c.currentTime + 0.08); VIVO = { srcs: srcs, t0: c.currentTime + 0.08 }; if (srcs[0]) srcs.sort(function (a, b) { return b.buffer.duration - a.buffer.duration; })[0].onended = function () { if (VIVO) { VIVO = null; marca(); } };
    marca();
  }
  function para() { if (VIVO) { VIVO.srcs.forEach(function (s) { try { s.onended = null; s.stop(); } catch (e) {} }); VIVO = null; } marca(); }
  function marca() { var b = $('#sp-play'); if (b) b.textContent = VIVO ? 'Parar' : 'Ouvir tudo'; }
  async function mistura() {
    var d = duracao(); if (!d) return null; var sr = 44100, oc = new OfflineAudioContext(2, Math.ceil((d + 2.5) * sr), sr);
    liga(oc, oc.destination, 0); return await oc.startRendering();
  }
  function decodifica(ab) { var c = ctx(); return new Promise(function (ok, no) { c.decodeAudioData(ab, ok, no); }); }

  // ---------- partitura para áudio / MIDI / PDF ----------
  function abcAtual(ed) { return ed.value; }
  async function partituraAudio(ed, voz) {
    if (!window.ABCJS || !ABCJS.synth) throw new Error('O motor de som ainda não carregou.');
    var tmp = document.createElement('div'); tmp.style.display = 'none'; document.body.appendChild(tmp);
    var vo = ABCJS.renderAbc(tmp, ed.value)[0]; tmp.remove(); if (!vo) throw new Error('A partitura tem erros.');
    var c = ctx(), sy = new ABCJS.synth.CreateSynth(); await sy.init({ audioContext: c, visualObj: vo }); await sy.prime(); return sy.getAudioBuffer();
  }
  function midi(ed) {
    var tmp = document.createElement('div'); tmp.style.display = 'none'; document.body.appendChild(tmp);
    var vo = ABCJS.renderAbc(tmp, ed.value)[0]; tmp.remove(); var m = ABCJS.synth.getMidiFile(vo, { midiOutputType: 'binary' });
    return new Blob([new Uint8Array(m[0] || m)], { type: 'audio/midi' });
  }
  function pdf(ed) {
    var svg = $('#pv'); if (!svg) return; var tit = (ed.value.match(/^T:(.*)$/m) || [])[1] || 'Partitura';
    var w = window.open('', '_blank'); if (!w) { alert('Permite as janelas pop-up para imprimir.'); return; }
    w.document.write('<!doctype html><title>' + esc(tit) + '</title><style>body{margin:16mm;font-family:Georgia,serif}svg{max-width:100%;height:auto}@page{size:A4;margin:12mm}</style>' + svg.innerHTML + '<p style="font:10px sans-serif;color:#777;margin-top:12mm">Criado no Estúdio Saxovyon · saxovyon.com</p>');
    w.document.close(); setTimeout(function () { w.focus(); w.print(); }, 500);
  }

  // ---------- interface ----------
  function init(view, ed, redesenha) {
    var st = $('.stack', view); if (!st || $('#est-tabs', view)) return; var cab = st.firstElementChild;
    var comp = document.createElement('div'); comp.id = 'est-comp'; comp.className = 'stack';
    while (cab.nextSibling) comp.appendChild(cab.nextSibling);
    var tabs = document.createElement('div'); tabs.id = 'est-tabs'; tabs.className = 'seg sm four'; tabs.setAttribute('role', 'tablist');
    tabs.innerHTML = '<button data-t="comp" aria-pressed="true">Compor</button><button data-t="grav" aria-pressed="false">Gravar</button><button data-t="vid" aria-pressed="false">Vídeo clipe</button><button data-t="exp" aria-pressed="false">Exportar</button>';
    var grav = document.createElement('div'); grav.id = 'est-grav'; grav.className = 'stack'; grav.hidden = true;
    var vid = document.createElement('div'); vid.id = 'est-vid'; vid.className = 'stack'; vid.hidden = true;
    var exp = document.createElement('div'); exp.id = 'est-exp'; exp.className = 'stack'; exp.hidden = true;
    st.appendChild(tabs); st.appendChild(comp); st.appendChild(grav); st.appendChild(vid); st.appendChild(exp);
    var P = { comp: comp, grav: grav, vid: vid, exp: exp };
    tabs.onclick = function (e) { var b = e.target.closest('button[data-t]'); if (!b) return; $$('button', tabs).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); Object.keys(P).forEach(function (k) { P[k].hidden = k !== b.dataset.t; }); if (b.dataset.t !== 'grav') para(); };
    teclado(comp, ed, redesenha); gravar(grav, ed, redesenha); video(vid, ed); exportar(exp, ed);
  }

  // Teclado de notas: escreve ABC por ti.
  function teclado(box, ed, redesenha) {
    var d = document.createElement('details'); d.className = 'curso'; d.open = true;
    var dur = 1, ponto = false, oit = 0, alt = '';
    d.innerHTML = '<summary><b>Teclado de notas (sem escrever ABC)</b></summary><p class="small muted">Escolhe a duração e carrega nas notas: elas entram na pauta. Para quem sabe ABC, o texto continua a poder ser editado em baixo.</p>' +
      '<div class="seg sm" id="kd" role="group" aria-label="Duração"><button data-d="4">Semibreve</button><button data-d="2">Mínima</button><button data-d="1" aria-pressed="true">Semínima</button><button data-d="0.5">Colcheia</button><button data-d="0.25">Semicolcheia</button></div>' +
      '<div class="row" style="flex-wrap:wrap;gap:6px;margin:8px 0"><button class="btn g sm" id="kp" aria-pressed="false">Ponto (+½)</button><button class="btn g sm" id="ks" aria-pressed="false">♯ Sustenido</button><button class="btn g sm" id="kb" aria-pressed="false">♭ Bemol</button><button class="btn g sm" id="ko-">Oitava −</button><button class="btn g sm" id="ko+">Oitava +</button><span class="small muted" id="kot">Oitava: média</span></div>' +
      '<div class="row" style="flex-wrap:wrap;gap:6px" id="kn">' + ['C|Dó', 'D|Ré', 'E|Mi', 'F|Fá', 'G|Sol', 'A|Lá', 'B|Si'].map(function (n) { var p = n.split('|'); return '<button class="btn sm" data-n="' + p[0] + '">' + p[1] + '</button>'; }).join('') + '<button class="btn g sm" data-n="z">Pausa</button><button class="btn g sm" data-n="|">Compasso |</button><button class="btn g sm" id="kd-">Apagar última</button></div>';
    box.insertBefore(d, box.firstChild);
    function Lbase() { var m = (ed.value.match(/^L:\s*(\d+)\/(\d+)/m) || [0, 1, 8]); return (+m[1]) / (+m[2]) * 4; } // em semínimas
    function mult(q) { var r = q / Lbase(), nu = Math.round(r * 16), de = 16, g = function (a, b) { return b ? g(b, a % b) : a; }, k = g(nu, de); nu /= k; de /= k; return nu === 1 && de === 1 ? '' : (de === 1 ? String(nu) : (nu === 1 ? '/' + de : nu + '/' + de)); }
    function nota(n) {
      var q = dur * (ponto ? 1.5 : 1), m = mult(q);
      if (n === '|') return ' | '; if (n === 'z') return 'z' + m + ' ';
      var s = n; if (oit > 0) { s = n.toLowerCase(); for (var i = 1; i < oit; i++) s += "'"; } else if (oit < 0) { s = n; for (var j = 0; j < -oit; j++) s += ','; }
      return alt + s + m + ' ';
    }
    function poe(t) {
      var v = ed.value.replace(/\s+$/, ''); var m = v.match(/(\|\]\s*)$/); if (m) v = v.slice(0, v.length - m[1].length).replace(/\s+$/, '');
      ed.value = v + (/\n/.test(v.slice(-1)) ? '' : (/^[A-Za-z]:/.test(v.split('\n').pop()) ? '\n' : ' ')) + t.trim() + ' |]\n'; ed.dispatchEvent(new Event('input')); redesenha && redesenha();
    }
    d.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.d) { dur = +b.dataset.d; $$('#kd button', d).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }
      else if (b.id === 'kp') { ponto = !ponto; b.setAttribute('aria-pressed', String(ponto)); }
      else if (b.id === 'ks') { alt = alt === '^' ? '' : '^'; b.setAttribute('aria-pressed', String(alt === '^')); $('#kb', d).setAttribute('aria-pressed', 'false'); }
      else if (b.id === 'kb') { alt = alt === '_' ? '' : '_'; b.setAttribute('aria-pressed', String(alt === '_')); $('#ks', d).setAttribute('aria-pressed', 'false'); }
      else if (b.id === 'ko-' || b.id === 'ko+') { oit = Math.max(-1, Math.min(2, oit + (b.id === 'ko+' ? 1 : -1))); $('#kot', d).textContent = 'Oitava: ' + (oit < 0 ? 'grave' : oit === 0 ? 'média' : oit === 1 ? 'aguda' : 'muito aguda'); }
      else if (b.id === 'kd-') { var v = ed.value.replace(/\s*\|\]\s*$/, '').replace(/\s+$/, ''); v = v.replace(/\s*[^\s|]+$/, function (x) { return /^[A-Za-z]:/.test(x.trim()) ? x : ''; }); ed.value = v + ' |]\n'; ed.dispatchEvent(new Event('input')); }
      else if (b.dataset.n) { poe(nota(b.dataset.n)); if (alt) { alt = ''; $('#ks', d).setAttribute('aria-pressed', 'false'); $('#kb', d).setAttribute('aria-pressed', 'false'); } }
    };
  }

  // Gravação multipista.
  function gravar(box, ed, redesenha) {
    box.innerHTML = '<div class="card"><h3>Gravar</h3><p class="small muted">Põe auscultadores para não gravares o som do altifalante. Cada gravação fica numa pista; depois misturas, ouves tudo junto e exportas em WAV. As pistas ficam neste dispositivo enquanto a página estiver aberta, por isso exporta antes de sair.</p>' +
      '<div class="row" style="flex-wrap:wrap;gap:8px;align-items:end"><label class="small">Andamento (BPM)<br><input id="sg-bpm" class="inp" type="number" min="40" max="220" value="90" style="width:90px"></label><label class="small"><input type="checkbox" id="sg-met" checked> Metrónomo</label><label class="small"><input type="checkbox" id="sg-ent" checked> Contagem de 4 tempos</label></div>' +
      '<div class="row" style="flex-wrap:wrap;gap:8px;margin-top:10px"><button class="btn" id="sg-rec">● Gravar nova pista</button><button class="btn g" id="sp-play">Ouvir tudo</button><button class="btn g" id="sg-part">Adicionar a partitura como pista</button><label class="btn g" for="sg-file" style="cursor:pointer">Importar áudio</label><input type="file" id="sg-file" accept="audio/*" hidden></div>' +
      '<canvas id="sg-vu" width="600" height="40" style="width:100%;max-width:600px;height:40px;background:#0d0a05;border-radius:8px;margin-top:10px" aria-hidden="true"></canvas><p class="small" id="sg-msg" aria-live="polite"></p></div>' +
      '<div id="sg-lista"></div>';
    function msg(t) { $('#sg-msg', box).textContent = t || ''; }
    function lista() {
      var L = $('#sg-lista', box); if (!TR.length) { L.innerHTML = '<div class="soon">Ainda não há pistas. Carrega em “Gravar nova pista”.</div>'; return; }
      L.innerHTML = TR.map(function (t) {
        return '<div class="card" data-id="' + t.id + '"><div class="row" style="justify-content:space-between;align-items:center"><b contenteditable="true" data-nome>' + esc(t.nome) + '</b><span class="small muted">' + t.buf.duration.toFixed(1) + ' s</span></div>' +
          '<div class="row" style="flex-wrap:wrap;gap:10px;align-items:center;margin-top:6px"><label class="small">Volume<br><input type="range" data-k="vol" min="0" max="1.5" step="0.05" value="' + t.vol + '"></label><label class="small">Balanço<br><input type="range" data-k="pan" min="-1" max="1" step="0.1" value="' + t.pan + '"></label><label class="small">Reverb<br><input type="range" data-k="rev" min="0" max="100" step="5" value="' + t.rev + '"></label><label class="small">Atraso (ms)<br><input type="range" data-k="atraso" min="0" max="400" step="10" value="' + t.atraso + '"></label></div>' +
          '<div class="row" style="flex-wrap:wrap;gap:6px;margin-top:6px"><button class="btn g sm" data-a="mudo" aria-pressed="' + t.mudo + '">Silêncio</button><button class="btn g sm" data-a="solo" aria-pressed="' + t.solo + '">Só esta</button><button class="btn g sm" data-a="wav">WAV</button><button class="btn g sm" data-a="mp3">MP3</button><button class="btn g sm" data-a="del">Apagar</button></div></div>';
      }).join('');
    }
    var L = $('#sg-lista', box);
    L.oninput = function (e) { var c = e.target.closest('[data-id]'); if (!c) return; var t = TR.filter(function (x) { return x.id === +c.dataset.id; })[0]; if (!t) return; if (e.target.dataset.k) t[e.target.dataset.k] = +e.target.value; if (e.target.hasAttribute('data-nome')) t.nome = e.target.textContent; };
    L.onclick = function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return; var c = b.closest('[data-id]'), t = TR.filter(function (x) { return x.id === +c.dataset.id; })[0]; if (!t) return;
      if (b.dataset.a === 'mudo') t.mudo = !t.mudo; else if (b.dataset.a === 'solo') t.solo = !t.solo;
      else if (b.dataset.a === 'wav') { baixa(wav(t.buf), limpoNome(t.nome) + '.wav'); return; }
      else if (b.dataset.a === 'mp3') { msg('A criar o MP3…'); mp3(t.buf).then(function (bl) { baixa(bl, limpoNome(t.nome) + '.mp3'); msg('MP3 descarregado.'); }).catch(function () { msg('Não foi possível criar o MP3.'); }); return; }
      else if (b.dataset.a === 'del') { if (!confirm('Apagar a pista "' + t.nome + '"?')) return; TR = TR.filter(function (x) { return x !== t; }); }
      lista();
    };
    function nova(buf, nome) { TR.push({ id: ++ID, nome: nome, buf: buf, vol: 1, pan: 0, rev: 0, atraso: 0, mudo: false, solo: false }); lista(); }
    $('#sp-play', box).onclick = function () { if (VIVO) para(); else if (!TR.length) msg('Grava ou importa uma pista primeiro.'); else toca(); };
    $('#sg-file', box).onchange = async function (e) { var f = e.target.files[0]; if (!f) return; msg('A abrir o áudio…'); try { nova(await decodifica(await f.arrayBuffer()), f.name.replace(/\.[^.]+$/, '')); msg('Pista adicionada.'); } catch (x) { msg('Não consegui abrir esse ficheiro de áudio.'); } e.target.value = ''; };
    $('#sg-part', box).onclick = async function () { msg('A criar o som da partitura…'); try { nova(await partituraAudio(ed), 'Partitura'); msg('Pista da partitura adicionada.'); } catch (x) { msg(x.message || 'Não foi possível.'); } };
    function vu() { var cv = $('#sg-vu', box); if (!cv) return; var g = cv.getContext('2d'); g.fillStyle = '#0d0a05'; g.fillRect(0, 0, cv.width, cv.height); if (ANA && (VIVO || REC)) { var d = new Uint8Array(ANA.frequencyBinCount); ANA.getByteFrequencyData(d); g.fillStyle = '#D4A52A'; for (var i = 0; i < 60; i++) { var h = d[i] / 255 * cv.height; g.fillRect(i * 10, cv.height - h, 7, h); } } if (cv.isConnected) requestAnimationFrame(vu); }
    vu();
    $('#sg-rec', box).onclick = async function () {
      var b = this;
      if (REC) { REC.rec.stop(); return; }
      try {
        if (!STREAM) STREAM = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      } catch (e) { msg('Não foi possível usar o microfone. Permite o acesso ao microfone no browser.'); return; }
      var c = ctx(), bpm = Math.max(40, Math.min(220, +$('#sg-bpm', box).value || 90)), beat = 60 / bpm, ent = $('#sg-ent', box).checked ? 4 : 0, met = $('#sg-met', box).checked;
      var t0 = c.currentTime + 0.15, ini = t0 + ent * beat;
      function clique(t, forte) { var o = c.createOscillator(), g = c.createGain(); o.frequency.value = forte ? 1500 : 1000; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.08); }
      for (var i = 0; i < ent; i++) clique(t0 + i * beat, i === 0);
      var chunks = [], mr = new MediaRecorder(STREAM); ANA = c.createAnalyser(); ANA.fftSize = 256; var fonte = c.createMediaStreamSource(STREAM); fonte.connect(ANA);
      REC = { rec: mr }; b.textContent = '■ Parar gravação'; msg(ent ? 'Contagem… prepara-te.' : 'A gravar…');
      mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      var tick = null, k = 0;
      mr.onstop = async function () {
        clearInterval(tick); try { fonte.disconnect(); } catch (e) {} para(); REC = null; b.textContent = '● Gravar nova pista'; msg('A processar…');
        try { var buf = await decodifica(await new Blob(chunks, { type: mr.mimeType }).arrayBuffer()); nova(buf, 'Gravação ' + (TR.length + 1)); msg('Pista gravada. Se estiver desfasada, aumenta o “Atraso”.'); } catch (e) { msg('A gravação falhou. Tenta outra vez.'); }
      };
      setTimeout(function () {
        if (!REC) return; mr.start(); msg('A gravar… carrega em Parar quando acabares.');
        if (TR.length) { var srcs = liga(c, c.destination, c.currentTime + 0.02); VIVO = { srcs: srcs }; }
        if (met) { k = 0; var prox = c.currentTime + 0.05; tick = setInterval(function () { while (prox < c.currentTime + 0.3) { clique(prox, k % 4 === 0); prox += beat; k++; } }, 100); }
      }, Math.max(0, (ini - c.currentTime) * 1000));
    };
    lista();
  }

  // Vídeo clipe.
  function video(box, ed) {
    box.innerHTML = '<div class="card"><h3>Vídeo clipe</h3><p class="small muted">Cria um vídeo com a tua música (as pistas do separador Gravar), título, letra a acompanhar e animação de som. Usa só música, imagens e letras que sejam tuas ou que tenhas autorização para usar. O vídeo é gerado neste dispositivo, em tempo real, e fica em WebM.</p>' +
      '<label class="small" for="vd-t">Título</label><input id="vd-t" class="inp" maxlength="80" placeholder="Nome da música">' +
      '<label class="small" for="vd-a">Autor</label><input id="vd-a" class="inp" maxlength="80" placeholder="O teu nome">' +
      '<label class="small" for="vd-l">Letra (uma linha por verso, opcional)</label><textarea id="vd-l" class="inp" rows="5" placeholder="Escreve aqui a letra"></textarea>' +
      '<div class="row" style="flex-wrap:wrap;gap:10px;margin-top:8px"><label class="small">Formato<br><select id="vd-f" class="inp"><option value="16x9">Horizontal 16:9 (YouTube)</option><option value="9x16">Vertical 9:16 (Reels, TikTok)</option><option value="1x1">Quadrado 1:1</option></select></label><label class="small">Ficheiro<br><select id="vd-x" class="inp"><option value="mp4">MP4 (recomendado)</option><option value="webm">WebM</option></select></label><label class="small">Estilo<br><select id="vd-e" class="inp"><option value="ouro">Ouro e preto</option><option value="azul">Azul noite</option><option value="claro">Claro</option></select></label><label class="small">Imagem de fundo (opcional)<br><input type="file" id="vd-i" accept="image/*"></label></div>' +
      '<div class="row" style="margin-top:10px;gap:8px"><button class="btn" id="vd-go">Criar vídeo</button><button class="btn g" id="vd-stop" hidden>Cancelar</button></div><p class="small" id="vd-m" aria-live="polite"></p><canvas id="vd-c" style="width:100%;max-width:560px;border-radius:10px;background:#0d0a05;display:none"></canvas><div id="vd-r"></div></div>';
    var img = null;
    $('#vd-i', box).onchange = function (e) { var f = e.target.files[0]; if (!f) { img = null; return; } var i = new Image(); i.onload = function () { img = i; }; i.src = URL.createObjectURL(f); };
    var parar = null;
    $('#vd-stop', box).onclick = function () { if (parar) parar(); };
    $('#vd-go', box).onclick = async function () {
      var m = $('#vd-m', box); if (!TR.length) { m.textContent = 'Primeiro grava, importa ou adiciona a partitura como pista, no separador Gravar.'; return; }
      if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) { m.textContent = 'Este browser não consegue criar vídeo. Usa o Chrome ou o Edge no computador.'; return; }
      var f = $('#vd-f', box).value, W = f === '16x9' ? 1280 : f === '9x16' ? 720 : 960, H = f === '16x9' ? 720 : f === '9x16' ? 1280 : 960, cv = $('#vd-c', box); cv.width = W; cv.height = H; cv.style.display = 'block';
      var est = { ouro: ['#0d0a05', '#D4A52A', '#F3E4B3'], azul: ['#0a1330', '#5aa0ff', '#dfe9ff'], claro: ['#f6efe0', '#8a5a0a', '#2a1c05'] }[$('#vd-e', box).value];
      var tit = $('#vd-t', box).value.trim() || 'Sem título', aut = $('#vd-a', box).value.trim(), ver = $('#vd-l', box).value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      var c = ctx(), dest = c.createMediaStreamDestination(), an = c.createAnalyser(); an.fftSize = 128; an.connect(dest); var mon = c.createGain(); mon.gain.value = 0; an.connect(mon); mon.connect(c.destination);
      var dur = duracao(), g = cv.getContext('2d'), t0 = c.currentTime + 0.3, srcs = liga(c, an, t0);
      var vs = cv.captureStream(30); dest.stream.getAudioTracks().forEach(function (t) { vs.addTrack(t); });
      var pref = $('#vd-x', box).value, lst = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4'], lw = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'], ord = pref === 'mp4' ? lst.concat(lw) : lw.concat(lst), mime = ord.filter(function (x) { return MediaRecorder.isTypeSupported(x); })[0] || '';
      var rec = new MediaRecorder(vs, mime ? { mimeType: mime, videoBitsPerSecond: 4000000 } : undefined), partes = [], fim = false, cancel = false;
      rec.ondataavailable = function (e) { if (e.data.size) partes.push(e.data); };
      rec.onstop = function () {
        $('#vd-stop', box).hidden = true; $('#vd-go', box).disabled = false; if (cancel) { m.textContent = 'Cancelado.'; return; }
        var tp = rec.mimeType || 'video/webm', blob = new Blob(partes, { type: tp }), url = URL.createObjectURL(blob), ext = /mp4/.test(tp) ? 'mp4' : 'webm';
        var avisoMp4 = (pref === 'mp4' && ext !== 'mp4') ? 'Este browser não grava MP4 diretamente: o vídeo ficou em WebM. Num computador com Chrome ou Edge recente (ou no iPhone/Safari) sai em MP4.' : ''; $('#vd-r', box).innerHTML = '<video controls playsinline src="' + url + '" style="width:100%;max-width:560px;border-radius:10px;margin-top:10px"></video><div class="row" style="margin-top:8px"><button class="btn" id="vd-dl">Descarregar vídeo (' + ext + ')</button></div>';
        $('#vd-dl', box).onclick = function () { baixa(blob, limpoNome(tit) + '.' + ext); }; m.textContent = 'Vídeo pronto. Vê a pré-visualização e descarrega.' + (avisoMp4 ? ' ' + avisoMp4 : '');
      };
      function quebra(t, x, y, w, lh) { var pal = t.split(' '), l = ''; for (var i = 0; i < pal.length; i++) { var te = l ? l + ' ' + pal[i] : pal[i]; if (g.measureText(te).width > w && l) { g.fillText(l, x, y); y += lh; l = pal[i]; } else l = te; } g.fillText(l, x, y); return y; }
      function quadro() {
        var t = Math.max(0, c.currentTime - t0), p = Math.min(1, t / dur);
        g.fillStyle = est[0]; g.fillRect(0, 0, W, H);
        if (img) { var r = Math.max(W / img.width, H / img.height), w = img.width * r, h = img.height * r; g.globalAlpha = 0.55; g.drawImage(img, (W - w) / 2, (H - h) / 2, w, h); g.globalAlpha = 1; var gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,.75)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
        var d = new Uint8Array(an.frequencyBinCount); an.getByteFrequencyData(d); var n = 48, bw = W / n; g.fillStyle = est[1]; g.globalAlpha = 0.85;
        for (var i = 0; i < n; i++) { var h2 = d[i % d.length] / 255 * H * 0.28; g.fillRect(i * bw + 3, H - 30 - h2, bw - 6, h2); } g.globalAlpha = 1;
        g.textAlign = 'center'; g.fillStyle = est[2]; g.font = 'bold ' + Math.round(W * 0.055) + 'px Georgia,serif'; var yy = quebra(tit, W / 2, H * 0.2, W * 0.86, W * 0.065);
        if (aut) { g.fillStyle = est[1]; g.font = Math.round(W * 0.026) + 'px sans-serif'; g.fillText(aut, W / 2, yy + W * 0.05); }
        if (ver.length) { var k = Math.min(ver.length - 1, Math.floor(p * ver.length)); g.font = 'bold ' + Math.round(W * 0.04) + 'px sans-serif'; g.fillStyle = est[2]; quebra(ver[k], W / 2, H * 0.52, W * 0.84, W * 0.055); if (ver[k + 1]) { g.globalAlpha = 0.5; g.font = Math.round(W * 0.03) + 'px sans-serif'; quebra(ver[k + 1], W / 2, H * 0.52 + W * 0.17, W * 0.8, W * 0.045); g.globalAlpha = 1; } }
        g.fillStyle = est[1]; g.fillRect(0, H - 8, W * p, 8); g.fillStyle = est[2]; g.globalAlpha = 0.5; g.font = Math.round(W * 0.02) + 'px sans-serif'; g.textAlign = 'right'; g.fillText('Estúdio Saxovyon', W - 16, H - 20); g.globalAlpha = 1;
        if (t < dur + 1 && !fim) requestAnimationFrame(quadro); else if (!fim) { fim = true; setTimeout(function () { try { rec.stop(); } catch (e) {} }, 400); }
      }
      parar = function () { cancel = true; fim = true; srcs.forEach(function (s) { try { s.stop(); } catch (e) {} }); try { rec.stop(); } catch (e) {} };
      $('#vd-go', box).disabled = true; $('#vd-stop', box).hidden = false; m.textContent = 'A criar o vídeo… demora o mesmo que a música (' + Math.ceil(dur) + ' s). Não mudes de página.';
      rec.start(500); requestAnimationFrame(quadro);
    };
  }

  // Exportar.
  function exportar(box, ed) {
    box.innerHTML = '<div class="card"><h3>Exportar</h3><p class="small muted">Leva a tua música para outros programas ou imprime a partitura.</p><div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn" id="ex-pdf">Imprimir / PDF da partitura</button><button class="btn g" id="ex-abc">Descarregar ABC</button><button class="btn g" id="ex-mid">Descarregar MIDI</button><button class="btn g" id="ex-wavp">Partitura em WAV</button><button class="btn g" id="ex-mp3p">Partitura em MP3</button><button class="btn g" id="ex-mix">Mistura em WAV</button><button class="btn" id="ex-mix3">Mistura em MP3</button></div><p class="small" id="ex-m" aria-live="polite"></p></div>';
    function nome() { return limpoNome((ed.value.match(/^T:(.*)$/m) || [])[1]); }
    function m(t) { $('#ex-m', box).textContent = t || ''; }
    $('#ex-pdf', box).onclick = function () { pdf(ed); };
    $('#ex-abc', box).onclick = function () { baixa(new Blob([ed.value], { type: 'text/plain' }), nome() + '.abc'); };
    $('#ex-mid', box).onclick = function () { try { baixa(midi(ed), nome() + '.mid'); m('MIDI descarregado.'); } catch (e) { m('A partitura tem erros; corrige-a primeiro.'); } };
    $('#ex-wavp', box).onclick = async function () { m('A criar o áudio…'); try { baixa(wav(await partituraAudio(ed)), nome() + '.wav'); m('Pronto.'); } catch (e) { m(e.message || 'Não foi possível.'); } };
    $('#ex-mp3p', box).onclick = async function () { m('A criar o MP3…'); try { baixa(await mp3(await partituraAudio(ed)), nome() + '.mp3'); m('Pronto.'); } catch (e) { m(e.message || 'Não foi possível.'); } };
    $('#ex-mix3', box).onclick = async function () { if (!TR.length) { m('Ainda não tens pistas no separador Gravar.'); return; } m('A misturar e a criar o MP3…'); try { baixa(await mp3(await mistura()), nome() + '-mistura.mp3'); m('MP3 descarregado.'); } catch (e) { m('A criação do MP3 falhou.'); } };
    $('#ex-mix', box).onclick = async function () { if (!TR.length) { m('Ainda não tens pistas no separador Gravar.'); return; } m('A misturar…'); try { baixa(wav(await mistura()), nome() + '-mistura.wav'); m('Mistura descarregada.'); } catch (e) { m('A mistura falhou.'); } };
  }

  window.NDO_ESTPRO = { init: init, _wav: wav, _pistas: function () { return TR; } };
})();

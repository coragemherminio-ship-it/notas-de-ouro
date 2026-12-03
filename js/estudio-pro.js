/* Estúdio completo: teclado de notas, gravação multipista, mistura, exportação (WAV, MIDI, PDF) e vídeo clipe. */
(function () {
  'use strict';
  var IMGS = [], AC = null, TR = [], REC = null, VIVO = null, STREAM = null, ID = 0, ANA = null;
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
    await carrega("js/lame.min.js?v=191"); var ch = Math.min(2, buf.numberOfChannels), enc = new lamejs.Mp3Encoder(ch, buf.sampleRate, 160), out = [], n = buf.length;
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


  // ---------- Gerador de música (regras musicais, sem IA) ----------
  var LET = 'CDEFGAB', NOTAS12 = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var CHAVES = { 'C': ['C', 0, 0], 'G': ['G', 7, 0], 'D': ['D', 2, 0], 'A': ['A', 9, 0], 'F': ['F', 5, 0], 'Bb': ['B', 10, 0], 'Eb': ['E', 3, 0], 'Am': ['A', 9, 1], 'Em': ['E', 4, 1], 'Dm': ['D', 2, 1], 'Gm': ['G', 7, 1], 'Bm': ['B', 11, 1] };
  var ESCALA = [[0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]];
  var ESTILOS = {
    pop: { nome: 'Pop', m: '4/4', q: 100, maj: [0, 4, 5, 3], min: [0, 5, 2, 6], rit: [[2, 2, 2, 2], [4, 2, 2], [2, 1, 1, 2, 2], [3, 1, 2, 2], [2, 2, 4]], baixo: 'raiz' },
    balada: { nome: 'Balada', m: '4/4', q: 72, maj: [0, 5, 3, 4], min: [0, 3, 5, 4], rit: [[4, 4], [4, 2, 2], [6, 2], [3, 1, 4], [2, 2, 4]], baixo: 'raiz' },
    classico: { nome: 'Clássico', m: '4/4', q: 108, maj: [0, 3, 4, 0], min: [0, 3, 4, 0], rit: [[2, 2, 2, 2], [2, 1, 1, 2, 2], [4, 2, 2], [1, 1, 1, 1, 2, 2], [3, 1, 2, 2]], baixo: 'alberti' },
    valsa: { nome: 'Valsa', m: '3/4', q: 120, maj: [0, 3, 4, 0], min: [0, 3, 4, 0], rit: [[2, 2, 2], [4, 2], [2, 1, 1, 2], [3, 1, 2]], baixo: 'valsa' },
    marcha: { nome: 'Marcha', m: '4/4', q: 112, maj: [0, 3, 0, 4], min: [0, 3, 0, 4], rit: [[3, 1, 2, 2], [2, 2, 2, 2], [3, 1, 3, 1], [4, 2, 2]], baixo: 'marcha' },
    blues: { nome: 'Blues', m: '4/4', q: 92, maj: [0, 0, 0, 0, 3, 3, 0, 0, 4, 3, 0, 4], min: [0, 0, 0, 0, 3, 3, 0, 0, 4, 3, 0, 4], rit: [[3, 1, 2, 2], [2, 1, 1, 2, 2], [3, 1, 4], [4, 2, 2]], baixo: 'raiz' }
  };
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  // grau (0..) e oitava -> símbolo ABC (a armadura trata dos sustenidos/bemóis)
  function tok(tl, grau, oit) { var i = tl + grau, l = LET[i % 7], o = oit + Math.floor(i / 7); if (o >= 1) { var r = l.toLowerCase(); for (var k = 1; k < o; k++) r += "'"; return r; } var r2 = l; for (var j = 0; j < -o; j++) r2 += ','; return r2; }
  function tokB(tl, grau) { var i = tl + grau, l = LET[i % 7], o = -1 + Math.floor(i / 7); if (o >= 0) o -= 1; var r = l; for (var j = 0; j < -o; j++) r += ','; return r; }
  function nomeAcorde(chave, grau) {
    var c = CHAVES[chave], esc = ESCALA[c[2]], tl = LET.indexOf(c[0]), d = grau % 7, rs = (c[1] + esc[d]) % 12, letra = LET[(tl + d) % 7], dif = ((rs - NOTAS12[letra]) % 12 + 12) % 12;
    var nm = letra + (dif === 1 ? '#' : dif === 11 ? 'b' : ''), t = (esc[(d + 2) % 7] - esc[d] + 12) % 12, q = (esc[(d + 4) % 7] - esc[d] + 12) % 12;
    return nm + (q === 6 ? 'dim' : t === 3 ? 'm' : '');
  }
  function dur(n) { return n === 1 ? '' : String(n); }
  // opcoes: {titulo, estilo, chave, q, compassos, semente, prog (instrumento), melodia: [graus] opcional}
  function gera(o) {
    var E = ESTILOS[o.estilo] || ESTILOS.pop, c = CHAVES[o.chave] || CHAVES.C, tl = LET.indexOf(c[0]), R = rng(o.semente || 1), minor = c[2], P = o.progressao || (minor ? E.min : E.maj);
    var u = E.m === '3/4' ? 6 : 8, N = Math.max(4, o.compassos || 16), melG = [], acordes = [], ac = o.melodia || null;
    var ult = 4;
    function nearest(alvos, ref) { var b = alvos[0], bd = 99; alvos.forEach(function (a) { var d = Math.abs(a - ref); if (d < bd) { bd = d; b = a; } }); return b; }
    var barras = [];
    for (var b = 0; b < N; b++) {
      var g = b === N - 1 ? 0 : P[b % P.length], tri = [g % 7, (g + 2) % 7, (g + 4) % 7], alvos = []; for (var oo = 0; oo < 2; oo++) tri.forEach(function (t) { alvos.push(t + oo * 7); });
      acordes.push(g);
      var rit, ultima = b === N - 1;
      if (ultima) rit = [u]; else if (b % 4 === 2 && b >= 2 && barras[b - 2]) rit = barras[b - 2].rit; else rit = E.rit[Math.floor(R() * E.rit.length)].slice();
      var notas = [];
      rit.forEach(function (d, k) {
        var p;
        if (ac) { p = ac[(b * 4 + k) % ac.length]; if (k === 0) p = nearest(alvos, p); }
        else if (ultima) p = 0;
        else if (k === 0) p = nearest(alvos, ult + (R() < 0.5 ? 0 : (R() < 0.5 ? 1 : -1)));
        else if (R() < 0.35) p = nearest(alvos, ult + Math.round((R() - 0.5) * 6)); else p = ult + (R() < 0.5 ? 1 : -1) * (R() < 0.7 ? 1 : 2);
        p = Math.max(0, Math.min(9, p)); ult = p; notas.push({ p: p, d: d });
      });
      barras.push({ rit: rit, notas: notas, g: g });
    }
    var m1 = '', m2 = '';
    barras.forEach(function (B, b) {
      var s = '"' + nomeAcorde(o.chave, B.g) + '"';
      B.notas.forEach(function (n, k) { s += (k ? '' : '') + tok(tl, n.p % 14, 0) + dur(n.d) + ' '; });
      m1 += s.trim() + ' | ' + ((b % 4 === 3 && b < N - 1) ? '\n' : '');
      var r = tokB(tl, B.g % 7), q5 = tokB(tl, B.g % 7 + 4), t3 = tokB(tl, B.g % 7 + 2), bs;
      if (E.baixo === 'alberti') bs = r + '2 ' + q5 + '2 ' + t3 + '2 ' + q5 + '2';
      else if (E.baixo === 'valsa') bs = r + '2 ' + t3 + q5 + '2 ' + t3 + q5 + '2';
      else if (E.baixo === 'marcha') bs = r + '2 ' + q5 + '2 ' + r + '2 ' + q5 + '2';
      else bs = r + '4 ' + q5 + '4';
      if (b === N - 1) bs = r + String(u);
      m2 += bs + ' | ' + ((b % 4 === 3 && b < N - 1) ? '\n' : '');
    });
    m1 = m1.replace(/\|\s*$/, '|]'); m2 = m2.replace(/\|\s*$/, '|]');
    return 'X:1\nT:' + (o.titulo || 'Música gerada') + '\nC:Estúdio Saxovyon\nM:' + E.m + '\nL:1/8\nQ:1/4=' + (o.q || E.q) + '\n%%staves {1 2}\nK:' + o.chave + '\nV:1 clef=treble\n%%MIDI program ' + (o.prog == null ? 0 : o.prog) + '\n' + m1 + '\nV:2 clef=bass\n%%MIDI program 32\n' + m2 + '\n';
  }
  // Imagem -> música: cor, brilho e formas viram tom, andamento e melodia.
  function daImagem(img) {
    var cv = document.createElement('canvas'); cv.width = 32; cv.height = 24; var g = cv.getContext('2d'); g.drawImage(img, 0, 0, 32, 24); var d = g.getImageData(0, 0, 32, 24).data;
    var col = [], Ls = [], seg = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], sr = 0, sg = 0, sb = 0;
    for (var x = 0; x < 32; x++) { var best = 0, by = 12; for (var y = 0; y < 24; y++) { var i = (y * 32 + x) * 4, r = d[i], gg = d[i + 1], b = d[i + 2], L = 0.299 * r + 0.587 * gg + 0.114 * b; sr += r; sg += gg; sb += b; Ls.push(L); var S = seg[Math.floor(x / 8)]; S[0] += r; S[1] += gg; S[2] += b; S[3]++; if (L > best) { best = L; by = y; } } col.push(by); }
    function hsl(r, g2, b) { r /= 255; g2 /= 255; b /= 255; var mx = Math.max(r, g2, b), mn = Math.min(r, g2, b), l = (mx + mn) / 2, s2 = mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1)), h = 0; if (mx !== mn) { h = mx === r ? ((g2 - b) / (mx - mn)) % 6 : mx === g2 ? (b - r) / (mx - mn) + 2 : (r - g2) / (mx - mn) + 4; h = (h * 60 + 360) % 360; } return [h, s2, l]; }
    var n = 32 * 24, tot = hsl(sr / n, sg / n, sb / n), h = tot[0], sat = tot[1], l = tot[2], mean = Ls.reduce(function (a, v) { return a + v; }, 0) / n, sd = Math.sqrt(Ls.reduce(function (a, v) { return a + (v - mean) * (v - mean); }, 0) / n) / 255;
    var maj = ['C', 'G', 'D', 'A', 'F', 'Bb', 'Eb'], min = ['Am', 'Em', 'Dm', 'Gm', 'Bm'], menor = l < 0.42, chave = menor ? min[Math.floor(h / 360 * min.length) % min.length] : maj[Math.floor(h / 360 * maj.length) % maj.length];
    var estilo = sd > 0.26 && !menor ? 'marcha' : sat > 0.45 ? 'pop' : menor ? 'balada' : 'classico', q = Math.round(56 + l * 70 + sat * 18 + sd * 40);
    var prog = seg.map(function (S) { var c = hsl(S[0] / S[3], S[1] / S[3], S[2] / S[3]); return [0, 3, 4, 5, 1, 2, 6][Math.floor(c[0] / 360 * 7) % 7]; }); if (prog[0] !== 0) prog[0] = 0;
    var graus = col.map(function (y) { return Math.round((1 - y / 23) * 9); });
    var porque = [menor ? 'A imagem é escura, por isso a música ficou em tom menor (' + chave + ').' : 'A imagem é clara, por isso a música ficou em tom maior (' + chave + ').', 'A cor dominante escolheu o tom e as cores de cada quarto da imagem escolheram os acordes (' + prog.map(function (g) { return nomeAcorde(chave, g); }).join(' – ') + ').', 'O brilho e a cor definiram o andamento (' + q + ' BPM) e ' + (sd > 0.26 && !menor ? 'o forte contraste pediu um estilo de marcha.' : 'o estilo ficou ' + (ESTILOS[estilo].nome.toLowerCase()) + '.'), 'O contorno dos pontos mais luminosos, da esquerda para a direita, desenhou a melodia.'];
    return { chave: chave, q: q, estilo: estilo, melodia: graus, progressao: prog, descr: porque.join(' ') };
  }
  function gerar(box, ed, redesenha, irCompor, irVideo) {
    box.innerHTML = '<div class="card"><h3>Gerar música</h3><p class="small muted">O Estúdio compõe uma peça completa (melodia, acordes e baixo) a partir das escolhas que fizeres. Podes depois mudar tudo no separador Compor, gravar por cima e criar o vídeo. É composição automática por regras musicais: não gera voz cantada nem som realista como outros serviços.</p>' +
      '<label class="small" for="gn-t">Título</label><input id="gn-t" class="inp" maxlength="80" value="A minha música">' +
      '<div class="row" style="flex-wrap:wrap;gap:10px;margin-top:8px"><label class="small">Estilo<br><select id="gn-e" class="inp">' + Object.keys(ESTILOS).map(function (k) { return '<option value="' + k + '">' + ESTILOS[k].nome + '</option>'; }).join('') + '</select></label>' +
      '<label class="small">Tom<br><select id="gn-k" class="inp">' + Object.keys(CHAVES).map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select></label>' +
      '<label class="small">Compassos<br><select id="gn-c" class="inp"><option>8</option><option selected>16</option><option>32</option></select></label>' +
      '<label class="small">Instrumento<br><select id="gn-i" class="inp"><option value="0">Piano</option><option value="40">Violino</option><option value="65">Saxofone alto</option><option value="24">Viola (guitarra clássica)</option><option value="25">Guitarra de aço (aproxima a portuguesa)</option><option value="73">Flauta</option></select></label></div>' +
      '<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap"><button class="btn" id="gn-go">Gerar música</button><button class="btn g" id="gn-ou">Gerar outra versão</button><button class="btn g" id="gn-ia">Compor com IA (texto)</button></div>' +
      '<label class="small" for="gn-d" style="display:block;margin-top:10px">Para a IA: descreve a música (ex.: valsa alegre em Ré maior, para violino)</label><input id="gn-d" class="inp" maxlength="200" placeholder="Estilo, ambiente, instrumento…">' +
      '</div><div class="card"><h3>Música a partir de uma imagem</h3><p class="small muted">Escolhe uma fotografia ou desenho. A cor define o tom, o brilho define o andamento e o contorno da imagem desenha a melodia. A mesma imagem dá sempre a mesma música.</p><input type="file" id="gn-im" accept="image/*"><p class="small" id="gn-id"></p><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" id="gn-ig" disabled>Gerar música da imagem</button><button class="btn g" id="gn-iv" disabled>Criar música + vídeo da imagem</button><button class="btn" id="gn-ii" disabled>Compor com IA a partir da imagem</button></div><p class="small muted">O vídeo mostra a tua imagem inteira, com a música gerada por baixo e a animação do som. Não cria cenas nem animações novas.</p></div>' +
      '<div id="gn-r"></div><p class="small" id="gn-m" aria-live="polite"></p>';
    var seed = 1, imgM = null, ultimo = '', imgEl = null;
    function m(t) { $('#gn-m', box).textContent = t || ''; }
    function mostra(abc) {
      ultimo = abc; var r = $('#gn-r', box); r.innerHTML = '<div class="card"><h3>Resultado</h3><figure class="fig"><div id="gn-pv" class="abc"></div></figure><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" id="gn-ouvir">Ouvir</button><button class="btn g" id="gn-usa">Abrir no Compor</button><button class="btn g" id="gn-pista">Adicionar como pista</button></div></div>';
      try { ABCJS.renderAbc($('#gn-pv', box), abc, { responsive: 'resize', staffwidth: 600 }); } catch (e) {}
      $('#gn-ouvir', box).onclick = async function () { m('A preparar o som…'); try { var b = await partituraAudioAbc(abc); var c = ctx(), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(); m('A tocar.'); } catch (e) { m(e.message || 'Não foi possível.'); } };
      $('#gn-usa', box).onclick = function () { ed.value = abc; ed.dispatchEvent(new Event('input')); irCompor(); };
      $('#gn-pista', box).onclick = async function () { m('A criar a pista…'); try { TR.push({ id: ++ID, nome: ($('#gn-t', box).value || 'Música gerada'), buf: await partituraAudioAbc(abc), vol: 1, pan: 0, rev: 0, atraso: 0, mudo: false, solo: false }); m('Pista adicionada: vai ao separador Gravar para gravar por cima ou ao Vídeo clipe.'); } catch (e) { m(e.message || 'Não foi possível.'); } };
    }
    function opts(extra) { return Object.assign({ titulo: $('#gn-t', box).value.trim() || 'Música gerada', estilo: $('#gn-e', box).value, chave: $('#gn-k', box).value, compassos: +$('#gn-c', box).value, prog: +$('#gn-i', box).value, semente: seed }, extra || {}); }
    $('#gn-go', box).onclick = function () { seed = Math.floor(Math.random() * 1e9); mostra(gera(opts())); m(''); };
    $('#gn-ou', box).onclick = function () { seed = Math.floor(Math.random() * 1e9); mostra(gera(opts())); m(''); };
    $('#gn-im', box).onchange = function (e) { var f = e.target.files[0]; if (!f) return; var i = new Image(); i.onload = function () { imgEl = i; imgM = daImagem(i); $('#gn-id', box).textContent = imgM.descr; $('#gn-ig', box).disabled = false; $('#gn-iv', box).disabled = false; $('#gn-ii', box).disabled = false; $('#gn-k', box).value = imgM.chave; $('#gn-e', box).value = imgM.estilo; }; i.src = URL.createObjectURL(f); };
    function daImg() { return gera(opts({ chave: imgM.chave, q: imgM.q, estilo: imgM.estilo, melodia: imgM.melodia, progressao: imgM.progressao, semente: 7 })); }
    $('#gn-ig', box).onclick = function () { if (!imgM) return; mostra(daImg()); m(''); };
    $('#gn-iv', box).onclick = async function () { if (!imgM) return; var abc = daImg(); mostra(abc); m('A criar a música e o vídeo da imagem…'); try { TR = []; TR.push({ id: ++ID, nome: $('#gn-t', box).value || 'Música da imagem', buf: await partituraAudioAbc(abc), vol: 1, pan: 0, rev: 15, atraso: 0, mudo: false, solo: false }); IMGS = [imgEl]; irVideo($('#gn-t', box).value || 'Música da imagem'); } catch (e) { m(e.message || 'Não foi possível criar o vídeo.'); } };
    function reduz(img) { var cv = document.createElement('canvas'), r = Math.min(1, 768 / Math.max(img.width, img.height)); cv.width = Math.round(img.width * r); cv.height = Math.round(img.height * r); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); return cv.toDataURL('image/jpeg', 0.8).split(',')[1]; }
    async function compoeIA(comImagem) {
      var d = $('#gn-d', box).value.trim(); if (!d && !comImagem) { m('Descreve a música que queres ou escolhe uma imagem.'); return; }
      var N = window.Nuvem; if (!(N && N.sb && N.dentro && N.dentro())) { m('Entra na tua conta para usar a IA.'); return; }
      m('A IA está a compor… pode demorar uns segundos.');
      try {
        var corpo = { modo: 'compor', pedido: d + ($('#gn-e', box).value ? ' Estilo: ' + ESTILOS[$('#gn-e', box).value].nome + '.' : '') + ' Tom preferido: ' + $('#gn-k', box).value + '.' };
        if (comImagem && imgEl) corpo.imagem = { mime: 'image/jpeg', data: reduz(imgEl) };
        var r = await N.sb.functions.invoke('rapid-endpoint', { body: corpo });
        var o = r.data; if (!o || !o.abc) {
          var st = r.error && r.error.context && r.error.context.status, tx = ''; try { tx = r.error && r.error.context ? await r.error.context.text() : ''; } catch (e2) {}
          if (st === 429) m('Já usaste as composições de hoje. Volta amanhã ou usa “Gerar música”.'); else if (st === 503 || /ocupado/.test(tx)) m('A IA está ocupada neste momento (limite do Gemini). Tenta daqui a pouco ou usa “Gerar música”.'); else if (st === 400 || /vazio/.test(tx)) m('O servidor ainda não tem o modo de composição com IA. É preciso colar a versão nova da função na Supabase.'); else m('A IA não respondeu (' + (st || 'erro') + '). Usa “Gerar música”, que funciona sempre.');
          return;
        }
        mostra(o.abc.trim() + '\n'); if (o.titulo) $('#gn-t', box).value = o.titulo;
        $('#gn-r', box).insertAdjacentHTML('beforeend', '<div class="card"><h3>Sobre esta música</h3><p>' + esc(o.explicacao || '') + '</p>' + (o.letra ? '<h3>Letra</h3><p style="white-space:pre-line">' + esc(o.letra) + '</p><button class="btn g sm" id="gn-lv">Usar a letra no vídeo</button>' : '') + '</div>');
        var lv = $('#gn-lv', box); if (lv) lv.onclick = function () { var t = $('#vd-l'); if (t) t.value = o.letra; m('Letra copiada para o separador Vídeo clipe.'); };
        m('Composição da IA. Ouve, ajusta no Compor e cria o vídeo.');
      } catch (e) { m('Não foi possível falar com a IA agora. Usa “Gerar música”, que funciona sempre.'); }
    }
    $('#gn-ia', box).onclick = function () { compoeIA(false); };
    $('#gn-ii', box).onclick = function () { compoeIA(true); };
  }
  async function partituraAudioAbc(abc) { var f = { value: abc }; return partituraAudio(f); }


  // Obriga a entrar na conta: qualquer toque no Estúdio abre o convite para iniciar sessão.
  function porta(paineis, tabs) {
    function modal() {
      if ($('#est-login')) return; var m = document.createElement('div'); m.id = 'est-login'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
      m.style.cssText = 'position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px';
      m.innerHTML = '<div class="card" style="max-width:420px;width:100%"><h3>Entra para usar o Estúdio</h3><p class="muted">Para compor, gerar, gravar, criar vídeos e exportar, precisas de uma conta gratuita. Assim as tuas criações ficam ligadas a ti.</p><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" id="el-e">Entrar</button><button class="btn g" id="el-c">Criar conta</button><button class="btn g" id="el-n">Agora não</button></div></div>';
      document.body.appendChild(m);
      function vai() { try { localStorage.setItem('volta', JSON.stringify({ h: '#estudio', t: Date.now() })); } catch (x) {} m.remove(); location.hash = '#entrar'; }
      $('#el-e', m).onclick = vai; $('#el-c', m).onclick = vai; $('#el-n', m).onclick = function () { m.remove(); };
      m.onclick = function (e) { if (e.target === m) m.remove(); };
    }
    paineis.forEach(function (p) { p.style.position = 'relative'; var o = document.createElement('div'); o.className = 'est-lock'; o.style.cssText = 'position:absolute;inset:0;z-index:4;cursor:pointer;background:transparent'; o.setAttribute('role', 'button'); o.setAttribute('aria-label', 'Entra na conta para usar o Estúdio'); o.onclick = function (e) { e.preventDefault(); e.stopPropagation(); modal(); }; p.appendChild(o); });
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button[data-t]'); if (b) { e.preventDefault(); e.stopImmediatePropagation(); modal(); } }, true);
  }

  // ---------- interface ----------
  function init(view, ed, redesenha) {
    var st = $('.stack', view); if (!st || $('#est-tabs', view)) return; var cab = st.firstElementChild;
    var comp = document.createElement('div'); comp.id = 'est-comp'; comp.className = 'stack';
    while (cab.nextSibling) comp.appendChild(cab.nextSibling);
    var tabs = document.createElement('div'); tabs.id = 'est-tabs'; tabs.className = 'seg sm five'; tabs.setAttribute('role', 'tablist');
    tabs.innerHTML = '<button data-t="comp" aria-pressed="true">Compor</button><button data-t="ger" aria-pressed="false">Gerar</button><button data-t="grav" aria-pressed="false">Gravar</button><button data-t="vid" aria-pressed="false">Vídeo clipe</button><button data-t="exp" aria-pressed="false">Exportar</button>';
    var ger = document.createElement('div'); ger.id = 'est-ger'; ger.className = 'stack'; ger.hidden = true;
    var grav = document.createElement('div'); grav.id = 'est-grav'; grav.className = 'stack'; grav.hidden = true;
    var vid = document.createElement('div'); vid.id = 'est-vid'; vid.className = 'stack'; vid.hidden = true;
    var exp = document.createElement('div'); exp.id = 'est-exp'; exp.className = 'stack'; exp.hidden = true;
    st.appendChild(tabs); st.appendChild(comp); st.appendChild(ger); st.appendChild(grav); st.appendChild(vid); st.appendChild(exp);
    var P = { comp: comp, ger: ger, grav: grav, vid: vid, exp: exp };
    tabs.onclick = function (e) { var b = e.target.closest('button[data-t]'); if (!b) return; $$('button', tabs).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); Object.keys(P).forEach(function (k) { P[k].hidden = k !== b.dataset.t; }); if (b.dataset.t !== 'grav') para(); };
    teclado(comp, ed, redesenha); gerar(ger, ed, redesenha, function () { var b = $('button[data-t=comp]', tabs); b.click(); window.scrollTo(0, 0); }, function (tit) { $('button[data-t=vid]', tabs).click(); $('#vd-t', vid).value = tit; setTimeout(function () { var go = $('#vd-go', vid); if (go) go.click(); }, 200); }); gravar(grav, ed, redesenha); video(vid, ed); exportar(exp, ed);
    if (!(window.Nuvem && window.Nuvem.dentro && window.Nuvem.dentro())) porta([comp, ger, grav, vid, exp], tabs);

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
    box.innerHTML = '<div class="card"><h3>Vídeo clipe</h3><p class="small muted">Cria um vídeo com a tua música (as pistas do separador Gravar), título, letra a acompanhar e animação de som. Usa só música, imagens e letras que sejam tuas ou que tenhas autorização para usar. O vídeo é gerado neste dispositivo, em tempo real, e sai em MP4 (ou em WebM, se o teu browser não suportar MP4).</p><p class="small muted">O que é: uma apresentação das tuas imagens (ou, sem imagens, um fundo com a animação do som) com a tua música por baixo. O que não é: não cria cenas, personagens nem animações com inteligência artificial.</p>' +
      '<label class="small" for="vd-t">Título</label><input id="vd-t" class="inp" maxlength="80" placeholder="Nome da música">' +
      '<label class="small" for="vd-a">Autor</label><input id="vd-a" class="inp" maxlength="80" placeholder="O teu nome">' +
      '<label class="small" for="vd-l">Letra (uma linha por verso, opcional)</label><textarea id="vd-l" class="inp" rows="5" placeholder="Escreve aqui a letra"></textarea>' +
      '<div class="row" style="flex-wrap:wrap;gap:10px;margin-top:8px"><label class="small">Formato<br><select id="vd-f" class="inp"><option value="16x9">Horizontal 16:9 (YouTube)</option><option value="9x16">Vertical 9:16 (Reels, TikTok)</option><option value="1x1">Quadrado 1:1</option></select></label><label class="small">Ficheiro<br><select id="vd-x" class="inp"><option value="mp4">MP4 (recomendado)</option><option value="webm">WebM</option></select></label><label class="small">Título<br><select id="vd-ti" class="inp"><option value="ini">Só no início</option><option value="sem">Sempre visível</option><option value="nao">Não mostrar</option></select></label><label class="small">Estilo<br><select id="vd-e" class="inp"><option value="ouro">Ouro e preto</option><option value="azul">Azul noite</option><option value="claro">Claro</option></select></label><label class="small">Imagens (uma ou várias, opcional)<br><input type="file" id="vd-i" accept="image/*" multiple></label></div>' +
      '<div class="row" style="margin-top:10px;gap:8px"><button class="btn" id="vd-go">Criar vídeo</button><button class="btn g" id="vd-stop" hidden>Cancelar</button></div><p class="small" id="vd-m" aria-live="polite"></p><canvas id="vd-c" style="width:100%;max-width:560px;border-radius:10px;background:#0d0a05;display:none"></canvas><div id="vd-r"></div></div>';
    $('#vd-i', box).onchange = function (e) { var fs = Array.prototype.slice.call(e.target.files || []).slice(0, 20); IMGS = []; fs.forEach(function (f) { var i = new Image(); i.onload = function () { IMGS.push(i); }; i.src = URL.createObjectURL(f); }); };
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
        if (IMGS.length) {
          var T = dur / IMGS.length, ix = Math.min(IMGS.length - 1, Math.floor(t / T)), fr = (t - ix * T) / T;
          var desenhaI = function (im, alfa, pr) {
            g.globalAlpha = alfa;
            var rc = Math.max(W / im.width, H / im.height), wc = im.width * rc, hc = im.height * rc; g.filter = 'blur(28px) brightness(.7)'; g.drawImage(im, (W - wc) / 2 - 20, (H - hc) / 2 - 20, wc + 40, hc + 40); g.filter = 'none';
            var zz = 1 + 0.04 * pr, ri = Math.min(W / im.width, H / im.height) * zz, wi = im.width * ri, hi = im.height * ri; g.drawImage(im, (W - wi) / 2, (H - hi) / 2, wi, hi); g.globalAlpha = 1;
          };
          desenhaI(IMGS[ix], 1, fr);
          if (ix < IMGS.length - 1 && fr > 0.9) desenhaI(IMGS[ix + 1], (fr - 0.9) / 0.1, 0);
          var gb = g.createLinearGradient(0, H * 0.75, 0, H); gb.addColorStop(0, 'rgba(0,0,0,0)'); gb.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = gb; g.fillRect(0, H * 0.75, W, H * 0.25); g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 12; }
        var d = new Uint8Array(an.frequencyBinCount); an.getByteFrequencyData(d); var n = 56, bw = W / n; g.fillStyle = est[1]; g.globalAlpha = 0.7;
        for (var i = 0; i < n; i++) { var h2 = d[i % d.length] / 255 * H * 0.16; g.fillRect(i * bw + 4, H - 24 - h2, bw - 8, h2); } g.globalAlpha = 1;
        var mt = $('#vd-ti', box).value, vt = mt === 'sem' || (mt === 'ini' && t < 6); g.textAlign = 'center'; var yy = H * 0.2;
        if (vt) { g.fillStyle = est[2]; g.font = 'bold ' + Math.round(W * 0.055) + 'px Georgia,serif'; yy = quebra(tit, W / 2, H * 0.2, W * 0.86, W * 0.065); }
        if (aut && vt) { g.fillStyle = est[1]; g.font = Math.round(W * 0.026) + 'px sans-serif'; g.fillText(aut, W / 2, yy + W * 0.05); }
        if (ver.length) { var k = Math.min(ver.length - 1, Math.floor(p * ver.length)); g.font = 'bold ' + Math.round(W * 0.04) + 'px sans-serif'; g.fillStyle = est[2]; quebra(ver[k], W / 2, H * 0.52, W * 0.84, W * 0.055); if (ver[k + 1]) { g.globalAlpha = 0.5; g.font = Math.round(W * 0.03) + 'px sans-serif'; quebra(ver[k + 1], W / 2, H * 0.52 + W * 0.17, W * 0.8, W * 0.045); g.globalAlpha = 1; } }
        g.fillStyle = est[1]; g.shadowBlur = 0; g.fillRect(0, H - 8, W * p, 8); g.fillStyle = est[2]; g.globalAlpha = 0.5; g.font = Math.round(W * 0.02) + 'px sans-serif'; g.textAlign = 'right'; g.fillText('Estúdio Saxovyon', W - 16, H - 20); g.globalAlpha = 1;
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

  window.NDO_ESTPRO = { init: init, _gera: gera, _img: daImagem, _wav: wav, _pistas: function () { return TR; } };
})();

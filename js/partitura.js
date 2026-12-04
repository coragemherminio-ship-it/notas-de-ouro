/* Partituras (abcjs) com leitor: acompanha a nota que toca, tempo ajustável, repetição e contagem inicial. */
(function () {
  'use strict';
  var PROG = { violino: 40, alto: 65, tenor: 66, piano: 0, viola: 24, guitarra: 25, bateria: 0 };   // programas General MIDI
  var TRANS = { violino: 0, alto: -9, tenor: -14, piano: 0, viola: 0, guitarra: 0, bateria: 0 };   // do escrito para o que soa
  var cur = null;                                       // reprodutor ativo

  // Monta o texto ABC completo. s = { id, titulo, compositor, compasso, unidade, tempo, tom, corpo, clave }
  function abc(s, voz) {
    var v = voz || 'violino';
    var h = 'X:1\n%%titlefont serif ' + ((s.titulo || '').length > 22 ? 12 : 16) + '\nT:' + (s.titulo || '') + '\n' + (s.compositor ? 'C:' + s.compositor + '\n' : '') +
      'M:' + (s.compasso || '4/4') + '\nL:' + (s.unidade || '1/4') + '\nQ:' + (/^(6|9|12)\/8$/.test(s.compasso || '') ? '3/8' : '1/4') + '=' + (s.tempo || 80) + '\n' +
      '%%MIDI program ' + PROG[v] + '\nK:' + (s.tom || 'C') + (s.clave ? ' clave=' + s.clave : '') + (v === 'viola' && !/clef=/.test(s.tom || '') ? ' clef=treble-8' : '') + '\n';
    return s.nomes === false ? h + s.corpo : nomes(h + s.corpo);
  }


  // Escreve por baixo de cada nota o seu nome (Dó, Ré, Mi...), para quem ainda não sabe ler.
  var NOME = { C: 'Dó', D: 'Ré', E: 'Mi', F: 'Fá', G: 'Sol', A: 'Lá', B: 'Si' };
  function nomes(texto) {
    if (!window.ABCJS || /\nw:/.test(texto)) return texto;
    var L0 = texto.split('\n'), L = [];
    L0.forEach(function (ln) { if (L.length && /\\\s*$/.test(L[L.length - 1])) L[L.length - 1] = L[L.length - 1].replace(/\\\s*$/, ' ') + ln; else L.push(ln); });
    var out = [], head = [], noK = true, v1 = true;
    L.forEach(function (ln) {
      out.push(ln);
      if (noK) { head.push(ln); if (/^K:/.test(ln)) noK = false; return; }
      if (/^V:/.test(ln)) { v1 = /^V:\s*1\b/.test(ln); return; }
      if (!v1 || !ln.trim() || /^[A-Za-z]:/.test(ln) || /^%%/.test(ln)) return;
      try {
        var t = window.ABCJS.parseOnly(head.join('\n') + '\n' + ln)[0], ac = {}, nm = [];
        var ch = t.lines[0].staff[0].key; ((ch && ch.accidentals) || []).forEach(function (a) { ac[a.note.toUpperCase()] = a.acc === 'sharp' ? '♯' : '♭'; });
        t.lines.forEach(function (li) { (li.staff || []).forEach(function (st, si) { if (si) return; var vo = st.voices[0] || []; vo.forEach(function (el) {
          if (el.el_type !== 'note' || !el.pitches || !el.pitches.length) return;
          var p = el.pitches[0], l = p.name.replace(/[\^_=,']/g, '').toUpperCase(), a = ac[l] || '';
          if (p.accidental) a = p.accidental === 'sharp' ? '♯' : p.accidental === 'flat' ? '♭' : '';
          nm.push((NOME[l] || l) + a); }); }); });
        if (nm.length) out.push('w: ' + nm.join(' '));
      } catch (e) {}
    });
    return out.join('\n');
  }

  function parar() {
    if (!cur) return;
    try { cur.synth.stop(); } catch (e) {}
    try { cur.tc.stop(); } catch (e) {}
    if (cur.timer) clearTimeout(cur.timer);
    cur.limpa(); cur.ui(false); cur = null;
  }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  // Desenha só a pauta (sem leitor)
  function desenhar(dest, texto, opcoes) {
    var cw = dest.clientWidth || (dest.parentNode && dest.parentNode.clientWidth) || (window.innerWidth - 48);
    var larg = Math.max(280, Math.min(720, cw));
    if (!/^%%titlefont/m.test(texto)) texto = String(texto).replace(/^(X:[^\n]*\n)/m, '$1%%titlefont "Georgia,serif" 15\n%%composerfont "Georgia,serif" italic 11\n');
    return window.ABCJS.renderAbc(dest, texto, Object.assign({
      responsive: 'resize', add_classes: true, staffwidth: larg - 8, scale: 1.0,
      paddingtop: 6, paddingbottom: 6, paddingleft: 4, paddingright: 4,
      wrap: { minSpacing: 1.5, maxSpacing: 2.8, preferredMeasuresPerLine: 4 }
    }, opcoes || {}))[0];
  }

  // Monta o cartão completo: partitura + leitor. voz = 'violino' | 'alto' | 'tenor'
  function montar(caixa, texto, voz, opcoes) {
    opcoes = opcoes || {};
    caixa.innerHTML = '';
    var pauta = el('div', 'pauta'), ctl = el('div', 'leitor');
    caixa.appendChild(pauta); caixa.appendChild(ctl);
    var vo = desenhar(pauta, texto, opcoes.render);
    if (!vo) return;
    var tempo0 = Math.round(vo.metaText && vo.metaText.tempo && vo.metaText.tempo.bpm ? vo.metaText.tempo.bpm : (opcoes.tempo || 80));
    var tempo = opcoes.tempo || tempo0, repetir = false, contagem = true, tocando = false;

    var bPlay = el('button', 'btn', 'Ouvir'), bRep = el('button', 'btn ghost sm', 'Repetir: não'), bCont = el('button', 'btn ghost sm', 'Contagem: sim');
    var linha = el('div', 'tempo');
    var rg = el('input'); rg.type = 'range'; rg.min = 40; rg.max = 200; rg.value = tempo; rg.setAttribute('aria-label', 'Velocidade em batidas por minuto');
    var lab = el('span', 'tl', tempo + ' bpm');
    linha.appendChild(el('span', 'tl', 'Devagar')); linha.appendChild(rg); linha.appendChild(el('span', 'tl', 'Depressa'));
    var linha2 = el('div', 'row'); linha2.appendChild(bRep); linha2.appendChild(bCont);
    var estado = el('p', 'muted small', '');
    ctl.appendChild(bPlay); ctl.appendChild(lab); ctl.appendChild(linha); ctl.appendChild(linha2); ctl.appendChild(estado);
    bPlay.className = 'btn full';
    if (opcoes.semSom) { bPlay.disabled = true; bPlay.textContent = 'Sem som neste instrumento'; }

    function limpa() { Array.prototype.forEach.call(pauta.querySelectorAll('.hl'), function (n) { n.classList.remove('hl'); }); }
    function ui(on) { tocando = on; bPlay.textContent = on ? 'Parar' : 'Ouvir'; bPlay.className = 'btn ' + (on ? 'ghost ' : '') + 'full'; }

    rg.oninput = function () { tempo = +rg.value; lab.textContent = tempo + ' bpm'; };
    bRep.onclick = function () { repetir = !repetir; bRep.textContent = 'Repetir: ' + (repetir ? 'sim' : 'não'); };
    bCont.onclick = function () { contagem = !contagem; bCont.textContent = 'Contagem: ' + (contagem ? 'sim' : 'não'); };

    function contar(n, bpm, depois) {
      var c = window.Som.ctx(), t = c.currentTime + 0.05, seg = 60 / bpm;
      for (var i = 0; i < n; i++) {
        (function (k) {
          var o = c.createOscillator(), g = c.createGain(), tt = t + k * seg;
          o.frequency.value = k === 0 ? 1400 : 900;
          g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(0.6, tt + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.07);
          o.connect(g); g.connect(c.destination); o.start(tt); o.stop(tt + 0.09);
        })(i);
      }
      return setTimeout(depois, n * seg * 1000);
    }

    var pausaSeguir = 0;
    ['touchstart', 'wheel', 'mousedown'].forEach(function (t) { window.addEventListener(t, function () { if (tocando) pausaSeguir = Date.now() + 4000; }, { passive: true }); });
    function segue(ev) {
      if (Date.now() < pausaSeguir) return;
      var el = null, g = (ev.elements || []);
      for (var i = 0; i < g.length && !el; i++) for (var j = 0; j < (g[i] || []).length && !el; j++) el = g[i][j];
      if (!el || !el.getBoundingClientRect) return;
      var r = el.getBoundingClientRect(), alvo = window.innerHeight * 0.42, d = (r.top + r.height / 2) - alvo;
      if (Math.abs(d) > 30) { try { window.scrollBy({ top: d, behavior: 'smooth' }); } catch (e) { window.scrollBy(0, d); } }
    }
    function fimToque() { var again = repetir && cur; parar(); if (again) arrancar(); }
    function arrancar() {
      var c = window.Som.ctx();
      estado.textContent = 'A carregar o som…';
      var synth = new window.ABCJS.synth.CreateSynth();
      var meta = vo.getMeterFraction ? vo.getMeterFraction() : { num: 4 };
      var comp = !!(meta.num && meta.den === 8 && meta.num % 3 === 0 && meta.num > 3), fator = comp ? 1.5 : 1;
      var params = { soundFontUrl: window.Som.base, soundFontVolumeMultiplier: 2.5, chordsOff: true, qpm: tempo * fator, midiTranspose: opcoes.midiTranspose !== undefined ? opcoes.midiTranspose : TRANS[voz] };
      var batidas = meta.num && meta.den && (meta.num % 3 === 0 && meta.den === 8 && meta.num > 3) ? meta.num / 3 : (meta.num || 4);
      params.midiTranspose = (params.midiTranspose || 0) + (opcoes.oitava || 0);
      var pronto = opcoes.bateria ? Promise.resolve() : synth.init({ audioContext: c, visualObj: vo, options: params }).then(function () { return synth.prime(); });
      pronto.then(function () {
        estado.textContent = '';
        var tc = new window.ABCJS.TimingCallbacks(vo, {
          qpm: tempo * fator,
          eventCallback: function (ev) {
            limpa();
            if (!ev) { if (cur && cur.synth === synth) { clearTimeout(cur.timer); cur.timer = setTimeout(fimToque, 900); } return null; }
            var pausa = false;
            (ev.elements || []).forEach(function (grupo) { (grupo || []).forEach(function (n) { n.classList.add('hl'); if (n.classList.contains('abcjs-rest')) pausa = true; }); });
            if (opcoes.bateria && !pausa) { window.Som.bateria('caixa', undefined, 0.9); if (ev.measureStart) window.Som.bateria('bumbo', undefined, 0.8); }
            segue(ev);
          }
        });
        cur = { synth: synth, tc: tc, limpa: limpa, ui: ui, timer: null };
        ui(true);
        var iniciar = function () {
          if (!cur) return;
          if (!opcoes.bateria) synth.start();
          tc.start();
          var dur = synth.getDuration && !opcoes.bateria ? synth.getDuration() : 0, tot = vo.getTotalTime ? vo.getTotalTime() * (tempo0 / (tempo * fator)) : 0;
          cur.timer = setTimeout(fimToque, (Math.max(dur || 0, tot || 0, 4)) * 1000 + 2500);
        };
        if (contagem) cur.timer = contar(batidas, tempo, iniciar); else iniciar();
      }).catch(function (e) { try { console.log('PTERR', e && (e.message || e)); } catch (x) {} estado.textContent = 'Não consegui carregar o som. Verifica a ligação à internet e tenta outra vez.'; ui(false); });
    }

    bPlay.onclick = function () {
      if (tocando) { parar(); return; }
      parar(); window.Som.parar(); arrancar();
    };
    caixa._parar = parar;
  }

  window.Partitura = { abc: abc, montar: montar, desenhar: desenhar, parar: parar };
})();

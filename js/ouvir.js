/* Ouvir: lê em voz alta qualquer página do site, para estudar com as mãos livres no instrumento.
   Usa a voz do próprio telemóvel (grátis, sem enviar nada para a internet).
   Modo mãos livres: lê o texto, toca os exemplos de partitura, lê as perguntas e, passado um tempo, diz a resposta.
   Teclas do auricular/ecrã de bloqueio (Media Session) controlam o avanço e a pausa. */
(function () {
  'use strict';
  var SS = window.speechSynthesis;
  if (!SS || typeof window.SpeechSynthesisUtterance === 'undefined') return;

  var view = document.getElementById('view');
  var LANGS = { pt: 'pt-PT', en: 'en-GB', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', ru: 'ru-RU', de: 'de-DE', zh: 'zh-CN' };
  function vl() { var l = (document.documentElement.lang || 'pt').slice(0, 2); return LANGS[l] ? l : 'pt'; }
  var TXT = {
    pt: { ouvir: 'Ouvir', fechar: 'Parar e fechar', min: 'Minimizar', parar: 'Pausa', tocar: 'Continuar', ant: 'Anterior', seg: 'Seguinte', mais: 'Definições de voz', vel: 'Velocidade', voz: 'Voz', livres: 'Mãos livres: toca os exemplos e diz as respostas das perguntas', cont: 'Passar sozinho para a lição seguinte', sempre: 'Ler sempre que abro uma página', ecra: 'Manter o ecrã ligado', pensa: 'Tens uns segundos para pensar.', certa: 'A resposta certa é', pergunta: 'Pergunta.', opcao: 'Opção', exemplo: 'Ouve o exemplo.', proxima: 'Próxima lição.', fim: 'Fim da página.', semvoz: 'Este telemóvel não tem voz em português de Portugal. Em Definições › Sistema › Idioma › Texto para voz, instala a voz portuguesa da Google.', vazio: 'Não há texto para ler nesta página.', passo: 'Passo', por: 'por', sust: 'sustenido', bem: 'bemol', beq: 'bequadro', bpm: 'batidas por minuto', figura: 'Figura.', cap: 'Opção', a: 'A', b: 'B', c: 'C', d: 'D' },
    en: { ouvir: 'Listen', fechar: 'Stop and close', min: 'Minimise', parar: 'Pause', tocar: 'Resume', ant: 'Previous', seg: 'Next', mais: 'Voice settings', vel: 'Speed', voz: 'Voice', livres: 'Hands-free: plays the examples and says the quiz answers', cont: 'Go on to the next lesson automatically', sempre: 'Read every page I open', ecra: 'Keep the screen on', pensa: 'You have a few seconds to think.', certa: 'The right answer is', pergunta: 'Question.', opcao: 'Option', exemplo: 'Listen to the example.', proxima: 'Next lesson.', fim: 'End of the page.', semvoz: 'This phone has no voice for this language. Install a text-to-speech voice in Settings.', vazio: 'There is no text to read on this page.', passo: 'Step', por: 'over', sust: 'sharp', bem: 'flat', beq: 'natural', bpm: 'beats per minute', figura: 'Figure.', cap: 'Option', a: 'A', b: 'B', c: 'C', d: 'D' },
    fr: { ouvir: 'Écouter', fechar: 'Arrêter et fermer', min: 'Réduire', parar: 'Pause', tocar: 'Reprendre', ant: 'Précédent', seg: 'Suivant', mais: 'Réglages de la voix', vel: 'Vitesse', voz: 'Voix', livres: 'Mains libres : joue les exemples et donne les réponses', cont: 'Passer seul à la leçon suivante', sempre: 'Lire chaque page que j’ouvre', ecra: 'Garder l’écran allumé', pensa: 'Tu as quelques secondes pour réfléchir.', certa: 'La bonne réponse est', pergunta: 'Question.', opcao: 'Option', exemplo: 'Écoute l’exemple.', proxima: 'Leçon suivante.', fim: 'Fin de la page.', semvoz: 'Ce téléphone n’a pas de voix pour cette langue. Installe une voix de synthèse dans les réglages.', vazio: 'Il n’y a pas de texte à lire sur cette page.', passo: 'Étape', por: 'sur', sust: 'dièse', bem: 'bémol', beq: 'bécarre', bpm: 'battements par minute', figura: 'Figure.', cap: 'Option', a: 'A', b: 'B', c: 'C', d: 'D' },
    es: { ouvir: 'Escuchar', fechar: 'Parar y cerrar', min: 'Minimizar', parar: 'Pausa', tocar: 'Continuar', ant: 'Anterior', seg: 'Siguiente', mais: 'Ajustes de voz', vel: 'Velocidad', voz: 'Voz', livres: 'Manos libres: toca los ejemplos y dice las respuestas', cont: 'Pasar solo a la lección siguiente', sempre: 'Leer cada página que abro', ecra: 'Mantener la pantalla encendida', pensa: 'Tienes unos segundos para pensar.', certa: 'La respuesta correcta es', pergunta: 'Pregunta.', opcao: 'Opción', exemplo: 'Escucha el ejemplo.', proxima: 'Lección siguiente.', fim: 'Fin de la página.', semvoz: 'Este teléfono no tiene voz para este idioma. Instala una voz de síntesis en los ajustes.', vazio: 'No hay texto para leer en esta página.', passo: 'Paso', por: 'sobre', sust: 'sostenido', bem: 'bemol', beq: 'becuadro', bpm: 'pulsos por minuto', figura: 'Figura.', cap: 'Opción', a: 'A', b: 'B', c: 'C', d: 'D' },
    it: { ouvir: 'Ascolta', fechar: 'Ferma e chiudi', min: 'Riduci', parar: 'Pausa', tocar: 'Riprendi', ant: 'Precedente', seg: 'Successivo', mais: 'Impostazioni voce', vel: 'Velocità', voz: 'Voce', livres: 'Mani libere: suona gli esempi e dice le risposte', cont: 'Passa da solo alla lezione successiva', sempre: 'Leggi ogni pagina che apro', ecra: 'Tieni lo schermo acceso', pensa: 'Hai qualche secondo per pensare.', certa: 'La risposta giusta è', pergunta: 'Domanda.', opcao: 'Opzione', exemplo: 'Ascolta l’esempio.', proxima: 'Lezione successiva.', fim: 'Fine della pagina.', semvoz: 'Questo telefono non ha una voce per questa lingua. Installa una voce di sintesi nelle impostazioni.', vazio: 'Non c’è testo da leggere in questa pagina.', passo: 'Passo', por: 'su', sust: 'diesis', bem: 'bemolle', beq: 'bequadro', bpm: 'battiti al minuto', figura: 'Figura.', cap: 'Opzione', a: 'A', b: 'B', c: 'C', d: 'D' },
    ru: { ouvir: 'Слушать', fechar: 'Остановить и закрыть', min: 'Свернуть', parar: 'Пауза', tocar: 'Продолжить', ant: 'Назад', seg: 'Далее', mais: 'Настройки голоса', vel: 'Скорость', voz: 'Голос', livres: 'Без рук: играет примеры и называет ответы', cont: 'Переходить к следующему уроку', sempre: 'Читать каждую открытую страницу', ecra: 'Не гасить экран', pensa: 'У вас есть несколько секунд, чтобы подумать.', certa: 'Правильный ответ —', pergunta: 'Вопрос.', opcao: 'Вариант', exemplo: 'Послушайте пример.', proxima: 'Следующий урок.', fim: 'Конец страницы.', semvoz: 'На этом телефоне нет голоса для этого языка. Установите синтезатор речи в настройках.', vazio: 'На этой странице нет текста для чтения.', passo: 'Шаг', por: 'на', sust: 'диез', bem: 'бемоль', beq: 'бекар', bpm: 'ударов в минуту', figura: 'Рисунок.', cap: 'Вариант', a: 'А', b: 'Б', c: 'В', d: 'Г' }
  };
  function lg() { var l = (document.documentElement.lang || 'pt').slice(0, 2); return TXT[l] ? l : 'pt'; }
  function T(k) { return TXT[lg()][k] || TXT.pt[k] || ''; }

  var DEF = { rate: 0.95, voz: '', livres: true, cont: false, sempre: false, ecra: true };
  var C = (function () { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem('ndo_ouvir') || '{}')); } catch (e) { return Object.assign({}, DEF); } })();
  function guarda() { try { localStorage.setItem('ndo_ouvir', JSON.stringify(C)); } catch (e) {} }

  var segs = [], idx = 0, ativo = false, pausado = false, geracao = 0, timer = null, lock = null, contAuto = false, silencio = null;
  var fab, barra, linha, prog, bPlay, defs;

  /* ---------- texto falado ---------- */
  function limpa(t) {
    var s = String(t || '').replace(/\s+/g, ' ').trim();
    s = s.replace(/([A-Za-zÀ-ú])♯/g, '$1 ' + T('sust')).replace(/([A-Za-zÀ-ú])♭/g, '$1 ' + T('bem')).replace(/([A-Za-zÀ-ú])♮/g, '$1 ' + T('beq'));
    s = s.replace(/♯/g, ' ' + T('sust')).replace(/♭/g, ' ' + T('bem')).replace(/♮/g, ' ' + T('beq'));
    s = s.replace(/\b(\d{1,2})\/(\d{1,2})\b/g, '$1 ' + T('por') + ' $2');
    s = s.replace(/\bbpm\b/gi, T('bpm')).replace(/→/g, ',').replace(/[·•▶‹›]/g, ',').replace(/\s[–—]\s/g, ', ').replace(/\s*\|\s*/g, ' ');
    s = s.replace(/\bex\.:/gi, lg() === 'pt' ? 'por exemplo:' : 'e.g.:').replace(/\s+,/g, ',');
    return s;
  }
  function frases(t, max) {
    var out = [], re = /[^.!?;:]+[.!?;:]*\s*/g, m, cur = '';
    while ((m = re.exec(t))) {
      var f = m[0];
      if ((cur + f).length > max && cur) { out.push(cur.trim()); cur = ''; }
      cur += f;
      while (cur.length > max) { var cut = cur.lastIndexOf(',', max); if (cut < 40) cut = cur.lastIndexOf(' ', max); if (cut < 1) cut = max; out.push(cur.slice(0, cut + 1).trim()); cur = cur.slice(cut + 1); }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  /* ---------- extrair o conteúdo da página ---------- */
  function visivel(e) { if (e.hidden || e.getAttribute('aria-hidden') === 'true') return false; var cs = getComputedStyle(e); return cs.display !== 'none' && cs.visibility !== 'hidden'; }
  var FOLHAS = 'h1,h2,h3,h4,p,li,figcaption,.tip,.step,summary,.fb:not([hidden]),label.small,.kicker,.lang-note';
  function apanha() {
    var out = [];
    function fala(el, txt) { txt = limpa(txt != null ? txt : el.textContent); if (txt.length > 1) out.push({ t: 'fala', el: el, txt: txt }); }
    function visita(n) {
      if (!n || n.nodeType !== 1) return;
      var tag = n.tagName;
      if (/^(SCRIPT|STYLE|BUTTON|INPUT|SELECT|TEXTAREA|NAV|VIDEO|AUDIO|IFRAME|CANVAS)$/.test(tag) || n.classList.contains('ouvir-skip') || n.classList.contains('back') || n.classList.contains('chips') || n.classList.contains('leitor') || n.classList.contains('pwbox')) return;
      if (!visivel(n)) return;
      if (n.classList.contains('quiz')) { quiz(n); return; }
      if (n.classList.contains('abc')) { out.push({ t: 'abc', el: n }); return; }
      if (n.tagName === 'DETAILS' && !n.open) { var sm = n.querySelector('summary'); if (sm) fala(sm); return; }
      if (n.tagName === 'SVG' || n.tagName === 'svg') { var al = n.getAttribute('aria-label'); if (al) fala(n, T('figura') + ' ' + al); return; }
      if (n.classList.contains('lesson')) { var b = n.querySelector('b'), sp = n.querySelector('.t > span'); fala(n, (b ? b.textContent : n.textContent) + (sp ? '. ' + sp.textContent : '')); return; }
      if (n.classList.contains('step')) { var num = n.querySelector('.n'), sx = n.querySelector('span:not(.n)'); fala(n, T('passo') + ' ' + (num ? num.textContent : '') + '. ' + (sx ? sx.textContent : n.textContent)); return; }
      if (n.matches(FOLHAS)) { if (tag === 'P' || tag === 'LI' || /^H\d/.test(tag) || tag === 'FIGCAPTION' || tag === 'SUMMARY' || n.classList.contains('tip') || n.classList.contains('fb') || n.classList.contains('kicker') || n.classList.contains('lang-note') || tag === 'LABEL') { fala(n); return; } }
      if (tag === 'SPAN' && n.classList.contains('muted')) { fala(n); return; }
      for (var c = n.firstElementChild; c; c = c.nextElementSibling) visita(c);
    }
    function quiz(q) {
      var p = q.querySelector('p b'), bts = Array.prototype.slice.call(q.querySelectorAll('.opts button'));
      if (!p || !bts.length) return;
      var k = +q.dataset.k, cert = -1, expl = '';
      var lic = window.__licaoAtual; if (lic && lic.corpo && lic.corpo[k] && lic.corpo[k].t === 'quiz') { cert = lic.corpo[k].c; expl = lic.corpo[k].e || ''; }
      out.push({ t: 'quiz', el: q, q: limpa(p.textContent), ops: bts.map(function (b) { return limpa(b.textContent); }), btns: bts, cert: cert, expl: limpa(expl) });
    }
    visita(view);
    return out;
  }

  /* ---------- motor de voz ---------- */
  function vozes() { try { return SS.getVoices() || []; } catch (e) { return []; } }
  function escolheVoz() {
    var l = LANGS[vl()], pre = l.slice(0, 2).toLowerCase(), vs = vozes();
    if (C.voz) { var f = vs.filter(function (v) { return v.voiceURI === C.voz; })[0]; if (f) return f; }
    var m = vs.filter(function (v) { return v.lang && v.lang.replace('_', '-').toLowerCase() === l.toLowerCase(); }), o = vs.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(pre) === 0; });
    var pick = m[0] || o[0] || null;
    var loc = m.concat(o).filter(function (v) { return v.localService; })[0];
    return loc && (!pick || !pick.localService) ? pick || loc : pick;
  }
  function fala(txt, fim) {
    var g = geracao, partes = frases(txt, 170), i = 0;
    setTimeout(function prox() {
      if (g !== geracao) return;
      if (i >= partes.length) { fim && fim(); return; }
      var u = new SpeechSynthesisUtterance(partes[i++]);
      u.lang = LANGS[vl()]; var v = escolheVoz(); if (v) u.voice = v; u.rate = C.rate; u.pitch = 1;
      var feito = false, seguro = setTimeout(function () { fin(); }, Math.max(4000, partes[i - 1].length * 140 / C.rate));
      function fin() { if (feito) return; feito = true; clearTimeout(seguro); if (g === geracao) setTimeout(prox, 30); }
      u.onend = fin; u.onerror = fin;
      try { SS.speak(u); } catch (e) { fin(); }
    }, 80);
  }
  function espera(ms, fim) { var g = geracao; timer = setTimeout(function () { if (g === geracao) fim(); }, ms); }
  function corta() { geracao++; clearTimeout(timer); timer = null; try { SS.cancel(); } catch (e) {} if (window.Partitura) { try { window.Partitura.parar(); } catch (e) {} } }

  function marca(el) {
    Array.prototype.forEach.call(document.querySelectorAll('.ouvir-lendo'), function (x) { x.classList.remove('ouvir-lendo'); });
    if (el && el.classList) { el.classList.add('ouvir-lendo'); try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }
  }
  function mostra(t, i) { if (!linha) return; linha.textContent = t || ''; prog.textContent = segs.length ? (i + 1) + ' / ' + segs.length : ''; }

  function toca() {
    if (!ativo || pausado) return;
    if (idx >= segs.length) { acabou(); return; }
    var s = segs[idx], g = ++geracao, el = s.el;
    marca(el);
    function seguinte() { if (g !== geracao) return; idx++; toca(); }
    if (s.t === 'fala') { mostra(s.txt, idx); fala(s.txt, seguinte); return; }
    if (s.t === 'abc') {
      if (!C.livres) { idx++; toca(); return; }
      mostra(T('exemplo'), idx);
      fala(T('exemplo'), function () {
        if (g !== geracao) return;
        var b = el.querySelector('.leitor > button'); if (!b) { seguinte(); return; }
        if (/Parar/.test(b.textContent)) b.click();
        b.click();
        var t0 = Date.now();
        (function olha() {
          if (g !== geracao) return;
          if (Date.now() - t0 > 4000 && !/Parar/.test(b.textContent)) { setTimeout(seguinte, 700); return; }
          if (Date.now() - t0 > 120000) { try { b.click(); } catch (e) {} seguinte(); return; }
          timer = setTimeout(olha, 350);
        })();
      });
      return;
    }
    if (s.t === 'quiz') {
      if (!C.livres) { idx++; toca(); return; }
      var txt = T('pergunta') + ' ' + s.q + ' ' + s.ops.map(function (o, i) { return T('opcao') + ' ' + (T(['a', 'b', 'c', 'd'][i]) || (i + 1)) + ': ' + o + '.'; }).join(' ');
      mostra(s.q, idx);
      fala(txt, function () {
        if (g !== geracao) return;
        if (s.cert < 0) { seguinte(); return; }
        fala(T('pensa'), function () {
          espera(5500 + s.ops.length * 1500, function () {
            var ok = s.btns[s.cert]; if (ok) { s.btns.forEach(function (b, i) { b.classList.toggle('certo', i === s.cert); }); }
            var fb = s.el.querySelector('.fb'); if (fb && s.expl) { fb.hidden = false; fb.textContent = s.expl; }
            fala(T('certa') + ' ' + (T(['a', 'b', 'c', 'd'][s.cert]) || (s.cert + 1)) + ': ' + s.ops[s.cert] + '. ' + s.expl, seguinte);
          });
        });
      });
    }
  }
  function acabou() {
    marca(null);
    var prox = C.cont ? view.querySelector('a.btn[href^="#lesson/"]') : null;
    if (prox && /›/.test(prox.textContent)) {
      mostra(T('proxima'), idx - 1); var g = ++geracao, h = prox.getAttribute('href');
      fala(T('proxima'), function () { if (g !== geracao) return; contAuto = true; location.hash = h; });
      return;
    }
    mostra(T('fim'), idx - 1);
    fala(T('fim'), function () { fecha(); });
  }

  /* ---------- sessão ---------- */
  function silencioOn() {
    try {
      if (!silencio) {
        var n = 8000, b = new Uint8Array(44 + n), dv = new DataView(b.buffer), w = function (o, s) { for (var i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
        w(0, 'RIFF'); dv.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, 8000, true); dv.setUint32(28, 8000, true); dv.setUint16(32, 1, true); dv.setUint16(34, 8, true); w(36, 'data'); dv.setUint32(40, n, true);
        for (var i = 0; i < n; i++) b[44 + i] = 128 + (i % 2);
        silencio = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); silencio.loop = true; silencio.volume = 0.02;
      }
      silencio.play().catch(function () {});
    } catch (e) {}
    try {
      if ('mediaSession' in navigator) {
        var h1 = view.querySelector('h1');
        navigator.mediaSession.metadata = new MediaMetadata({ title: h1 ? h1.textContent : document.title, artist: 'Saxovyon', album: 'Ouvir' });
        navigator.mediaSession.setActionHandler('play', retoma); navigator.mediaSession.setActionHandler('pause', pausa);
        navigator.mediaSession.setActionHandler('nexttrack', function () { salta(1); }); navigator.mediaSession.setActionHandler('previoustrack', function () { salta(-1); });
      }
    } catch (e) {}
  }
  function silencioOff() { try { if (silencio) silencio.pause(); } catch (e) {} }
  function ecraOn() { try { if (C.ecra && navigator.wakeLock && !lock) navigator.wakeLock.request('screen').then(function (l) { lock = l; l.addEventListener('release', function () { lock = null; }); }).catch(function () {}); } catch (e) {} }
  function ecraOff() { try { if (lock) lock.release(); } catch (e) {} lock = null; }

  function inicia(a) {
    corta(); segs = apanha(); idx = a || 0; pausado = false;
    if (!segs.length) { ativo = true; abreBarra(); mostra(T('vazio'), 0); fala(T('vazio'), function () { fecha(); }); return; }
    ativo = true; abreBarra(); silencioOn(); ecraOn(); sync(); toca();
    if (!escolheVoz() && vozes().length === 0) { /* vozes ainda a carregar */ }
  }
  function pausa() { if (!ativo) return; pausado = true; corta(); sync(); }
  function retoma() { if (!ativo) { inicia(); return; } pausado = false; sync(); toca(); }
  function salta(d) { if (!ativo) return; corta(); pausado = false; idx = Math.max(0, Math.min(segs.length - 1, idx + d)); sync(); toca(); }
  function fecha() { ativo = false; pausado = false; corta(); marca(null); silencioOff(); ecraOff(); if (barra) barra.hidden = true; if (fab) fab.hidden = !temFab(); document.body.classList.remove('ouvindo'); contAuto = false; }
  function sync() { if (!bPlay) return; bPlay.innerHTML = pausado ? ICON.play : ICON.pause; bPlay.setAttribute('aria-label', pausado ? T('tocar') : T('parar')); }

  /* ---------- interface ---------- */
  var ICON = {
    voz: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
    ant: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M6 6h2v12H6zM9.5 12 18 18V6z"/></svg>',
    seg: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/></svg>',
    cfg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>',
    min: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };
  function temFab() { return !document.body.classList.contains('com-capa') && !/^#assistente/.test(location.hash) && !!view && !!view.firstElementChild; }
  function nav() { var n = document.getElementById('nav'); return n ? n.offsetHeight : 70; }
  function medida() { document.documentElement.style.setProperty('--ouvir-b', (nav() + 10) + 'px'); }

  function monta() {
    fab = document.createElement('button'); fab.type = 'button'; fab.id = 'ouvir-fab'; fab.className = 'ouvir-skip';
    fab.innerHTML = ICON.voz; fab.onclick = function () { if (ativo) { barra.hidden = false; fab.hidden = true; medida(); } else inicia(0); };
    barra = document.createElement('div'); barra.id = 'ouvir-bar'; barra.className = 'ouvir-skip'; barra.setAttribute('role', 'region'); barra.hidden = true;
    barra.innerHTML = '<div class="ob-t"><span class="ob-l" aria-live="polite"></span><span class="ob-p"></span></div>' +
      '<div class="ob-c"><button type="button" data-a="ant">' + ICON.ant + '</button><button type="button" data-a="play" class="big">' + ICON.pause + '</button><button type="button" data-a="seg">' + ICON.seg + '</button>' +
      '<button type="button" data-a="menos" class="v">−</button><span class="ob-v"></span><button type="button" data-a="mais" class="v">+</button></div>' +
      '<div class="ob-f"><button type="button" data-a="cfg">' + ICON.cfg + '</button><button type="button" data-a="min">' + ICON.min + '</button><button type="button" data-a="x">' + ICON.x + '</button></div><div class="ob-d" hidden></div>';
    document.body.appendChild(fab); document.body.appendChild(barra);
    linha = barra.querySelector('.ob-l'); prog = barra.querySelector('.ob-p'); bPlay = barra.querySelector('[data-a=play]'); defs = barra.querySelector('.ob-d');
    barra.onclick = function (ev) {
      var b = ev.target.closest('button'); if (!b) return; var a = b.dataset.a;
      if (a === 'play') { pausado ? retoma() : pausa(); } else if (a === 'ant') salta(-1); else if (a === 'seg') salta(1);
      else if (a === 'menos' || a === 'mais') { C.rate = Math.max(0.5, Math.min(1.8, Math.round((C.rate + (a === 'mais' ? 0.1 : -0.1)) * 10) / 10)); guarda(); velo(); if (ativo && !pausado) { salta(0); } }
      else if (a === 'cfg') { defs.hidden = !defs.hidden; if (!defs.hidden) desenhaDefs(); } else if (a === 'min') { barra.hidden = true; fab.hidden = false; } else if (a === 'x') fecha();
    };
    textos(); medida();
  }
  function textos() { if (!fab) return; fab.setAttribute('aria-label', T('ouvir')); var m = { ant: 'ant', play: 'parar', seg: 'seg', cfg: 'mais', x: 'fechar', min: 'min', menos: 'vel', mais: 'vel' }; Array.prototype.forEach.call(barra.querySelectorAll('[data-a]'), function (b) { if (b.dataset.a !== 'play') b.setAttribute('aria-label', T(m[b.dataset.a])); }); velo(); }
  function velo() { var v = barra && barra.querySelector('.ob-v'); if (v) v.textContent = C.rate.toFixed(1) + '×'; }
  function abreBarra() { barra.hidden = false; fab.hidden = false; document.body.classList.add('ouvindo'); medida(); sync(); }
  function desenhaDefs() {
    var vs = vozes().filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(LANGS[vl()].slice(0, 2).toLowerCase()) === 0; }), at = escolheVoz();
    var h = '<label>' + T('voz') + '<select id="ob-voz">' + vs.map(function (v) { return '<option value="' + v.voiceURI + '"' + (at && at.voiceURI === v.voiceURI ? ' selected' : '') + '>' + v.name + ' (' + v.lang + ')</option>'; }).join('') + '</select></label>';
    if (!vs.length || (at && at.lang && at.lang.replace('_', '-').toLowerCase() !== LANGS[vl()].toLowerCase() && lg() === 'pt')) h += '<p class="ob-n">' + T('semvoz') + '</p>';
    [['livres', 'livres'], ['cont', 'cont'], ['sempre', 'sempre'], ['ecra', 'ecra']].forEach(function (k) { h += '<label class="ob-k"><input type="checkbox" data-k="' + k[0] + '"' + (C[k[0]] ? ' checked' : '') + '> <span>' + T(k[1]) + '</span></label>'; });
    defs.innerHTML = h;
    var sv = defs.querySelector('#ob-voz'); if (sv) sv.onchange = function () { C.voz = sv.value; guarda(); if (ativo && !pausado) salta(0); };
    Array.prototype.forEach.call(defs.querySelectorAll('[data-k]'), function (c) { c.onchange = function () { C[c.dataset.k] = c.checked; guarda(); if (c.dataset.k === 'ecra') { c.checked ? ecraOn() : ecraOff(); } }; });
  }

  /* ---------- ligação ao resto do site ---------- */
  window.addEventListener('hashchange', function () {
    var cont = contAuto; contAuto = false; corta();
    if (cont || C.sempre) { setTimeout(function () { inicia(0); }, 900); return; }
    if (ativo) fecha();
    setTimeout(function () { if (fab) fab.hidden = !temFab(); }, 400);
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && ativo && !pausado) ecraOn(); });
  var mo = new MutationObserver(function () { if (fab && !ativo) fab.hidden = !temFab(); });
  function arranca() {
    monta(); mo.observe(view, { childList: true }); fab.hidden = !temFab();
    if (SS.onvoiceschanged !== undefined) SS.onvoiceschanged = function () { if (defs && !defs.hidden) desenhaDefs(); };
    new MutationObserver(function () { textos(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    window.addEventListener('resize', medida);
    if (C.sempre) setTimeout(function () { if (temFab()) inicia(0); }, 1500);
  }
  window.Ouvir = { inicia: inicia, pausa: pausa, fecha: fecha, config: C, segmentos: function () { return apanha(); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca); else arranca();
})();

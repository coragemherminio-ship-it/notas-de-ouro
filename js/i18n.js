/* Idiomas: português (original), inglês, francês, espanhol, italiano e russo. Bandeiras em vez de palavras. */
(function () {
  'use strict';
  var LANGS = ['pt', 'en', 'fr', 'es', 'it', 'ru', 'de', 'zh'], IDX = { en: 0, fr: 1, es: 2, it: 3, ru: 4 };
  var NOMES = { pt: 'Português', en: 'English', fr: 'Français', es: 'Español', it: 'Italiano', ru: 'Русский', de: 'Deutsch', zh: '中文' };
  var HTMLLANG = { pt: 'pt-PT', en: 'en', fr: 'fr', es: 'es', it: 'it', ru: 'ru', de: 'de', zh: 'zh-CN' };
  var lang = 'pt';
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function key(s) { return s.replace(/\d+/g, '{n}'); }

  var D = {};
  (window.NDO_DICT || []).forEach(function (r) { D[key(norm(r[0]))] = [r[1], r[2], r[3], r[4], r[5]]; });

  // ---- regras para títulos gerados ----
  var NOTA = {
    'Dó': ['C', 'do', 'Do', 'Do', 'до'], 'Ré': ['D', 'ré', 'Re', 'Re', 'ре'], 'Mi': ['E', 'mi', 'Mi', 'Mi', 'ми'], 'Fá': ['F', 'fa', 'Fa', 'Fa', 'фа'],
    'Sol': ['G', 'sol', 'Sol', 'Sol', 'соль'], 'Lá': ['A', 'la', 'La', 'La', 'ля'], 'Si': ['B', 'si', 'Si', 'Si', 'си'],
    'Si bemol': ['B♭', 'si bémol', 'Si bemol', 'Si bemolle', 'си-бемоль'], 'Mi bemol': ['E♭', 'mi bémol', 'Mi bemol', 'Mi bemolle', 'ми-бемоль']
  };
  var MODO = {
    maior: ['major', 'majeur', 'mayor', 'maggiore', 'мажор'],
    menor: ['minor', 'mineur', 'menor', 'minore', 'минор'],
    harm: ['harmonic minor', 'mineur harmonique', 'menor armónica', 'minore armonico', 'гармонический минор']
  };
  function modo(m, harm, i) { return (m === 'maior' ? MODO.maior : harm ? MODO.harm : MODO.menor)[i]; }
  function oit(n, i) {
    if (i === 0) return n + (n > 1 ? ' octaves' : ' octave');
    if (i === 1) return n + (n > 1 ? ' octaves' : ' octave');
    if (i === 2) return n + (n > 1 ? ' octavas' : ' octava');
    if (i === 3) return n + (n > 1 ? ' ottave' : ' ottava');
    return n + (n === 1 ? ' октава' : n < 5 ? ' октавы' : ' октав');
  }
  function regras(t, i) {
    var m;
    if ((m = /^Escala de (.+?) (maior|menor)( \(harmónica\))? \((\d+|uma) (oitava|oitavas)\)$/.exec(t)) && NOTA[m[1]]) {
      var n = m[4] === 'uma' ? 1 : +m[4], nt = NOTA[m[1]][i], h = !!m[3], md = modo(m[2], h, i), o = oit(n, i);
      return [nt + ' ' + md + ' scale (' + o + ')', 'Gamme de ' + nt + ' ' + md + ' (' + o + ')', 'Escala de ' + nt + ' ' + md + ' (' + o + ')', 'Scala di ' + nt + ' ' + md + ' (' + o + ')', 'Гамма ' + nt + ' ' + md + ' (' + o + ')'][i];
    }
    if ((m = /^Arpejo de (.+?) (maior|menor)$/.exec(t)) && NOTA[m[1]]) {
      var a = NOTA[m[1]][i], mm = modo(m[2], false, i);
      return [a + ' ' + mm + ' arpeggio', 'Arpège de ' + a + ' ' + mm, 'Arpegio de ' + a + ' ' + mm, 'Arpeggio di ' + a + ' ' + mm, 'Арпеджио ' + a + ' ' + mm][i];
    }
    if ((m = /^(\d{4}–\d{4}) · (.+)$/.exec(t))) {
      var ps = m[2].split(' / ').map(function (p) { var d = D[key(p)]; return d ? d[i] : p; });
      return m[1] + ' · ' + ps.join(' / ');
    }
    return null;
  }
  var SUBS = [[/\(c\. (\d+)\)/g, ['(c. $1)', '(v. $1)', '(h. $1)', '(ca. $1)', '(ок. $1)']]];

  function trad(txt, i) {
    if (i == null) return null; // alemão e chinês: só tradução automática
    var t = norm(txt); if (!t) return null;
    var d = D[t], nums, k, v;
    if (d) return d[i];
    nums = t.match(/\d+/g);
    if (nums) {
      k = key(t); d = D[k];
      if (d) { v = d[i]; var j = 0; return v.replace(/\{n\}/g, function () { return nums[j++] || ''; }); }
    }
    v = regras(t, i + 0); if (v) return v;
    if (t.indexOf(' · ') > 0) {
      var parts = t.split(' · '), ch = false;
      var out = parts.map(function (p) { var r = trad(p, i); if (r != null && r !== p) { ch = true; return r; } return p; });
      if (ch) return out.join(' · ');
    }
    var s = t, mudou = false;
    SUBS.forEach(function (r) { var n = s.replace(r[0], r[1][i]); if (n !== s) { s = n; mudou = true; } });
    return mudou ? s : null;
  }
  function t(pt) {
    if (lang === 'pt' || pt == null) return pt;
    var r = trad(String(pt), IDX[lang]); return r == null ? pt : r;
  }

  // ---- tradução automática (reserva) ----
  // O que o dicionário não tem vai ao servidor, é traduzido uma só vez e fica guardado para todos (e neste aparelho).
  var MT = {}, mtFila = {}, mtVoo = false, mtTimer = null, mtPausa = 0, mtFalhou = {};
  function mtLer(l) { if (!MT[l]) { try { MT[l] = JSON.parse(localStorage.getItem('ndo_mt_' + l) || '{}'); } catch (e) { MT[l] = {}; } } return MT[l]; }
  function mtGravar(l) { try { localStorage.setItem('ndo_mt_' + l, JSON.stringify(MT[l])); } catch (e) { MT[l] = {}; try { localStorage.removeItem('ndo_mt_' + l); } catch (e2) {} } }
  function mtOk(t) { return t.length > 2 && t.length <= 1500 && /[A-Za-zÀ-ÿ]{3,}/.test(t) && !/^(https?:\/\/|www\.)/.test(t) && t.indexOf('@') < 0; }
  // ficheiros estáticos i18n/<idioma>.json (gerados em avanço, sem depender do servidor)
  var ST = {}, STp = {};
  function stCarrega(l) {
    if (l === 'pt' || ST[l] || STp[l]) return; STp[l] = 1;
    try { fetch('i18n/' + l + '.json?v=251').then(function (r) { return r.ok ? r.json() : {}; }).then(function (d) { ST[l] = d || {}; if (lang === l) mtReaplica(); }).catch(function () { ST[l] = {}; }); } catch (e) { ST[l] = {}; }
  }
  function mtGet(pt) {
    var l = lang; if (l === 'pt') return null;
    var t = norm(pt); if (!t) return null;
    stCarrega(l); if (ST[l] && ST[l][t] != null) return ST[l][t];
    if (!mtOk(t)) return null;
    if (!ST[l]) return null;
    var c = mtLer(l); if (c[t] != null) return c[t];
    if (!(mtFalhou[l + t] > Date.now())) { (mtFila[l] = mtFila[l] || {})[t] = 1; mtAgenda(); }
    return null;
  }
  function mtAgenda() { if (mtTimer || mtVoo) return; mtTimer = setTimeout(mtEnvia, Math.max(400, mtPausa - Date.now())); }
  function mtReaplica() { if (obs) obs.disconnect(); varre(document.body); nota(); ligar(); }
  function mtEnvia() {
    mtTimer = null; var l = lang; if (l === 'pt') return;
    var f = mtFila[l] || {}, ks = Object.keys(f); if (!ks.length) return;
    var N = window.Nuvem; if (!N || !N.sb || !N.sb.functions) { mtTimer = setTimeout(mtEnvia, 1500); return; }
    var lote = [], tam = 0;
    for (var i = 0; i < ks.length && lote.length < 40 && tam < 6000; i++) { lote.push(ks[i]); tam += ks[i].length; }
    lote.forEach(function (k) { delete f[k]; });
    mtVoo = true;
    N.sb.functions.invoke('rapid-endpoint', { body: { modo: 'traduzir', lang: l, textos: lote } }).then(function (r) {
      var d = r && r.data; if (!d || !Array.isArray(d.t)) throw new Error('sem dados');
      var c = mtLer(l), n = 0;
      lote.forEach(function (k, j) { var v = d.t[j]; if (typeof v === 'string' && v.trim()) { c[k] = v; n++; } else mtFalhou[l + k] = Date.now() + 120000; });
      mtGravar(l); if (d.ocupado) mtPausa = Date.now() + 20000;
      if (n && lang === l) mtReaplica();
    }).catch(function () {
      lote.forEach(function (k) { mtFalhou[l + k] = Date.now() + 60000; }); mtPausa = Date.now() + 15000;
    }).then(function () {
      mtVoo = false; if (Object.keys(mtFila[lang] || {}).length) mtAgenda();
    });
  }

  // ---- DOM ----
  var ATTR = ['aria-label', 'placeholder', 'title', 'alt'];
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE)$/;
  var obs = null;
  var ORIG = (typeof WeakMap !== 'undefined') ? new WeakMap() : null;
  function textNode(n) {
    var p = n.parentNode; if (!p || SKIP.test(p.nodeName)) return;
    if (p.closest && p.closest('.abc,.pauta,[data-i18n-skip]')) return;
    var v = n.nodeValue; if (!v || !/\S/.test(v)) return;
    var o = ORIG && ORIG.get(n);
    if (!o || o.out !== v) { o = { pt: v, out: v }; if (ORIG) ORIG.set(n, o); }
    if (lang === 'pt') { if (o.out !== o.pt) { n.nodeValue = o.pt; o.out = o.pt; } return; }
    var r = trad(o.pt, IDX[lang]); if (r == null) r = mtGet(o.pt); if (r == null) { if (o.out !== o.pt) { n.nodeValue = o.pt; o.out = o.pt; } return; }
    var m = /^(\s*)[\s\S]*?(\s*)$/.exec(o.pt);
    var nv = m[1] + r + m[2]; if (nv !== n.nodeValue) n.nodeValue = nv; o.out = nv;
  }
  function attrs(el) {
    if (!el.getAttribute) return;
    ATTR.forEach(function (a) {
      var v = el.getAttribute(a); if (!v) return;
      var k = 'data-i18n-o-' + a, o = el.getAttribute(k), out = el.getAttribute(k + 'o');
      if (o === null || out !== v) { o = v; el.setAttribute(k, v); }
      var r = lang === 'pt' ? o : trad(o, IDX[lang]); if (r == null && lang !== 'pt') r = mtGet(o); if (r == null) r = o;
      if (r !== v) el.setAttribute(a, r);
      el.setAttribute(k + 'o', r);
    });
  }
  function varre(raiz) {
    if (!raiz) return;
    if (raiz.nodeType === 3) { textNode(raiz); return; }
    if (raiz.nodeType !== 1 || (raiz.closest && raiz.closest('.abc,.pauta,[data-i18n-skip]'))) return;
    attrs(raiz);
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) textNode(n); else if (!(n.closest && n.closest('.abc,.pauta'))) attrs(n); }
  }
  function nota() {
    if (lang === 'pt') return;
    var h = location.hash || '';
    var v = document.getElementById('view'); if (!v) return;
    var ex = v.querySelector('.lang-note');
    if (/^#legal\//.test(h)) {
      if (!ex) {
        var s = v.querySelector('.stack') || v, d = document.createElement('div'); d.className = 'lang-note';
        d.textContent = t('Tradução automática, pode conter erros. Em caso de dúvida, vale a versão em português.');
        s.insertBefore(d, s.firstChild);
      }
    } else if (ex) ex.remove();
  }
  var agenda = false, pend = [];
  function observa() { obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR }); }
  function ligar() {
    if (obs) { observa(); return; }
    obs = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(function (n) { pend.push(n); });
        else if (m.type === 'characterData') pend.push(m.target);
        else if (m.type === 'attributes') pend.push(m.target);
      });
      if (!agenda) { agenda = true; (window.requestAnimationFrame || setTimeout)(processa); }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  }
  function processa() {
    agenda = false; var l = pend; pend = [];
    if (lang === 'pt' && !l.length) return;
    obs.disconnect();
    try { l.forEach(function (n) { if (n.nodeType === 2) return; if (document.body.contains(n)) varre(n); }); nota(); } catch (e) {}
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  }

  // ---- bandeiras ----
  var F = {
    pt: '<rect width="24" height="40" fill="#046A38"/><rect x="24" width="36" height="40" fill="#DA291C"/><circle cx="24" cy="20" r="8" fill="#FFD800"/><circle cx="24" cy="20" r="5" fill="#DA291C"/><circle cx="24" cy="20" r="3" fill="#fff"/>',
    en: '<rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="8"/>',
    fr: '<rect width="20" height="40" fill="#0055A4"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#EF4135"/>',
    es: '<rect width="60" height="40" fill="#AA151B"/><rect y="10" width="60" height="20" fill="#F1BF00"/>',
    it: '<rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#CE2B37"/>',
    de: '<rect width="60" height="14" fill="#000"/><rect y="13" width="60" height="14" fill="#DD0000"/><rect y="27" width="60" height="13" fill="#FFCE00"/>',
    zh: '<rect width="60" height="40" fill="#DE2910"/><path d="M12 5l2.4 7.2h7.6l-6.1 4.4 2.3 7.2-6.2-4.5-6.2 4.5 2.4-7.2-6.1-4.4h7.6z" fill="#FFDE00"/><circle cx="27" cy="6" r="1.6" fill="#FFDE00"/><circle cx="31" cy="11" r="1.6" fill="#FFDE00"/><circle cx="31" cy="17" r="1.6" fill="#FFDE00"/><circle cx="27" cy="22" r="1.6" fill="#FFDE00"/>',
    ru: '<rect width="60" height="14" fill="#fff"/><rect y="13" width="60" height="14" fill="#0039A6"/><rect y="27" width="60" height="13" fill="#D52B1E"/>'
  };
  function bandeira(l, cls) { return '<span class="flag ' + (cls || '') + '" aria-hidden="true"><svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" focusable="false">' + F[l] + '</svg></span>'; }
  function botao() {
    return '<span class="langwrap"><button type="button" class="ib langb" id="langb" aria-haspopup="true" aria-expanded="false" aria-label="' + NOMES[lang] + '">' + bandeira(lang) + '</button>' +
      '<div class="langpop" id="langpop" hidden role="menu">' + LANGS.map(function (l) { return '<button type="button" role="menuitem" data-lang="' + l + '" aria-label="' + NOMES[l] + '" aria-pressed="' + (l === lang) + '">' + bandeira(l) + '</button>'; }).join('') + '</div></span>';
  }
  function fila() {
    return '<div class="langrow" role="group" aria-label="' + NOMES[lang] + '">' + LANGS.map(function (l) { return '<button type="button" data-lang="' + l + '" aria-label="' + NOMES[l] + '" aria-pressed="' + (l === lang) + '">' + bandeira(l) + '</button>'; }).join('') + '</div>';
  }

  function guarda(l) { try { localStorage.setItem('ndo_lang', l); } catch (e) {} }
  function le() {
    try { var s = localStorage.getItem('ndo_lang'); if (s && LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var nl = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'pt']).map(function (x) { return String(x).slice(0, 2).toLowerCase(); });
    for (var i = 0; i < nl.length; i++) if (LANGS.indexOf(nl[i]) >= 0) return nl[i];
    return 'en';
  }
  var META = {
    pt: 'Aprende violino e saxofone do zero, de graça: afinador com microfone, lições, partituras, músicas e metrónomo.',
    en: 'Learn violin and saxophone from scratch, for free: microphone tuner, lessons, sheet music, pieces and metronome.',
    fr: 'Apprends le violon et le saxophone de zéro, gratuitement : accordeur à micro, leçons, partitions, morceaux et métronome.',
    es: 'Aprende violín y saxofón desde cero, gratis: afinador con micrófono, lecciones, partituras, piezas y metrónomo.',
    it: 'Impara violino e sassofono da zero, gratis: accordatore con microfono, lezioni, spartiti, brani e metronomo.',
    de: 'Lerne Geige und Saxofon von Grund auf, kostenlos: Stimmgerät mit Mikrofon, Lektionen, Noten, Stücke und Metronom.',
    zh: '免费从零开始学习小提琴和萨克斯：麦克风调音器、课程、乐谱、曲目和节拍器。',
    ru: 'Учитесь играть на скрипке и саксофоне с нуля, бесплатно: тюнер с микрофоном, уроки, ноты, пьесы и метроном.'
  };
  function meta() {
    document.documentElement.lang = HTMLLANG[lang];
    var m = document.querySelector('meta[name=description]'); if (m) m.setAttribute('content', META[lang]);
  }
  function set(l) {
    if (LANGS.indexOf(l) < 0 || l === lang) { fechaPop(); return; }
    lang = l; guarda(l); meta(); fechaPop();
    if (window.NDO_MENU) window.NDO_MENU();
    if (window.NDO && window.NDO.route) window.NDO.route();
    if (obs) obs.disconnect(); varre(document.body); nota(); ligar();
  }
  function fechaPop() { var p = document.getElementById('langpop'), b = document.getElementById('langb'); if (p) p.hidden = true; if (b) b.setAttribute('aria-expanded', 'false'); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang]');
    if (b) { e.preventDefault(); set(b.getAttribute('data-lang')); return; }
    var lb = e.target.closest && e.target.closest('#langb');
    if (lb) { var p = document.getElementById('langpop'); p.hidden = !p.hidden; lb.setAttribute('aria-expanded', String(!p.hidden)); return; }
    if (!(e.target.closest && e.target.closest('.langwrap'))) fechaPop();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechaPop(); });

  lang = le();
  window.NDO_I18N = { t: t, set: set, botao: botao, fila: fila, get lang() { return lang; }, aplicar: varre };
  function arranque() { meta(); if (lang !== 'pt' && window.NDO && window.NDO.route) { try { window.NDO.route(); } catch (e) {} } if (lang !== 'pt') varre(document.body); ligar(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranque); else arranque();
})();

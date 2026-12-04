/* Garante um título principal (h1) em todos os ecrãs, para leitores de ecrã. */
(function () {
  'use strict';
  var v = document.getElementById('view'); if (!v || !window.MutationObserver) return;
  var t = null, o;
  function corrige() {
    if (v.querySelector('h1')) return;
    var nome = (document.title || 'Saxovyon').split(/ [|–—-] /)[0].trim() || 'Saxovyon';
    o.disconnect(); var h = document.createElement('h1'); h.className = 'sr-only'; h.textContent = nome; v.insertBefore(h, v.firstChild); o.observe(v, { childList: true });
  }
  o = new MutationObserver(function () { clearTimeout(t); t = setTimeout(corrige, 150); });
  o.observe(v, { childList: true });
})();

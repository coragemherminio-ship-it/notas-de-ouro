// Consentimento: aviso inicial (armazenamento essencial + YouTube) e termos
(function () {
  'use strict';
  var K = 'ndo_cons', V = 1, bar = null;
  function ler() { try { var o = JSON.parse(localStorage.getItem(K) || 'null'); return o && o.v === V ? o : null; } catch (e) { return null; } }
  function gravar(yt) { try { localStorage.setItem(K, JSON.stringify({ v: V, yt: !!yt, t: new Date().toISOString() })); } catch (e) {} }
  function fecha() { if (bar) { bar.remove(); bar = null; } document.body.classList.remove('com-cons'); }
  function mostra() {
    if (bar) return;
    bar = document.createElement('div');
    bar.id = 'cons'; bar.setAttribute('role', 'dialog'); bar.setAttribute('aria-label', 'Cookies e privacidade');
    bar.innerHTML = '<h3>Cookies e privacidade</h3>' +
      '<p>O Saxovyon usa apenas armazenamento essencial (conta, progresso, definições) e não tem publicidade nem análise. Os vídeos são do YouTube, que pode usar cookies quando carregas em ▶. Aceitas que os vídeos abram dentro do site?</p>' +
      '<p class="small">Ao usar o site aceitas os <a href="#legal/termos">Termos de Utilização</a> e a <a href="#legal/privacidade">Política de Privacidade</a>. Mais em <a href="#legal/cookies">Cookies</a>.</p>' +
      '<div class="row"><button type="button" class="btn" data-c="s">Aceitar tudo</button><button type="button" class="btn ghost" data-c="n">Só o essencial</button></div>';
    bar.addEventListener('click', function (e) {
      var c = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!c) return;
      gravar(c === 's'); fecha();
    });
    document.body.appendChild(bar); document.body.classList.add('com-cons');
  }
  window.NDO_CONS = {
    yt: function () { var o = ler(); return !!(o && o.yt); },
    mostra: mostra,
    // pede autorização do YouTube; chama cb() se já houver ou se aceitar
    pedeYt: function (cb) { if (window.NDO_CONS.yt()) return cb(true); cb(false); },
    aceitaYt: function () { gravar(true); }
  };
  function arranca() {
    if (!ler()) mostra();
    document.addEventListener('click', function (e) {
      var u = e.target.closest && e.target.closest('a[href="#entrar"]');
      if (u && !/^#(entrar|legal)/.test(location.hash)) { try { localStorage.setItem('volta', JSON.stringify({ h: location.hash, t: Date.now() })); } catch (x) {} }
      var a = e.target.closest && e.target.closest('[data-cons]');
      if (a) { e.preventDefault(); mostra(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca); else arranca();
})();

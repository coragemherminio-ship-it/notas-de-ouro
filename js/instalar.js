/* Convite para instalar a app (PWA). Android/Chrome: botão nativo. iPhone: instruções. */
(function () {
  'use strict';
  var T = {
    pt: ['Instalar Saxovyon', 'Abre mais depressa e funciona como uma app, grátis.', 'Instalar', 'Agora não', 'No iPhone: toca em Partilhar e depois em «Adicionar ao ecrã principal».'],
    en: ['Install Saxovyon', 'Opens faster and works like an app, for free.', 'Install', 'Not now', 'On iPhone: tap Share, then “Add to Home Screen”.'],
    fr: ['Installer Saxovyon', 'S’ouvre plus vite et fonctionne comme une appli, gratuitement.', 'Installer', 'Pas maintenant', 'Sur iPhone : touche Partager puis « Sur l’écran d’accueil ».'],
    es: ['Instalar Saxovyon', 'Se abre más rápido y funciona como una app, gratis.', 'Instalar', 'Ahora no', 'En iPhone: toca Compartir y luego «Añadir a pantalla de inicio».'],
    it: ['Installa Saxovyon', 'Si apre più in fretta e funziona come un’app, gratis.', 'Installa', 'Non ora', 'Su iPhone: tocca Condividi e poi «Aggiungi a Home».'],
    ru: ['Установить Saxovyon', 'Открывается быстрее и работает как приложение, бесплатно.', 'Установить', 'Не сейчас', 'На iPhone: нажмите «Поделиться», затем «На экран “Домой”».']
  };
  var ev = null, KEY = 'ndo_inst_ate';
  function lg() { return (window.NDO_I18N && window.NDO_I18N.lang) || 'pt'; }
  function instalada() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  function adiado() { try { return +localStorage.getItem(KEY) > Date.now(); } catch (e) { return false; } }
  function adia() { try { localStorage.setItem(KEY, String(Date.now() + 7 * 864e5)); } catch (e) {} }
  function fecha() { var b = document.getElementById('instbox'); if (b) b.remove(); }
  function mostra(ios) {
    if (instalada() || adiado() || document.getElementById('instbox')) return;
    var t = T[lg()] || T.pt, b = document.createElement('div');
    b.id = 'instbox'; b.setAttribute('data-i18n-skip', ''); b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', t[0]);
    b.innerHTML = '<img src="img/icon-192.png" alt="" width="48" height="48"><div class="it"><b></b><span></span></div>' +
      '<div class="ia"><button type="button" class="ok"></button><button type="button" class="no"></button></div>';
    b.querySelector('b').textContent = t[0];
    b.querySelector('span').textContent = ios ? t[4] : t[1];
    b.querySelector('.ok').textContent = ios ? 'OK' : t[2];
    b.querySelector('.no').textContent = t[3];
    if (ios) b.querySelector('.ok').onclick = function () { adia(); fecha(); };
    else b.querySelector('.ok').onclick = function () {
      var e = ev; ev = null; fecha(); if (!e) return;
      e.prompt(); e.userChoice.then(function (r) { if (r.outcome !== 'accepted') adia(); }).catch(function () {});
    };
    b.querySelector('.no').onclick = function () { adia(); fecha(); };
    document.body.appendChild(b);
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ev = e; setTimeout(function () { mostra(false); }, 2500); });
  window.addEventListener('appinstalled', function () { ev = null; fecha(); });
  var ua = navigator.userAgent || '';
  if (/iphone|ipad|ipod/i.test(ua) && !instalada()) setTimeout(function () { mostra(true); }, 4000);

  /* Botão permanente "Instalar a app" na gaveta do menu: funciona mesmo quando o navegador não oferece o convite. */
  function ios() { return /iphone|ipad|ipod/i.test(navigator.userAgent || ''); }
  function guia() {
    if (document.getElementById('instguia')) return;
    var d = document.createElement('div'); d.id = 'instguia'; d.setAttribute('data-i18n-skip', ''); d.setAttribute('role', 'dialog');
    var pas = ios()
      ? ['Abre o site no Safari.', 'Toca no botão Partilhar (o quadrado com a seta para cima).', 'Escolhe «Adicionar ao ecrã principal».', 'Toca em «Adicionar».']
      : ['Abre o site no Chrome.', 'Toca nos três pontinhos ⋮ no canto de cima.', 'Escolhe «Instalar aplicação» ou «Adicionar ao ecrã inicial».', 'Confirma em «Instalar».'];
    d.innerHTML = '<div class="ig"><b>Instalar Saxovyon no telemóvel</b><ol>' + pas.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><p>Se o teu navegador for outro (Samsung, Firefox, Facebook, Instagram…), abre saxovyon.com no ' + (ios() ? 'Safari' : 'Chrome') + ' e repete.</p><button type="button" class="btn">Percebi</button></div>';
    d.querySelector('button').onclick = function () { d.remove(); };
    d.onclick = function (e) { if (e.target === d) d.remove(); };
    document.body.appendChild(d);
  }
  function instalarAgora() {
    var e = ev;
    if (e) { ev = null; e.prompt(); e.userChoice.catch(function () {}); } else guia();
  }
  window.NDO_INSTALAR = { abre: instalarAgora };
  function poeItem() {
    var g = document.getElementById('gaveta');
    if (!g || g.querySelector('.g-inst') || instalada()) return;
    var fim = g.querySelector('.g-fim'); if (!fim) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'g-inst btn'; b.textContent = '⬇ Instalar a app no telemóvel';
    b.onclick = function () { var c = document.getElementById('burger'); instalarAgora(); };
    fim.parentNode.insertBefore(b, fim);
  }
  try { new MutationObserver(poeItem).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  poeItem();
})();

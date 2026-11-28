/* Convite para instalar a app (PWA). Android/Chrome: botão nativo. iPhone: instruções. */
(function () {
  'use strict';
  var T = {
    pt: ['Instalar Notas de Ouro', 'Abre mais depressa e funciona como uma app, grátis.', 'Instalar', 'Agora não', 'No iPhone: toca em Partilhar e depois em «Adicionar ao ecrã principal».'],
    en: ['Install Notas de Ouro', 'Opens faster and works like an app, for free.', 'Install', 'Not now', 'On iPhone: tap Share, then “Add to Home Screen”.'],
    fr: ['Installer Notas de Ouro', 'S’ouvre plus vite et fonctionne comme une appli, gratuitement.', 'Installer', 'Pas maintenant', 'Sur iPhone : touche Partager puis « Sur l’écran d’accueil ».'],
    es: ['Instalar Notas de Ouro', 'Se abre más rápido y funciona como una app, gratis.', 'Instalar', 'Ahora no', 'En iPhone: toca Compartir y luego «Añadir a pantalla de inicio».'],
    it: ['Installa Notas de Ouro', 'Si apre più in fretta e funziona come un’app, gratis.', 'Installa', 'Non ora', 'Su iPhone: tocca Condividi e poi «Aggiungi a Home».'],
    ru: ['Установить Notas de Ouro', 'Открывается быстрее и работает как приложение, бесплатно.', 'Установить', 'Не сейчас', 'На iPhone: нажмите «Поделиться», затем «На экран “Домой”».']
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
})();

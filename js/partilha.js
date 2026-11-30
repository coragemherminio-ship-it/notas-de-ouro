/* Partilha nas redes sociais: barra em todas as páginas e no menu lateral.
   Ícones dourados acetinados. As ligações "Segue-nos" só aparecem quando o endereço está preenchido em REDES. */
(function () {
  'use strict';
  // Preencher com os endereços das páginas do Saxovyon (ficam escondidos enquanto estiverem vazios)
  var REDES = { instagram: '', facebook: '', youtube: '', tiktok: '' };
  var BASE = 'https://saxovyon.com/';
  var T = {
    pt: ['Partilha com os teus amigos', 'Segue o Saxovyon', 'Ligação copiada ✓', 'Partilhar', 'Copiar ligação', 'Enviar por email', 'Mais opções'],
    en: ['Share with your friends', 'Follow Saxovyon', 'Link copied ✓', 'Share', 'Copy link', 'Send by email', 'More options'],
    fr: ['Partage avec tes amis', 'Suis Saxovyon', 'Lien copié ✓', 'Partager', 'Copier le lien', 'Envoyer par e-mail', 'Plus d\'options'],
    es: ['Comparte con tus amigos', 'Sigue a Saxovyon', 'Enlace copiado ✓', 'Compartir', 'Copiar enlace', 'Enviar por correo', 'Más opciones'],
    it: ['Condividi con i tuoi amici', 'Segui Saxovyon', 'Link copiato ✓', 'Condividi', 'Copia link', 'Invia per email', 'Altre opzioni'],
    ru: ['Поделись с друзьями', 'Подписывайся на Saxovyon', 'Ссылка скопирована ✓', 'Поделиться', 'Копировать ссылку', 'Отправить по почте', 'Ещё']
  };
  function lg() { var l = (window.NDO_I18N && window.NDO_I18N.lang) || 'pt'; return T[l] ? l : 'pt'; }
  function tx(i) { return T[lg()][i]; }

  // ícones (traço dourado acetinado)
  var P = {
    whatsapp: '<path d="M12 3.2a8.8 8.8 0 0 0-7.5 13.4L3.2 20.8l4.3-1.1A8.8 8.8 0 1 0 12 3.2z"/><path d="M9 8.3c0 3.4 2.9 6.3 6.3 6.3l1.2-1.6-2.2-1-.9.8c-.9-.4-1.9-1.4-2.3-2.3l.8-.9-1-2.2z" fill="url(#pgold)" stroke="none"/>',
    facebook: '<path d="M14.2 8.2h2.3V4.9h-2.6c-2.2 0-3.7 1.5-3.7 3.7v2.2H7.7v3.2h2.5v6h3.3v-6h2.5l.5-3.2h-3v-1.9c0-.5.3-.7.7-.7z"/>',
    x: '<path d="M4.5 4.5h3.6l11.4 15h-3.6z"/><path d="M19 4.5l-6.2 6.9M5 19.5l6.2-6.9"/>',
    telegram: '<path d="M20.8 4.6L3.4 11.3l5 1.8 1.9 5.6 2.8-3.4 4.4 3.3z"/><path d="M8.4 13.1l8.4-5.8-6.5 7.4"/>',
    linkedin: '<rect x="4" y="9.5" width="3.2" height="10"/><circle cx="5.6" cy="5.8" r="1.8" fill="url(#pgold)" stroke="none"/><path d="M10.2 9.5v10M10.2 13.4c0-2.2 1.5-3.9 3.7-3.9s3.1 1.5 3.1 3.6v6.4"/>',
    instagram: '<rect x="4" y="4" width="16" height="16" rx="4.6"/><circle cx="12" cy="12" r="3.7"/><circle cx="16.6" cy="7.4" r="1" fill="url(#pgold)" stroke="none"/>',
    youtube: '<rect x="3" y="6" width="18" height="12.4" rx="3.6"/><path d="M10.2 9.4v5.6l4.8-2.8z" fill="url(#pgold)"/>',
    tiktok: '<path d="M13.6 3.8v10.7a3.3 3.3 0 1 1-3.3-3.3"/><path d="M13.6 3.8c.4 2.6 2.1 4.3 4.9 4.5"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.4"/><path d="M4 7.5l8 6 8-6"/>',
    link: '<path d="M10.2 13.8a3.6 3.6 0 0 0 5.1 0l3-3a3.6 3.6 0 0 0-5.1-5.1l-1 1"/><path d="M13.8 10.2a3.6 3.6 0 0 0-5.1 0l-3 3a3.6 3.6 0 0 0 5.1 5.1l1-1"/>',
    share: '<circle cx="6.5" cy="12" r="2.4"/><circle cx="17.5" cy="6" r="2.4"/><circle cx="17.5" cy="18" r="2.4"/><path d="M8.6 10.8l6.8-3.6M8.6 13.2l6.8 3.6"/>'
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="url(#pgold)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[k] + '</svg>'; }

  function defs() {
    if (document.getElementById('pgdefs')) return;
    var d = document.createElement('div'); d.id = 'pgdefs'; d.setAttribute('aria-hidden', 'true');
    d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = '<svg width="0" height="0"><defs><linearGradient id="pgold" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22"><stop offset="0" stop-color="#9A7428"/><stop offset=".3" stop-color="#F7E6AE"/><stop offset=".55" stop-color="#C79A3C"/><stop offset=".8" stop-color="#EFD48A"/><stop offset="1" stop-color="#A87F2E"/></linearGradient></defs></svg>';
    document.body.appendChild(d);
  }

  function dados() {
    var h = document.querySelector('#view h1'), titulo = (h && h.textContent.trim()) || document.title || 'Saxovyon';
    return { url: BASE + (location.hash || ''), titulo: titulo + ' · Saxovyon' };
  }
  function ligas(d) {
    var u = encodeURIComponent(d.url), t = encodeURIComponent(d.titulo);
    return [
      ['whatsapp', 'WhatsApp', 'https://wa.me/?text=' + t + '%20' + u],
      ['facebook', 'Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + u],
      ['x', 'X', 'https://twitter.com/intent/tweet?text=' + t + '&url=' + u],
      ['telegram', 'Telegram', 'https://t.me/share/url?url=' + u + '&text=' + t],
      ['linkedin', 'LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u],
      ['mail', tx(5), 'mailto:?subject=' + t + '&body=' + t + '%0A' + u]
    ];
  }

  function copia(d, aviso) {
    function ok() { if (aviso) { aviso.textContent = tx(2); setTimeout(function () { aviso.textContent = ''; }, 2500); } }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(d.url).then(ok, function () { window.prompt(tx(4), d.url); });
    else window.prompt(tx(4), d.url);
  }

  function barra(mini) {
    var d = dados(), box = document.createElement('section');
    box.className = 'partilha' + (mini ? ' mini' : ''); box.setAttribute('aria-label', tx(3));
    var h = '';
    if (!mini) h += '<h3>' + tx(0) + '</h3>';
    h += '<div class="pbtns">';
    ligas(d).forEach(function (l) {
      var ext = l[2].indexOf('mailto:') !== 0;
      h += '<a class="pbtn" href="' + l[2] + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + ' aria-label="' + l[1] + '" title="' + l[1] + '">' + svg(l[0]) + '</a>';
    });
    h += '<button type="button" class="pbtn" data-a="copia" aria-label="' + tx(4) + '" title="' + tx(4) + '">' + svg('link') + '</button>';
    if (navigator.share) h += '<button type="button" class="pbtn" data-a="nativo" aria-label="' + tx(6) + '" title="' + tx(6) + '">' + svg('share') + '</button>';
    h += '</div><div class="paviso" role="status" aria-live="polite"></div>';
    var seg = [['instagram', 'Instagram'], ['youtube', 'YouTube'], ['facebook', 'Facebook'], ['tiktok', 'TikTok']].filter(function (r) { return /^https:\/\//.test(REDES[r[0]] || ''); });
    if (seg.length) {
      h += '<div class="pseg"><span>' + tx(1) + '</span>';
      seg.forEach(function (r) { h += '<a class="pbtn" href="' + REDES[r[0]] + '" target="_blank" rel="noopener noreferrer" aria-label="' + r[1] + '" title="' + r[1] + '">' + svg(r[0]) + '</a>'; });
      h += '</div>';
    }
    box.innerHTML = h;
    var av = box.querySelector('.paviso');
    box.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button[data-a]'); if (!b) return;
      var dd = dados();
      if (b.getAttribute('data-a') === 'copia') copia(dd, av);
      else if (navigator.share) navigator.share({ title: dd.titulo, text: dd.titulo, url: dd.url }).catch(function () {});
    });
    return box;
  }

  var SEM = /^(admin|login|entrar|conta|profile|perfil|legal|termos|privacidade|cookies|aviso|direitos|fontes|licencas|reset|recuperar)$/;
  function poe() {
    defs();
    var v = document.getElementById('view'); if (!v) return;
    var rota = document.body.getAttribute('data-rota') || '';
    var tem = v.querySelector(':scope > .partilha');
    if (document.body.classList.contains('com-capa') || SEM.test(rota)) { if (tem) tem.remove(); return; }
    if (tem) return;
    if (!v.firstElementChild) return;
    v.appendChild(barra(false));
  }
  function gaveta() {
    var g0 = document.getElementById('gaveta'); if (g0) { var x0 = g0.querySelector('.partilha'); if (x0) x0.remove(); }
    return;
    var g = document.getElementById('gaveta'); if (!g || g.querySelector('.partilha')) return;
    var fim = g.querySelector('.g-fim'), b = barra(true), t = document.createElement('div');
    t.className = 'ptit'; t.textContent = tx(0); b.insertBefore(t, b.firstChild);
    if (fim) g.insertBefore(b, fim); else g.appendChild(b);
  }

  var pend = false;
  function agenda() { if (pend) return; pend = true; requestAnimationFrame(function () { pend = false; poe(); gaveta(); }); }
  function inicia() {
    var v = document.getElementById('view');
    if (v) new MutationObserver(agenda).observe(v, { childList: true });
    window.addEventListener('hashchange', function () { setTimeout(agenda, 60); });
    document.addEventListener('ndo:lang', function () { var o = document.querySelectorAll('.partilha'); for (var i = 0; i < o.length; i++) o[i].remove(); agenda(); });
    agenda();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
  window.NDO_PARTILHA = { redes: REDES, barra: barra };
})();

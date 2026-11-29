/* Músicas originais de Hermínio Coragem (áudio, letra e créditos). */
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var cache = null;
  function carrega() {
    if (cache) return Promise.resolve(cache);
    return fetch('data/musicas-autor.json?v=70').then(function (r) { return r.json(); }).then(function (j) { cache = j; return j; }).catch(function () { return []; });
  }
  function html() {
    return carrega().then(function (L) {
      if (!L.length) return '';
      return '<section class="card mautor"><h3>Músicas originais</h3>' +
        '<p class="muted small" style="margin:0 0 10px">Letra e música de <b>Hermínio Coragem</b>, criadas com apoio de inteligência artificial. © Hermínio Coragem. Todos os direitos reservados: podes ouvir e aprender, mas não copies nem uses sem autorização. Partituras para violino e saxofone em preparação.</p>' +
        L.map(function (m) {
          return '<details class="mus"><summary><b data-i18n-skip>' + esc(m.t) + '</b><span class="muted small" data-i18n-skip>' + esc(m.e) + '</span></summary>' +
            '<audio controls preload="none" src="' + esc(m.audio) + '" style="width:100%;margin:8px 0"></audio>' +
            '<div class="letra" data-i18n-skip>' + m.sec.map(function (s) {
              return (s.t ? '<h4>' + esc(s.t) + '</h4>' : '') + '<p>' + s.l.map(esc).join('<br>') + '</p>';
            }).join('') + '</div></details>';
        }).join('') + '</section>';
    });
  }
  window.NDO_MAUTOR = { html: html };
})();

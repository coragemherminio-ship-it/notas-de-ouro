/* Músicas originais de Hermínio Coragem (áudio, letra e créditos). */
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var cache = null, PART = null;
  function partes() {
    if (PART) return Promise.resolve(PART);
    return fetch('data/partituras-autor.json?v=71').then(function (r) { return r.json(); }).then(function (j) { PART = j; return j; }).catch(function () { return {}; });
  }
  function carrega() {
    if (cache) return Promise.resolve(cache);
    return fetch('data/musicas-autor.json?v=71').then(function (r) { return r.json(); }).then(function (j) { cache = j; return j; }).catch(function () { return []; });
  }
  function html() {
    return Promise.all([carrega(), partes()]).then(function (R) {
      var L = R[0], P = R[1];
      if (!L.length) return '';
      return '<section class="card mautor"><h3>Músicas originais</h3>' +
        '<p class="muted small" style="margin:0 0 10px">Letra e música de <b>Hermínio Coragem</b>, criadas com apoio de inteligência artificial. © Hermínio Coragem. Todos os direitos reservados: podes ouvir e aprender, mas não copies nem uses sem autorização. As partituras são <b>rascunhos automáticos</b>, tirados da voz: servem de ponto de partida e devem ser afinados de ouvido no editor.</p>' +
        L.map(function (m) {
          return '<details class="mus"><summary><b data-i18n-skip>' + esc(m.t) + '</b><span class="muted small" data-i18n-skip>' + esc(m.e) + '</span></summary>' +
            '<audio controls preload="none" src="' + esc(m.audio) + '" style="width:100%;margin:8px 0"></audio>' +
            (P[m.id] ? '<div class="row" style="margin:6px 0"><button type="button" class="btn ghost sm" data-ab="' + m.id + '" data-av="violino">Partitura violino</button><button type="button" class="btn ghost sm" data-ab="' + m.id + '" data-av="alto">Partitura sax alto</button><button type="button" class="btn ghost sm" data-ab="' + m.id + '" data-av="tenor">Partitura sax tenor</button></div>' : '') +
            '<div class="letra" data-i18n-skip>' + m.sec.map(function (s) {
              return (s.t ? '<h4>' + esc(s.t) + '</h4>' : '') + '<p>' + s.l.map(esc).join('<br>') + '</p>';
            }).join('') + '</div></details>';
        }).join('') + '</section>';
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ab]');
    if (!b || !PART) return;
    var abc = (PART[b.getAttribute('data-ab')] || {})[b.getAttribute('data-av')];
    if (abc && window.NDO_EST_APLICA) { window.NDO_EST_APLICA(abc, b.getAttribute('data-av')); var ed = document.getElementById('ed'); if (ed) ed.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  });
  window.NDO_MAUTOR = { html: html };
})();

/* Músicas originais de Hermínio Coragem (áudio, letra e créditos). */
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var cache = null, PART = null, AUD = {};
  function partes() {
    if (PART) return Promise.resolve(PART);
    return fetch('data/partituras-autor.json?v=116').then(function (r) { return r.json(); }).then(function (j) { PART = j; return j; }).catch(function () { return {}; });
  }
  function carrega() {
    if (cache) return Promise.resolve(cache);
    return fetch('data/musicas-autor.json?v=116').then(function (r) { return r.json(); }).then(function (j) { cache = j; j.forEach(function (m) { if (m.audio) AUD[m.id] = 1; }); return j; }).catch(function () { return []; });
  }
  var VN = [['violino', 'Violino'], ['sax-alto', 'Sax alto'], ['sax-tenor', 'Sax tenor']];
  function logado() { var N = window.Nuvem; return !!(N && N.dentro && N.dentro()); }
  function pdfs(id) {
    if (!logado()) return '<div class="tip" style="margin:6px 0">Para descarregar as partituras e a música, <a href="#entrar" data-volta>entra ou cria conta grátis</a>.</div>';
    return '<div class="row" style="margin:6px 0">' + VN.map(function (v) {
      return '<a class="btn ghost sm" download href="pdf/' + id + '-' + v[0] + '.pdf">PDF ' + v[1] + '</a>';
    }).join('') + (AUD[id] ? '<a class="btn ghost sm" download href="audio/' + id + '.mp3">Música completa (MP3)</a>' : '') + '</div>';
  }
  function forum() {
    return Promise.resolve(window.Nuvem && window.Nuvem.espera).then(carrega).then(function (L) {
      if (!L.length) return '';
      return '<section class="card mautor"><img src="img/capa-musicas.jpg" alt="Violino dourado com o nome Hermínio Coragem" style="width:100%;border-radius:12px;display:block;margin-bottom:10px" loading="lazy">' +
        '<span class="kicker">Fixado</span><h3>Músicas originais de Hermínio Coragem</h3>' +
        '<p class="muted small" style="margin:0 0 8px">Canções com letra e música de Hermínio Coragem, criadas com apoio de inteligência artificial. Descarrega as partituras em PDF (rascunhos automáticos, para afinar de ouvido) e ouve as músicas no Estúdio. © Hermínio Coragem. Todos os direitos reservados.</p>' +
        L.map(function (m) { return '<div style="margin:8px 0"><b data-i18n-skip>' + esc(m.t) + '</b>' + pdfs(m.id) + '</div>'; }).join('') +
        '<a class="btn full" href="#estudio">Ouvir e ver as letras no Estúdio</a></section>';
    });
  }
  function html() {
    return Promise.all([carrega(), partes(), Promise.resolve(window.Nuvem && window.Nuvem.espera)]).then(function (R) {
      var L = R[0], P = R[1];
      if (!L.length) return '';
      return '<section class="card mautor"><img src="img/capa-musicas.jpg" alt="Violino dourado com o nome Hermínio Coragem" style="width:100%;border-radius:12px;display:block;margin-bottom:10px" loading="lazy"><h3>Músicas originais</h3>' +
        '<p class="muted small" style="margin:0 0 10px">Letra e música de <b>Hermínio Coragem</b>, criadas com apoio de inteligência artificial. © Hermínio Coragem. Todos os direitos reservados: podes ouvir e aprender, mas não copies nem uses sem autorização. As partituras são <b>rascunhos automáticos</b>, tirados da voz: servem de ponto de partida e devem ser afinados de ouvido no editor.</p>' +
        L.map(function (m) {
          return '<details class="mus"><summary><b data-i18n-skip>' + esc(m.t) + '</b><span class="muted small" data-i18n-skip>' + esc(m.e) + '</span></summary>' +
            (m.audio ? '<audio controls preload="none" src="' + esc(m.audio) + '" style="width:100%;margin:8px 0"></audio>' : '') +
            pdfs(m.id) + (P[m.id] ? '<div class="row" style="margin:6px 0"><button type="button" class="btn ghost sm" data-ab="' + m.id + '" data-av="violino">Partitura violino</button><button type="button" class="btn ghost sm" data-ab="' + m.id + '" data-av="alto">Partitura sax alto</button><button type="button" class="btn ghost sm" data-ab="' + m.id + '" data-av="tenor">Partitura sax tenor</button></div>' : '') +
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
  window.NDO_MAUTOR = { html: html, forum: forum };
})();

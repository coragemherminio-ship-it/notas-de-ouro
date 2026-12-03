/* Biblioteca: compositores e grandes mestres com retrato (Wikimedia, domínio público), obras e ligação às partituras originais (IMSLP). */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  function tr(s) { return window.NDO_I18N ? window.NDO_I18N.t(s) : s; }
  var IM = 'https://imslp.org/wiki/Category:';
  var MES = window.NDO_MESTRES || { violino: [], saxofone: [] };

  // compositores extra em domínio público (autor falecido há mais de 70 anos)
  var EXTRA = [
    { n: 'Joseph Haydn', a: '1732–1809', p: 'Áustria', s: 'Haydn,_Joseph', w: 'Joseph_Haydn', o: [] },
    { n: 'Carl Maria von Weber', a: '1786–1826', p: 'Alemanha', s: 'Weber,_Carl_Maria_von', w: 'Carl_Maria_von_Weber', o: [] },
    { n: 'Scott Joplin', a: '1868–1917', p: 'Estados Unidos', s: 'Joplin,_Scott', w: 'Scott_Joplin', o: [] },
    { n: 'George Frideric Handel', a: '1685–1759', p: 'Alemanha / Inglaterra', s: 'Handel,_George_Frideric', w: 'George_Frideric_Handel', o: ['Sonatas para violino e baixo contínuo', 'Water Music'] },
    { n: 'Franz Schubert', a: '1797–1828', p: 'Áustria', s: 'Schubert,_Franz', w: 'Franz_Schubert', o: ['Sonatinas para violino e piano, D. 384, 385, 408', 'Ave Maria'] },
    { n: 'Felix Mendelssohn', a: '1809–1847', p: 'Alemanha', s: 'Mendelssohn,_Felix', w: 'Felix_Mendelssohn', o: ['Concerto para violino em Mi menor, Op. 64', 'Canções sem palavras'] },
    { n: 'Frédéric Chopin', a: '1810–1849', p: 'Polónia / França', s: 'Chopin,_Frédéric', w: 'Frédéric_Chopin', o: ['Noturnos', 'Valsas'] },
    { n: 'Robert Schumann', a: '1810–1856', p: 'Alemanha', s: 'Schumann,_Robert', w: 'Robert_Schumann', o: ['Cenas da infância (Kinderszenen)', 'Álbum para a juventude'] },
    { n: 'Franz Liszt', a: '1811–1886', p: 'Hungria', s: 'Liszt,_Franz', w: 'Franz_Liszt', o: ['Sonhos de amor', 'Rapsódias húngaras'] },
    { n: 'Johannes Brahms', a: '1833–1897', p: 'Alemanha', s: 'Brahms,_Johannes', w: 'Johannes_Brahms', o: ['Concerto para violino, Op. 77', 'Danças húngaras'] },
    { n: 'Camille Saint-Saëns', a: '1835–1921', p: 'França', s: 'Saint-Saëns,_Camille', w: 'Camille_Saint-Saëns', o: ['Introdução e Rondó Caprichoso, Op. 28', 'O Cisne'] },
    { n: 'Pyotr Ilyich Tchaikovsky', a: '1840–1893', p: 'Rússia', s: 'Tchaikovsky,_Pyotr', w: 'Pyotr_Ilyich_Tchaikovsky', o: ['Concerto para violino, Op. 35', 'Melodia, Op. 42'] },
    { n: 'Antonín Dvořák', a: '1841–1904', p: 'Chéquia', s: 'Dvořák,_Antonín', w: 'Antonín_Dvořák', o: ['Humoresque, Op. 101 n.º 7', 'Danças eslavas'] },
    { n: 'Edvard Grieg', a: '1843–1907', p: 'Noruega', s: 'Grieg,_Edvard', w: 'Edvard_Grieg', o: ['Peças líricas', 'Peer Gynt'] },
    { n: 'Edward Elgar', a: '1857–1934', p: 'Reino Unido', s: 'Elgar,_Edward', w: 'Edward_Elgar', o: ['Salut d\'Amour, Op. 12', 'Concerto para violino, Op. 61'] },
    { n: 'Gabriel Fauré', a: '1845–1924', p: 'França', s: 'Fauré,_Gabriel', w: 'Gabriel_Fauré', o: ['Sonata para violino n.º 1, Op. 13', 'Pavane'] }
  ];
  var WIKI = { 'Niccolò Paganini': 'Niccolò_Paganini', 'Joseph Joachim': 'Joseph_Joachim', 'Henryk Wieniawski': 'Henryk_Wieniawski', 'Pablo de Sarasate': 'Pablo_de_Sarasate', 'Eugène Ysaÿe': 'Eugène_Ysaÿe', 'Alexander Glazunov': 'Alexander_Glazunov' };
  function lista() {
    var seen = {}, out = [];
    var tag = [];
    ['violino', 'saxofone', 'piano', 'viola', 'guitarra'].forEach(function (k) { (MES[k] || []).forEach(function (m) { tag.push([k, m]); }); });
    EXTRA.forEach(function (m) { tag.push([null, m]); });
    tag.forEach(function (tm) {
      var m = tm[1], k = tm[0];
      if (!m.pd && !m.w && m.pd !== undefined) return;     // só domínio público
      if (m.pd === false) return;
      if (seen[m.n]) { if (k && seen[m.n].i.indexOf(k) < 0) seen[m.n].i.push(k); return; }
      var o = { n: m.n, a: m.a, p: m.p, s: m.s, t: m.t, o: m.o || [], w: m.w || WIKI[m.n] || m.n.replace(/ /g, '_'), i: k ? [k] : [] };
      seen[m.n] = o; out.push(o);
    });
    out.sort(function (x, y) { var d = nPecas(y).length - nPecas(x).length; return d || apelido(x.n).localeCompare(apelido(y.n)); });
    return out;
  }
  function apelido(n) { var p = n.split(' '); return p[p.length - 1]; }
  function slug(n) { return n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function nPecas(c) {
    var ap = apelido(c.n).toLowerCase(), re = new RegExp('(^|[^a-zà-ú])' + ap.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-zà-ú])');
    var a = (window.MUSICAS || []).filter(function (m) { return m.fonte && m.fonte.autor && re.test(m.fonte.autor.toLowerCase()); });
    var b = (window.NDO_OBRAS || []).filter(function (o) { return re.test(o.c.toLowerCase()); }).map(function (o) { return { id: o.id, obra: true, titulo: o.t, autor: o.mv, lv: o.lv }; });
    return a.concat(b);
  }
  function hrefPeca(m) { return m.obra ? '#obra/' + m.id : '#song/' + m.id; }
  function comObras(f) { return (window.NDO_OBRAS_LOAD ? window.NDO_OBRAS_LOAD() : Promise.resolve()).catch(function () {}).then(f); }

  // ---- retratos (API da Wikipédia, com cache) ----
  var FOTOS = {}; try { FOTOS = JSON.parse(localStorage.getItem('ndo_fotos2') || '{}'); } catch (e) {}
  function guardaFotos() { try { localStorage.setItem('ndo_fotos2', JSON.stringify(FOTOS)); } catch (e) {} }
  function pedeFotos(ws, depois) {
    var falta = ws.filter(function (w) { return !(w in FOTOS); });
    if (!falta.length) return depois();
    var lotes = [], i; for (i = 0; i < falta.length; i += 40) lotes.push(falta.slice(i, i + 40));
    Promise.all(lotes.map(function (l) {
      var url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&pithumbsize=240&titles=' + encodeURIComponent(l.join('|').replace(/_/g, ' '));
      return fetch(url).then(function (r) { return r.json(); }).then(function (j) {
        var q = j.query || {}, map = {};
        (q.redirects || []).forEach(function (r) { map[r.to] = r.from; });
        (q.normalized || []).forEach(function (r) { map[r.to] = map[r.to] || r.from; });
        Object.keys(q.pages || {}).forEach(function (k) {
          var p = q.pages[k], from = map[p.title] || p.title;
          if (p.thumbnail) FOTOS[from.replace(/ /g, '_')] = p.thumbnail.source;
          FOTOS[p.title.replace(/ /g, '_')] = p.thumbnail ? p.thumbnail.source : '';
        });
        l.forEach(function (w) { if (!(w in FOTOS)) FOTOS[w] = ''; });
      }).catch(function () {});
    })).then(function () { guardaFotos(); depois(); });
  }
  function ini(n) { var p = n.split(' '); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function avatar(c, grande) {
    var u = FOTOS[c.w];
    return '<span class="ret' + (grande ? ' g' : '') + '" data-w="' + esc(c.w) + '" data-i18n-skip>' + (u ? '<img src="' + esc(u) + '" alt="' + esc(c.n) + '" loading="lazy" referrerpolicy="no-referrer">' : '<b>' + esc(ini(c.n)) + '</b>') + '</span>';
  }
  function poeFotos() {
    $$('.ret[data-w]').forEach(function (e) {
      var u = FOTOS[e.dataset.w]; if (u && !e.querySelector('img')) { var im = new Image(); im.alt = ''; im.referrerPolicy = 'no-referrer'; im.onload = function () { e.innerHTML = ''; e.appendChild(im); }; im.src = u; }
    });
  }

  // ---- páginas ----
  var Q = '', FI = true;
  function pgBiblioteca() { comObras(pgBiblioteca2); }
  function pgBiblioteca2() {
    var L = lista();
    function linhas() {
      var q = Q.trim().toLowerCase();
      var ik = A.S().inst;
      var f = L.filter(function (c) { return nPecas(c).length > 0 && (!FI || c.i.indexOf(ik) >= 0) && (!q || c.n.toLowerCase().indexOf(q) >= 0 || c.p.toLowerCase().indexOf(q) >= 0); });
      if (!f.length) return '<p class="muted">' + (FI && !q ? 'Ainda não temos peças de compositores para tocar neste instrumento. Toca em «Todos» para ver os de outros instrumentos, ou abre «Mestres e intérpretes» para conhecer a sua história.' : tr('Nenhum compositor encontrado.')) + '</p>';
      return f.map(function (c) {
        var np = nPecas(c).length;
        return '<a class="comp" href="#compositor/' + slug(c.n) + '">' + avatar(c) + '<span class="cn"><b data-i18n-skip>' + esc(c.n) + '</b><span data-i18n-skip>' + esc(c.a) + '</span></span>' + (np ? '<span class="cnt" data-i18n-skip>' + np + '</span>' : '') + '<span class="chev" aria-hidden="true">›</span></a>';
      }).join('');
    }
    view.innerHTML = '<div class="stack"><div><span class="kicker">Biblioteca</span><h1>Compositores</h1></div>' +
      '<a class="btn ghost full" href="#artistas">Mestres e intérpretes por instrumento (violino, saxofone, piano, viola, guitarra portuguesa e bateria)</a>' +
      (A.S().inst !== 'bateria' ? '<div class="chips" role="group" aria-label="Filtro"><button type="button" data-fi="1" aria-pressed="' + FI + '">Para o meu instrumento</button><button type="button" data-fi="0" aria-pressed="' + !FI + '">Todos</button></div>' : '') +
      '<input id="bq" type="search" class="busca" placeholder="Procurar compositor" aria-label="Procurar compositor" value="' + esc(Q) + '" autocomplete="off">' +
      '<div class="comps" id="comps">' + linhas() + '</div>' +
      '<p class="small muted">Só autores em domínio público (falecidos há mais de 70 anos). Só aparecem os compositores com peças para tocar aqui, com partitura e som. Retratos: Wikimedia Commons / Wikipédia.</p></div>';
    $$('[data-fi]').forEach(function (b) { b.onclick = function () { FI = b.dataset.fi === '1'; pgBiblioteca2(); }; });
    $('#bq').oninput = function () { Q = this.value; $('#comps').innerHTML = linhas(); poeFotos(); };
    pedeFotos(L.map(function (c) { return c.w; }), poeFotos);
  }
  function pgCompositor(p) { comObras(function () { pgCompositor2(p); }); }
  function pgCompositor2(p) {
    var L = lista(), c = L.filter(function (x) { return slug(x.n) === p[1]; })[0];
    if (!c) { location.hash = '#biblioteca'; return; }
    var np = nPecas(c);
    var h = '<div class="stack"><a class="small" href="#biblioteca">‹ Compositores</a><div class="chead">' + avatar(c, true) + '<div><h1 data-i18n-skip>' + esc(c.n) + '</h1><span class="muted" data-i18n-skip>' + esc(c.a) + ' · ' + esc(c.p) + '</span><br><span class="est pd">Domínio público</span></div></div>';
    if (np.length) h += '<h3>Para tocar</h3><div class="comps">' + np.map(function (m) { return '<a class="comp" href="' + hrefPeca(m) + '"><span class="cn"><b data-i18n-skip>' + esc(m.titulo) + '</b><span data-i18n-skip>' + esc(m.autor) + '</span></span>' + (m.lv ? '<span class="nv n' + m.lv + '">' + m.lv + '</span>' : '') + '<span class="chev">›</span></a>'; }).join('') + '</div>';
    h += '<div class="row">' + (window.NDO_VIDEO && window.NDO_VIDEO.pessoa ? window.NDO_VIDEO.pessoa(c.n) : '') + '<a class="btn ghost sm" target="_blank" rel="noopener noreferrer" href="' + IM + encodeURI(c.s || c.n.replace(/ /g, '_')) + '">Edições originais (site externo, IMSLP)</a></div>' +
      (np.length ? '' : '<p class="muted">Ainda não temos peças deste compositor para tocar aqui. <a href="#artistas">Ver a sua história em Mestres e intérpretes</a>.</p>') + '<p class="small muted">As partituras do IMSLP são digitalizações das edições originais. Verifica sempre a licença indicada em cada página. As gravações modernas têm direitos próprios.</p></div>';
    view.innerHTML = h;
    pedeFotos([c.w], poeFotos);
  }
  window.NDO_BIB = { pecas: nPecas, slug: slug };
  (window.NDO_ROTAS = window.NDO_ROTAS || {});
  window.NDO_ROTAS.biblioteca = pgBiblioteca; window.NDO_ROTAS.compositor = pgCompositor;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.biblioteca = 'songs'; window.NDO_NAV.compositor = 'songs';
  if (/^#(biblioteca|compositor)/.test(location.hash)) A.route();
})();

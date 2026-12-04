/* Pesquisa direta no site: lições, músicas, partituras, compositores, mestres, dicionário e páginas. */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, esc = A.esc;
  var IDX = null, carregando = null;

  function norm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function slug(n) { return String(n).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function limpa(x) { return String(x || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function add(tipo, t, sub, h, extra) { IDX.push({ tp: tipo, t: t, s: sub || '', h: h, n: norm(t), nx: norm((sub || '') + ' ' + (extra || '')) }); }

  var NOME_INST = { violino: 'Violino', saxofone: 'Saxofone', piano: 'Piano', viola: 'Viola clássica', guitarra: 'Guitarra portuguesa', bateria: 'Bateria', teoria: 'Teoria musical', partituras: 'Leitura de partituras', ensino: 'Ensino da música', superior: 'Música (nível superior)' };

  function constroi() {
    IDX = [];
    // páginas: tudo o que está no menu lateral
    var vistos = {};
    Array.prototype.forEach.call(document.querySelectorAll('#gaveta .g-nav a[href^="#"]'), function (a) {
      var h = a.getAttribute('href'), t = (a.textContent || '').trim(); if (!t || h === '#' || vistos[h]) return; vistos[h] = 1; add('Páginas', t, '', h);
    });
    [['Perfil e gravações', '#profile'], ['Treino de ouvido', '#train'], ['Plano de estudo', '#plano'], ['Agenda de concertos', '#agenda'], ['Dicionário de música', '#dicionario'], ['Coleções de música tradicional', '#colecoes'], ['Mestres e intérpretes', '#artistas']].forEach(function (x) { if (!vistos[x[1]]) add('Páginas', x[0], '', x[1]); });
    // lições
    var C = window.CURSO || {};
    Object.keys(C).forEach(function (k) {
      (C[k] || []).forEach(function (l) { if (l && l.id) add('Lições', l.titulo, (NOME_INST[k] || k) + (l.sub ? ' · ' + limpa(l.sub) : ''), '#lesson/' + l.id, limpa(l.obj) + ' ' + (NOME_INST[k] || k)); });
    });
    // músicas
    (window.MUSICAS || []).forEach(function (m) { add('Músicas', m.titulo, m.autor || '', '#song/' + m.id, limpa(m.hist) + ' ' + limpa(m.dica)); });
    // mestres
    var M = window.NDO_MESTRES || {};
    Object.keys(M).forEach(function (k) { (M[k] || []).forEach(function (m) { add('Mestres e intérpretes', m.n, (NOME_INST[k] || k) + (m.p ? ' · ' + m.p : ''), '#artistas', limpa(m.t) + ' ' + (m.o || []).join(' ')); }); });
    // dicionário
    (window.NDO_DIC_T || []).forEach(function (d) { add('Dicionário', d[0], limpa(d[1]).slice(0, 110), '#dicionario', limpa(d[1])); });
  }

  function carregaObras() {
    if (carregando) return carregando;
    carregando = fetch('data/obras.json').then(function (r) { return r.ok ? r.json() : []; }).then(function (j) {
      var lista = Array.isArray(j) ? j : (j.obras || []), comp = {};
      lista.forEach(function (o) {
        add('Obras completas', o.t + (o.mv ? ' · ' + o.mv : ''), o.c + (o.p ? ' · ' + o.p : ''), '#obra/' + o.id, o.c);
        if (o.c && !comp[o.c]) { comp[o.c] = 1; add('Compositores', o.c, o.a || '', '#compositor/' + slug(o.c)); }
      });
    }).catch(function () {});
    return carregando;
  }

  var ORDEM = ['Páginas', 'Lições', 'Músicas', 'Obras completas', 'Compositores', 'Mestres e intérpretes', 'Dicionário'];
  function procura(q) {
    var tk = norm(q).split(' ').filter(Boolean); if (!tk.length) return [];
    var res = [];
    IDX.forEach(function (e) {
      var pts = 0;
      for (var i = 0; i < tk.length; i++) {
        var t = tk[i], p;
        if (e.n.indexOf(t) === 0) p = 6; else if (e.n.indexOf(' ' + t) >= 0) p = 5; else if (e.n.indexOf(t) >= 0) p = 3; else if (e.nx.indexOf(t) >= 0) p = 1; else return;
        pts += p;
      }
      if (e.n === tk.join(' ')) pts += 6;
      res.push({ e: e, p: pts });
    });
    res.sort(function (a, b) { return b.p - a.p || ORDEM.indexOf(a.e.tp) - ORDEM.indexOf(b.e.tp); });
    return res.map(function (r) { return r.e; });
  }

  function desenha(q, el) {
    var r = procura(q);
    if (!q.trim()) { el.innerHTML = '<p class="muted">Escreve o que procuras: uma lição, uma música, um compositor, uma palavra de música, um instrumento…</p>'; return; }
    if (!r.length) { el.innerHTML = '<div class="card"><h3>Não encontrámos nada para "' + esc(q) + '"</h3><p class="muted" style="margin:0">Tenta outra palavra, ou procura só uma parte (por exemplo "arco" ou "bach"). Também podes ver as <a href="#colecoes">coleções de música tradicional</a> ou o <a href="#dicionario">dicionário</a>.</p></div>'; return; }
    var grupos = {}; r.slice(0, 120).forEach(function (e) { (grupos[e.tp] = grupos[e.tp] || []).push(e); });
    var h = '<p class="muted small" role="status">' + r.length + (r.length === 1 ? ' resultado' : ' resultados') + '</p>';
    ORDEM.forEach(function (tp) {
      var g = grupos[tp]; if (!g) return;
      h += '<h2 class="pq-h">' + tp + '</h2><div class="pq-l">' + g.slice(0, 20).map(function (e) {
        return '<a class="lesson" href="' + esc(e.h) + '"><span class="t"><b data-i18n-skip>' + esc(e.t) + '</b>' + (e.s ? '<span data-i18n-skip>' + esc(e.s) + '</span>' : '') + '</span></a>';
      }).join('') + '</div>';
    });
    el.innerHTML = h;
  }

  function pg(p) {
    var q0 = p && p[1] ? decodeURIComponent(p.slice(1).join('/')) : '';
    view.innerHTML = '<div class="stack"><div><span class="kicker">Procurar</span><h1>Pesquisar no Saxovyon</h1></div>' +
      '<form class="pq-f" role="search"><input id="pq" type="search" placeholder="Pesquisar lições, músicas, compositores…" aria-label="Pesquisar no site" autocomplete="off" autocapitalize="off" enterkeyhint="search" value="' + esc(q0) + '"><button class="btn" type="submit" aria-label="Pesquisar">🔎</button></form>' +
      '<div id="pqr"><p class="muted">A preparar a pesquisa…</p></div></div>';
    var inp = document.getElementById('pq'), out = document.getElementById('pqr'), tm = null;
    function corre() { desenha(inp.value, out); try { history.replaceState(null, '', '#pesquisa/' + encodeURIComponent(inp.value.trim())); } catch (e) {} }
    function pronto() { if (!IDX) constroi(); carregaObras().then(function () { if (document.getElementById('pq') === inp) desenha(inp.value, out); }); desenha(inp.value, out); }
    inp.oninput = function () { clearTimeout(tm); tm = setTimeout(corre, 120); };
    inp.closest('form').onsubmit = function (e) { e.preventDefault(); clearTimeout(tm); corre(); inp.blur(); };
    pronto();
    if (!q0) { try { inp.focus(); } catch (e) {} }
  }
  window.NDO_ROTAS = window.NDO_ROTAS || {}; window.NDO_ROTAS.pesquisa = pg;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.pesquisa = '';
  /* o índice reconstrói-se quando a língua ou os dados mudam */
  window.NDO_PESQUISA = { reset: function () { IDX = null; carregando = null; } };
  if (/^#pesquisa(\/|$)/.test(location.hash)) A.route();
})();

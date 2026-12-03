/* Coleções históricas em domínio público: Ryan's Mammoth Collection (1883) e O'Neill's Music of Ireland (1903). */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  function tr(s) { return window.NDO_I18N ? window.NDO_I18N.t(s) : s; }
  var COL = {
    ryan: { nome: "Ryan's Mammoth Collection", ano: '1883', pub: 'Boston: Elias Howe', enc: 'Transcrição ABC de Ray Davies e outros colaboradores', desc: 'Reels, hornpipes, jigs e danças americanas e escocesas: o repertório clássico do violino tradicional.' },
    oneill: { nome: "O'Neill's Music of Ireland", ano: '1903', pub: 'Chicago: Lyon & Healy', enc: 'Transcrição ABC de Norbert Paap', desc: 'Jigs, reels, árias e canções irlandesas, recolhidas pelo capitão Francis O\'Neill.' }
  };
  var DADOS = {}, ST = { col: 'ryan', nivel: 0, tipo: '', q: '', meu: true, pag: 1 };
  var PAG = 40;
  function carrega(c) {
    if (DADOS[c]) return Promise.resolve(DADOS[c]);
    return fetch('data/' + c + '.json').then(function (r) { if (!r.ok) throw new Error('x'); return r.json(); }).then(function (j) { DADOS[c] = j; return j; });
  }
  function bit() { var v = A.voz(); return (v === 'violino' || v === 'piano' || v === 'viola' || v === 'guitarra') ? 1 : v === 'alto' ? 2 : 4; }
  function nomeNivel(n) { return ['', 'Muito fácil', 'Fácil', 'Médio', 'Difícil', 'Muito difícil'][n]; }
  function filtra(l) {
    var q = ST.q.trim().toLowerCase();
    return l.filter(function (t) { return (!ST.meu || (t.f & bit())) && (!ST.nivel || t.n === ST.nivel) && (!ST.tipo || t.y === ST.tipo) && (!q || t.t.toLowerCase().indexOf(q) >= 0); });
  }
  function item(t) {
    return '<a class="comp tema" href="#tema/' + esc(t.id) + '"><span class="cn"><b data-i18n-skip>' + esc(t.t) + '</b><span><span data-i18n-skip>' + esc(t.y || 'Melodia') + ' · ' + esc(t.k) + ' · ' + esc(t.m) + '</span></span></span><span class="nv n' + t.n + '">' + t.n + '</span><span class="chev">›</span></a>';
  }
  function pgColecoes() {
    var c = COL[ST.col];
    view.innerHTML = '<div class="stack"><div><span class="kicker">Mais músicas</span><h1>Coleções</h1></div>' +
      '<div class="seg sm" role="group">' + Object.keys(COL).map(function (k) { return '<button type="button" data-col="' + k + '" aria-pressed="' + (ST.col === k) + '" data-i18n-skip>' + esc(COL[k].nome.split(' ')[0].replace("'", '’')) + '</button>'; }).join('') + '</div>' +
      '<div class="card"><b data-i18n-skip>' + esc(c.nome) + ' (' + c.ano + ')</b><span class="muted small">' + c.desc + '</span><span class="est pd">Domínio público</span></div>' +
      '<input id="cq" type="search" class="busca" placeholder="Procurar tema" aria-label="Procurar tema" value="' + esc(ST.q) + '" autocomplete="off">' +
      '<div class="chips" id="cnv"></div><div class="chips" id="ctp"></div>' +
      '<label class="chk"><input type="checkbox" id="cmeu"' + (ST.meu ? ' checked' : '') + '> Só os que cabem no meu instrumento</label>' +
      '<div class="comps" id="clist"><p class="muted">A carregar…</p></div><button type="button" class="btn ghost full" id="cmais" hidden>Carregar mais</button>' +
      '<p class="small muted">As melodias são do povo e dos autores da época, em domínio público. As transcrições para ABC foram feitas por voluntários e distribuídas no corpus music21. O nível é uma estimativa automática (extensão, ritmo e alterações). Confirma sempre com um professor.</p></div>';
    $$('[data-col]').forEach(function (b) { b.onclick = function () { ST.col = b.dataset.col; ST.tipo = ''; ST.pag = 1; pgColecoes(); }; });
    $('#cq').oninput = function () { ST.q = this.value; ST.pag = 1; lista(); };
    $('#cmeu').onchange = function () { ST.meu = this.checked; ST.pag = 1; lista(); };
    carrega(ST.col).then(function (l) { chips(l); lista(); }).catch(function () { $('#clist').innerHTML = '<p class="note-err">Não consegui carregar a coleção. Verifica a ligação à internet.</p>'; });
  }
  function chips(l) {
    var n = $('#cnv'); if (!n) return;
    n.innerHTML = '<button type="button" data-n="0" aria-pressed="' + (ST.nivel === 0) + '">Todos</button>' + [1, 2, 3, 4, 5].map(function (k) { return '<button type="button" data-n="' + k + '" aria-pressed="' + (ST.nivel === k) + '" data-i18n-skip>' + 'N' + k + '</button>'; }).join('');
    var cont = {}; l.forEach(function (t) { if (t.y) cont[t.y] = (cont[t.y] || 0) + 1; });
    var tipos = Object.keys(cont).sort(function (a, b) { return cont[b] - cont[a]; }).slice(0, 7);
    $('#ctp').innerHTML = '<button type="button" data-t="" aria-pressed="' + (ST.tipo === '') + '">Todos</button>' + tipos.map(function (t) { return '<button type="button" data-t="' + esc(t) + '" aria-pressed="' + (ST.tipo === t) + '" data-i18n-skip>' + esc(t) + '</button>'; }).join('');
    $$('[data-n]', n).forEach(function (b) { b.onclick = function () { ST.nivel = +b.dataset.n; ST.pag = 1; chips(l); lista(); }; });
    $$('[data-t]', $('#ctp')).forEach(function (b) { b.onclick = function () { ST.tipo = b.dataset.t; ST.pag = 1; chips(l); lista(); }; });
  }
  function lista() {
    var l = DADOS[ST.col]; if (!l) return;
    var f = filtra(l), box = $('#clist'); if (!box) return;
    box.innerHTML = f.length ? f.slice(0, ST.pag * PAG).map(item).join('') : '<p class="muted">Nenhum tema encontrado com estes filtros.</p>';
    var m = $('#cmais'); m.hidden = f.length <= ST.pag * PAG; m.textContent = tr('Carregar mais') + ' (' + Math.min(f.length, ST.pag * PAG) + '/' + f.length + ')';
    m.onclick = function () { ST.pag++; lista(); };
  }
  function pgTema(p) {
    var id = p[1] || '', c = id.split('-')[0];
    if (!COL[c]) { location.hash = '#colecoes'; return; }
    view.innerHTML = '<div class="stack"><p class="muted">A carregar…</p></div>';
    carrega(c).then(function (l) {
      var t = l.filter(function (x) { return x.id === id; })[0];
      if (!t) { location.hash = '#colecoes'; return; }
      var voz = A.voz(), co = COL[c], comp = /^(6|9|12)\/8$/.test(t.m);
      var texto = window.Partitura.abc({ titulo: '', compositor: '', compasso: t.m, unidade: t.l, tempo: comp ? 60 : 70, tom: t.k, corpo: t.c }, voz);
      var fora = !(t.f & ((voz === 'violino' || voz === 'piano' || voz === 'viola' || voz === 'guitarra') ? 1 : voz === 'alto' ? 2 : 4));
      view.innerHTML = '<div class="stack"><a class="small" href="#colecoes">‹ Coleções</a><div><span class="kicker" data-i18n-skip>' + esc(t.y || 'Melodia') + ' · ' + esc(co.nome) + '</span><h1 data-i18n-skip>' + esc(t.t) + '</h1><span class="nv n' + t.n + '">' + t.n + '</span> <span class="muted small">' + tr(nomeNivel(t.n)) + ' · <span data-i18n-skip>' + esc(t.k) + ' · ' + esc(t.m) + '</span></span></div>' +
        (fora ? '<div class="tip">Este tema sai da extensão do teu instrumento. Se não o consegues tocar todo, usa a lição de leitura ou escolhe outro tema.</div>' : '') +
        '<div class="card fig" id="tbox"></div>' +
        '<div class="card"><h3>Fonte e direitos</h3><dl class="fonte"><dt>Obra</dt><dd data-i18n-skip>' + esc(co.nome) + ', ' + esc(co.pub) + ' (' + co.ano + ')</dd><dt>Estado</dt><dd>Domínio público: melodia tradicional e coleção publicada há mais de 100 anos.</dd><dt>Transcrição</dt><dd>' + esc(co.enc) + ', distribuída no corpus music21.</dd></dl><p class="small muted">Há algo errado ou que não devia estar aqui? <a href="#legal/contacto">Escreve-nos</a>.</p></div></div>';
      var sx = voz === 'alto' ? 9 : voz === 'tenor' ? 14 : 0;
      window.Partitura.montar($('#tbox'), texto, voz, sx ? { render: { visualTranspose: sx }, midiTranspose: 0 } : {});
    }).catch(function () { view.innerHTML = '<div class="stack"><p class="note-err">Não consegui carregar o tema.</p><a class="btn" href="#colecoes">Voltar</a></div>'; });
  }
  window.NDO_ROTAS = window.NDO_ROTAS || {};
  window.NDO_ROTAS.colecoes = pgColecoes; window.NDO_ROTAS.tema = pgTema;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.colecoes = 'songs'; window.NDO_NAV.tema = 'songs';
  if (/^#(colecoes|tema)/.test(location.hash)) A.route();
})();

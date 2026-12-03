/* Obras completas em domínio público (partituras com som): quartetos, corais, sonatas, danças. */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  var DADOS = null, ST = { nivel: 0, q: '', meu: true, c: '' };
  var NIVEL = ['', 'Muito fácil', 'Fácil', 'Médio', 'Difícil', 'Muito difícil'];
  function carrega() {
    if (DADOS) return Promise.resolve(DADOS);
    return fetch('data/obras.json').then(function (r) { if (!r.ok) throw new Error('x'); return r.json(); }).then(function (j) { DADOS = j; window.NDO_OBRAS = j; return j; });
  }
  window.NDO_OBRAS_LOAD = carrega;
  function bit() { var v = A.voz(); return v === 'piano' ? 8 : v === 'viola' ? 16 : (v === 'violino' || v === 'guitarra') ? 1 : v === 'alto' ? 2 : 4; }
  function apelido(n) { var p = n.split(' '); return p[p.length - 1]; }
  function rot(c, cl) { var a = apelido(c); return cl.filter(function (x) { return apelido(x) === a; }).length > 1 ? c : a; }
  function linha(o) {
    return '<a class="comp tema" href="#obra/' + esc(o.id) + '"><span class="cn"><b data-i18n-skip>' + esc(o.t) + '</b><span data-i18n-skip>' + esc(o.c) + ' · ' + esc(o.mv) + ' · ' + o.n + ' compassos</span></span><span class="nv n' + o.lv + '" title="' + NIVEL[o.lv] + '">' + o.lv + '</span><span class="chev" aria-hidden="true">›</span></a>';
  }
  function pgObras() {
    view.innerHTML = '<div class="stack"><div><span class="kicker">Músicas</span><h1>Obras completas</h1></div><p class="muted" style="margin:0">Peças inteiras de grandes compositores, com partitura e som. Cada uma mostra a linha de um instrumento (violino I, melodia, clarinete). Podes abrandar e repetir.</p><p class="muted">A carregar…</p></div>';
    carrega().then(function (L) {
      var comps = {}; L.forEach(function (o) { comps[o.c] = 1; });
      var cl = Object.keys(comps).sort(function (a, b) { return apelido(a).localeCompare(apelido(b)); });
      view.innerHTML = '<div class="stack"><div><span class="kicker">Músicas</span><h1>Obras completas</h1></div>' +
        '<p class="muted" style="margin:0">Peças inteiras de grandes compositores, com partitura e som. Cada uma mostra a linha de um instrumento (violino I, melodia, clarinete). Podes abrandar e repetir.</p>' +
        '<input id="oq" type="search" class="busca" placeholder="Procurar obra ou compositor" aria-label="Procurar" value="' + esc(ST.q) + '" autocomplete="off">' +
        '<div class="chips" id="onv"></div><div class="chips" id="occ"></div>' +
        '<label class="chk"><input type="checkbox" id="omeu"' + (ST.meu ? ' checked' : '') + '> Só as que cabem no meu instrumento</label>' +
        '<div class="comps" id="olist"></div>' +
        '<p class="small muted">Domínio público: compositores falecidos há mais de 70 anos. As transcrições para notação vêm dos corpora abertos music21 e OpenScore (CC0) e mostram a linha de um só instrumento; confirma sempre com a edição de referência (IMSLP). As peças de guitarra clássica vêm do Mutopia Project (domínio público ou licenças livres CC BY / CC BY-SA, indicadas em cada obra) e mostram todas as vozes juntas.</p></div>';
      function chips() {
        $('#onv').innerHTML = '<button type="button" data-n="0" aria-pressed="' + (ST.nivel === 0) + '">Todos</button>' + [1, 2, 3, 4, 5].map(function (k) { return '<button type="button" data-n="' + k + '" aria-pressed="' + (ST.nivel === k) + '">Nível ' + k + '</button>'; }).join('');
        $('#occ').innerHTML = '<button type="button" data-c="" aria-pressed="' + (ST.c === '') + '">Todos</button>' + cl.map(function (c) { return '<button type="button" data-c="' + esc(c) + '" aria-pressed="' + (ST.c === c) + '" data-i18n-skip>' + esc(rot(c, cl)) + '</button>'; }).join('');
        $$('[data-n]', $('#onv')).forEach(function (b) { b.onclick = function () { ST.nivel = +b.dataset.n; chips(); lista(); }; });
        $$('[data-c]', $('#occ')).forEach(function (b) { b.onclick = function () { ST.c = b.dataset.c; chips(); lista(); }; });
      }
      function lista() {
        var q = ST.q.trim().toLowerCase();
        var f = L.filter(function (o) { return (!ST.meu || (o.f & bit())) && (!ST.nivel || o.lv === ST.nivel) && (!ST.c || o.c === ST.c) && (!q || (o.t + ' ' + o.c).toLowerCase().indexOf(q) >= 0); });
        f.sort(function (a, b) { return a.lv - b.lv || a.c.localeCompare(b.c) || a.id.localeCompare(b.id, undefined, { numeric: true }); });
        $('#olist').innerHTML = f.length ? f.map(linha).join('') : '<p class="muted">Nenhuma obra neste filtro. Desliga «Só as que cabem no meu instrumento» para ver todas.</p>';
      }
      chips(); lista();
      $('#oq').oninput = function () { ST.q = this.value; lista(); };
      $('#omeu').onchange = function () { ST.meu = this.checked; lista(); };
    }).catch(function () { view.innerHTML = '<div class="stack"><p class="note-err">Não consegui carregar as obras. Verifica a ligação à internet.</p></div>'; });
  }
  function pgObra(p) {
    view.innerHTML = '<div class="stack"><p class="muted">A carregar…</p></div>';
    carrega().then(function (L) {
      var o = L.filter(function (x) { return x.id === p[1]; })[0];
      if (!o) { location.hash = '#obras'; return; }
      var voz = A.voz();
      var duas = !!o.b2 && voz === 'piano';
      function corpoDe(a, b) { return duas ? '%%score {1 2}\nV:1 clef=treble\n' + a + '\nV:2 clef=bass\n' + b : a; }
      var texto = window.Partitura.abc({ titulo: '', compositor: '', compasso: o.m, unidade: '1/32', tempo: o.q, tom: o.k, corpo: corpoDe(o.b, o.b2) }, voz);
      var osh = voz === 'alto' ? (o.oa || 0) : voz === 'tenor' ? (o.ot || 0) : 0;
      var fora = !(o.f & bit());
      var im = 'https://imslp.org/wiki/Category:' + encodeURI(o.c.split(' ').slice(-1)[0] + ',_' + o.c.split(' ').slice(0, -1).join('_'));
      view.innerHTML = '<div class="stack"><a class="small" href="#obras">‹ Obras completas</a><div><span class="kicker" data-i18n-skip>' + esc(o.c) + ' (' + esc(o.a) + ')</span><h1 data-i18n-skip>' + esc(o.t) + '</h1><span class="nv n' + o.lv + '">' + o.lv + '</span> <span class="muted">' + NIVEL[o.lv] + ' · <span data-i18n-skip>' + esc(o.mv) + '</span> · ' + o.n + ' compassos</span></div>' +
        (fora ? '<div class="tip">Esta peça sai da extensão do teu instrumento. Podes ouvi-la e acompanhar a partitura, mas não a toques toda.</div>' : '') +
        (osh ? '<div class="tip">Esta peça foi levada ' + (osh < 0 ? 'uma oitava abaixo' : 'uma oitava acima') + ' para caber no teu saxofone.</div>' : '') +
        '<div class="card fig" id="obox"></div>' +
        '<a class="card" href="#mix/' + Math.round(o.q * 0.7) + '/' + String(o.m).replace('/', '-') + '" style="text-decoration:none;color:inherit"><h3>Tocar com acompanhamento</h3><span class="muted">Abre o misturador com o compasso e um andamento de estudo desta peça.</span></a>' +
        '<div class="card"><h3>Aprender por partes</h3><p class="muted small" style="margin:0 0 8px">Não tentes tocar a peça inteira de uma vez. Abre uma parte, ouve-a, toca-a devagar e repete até ficar limpa. Depois junta duas partes seguidas.</p><div id="opartes"></div></div>' +
        '<div class="card"><h3>Fonte e direitos</h3><dl class="fonte"><dt>Obra</dt><dd data-i18n-skip>' + esc(o.t) + ' (' + esc(o.mv) + ')</dd><dt>Compositor</dt><dd data-i18n-skip>' + esc(o.c) + ' (' + esc(o.a) + ')</dd><dt>Estado</dt><dd>' + (o.lic ? 'Compositor em domínio público. Esta transcrição está sob a licença ' + esc(o.lic) + ': podes copiá-la e adaptá-la, mantendo o crédito e a mesma licença.' : 'Domínio público: compositor falecido há mais de 70 anos.') + '</dd><dt>Linha mostrada</dt><dd data-i18n-skip>' + esc(o.p) + '</dd><dt>Transcrição</dt><dd>' + (o.src ? esc(o.src) + '. Violino solo.' : 'Corpus aberto music21 (ficheiro ' + esc(o.id) + '). Só uma linha da obra, sem acompanhamento.') + '</dd></dl>' +
        '<a class="btn ghost full" target="_blank" rel="noopener noreferrer" href="' + im + '">Partitura completa no IMSLP</a></div></div>';
      var sx = (voz === 'alto' ? 9 : voz === 'tenor' ? 14 : 0) + osh;
      window.Partitura.montar($('#obox'), texto, voz, sx ? { render: { visualTranspose: sx }, midiTranspose: osh } : {});
      var barras = o.b.replace(/\n/g, ' ').split(/\s*\|\s*/).filter(function (x) { return x.trim() && x.trim() !== ']'; });
      var barras2 = duas ? o.b2.replace(/\n/g, ' ').split(/\s*\|\s*/).filter(function (x) { return x.trim() && x.trim() !== ']'; }) : null;
      var passo = barras.length > 120 ? 8 : 4, ph = '';
      for (var i = 0; i < barras.length; i += passo) ph += '<details class="curso" data-i="' + i + '"><summary><b>Compassos ' + (i + 1) + ' a ' + Math.min(i + passo, barras.length) + '</b></summary><div class="card fig parte"></div></details>';
      $('#opartes').innerHTML = ph;
      $$('#opartes details').forEach(function (d) {
        d.addEventListener('toggle', function () {
          if (!d.open || d.dataset.ok) return; d.dataset.ok = 1;
          var i = +d.dataset.i, corpo = barras.slice(i, i + passo).join(' | ').replace(/-\s*$/, '') + ' |]';
          if (barras2) corpo = corpoDe(corpo, barras2.slice(i, i + passo).join(' | ').replace(/-\s*$/, '') + ' |]');
          var t = window.Partitura.abc({ titulo: '', compositor: '', compasso: o.m, unidade: '1/32', tempo: Math.round(o.q * 0.7), tom: o.k, corpo: corpo }, voz);
          window.Partitura.montar($('.parte', d), t, voz, sx ? { render: { visualTranspose: sx }, midiTranspose: osh } : {});
        });
      });
    }).catch(function () { view.innerHTML = '<div class="stack"><p class="note-err">Não consegui carregar a obra.</p><a class="btn" href="#obras">Voltar</a></div>'; });
  }
  window.NDO_ROTAS = window.NDO_ROTAS || {};
  window.NDO_ROTAS.obras = pgObras; window.NDO_ROTAS.obra = pgObra;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.obras = 'songs'; window.NDO_NAV.obra = 'songs';
  if (/^#obras?(\/|$)/.test(location.hash)) A.route();
})();

/* Obras completas em domínio público (partituras com som): quartetos, corais, sonatas, danças. */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  var DADOS = null, ST = { nivel: 0, q: '', meu: false, c: '', inst: null };
  var NIVEL = ['', 'Muito fácil', 'Fácil', 'Médio', 'Difícil', 'Muito difícil'];
  function carrega() {
    if (DADOS) return Promise.resolve(DADOS);
    return fetch('data/obras.json').then(function (r) { if (!r.ok) throw new Error('x'); return r.json(); }).then(function (j) { DADOS = j; window.NDO_OBRAS = j; return j; });
  }
  window.NDO_OBRAS_LOAD = carrega;
  var INSTS = [['piano', 'Piano'], ['violino', 'Violino'], ['bateria', 'Bateria'], ['alto', 'Saxofone alto'], ['tenor', 'Saxofone tenor'], ['viola', 'Viola clássica'], ['guitarra', 'Guitarra portuguesa']];
  /* extensão (em notas MIDI da partitura) que o instrumento toca E para a qual temos som */
  var JAN = { violino: [55, 96], guitarra: [55, 88], alto: [53, 86], tenor: [53, 82], piano: [36, 96], viola: [52, 95] };
  function instInicial() {
    try { var g = localStorage.getItem('ndo_obras_inst'); if (g && INSTS.some(function (x) { return x[0] === g; })) return g; } catch (e) {}
    var S = A.S ? A.S() : {}; return S.inst === 'bateria' ? 'bateria' : A.voz();
  }
  function guardaInst(v) { ST.inst = v; try { localStorage.setItem('ndo_obras_inst', v); } catch (e) {} }
  // Diz se a peça cabe no instrumento e quantas oitavas (em semitons) é preciso mudar.
  function ajusta(o, v) {
    if (v === 'bateria') return { s: 0, ok: true };
    var j = JAN[v], t = [0, -12, 12, -24, 24];
    for (var i = 0; i < t.length; i++) if (o.lo + t[i] >= j[0] && o.hi + t[i] <= j[1]) return { s: t[i], ok: true };
    return { s: 0, ok: false };
  }
  // Obra "própria" do instrumento: a linha original é desse instrumento (ou, na bateria, peças de andamento vivo).
  function nativo(o, v) {
    var p = o.p || '';
    if (v === 'violino') return /^Violino/.test(p);
    if (v === 'viola' || v === 'guitarra') return /^Guitarra/.test(p) || (v === 'guitarra' && /^Voz|^Melodia/.test(p));
    if (v === 'piano') return /^Piano|^Voz|^Melodia/.test(p);
    if (v === 'alto' || v === 'tenor') return /^Voz|^Melodia/.test(p);
    return o.q >= 100;
  }
  // Para a bateria: só o ritmo (todas as notas ficam na mesma linha da pauta).
  function ritmo(t) {
    return t.replace(/\[[KQL]:[^\]]*\]/g, '').replace(/\[[^\]|:]*\]/g, 'c').replace(/[\^_=]+(?=[A-Ga-g])/g, '').replace(/[A-Ga-g][,']*/g, 'c').replace(/-/g, '').replace(/\((?!\d)/g, '').replace(/\)/g, '');
  }
  function chipsInst(el, atual, aoMudar) {
    el.innerHTML = INSTS.map(function (x) { return '<button type="button" data-in="' + x[0] + '" aria-pressed="' + (atual === x[0]) + '">' + x[1] + '</button>'; }).join('');
    $$('[data-in]', el).forEach(function (b) { b.onclick = function () { guardaInst(b.dataset.in); aoMudar(); }; });
  }
  function apelido(n) { var p = n.split(' '); return p[p.length - 1]; }
  function rot(c, cl) { var a = apelido(c); return cl.filter(function (x) { return apelido(x) === a; }).length > 1 ? c : a; }
  function linha(o) {
    return '<a class="comp tema" href="#obra/' + esc(o.id) + '"><span class="cn"><b data-i18n-skip>' + esc(o.t) + '</b><span data-i18n-skip>' + esc(o.c) + ' · ' + esc(o.mv) + ' · ' + o.n + ' compassos</span></span><span class="nv n' + o.lv + '" title="' + NIVEL[o.lv] + '">' + o.lv + '</span><span class="chev" aria-hidden="true">›</span></a>';
  }
  function pgObras() {
    view.innerHTML = '<div class="stack"><div><span class="kicker">Músicas</span><h1>Obras completas</h1></div><p class="muted" style="margin:0">Peças inteiras de grandes compositores, com partitura e som. Escolhe o instrumento e ouve a obra nele: piano, violino, bateria (o ritmo), saxofone, viola clássica ou guitarra portuguesa. Podes abrandar e repetir.</p><p class="muted">A carregar…</p></div>';
    carrega().then(function (L) {
      var comps = {}; L.forEach(function (o) { comps[o.c] = 1; });
      var cl = Object.keys(comps).sort(function (a, b) { return apelido(a).localeCompare(apelido(b)); });
      view.innerHTML = '<div class="stack"><div><span class="kicker">Músicas</span><h1>Obras completas</h1></div>' +
        '<p class="muted" style="margin:0">Peças inteiras de grandes compositores, com partitura e som. Escolhe o instrumento e ouve a obra nele: piano, violino, bateria (o ritmo), saxofone, viola clássica ou guitarra portuguesa. Podes abrandar e repetir.</p>' +
        '<input id="oq" type="search" class="busca" placeholder="Procurar obra ou compositor" aria-label="Procurar" value="' + esc(ST.q) + '" autocomplete="off">' +
        '<span class="kicker">Ouvir no instrumento</span><div class="chips" id="oin"></div><div class="chips" id="onv"></div><div class="chips" id="occ"></div>' +
        '<label class="chk"><input type="checkbox" id="omeu"' + (ST.meu ? ' checked' : '') + '> Mostrar também obras adaptadas de outros instrumentos</label>' +
        '<div class="comps" id="olist"></div>' +
        '<p class="small muted">Domínio público: compositores falecidos há mais de 70 anos. As transcrições para notação vêm dos corpora abertos music21 e OpenScore (CC0) e mostram a linha de um só instrumento; confirma sempre com a edição de referência (IMSLP). As peças de guitarra clássica vêm do Mutopia Project (domínio público ou licenças livres CC BY / CC BY-SA, indicadas em cada obra) e mostram todas as vozes juntas.</p></div>';
      if (!ST.inst) ST.inst = instInicial();
      function chips() {
        chipsInst($('#oin'), ST.inst, function () { chips(); lista(); });
        $('#onv').innerHTML = '<button type="button" data-n="0" aria-pressed="' + (ST.nivel === 0) + '">Todos</button>' + [1, 2, 3, 4, 5].map(function (k) { return '<button type="button" data-n="' + k + '" aria-pressed="' + (ST.nivel === k) + '">Nível ' + k + '</button>'; }).join('');
        $('#occ').innerHTML = '<button type="button" data-c="" aria-pressed="' + (ST.c === '') + '">Todos</button>' + cl.map(function (c) { return '<button type="button" data-c="' + esc(c) + '" aria-pressed="' + (ST.c === c) + '" data-i18n-skip>' + esc(rot(c, cl)) + '</button>'; }).join('');
        $$('[data-n]', $('#onv')).forEach(function (b) { b.onclick = function () { ST.nivel = +b.dataset.n; chips(); lista(); }; });
        $$('[data-c]', $('#occ')).forEach(function (b) { b.onclick = function () { ST.c = b.dataset.c; chips(); lista(); }; });
      }
      function lista() {
        var q = ST.q.trim().toLowerCase();
        var f = L.filter(function (o) { return ajusta(o, ST.inst).ok && (ST.meu || nativo(o, ST.inst)) && (!ST.nivel || o.lv === ST.nivel) && (!ST.c || o.c === ST.c) && (!q || (o.t + ' ' + o.c).toLowerCase().indexOf(q) >= 0); });
        f.sort(function (a, b) { return a.lv - b.lv || a.c.localeCompare(b.c) || a.id.localeCompare(b.id, undefined, { numeric: true }); });
        var cont = f.length ? '<p class="small muted" style="margin:0 0 6px">' + f.length + (f.length === 1 ? ' obra' : ' obras') + (ST.meu ? '' : ' deste instrumento') + '</p>' : '';
        $('#olist').innerHTML = f.length ? cont + f.map(linha).join('') : '<p class="muted">Nenhuma obra neste filtro. Liga «Mostrar também obras adaptadas de outros instrumentos» para ver mais.</p>';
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
      if (!ST.inst) ST.inst = instInicial();
      var voz = ST.inst, bat = voz === 'bateria';
      var duas = !!o.b2 && voz === 'piano';
      function corpoDe(a, b) { return duas ? '%%score {1 2}\nV:1 clef=treble\n' + a + '\nV:2 clef=bass\n' + b : bat ? ritmo(a) : a; }
      var aj = ajusta(o, voz), osh = aj.s;
      var texto = window.Partitura.abc({ titulo: '', compositor: '', compasso: o.m, unidade: '1/32', tempo: o.q, tom: bat ? 'C clef=perc' : o.k, corpo: corpoDe(o.b, o.b2), nomes: bat ? false : undefined }, voz);
      var fora = !aj.ok;
      var im = 'https://imslp.org/wiki/Category:' + encodeURI(o.c.split(' ').slice(-1)[0] + ',_' + o.c.split(' ').slice(0, -1).join('_'));
      view.innerHTML = '<div class="stack"><a class="small" href="#obras">‹ Obras completas</a><span class="kicker">Ouvir no instrumento</span><div class="chips" id="oin"></div><div><span class="kicker" data-i18n-skip>' + esc(o.c) + ' (' + esc(o.a) + ')</span><h1 data-i18n-skip>' + esc(o.t) + '</h1><span class="nv n' + o.lv + '">' + o.lv + '</span> <span class="muted">' + NIVEL[o.lv] + ' · <span data-i18n-skip>' + esc(o.mv) + '</span> · ' + o.n + ' compassos</span></div>' +
        (bat ? '<div class="tip">Na bateria ouves o ritmo da peça: cada nota da melodia vira uma pancada na caixa, e o bombo marca o início de cada compasso. Não há notas, só a duração delas.</div>' : '') +
        (fora ? '<div class="tip">Esta peça tem notas fora da extensão deste instrumento, por isso não a consigo tocar nele. Escolhe outro instrumento acima para a ouvir.</div>' : '') +
        (osh ? '<div class="tip">Esta peça foi levada ' + (osh < 0 ? (osh < -12 ? 'duas oitavas abaixo' : 'uma oitava abaixo') : (osh > 12 ? 'duas oitavas acima' : 'uma oitava acima')) + ' para caber neste instrumento.</div>' : '') +
        '<div class="card fig" id="obox"></div>' +
        '<a class="card" href="#mix/' + Math.round(o.q * 0.7) + '/' + String(o.m).replace('/', '-') + '" style="text-decoration:none;color:inherit"><h3>Tocar com acompanhamento</h3><span class="muted">Abre o misturador com o compasso e um andamento de estudo desta peça.</span></a>' +
        '<div class="card"><h3>Aprender por partes</h3><p class="muted small" style="margin:0 0 8px">Não tentes tocar a peça inteira de uma vez. Abre uma parte, ouve-a, toca-a devagar e repete até ficar limpa. Depois junta duas partes seguidas.</p><div id="opartes"></div></div>' +
        '<div class="card"><h3>Fonte e direitos</h3><dl class="fonte"><dt>Obra</dt><dd data-i18n-skip>' + esc(o.t) + ' (' + esc(o.mv) + ')</dd><dt>Compositor</dt><dd data-i18n-skip>' + esc(o.c) + ' (' + esc(o.a) + ')</dd><dt>Estado</dt><dd>' + (o.lic ? 'Compositor em domínio público. Esta transcrição está sob a licença ' + esc(o.lic) + ': podes copiá-la e adaptá-la, mantendo o crédito e a mesma licença.' : 'Domínio público: compositor falecido há mais de 70 anos.') + '</dd><dt>Linha mostrada</dt><dd data-i18n-skip>' + esc(o.p) + '</dd><dt>Transcrição</dt><dd>' + (o.src ? esc(o.src) + '. Violino solo.' : 'Corpus aberto music21 (ficheiro ' + esc(o.id) + '). Só uma linha da obra, sem acompanhamento.') + '</dd></dl>' +
        '<a class="btn ghost full" target="_blank" rel="noopener noreferrer" href="' + im + '">Partitura completa no IMSLP</a></div></div>';
      var sx = (voz === 'alto' ? 9 : voz === 'tenor' ? 14 : 0) + osh, sax = voz === 'alto' || voz === 'tenor';
      chipsInst($('#oin'), voz, function () { window.Partitura.parar(); window.Som.parar(); pgObra(p); });
      var op = { bateria: bat, semSom: fora && !bat };
      if (sx) op.render = { visualTranspose: sx };
      if (sax) op.midiTranspose = osh; else if (osh) op.oitava = osh;
      window.Partitura.montar($('#obox'), texto, voz, op);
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
          if (bat) corpo = ritmo(corpo);
          var t = window.Partitura.abc({ titulo: '', compositor: '', compasso: o.m, unidade: '1/32', tempo: Math.round(o.q * 0.7), tom: bat ? 'C clef=perc' : o.k, corpo: corpo, nomes: bat ? false : undefined }, voz);
          window.Partitura.montar($('.parte', d), t, voz, op);
        });
      });
    }).catch(function () { view.innerHTML = '<div class="stack"><p class="note-err">Não consegui carregar a obra.</p><a class="btn" href="#obras">Voltar</a></div>'; });
  }
  window.NDO_ROTAS = window.NDO_ROTAS || {};
  window.NDO_ROTAS.obras = pgObras; window.NDO_ROTAS.obra = pgObra;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.obras = 'songs'; window.NDO_NAV.obra = 'songs';
  if (/^#obras?(\/|$)/.test(location.hash)) A.route();
})();

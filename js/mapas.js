/* Mapa dos instrumentos: onde fica cada nota (violino: corda e dedo; saxofone: chaves e dedos). */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, $ = A.$, $$ = A.$$;
  var SOM = window.Som, PT = window.Partitura;
  var TRANS_SOA = { violino: 0, alto: -9, tenor: -14 };
  var NOMES = ['Dó', 'Dó♯', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Si♭', 'Si'];
  var ABCN = ['C', '^C', 'D', '_E', 'E', 'F', '^F', 'G', '^G', 'A', '_B', 'B'];
  function nome(m) { return NOMES[m % 12]; }
  function abcNota(m) {
    var o = Math.floor(m / 12) - 1, b = ABCN[m % 12], pre = '', l = b.replace(/[\^_]/g, ''), ac = b.slice(0, b.length - 1);
    var s = ac + (o >= 5 ? l.toLowerCase() : l);
    if (o >= 6) s += new Array(o - 5 + 1).join("'");
    if (o <= 3) s += new Array(5 - o).join(',');
    return s;
  }
  function ouvir(inst, m) { try { SOM.parar(); SOM.tocar(inst, m + TRANS_SOA[inst], 2.5); } catch (e) {} }

  /* ---------------- VIOLINO ---------------- */
  var CORDAS = [
    { id: 'E', n: 'Mi', base: 76, cor: '#B08A2E' },
    { id: 'A', n: 'Lá', base: 69, cor: '#A63F18' },
    { id: 'D', n: 'Ré', base: 62, cor: '#4F6B3A' },
    { id: 'G', n: 'Sol', base: 55, cor: '#3F4F7A' }
  ];
  // colunas: ao ar, 1, 2 baixo, 2, 3, 4  (semitons acima da corda solta)
  var COLS = [['ao ar', 0], ['1', 2], ['2 baixo', 3], ['2', 4], ['3', 5], ['4', 7]];
  var ABC_COR = {
    E: 'e !1!^f !2!^g !3!a !4!b',
    A: 'A !1!B !2!^c !3!d !4!e',
    D: 'D !1!E !2!^F !3!G !4!A',
    G: 'G, !1!A, !2!B, !3!C !4!D'
  };
  var VIO_SEL = null;
  function pgViolino(caixa) {
    var h = '<div class="card"><h3>As 4 cordas do violino</h3><p class="muted small" style="margin:0 0 8px">Da mais aguda (Mi, em cima) para a mais grave (Sol, em baixo), como se vê com o violino ao colo. Toca numa nota para a ouvir. O número é o dedo da mão esquerda: 1 indicador, 2 médio, 3 anelar, 4 mindinho.</p>' +
      '<div class="vmap" role="table" aria-label="Notas do violino na primeira posição">' +
      '<div class="vh"></div>' + COLS.map(function (c) { return '<div class="vh">' + (c[0] === 'ao ar' ? 'solta' : 'dedo ' + c[0]) + '</div>'; }).join('');
    CORDAS.forEach(function (c) {
      h += '<div class="vs" style="background:' + c.cor + '"><b>' + c.n + '</b><small>corda ' + c.id + '</small></div>';
      COLS.forEach(function (k) {
        var m = c.base + k[1];
        h += '<button class="vn' + (k[0] === '2 baixo' ? ' alt' : '') + (k[1] === 0 ? ' ar' : '') + '" data-m="' + m + '" data-c="' + c.id + '" data-d="' + k[0] + '" aria-label="Corda ' + c.n + ', ' + (k[1] === 0 ? 'solta' : 'dedo ' + k[0]) + ', nota ' + nome(m) + '">' + nome(m) + '</button>';
      });
    });
    h += '</div><p class="muted small" style="margin:8px 0 0">Colunas a tracejado: o segundo dedo baixo (mais perto do primeiro). Nas escalas maiores e menores a posição do segundo e do terceiro dedo muda: a lição "Dedos baixos e altos" explica quando.</p></div>' +
      '<div class="card"><h3>Onde cada nota fica na pauta</h3><p class="muted small" style="margin:0 0 6px">Escolhe uma corda: vês as notas na pauta com o número do dedo por cima.</p>' +
      '<div class="chips" id="vcordas">' + CORDAS.map(function (c) { return '<button class="chip" data-c="' + c.id + '" aria-pressed="false">Corda ' + c.n + '</button>'; }).join('') + '</div>' +
      '<div id="vpauta" class="pauta-mini"></div><div id="vdet" class="small muted" style="margin-top:6px"></div></div>' +
      '<div class="card"><h3>Dicas para o primeiro dia</h3><ul class="lista"><li>Cada corda tem o seu nome e o seu som: Sol (grave), Ré, Lá, Mi (agudo).</li><li>O dedo 1 está sempre um tom acima da corda solta; o dedo 4 dá a mesma nota que a corda de cima, solta.</li><li>As marcas que se colam no braço (fitas) ajudam no início; tira-as quando o ouvido já souber.</li></ul></div>';
    caixa.innerHTML = h;
    $$('.vn', caixa).forEach(function (b) {
      b.onclick = function () {
        $$('.vn', caixa).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
        ouvir('violino', +b.dataset.m);
      };
    });
    $$('#vcordas .chip', caixa).forEach(function (b) {
      b.onclick = function () {
        $$('#vcordas .chip', caixa).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true');
        var c = CORDAS.filter(function (x) { return x.id === b.dataset.c; })[0];
        var txt = 'X:1\nM:none\nL:1/4\nK:C\n' + ABC_COR[c.id] + ' |]\n';
        var d = $('#vpauta', caixa); d.innerHTML = '';
        try { PT.desenhar(d, txt, { staffwidth: 300, scale: 1.1 }); } catch (e) {}
        $('#vdet', caixa).textContent = 'Corda ' + c.n + ': ' + [0, 2, 4, 5, 7].map(function (s) { return nome(c.base + s); }).join(' · ') + ' (solta, dedos 1, 2, 3, 4).';
        ouvir('violino', c.base);
      };
    });
  }

  /* ---------------- SAXOFONE ---------------- */
  // d: [oitava, LH1, LH2, LH3, RH1, RH2, RH3]; x: chaves extra
  var SAX = [
    [58, [0, 1, 1, 1, 1, 1, 1], 'Chave do Si♭ grave (mindinho esquerdo)'],
    [59, [0, 1, 1, 1, 1, 1, 1], 'Chave do Si grave (mindinho esquerdo)'],
    [60, [0, 1, 1, 1, 1, 1, 1], 'Chave do Dó (mindinho direito)'],
    [61, [0, 1, 1, 1, 1, 1, 1], 'Chave do Dó♯ (mindinho esquerdo)'],
    [62, [0, 1, 1, 1, 1, 1, 1], ''],
    [63, [0, 1, 1, 1, 1, 1, 1], 'Chave do Mi♭ (mindinho direito)'],
    [64, [0, 1, 1, 1, 1, 1, 0], ''],
    [65, [0, 1, 1, 1, 1, 0, 0], ''],
    [66, [0, 1, 1, 1, 0, 1, 0], ''],
    [67, [0, 1, 1, 1, 0, 0, 0], ''],
    [68, [0, 1, 1, 1, 0, 0, 0], 'Chave do Sol♯ (mindinho esquerdo)'],
    [69, [0, 1, 1, 0, 0, 0, 0], ''],
    [70, [0, 1, 0, 0, 0, 0, 0], 'Chave bis (entre o 1.º e o 2.º dedo) ou chave lateral do Si♭'],
    [71, [0, 1, 0, 0, 0, 0, 0], ''],
    [72, [0, 0, 1, 0, 0, 0, 0], ''],
    [73, [0, 0, 0, 0, 0, 0, 0], 'Nenhum dedo: todas as chaves abertas'],
    [74, [1, 1, 1, 1, 1, 1, 1], 'Mesmo dedilhado do Ré grave + oitava'],
    [75, [1, 1, 1, 1, 1, 1, 1], '+ chave do Mi♭ (mindinho direito)'],
    [76, [1, 1, 1, 1, 1, 1, 0], ''],
    [77, [1, 1, 1, 1, 1, 0, 0], ''],
    [78, [1, 1, 1, 1, 0, 1, 0], ''],
    [79, [1, 1, 1, 0, 0, 0, 0], ''],
    [80, [1, 1, 1, 1, 0, 0, 0], '+ chave do Sol♯ (mindinho esquerdo)'],
    [81, [1, 1, 1, 0, 0, 0, 0], ''],
    [82, [1, 1, 0, 0, 0, 0, 0], '+ chave bis ou lateral do Si♭'],
    [83, [1, 1, 0, 0, 0, 0, 0], ''],
    [84, [1, 0, 1, 0, 0, 0, 0], '']
  ];
  // correção: os dedilhados acima do Ré: oitava = mesmo dedo da oitava de baixo
  SAX.forEach(function (r) {
    if (r[0] >= 74 && r[0] <= 84) { var base = SAX.filter(function (q) { return q[0] === r[0] - 12; })[0]; if (base) r[1] = [1].concat(base[1].slice(1)); }
  });
  SAX[SAX.length - 1][1] = [1, 0, 1, 0, 0, 0, 0];
  var SAX_NOTA = { selecionada: 69 };
  var REG = [['Graves', 58, 63], ['Médias', 64, 73], ['Agudas', 74, 84]];

  function desenhoSax(r) {
    var d = r[1], c = function (x, y, on, t) { return '<circle cx="' + x + '" cy="' + y + '" r="17" fill="' + (on ? '#A63F18' : '#fff') + '" stroke="#A63F18" stroke-width="3"/>' + (t ? '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="14" font-weight="700" fill="' + (on ? '#fff' : '#A63F18') + '">' + t + '</text>' : ''); };
    var s = '<svg viewBox="0 0 280 230" width="100%" style="max-width:340px;display:block;margin:0 auto" role="img" aria-label="Dedilhado do saxofone para ' + nome(r[0]) + '">';
    s += '<rect x="108" y="6" width="64" height="214" rx="22" fill="#F2E3B8" stroke="#C9A24B" stroke-width="2"/>';
    s += '<text x="40" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#6B5A3A">Polegar</text>';
    s += '<rect x="14" y="30" width="52" height="26" rx="13" fill="' + (d[0] ? '#A63F18' : '#fff') + '" stroke="#A63F18" stroke-width="3"/><text x="40" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="' + (d[0] ? '#fff' : '#A63F18') + '">oitava</text>';
    s += '<text x="64" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#6B5A3A">Mão esquerda</text>';
    s += c(64, 112, d[1], '1') + c(64, 154, d[2], '2') + c(64, 196, d[3], '3');
    s += '<text x="216" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#6B5A3A">Mão direita</text>';
    s += c(216, 112, d[4], '1') + c(216, 154, d[5], '2') + c(216, 196, d[6], '3');
    return s + '</svg>';
  }
  function miniSax(d) {
    var xs = [12, 40, 64, 88, 124, 148, 172], s = '<svg viewBox="0 0 184 24" width="150" height="20" aria-hidden="true">';
    for (var i = 0; i < 7; i++) s += '<circle cx="' + xs[i] + '" cy="12" r="8" fill="' + (d[i] ? '#A63F18' : '#fff') + '" stroke="#A63F18" stroke-width="2"/>';
    return s + '</svg>';
  }
  function pgSax(caixa) {
    var voz = A.voz() === 'violino' ? 'alto' : A.voz();
    var h = '<div class="card"><h3>Escolhe a nota</h3><p class="muted small" style="margin:0 0 8px">As notas estão escritas como as lês na pauta. Vale para o saxofone alto e para o tenor (o som é que muda).</p>';
    REG.forEach(function (g) {
      h += '<div class="small" style="margin:6px 0 4px"><b>' + g[0] + '</b></div><div class="chips">' + SAX.filter(function (r) { return r[0] >= g[1] && r[0] <= g[2]; }).map(function (r) { return '<button class="chip sxn" data-m="' + r[0] + '" aria-pressed="false">' + nome(r[0]) + '</button>'; }).join('') + '</div>';
    });
    h += '</div><div class="card" id="sxdet"></div>' +
      '<div class="card"><h3>Todas as notas</h3><div class="sxtab">' + SAX.map(function (r) {
        return '<button class="sxl" data-m="' + r[0] + '"><b>' + nome(r[0]) + '</b>' + miniSax(r[1]) + '<span class="small muted">' + (r[2] ? r[2] : '') + '</span></button>';
      }).join('') + '</div><p class="muted small" style="margin:8px 0 0">Círculo cheio = dedo a tapar o buraco/chave. Da esquerda para a direita: polegar (chave da oitava), 3 dedos da mão esquerda, 3 dedos da mão direita.</p></div>' +
      '<div class="card"><h3>Notas por cima do Fá♯ agudo</h3><p class="muted small" style="margin:0">Ré, Mi♭, Mi e Fá agudos tocam-se com as chaves de palma (as chaves de cima, que se carregam com a mão esquerda aberta) e a chave da oitava. É o registo "altíssimo": aprende-o depois de dominares tudo o que está acima e com a ajuda do professor.</p></div>';
    caixa.innerHTML = h;
    function mostra(m) {
      var r = SAX.filter(function (q) { return q[0] === m; })[0]; if (!r) return;
      SAX_NOTA.selecionada = m;
      $$('.sxn', caixa).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.m === m)); });
      var det = $('#sxdet', caixa);
      det.innerHTML = '<h3 style="margin-bottom:2px">' + nome(m) + '</h3>' + desenhoSax(r) +
        (r[2] ? '<p style="text-align:center;margin:6px 0 0"><b>+ ' + r[2] + '</b></p>' : '<p style="text-align:center;margin:6px 0 0" class="muted small">Só estes dedos.</p>') +
        '<div id="sxp" class="pauta-mini"></div><div style="text-align:center"><button class="btn gold" id="sxplay">▶ Ouvir ' + nome(m) + '</button></div>';
      var txt = 'X:1\nM:none\nL:1/1\nK:C\n' + abcNota(m) + ' |]\n';
      try { PT.desenhar($('#sxp', det), txt, { staffwidth: 160, scale: 1.2 }); } catch (e) {}
      $('#sxplay', det).onclick = function () { ouvir(voz, m); };
    }
    $$('.sxn', caixa).forEach(function (b) { b.onclick = function () { mostra(+b.dataset.m); ouvir(voz, +b.dataset.m); }; });
    $$('.sxl', caixa).forEach(function (b) { b.onclick = function () { mostra(+b.dataset.m); ouvir(voz, +b.dataset.m); $('#sxdet', caixa).scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    mostra(SAX_NOTA.selecionada);
  }

  function pgMapas() {
    var inst = A.voz() === 'violino' ? 'violino' : 'sax';
    view.innerHTML = '<div class="stack"><div><span class="kicker">Aprender</span><h1>Onde fica cada nota</h1></div>' +
      '<div class="seg" role="group" aria-label="Instrumento"><button data-i="violino" aria-pressed="' + (inst === 'violino') + '">Violino<small>Cordas e dedos</small></button><button data-i="sax" aria-pressed="' + (inst === 'sax') + '">Saxofone<small>Chaves e dedos</small></button></div>' +
      '<div id="mp" class="stack"></div></div>';
    function vai(i) {
      $$('.seg [data-i]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.i === i)); });
      (i === 'violino' ? pgViolino : pgSax)($('#mp'));
    }
    $$('.seg [data-i]').forEach(function (b) { b.onclick = function () { vai(b.dataset.i); }; });
    vai(inst);
  }
  window.NDO_ROTAS = window.NDO_ROTAS || {};
  window.NDO_ROTAS.mapas = pgMapas;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.mapas = 'learn';
  window.NDO_MAPAS = { sax: SAX, nome: nome };
  if (/^#mapas(\/|$)/.test(location.hash)) A.route();
})();

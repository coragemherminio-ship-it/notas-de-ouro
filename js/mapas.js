/* Mapa dos instrumentos: onde fica cada nota (violino: corda e dedo; saxofone: chaves e dedos). */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, $ = A.$, $$ = A.$$;
  var SOM = window.Som, PT = window.Partitura;
  var TRANS_SOA = { violino: 0, alto: -9, tenor: -14, piano: 0, viola: -12, guitarra: 0, bateria: 0 };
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

  /* Régua do violino, desenhada à escala (comprimento da corda 325 mm). */
  var DEDOS = [['1', 2, '#E4572E', 'indicador', '#fff'], ['2', 4, '#F5A623', 'médio', '#1A1207'], ['3', 5, '#3FA34D', 'anelar', '#fff'], ['4', 7, '#2E86DE', 'mindinho', '#fff']];
  var ESC = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21];
  function reguaViolino(alt, pos) {
    pos = pos || 1; alt = alt && pos === 1;
    var dd = DEDOS.map(function (d, i) { return [d[0], ESC[pos - 1 + i + 1], d[2], d[3], d[4]]; });
    var L = 325, K = 2.6, Y0 = 70, CX = 190;
    function yy(sm) { return Y0 + K * L * (1 - Math.pow(2, -sm / 12)); }
    function sp(y) { return 24 + 16 * ((y - Y0) / (K * L)); }
    function xs(i, y) { return CX + (i - 1.5) * sp(y); }
    var yEnd = yy(Math.max(12, dd[3][1] + 3)) + 22, g = '';
    // pestana e braço
    var wN = 1.5 * sp(Y0) + 15, wE = 1.5 * sp(yEnd) + 15;
    g += '<polygon points="' + (CX - wN) + ',' + Y0 + ' ' + (CX + wN) + ',' + Y0 + ' ' + (CX + wE) + ',' + yEnd + ' ' + (CX - wE) + ',' + yEnd + '" fill="#241913" stroke="#C9A24B" stroke-width="1.5"/>';
    g += '<rect x="' + (CX - wN - 3) + '" y="' + (Y0 - 7) + '" width="' + (2 * wN + 6) + '" height="9" rx="2" fill="#F3E7C4" stroke="#8A6A2E"/>';
    g += '<text x="' + (CX + wN + 8) + '" y="' + (Y0 - 1) + '" font-size="11" fill="#E8D7A8">pestana</text>';
    // cordas
    CORDAS_G = [CORDAS[3], CORDAS[2], CORDAS[1], CORDAS[0]];
    CORDAS_G.forEach(function (c, i) {
      g += '<line x1="' + xs(i, Y0) + '" y1="' + Y0 + '" x2="' + xs(i, yEnd) + '" y2="' + yEnd + '" stroke="#D9D2C0" stroke-width="' + (3.2 - i * 0.6) + '"/>';
      g += '<text x="' + xs(i, Y0) + '" y="18" text-anchor="middle" font-size="14" font-weight="700" fill="#F0CD7E">' + c.n + '</text>';
      g += '<text x="' + xs(i, Y0) + '" y="33" text-anchor="middle" font-size="10" fill="#B8A57A">' + c.id + '</text>';
    });
    // notas soltas (acima da pestana)
    CORDAS_G.forEach(function (c, i) {
      g += '<g class="vnb" data-i="' + i + '" data-sm="0" data-m="' + c.base + '" tabindex="0" role="button" aria-label="Corda ' + c.n + ' solta"><circle cx="' + xs(i, Y0) + '" cy="52" r="10" fill="#fff" stroke="#C9A24B" stroke-width="2"/><text x="' + xs(i, Y0) + '" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#1A1207">solta</text></g>';
    });
    // linhas-guia por dedo + rótulos à esquerda
    dd.forEach(function (d) {
      var y = yy(d[1]);
      g += '<line x1="' + (CX - wN - 80) + '" y1="' + y + '" x2="' + (CX + wE + 6) + '" y2="' + y + '" stroke="' + d[2] + '" stroke-width="1" stroke-dasharray="3 4" opacity=".55"/>';
      g += '<circle cx="14" cy="' + y + '" r="11" fill="' + d[2] + '"/><text x="14" y="' + (y + 4) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + d[4] + '">' + d[0] + '</text>';
      g += '<text x="30" y="' + (y + 4) + '" font-size="11" fill="#E8D7A8">' + d[3] + '</text>';
    });
    // bolinhas das notas
    function bola(i, sm, cor, txt, tc, ghost) {
      var y = yy(sm), x = xs(i, y), m = CORDAS_G[i].base + sm;
      return '<g class="vnb' + (ghost ? ' gh' : '') + '" data-i="' + i + '" data-sm="' + sm + '" data-m="' + m + '" tabindex="0" role="button" aria-label="Corda ' + CORDAS_G[i].n + ', nota ' + nome(m) + '"><circle cx="' + x + '" cy="' + y + '" r="' + (ghost ? 10 : 12) + '" fill="' + (ghost ? 'none' : cor) + '" stroke="' + cor + '" stroke-width="' + (ghost ? 2 : 1) + '"' + (ghost ? ' stroke-dasharray="3 2"' : '') + '/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + (ghost ? '#fff' : tc) + '">' + nome(m) + '</text></g>';
    }
    for (var i = 0; i < 4; i++) {
      dd.forEach(function (d) { g += bola(i, d[1], d[2], d[0], d[4]); });
      if (alt) { g += bola(i, 3, '#F5A623', '', '', true); g += bola(i, 6, '#3FA34D', '', '', true); }
    }
    // oitava
    var yo = yy(12);
    g += '<line x1="' + (CX - wE - 6) + '" y1="' + yo + '" x2="' + (CX + wE + 6) + '" y2="' + yo + '" stroke="#F0CD7E" stroke-width="1.5"/><text x="8" y="' + (yo + 14) + '" font-size="11" fill="#F0CD7E">meio da corda: a oitava</text>';
    g += '<text x="' + CX + '" y="' + (yEnd + 20) + '" text-anchor="middle" font-size="11" fill="#B8A57A">▼ continua até ao cavalete</text>';
    return '<svg viewBox="0 0 380 ' + (yEnd + 30) + '" width="100%" style="max-width:480px;display:block;margin:0 auto" role="img" aria-label="Régua do violino com a posição dos dedos e das notas">' + g + '</svg>';
  }
  var CORDAS_G;
  var VESC = {
    sol: { n: 'Sol maior', s: [[0, 0], [0, 2], [0, 4], [0, 5], [1, 0], [1, 2], [1, 4], [1, 5], [1, 4], [1, 2], [1, 0], [0, 5], [0, 4], [0, 2], [0, 0]] },
    re: { n: 'Ré maior', s: [[1, 0], [1, 2], [1, 4], [1, 5], [2, 0], [2, 2], [2, 4], [2, 5], [2, 4], [2, 2], [2, 0], [1, 5], [1, 4], [1, 2], [1, 0]] },
    la: { n: 'Lá maior', s: [[2, 0], [2, 2], [2, 4], [2, 5], [3, 0], [3, 2], [3, 4], [3, 5], [3, 4], [3, 2], [3, 0], [2, 5], [2, 4], [2, 2], [2, 0]] },
    do: { n: 'Dó maior', s: [[0, 5], [1, 0], [1, 2], [1, 3], [1, 5], [2, 0], [2, 2], [2, 3], [2, 2], [2, 0], [1, 5], [1, 3], [1, 2], [1, 0], [0, 5]] },
    mim: { n: 'Mi menor (natural)', s: [[1, 2], [1, 4], [1, 5], [2, 0], [2, 2], [2, 3], [2, 5], [3, 0], [2, 5], [2, 3], [2, 2], [2, 0], [1, 5], [1, 4], [1, 2]] }
  };
  var VIO_SEL = null;
  function pgViolino(caixa) {
    var h = '<div class="card"><h3>Onde pôr os dedos na régua</h3><p class="muted small" style="margin:0 0 8px">Desenho à escala, visto de frente com o violino na vertical: a pestana (onde as cordas começam) em cima, o cavalete em baixo. Da esquerda para a direita: Sol, Ré, Lá, Mi. Cada círculo é um dedo da mão esquerda e mostra a nota que sai. Toca num círculo para ouvir.</p><div id="vreg">' + reguaViolino(false) + '</div>' +
      '<div class="small muted" style="margin:10px 0 4px">Posição da mão (a mão desliza pelo braço):</div><div class="chips" id="vpos" style="flex-wrap:wrap">' + [1, 2, 3, 4, 5, 6, 7].map(function (n) { return '<button class="chip' + (n === 1 ? ' on' : '') + '" data-p="' + n + '">' + n + '.ª</button>'; }).join('') + '</div><p class="muted small" id="vposd" style="margin:6px 0 0">1.ª posição: a mão perto da pestana (voluta). O 1.º dedo toca um tom acima da corda solta.</p>' +
      '<label class="chip" id="valtl" style="margin:10px 0 0;display:inline-flex;gap:8px"><input type="checkbox" id="valt"> Mostrar também o 2.º dedo baixo e o 3.º alto</label>' +
      '<ul class="lista small" style="margin-top:10px"><li><b>Quanto mais perto da pestana</b>, mais afastados ficam os dedos; quanto mais para baixo, mais juntos.</li><li>O 1.º e o 2.º dedos ficam afastados (um tom); o 2.º e o 3.º ficam juntos (meio-tom); o 3.º e o 4.º ficam afastados.</li><li>Carrega com a <b>ponta</b> do dedo, curvado, mesmo ao lado da marca (do lado da pestana, o círculo é o centro do dedo).</li><li>O 4.º dedo dá a mesma nota da corda solta seguinte.</li></ul></div>' +
      '<div class="card"><h3>Escala animada</h3><p class="muted small" style="margin:0 0 8px">Vê, nota a nota, onde cai cada dedo e ouve a escala. Escolhe uma escala e carrega em Ver e ouvir.</p>' +
      '<select id="vesc" class="mxsel">' + Object.keys(VESC).map(function (k) { return '<option value="' + k + '">' + VESC[k].n + '</option>'; }).join('') + '</select>' +
      '<div id="vleg" class="animleg">Carrega em "Ver e ouvir".</div><div id="vreg2">' + reguaViolino(true, 1) + '</div>' +
      '<div class="mxrow"><button class="btn gold" id="vplay">▶ Ver e ouvir</button><label class="small muted" style="display:flex;align-items:center;gap:8px">Mais devagar<input type="range" id="vvel" min="500" max="1800" step="100" value="1100" style="width:110px">Mais depressa</label></div></div>' +
      '<div class="card"><h3>As 4 cordas do violino</h3><p class="muted small" style="margin:0 0 8px">Da mais aguda (Mi, em cima) para a mais grave (Sol, em baixo), como se vê com o violino ao colo. Toca numa nota para a ouvir. O número é o dedo da mão esquerda: 1 indicador, 2 médio, 3 anelar, 4 mindinho.</p>' +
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
    function ligaReg() { $$('.vnb', caixa).forEach(function (b) { var f = function () { ouvir('violino', +b.dataset.m); }; b.onclick = f; b.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; }); }
    var tmV = null;
    function pararV() { clearInterval(tmV); tmV = null; var b = $('#vplay', caixa); if (b) b.textContent = '▶ Ver e ouvir'; }
    $('#vplay', caixa).onclick = function () {
      if (tmV) { pararV(); return; }
      var sc = VESC[$('#vesc', caixa).value].s, k = 0, ms = 3000 - +$('#vvel', caixa).value; this.textContent = '■ Parar';
      function passoV() {
        var reg = $('#vreg2', caixa); if (!reg || !document.body.contains(reg)) { clearInterval(tmV); tmV = null; return; }
        var st = sc[k % sc.length];
        $$('.vnb', reg).forEach(function (g) { g.classList.remove('foco'); g.classList.add('apag'); });
        var al = $('.vnb[data-i="' + st[0] + '"][data-sm="' + st[1] + '"]', reg);
        if (al) { al.classList.remove('apag'); al.classList.add('foco'); ouvir('violino', +al.dataset.m); }
        var dedo = { 0: 'corda solta', 2: 'dedo 1', 3: 'dedo 2 (baixo)', 4: 'dedo 2', 5: 'dedo 3', 6: 'dedo 3 (alto)', 7: 'dedo 4' }[st[1]];
        $('#vleg', caixa).innerHTML = '<b>' + (al ? nome(+al.dataset.m) : '') + '</b> · corda ' + CORDAS[3 - st[0]].n + ' · ' + dedo;
        k++; if (k > sc.length) { pararV(); $$('#vreg2 .vnb', caixa).forEach(function (g) { g.classList.remove('foco', 'apag'); }); }
      }
      passoV(); tmV = setInterval(passoV, ms);
    };
    window.addEventListener('hashchange', pararV, { once: true });
    var posAt = 1;
    function redes() { $('#vreg', caixa).innerHTML = reguaViolino($('#valt', caixa).checked, posAt); ligaReg(); $('#valtl', caixa).style.display = posAt === 1 ? 'inline-flex' : 'none';
      $('#vposd', caixa).textContent = posAt === 1 ? '1.ª posição: a mão perto da pestana (voluta). O 1.º dedo toca um tom acima da corda solta.' : posAt + '.ª posição: a mão desliza para baixo e o 1.º dedo toca onde, na 1.ª posição, tocava o ' + posAt + '.º grau da escala acima da corda solta. Nota: aqui as notas seguem a escala maior da corda solta; com outras tonalidades alguns dedos sobem ou descem um meio-tom.'; }
    ligaReg(); $('#valt', caixa).onchange = redes;
    $$('#vpos .chip', caixa).forEach(function (b) { b.onclick = function () { posAt = +b.dataset.p; $$('#vpos .chip', caixa).forEach(function (x) { x.classList.toggle('on', x === b); }); redes(); }; });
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
  window.NDO_SAXDATA = SAX;
  var SESC = {
    sol: { n: 'Sol maior (do Sol ao Sol)', s: [67, 69, 71, 72, 74, 76, 78, 79, 78, 76, 74, 72, 71, 69, 67] },
    do: { n: 'Dó maior (do Dó grave ao Dó)', s: [60, 62, 64, 65, 67, 69, 71, 72, 71, 69, 67, 65, 64, 62, 60] },
    fa: { n: 'Fá maior', s: [65, 67, 69, 70, 72, 74, 76, 77, 76, 74, 72, 70, 69, 67, 65] },
    re: { n: 'Ré maior', s: [62, 64, 66, 67, 69, 71, 73, 74, 73, 71, 69, 67, 66, 64, 62] }
  };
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
    var voz = (A.voz() === 'alto' || A.voz() === 'tenor') ? A.voz() : (function () { try { return JSON.parse(localStorage.getItem('sax')) === 'tenor' ? 'tenor' : 'alto'; } catch (e) { return 'alto'; } })();
    var h = '<div class="card"><h3>Escolhe a nota</h3><p class="muted small" style="margin:0 0 8px">As notas estão escritas como as lês na pauta. Vale para o saxofone alto e para o tenor (o som é que muda).</p>';
    REG.forEach(function (g) {
      h += '<div class="small" style="margin:6px 0 4px"><b>' + g[0] + '</b></div><div class="chips">' + SAX.filter(function (r) { return r[0] >= g[1] && r[0] <= g[2]; }).map(function (r) { return '<button class="chip sxn" data-m="' + r[0] + '" aria-pressed="false">' + nome(r[0]) + '</button>'; }).join('') + '</div>';
    });
    h += '</div><div class="card"><h3>Escala animada</h3><p class="muted small" style="margin:0 0 8px">Vê os dedos mudarem nota a nota e ouve a escala.</p><select id="sxesc" class="mxsel">' + Object.keys(SESC).map(function (k) { return '<option value="' + k + '">' + SESC[k].n + '</option>'; }).join('') + '</select><div id="sxanim" class="animleg">Carrega em "Ver e ouvir".</div><div id="sxfig"></div><div class="mxrow"><button class="btn gold" id="sxplayA">▶ Ver e ouvir</button><label class="small muted" style="display:flex;align-items:center;gap:8px">Mais devagar<input type="range" id="sxvel" min="500" max="1800" step="100" value="1100" style="width:110px">Mais depressa</label></div></div><div class="card" id="sxdet"></div>' +
      '<div class="card"><h3>Todas as notas</h3><div class="sxtab">' + SAX.map(function (r) {
        return '<button class="sxl" data-m="' + r[0] + '"><b>' + nome(r[0]) + '</b>' + miniSax(r[1]) + '<span class="small muted">' + (r[2] ? r[2] : '') + '</span></button>';
      }).join('') + '</div><p class="muted small" style="margin:8px 0 0">Círculo cheio = dedo a tapar o buraco/chave. Da esquerda para a direita: polegar (chave da oitava), 3 dedos da mão esquerda, 3 dedos da mão direita.</p></div>' +
      '<div class="card"><h3>Notas por cima do Fá♯ agudo</h3><p class="muted small" style="margin:0">Ré, Mi♭, Mi e Fá agudos tocam-se com as chaves de palma (as chaves de cima, que se carregam com a mão esquerda aberta) e a chave da oitava. É o registo "altíssimo": aprende-o depois de dominares tudo o que está acima e com a ajuda do professor.</p></div>';
    caixa.innerHTML = (window.NDO_VIRTUAL ? window.NDO_VIRTUAL.card('saxofone') : '') + h;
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
    var tmS = null;
    function pararS() { clearInterval(tmS); tmS = null; var b = $('#sxplayA', caixa); if (b) b.textContent = '▶ Ver e ouvir'; }
    $('#sxplayA', caixa).onclick = function () {
      if (tmS) { pararS(); return; }
      var sc = SESC[$('#sxesc', caixa).value].s, k = 0, ms = 3000 - +$('#sxvel', caixa).value; this.textContent = '■ Parar';
      function passoS() {
        if (!document.body.contains($('#sxfig', caixa) || document.body)) { clearInterval(tmS); return; }
        if (!$('#sxfig', caixa)) { clearInterval(tmS); tmS = null; return; }
        var m = sc[k % sc.length], r = SAX.filter(function (q) { return q[0] === m; })[0];
        $('#sxfig', caixa).innerHTML = desenhoSax(r); $('#sxanim', caixa).innerHTML = '<b>' + nome(m) + '</b>' + (r[2] ? ' · + ' + r[2] : ''); ouvir(voz, m);
        k++; if (k > sc.length) pararS();
      }
      passoS(); tmS = setInterval(passoS, ms);
    };
    window.addEventListener('hashchange', pararS, { once: true });
    mostra(SAX_NOTA.selecionada);
  }

  function pgPiano(box) {
    var T = window.NDO_TECLADO; if (!T) { box.innerHTML = ''; return; }
    box.innerHTML = '<div class="card"><h3>O teclado do piano</h3><p class="muted small" style="margin:0 0 8px">Carrega numa tecla para ouvir. Cada tecla preta tem dois nomes: o sustenido (♯) é a nota da esquerda mais um meio-tom, e o bemol (♭) é a da direita menos um meio-tom.</p>' +
      T.html({ de: 36, ate: 84, nomes: 'todas', oitavas: true, leg: 'Quatro oitavas, do Dó2 ao Dó6. O Dó central (Dó4) está no meio.' }) + '</div>' +
      '<div class="card"><h3>Perto do Dó central</h3>' + T.html({ de: 60, ate: 72, nomes: 'todas', c4: true, seq: [60, 62, 64, 65, 67, 69, 71, 72], ms: 520, leg: 'Escala de Dó maior: só teclas brancas.' }) + '</div>' +
      '<p class="muted small">Do Dó à esquerda ao Dó seguinte há uma oitava. Quanto mais para a direita, mais agudo o som.</p>';
  }
  function pgViola(box) {
    var B = window.NDO_BRACO; if (!B) { box.innerHTML = ''; return; }
    box.innerHTML = '<div class="card"><h3>O braço da viola</h3><p class="muted small" style="margin:0 0 8px">Cada ponto é uma nota: carrega para ouvir. As cordas estão numeradas à esquerda: a 1.ª é a mais fina (Mi agudo) e a 6.ª é a mais grossa (Mi grave). O número por baixo é o traste.</p>' +
      B.html({ de: 0, ate: 5, nomes: true, marca: [[1,0],[1,1],[1,3],[1,5],[2,0],[2,1],[2,3],[2,5],[3,0],[3,2],[3,4],[3,5],[4,0],[4,2],[4,3],[4,5],[5,0],[5,2],[5,3],[5,5],[6,0],[6,1],[6,3],[6,5]], leg: 'Do traste 0 (corda ao ar) ao 5.º traste. Com isto já tocas muita música.' }) + '</div>' +
      '<div class="card"><h3>Do 5.º ao 12.º traste</h3>' + B.html({ de: 5, ate: 12, nomes: true, marca: [[1,5],[1,7],[1,8],[1,10],[1,12],[2,5],[2,7],[2,8],[2,10],[2,12],[3,5],[3,7],[3,9],[3,10],[3,12],[4,5],[4,7],[4,9],[4,10],[4,12],[5,5],[5,7],[5,9],[5,10],[5,12],[6,5],[6,7],[6,8],[6,10],[6,12]], leg: 'No 12.º traste cada corda dá a mesma nota que ao ar, uma oitava acima.' }) + '</div>';
  }

  /* ---------- guitarra portuguesa: 6 ordens (pares de cordas), trastes 0 a 12, Lisboa ---------- */
  var GPO = [[71, 0, 'Si'], [69, 0, 'Lá'], [64, 0, 'Mi'], [59, 47, 'Si'], [57, 45, 'Lá'], [62, 50, 'Ré']]; // 1.ª a 6.ª: [nota principal, corda grave do par, nome]
  function gpDiagrama(de, ate, marca) {
    var W = 44, X0 = 40, Y0 = 18, DY = 26, nf = ate - de + 1, w = X0 + nf * W + 8, H = Y0 * 2 + DY * 5, g = '', i, j;
    g += '<rect x="' + X0 + '" y="' + (Y0 - 5) + '" width="' + (nf * W) + '" height="' + (DY * 5 + 10) + '" rx="3" fill="#2b1608" stroke="#C9A24B"/>';
    for (i = 0; i <= nf; i++) g += '<line x1="' + (X0 + i * W) + '" y1="' + (Y0 - 5) + '" x2="' + (X0 + i * W) + '" y2="' + (Y0 + DY * 5 + 5) + '" stroke="' + (i === 0 && de === 0 ? '#F6D79B' : '#8d6b34') + '" stroke-width="' + (i === 0 && de === 0 ? 4 : 1.5) + '"/>';
    for (i = 0; i < nf; i++) if ([3, 5, 7, 9, 12].indexOf(de + i) >= 0) g += '<circle cx="' + (X0 + i * W + W / 2) + '" cy="' + (Y0 + DY * 2.5) + '" r="3" fill="#8d6b34"/>';
    for (j = 0; j < 6; j++) {
      var y = Y0 + j * DY;
      g += '<line x1="' + X0 + '" y1="' + y + '" x2="' + (X0 + nf * W) + '" y2="' + y + '" stroke="#E8D8A8" stroke-width="' + (0.8 + j * 0.3) + '"/><text x="' + (X0 - 16) + '" y="' + (y + 4) + '" text-anchor="middle" fill="#6b4a1a" font-size="12" font-weight="700">' + (j + 1) + '.ª</text>';
    }
    for (i = 0; i < nf; i++) g += '<text x="' + (X0 + i * W + W / 2) + '" y="' + (H + 12) + '" text-anchor="middle" fill="#6b4a1a" font-size="11">' + (de + i) + '</text>';
    for (j = 0; j < 6; j++) for (i = 0; i < nf; i++) {
      var tr = de + i, o = GPO[j], m = o[0] + tr, cx = X0 + i * W + W / 2, cy = Y0 + j * DY;
      g += '<g class="gpk" data-gn="' + m + '" data-gl="' + (o[1] ? o[1] + tr : 0) + '" tabindex="0" role="button" aria-label="' + (j + 1) + '.ª ordem, traste ' + tr + ': ' + nome(m) + '"><rect x="' + (X0 + i * W) + '" y="' + (cy - DY / 2) + '" width="' + W + '" height="' + DY + '" fill="transparent"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="' + ((marca || []).indexOf(j + '-' + tr) >= 0 || !marca ? '#C9A24B' : 'none') + '" stroke="#F6D79B" stroke-width="1" class="gpc"/><text x="' + cx + '" y="' + (cy + 3.5) + '" text-anchor="middle" fill="#1a1006" font-size="9" font-weight="700" data-i18n-skip>' + nome(m) + '</text></g>';
    }
    return '<svg class="gpd" viewBox="0 0 ' + w + ' ' + (H + 18) + '" width="100%" style="max-width:' + Math.max(320, w * 1.7) + 'px" role="group" aria-label="Braço da guitarra portuguesa">' + g + '</svg>';
  }
  function pgGuitarra(box) {
    box.innerHTML = '<div class="card"><h3>O braço da guitarra portuguesa</h3><p class="muted small" style="margin:0 0 8px">Cada círculo é uma nota: carrega para ouvir. Cada ordem é um par de cordas que se toca como uma só. A 1.ª ordem (Si) é a mais aguda e a 6.ª (Ré) é a mais grave. O número por baixo é o traste (0 = ordem solta).</p>' + gpDiagrama(0, 5) + '<p class="small muted" style="margin:6px 0 0">Do traste 0 ao 5.º traste. Afinação de Lisboa: Ré, Lá, Si, Mi, Lá, Si (da 6.ª à 1.ª ordem).</p></div>' +
      '<div class="card"><h3>Do 5.º ao 12.º traste</h3>' + gpDiagrama(5, 12) + '<p class="small muted" style="margin:6px 0 0">No 12.º traste cada ordem dá a mesma nota que solta, uma oitava acima.</p></div>' +
      '<div class="card"><h3>Lisboa e Coimbra</h3><p class="small" style="margin:0">Há dois modelos de guitarra portuguesa: a de Lisboa, mais pequena e afinada um tom acima, e a de Coimbra, maior e afinada um tom abaixo. Os músicos usam os mesmos nomes de notas nos dois modelos, por isso a de Coimbra soa um tom abaixo do que está escrito. Este mapa mostra a afinação de Lisboa; no Afinador podes escolher também a de Coimbra.</p></div>';
  }
  // pauta de bateria: posição de cada peça (convenção habitual de percussão)
  function pgBateria(box) {
    var B = window.NDO_BAT; if (!B) { box.innerHTML = ''; return; }
    // [peça, linha/espaço em meios-espaços acima da linha de baixo, x (cabeça em x) ou redonda]
    var P = [['prato', 'Prato de ataque', 10, 'x'], ['hh', 'Charleston', 9, 'x'], ['ride', 'Ride', 8, 'x'], ['tom1', 'Tom agudo', 7, 'o'], ['caixa', 'Caixa', 5, 'o'], ['tom2', 'Tom médio', 6, 'o'], ['tomc', 'Tom de chão', 3, 'o'], ['bumbo', 'Bombo', 1, 'o'], ['pedal', 'Pedal do charleston', -1, 'x']];
    var Y = function (k) { return 90 - k * 5; }, g = '', i;
    for (i = 0; i < 5; i++) g += '<line x1="20" y1="' + (90 - i * 10) + '" x2="' + (60 + P.length * 70) + '" y2="' + (90 - i * 10) + '" stroke="#6b4a1a" stroke-width="1"/>';
    g += '<line x1="20" y1="50" x2="20" y2="90" stroke="#6b4a1a" stroke-width="2"/><rect x="26" y="58" width="5" height="24" fill="#6b4a1a"/><rect x="35" y="58" width="5" height="24" fill="#6b4a1a"/>';
    P.forEach(function (p, n) {
      var x = 90 + n * 70, y = Y(p[2]);
      if (p[2] === 10) g += '<line x1="' + (x - 11) + '" y1="40" x2="' + (x + 11) + '" y2="40" stroke="#6b4a1a"/>';
      g += (p[3] === 'x' ? '<path d="M' + (x - 6) + ' ' + (y - 6) + 'L' + (x + 6) + ' ' + (y + 6) + 'M' + (x + 6) + ' ' + (y - 6) + 'L' + (x - 6) + ' ' + (y + 6) + '" stroke="#1a1006" stroke-width="2.2"/>' : '<ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="5" fill="#1a1006" transform="rotate(-20 ' + x + ' ' + y + ')"/>') +
        '<line x1="' + (p[3] === 'x' ? x + 6 : x + 6) + '" y1="' + y + '" x2="' + (x + 6) + '" y2="' + (y - 32) + '" stroke="#1a1006" stroke-width="1.4"/>' +
        '<text x="' + x + '" y="124" text-anchor="middle" font-size="11" fill="#3b2a12" data-i18n-skip>' + p[1].replace(' do charleston', '') + '</text>';
    });
    box.innerHTML = B.cartao().replace('<section class="card vi">', '<section class="card vi" id="bkit">') +
      '<div class="card"><h3>Como se lê a bateria</h3><p class="muted small" style="margin:0 0 8px">A partitura de bateria usa cinco linhas, mas cada linha e cada espaço é uma peça, não uma nota. Os pratos escrevem-se com um X e os tambores com uma bola. Quanto mais alta a peça no desenho, mais agudo é o som.</p>' +
      '<div style="overflow-x:auto"><svg viewBox="0 0 ' + (80 + P.length * 70) + ' 134" width="' + (80 + P.length * 70) + '" style="min-width:560px;max-width:100%;height:auto" role="img" aria-label="Posição de cada peça da bateria na pauta">' + g + '</svg></div>' +
      '<p class="small muted" style="margin:6px 0 0">Esta é a posição mais usada. Em alguns livros o charleston e os pratos aparecem noutras linhas, por isso confirma sempre a legenda da partitura que estás a ler.</p></div>' +
      '<div class="card"><h3>As peças</h3><ul class="small" style="margin:0;padding-left:18px">' + B.PECAS.map(function (p) { return '<li><b>' + p.nome + '</b>: ' + p.d + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card"><h3>Ritmos explicados</h3><p class="muted small" style="margin:0 0 8px">Cada coluna é uma semicolcheia: contas "1 e & a 2 e & a…". Os quadrados dourados mostram quando toca cada peça. Podes mudar a velocidade.</p>' +
      '<label class="small" for="bbpm">Velocidade: <b id="bbpmv">90</b> batimentos por minuto</label><input id="bbpm" data-bbpm type="range" min="50" max="160" value="90" style="width:100%">' +
      B.PADROES.map(function (p) { return '<div style="margin:12px 0 4px"><b>' + p.nome + '</b> <button type="button" class="btn ghost sm" data-bplay="' + p.id + '" data-bn="' + p.nome + '">▶ ' + p.nome + '</button></div><p class="small muted" style="margin:0">' + p.dica + '</p>' + B.grelha(p, p.id); }).join('') + '</div>';
    var rg = $('#bbpm'); if (rg) rg.oninput = function () { $('#bbpmv').textContent = rg.value; };
  }
  document.addEventListener('click', function (e) {
    var k = e.target.closest && e.target.closest('.gpk');
    if (k) { try { window.Som.tocar('guitarra', +k.getAttribute('data-gn'), 2.6); var l = +k.getAttribute('data-gl'); if (l) window.Som.tocar('guitarra', l, 2.6); } catch (x) {} }
  });

  function pgMapas() {
    var si = A.S().inst, inst = si === 'bateria' ? 'bateria' : si === 'guitarra' ? 'guitarra' : A.voz() === 'violino' ? 'violino' : A.voz() === 'piano' ? 'piano' : A.voz() === 'viola' ? 'viola' : 'sax';
    view.innerHTML = '<div class="stack"><div><span class="kicker">Aprender</span><h1>Onde fica cada nota</h1></div>' +
      '<div class="seg" role="group" aria-label="Instrumento"><button data-i="violino" aria-pressed="' + (inst === 'violino') + '">Violino<small>Cordas e dedos</small></button><button data-i="sax" aria-pressed="' + (inst === 'sax') + '">Saxofone<small>Chaves e dedos</small></button><button data-i="piano" aria-pressed="' + (inst === 'piano') + '">Piano<small>Teclas e notas</small></button><button data-i="viola" aria-pressed="' + (inst === 'viola') + '">Viola<small>Cordas e trastes</small></button><button data-i="guitarra" aria-pressed="' + (inst === 'guitarra') + '">Guitarra portuguesa<small>Ordens e trastes</small></button><button data-i="bateria" aria-pressed="' + (inst === 'bateria') + '">Bateria<small>Peças e ritmos</small></button></div>' +
      '<div id="mp" class="stack"></div></div>';
    function vai(i) {
      $$('.seg [data-i]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.i === i)); });
      (i === 'violino' ? pgViolino : i === 'piano' ? pgPiano : i === 'viola' ? pgViola : i === 'guitarra' ? pgGuitarra : i === 'bateria' ? pgBateria : pgSax)($('#mp'));
    }
    $$('.seg [data-i]').forEach(function (b) { b.onclick = function () { vai(b.dataset.i); }; });
    vai(inst);
  }
  var figAntiga = window.NDO_FIG;
  window.NDO_FIG = function (n) { return n === 'regua' ? reguaViolino(false, 1) : /^regua[2-7]$/.test(n) ? reguaViolino(false, +n.slice(5)) : (figAntiga ? figAntiga(n) : ''); };
  window.NDO_ROTAS = window.NDO_ROTAS || {};
  window.NDO_ROTAS.mapas = pgMapas;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.mapas = 'learn';
  window.NDO_MAPAS = { sax: SAX, nome: nome };
  if (/^#mapas(\/|$)/.test(location.hash)) A.route();
})();

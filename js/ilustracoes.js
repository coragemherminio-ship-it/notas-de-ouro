/* Ilustrações das lições (SVG desenhado por nós, sem imagens de terceiros) e inserção nas lições. */
(function () {
  'use strict';
  var INK = '#3A2412', GOLD = '#D9A93F', GOLD2 = '#F0CD7E', WOOD = '#9A5A26', WOOD2 = '#6E3A14', DARK = '#2A180C', SOFT = '#8A6A4A', RED = '#B23A1C', GRN = '#2F7A44';
  function svg(w, h, corpo, desc) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="' + desc + '" font-family="Inter,Arial,sans-serif" font-size="13" fill="' + INK + '">' + corpo + '</svg>';
  }
  // legenda com linha-guia: (x,y) é o ponto no desenho; (tx,ty) onde começa o texto
  function linhas(x, y, a, t) {
    var L = t.split('|'), o = '<text x="' + x + '" y="' + (y + 4 - (L.length - 1) * 7) + '" text-anchor="' + a + '" font-weight="600">';
    L.forEach(function (l, i) { o += '<tspan x="' + x + '"' + (i ? ' dy="14"' : '') + '>' + l + '</tspan>'; });
    return o + '</text>';
  }
  function lab(x, y, tx, ty, t, esq) {
    var n = t.split('|').length, ex = esq ? tx + 4 : tx - 4, ey = ty;
    if ((!esq && x > tx) || (esq && x < tx)) { ex = esq ? tx - 36 : tx + 36; ey = ty - 11 - (n - 1) * 7; }
    return '<path d="M' + x + ' ' + y + ' L' + ex + ' ' + ey + '" stroke="' + INK + '" stroke-width="1" fill="none"/><circle cx="' + x + '" cy="' + y + '" r="2.6" fill="' + RED + '"/>' + linhas(tx, ty, esq ? 'end' : 'start', t);
  }
  function cap(y, t) {
    var w = t.split(' '), ls = [], c = '';
    w.forEach(function (p) { if ((c + ' ' + p).trim().length > 44) { ls.push(c); c = p; } else c = (c + ' ' + p).trim(); });
    ls.push(c);
    return ls.map(function (l, i) { return '<text x="170" y="' + (y + i * 15) + '" text-anchor="middle" font-size="12" fill="' + SOFT + '">' + l + '</text>'; }).join('');
  }

  /* ---------- violino ---------- */
  function violinoCorpo(ox, oy, s) {
    var g = '<g transform="translate(' + ox + ' ' + oy + ') scale(' + s + ')">';
    // braço e escala
    g += '<path d="M123 70 L137 70 L141 238 L119 238 Z" fill="' + DARK + '"/>';
    // caixa de cravelhas e voluta
    g += '<rect x="117" y="34" width="26" height="38" rx="5" fill="' + WOOD2 + '" stroke="' + INK + '"/>';
    g += '<circle cx="130" cy="22" r="13" fill="' + WOOD + '" stroke="' + INK + '"/><path d="M130 22 m-1 0 a4 4 0 1 1 4 4 a8 8 0 1 1 -8 -8" fill="none" stroke="' + INK + '" stroke-width="1.5"/>';
    [[112, 42], [148, 48], [112, 58], [148, 64]].forEach(function (p) { g += '<rect x="' + (p[0] - 6) + '" y="' + (p[1] - 3) + '" width="12" height="6" rx="3" fill="' + GOLD + '" stroke="' + INK + '"/>'; });
    // corpo
    g += '<path d="M95 205 C95 188 165 188 165 205 C172 238 150 250 150 275 C150 287 172 296 174 332 C177 382 152 398 130 398 C108 398 83 382 86 332 C88 296 110 287 110 275 C110 250 88 238 95 205 Z" fill="' + WOOD + '" stroke="' + INK + '" stroke-width="2"/>';
    g += '<path d="M104 210 C110 200 150 200 156 210" fill="none" stroke="' + GOLD2 + '" stroke-width="2" opacity=".6"/>';
    // efes
    g += '<path d="M108 288 C100 300 114 312 106 334" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><path d="M152 288 C160 300 146 312 154 334" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    // queixeira
    g += '<ellipse cx="95" cy="372" rx="22" ry="12" transform="rotate(-18 95 372)" fill="' + DARK + '" stroke="' + INK + '"/>';
    // estandarte
    g += '<path d="M123 350 L137 350 L134 388 L126 388 Z" fill="' + DARK + '" stroke="' + INK + '"/>';
    // cordas
    [0, 1, 2, 3].forEach(function (i) { g += '<line x1="' + (124.5 + i * 3.7) + '" y1="72" x2="' + (125 + i * 3.4) + '" y2="352" stroke="' + GOLD2 + '" stroke-width="1.3"/>'; });
    // cavalete
    g += '<path d="M110 322 L150 322 L146 332 L114 332 Z" fill="#E8D7B0" stroke="' + INK + '"/>';
    return g + '</g>';
  }
  function figViolino() {
    var g = violinoCorpo(0, 0, 1);
    g += lab(130, 22, 196, 18, 'Voluta (caracol)');
    g += lab(143, 55, 196, 48, 'Cravelhas');
    g += lab(130, 140, 196, 120, 'Braço e escala');
    g += lab(132, 210, 196, 200, 'Cordas (Sol, Ré, Lá, Mi)');
    g += lab(153, 310, 196, 290, 'Efe');
    g += lab(150, 327, 196, 328, 'Cavalete');
    g += lab(132, 372, 196, 366, 'Estandarte');
    g += lab(80, 378, 4, 414, 'Queixeira');
    return svg(340, 425, g, 'Desenho do violino com as partes identificadas');
  }

  /* ---------- arco ---------- */
  function arcoBase(y) {
    var g = '';
    g += '<path d="M14 ' + y + ' L318 ' + (y - 8) + '" stroke="' + WOOD2 + '" stroke-width="5" stroke-linecap="round"/>';
    g += '<path d="M40 ' + (y + 22) + ' L316 ' + (y - 4) + '" stroke="#EFE3C4" stroke-width="7" stroke-linecap="round" opacity=".95"/><path d="M40 ' + (y + 22) + ' L316 ' + (y - 4) + '" stroke="' + INK + '" stroke-width="1" fill="none"/>';
    g += '<rect x="26" y="' + (y - 2) + '" width="26" height="26" rx="3" transform="rotate(-2 39 ' + (y + 10) + ')" fill="' + DARK + '" stroke="' + INK + '"/>';
    g += '<rect x="2" y="' + (y - 7) + '" width="12" height="9" rx="2" fill="' + GOLD + '" stroke="' + INK + '"/>';
    return g;
  }
  function figArco() {
    var y = 78, g = arcoBase(y);
    g += lab(8, y - 3, 4, 28, 'Parafuso');
    g += lab(36, y + 10, 14, 128, 'Talão');
    g += lab(180, y - 6, 140, 28, 'Vara|(madeira)');
    g += lab(180, y + 12, 190, 128, 'Crina|(os pelos)');
    g += lab(314, y - 8, 292, 28, 'Ponta', true);
    return svg(340, 166, g, 'Desenho do arco com as partes identificadas');
  }
  function seta(x1, y, x2, cor, txt) {
    var d = x2 > x1 ? -8 : 8;
    return '<path d="M' + x1 + ' ' + y + ' L' + x2 + ' ' + y + '" stroke="' + cor + '" stroke-width="3.5" stroke-linecap="round"/><path d="M' + x2 + ' ' + y + ' l' + d + ' -7 m' + (-d) + ' 7 l' + d + ' 7" stroke="' + cor + '" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<text x="170" y="' + (y - 10) + '" text-anchor="middle" font-weight="700" fill="' + cor + '">' + txt + '</text>';
  }
  function figArcadas() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">O arco anda sobre a corda</text>';
    g += '<rect x="12" y="62" width="316" height="6" rx="3" fill="' + GOLD2 + '" stroke="' + INK + '"/>';
    g += '<text x="12" y="52" font-size="11">talão</text><text x="328" y="52" font-size="11" text-anchor="end">ponta</text>';
    g += seta(30, 96, 310, GRN, 'Arco para baixo: do talão à ponta (⊓)');
    g += seta(310, 150, 30, RED, 'Arco para cima: da ponta ao talão (V)');
    g += cap(184, 'Uma nota por arcada = détaché. Várias notas numa arcada = legato.');
    return svg(340, 212, g, 'Arco para baixo e arco para cima');
  }
  function figPegada() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Pegada do arco (vista de lado)</text>';
    g += arcoBase(70).replace(/translate/g, 'translate');
    // dedos como círculos junto ao talão
    var pts = [[34, 98, 'Polegar (dobrado, entre a vara e a crina)'], [44, 40, 'Indicador'], [55, 40, 'Médio'], [66, 42, 'Anelar'], [78, 36, 'Mindinho (curvo, no topo)']];
    g += '<circle cx="36" cy="98" r="7" fill="' + GOLD + '" stroke="' + INK + '"/><text x="36" y="102" font-size="10" text-anchor="middle">P</text>';
    ['1', '2', '3', '4'].forEach(function (n, i) { var x = 44 + i * 12, y = 56 - (i === 3 ? 4 : 0); g += '<circle cx="' + x + '" cy="' + y + '" r="6.5" fill="' + GOLD2 + '" stroke="' + INK + '"/><text x="' + x + '" y="' + (y + 3.5) + '" font-size="10" text-anchor="middle">' + n + '</text>'; });
    g += lab(36, 105, 60, 134, 'Polegar dobrado,|na curva do talão');
    g += lab(52, 50, 120, 36, '1 indicador · 2 médio|3 anelar · 4 mindinho');
    g += cap(170, 'Dedos relaxados e curvos. Nunca fechar o punho.');
    return svg(340, 200, g, 'Desenho da pegada do arco');
  }
  function figContacto() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Onde o arco toca a corda</text>';
    g += '<rect x="30" y="40" width="280" height="150" rx="10" fill="#FBF3DF" stroke="' + INK + '"/>';
    // escala, zona do meio, cavalete
    g += '<rect x="30" y="40" width="80" height="150" fill="#E6D7B2" opacity=".8"/><rect x="110" y="40" width="100" height="150" fill="#EBC77A" opacity=".55"/><rect x="210" y="40" width="100" height="150" fill="#D88A55" opacity=".45"/>';
    g += '<rect x="30" y="40" width="26" height="150" fill="' + DARK + '"/><rect x="296" y="40" width="14" height="150" fill="' + GOLD2 + '" stroke="' + INK + '"/>';
    [0, 1, 2, 3].forEach(function (i) { g += '<line x1="56" y1="' + (70 + i * 28) + '" x2="296" y2="' + (70 + i * 28) + '" stroke="' + INK + '" stroke-width="1.5"/>'; });
    g += '<text x="70" y="206" font-size="12" fill="' + INK + '">Perto da escala</text><text x="70" y="221" font-size="12" fill="' + SOFT + '">som suave e doce</text>';
    g += '<text x="150" y="238" font-size="12">Meio</text><text x="150" y="253" font-size="12" fill="' + SOFT + '">som normal</text>';
    g += '<text x="318" y="206" font-size="12" text-anchor="end">Perto do cavalete</text><text x="318" y="221" font-size="12" text-anchor="end" fill="' + SOFT + '">som forte e brilhante</text>';
    g += '<text x="43" y="34" font-size="11" text-anchor="middle">escala</text><text x="303" y="34" font-size="11" text-anchor="middle">cavalete</text>';
    return svg(340, 262, g, 'Zonas da corda onde passa o arco: perto da escala, meio e perto do cavalete');
  }

  /* ---------- braço do violino ---------- */
  var COR = [
    ['Sol', ['Sol', 'Lá', 'Si', 'Dó', 'Ré']], ['Ré', ['Ré', 'Mi', 'Fá♯', 'Sol', 'Lá']],
    ['Lá', ['Lá', 'Si', 'Dó♯', 'Ré', 'Mi']], ['Mi', ['Mi', 'Fá♯', 'Sol♯', 'Lá', 'Si']]
  ];
  var SEMI = [0, 2, 4, 5, 7];
  function figBraco() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Braço do violino: primeira posição</text>';
    var xs = [48, 112, 176, 240];
    g += '<rect x="20" y="34" width="290" height="276" rx="8" fill="' + DARK + '"/><rect x="20" y="30" width="290" height="8" fill="#EFE3C4" stroke="' + INK + '"/>';
    COR.forEach(function (c, i) {
      var x = xs[i];
      g += '<line x1="' + x + '" y1="38" x2="' + x + '" y2="312" stroke="' + GOLD2 + '" stroke-width="' + (3.4 - i * .6) + '"/>';
      g += '<text x="' + x + '" y="326" text-anchor="middle" font-weight="700">' + c[0] + '</text>';
      c[1].forEach(function (n, d) {
        var y = d === 0 ? 30 : 38 + SEMI[d] * 34 - 8;
        if (d === 0) return;
        g += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1.5"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-weight="700" font-size="12">' + d + '</text>';
        g += '<text x="' + (x + 18) + '" y="' + (y + 4) + '" font-size="12" fill="#F6E7BE">' + n + '</text>';
      });
    });
    g += cap(346, 'Os números são os dedos: 1 indicador, 2 médio, 3 anelar, 4 mindinho.');
    return svg(340, 374, g, 'Mapa dos dedos nas quatro cordas do violino');
  }

  /* ---------- postura ---------- */
  function figPostura() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Postura de pé</text>';
    // corpo
    g += '<circle cx="190" cy="62" r="22" fill="#E9C9A0" stroke="' + INK + '" stroke-width="2"/>';
    g += '<path d="M190 84 L190 96 M190 96 C160 100 156 112 156 150 L156 215 M190 96 C222 100 226 112 226 150 L226 215" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
    g += '<path d="M156 150 L156 215 L226 215 L226 150" fill="#6F4A28" opacity=".35"/>';
    g += '<path d="M168 215 L164 330 M214 215 L218 330" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>';
    g += '<path d="M150 330 L180 330 M202 330 L232 330" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
    // violino inclinado, apoiado no ombro esquerdo
    g += '<g transform="translate(176 108) rotate(-74) scale(.42) translate(-130 -300)">' + violinoCorpo(0, 0, 1).replace(/^<g[^>]*>/, '<g>') + '</g>';
    // braço esquerdo apoia o violino
    g += '<path d="M158 120 C140 134 112 128 92 104" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>';
    // arco e braço direito
    g += '<path d="M226 120 C250 140 262 150 268 130" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>';
    g += '<path d="M236 140 L320 140" stroke="' + WOOD2 + '" stroke-width="4" stroke-linecap="round"/>';
    g += lab(204, 50, 226, 30, 'Cabeça direita,|queixo apoiado');
    g += lab(224, 102, 240, 70, 'Ombros soltos');
    g += lab(96, 96, 6, 60, 'Violino quase|paralelo ao chão');
    g += lab(120, 130, 6, 190, 'Cotovelo esquerdo|por baixo');
    g += lab(300, 140, 334, 196, 'Cotovelo direito|à altura do arco', true);
    g += lab(214, 328, 236, 366, 'Pés à largura|dos ombros');
    return svg(340, 392, g, 'Desenho da postura de pé com o violino');
  }

  /* ---------- saxofone ---------- */
  function figSax() {
    var g = '';
    // corpo (tubo) e campana
    g += '<path d="M150 118 L150 300 C150 355 236 360 236 300 L236 262" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M150 118 L150 300 C150 355 236 360 236 300 L236 262" fill="none" stroke="' + GOLD + '" stroke-width="24" stroke-linecap="round"/>';
    g += '<path d="M218 252 L254 252 L266 232 L206 232 Z" fill="' + GOLD2 + '" stroke="' + INK + '" stroke-width="2" transform="translate(0 0)"/>';
    // pescoço
    g += '<path d="M150 118 C150 80 110 62 70 74" fill="none" stroke="' + INK + '" stroke-width="16" stroke-linecap="round"/><path d="M150 118 C150 80 110 62 70 74" fill="none" stroke="' + GOLD + '" stroke-width="11" stroke-linecap="round"/>';
    // boquilha, palheta, braçadeira
    g += '<path d="M72 74 L40 84 L34 94 L70 86 Z" fill="#2A180C" stroke="' + INK + '"/>';
    g += '<path d="M70 80 L38 90" stroke="#E8D7B0" stroke-width="3"/>';
    g += '<rect x="52" y="76" width="9" height="14" rx="2" transform="rotate(-18 56 83)" fill="' + GOLD2 + '" stroke="' + INK + '"/>';
    // chaves
    for (var i = 0; i < 6; i++) g += '<circle cx="150" cy="' + (150 + i * 24) + '" r="8" fill="' + GOLD2 + '" stroke="' + INK + '" stroke-width="1.5"/>';
    g += '<circle cx="128" cy="130" r="5" fill="' + RED + '" stroke="' + INK + '"/>';
    g += '<rect x="166" y="170" width="14" height="52" rx="6" fill="' + GOLD2 + '" stroke="' + INK + '"/>';
    g += lab(36, 90, 4, 128, 'Boquilha');
    g += lab(56, 83, 4, 36, 'Palheta e|braçadeira');
    g += lab(112, 68, 150, 28, 'Pescoço');
    g += lab(128, 130, 114, 176, 'Chave da|oitava', true);
    g += lab(150, 200, 196, 140, 'Chaves');
    g += lab(150, 300, 118, 316, 'Corpo', true);
    g += lab(236, 242, 270, 214, 'Campana');
    return svg(340, 380, g, 'Desenho do saxofone com as partes identificadas');
  }
  function figEmbocadura() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Embocadura (vista de lado)</text>';
    // boquilha
    g += '<path d="M60 120 L250 100 L262 120 L250 142 L60 150 Z" fill="#2A180C" stroke="' + INK + '" stroke-width="2"/>';
    g += '<path d="M62 150 L248 142 L248 150 L64 160 Z" fill="#E8D7B0" stroke="' + INK + '"/>';
    g += '<rect x="150" y="134" width="22" height="30" rx="4" fill="' + GOLD2 + '" stroke="' + INK + '"/>';
    // dentes de cima e lábio de baixo
    g += '<path d="M60 96 L90 96 L90 122 L76 122 Z" fill="#fff" stroke="' + INK + '"/>';
    g += '<path d="M46 170 C60 150 90 156 110 158 L110 178 C80 182 56 184 46 170 Z" fill="#E48A7A" stroke="' + INK + '"/>';
    g += '<path d="M60 70 L80 70 L80 94" fill="none" stroke="' + INK + '" stroke-width="1" stroke-dasharray="3 3"/>';
    g += lab(78, 108, 110, 50, 'Dentes de cima|apoiam na boquilha');
    g += lab(86, 168, 8, 214, 'Lábio de baixo|cobre os dentes');
    g += lab(220, 147, 236, 196, 'Palheta');
    g += lab(161, 160, 150, 236, 'Braçadeira');
    g += lab(244, 112, 330, 60, 'Entra cerca de|1 cm na boca', true);
    g += cap(272, 'Cantos da boca firmes, como se dissesses "u". Bochechas planas.');
    return svg(340, 310, g, 'Desenho da embocadura do saxofone');
  }
  function figMontagem() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Boquilha, palheta e braçadeira</text>';
    g += '<path d="M30 80 L200 64 L214 82 L200 104 L30 116 Z" fill="#2A180C" stroke="' + INK + '" stroke-width="2"/>';
    g += '<path d="M32 116 L198 104 L198 112 L34 126 Z" fill="#E8D7B0" stroke="' + INK + '"/>';
    g += '<rect x="92" y="98" width="24" height="34" rx="4" fill="' + GOLD2 + '" stroke="' + INK + '" stroke-width="1.5"/>';
    g += lab(60, 92, 30, 168, 'Boquilha|(parte plana por baixo)');
    g += lab(150, 118, 190, 150, 'Palheta|(lado liso na boquilha)');
    g += lab(104, 100, 150, 38, 'Braçadeira|(aperta a palheta)');
    g += cap(230, 'A ponta da palheta fica quase à altura da ponta da boquilha.');
    return svg(340, 262, g, 'Desenho da montagem da palheta na boquilha');
  }
  function figRespira() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Respirar com o diafragma</text>';
    g += '<path d="M120 50 C90 60 84 100 90 150 C94 200 100 230 100 262 L240 262 C240 230 246 200 250 150 C256 100 250 60 220 50 Z" fill="#F3DDB8" stroke="' + INK + '" stroke-width="2"/>';
    g += '<path d="M150 60 C120 70 118 130 130 160 C150 170 170 160 170 130 L170 70 Z" fill="#E88F85" stroke="' + INK + '"/><path d="M190 70 L190 130 C190 160 210 170 230 160 C242 130 240 70 210 60 Z" fill="#E88F85" stroke="' + INK + '"/>';
    g += '<path d="M104 176 C140 150 200 150 236 176" fill="none" stroke="' + GRN + '" stroke-width="3.5"/>';
    g += '<path d="M104 200 C140 214 200 214 236 200" fill="none" stroke="' + GRN + '" stroke-width="2.5" stroke-dasharray="5 4"/>';
    g += '<path d="M255 215 L290 215 M282 207 L290 215 L282 223" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>';
    g += lab(170, 110, 268, 80, 'Pulmões');
    g += lab(236, 176, 268, 140, 'Diafragma');
    g += '<text x="296" y="219" font-size="12" fill="' + RED + '" font-weight="700">barriga</text><text x="296" y="234" font-size="12" fill="' + RED + '" font-weight="700">sai</text>';
    g += cap(290, 'Ao inspirar, a barriga sai e os ombros ficam quietos.');
    return svg(340, 318, g, 'Desenho dos pulmões e do diafragma');
  }

  /* ---------- teoria ---------- */
  function figTeclado() {
    var N = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si', 'Dó'];
    var w = 38, x0 = 12, g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Escala de Dó maior no teclado</text>';
    for (var i = 0; i < 8; i++) g += '<rect x="' + (x0 + i * w) + '" y="26" width="' + w + '" height="120" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/><text x="' + (x0 + i * w + w / 2) + '" y="136" text-anchor="middle" font-weight="700" font-size="12">' + N[i] + '</text>';
    [0, 1, 3, 4, 5].forEach(function (i) { g += '<rect x="' + (x0 + i * w + w * .68) + '" y="26" width="' + (w * .64) + '" height="74" fill="' + INK + '"/>'; });
    var T = ['tom', 'tom', 'meio-tom', 'tom', 'tom', 'tom', 'meio-tom'];
    for (var j = 0; j < 7; j++) {
      var ax = x0 + j * w + w / 2, bx = x0 + (j + 1) * w + w / 2, semi = T[j] === 'meio-tom', c = semi ? RED : GRN;
      g += '<path d="M' + ax + ' 160 Q' + ((ax + bx) / 2) + ' 186 ' + bx + ' 160" fill="none" stroke="' + c + '" stroke-width="2.5"/>';
      g += '<text x="' + ((ax + bx) / 2) + '" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="' + c + '">' + (semi ? '½' : '1') + '</text>';
    }
    g += cap(216, '1 = tom · ½ = meio-tom. Entre Mi–Fá e Si–Dó não há tecla preta.');
    return svg(340, 244, g, 'Teclado com a escala de Dó maior, tons e meios-tons');
  }
  function figDuracao() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Quantos tempos dura cada nota (compasso 4/4)</text>';
    var linhas = [['Semibreve', 1, '4 tempos'], ['Mínima', 2, '2 tempos'], ['Semínima', 4, '1 tempo'], ['Colcheia', 8, '½ tempo']];
    linhas.forEach(function (l, r) {
      var y = 34 + r * 48, n = l[1], bw = 220 / n;
      g += '<text x="4" y="' + (y + 20) + '" font-size="12" font-weight="700">' + l[0] + '</text>';
      for (var i = 0; i < n; i++) g += '<rect x="' + (96 + i * bw) + '" y="' + y + '" width="' + (bw - 3) + '" height="30" rx="5" fill="' + (r % 2 ? GOLD2 : GOLD) + '" stroke="' + INK + '"/>';
      g += '<text x="' + (96 + 110) + '" y="' + (y + 44) + '" text-anchor="middle" font-size="11" fill="' + SOFT + '">' + l[2] + '</text>';
    });
    return svg(340, 232, g, 'Barras com a duração da semibreve, mínima, semínima e colcheia');
  }
  function figDinamica() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Do suave ao forte</text>';
    var D = [['pp', 'muito suave'], ['p', 'suave'], ['mp', 'meio suave'], ['mf', 'meio forte'], ['f', 'forte'], ['ff', 'muito forte']];
    D.forEach(function (d, i) {
      var x = 16 + i * 52, h = 14 + i * 16;
      g += '<rect x="' + x + '" y="' + (150 - h) + '" width="42" height="' + h + '" rx="5" fill="' + (i < 3 ? GOLD2 : GOLD) + '" stroke="' + INK + '"/>';
      g += '<text x="' + (x + 21) + '" y="172" text-anchor="middle" font-size="18" font-weight="700" font-style="italic" font-family="Georgia,serif">' + d[0] + '</text>';
      g += '<text x="' + (x + 21) + '" y="188" text-anchor="middle" font-size="10" fill="' + SOFT + '">' + d[1] + '</text>';
    });
    g += '<path d="M20 214 L150 202 M20 214 L150 226" stroke="' + INK + '" stroke-width="2" fill="none"/><text x="85" y="244" text-anchor="middle" font-size="12">crescendo (cresc.)</text>';
    g += '<path d="M190 202 L320 214 M190 226 L320 214" stroke="' + INK + '" stroke-width="2" fill="none"/><text x="255" y="244" text-anchor="middle" font-size="12">diminuendo (dim.)</text>';
    return svg(340, 256, g, 'Escala de dinâmicas de pp a ff e sinais de crescendo e diminuendo');
  }


  function figQuintas() {
    var M = ['Dó', 'Sol', 'Ré', 'Lá', 'Mi', 'Si', 'Fá♯', 'Ré♭', 'Lá♭', 'Mi♭', 'Si♭', 'Fá'];
    var m = ['Lá', 'Mi', 'Si', 'Fá♯', 'Dó♯', 'Sol♯', 'Mi♭', 'Si♭', 'Fá', 'Dó', 'Sol', 'Ré'];
    var N = ['0', '1♯', '2♯', '3♯', '4♯', '5♯', '6', '5♭', '4♭', '3♭', '2♭', '1♭'];
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Círculo das quintas</text>';
    g += '<circle cx="170" cy="160" r="118" fill="#F7EBC8" stroke="' + INK + '" stroke-width="1.5"/><circle cx="170" cy="160" r="80" fill="#EFDDA8" stroke="' + INK + '"/><circle cx="170" cy="160" r="42" fill="#F7EBC8" stroke="' + INK + '"/>';
    for (var i = 0; i < 12; i++) {
      var a = (i * 30 - 90) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      g += '<text x="' + (170 + c * 99).toFixed(1) + '" y="' + (160 + s * 99 + 5).toFixed(1) + '" text-anchor="middle" font-size="15" font-weight="700">' + M[i] + '</text>';
      g += '<text x="' + (170 + c * 61).toFixed(1) + '" y="' + (160 + s * 61 + 4).toFixed(1) + '" text-anchor="middle" font-size="12" fill="' + WOOD2 + '">' + m[i] + 'm</text>';
      g += '<text x="' + (170 + c * 134).toFixed(1) + '" y="' + (160 + s * 134 + 4).toFixed(1) + '" text-anchor="middle" font-size="11" fill="' + RED + '" font-weight="700">' + N[i] + '</text>';
    }
    g += '<text x="170" y="156" text-anchor="middle" font-size="11">maiores</text><text x="170" y="170" text-anchor="middle" font-size="11" fill="' + WOOD2 + '">menores</text>';
    g += cap(312, 'Cada passo no sentido dos ponteiros sobe uma quinta e acrescenta um sustenido.');
    return svg(340, 342, g, 'Círculo das quintas com tonalidades maiores, menores e número de alterações');
  }

  function animArco() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Arco para baixo e para cima</text>';
    g += '<rect x="20" y="118" width="300" height="6" rx="3" fill="#C9C9C9" stroke="' + INK + '"/><text x="20" y="150" font-size="12" fill="' + SOFT + '">talão (perto da mão)</text><text x="320" y="150" text-anchor="end" font-size="12" fill="' + SOFT + '">ponta</text>';
    g += '<g><rect x="30" y="100" width="150" height="10" rx="5" fill="' + WOOD2 + '"/><rect x="30" y="112" width="150" height="4" fill="#F5F0DC" stroke="' + INK + '" stroke-width=".5"/><rect x="24" y="96" width="14" height="24" rx="4" fill="' + DARK + '"/>';
    g += '<animateTransform attributeName="transform" type="translate" values="0 0;140 0;0 0" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" keyTimes="0;.5;1"/></g>';
    g += '<text x="170" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="' + RED + '">arco ↓ (talão ➝ ponta) · arco ↑ (ponta ➝ talão)</text>';
    g += cap(190, 'Velocidade constante e arco paralelo ao cavalete.');
    return svg(340, 218, g, 'Animação do arco a deslizar na corda');
  }
  function animRespira() {
    var g = '<text x="170" y="16" text-anchor="middle" font-weight="700">Respirar fundo e devagar</text>';
    g += '<ellipse cx="170" cy="120" rx="60" ry="50" fill="#E88F85" stroke="' + INK + '" stroke-width="2">';
    g += '<animate attributeName="rx" values="50;76;50" dur="6s" repeatCount="indefinite"/><animate attributeName="ry" values="42;62;42" dur="6s" repeatCount="indefinite"/></ellipse>';
    g += '<text x="170" y="125" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">ar</text>';
    g += '<text x="170" y="206" text-anchor="middle" font-size="13" fill="' + RED + '" font-weight="700">inspira 4 tempos · expira 8 tempos</text>';
    g += cap(236, 'Treina com o círculo: enche ao inspirar, esvazia devagar ao expirar.');
    return svg(340, 262, g, 'Animação da respiração');
  }
  var FIG = { animarco: animArco, animrespira: animRespira, quintas: figQuintas, violino: figViolino, arco: figArco, arcadas: figArcadas, pegada: figPegada, contacto: figContacto, braco: figBraco, postura: figPostura, sax: figSax, embocadura: figEmbocadura, montagem: figMontagem, respira: figRespira, teclado: figTeclado, duracao: figDuracao, dinamica: figDinamica };
  window.NDO_FIG = function (n) { try { return FIG[n] ? FIG[n]() : ''; } catch (e) { return ''; } };

  // ---- inserção nas lições ----
  function F(n, leg) { return { t: 'fig', n: n, leg: leg || '' }; }
  var C = window.CURSO || {};
  function lic(id) { var r = null; ['teoria', 'violino', 'saxofone'].forEach(function (k) { (C[k] || []).forEach(function (l) { if (l.id === id) r = l; }); }); return r; }
  // depois do n-ésimo bloco (1 = primeiro bloco)
  function pos(id, depois, blocos) { var l = lic(id); if (!l) return; l.corpo.splice.apply(l.corpo, [depois, 0].concat(blocos)); }
  pos('vio-1-1', 1, [F('violino', 'Partes do violino.')]);
  pos('vio-1-1', 4, [F('arco', 'Partes do arco.')]);   // depois da lista
  pos('vio-1-2', 1, [F('postura', 'Em pé, com o corpo equilibrado e os ombros soltos.')]);
  pos('vio-1-3', 2, [F('animarco')]);
  pos('vio-2-2', 1, [F('animarco')]);
  pos('sax-1-3', 2, [F('animrespira')]);
  pos('sax-4-1', 1, [F('animrespira')]);
  pos('vio-1-3', 1, [F('pegada', 'Como segurar o arco.'), F('contacto')]);
  pos('vio-1-7', 3, [F('braco', 'Cada número é um dedo; ao lado está o nome da nota.')]);
  pos('vio-2-2', 2, [F('arcadas')]);
  pos('vio-2-3', 2, [F('contacto')]);
  pos('vio-2-6', 1, [F('braco')]);
  pos('sax-1-1', 1, [F('sax', 'Partes do saxofone.')]);
  pos('sax-1-2', 1, [F('montagem')]);
  pos('sax-1-3', 1, [F('respira')]);
  pos('sax-1-4', 1, [F('embocadura'), F('montagem')]);
  pos('teo-1-3', 2, [F('duracao')]);
  pos('teo-1-6', 3, [F('teclado')]);
  pos('teo-2-4', 2, [F('teclado', 'Conta os tons e meios-tons para saber o tamanho de um intervalo.')]);
  pos('teo-2-5', 2, [F('dinamica')]);
})();

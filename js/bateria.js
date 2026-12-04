/* Bateria: peças, padrões rítmicos, grelha de leitura e leitor com som (sintetizado no aparelho, em js/som.js). */
(function () {
  'use strict';
  // posições sobre a foto img/bateria-cima.jpg (1600 x 1600)
  var PECAS = [
    { id: 'prato', nome: 'Prato de ataque (crash)', pts: '412,358 384,356 357,350 331,343 307,332 285,320 265,305 248,288 235,270 225,251 219,231 217,211 219,191 224,171 234,152 246,134 263,118 282,104 304,92 328,82 353,74 380,70 408,68 436,69 464,73 490,79 515,88 539,100 559,114 578,129 593,147 604,165 612,185 616,205 617,225 613,245 606,264 594,283 580,300 562,315 542,328 519,340 494,348 467,354 440,357 412,358', d: 'Som forte e a acabar depressa. Usa-se para marcar o início de uma parte.' },
    { id: 'ride', nome: 'Prato de condução (ride)', pts: '1276,492 1242,485 1210,476 1179,462 1151,446 1125,426 1103,404 1085,380 1071,354 1061,327 1056,300 1056,272 1061,245 1070,218 1084,194 1101,171 1123,150 1148,133 1177,118 1207,107 1240,100 1273,97 1307,97 1341,101 1374,109 1406,121 1435,135 1462,154 1486,174 1506,198 1523,223 1535,249 1542,276 1544,304 1542,332 1535,359 1524,384 1508,408 1488,430 1465,449 1438,465 1408,477 1377,487 1344,492 1310,494 1276,492', d: 'Som mais fino e contínuo, para manter o ritmo em vez do charleston.' },
    { id: 'hh', nome: 'Charleston (hi-hat)', pts: '238,806 215,812 193,816 170,818 149,818 128,816 109,812 92,806 77,797 65,787 55,776 48,763 45,749 44,734 47,719 53,704 61,688 73,673 87,659 103,646 122,634 142,623 163,614 185,607 208,601 230,598 252,597 274,598 293,602 312,607 328,614 341,623 352,634 361,646 366,660 368,674 367,689 363,705 355,720 345,735 332,750 317,764 300,776 280,788 260,798 238,806', d: 'Dois pratos que se fecham com o pedal da esquerda. Toca-se com a baqueta.' },
    { id: 'caixa', nome: 'Caixa', pts: '684,719 683,738 680,756 673,773 663,790 650,806 635,820 617,833 598,843 576,852 554,858 531,861 508,862 484,861 462,857 440,850 420,841 402,830 386,817 372,803 362,787 354,770 349,752 348,734 350,715 355,697 364,680 375,664 389,649 406,635 424,624 445,614 467,607 489,602 513,600 536,600 559,603 581,608 602,616 621,626 639,638 653,652 665,667 675,684 681,701 684,719', d: 'O tambor de som seco. Marca normalmente o 2.º e o 4.º tempo.' },
    { id: 'tom1', nome: 'Tom agudo', pts: '811,490 810,505 806,520 801,534 793,547 783,559 772,570 759,580 745,587 729,593 713,596 697,598 681,597 664,595 649,590 634,584 620,575 608,565 598,553 589,541 582,527 578,512 575,498 575,482 578,468 582,453 589,439 598,427 608,415 620,405 634,396 649,390 664,385 681,383 697,382 713,384 729,387 745,393 759,400 772,410 783,421 793,433 801,446 806,460 810,475 811,490', d: 'Tambor pequeno e agudo, usado nos preenchimentos.' },
    { id: 'tom2', nome: 'Tom médio', pts: '1105,487 1104,502 1100,517 1093,532 1084,545 1072,558 1059,569 1043,578 1026,586 1008,592 989,595 970,597 950,596 931,594 913,589 895,582 879,574 864,563 852,552 841,539 833,525 828,510 825,495 825,479 828,464 833,449 841,435 852,422 864,411 879,400 895,392 913,385 931,380 950,378 970,377 989,379 1008,382 1026,388 1043,396 1059,405 1072,416 1084,429 1093,442 1100,457 1104,472 1105,487', d: 'Um pouco mais grave que o tom agudo.' },
    { id: 'bumbo', nome: 'Bombo', pts: '838,932 810,932 783,930 756,925 731,918 708,909 688,897 670,884 655,869 644,853 636,836 633,819 633,801 637,783 644,766 656,749 670,734 688,719 709,707 732,696 757,687 783,681 810,677 838,676 866,677 893,680 918,686 942,694 964,705 983,717 1000,731 1013,746 1022,763 1028,780 1030,798 1028,816 1022,834 1013,851 999,867 983,882 964,895 942,907 918,917 892,924 865,929 838,932', d: 'O tambor grande e grave, tocado com o pedal do pé direito. Marca o 1.º e o 3.º tempo.' },
    { id: 'tomc', nome: 'Tom de chão', pts: '1398,790 1395,809 1388,828 1378,845 1366,861 1350,876 1332,889 1312,899 1290,907 1267,913 1243,916 1219,916 1194,914 1170,909 1147,901 1126,891 1106,879 1089,865 1074,849 1062,832 1054,814 1048,795 1046,775 1048,756 1052,737 1060,719 1071,703 1086,687 1102,674 1121,662 1143,653 1165,646 1189,641 1213,640 1238,641 1262,645 1285,651 1308,660 1328,671 1347,684 1363,699 1376,715 1386,733 1393,752 1397,771 1398,790', d: 'O tambor mais grave de cima. Tem pernas e apoia-se no chão.' }
  ];
  var NOME = {}; PECAS.forEach(function (p) { NOME[p.id] = p.nome; });
  NOME.hha = 'Charleston aberto'; NOME.pedal = 'Pedal do charleston';
  // padrões: 16 passos por compasso de 4 tempos (semicolcheias). Os números são os passos onde toca (0 = tempo 1).
  var PADROES = [
    { id: 'rock', nome: 'Rock básico', bpm: 90, dica: 'Charleston em todas as colcheias, bombo no 1 e no 3, caixa no 2 e no 4. É o ritmo mais usado do mundo.',
      p: { hh: [0, 2, 4, 6, 8, 10, 12, 14], bumbo: [0, 8], caixa: [4, 12] } },
    { id: 'rock2', nome: 'Rock com bombo extra', bpm: 90, dica: 'Igual ao anterior, mas com um bombo a mais antes do 4.º tempo.',
      p: { hh: [0, 2, 4, 6, 8, 10, 12, 14], bumbo: [0, 8, 10], caixa: [4, 12] } },
    { id: 'balada', nome: 'Balada (devagar)', bpm: 66, dica: 'Mais lento e calmo. Bom para começar a controlar o tempo.',
      p: { hh: [0, 2, 4, 6, 8, 10, 12, 14], bumbo: [0, 10], caixa: [4, 12] } },
    { id: 'disco', nome: 'Disco', bpm: 110, dica: 'Bombo em todos os tempos, caixa no 2 e no 4, charleston aberto entre os bombos.',
      p: { bumbo: [0, 4, 8, 12], caixa: [4, 12], hh: [0, 4, 8, 12], hha: [2, 6, 10, 14] } },
    { id: 'semi', nome: 'Rock com semicolcheias', bpm: 80, dica: 'O charleston toca quatro notas por tempo. Mantém a mão regular.',
      p: { hh: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], bumbo: [0, 10], caixa: [4, 12] } },
    { id: 'ride', nome: 'Rock com ride', bpm: 90, dica: 'O ride faz o trabalho do charleston. Dá um som mais aberto, bom para refrões.',
      p: { ride: [0, 2, 4, 6, 8, 10, 12, 14], bumbo: [0, 8], caixa: [4, 12] } },
    { id: 'fill', nome: 'Passagem pelos toms', bpm: 80, dica: 'Um preenchimento: desce dos toms agudos para o tom de chão e acaba na caixa.',
      p: { tom1: [0, 2], tom2: [4, 6], tomc: [8, 10], caixa: [12, 13, 14, 15], prato: [0] } }
  ];
  var ORDEM = ['prato', 'ride', 'hh', 'hha', 'tom1', 'tom2', 'caixa', 'tomc', 'bumbo'];
  var CONT = ['1', 'e', 'e', 'a', '2', 'e', 'e', 'a', '3', 'e', 'e', 'a', '4', 'e', 'e', 'a'];
  CONT = ['1', 'e', '&', 'a', '2', 'e', '&', 'a', '3', 'e', '&', 'a', '4', 'e', '&', 'a'];

  function toca(peca, quando, vol) { try { window.Som.bateria(peca, quando, vol); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }


  var H8b = [0, 2, 4, 6, 8, 10, 12, 14], H16 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  [
    { id: 'punk', nome: 'Punk (rápido)', bpm: 140, dica: 'Bombo em todos os tempos e caixa no 2 e no 4, tudo depressa. Pede um pulso firme e relaxado.', p: { hh: H8b, bumbo: [0, 4, 8, 12], caixa: [4, 12] } },
    { id: 'hiphop', nome: 'Hip-hop (balanço)', bpm: 88, dica: 'Ritmo mais lento, com bombos fora do tempo que dão balanço.', p: { hh: H8b, bumbo: [0, 7, 10], caixa: [4, 12] } },
    { id: 'meiotempo', nome: 'Meio tempo (half-time)', bpm: 80, dica: 'A caixa só toca no 3.º tempo, o que faz o ritmo parecer mais lento e pesado.', p: { hh: H8b, bumbo: [0, 10], caixa: [8] } },
    { id: 'funk', nome: 'Funk (semicolcheias)', bpm: 96, dica: 'O charleston toca todas as semicolcheias e o bombo dança à volta da caixa. Mantém a mão do charleston sempre regular.', p: { hh: H16, bumbo: [0, 6, 10], caixa: [4, 12] } },
    { id: 'reggae', nome: 'Reggae (one drop)', bpm: 76, dica: 'O bombo e a caixa tocam juntos só no 3.º tempo, e o 1.º fica vazio. É o «one drop».', p: { hh: H8b, bumbo: [8], caixa: [8] } },
    { id: 'fill2', nome: 'Preenchimento com toms', bpm: 80, dica: 'Caixa nas duas últimas colcheias do compasso e depois desce pelos toms até ao tom de chão.', p: { caixa: [8, 10], tom1: [12], tom2: [13], tomc: [14, 15] } },
    { id: 'rockride', nome: 'Rock com ride', bpm: 100, dica: 'Igual ao rock básico, mas o ride toca no lugar do charleston. Soa mais aberto, bom para refrões.', p: { ride: H8b, bumbo: [0, 8], caixa: [4, 12] } }
  ].forEach(function (x) { if (!PADROES.some(function (q) { return q.id === x.id; })) PADROES.push(x); });
  var NIVEL_PADRAO = { rock: 1, balada: 1, rock2: 1, semi: 2, disco: 2, ride: 2, punk: 2, hiphop: 2, rockride: 2, meiotempo: 3, funk: 3, reggae: 3, fill: 2, fill2: 3 };
  var NIVEL_NOME = ['', 'Nível 1 · Primeiros ritmos', 'Nível 2 · Fundamentos', 'Nível 3 · Intermédio'];
  function pagina() {
    var h = '<p class="muted" style="margin:0">Ritmos para tocar em cima de uma bateria, de umas almofadas ou até a bater na mesa. Cada ritmo tem uma grelha (cada quadrado dourado é um toque), som e velocidade ajustável. Os sons são criados pelo próprio aparelho e são só uma aproximação.</p>' +
      '<a class="lesson" href="#artistas"><span class="t"><b>Mestres e intérpretes</b><span>Gene Krupa, Buddy Rich, Max Roach, John Bonham e outros</span></span></a>';
    [1, 2, 3].forEach(function (n) {
      var L = PADROES.filter(function (x) { return NIVEL_PADRAO[x.id] === n; });
      if (!L.length) return;
      h += '<h3 class="nivelh">' + NIVEL_NOME[n] + '</h3>' + L.map(function (x) { return bloco({ id: x.id }); }).join('');
    });
    return h + '<div class="soon">Mais ritmos a caminho: shuffle, bossa nova, samba e compassos de 3/4 e 6/8.</div>';
  }

  // ---- treino de ouvido para ritmos ----
  var TR = { ok: 0, n: 0, id: null, op: [], resp: false };
  function treinoNovo() {
    var ids = PADROES.filter(function (x) { return NIVEL_PADRAO[x.id] && x.p.caixa && x.p.bumbo; }).map(function (x) { return x.id; });
    TR.id = ids[Math.floor(Math.random() * ids.length)];
    var outros = ids.filter(function (x) { return x !== TR.id; }).sort(function () { return Math.random() - 0.5; }).slice(0, 3);
    TR.op = outros.concat([TR.id]).sort(function () { return Math.random() - 0.5; }); TR.resp = false;
  }
  function nomeP(id) { return PADROES.filter(function (x) { return x.id === id; })[0].nome; }
  function treino() {
    if (!TR.id) treinoNovo();
    return '<p class="muted" style="margin:0">Treino de ouvido para ritmos: ouve o ritmo e escolhe qual é. Podes ouvir quantas vezes quiseres.</p>' +
      '<div class="card"><p class="small muted" style="margin:0 0 6px">Certas: <b>' + TR.ok + '</b> de ' + TR.n + '</p>' +
      '<button type="button" class="btn full" data-btr="ouvir">▶ Ouvir o ritmo</button><div class="stack" style="margin-top:10px" id="btr-op">' +
      TR.op.map(function (id) { return '<button type="button" class="btn ghost full" data-btro="' + id + '">' + esc(nomeP(id)) + '</button>'; }).join('') + '</div><p class="fb" id="btr-fb" aria-live="polite"></p><button type="button" class="btn ghost full" data-btr="novo" hidden id="btr-novo">Outro ritmo</button></div>' +
      '<a class="lesson" href="#songs"><span class="t"><b>Ritmos para tocar</b><span>Vê a grelha de cada ritmo</span></span></a>';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-btr]'), o = e.target.closest && e.target.closest('[data-btro]');
    if (a) {
      if (a.getAttribute('data-btr') === 'ouvir') { var P = PADROES.filter(function (x) { return x.id === TR.id; })[0]; tocaPadrao(TR.id, P.bpm); }
      else { parar(); treinoNovo(); var v = document.querySelector('#view .stack'); if (v) { var tr = v.querySelector('.card'); var tmp = document.createElement('div'); tmp.innerHTML = treino(); var nc = tmp.querySelector('.card'); if (tr && nc) tr.replaceWith(nc); } }
    }
    if (o && !TR.resp) {
      TR.resp = true; TR.n++; var ok = o.getAttribute('data-btro') === TR.id; if (ok) TR.ok++;
      var fb = document.getElementById('btr-fb'); if (fb) fb.innerHTML = ok ? '<b>Certo!</b> É o ' + esc(nomeP(TR.id)) + '.' : 'Não era esse. Era o <b>' + esc(nomeP(TR.id)) + '</b>.';
      var nv = document.getElementById('btr-novo'); if (nv) nv.hidden = false;
    }
  });
  function aviso() {
    return '<div class="card"><h3>Esta secção é para instrumentos de notas</h3><p>As partituras clássicas, os compositores e as coleções são feitos para instrumentos que tocam melodias. A bateria tem a sua própria música: ritmos, mestres e aulas.</p>' +
      '<a class="btn full" href="#songs">Ritmos para tocar</a><a class="btn ghost full" href="#artistas">Mestres e intérpretes</a><a class="btn ghost full" href="#learn">Aulas de bateria</a></div>';
  }
  function grelha(p, id) {
    var h = '<div class="bgr" data-pd="' + id + '"><table><thead><tr><th></th>' + CONT.map(function (c, i) { return '<th class="' + (i % 4 === 0 ? 'bt' : '') + '">' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
    ORDEM.forEach(function (k) {
      if (!p.p[k]) return;
      h += '<tr><th scope="row">' + esc(NOME[k]) + '</th>' + CONT.map(function (c, i) { return '<td class="' + (p.p[k].indexOf(i) >= 0 ? 'on ' : '') + (i % 4 === 0 ? 'bt' : '') + '" data-pi="' + i + '"></td>'; }).join('') + '</tr>';
    });
    return h + '</tbody></table></div>';
  }

  var R = { on: false, timer: 0, ids: [], seg: 0 };
  function parar() {
    if (R.timer) { clearInterval(R.timer); R.timer = 0; }
    R.on = false; R.ids.forEach(function (t) { clearTimeout(t); }); R.ids = [];
    [].forEach.call(document.querySelectorAll('.bgr td.cur'), function (t) { t.classList.remove('cur'); });
    [].forEach.call(document.querySelectorAll('[data-bplay].on'), function (b) { b.classList.remove('on'); b.textContent = '▶ ' + (b.getAttribute('data-bn') || 'Ouvir'); });
  }
  function tocaPadrao(id, bpm, onde) {
    var P = PADROES.filter(function (x) { return x.id === id; })[0]; if (!P) return;
    parar();
    var c = window.Som.ctx(), pas = 60 / bpm / 4, i = 0, t0 = c.currentTime + 0.1;
    R.on = true; R.id = id;
    function agenda() {
      while (R.on && t0 < c.currentTime + 0.25) {
        var step = i % 16, t = t0, k;
        for (k in P.p) if (P.p[k].indexOf(step) >= 0) toca(k, t, k === 'hh' || k === 'hha' || k === 'ride' ? 0.55 : 1);
        (function (st, tt) {
          R.ids.push(setTimeout(function () {
            [].forEach.call(document.querySelectorAll('.bgr td.cur'), function (x) { x.classList.remove('cur'); });
            [].forEach.call(document.querySelectorAll('.bgr[data-pd="' + id + '"] td[data-pi="' + st + '"]'), function (x) { x.classList.add('cur'); });
          }, Math.max(0, (tt - c.currentTime) * 1000)));
        })(step, t);
        t0 += pas; i++;
        if (R.ids.length > 64) R.ids.splice(0, 32);
      }
    }
    R.timer = setInterval(agenda, 40); agenda();
  }
  function ativo() { return R.on; }

  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var b = t.closest('[data-bplay]');
    if (b) {
      if (b.classList.contains('on')) { parar(); return; }
      var id = b.getAttribute('data-bplay'), P = PADROES.filter(function (x) { return x.id === id; })[0], box = b.closest('.rt, .vi, .card, .stack') || document;
      var inp = box.querySelector('[data-bbpm]'), bpm = inp ? +inp.value : P.bpm;
      b.setAttribute('data-bn', P.nome); tocaPadrao(id, bpm || P.bpm);
      b.classList.add('on'); b.textContent = '■ Parar';
      return;
    }
  });
  document.addEventListener('pointerdown', function (e) {
    var t = e.target; if (!t.closest) return;
    var pd = t.closest('.vbt [data-pad]');
    if (pd) {
      var pc = pd.getAttribute('data-pad'), card = pd.closest('.vi'), o = card && card.querySelector('.vv-nota'), P2 = PECAS.filter(function (x) { return x.id === pc; })[0];
      toca(pc); pd.classList.add('on'); setTimeout(function () { pd.classList.remove('on'); }, 220);
      if (o && P2) o.innerHTML = '<b>' + esc(P2.nome) + '</b><span>' + esc(P2.d) + '</span>';
    }
  });
  window.addEventListener('hashchange', parar);
  window.addEventListener('pagehide', parar);
  document.addEventListener('visibilitychange', function () { if (document.hidden) parar(); });

  function svgKit() {
    var g = '<image href="img/bateria-cima.jpg?v=208" x="0" y="0" width="1600" height="1600"/>';
    // o bombo é desenhado primeiro para que a caixa, mais à frente, fique por cima na zona onde se tocam
    PECAS.slice().sort(function (a, b) { return (a.id === 'bumbo' ? 0 : 1) - (b.id === 'bumbo' ? 0 : 1); }).forEach(function (p) {
      g += '<g class="vpad" data-pad="' + p.id + '" tabindex="0" role="button" aria-label="' + esc(p.nome) + '"><polygon points="' + p.pts + '"/></g>';
    });
    return '<svg class="vbt" viewBox="0 0 1600 1600" role="group" aria-label="Bateria virtual: toca nas peças">' + g + '</svg>';
  }
  function cartaoKit() {
    return '<section class="card vi"><h3>Bateria virtual</h3><p class="muted small" style="margin:0 0 8px">A bateria vista de cima, como a vê quem toca. Toca em cada peça para ouvir e ver o nome. Os sons são criados pelo próprio aparelho, por isso são só uma aproximação do som de uma bateria a sério.</p>' +
      '<div class="vbt-box">' + svgKit() + '</div><div class="vsx-nota vv-nota" aria-live="polite"><b>—</b><span>Toca numa peça.</span></div>' +
      '<h4 style="margin:12px 0 4px">Ritmos para ouvir</h4><div class="vb-btns">' + PADROES.slice(0, 4).map(function (p) { return '<button type="button" class="btn ghost sm" data-bplay="' + p.id + '" data-bn="' + esc(p.nome) + '">▶ ' + esc(p.nome) + '</button>'; }).join('') + '</div>' +
      '<p class="small muted" style="margin:8px 0 0">Para ver cada ritmo em pormenor, abre Onde fica cada nota.</p></section>';
  }
  var NC = 0;
  // bloco de aula: { id } para um padrão existente, ou { n, bpm, dica, p } para um padrão novo
  function bloco(b) {
    var id = b.id, P;
    if (!id) { id = 'x' + (++NC); PADROES.push({ id: id, nome: b.n || 'Ritmo', bpm: b.bpm || 80, dica: b.dica || '', p: b.p }); }
    P = PADROES.filter(function (x) { return x.id === id; })[0]; if (!P) return '';
    return '<div class="rt card" style="margin:8px 0"><b>' + esc(b.n || P.nome) + '</b><p class="small muted" style="margin:2px 0 6px">' + esc(b.dica || P.dica) + '</p>' + grelha(P, id) +
      '<label class="small" for="r' + id + '">Velocidade: <b>' + (b.bpm || P.bpm) + '</b> batimentos por minuto</label><input id="r' + id + '" data-bbpm type="range" min="40" max="160" value="' + (b.bpm || P.bpm) + '" style="width:100%" oninput="this.previousElementSibling.firstElementChild.textContent=this.value">' +
      '<button type="button" class="btn ghost sm" data-bplay="' + id + '" data-bn="' + esc(b.n || P.nome) + '">▶ ' + esc(b.n || P.nome) + '</button>' + (b.leg ? '<p class="small muted" style="margin:6px 0 0">' + esc(b.leg) + '</p>' : '') + '</div>';
  }
  window.NDO_BAT = { treino: treino, aviso: aviso, pagina: pagina, bloco: bloco, PECAS: PECAS, PADROES: PADROES, NOME: NOME, grelha: grelha, toca: toca, tocaPadrao: tocaPadrao, parar: parar, ativo: ativo, cartao: cartaoKit };
})();

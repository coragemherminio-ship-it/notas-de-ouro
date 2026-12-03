/* Bateria: peças, padrões rítmicos, grelha de leitura e leitor com som (sintetizado no aparelho, em js/som.js). */
(function () {
  'use strict';
  // posições sobre a foto img/bateria-cima.jpg (1600 x 1600)
  var PECAS = [
    { id: 'prato', nome: 'Prato de ataque (crash)', cx: 418, cy: 230, rx: 200, ry: 120, d: 'Som forte e a acabar depressa. Usa-se para marcar o início de uma parte.' },
    { id: 'ride', nome: 'Prato de condução (ride)', cx: 1265, cy: 305, rx: 205, ry: 170, d: 'Som mais fino e contínuo, para manter o ritmo em vez do charleston.' },
    { id: 'hh', nome: 'Charleston (hi-hat)', cx: 215, cy: 705, rx: 165, ry: 105, d: 'Dois pratos que se fecham com o pedal da esquerda. Toca-se com a baqueta.' },
    { id: 'caixa', nome: 'Caixa', cx: 515, cy: 775, rx: 175, ry: 160, d: 'O tambor de som seco. Marca normalmente o 2.º e o 4.º tempo.' },
    { id: 'tom1', nome: 'Tom agudo', cx: 703, cy: 490, rx: 125, ry: 120, d: 'Tambor pequeno e agudo, usado nos preenchimentos.' },
    { id: 'tom2', nome: 'Tom médio', cx: 975, cy: 505, rx: 140, ry: 135, d: 'Um pouco mais grave que o tom agudo.' },
    { id: 'bumbo', nome: 'Bombo', cx: 848, cy: 775, rx: 180, ry: 115, d: 'O tambor grande e grave, tocado com o pedal do pé direito. Marca o 1.º e o 3.º tempo.' },
    { id: 'tomc', nome: 'Tom de chão', cx: 1222, cy: 865, rx: 175, ry: 200, d: 'O tambor mais grave de cima. Tem pernas e apoia-se no chão.' }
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
    var g = '<image href="img/bateria-cima.jpg" x="0" y="0" width="1600" height="1600"/>';
    PECAS.forEach(function (p) {
      g += '<g class="vpad" data-pad="' + p.id + '" tabindex="0" role="button" aria-label="' + esc(p.nome) + '"><ellipse cx="' + p.cx + '" cy="' + p.cy + '" rx="' + p.rx + '" ry="' + p.ry + '"/></g>';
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
  window.NDO_BAT = { bloco: bloco, PECAS: PECAS, PADROES: PADROES, NOME: NOME, grelha: grelha, toca: toca, tocaPadrao: tocaPadrao, parar: parar, ativo: ativo, cartao: cartaoKit };
})();

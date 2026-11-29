/* Agenda de concertos e festivais: lê data/agenda.json, atualizado sozinho todos os dias. */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  var SEC = [['todos', 'Todos'], ['fado', 'Fado'], ['portuguesa', 'Música portuguesa'], ['classica', 'Clássica e orquestras'], ['jazz', 'Jazz e saxofone'], ['festivais', 'Festivais']];
  var MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  var dados = null, sel = 'todos';
  function dt(s) { var p = String(s || '').split('-'); return p.length === 3 ? (+p[2]) + ' ' + MES[+p[1] - 1] + ' ' + p[0] : ''; }
  function quando(e) { return e.fim && e.fim !== e.inicio ? dt(e.inicio) + ' a ' + dt(e.fim) : dt(e.inicio); }
  function seguro(u) { return /^https:\/\//.test(u || '') ? u : ''; }
  function lista() {
    var ev = (dados.eventos || []).filter(function (e) { return sel === 'todos' || e.sec === sel; });
    if (!ev.length) return '<div class="card"><p>Ainda não há eventos nesta secção. A lista atualiza-se sozinha todos os dias.</p></div>';
    return ev.slice(0, 120).map(function (e) {
      var u = seguro(e.url);
      return '<div class="card ag"><span class="kicker">' + esc(quando(e)) + (e.estado ? ' · ' + esc(e.estado) : '') + '</span><h3 data-i18n-skip>' + esc(e.titulo) + '</h3>' +
        '<p class="muted" data-i18n-skip>' + esc((e.local || '') + (e.cidade && e.cidade !== e.local ? ', ' + e.cidade : '')) + '</p>' +
        (u ? '<a class="btn ghost" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">Ver no site oficial e bilhetes</a>' : '') +
        '<p class="small muted" style="margin:6px 0 0">Fonte: ' + esc(e.fonte) + '</p></div>';
    }).join('');
  }
  function desenha() {
    $('#aglista').innerHTML = lista();
    $$('#agchips .chip').forEach(function (c) { c.classList.toggle('on', c.dataset.s === sel); });
  }
  function pgAgenda() {
    view.innerHTML = '<div class="stack agpg"><div><span class="kicker">Concertos e festivais</span><h1>Agenda</h1></div>' +
      '<p class="muted" style="margin:0">Lista automática de concertos e festivais, atualizada todos os dias. Confirma sempre data, preço e disponibilidade de bilhetes no site oficial do evento.</p>' +
      '<div class="chips" id="agchips">' + SEC.map(function (s) { return '<button type="button" class="chip' + (s[0] === sel ? ' on' : '') + '" data-s="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>' +
      '<div class="stack" id="aglista"><p class="muted">A carregar…</p></div>' +
      '<p class="small muted" id="agfonte"></p></div>';
    $$('#agchips .chip').forEach(function (c) { c.onclick = function () { sel = c.dataset.s; if (dados) desenha(); }; });
    fetch('data/agenda.json?' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      dados = j; desenha();
      var at = j.atualizado ? new Date(j.atualizado).toLocaleDateString('pt-PT') : '';
      $('#agfonte').innerHTML = (at ? 'Atualizado em ' + at + '. ' : '') + 'Fontes: Agenda Cultural de Lisboa (Câmara Municipal de Lisboa, dados abertos, licença CC BY 4.0) e Ticketmaster. O Saxovyon não vende bilhetes e não garante a exatidão dos dados: a informação é recolhida automaticamente de terceiros e pode mudar ou conter erros.';
    }).catch(function () { $('#aglista').innerHTML = '<p class="note-err">Não consegui carregar a agenda agora.</p>'; });
  }
  window.NDO_ROTAS = window.NDO_ROTAS || {};
  window.NDO_ROTAS.agenda = pgAgenda;
  if (/^#agenda(\/|$)/.test(location.hash)) A.route();
})();

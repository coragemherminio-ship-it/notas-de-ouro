/* Certificados de conclusão por nível: ganham-se ao terminar todas as lições de um nível.
   Ficam guardados no perfil (e na conta, para quem tem conta). Não são diplomas oficiais. */
(function () {
  'use strict';
  var A = window.NDO, ST = window.Store, CU = window.CURSO; if (!A || !ST || !CU) return;
  var view = A.view, $ = A.$, esc = A.esc;
  var NIV = ['Iniciação', 'Primeiros passos', 'Fundamentos', 'Intermédio', 'Avançado', 'Profissional'];
  var MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function instDe(p) { return p && (p.inst === 'saxofone' || p.inst === 'piano' || p.inst === 'viola' || p.inst === 'guitarra' || p.inst === 'bateria') ? p.inst : 'violino'; }
  function licoes(inst, n) {
    var out = [];
    [CU.partituras, CU.teoria, CU[inst]].forEach(function (a) { (a || []).forEach(function (l) { if (l.nivel === n) out.push(l); }); });
    return out;
  }
  function data(s) { var q = String(s || '').split('-'); return q.length === 3 ? (+q[2]) + ' de ' + MES[+q[1] - 1] + ' de ' + q[0] : ''; }
  function verifica() {
    var p = ST.atual(); if (!p) return [];
    p.certs = p.certs || {};
    var inst = instDe(p), novos = [];
    for (var n = 0; n <= 5; n++) {
      var ls = licoes(inst, n), k = inst + '-' + n;
      if (!ls.length || p.certs[k]) continue;
      if (ls.every(function (l) { return ST.feita(l.id); })) {
        var d = ls.map(function (l) { return p.feitas[l.id]; }).sort().pop();
        p.certs[k] = d || ST.hoje(); novos.push(k);
      }
    }
    if (novos.length) ST.guardar();
    return novos;
  }
  function proximo(p) {
    var inst = instDe(p);
    for (var n = 0; n <= 5; n++) {
      var ls = licoes(inst, n); if (!ls.length || (p.certs && p.certs[inst + '-' + n])) continue;
      var falta = ls.filter(function (l) { return !ST.feita(l.id); });
      if (falta.length) return { n: n, falta: falta.length, total: ls.length, next: falta[0] };
    }
    return null;
  }
  function bloco(p) {
    if (!p) return '';
    verifica(); // apanha níveis já concluídos antes de existirem certificados
    var ks = Object.keys(p.certs || {}).sort(), px = proximo(p);
    var h = '<div class="card"><h3>Os meus certificados</h3>';
    Object.keys(p.diplomas || {}).forEach(function (i) { h += '<a class="lesson" href="#diploma/' + i + '"><span class="t"><b>🎓 Diploma final · ' + ({ guitarra: 'Guitarra portuguesa', viola: 'Viola clássica' }[i] || i.charAt(0).toUpperCase() + i.slice(1)) + '</b><span>Percurso completo. Abrir e imprimir</span></span></a>'; });
    if (!ks.length) h += '<p class="muted" style="margin:6px 0">Ainda não tens nenhum. Ganhas um certificado de cada vez que terminas todas as lições de um nível.</p>';
    else h += ks.map(function (k) {
      var n = +k.split('-')[1], i = k.split('-')[0];
      return '<a class="lesson" href="#certificado/' + k + '"><span class="t"><b>Nível ' + n + ' · ' + NIV[n] + '</b><span>' + (i === 'saxofone' ? 'Saxofone' : i === 'piano' ? 'Piano' : i === 'viola' ? 'Viola' : i === 'guitarra' ? 'Guitarra portuguesa' : i === 'bateria' ? 'Bateria' : 'Violino') + ' · ' + esc(data(p.certs[k])) + '</span></span><span class="ck">Ver</span></a>';
    }).join('');
    if (px) h += '<p class="muted" style="margin:10px 0 6px">Próximo certificado: <b>Nível ' + px.n + ' · ' + NIV[px.n] + '</b>. Faltam ' + px.falta + ' de ' + px.total + ' lições.</p><a class="btn full" href="#lesson/' + px.next.id + '">Continuar: ' + esc(px.next.titulo) + '</a>';
    return h + '</div>';
  }
  function pgCert(pr) {
    var p = ST.atual(), k = pr[1], novo = pr[2] === 'novo';
    if (!p || !p.certs || !p.certs[k]) { location.hash = '#profile'; return; }
    var n = +k.split('-')[1], inst = /^(saxofone|piano|viola|guitarra|bateria)$/.test(k.split('-')[0]) ? k.split('-')[0] : 'violino';
    var px = proximo(p);
    var fe = '';
    if (novo) {
      fe = '<div class="card festa"><span class="kicker">Certificado novo</span><p class="festa-e">🥳</p><h1>Parabéns, <span data-i18n-skip>' + esc(p.nome) + '</span>!</h1>' +
        '<p class="festa-p">Acabaste de ganhar o <b>Certificado do Nível ' + n + ' · ' + NIV[n] + '</b>. Ficou guardado no teu perfil e podes imprimi-lo ou guardá-lo em PDF aqui por baixo.</p><p class="festa-e">🎈 🎉 🎆 🎉 🎈</p>' +
        (px ? '<p class="festa-p">Já estás a caminho do próximo: <b>Nível ' + px.n + ' · ' + NIV[px.n] + '</b>. ' + (px.falta === px.total ? 'Tem ' + px.total + ' lições à tua espera' : 'Faltam só ' + px.falta + ' de ' + px.total + ' lições') + ', e já tens o jeito. Não pares agora!</p><a class="btn gold full" href="#lesson/' + px.next.id + '">Continuar para o Nível ' + px.n + ' ›</a>'
          : '<p class="festa-p">Já tens todos os níveis disponíveis. Continua com as lições do percurso para o diploma final.</p><a class="btn gold full" href="#percurso">Ver o percurso</a>') + '</div>';
      if (window.NDO_FESTA) window.NDO_FESTA.fogo(6000);
    }
    view.innerHTML = '<div class="stack certpg">' + fe +
      '<div class="cert" id="cert"><div class="ci"><span class="cm">Saxovyon</span><h1>Certificado de conclusão</h1><p class="cs">Certifica-se que</p><p class="cn" data-i18n-skip>' + esc(p.nome) + '</p>' +
      '<p class="cs">concluiu o</p><p class="cl">Nível ' + n + ' · ' + NIV[n] + '</p><p class="cs">do curso de ' + ({ guitarra: 'guitarra portuguesa' }[inst] || inst) + ' do Saxovyon, em</p><p class="cd">' + esc(data(p.certs[k])) + '</p>' +
      '<p class="cf">Certificado de conclusão do curso online do Saxovyon (saxovyon.com). Não é um diploma oficial nem uma certificação reconhecida pelo Estado.</p></div></div>' +
      '<div class="row noprint"><button class="btn" id="cprint" type="button">Imprimir ou guardar em PDF</button><a class="btn ghost" href="#profile">Voltar ao perfil</a></div>' +
      (novo ? '' : (px ? '<a class="btn full noprint" href="#lesson/' + px.next.id + '">Continuar a aprender</a>' : '<a class="btn full noprint" href="#learn">Ver as lições</a>')) + '</div>';
    $('#cprint').onclick = function () { window.print(); };
  }
  window.addEventListener('hashchange', function () { try { verifica(); } catch (e) {} });
  try { verifica(); } catch (e) {}
  window.NDO_CERT = { verifica: verifica, bloco: bloco };
  window.NDO_ROTAS = window.NDO_ROTAS || {};
  window.NDO_ROTAS.certificado = pgCert;
  if (/^#certificado(\/|$)/.test(location.hash)) A.route();
})();

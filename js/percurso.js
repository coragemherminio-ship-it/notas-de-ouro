/* Percurso: a escola completa de cada instrumento, por fases e semanas, com um só botão "Continuar".
   Junta "Ler partituras" e a técnica do instrumento na ordem certa e acaba cada fase com um teste. */
(function () {
  'use strict';
  var N = window.NDO, CU = window.CURSO, ST = window.Store;
  if (!N || !CU || !ST) return;
  var $ = N.$, $$ = N.$$, esc = N.esc, view = N.view;
  var PREF = { violino: 'vio', saxofone: 'sax', piano: 'pia', viola: 'via', guitarra: 'gui', bateria: 'bat' };
  var NOME = { violino: 'Violino', saxofone: 'Saxofone', piano: 'Piano', viola: 'Viola', guitarra: 'Guitarra portuguesa', bateria: 'Bateria' };
  var FASES = [
    { t: 'Primeiros passos', d: 'Conhecer o instrumento, a postura e as primeiras ideias de música. Sem pressa e sem saber nada antes.' },
    { t: 'Bases', d: 'Os primeiros sons, as notas e o ritmo. É aqui que nasce a técnica.' },
    { t: 'Primeiras músicas', d: 'Escalas, acordes e as primeiras melodias a sério.' },
    { t: 'Intermédio', d: 'Mais técnica, mais notas e leitura de partituras cada vez mais fluida.' },
    { t: 'Avançado', d: 'Expressão, estudos e repertório.' },
    { t: 'Domínio', d: 'Nível profissional: tocar com segurança e preparar uma atuação.' }
  ];
  var CACHE = {};

  function porId(arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; return null; }
  function fasePratica(l) {
    var t = l.titulo.toLowerCase();
    if (/plano dos primeiros/.test(t)) return 0;
    if (/antes de tocar|montar o|depois de tocar|cuidar d/.test(t)) return 0;
    if (/melhorar mais depressa/.test(t)) return 2;
    if (/improvisar|de ouvido/.test(t)) return 4;
    return 1;
  }
  function chave1(l, pf) {
    var m = /^[a-z]+-(\d)-(\d+)$/.exec(l.id);
    if (/^(conhecer|as partes)/i.test(l.titulo)) return 0;
    if (l.id === pf + '-1-2') return 1.5;
    if (m && m[1] === '0') return +m[2];
    return 50;
  }
  function junta(a, b) {
    var out = [], i = 0, j = 0;
    while (i < a.length || j < b.length) {
      var fa = a.length ? i / a.length : 1, fb = b.length ? j / b.length : 1;
      if (j >= b.length || (i < a.length && fa <= fb)) out.push(a[i++]); else out.push(b[j++]);
    }
    return out;
  }
  function constroi(inst) {
    if (CACHE[inst]) return CACHE[inst];
    var tec = CU[inst] || [], par = CU.partituras || [], teo = CU.teoria || [], pf = PREF[inst];
    var fases = [];
    for (var f = 0; f < 6; f++) {
      var ins = tec.filter(function (l) { return l.nivel === f && l.id.indexOf(pf + '-p-') !== 0 && l.id.indexOf(pf + '-6-') !== 0; });
      if (f === 0 && (inst === 'piano' || inst === 'viola' || inst === 'guitarra' || inst === 'bateria')) {
        [pf + '-1-1', pf + '-1-2'].forEach(function (id) { var x = porId(tec, id); if (x && ins.indexOf(x) < 0) ins.push(x); });
      }
      if (f === 1 && (inst === 'piano' || inst === 'viola' || inst === 'guitarra' || inst === 'bateria')) ins = ins.filter(function (l) { return l.id !== pf + '-1-1' && l.id !== pf + '-1-2'; });
      var pr = tec.filter(function (l) { return l.nivel === 6 && fasePratica(l) === f; });
      var plano = pr.filter(function (l) { return /plano dos primeiros/i.test(l.titulo); });
      pr = pr.filter(function (l) { return plano.indexOf(l) < 0; });
      if (f === 0) ins.sort(function (a, b) { return chave1(a, pf) - chave1(b, pf); });
      var teoX = teo.filter(function (l) { return l.cam && l.nivel === f; });
      var lista = junta(junta(par.filter(function (l) { return l.nivel === f; }), teoX), ins.concat(pr));
      if (f === 0) { var t0 = porId(teo, 'teo-0-1'); lista = plano.concat(t0 ? [t0] : [], lista); }
      fases.push(lista);
    }
    // semanas: cerca de 1 hora por semana (4 dias de 15 min), no máximo 5 aulas
    var semanas = [], n = 0;
    fases.forEach(function (lista, fi) {
      var atual = null;
      lista.forEach(function (l) {
        if (!atual || (atual.min + l.min > 65 && atual.aulas.length >= 2) || atual.aulas.length >= 5) {
          n++; atual = { n: n, fase: fi, aulas: [], min: 0 }; semanas.push(atual);
        }
        atual.aulas.push(l); atual.min += l.min;
      });
    });
    var ordem = []; fases.forEach(function (l) { ordem = ordem.concat(l); });
    return (CACHE[inst] = { fases: fases, semanas: semanas, ordem: ordem });
  }
  function proxima(inst) {
    var P = constroi(inst);
    for (var i = 0; i < P.ordem.length; i++) if (!ST.feita(P.ordem[i].id)) return P.ordem[i];
    return null;
  }
  function semanaDe(inst, id) {
    var P = constroi(inst);
    for (var i = 0; i < P.semanas.length; i++) for (var j = 0; j < P.semanas[i].aulas.length; j++) if (P.semanas[i].aulas[j].id === id) return P.semanas[i];
    return null;
  }
  function tipo(l, inst) {
    if (/^ler-/.test(l.id)) return 'Ler partituras';
    if (/^teo-/.test(l.id)) return 'Teoria';
    return 'Técnica do ' + NOME[inst].toLowerCase();
  }
  function testes() { try { return JSON.parse(localStorage.getItem('saxo-testes')) || {}; } catch (e) { return {}; } }
  function guardaTeste(k, pct) { var t = testes(); if (!t[k] || t[k] < pct) t[k] = pct; try { localStorage.setItem('saxo-testes', JSON.stringify(t)); } catch (e) {} }

  function pgPercurso() {
    var inst = N.S().inst, P = constroi(inst), feitas = P.ordem.filter(function (l) { return ST.feita(l.id); }).length;
    var tot = P.ordem.length, pct = Math.round(feitas * 100 / tot), nx = proxima(inst), sw = nx ? semanaDe(inst, nx.id) : null;
    var minTot = P.ordem.reduce(function (s, l) { return s + l.min; }, 0), T = testes();
    var seg = '<div class="seg" role="group" aria-label="Instrumento">' + Object.keys(NOME).map(function (k) { return '<button data-pi="' + k + '" aria-pressed="' + (k === inst) + '">' + NOME[k] + '</button>'; }).join('') + '</div>';
    var h = '<div class="stack"><a class="back" href="#learn">‹ Aprender</a><div><span class="kicker">A tua escola</span><h1>Percurso de ' + NOME[inst].toLowerCase() + '</h1></div>' + seg +
      '<p class="muted" style="margin:0">Do zero ao nível profissional, por ordem: ' + P.semanas.length + ' semanas, ' + tot + ' aulas (cerca de ' + Math.round(minTot / 60) + ' horas), 6 fases, cada uma com um teste. Estuda 4 dias por semana, uns 15 minutos de cada vez. Ler partituras e técnica vão juntas, como numa escola.</p>' +
      '<div class="card pc-hero"><span class="kicker">' + (nx ? (sw ? 'Semana ' + sw.n + ' · Fase ' + (sw.fase + 1) : '') : 'Concluído') + '</span><h3>' + (nx ? esc(nx.titulo) : 'Percurso concluído, parabéns!') + '</h3>' +
      '<div class="pc-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div><span class="muted small">' + feitas + ' de ' + tot + ' aulas feitas · ' + pct + '%</span>' +
      (nx ? '<a class="btn full" href="#lesson/' + nx.id + '">Continuar</a>' : '') + '</div>';
    var atual = nx && sw ? sw.fase : 0;
    P.fases.forEach(function (lista, fi) {
      var fe = lista.filter(function (l) { return ST.feita(l.id); }).length, key = inst + '-' + (fi + 1);
      h += '<details class="curso" ' + (fi === atual ? 'open' : '') + '><summary><b>Fase ' + (fi + 1) + ' · ' + FASES[fi].t + '</b><span>' + fe + ' de ' + lista.length + '</span></summary><p class="muted small" style="margin:6px 0">' + FASES[fi].d + '</p>';
      P.semanas.filter(function (s) { return s.fase === fi; }).forEach(function (s) {
        h += '<h3 class="nivelh">Semana ' + s.n + ' · ' + s.aulas.length + ' aulas · cerca de ' + s.min + ' min</h3>';
        h += s.aulas.map(function (l) {
          return '<a class="lesson" href="#lesson/' + l.id + '"><span class="t"><b>' + esc(l.titulo) + '</b><span>' + tipo(l, inst) + ' · ' + l.min + ' min</span></span>' + (ST.feita(l.id) ? '<span class="ck">Feita</span>' : '') + '</a>';
        }).join('');
      });
      h += '<a class="lesson pc-test" href="#teste/' + inst + '/' + (fi + 1) + '"><span class="t"><b>Teste da fase ' + (fi + 1) + '</b><span>' + (T[key] != null ? 'Melhor resultado: ' + T[key] + '%' + (T[key] >= 70 ? ' · aprovado' : '') : 'Perguntas sobre o que aprendeste · precisas de 70%') + '</span></span>' + (T[key] >= 70 ? '<span class="ck">Aprovado</span>' : '') + '</a></details>';
    });
    h += '<p class="muted small">A primeira aula de cada curso é livre. Para as outras precisas de uma conta gratuita (guarda também o teu progresso).</p></div>';
    view.innerHTML = h;
    $$('[data-pi]').forEach(function (b) { b.onclick = function () { N.setInst(b.dataset.pi); pgPercurso(); }; });
  }

  // ---------- teste da fase ----------
  function baralha(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pgTeste(p) {
    var inst = PREF[p[1]] ? p[1] : N.S().inst, f = Math.max(1, Math.min(6, +p[2] || 1)), P = constroi(inst), lista = P.fases[f - 1] || [], qs = [];
    var rotulos = {}; lista.forEach(function (l) {
      var curso = /^ler-/.test(l.id) ? 'partituras' : /^teo-/.test(l.id) ? 'teoria' : inst;
      (l.corpo || []).forEach(function (b) {
        if (b.t !== 'quiz') return;
        if (b.so && b.so.indexOf(inst) < 0) return;
        qs.push({ q: b.q, o: b.o, c: b.c, e: b.e, l: l.titulo });
      });
    });
    var key = inst + '-' + f;
    if (!qs.length) { view.innerHTML = '<div class="stack"><a class="back" href="#percurso">‹ Percurso</a><h1>Teste da fase ' + f + '</h1><p class="muted">Esta fase ainda não tem perguntas.</p></div>'; return; }
    qs = baralha(qs).slice(0, 12);
    var resp = {}, feito = false;
    function desenha() {
      var h = '<div class="stack"><a class="back" href="#percurso">‹ Percurso</a><div><span class="kicker">' + NOME[inst] + ' · Fase ' + f + ' · ' + FASES[f - 1].t + '</span><h1 style="margin-top:6px">Teste da fase ' + f + '</h1></div>' +
        '<p class="muted" style="margin:0">' + qs.length + ' perguntas sobre as aulas desta fase. Escolhe uma resposta em cada uma e toca em "Ver resultado". Precisas de 70% para passar.</p>';
      qs.forEach(function (q, i) {
        h += '<div class="quiz pc-q"><p><b>' + (i + 1) + '. ' + q.q + '</b></p><div class="opts">' + q.o.map(function (o, j) {
          var cls = ''; if (feito) cls = j === q.c ? 'ok' : (resp[i] === j ? 'no' : '');
          return '<button data-i="' + i + '" data-j="' + j + '" class="' + cls + '" aria-pressed="' + (resp[i] === j) + '"' + (feito ? ' disabled' : '') + '>' + o + '</button>';
        }).join('') + '</div>' + (feito ? '<p class="fb">' + (resp[i] === q.c ? 'Certo. ' : 'Errado. ') + (q.e || '') + (resp[i] === q.c ? '' : ' <a href="#lesson/' + (lista.filter(function (l) { return l.titulo === q.l; })[0] || {}).id + '">Rever: ' + esc(q.l) + '</a>') + '</p>' : '') + '</div>';
      });
      if (!feito) h += '<button class="btn full" id="ver">Ver resultado</button>';
      else {
        var ok = qs.filter(function (q, i) { return resp[i] === q.c; }).length, pc = Math.round(ok * 100 / qs.length);
        h += '<div class="card pc-hero"><h3>' + ok + ' de ' + qs.length + ' certas · ' + pc + '%</h3><span class="muted">' + (pc >= 70 ? 'Aprovado! Podes passar à fase seguinte.' : 'Ainda não. Revê as aulas das respostas erradas e tenta outra vez.') + '</span>' +
          '<button class="btn full" id="rep">Fazer outro teste</button><a class="btn ghost full" href="#percurso">Voltar ao percurso</a></div>';
      }
      view.innerHTML = h + '</div>';
      $$('.pc-q .opts button').forEach(function (b) { b.onclick = function () { if (feito) return; resp[+b.dataset.i] = +b.dataset.j; $$('.opts button[data-i="' + b.dataset.i + '"]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }; });
      var v = $('#ver'); if (v) v.onclick = function () {
        if (Object.keys(resp).length < qs.length && !confirm('Há perguntas sem resposta. Ver o resultado mesmo assim?')) return;
        feito = true; var ok = qs.filter(function (q, i) { return resp[i] === q.c; }).length; guardaTeste(key, Math.round(ok * 100 / qs.length)); desenha(); window.scrollTo(0, 0);
      };
      var r = $('#rep'); if (r) r.onclick = function () { pgTeste(p); window.scrollTo(0, 0); };
    }
    desenha();
  }

  window.NDO_PERCURSO = { proxima: proxima, constroi: constroi, semanaDe: semanaDe, FASES: FASES, NOME: NOME };
  var R = window.NDO_ROTAS = window.NDO_ROTAS || {}; R.percurso = pgPercurso; R.teste = pgTeste;
  var NV = window.NDO_NAV = window.NDO_NAV || {}; NV.percurso = 'learn'; NV.teste = 'learn';
  // o primeiro desenho acontece antes deste ficheiro carregar: refaz para as páginas que dependem do percurso
  if (!location.hash || /^#(home|learn|percurso|teste)/.test(location.hash)) { try { N.route(); } catch (e) {} }
})();

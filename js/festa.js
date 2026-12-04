/* Festa e continuação: próxima lição, fim de fase, certificados com foguetes e o diploma final. */
(function () {
  'use strict';
  var A = window.NDO, ST = window.Store, PC = window.NDO_PERCURSO, CU = window.CURSO; if (!A || !ST || !PC || !CU) return;
  var view = A.view, esc = A.esc;
  var PREF = { vio: 'violino', sax: 'saxofone', pia: 'piano', via: 'viola', gui: 'guitarra', bat: 'bateria' };
  var NOME = { violino: 'Violino', saxofone: 'Saxofone', piano: 'Piano', viola: 'Viola clássica', guitarra: 'Guitarra portuguesa', bateria: 'Bateria' };
  var MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function data(s) { var q = String(s || '').split('-'); return q.length === 3 ? (+q[2]) + ' de ' + MES[+q[1] - 1] + ' de ' + q[0] : ''; }
  function instDeLicao(id) { var m = /^([a-z]{3})-/.exec(id); if (m && PREF[m[1]]) return PREF[m[1]]; var p = ST.atual(), s = A.S().inst; return (p && p.inst && NOME[p.inst]) ? p.inst : (NOME[s] ? s : 'violino'); }

  /* ---------- foguetes e confetes ---------- */
  var cv = null, raf = 0, fim = 0;
  function para() { if (raf) cancelAnimationFrame(raf); raf = 0; if (cv && cv.parentNode) cv.parentNode.removeChild(cv); cv = null; }
  function fogo(ms, intenso) {
    para();
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.className = 'festa-cv';
    var W = cv.width = window.innerWidth, H = cv.height = window.innerHeight; document.body.appendChild(cv);
    var g = cv.getContext('2d'), P = [], F = [], cores = ['#F0CD7E', '#FFD54A', '#E4572E', '#FFFFFF', '#7BD88F', '#6FB7FF', '#FF8AD4'];
    var t0 = performance.now(), prox = 0;
    function foguete() { F.push({ x: W * (0.15 + Math.random() * 0.7), y: H, vy: -(H * 0.012 + Math.random() * H * 0.006), alvo: H * (0.15 + Math.random() * 0.35), c: cores[Math.floor(Math.random() * cores.length)] }); }
    function explode(f) { var n = intenso ? 90 : 60; for (var i = 0; i < n; i++) { var a = Math.PI * 2 * i / n, v = 1.5 + Math.random() * 4.5; P.push({ x: f.x, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, v: 1, c: Math.random() < 0.7 ? f.c : cores[Math.floor(Math.random() * cores.length)], r: 2 + Math.random() * 2 }); } }
    function confete() { for (var i = 0; i < 4; i++) P.push({ x: Math.random() * W, y: -10, vx: (Math.random() - 0.5) * 2, vy: 1 + Math.random() * 2.5, v: 1, c: cores[Math.floor(Math.random() * cores.length)], r: 4, q: true, rot: Math.random() * 6 }); }
    function quadro(t) {
      var dt = t - t0; g.clearRect(0, 0, W, H);
      if (dt < ms) { if (t > prox) { foguete(); if (intenso && Math.random() < 0.6) foguete(); prox = t + (intenso ? 350 : 600); } confete(); }
      F = F.filter(function (f) { f.y += f.vy; g.fillStyle = f.c; g.fillRect(f.x - 1.5, f.y, 3, 10); if (f.y <= f.alvo) { explode(f); return false; } return true; });
      P = P.filter(function (p) { p.x += p.vx; p.y += p.vy; if (!p.q) { p.vy += 0.06; p.vx *= 0.99; p.v -= 0.011; } else { p.rot += 0.1; p.v -= 0.002; }
        if (p.v <= 0 || p.y > H + 20) return false; g.globalAlpha = Math.max(0, p.v); g.fillStyle = p.c;
        if (p.q) { g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillRect(-4, -2, 8, 4); g.restore(); } else { g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill(); } g.globalAlpha = 1; return true; });
      if (dt < ms + 5000 && (P.length || F.length || dt < ms)) raf = requestAnimationFrame(quadro); else para();
    }
    raf = requestAnimationFrame(quadro);
  }
  window.addEventListener('hashchange', para);

  /* ---------- próxima lição pelo percurso ---------- */
  function seguinte(id, r) {
    var inst = instDeLicao(id), P = PC.constroi(inst), i = -1;
    for (var k = 0; k < P.ordem.length; k++) if (P.ordem[k].id === id) { i = k; break; }
    if (i >= 0) return { l: P.ordem[i + 1] || null, fim: i === P.ordem.length - 1, inst: inst, pos: i + 1, tot: P.ordem.length };
    return { l: r && r.arr ? (r.arr[r.i + 1] || null) : null, fim: false, inst: inst };
  }

  /* ---------- eventos ao concluir uma lição ---------- */
  function evento(id, certsNovos) {
    var p = ST.atual(); if (!p) return null;
    var inst = instDeLicao(id), P = PC.constroi(inst); p.diplomas = p.diplomas || {}; p.festas = p.festas || {};
    var tudo = P.ordem.length && P.ordem.every(function (l) { return ST.feita(l.id); });
    if (tudo && !p.diplomas[inst]) { p.diplomas[inst] = ST.hoje(); ST.guardar(); return '#diploma/' + inst + '/novo'; }
    if (certsNovos && certsNovos.length) return null;
    for (var f = 0; f < P.fases.length; f++) {
      var L = P.fases[f]; if (!L.some(function (l) { return l.id === id; })) continue;
      var k = inst + '-f' + (f + 1);
      if (L.every(function (l) { return ST.feita(l.id); }) && !p.festas[k]) { p.festas[k] = ST.hoje(); ST.guardar(); return '#festa/' + inst + '/fase/' + (f + 1); }
    }
    return null;
  }
  function toast(id) {
    try {
      var r = null, s = seguinte(id, r), inst = s.inst, P = PC.constroi(inst), sw = PC.semanaDe(inst, id), semanaFeita = sw && sw.aulas.every(function (l) { return ST.feita(l.id); });
      var old = document.getElementById('festa-toast'); if (old) old.remove();
      var el = document.createElement('div'); el.id = 'festa-toast'; el.setAttribute('role', 'status');
      el.innerHTML = '<button class="ft-x" aria-label="Fechar">✕</button><b>' + (semanaFeita ? '🎉 Semana ' + sw.n + ' concluída!' : '🎈 Lição concluída!') + '</b>' +
        '<span>' + (semanaFeita ? 'Mais uma semana vencida. Continua assim, estás a ir muito bem.' : 'Muito bem! Cada lição conta.') + '</span>' +
        (s.l ? '<a class="btn gold full" href="#lesson/' + s.l.id + '">Próxima lição: <span data-i18n-skip>' + esc(s.l.titulo) + '</span> ›</a>' : '');
      document.body.appendChild(el); el.querySelector('.ft-x').onclick = function () { el.remove(); };
      setTimeout(function () { if (el.parentNode) el.remove(); }, 14000); fogo(semanaFeita ? 2200 : 900);
    } catch (e) {}
  }
  window.addEventListener('hashchange', function () { var t = document.getElementById('festa-toast'); if (t) t.remove(); });

  /* ---------- página: fase concluída ---------- */
  function pgFase(p) {
    var pr = ST.atual(), inst = NOME[p[1]] ? p[1] : 'violino', f = Math.max(1, Math.min(6, +p[3] || 1)), P = PC.constroi(inst), FA = PC.FASES || [];
    if (!pr) { location.hash = '#profile'; return; }
    var seg = P.fases[f] ? (P.fases[f].filter(function (l) { return !ST.feita(l.id); })[0] || P.fases[f][0]) : null;
    view.innerHTML = '<div class="stack festapg"><div class="card festa"><span class="kicker">' + NOME[inst] + ' · Fase ' + f + ' concluída</span>' +
      '<p class="festa-e">🥳</p><h1>Parabéns, <span data-i18n-skip>' + esc(pr.nome) + '</span>!</h1>' +
      '<p class="festa-p">Acabaste de concluir a <b>Fase ' + f + ' · ' + esc((FA[f - 1] || {}).t || '') + '</b>. ' + P.fases[f - 1].length + ' aulas feitas, uma a uma. Isto é trabalho a sério, e quem chega aqui já toca coisas que no início parecia impossível.</p>' +
      '<p class="festa-e">🎈 🎉 🎈</p>' +
      (seg && FA[f] ? '<p class="festa-p">A seguir vem a <b>Fase ' + (f + 1) + ' · ' + esc(FA[f].t) + '</b>: ' + esc(FA[f].d) + '</p><a class="btn gold full" href="#lesson/' + seg.id + '">Começar a Fase ' + (f + 1) + ' ›</a>' : '') +
      '<a class="btn ghost full" href="#teste/' + inst + '/' + f + '">Fazer o teste desta fase</a><a class="btn ghost full" href="#percurso">Ver o percurso todo</a></div></div>';
    fogo(5000); window.scrollTo(0, 0);
  }

  /* ---------- página: diploma final ---------- */
  function pgDiploma(p) {
    var pr = ST.atual(), inst = NOME[p[1]] ? p[1] : 'violino', novo = p[2] === 'novo';
    if (!pr || !pr.diplomas || !pr.diplomas[inst]) { location.hash = '#percurso'; return; }
    var P = PC.constroi(inst), min = P.ordem.reduce(function (a, l) { return a + (+l.min || 0); }, 0), hrs = Math.round(min / 60);
    var certs = Object.keys(pr.certs || {}).filter(function (k) { return k.indexOf(inst + '-') === 0; }).sort();
    view.innerHTML = '<div class="stack certpg festapg">' +
      (novo ? '<div class="card festa"><span class="kicker">Percurso completo</span><p class="festa-e">🏆</p><h1>Parabéns, <span data-i18n-skip>' + esc(pr.nome) + '</span>!</h1><p class="festa-p">Concluíste <b>todas as aulas de todas as fases</b> do curso de ' + NOME[inst].toLowerCase() + ' do Saxovyon. Poucos chegam ao fim. Aqui está o teu diploma, para guardares, imprimires e mostrares com orgulho.</p><p class="festa-e">🥳 🎆 🎓 🎆 🥳</p></div>' : '') +
      '<div class="cert dip" id="cert"><div class="ci"><span class="cm">Saxovyon · Escola de Música</span><h1>Diploma</h1><p class="cs">Certifica-se que</p><p class="cn" data-i18n-skip>' + esc(pr.nome) + '</p>' +
      '<p class="cs">concluiu com êxito o percurso completo de</p><p class="cl">' + esc(NOME[inst]) + '</p>' +
      '<p class="cs">com ' + P.ordem.length + ' aulas, 6 fases e cerca de ' + hrs + ' horas de estudo, em</p><p class="cd">' + esc(data(pr.diplomas[inst])) + '</p>' +
      '<p class="cf">Diploma de conclusão do curso online do Saxovyon (saxovyon.com). Não é um diploma oficial nem uma certificação reconhecida pelo Estado.</p></div></div>' +
      '<div class="row noprint"><button class="btn gold" id="dprint" type="button">Imprimir ou guardar em PDF</button><a class="btn ghost" href="#profile">Voltar ao perfil</a></div>' +
      (certs.length ? '<div class="card noprint"><h3>Os meus certificados</h3>' + certs.map(function (k) { var n = +k.split('-')[1]; return '<a class="lesson" href="#certificado/' + k + '"><span class="t"><b>Certificado do Nível ' + n + '</b><span>Abrir e imprimir</span></span></a>'; }).join('') + '</div>' : '') + '</div>';
    document.getElementById('dprint').onclick = function () { window.print(); };
    if (novo) fogo(9000, true); window.scrollTo(0, 0);
  }

  window.NDO_FESTA = { fogo: fogo, seguinte: seguinte, evento: evento, toast: toast, data: data };
  var R = window.NDO_ROTAS = window.NDO_ROTAS || {}; R.festa = pgFase; R.diploma = pgDiploma;
  var NV = window.NDO_NAV = window.NDO_NAV || {}; NV.festa = 'learn'; NV.diploma = 'learn';
  if (/^#(festa|diploma)(\/|$)/.test(location.hash)) A.route();
})();

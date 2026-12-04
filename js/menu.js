/* Barra de topo, menu lateral e menu inferior. */
(function () {
  'use strict';
  var N = window.Nuvem;
  function ic(d) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var I = {
    home: ic('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
    learn: ic('<path d="M2 7l10-4 10 4-10 4z"/><path d="M6 9v5c0 1.5 3 3 6 3s6-1.5 6-3V9"/>'),
    songs: ic('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
    forum: ic('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
    estudio: ic('<path d="M12 3v12"/><path d="M8 7v8"/><path d="M16 7v8"/><path d="M4 10v3"/><path d="M20 10v3"/><path d="M8 19h8"/>'),
    tuner: ic('<circle cx="12" cy="12" r="9"/><path d="M12 12l4-5"/><path d="M12 3v2"/>'),
    metro: ic('<path d="M8 21h8l-2-17h-4z"/><path d="M12 17l4-8"/>'),
    train: ic('<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-8"/><path d="M22 20H2"/>'),
    perfil: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),
    mod: ic('<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    legal: ic('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h7"/>'),
    grav: ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    externa: ic('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>'),
    mix: ic('<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/>'),
    assistente: ic('<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z"/><path d="M9 10h6M9 14h4"/>'),
    salas: ic('<rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="M15.5 10.5l6-3.5v10l-6-3.5z"/>'),
    professores: ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M17 8l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z"/>'),
    mapas: ic('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 6v12M13 6v12M18 6v12"/>'),
    obras: ic('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
    colecoes: ic('<path d="M4 6h16M4 12h16M4 18h10"/>'),
    biblioteca: ic('<path d="M4 5h5a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-5a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h6z"/>'),
    mestres: ic('<path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6L12 16.8 6.7 19.6l1.1-6L3.4 9.4l6-.8z"/>'),
    plano: ic('<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>'),
    agenda: ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    fado: ic('<circle cx="9" cy="15" r="5"/><path d="M12.5 11.5L20 4"/><path d="M18 3l3 3"/>'),
    'i-piano': ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M9 14v5M15 14v5M12 5v14M7.5 5v9M16.5 5v9"/>'),
    'i-viola': ic('<path d="M20 4l-7.5 7.5"/><path d="M18 3l3 3"/><path d="M11 9.5c-2.5-1-5.5.2-6 3.2-.3 1.6-2 2-2 4 0 2.6 2 4.3 4.6 4.3 2 0 2.7-1.7 4.2-2 3.2-.6 4.3-3.8 3.2-5.8"/><circle cx="8.5" cy="15.5" r="1.4"/>'),
    'i-violino': ic('<path d="M12 2v4"/><path d="M12 6c-2.5 0-3.5 1.6-2.8 3.4C7.3 10.4 6 12 6 14.2c0 3.2 2.5 5.8 6 5.8s6-2.6 6-5.8c0-2.2-1.3-3.8-3.200-4.8C15.5 7.6 14.5 6 12 6z"/><path d="M12 10v8M10 18h4"/>'),
    'i-saxofone': ic('<path d="M5 3l4 2v11c0 2.8 2.2 5 5 5 2.5 0 4.5-1.800 4.5-4.300V13"/><path d="M14.5 13h6"/><circle cx="9" cy="9" r=".8"/><circle cx="9" cy="13" r=".8"/>'),
    'i-guitarra': ic('<path d="M20 4l-6.500 6.500"/><path d="M18 3l3 3"/><path d="M13 9c-3-1.500-6.500 0-7.500 3.500-.8 2.800-3 3.300-3 5.800C2.500 20.500 5 22 8 22c3.500 0 5-2.500 6.500-4.500 1.800-2.500 2.500-5.500 0-8.500"/><circle cx="8.500" cy="16" r="1.500"/>'),
    'i-bateria': ic('<ellipse cx="12" cy="15" rx="7" ry="3"/><path d="M5 15v3c0 1.700 3.100 3 7 3s7-1.300 7-3v-3"/><path d="M4 4l6 5M20 4l-6 5"/>'),
    sobre: ic('<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.5"/>')
  };
  var INFERIOR = [['home', 'Início', '#home'], ['learn', 'Aprender', '#learn'], ['songs', 'Músicas', '#songs'], ['estudio', 'Estúdio', '#estudio'], ['tuner', 'Afinador', '#tuner'], ['profile', 'Perfil', '#profile']];
  var GAVETA = [
    ['', [['home', 'Início', '#home']]],
    ['Instrumentos', [['i-piano', 'Piano', '#instrumento/piano'], ['i-violino', 'Violino', '#instrumento/violino'], ['i-bateria', 'Bateria', '#instrumento/bateria'], ['i-saxofone', 'Saxofone', '#instrumento/saxofone'], ['i-viola', 'Viola clássica', '#instrumento/viola'], ['i-guitarra', 'Guitarra portuguesa', '#instrumento/guitarra']]],
    ['Aprender', [['learn', 'Lições', '#learn'], ['plano', 'Plano de estudo', '#plano'], ['train', 'Treino', '#train'], ['mapas', 'Onde fica cada nota', '#mapas'], ['assistente', 'Professor IA', '#assistente']]],
    ['Música', [['songs', 'Músicas', '#songs'], ['fado', 'Fado', '#fado'], ['obras', 'Obras completas', '#obras'], ['biblioteca', 'Compositores', '#biblioteca'], ['mestres', 'Mestres e intérpretes', '#artistas'], ['colecoes', 'Coleções', '#colecoes'], ['agenda', 'Agenda de concertos', '#agenda']]],
    ['Ferramentas', [['tuner', 'Afinador', '#tuner'], ['metro', 'Metrónomo', '#metro'], ['mix', 'Misturador (ritmo e acordes)', '#mix'], ['externa', 'Partitura minha (PDF ou foto)', '#externa'], ['grav', 'As minhas gravações', '#gravacoes'], ['externa', 'O meu material (privado)', '#material'], ['salas', 'As minhas turmas', '#turmas'], ['salas', 'As minhas aulas', '#aulas'], ['externa', 'Correio', '#correio'], ['perfil', 'As minhas páginas e redes', '#redes'], ['salas', 'Painel do professor', '#painel-professor'], ['estudio', 'Estúdio de composição', '#estudio']]],
    ['Comunidade', [['forum', 'Fórum', '#forum'], ['professores', 'Professores', '#professores'], ['salas', 'Salas de vídeo', '#salas']]]
  ];
  var LEGAL = [['Termos de Utilização', 'termos'], ['Termos de professores e alunos', 'professores'], ['Política de Privacidade', 'privacidade'], ['Cookies', 'cookies'], ['Direitos de autor', 'direitos'], ['Regras da comunidade', 'comunidade'], ['Fontes e créditos', 'fontes'], ['Aviso legal', 'aviso'], ['Acessibilidade', 'acessibilidade']];

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function inicial(n) { return esc((n || '?').trim().charAt(0).toUpperCase() || '?'); }
  function avatarUrl(p) { return (p && p.avatar && N && N.sb) ? N.sb.storage.from('avatares').getPublicUrl(p.avatar).data.publicUrl : ''; }
  function avatarHtml(p, cls) {
    var u = avatarUrl(p);
    return '<span class="av ' + (cls || '') + '">' + (u ? '<img src="' + esc(u) + '" alt="" loading="lazy">' : (p ? inicial(p.nome) : I.perfil)) + '</span>';
  }
  window.NDO_AVATAR = avatarHtml;

  // ----- estrutura -----
  var app = document.getElementById('app'), nav = document.getElementById('nav');
  var topo = document.createElement('header'); topo.id = 'topo';
  app.insertBefore(topo, app.firstChild);
  var vel = document.createElement('div'); vel.id = 'veu'; vel.hidden = true; document.body.appendChild(vel);
  var gav = document.createElement('aside'); gav.id = 'gaveta'; gav.setAttribute('aria-label', 'Menu'); gav.setAttribute('aria-hidden', 'true'); document.body.appendChild(gav);
  var ultimo = null;

  function abre() { ultimo = document.activeElement; gav.classList.add('on'); vel.hidden = false; gav.setAttribute('aria-hidden', 'false'); document.body.classList.add('sem-scroll'); var b = gav.querySelector('a,button'); if (b) b.focus(); var bt = document.getElementById('burger'); if (bt) bt.setAttribute('aria-expanded', 'true'); }
  function fecha() { gav.classList.remove('on'); vel.hidden = true; gav.setAttribute('aria-hidden', 'true'); document.body.classList.remove('sem-scroll'); var bt = document.getElementById('burger'); if (bt) { bt.setAttribute('aria-expanded', 'false'); } if (ultimo && ultimo.focus) { try { ultimo.focus(); } catch (e) {} } }
  vel.onclick = fecha;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && gav.classList.contains('on')) fecha(); });

  function hash0() { return (location.hash || '#home').replace('#', '').split('/')[0] || 'home'; }
  function ativoChave(h) { return { plano: 'plano', fado: 'fado', agenda: 'agenda', certificado: 'perfil', train: 'train', home: 'home', learn: 'learn', lesson: 'learn', songs: 'songs', song: 'songs', mestres: 'mestres', artistas: 'mestres', obras: 'obras', obra: 'obras', mapas: 'mapas', assistente: 'assistente', salas: 'salas', sala: 'salas', 'nova-sala': 'salas', professores: 'professores', professor: 'professores', 'ser-professor': 'professores', mix: 'mix', colecoes: 'colecoes', tema: 'colecoes', biblioteca: 'biblioteca', compositor: 'biblioteca', forum: 'forum', topico: 'forum', 'novo-topico': 'forum', estudio: 'estudio', tuner: 'tuner', metro: 'metro', train: 'train', profile: 'profile', gravacoes: 'profile', material: 'profile', turmas: 'profile', turma: 'profile', aulas: 'profile', 'painel-professor': 'profile', correio: 'profile', redes: 'profile', pessoa: 'profile', 'nova-senha': 'profile' }[h] || ''; }

  function desenhaTopo() {
    var dentro = N && N.dentro && N.dentro(), p = dentro ? N.perfil : null;
    topo.innerHTML = '<button id="burger" class="ib" aria-label="Abrir menu" aria-expanded="false" aria-controls="gaveta">' + ic('<path d="M4 7h16M4 12h16M4 17h16"/>') + '<span class="bt-txt">Menu</span></button>' +
      '<a class="marca" href="#home"><span class="lg"><img src="img/logo.jpg?v=4" alt="" width="42" height="42"></span><span class="mt"><b>Saxovyon</b><small translate="no">Escola de Música</small></span></a>' + (window.NDO_I18N ? window.NDO_I18N.botao() : '') +
      '<a class="ib perfilb" href="' + (dentro ? '#profile' : '#entrar') + '" aria-label="' + (dentro ? 'O meu perfil' : 'Entrar') + '">' + (dentro ? avatarHtml(p || { nome: (N.sessao && N.sessao.user && N.sessao.user.email) || '?' }, 'sm') : '<span class="entrar-txt">Entrar</span>') + '</a>';
    document.getElementById('burger').onclick = abre;
  }

  function item(k, t, h, ativo) { return '<a href="' + h + '" data-k="' + k + '"' + (ativo === k ? ' aria-current="page"' : '') + '>' + I[k] + '<span>' + t + '</span></a>'; }
  function curInst() { try { return JSON.parse(localStorage.getItem('inst')) || 'violino'; } catch (e) { return 'violino'; } }
  function desenhaGaveta() {
    var dentro = N && N.dentro && N.dentro(), p = dentro ? N.perfil : null, a = ativoChave(hash0()), h = '';
    h += '<div class="g-topo"><div class="g-id">' + (dentro ? avatarHtml(p || { nome: '?' }, 'lg') + '<div><b>' + esc((p && p.nome) || 'A minha conta') + '</b><span>' + esc(N.sessao.user.email) + '</span></div>' : '<span class="av lg">' + I.perfil + '</span><div><b>Saxovyon</b><span>Piano, viola, violino e saxofone, de graça</span></div>') + '</div><button class="ib" id="gfecha" aria-label="Fechar menu">' + ic('<path d="M6 6l12 12M18 6L6 18"/>') + '</button></div>';
    h += '<nav class="g-nav" aria-label="Secções do site">';
    h += '<form class="g-busca" role="search"><input id="gbusca" type="search" placeholder="Pesquisar no site" aria-label="Pesquisar no site" autocomplete="off" autocapitalize="off" enterkeyhint="search"><button type="submit" aria-label="Pesquisar">' + ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>') + '</button></form>';
    GAVETA.forEach(function (g) { if (g[0]) h += '<div class="g-sec">' + g[0] + '</div>'; g[1].forEach(function (x) { h += item(x[0], x[1], x[2], /^i-/.test(x[0]) ? 'i-' + curInst() : a); }); });
    var jaInst = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    if (!jaInst) h += '<div class="g-sec">Aplicação</div><a href="#" data-inst="1" data-k="instalar">' + ic('<path d="M12 3v12M7 11l5 5 5-5M5 21h14"/>') + '<span>Instalar aplicação</span></a>';
    h += '<div class="g-sec">Conta</div>' + (dentro ? item('perfil', 'O meu perfil', '#profile', hash0() === 'profile' ? 'perfil' : '') : item('perfil', 'Entrar ou criar conta', '#entrar', ''));
    var emLegal = /^(legal|about)/.test(hash0());
    h += '<details class="g-leg"' + (emLegal ? ' open' : '') + '><summary><span>Informação legal</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>';
    LEGAL.forEach(function (l) { h += '<a href="#legal/' + l[1] + '" data-k="legal-' + l[1] + '">' + I.legal + '<span>' + l[0] + '</span></a>'; });
    h += item('sobre', 'Sobre', '#about', '') + '</details></nav>' + (window.NDO_I18N ? window.NDO_I18N.fila() : '') + '<div class="g-fim">© Saxovyon</div>';
    gav.innerHTML = h;
    var fb = gav.querySelector('.g-busca'); if (fb) fb.onsubmit = function (e) { e.preventDefault(); var q = (document.getElementById('gbusca').value || '').trim(); fecha(); location.hash = '#pesquisa' + (q ? '/' + encodeURIComponent(q) : ''); };
    document.getElementById('gfecha').onclick = fecha;
    gav.querySelectorAll('a').forEach(function (x) { x.addEventListener('click', function () { setTimeout(fecha, 0); }); });
    var bi = gav.querySelector('a[data-inst]'); if (bi) bi.addEventListener('click', function (e) { e.preventDefault(); if (window.NDO_INSTALAR) setTimeout(window.NDO_INSTALAR.abre, 50); });
  }

  function desenhaInferior() {
    var a = ativoChave(hash0());
    if (!I.profile) I.profile = I.perfil;
    nav.querySelector('.in').innerHTML = INFERIOR.map(function (x) { return '<a href="' + x[2] + '" data-n="' + x[0] + '"' + (a === x[0] ? ' aria-current="page"' : '') + '>' + I[x[0]] + '<span>' + x[1] + '</span></a>'; }).join('');
  }
  function tudo() { desenhaTopo(); desenhaGaveta(); desenhaInferior(); }
  (window.NDO_ROTAS = window.NDO_ROTAS || {}).instrumento = function (p) { var A = window.NDO; if (A && A.setInst && /^(piano|viola|guitarra|bateria|violino|saxofone)$/.test(p[1] || '')) A.setInst(p[1]); location.hash = '#learn'; };
  window.NDO_MENU = tudo;
  window.addEventListener('hashchange', function () { desenhaInferior(); desenhaGaveta(); });
  if (N) N.aoMudar(function () { desenhaTopo(); desenhaGaveta(); });
  tudo();
})();

/* Salas de videochamada: estudo (todos), aulas abertas e sala de professores (só professores aprovados). */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem, view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  var TIPOS = { estudo: 'Sala de estudo', aula: 'Aula aberta', professores: 'Sala de professores' };
  var INS = { geral: 'Geral', violino: 'Violino', saxofone: 'Saxofone', teoria: 'Teoria' }, NIV = { todos: 'Todos os níveis', iniciante: 'Iniciante', intermedio: 'Intermédio', avancado: 'Avançado' };
  var frame = null;
  function aviso(el, t, ok) { if (!el) return; el.hidden = false; el.className = ok ? 'fb' : 'note-err'; el.textContent = t; }
  function precisa(m) { return '<div class="tip">' + m + ' <a href="#entrar">Entra ou cria conta</a>.</div>'; }
  function hora(d) { try { return new Date(d).toLocaleString('pt-PT', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
  function estado(s) {
    var ini = new Date(s.inicio).getTime(), fim = ini + s.duracao_min * 60000, ag = Date.now();
    if (ag > fim + 30 * 60000) return ['terminada', 'Terminada']; if (ag >= ini - 10 * 60000) return ['agora', 'A decorrer']; return ['breve', 'Começa ' + hora(s.inicio)];
  }
  var REGRAS = '<div class="tip small"><b>Regras das salas.</b> Respeita todos e usa linguagem adequada. Não grava nem partilhes imagens de outras pessoas sem autorização. Menores só com um adulto responsável por perto. Nunca partilhes dados pessoais, bancários nem palavras-passe. Quem não cumprir pode ser expulso e suspenso. A Notas de Ouro não organiza as aulas nem garante o conteúdo.</div>';

  async function sou() {
    if (!N.dentro()) return { prof: false, mod: false };
    var r = await N.sb.from('professores').select('estado').eq('user_id', N.uid()).maybeSingle();
    return { prof: !!(r.data && r.data.estado === 'aprovado'), mod: N.mod() };
  }

  async function pgLista() {
    await N.espera;
    var topo = '<div class="stack"><a class="back" href="#learn">‹ Aprender</a><div><span class="kicker">Em direto</span><h1>Salas de vídeo</h1><p class="muted">Estuda e toca com outras pessoas, com câmara e microfone, em tempo real.</p></div>';
    if (!N.sb) { view.innerHTML = topo + '<div class="note-err">Serviço indisponível agora.</div></div>'; return; }
    if (!N.dentro()) { view.innerHTML = topo + precisa('Para entrares nas salas') + '</div>'; return; }
    view.innerHTML = topo + '<p class="muted">A carregar…</p></div>';
    var eu = await sou(), ate = new Date(Date.now() - 4.5 * 3600000).toISOString();
    var r = await N.sb.from('salas').select('*, profiles(nome,avatar)').eq('estado', 'aberta').gte('inicio', ate).order('inicio', { ascending: true }).limit(100);
    if (r.error) { view.innerHTML = topo + '<div class="note-err">As salas ainda não estão ativas.</div></div>'; return; }
    var ls = (r.data || []).filter(function (s) { return estado(s)[0] !== 'terminada'; }), tab = (location.hash.split('/')[1]) || 'estudo';
    if (tab === 'professores' && !(eu.prof || eu.mod)) tab = 'estudo';
    var abas = [['estudo', 'Estudo'], ['aula', 'Aulas abertas']].concat(eu.prof || eu.mod ? [['professores', 'Professores']] : []);
    view.innerHTML = topo + '<div class="row" role="tablist">' + abas.map(function (a) { return '<a class="btn ' + (a[0] === tab ? '' : 'g') + ' sm" role="tab" aria-selected="' + (a[0] === tab) + '" href="#salas/' + a[0] + '">' + a[1] + '</a>'; }).join('') + '</div>' +
      '<a class="btn full" href="#nova-sala/' + tab + '">Criar sala</a>' + REGRAS + '<div class="stack">' +
      (ls.filter(function (s) { return s.tipo === tab; }).map(function (s) {
        var e = estado(s), pr = s.profiles || {};
        return '<a class="lesson" href="#sala/' + esc(s.id) + '" style="display:flex;gap:12px;align-items:center;text-decoration:none">' + window.NDO_AVATAR(pr, 'sm') + '<span class="t"><b>' + esc(s.titulo) + '</b><br><span class="small muted">' + esc(pr.nome || '') + ' · ' + esc(INS[s.instrumento]) + ' · ' + esc(NIV[s.nivel]) + ' · até ' + s.max_pessoas + '</span></span><span class="pil ' + (e[0] === 'agora' ? 'agora' : '') + '">' + esc(e[1]) + '</span></a>';
      }).join('') || '<p class="muted">Não há salas abertas aqui. Cria a primeira!</p>') + '</div></div>';
  }

  async function pgNova(p) {
    await N.espera;
    var back = '<a class="back" href="#salas">‹ Salas</a>';
    if (!N.dentro()) { view.innerHTML = '<div class="stack">' + back + precisa('Para criares uma sala') + '</div>'; return; }
    var eu = await sou(), tipo = p[1] || 'estudo', pode = { estudo: true, aula: eu.prof || eu.mod, professores: eu.prof || eu.mod };
    if (!pode[tipo]) tipo = 'estudo';
    var agora = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    view.innerHTML = '<div class="stack">' + back + '<div><span class="kicker">Salas de vídeo</span><h1>Criar sala</h1></div><form id="f" class="stack">' +
      '<label class="small" for="ti">Tipo</label><select id="ty" class="inp">' + Object.keys(TIPOS).filter(function (k) { return pode[k]; }).map(function (k) { return '<option value="' + k + '"' + (k === tipo ? ' selected' : '') + '>' + TIPOS[k] + '</option>'; }).join('') + '</select>' +
      (eu.prof || eu.mod ? '' : '<p class="small muted">As aulas abertas e a sala de professores são só para professores aprovados.</p>') +
      '<label class="small" for="tt">Título</label><input id="tt" class="inp" maxlength="80" placeholder="Ex.: Escalas em Ré maior, iniciantes">' +
      '<label class="small" for="ds">Descrição (opcional)</label><textarea id="ds" class="inp" rows="3" maxlength="400"></textarea>' +
      '<label class="small" for="in">Instrumento</label><select id="in" class="inp">' + Object.keys(INS).map(function (k) { return '<option value="' + k + '">' + INS[k] + '</option>'; }).join('') + '</select>' +
      '<label class="small" for="nv">Nível</label><select id="nv" class="inp">' + Object.keys(NIV).map(function (k) { return '<option value="' + k + '">' + NIV[k] + '</option>'; }).join('') + '</select>' +
      '<label class="small" for="ini">Começa em</label><input id="ini" type="datetime-local" class="inp" value="' + agora + '">' +
      '<label class="small" for="du">Duração (minutos)</label><select id="du" class="inp">' + [30, 45, 60, 90, 120].map(function (m) { return '<option' + (m === 60 ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select>' +
      '<label class="small" for="mx">Máximo de pessoas</label><select id="mx" class="inp">' + [4, 8, 12, 25].map(function (m) { return '<option' + (m === 8 ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select>' +
      '<label class="chk"><input type="checkbox" id="ok"><span>Aceito as regras das salas e sou responsável pelo bom ambiente da minha sala.</span></label><button class="btn full" id="go" type="submit">Criar sala</button><p id="msg" class="fb" hidden></p></form>' + REGRAS + '</div>';
    $('#f').onsubmit = async function (ev) {
      ev.preventDefault(); var msg = $('#msg'), t = $('#tt').value.trim();
      if (t.length < 3) return aviso(msg, 'O título precisa de pelo menos 3 letras.');
      if (!$('#ok').checked) return aviso(msg, 'Tens de aceitar as regras.');
      var ini = new Date($('#ini').value); if (isNaN(ini)) return aviso(msg, 'Escolhe a hora de início.');
      $('#go').disabled = true;
      var q = await N.sb.from('salas').insert({ tipo: $('#ty').value, titulo: t, descricao: $('#ds').value.trim() || null, instrumento: $('#in').value, nivel: $('#nv').value, inicio: ini.toISOString(), duracao_min: +$('#du').value, max_pessoas: +$('#mx').value, dono: N.uid() }).select('id').single();
      $('#go').disabled = false;
      if (q.error) return aviso(msg, (q.error.message || 'Não foi possível criar a sala.'));
      location.hash = '#sala/' + q.data.id;
    };
  }

  function sai() { if (frame) { try { frame.destroy(); } catch (e) {} frame = null; } }
  async function pgSala(p) {
    await N.espera; sai();
    var id = p[1], back = '<a class="back" href="#salas">‹ Salas</a>';
    if (!N.dentro()) { view.innerHTML = '<div class="stack">' + back + precisa('Para entrares na sala') + '</div>'; return; }
    var r = await N.sb.from('salas').select('*, profiles(nome,avatar)').eq('id', id).maybeSingle(), s = r.data;
    if (!s) { view.innerHTML = '<div class="stack">' + back + '<div class="soon">Sala não encontrada, ou não tens acesso.</div></div>'; return; }
    var e = estado(s), dono = s.dono === N.uid(), pr = s.profiles || {};
    view.innerHTML = '<div class="stack">' + back + '<div><span class="kicker">' + esc(TIPOS[s.tipo]) + '</span><h1 style="overflow-wrap:anywhere">' + esc(s.titulo) + '</h1><p class="small muted">' + esc(pr.nome || '') + ' · ' + esc(INS[s.instrumento]) + ' · ' + esc(NIV[s.nivel]) + ' · ' + s.duracao_min + ' min · até ' + s.max_pessoas + ' pessoas · ' + esc(hora(s.inicio)) + '</p></div>' +
      (s.descricao ? '<p class="par">' + esc(s.descricao).replace(/\n/g, '<br>') + '</p>' : '') +
      '<div id="vd" class="sala-vd" hidden></div><div id="vc" class="stack"><button class="btn full" id="ent" type="button">' + (e[0] === 'breve' ? 'Entrar (abre 10 min antes)' : 'Entrar na sala') + '</button><p id="msg" class="fb" hidden></p>' +
      '<p class="small muted">Ao entrares, o teu navegador pede permissão para a câmara e o microfone. O vídeo é transmitido por um serviço externo de videochamadas (Daily), só durante a sala, e a Notas de Ouro não grava.</p></div>' +
      '<div class="row" style="flex-wrap:wrap">' + (dono || N.mod() ? '<button class="btn g sm" id="enc" type="button">Encerrar sala</button>' : '') + '<button class="btn g sm" id="den" type="button">Denunciar sala</button></div>' + REGRAS + '</div>';
    var msg = $('#msg');
    $('#ent').onclick = async function () {
      var b = this; b.disabled = true; aviso(msg, 'A ligar…', true);
      var r2 = await N.sb.functions.invoke('sala-video', { body: { sala_id: id } }), d = r2.data;
      if (r2.error && !d) { try { d = await r2.error.context.json(); } catch (x) { d = {}; } }
      d = d || {};
      if (!d.url) {
        b.disabled = false;
        var m = { indisponivel: 'As videochamadas ainda estão a ser ativadas. Volta em breve.', desligado: 'As salas estão desligadas de momento.', cedo: 'A sala só abre 10 minutos antes da hora.', encerrada: 'Esta sala foi encerrada.', terminada: 'Esta sala já terminou.', sem_acesso: 'Não tens acesso a esta sala.', suspenso: 'A tua conta está suspensa.', sessao: 'Entra na tua conta para continuar.' }[d.erro];
        return aviso(msg, m || 'Não foi possível entrar na sala. Tenta outra vez.');
      }
      try { await carregaDaily(); } catch (x) { b.disabled = false; return aviso(msg, 'Não foi possível carregar o vídeo.'); }
      $('#vc').hidden = true; var box = $('#vd'); box.hidden = false;
      frame = window.Daily.createFrame(box, { iframeStyle: { width: '100%', height: '100%', border: '0', borderRadius: '12px' }, showLeaveButton: true, showFullscreenButton: true, lang: 'pt' });
      frame.on('left-meeting', function () { sai(); box.hidden = true; $('#vc').hidden = false; b.disabled = false; aviso(msg, 'Saíste da sala.', true); });
      frame.join({ url: d.url, token: d.token });
    };
    var enc = $('#enc'); if (enc) enc.onclick = async function () { if (!confirm('Encerrar a sala para todos?')) return; var q = await N.sb.from('salas').update({ estado: 'encerrada' }).eq('id', id); if (q.error) return aviso(msg, 'Não foi possível encerrar.'); sai(); location.hash = '#salas'; };
    $('#den').onclick = async function () { var mo = prompt('Qual é o problema com esta sala?'); if (!mo || mo.trim().length < 3) return; var q = await N.sb.from('sala_denuncias').insert({ sala: id, motivo: mo.trim().slice(0, 500) }); aviso(msg, q.error ? 'Não foi possível enviar a denúncia.' : 'Denúncia enviada. Obrigado.', !q.error); };
  }
  var daily = null;
  function carregaDaily() {
    if (window.Daily && window.Daily.createFrame) return Promise.resolve();
    if (daily) return daily;
    daily = new Promise(function (res, rej) { var sc = document.createElement('script'); sc.src = 'js/daily.min.js?v=36'; sc.onload = function () { window.Daily && window.Daily.createFrame ? res() : rej(); }; sc.onerror = rej; document.head.appendChild(sc); });
    return daily;
  }
  window.addEventListener('hashchange', function () { if (!/^#sala\//.test(location.hash)) sai(); });

  var R = window.NDO_ROTAS = window.NDO_ROTAS || {}; R.salas = pgLista; R.sala = pgSala; R['nova-sala'] = pgNova;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.sala = 'salas'; window.NDO_NAV['nova-sala'] = 'salas';
  if (/^#(salas|sala|nova-sala)(\/|$)/.test(location.hash)) A.route();
})();

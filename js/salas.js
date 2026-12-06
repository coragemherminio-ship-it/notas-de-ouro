/* Salas de videochamada: estudo (todos), aulas abertas e sala de professores (só professores aprovados). */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem, view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  var TIPOS = { estudo: 'Sala de estudo', aula: 'Aula aberta', professores: 'Sala de professores' };
  var INS = { geral: 'Geral', violino: 'Violino', saxofone: 'Saxofone', piano: 'Piano', viola: 'Viola', teoria: 'Teoria' }, NIV = { todos: 'Todos os níveis', iniciante: 'Iniciante', intermedio: 'Intermédio', avancado: 'Avançado' };
  var sessao = null, ativos = [], pill = null, guarda = null, toastEl = null;
  function paraTudo() { ativos.forEach(function (st) { try { st.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} }); ativos = []; }
  function guardaEl() { if (!guarda) { guarda = document.createElement('div'); guarda.id = 'sala-guarda'; guarda.setAttribute('aria-hidden', 'true'); document.body.appendChild(guarda); } return guarda; }
  function retoma(box) { [0, 200, 800].forEach(function (ms) { setTimeout(function () { try { box.querySelectorAll('video').forEach(function (v) { if (v.paused && v.srcObject) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } }); } catch (e) {} }, ms); }); }
  function poe(box, destino) { if (box.parentNode !== destino) destino.appendChild(box); retoma(box); }
  function naSala() { if (!sessao) return false; var h = location.hash.split('/'); return h[0] === '#sala' && h[1] === sessao.id; }
  function toast(t) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.id = 'sala-toast'; toastEl.setAttribute('role', 'status'); toastEl.style.cssText = 'position:fixed;left:8px;right:8px;bottom:150px;z-index:61;background:#14100a;border:2px solid #c9a54a;color:#f3e6c0;border-radius:12px;padding:10px 12px;font-size:.9rem'; document.body.appendChild(toastEl); }
    toastEl.textContent = t; toastEl.hidden = false; clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.hidden = true; }, 7000);
  }
  function atualizaPill() {
    if (!sessao || naSala()) { if (pill) { pill.hidden = true; var n0 = pill.querySelector('.sp-n'); if (n0) n0.hidden = true; } return; }
    if (!pill) { pill = document.createElement('div'); pill.id = 'sala-pill'; pill.setAttribute('role', 'region'); pill.setAttribute('aria-label', 'Sala de vídeo ativa'); document.body.appendChild(pill); }
    if (pill._id !== sessao.id) {
      pill._id = sessao.id;
      pill.innerHTML = '<span class="sp-t">Estás numa sala de vídeo: <b data-i18n-skip></b></span><span class="sp-n" role="status" hidden></span><a class="btn sm" href="#sala/' + sessao.id + '">Voltar à sala</a><button class="btn g sm" type="button">Sair da sala</button>';
      pill.querySelector('b').textContent = sessao.titulo;
      pill.querySelector('button').onclick = function () { sai(); };
    }
    pill.hidden = false;
  }
  function pillAviso(quem) {
    atualizaPill(); if (!pill || pill.hidden) return;
    var sn = pill.querySelector('.sp-n'); sn.textContent = ''; var b = document.createElement('b'); b.setAttribute('data-i18n-skip', ''); b.textContent = quem;
    var t = document.createElement('span'); t.textContent = ' mostrou uma partitura ou ficheiro na sala.'; sn.appendChild(b); sn.appendChild(t); sn.hidden = false;
    pill.classList.remove('novo'); void pill.offsetWidth; pill.classList.add('novo');
  }
  function aviso(el, t, ok) { if (!el) return; el.hidden = false; el.className = ok ? 'fb' : 'note-err'; el.textContent = t; }
  function precisa(m) { return '<div class="tip">' + m + ' <a href="#entrar">Entra ou cria conta</a>.</div>'; }
  function hora(d) { try { return new Date(d).toLocaleString('pt-PT', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
  function estado(s) {
    var ini = new Date(s.inicio).getTime(), fim = ini + s.duracao_min * 60000, ag = Date.now();
    if (ag > fim + 30 * 60000) return ['terminada', 'Terminada']; if (ag >= ini - 10 * 60000) return ['agora', 'A decorrer']; return ['breve', 'Começa ' + hora(s.inicio)];
  }
  var REGRAS = '<div class="tip small"><b>Regras das salas.</b> Respeita todos e usa linguagem adequada. Não graves nem partilhes imagens de outras pessoas sem autorização. Menores só com um adulto responsável por perto. Nunca partilhes dados pessoais, bancários nem palavras-passe. Quem não cumprir pode ser expulso e suspenso. A Saxovyon não organiza as aulas nem garante o conteúdo.</div>';

  function copia(t, msg) {
    function fb() { var i = $('#lk'); if (i) { i.focus(); i.select(); try { document.execCommand('copy'); aviso(msg, 'Ligação copiada. Cola-a numa mensagem.', true); return; } catch (x) {} } aviso(msg, 'Copia a ligação do campo acima.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { aviso(msg, 'Ligação copiada. Cola-a numa mensagem.', true); }, fb); else fb();
  }
  function guardaVolta() { try { localStorage.setItem('volta', JSON.stringify({ h: location.hash, t: Date.now() })); } catch (x) {} }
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
      '<label class="small" for="mx">Máximo de pessoas</label><select id="mx" class="inp">' + [2, 3, 4].map(function (m) { return '<option' + (m === 4 ? ' selected' : '') + '>' + m + '</option>'; }).join('') + [8, 12, 25].map(function (m) { return '<option value="' + m + '" disabled>' + m + ' (brevemente)</option>'; }).join('') + '</select>' +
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

  function sai() {
    var s = sessao; sessao = null;
    if (s) { s.cancelado = true; if (s.frame) { try { s.frame.destroy(); } catch (e) {} } try { s.box.remove(); } catch (e) {} }
    paraTudo(); atualizaPill();
  }
  function fimSessao(ses, texto) {
    if (sessao === ses) sessao = null;
    try { ses.box.remove(); } catch (e) {}
    atualizaPill();
    var vc = $('#vc'), vd = $('#vd');
    if (vc && vc.dataset.sala === ses.id) { if (vd) vd.hidden = true; vc.hidden = false; var en = $('#ent'); if (en) en.disabled = false; aviso($('#msg'), texto || 'Saíste da sala.', !texto); }
    else if (texto) toast(texto);
  }
  async function pgSala(p) {
    await N.espera;
    var id = p[1], back = '<a class="back" href="#salas">‹ Salas</a>';
    if (sessao && sessao.id !== id) sai();
    if (!N.dentro()) { guardaVolta(); view.innerHTML = '<div class="stack">' + back + precisa('Para entrares nesta sala') + '</div>'; return; }
    var r = await N.sb.from('salas').select('*, profiles(nome,avatar)').eq('id', id).maybeSingle(), s = r.data;
    if (!s) { view.innerHTML = '<div class="stack">' + back + '<div class="soon">Sala não encontrada, ou não tens acesso.</div></div>'; return; }
    var e = estado(s), dono = s.dono === N.uid(), pr = s.profiles || {}, link = location.origin + location.pathname.replace(/index\.html$/, '') + '#sala/' + id, conv = (pr.nome || 'Um amigo') + ' convida-te para a sala "' + s.titulo + '" na Saxovyon (' + hora(s.inicio) + '). Entra aqui: ' + link;
    view.innerHTML = '<div class="stack">' + back + '<div><span class="kicker">' + esc(TIPOS[s.tipo]) + '</span><h1 style="overflow-wrap:anywhere">' + esc(s.titulo) + '</h1><p class="small muted">' + esc(pr.nome || '') + ' · ' + esc(INS[s.instrumento]) + ' · ' + esc(NIV[s.nivel]) + ' · ' + s.duracao_min + ' min · até ' + s.max_pessoas + ' pessoas · ' + esc(hora(s.inicio)) + '</p></div>' +
      (s.descricao ? '<p class="par">' + esc(s.descricao).replace(/\n/g, '<br>') + '</p>' : '') +
      '<div id="vd" class="sala-vd" hidden></div><div id="vc" class="stack" data-sala="' + esc(id) + '"><button class="btn full" id="ent" type="button">' + (e[0] === 'breve' ? 'Entrar (abre 10 min antes)' : 'Entrar na sala') + '</button>' +
      '<p class="small muted">Ao entrares, o teu navegador pede permissão para a câmara e o microfone. O vídeo vai direto entre os participantes (até 4 pessoas), por isso os outros veem o teu endereço de rede. Não passa por nenhum servidor nosso e a Saxovyon não grava.</p><p class="small muted">Os ficheiros enviados na sala vão direto entre os participantes e não ficam guardados nos nossos servidores.</p></div><p id="msg" class="fb" hidden></p>' +
      '<div class="stack" id="conv"><h3 style="margin:0">Convidar para esta sala</h3><input id="lk" class="inp" readonly value="' + esc(link) + '" aria-label="Ligação da sala"><div class="row" style="flex-wrap:wrap"><button class="btn sm" id="par" type="button">Partilhar convite</button><button class="btn g sm" id="cop" type="button">Copiar ligação</button><a class="btn g sm" id="wa" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(conv) + '">WhatsApp</a><a class="btn g sm" href="mailto:?subject=' + encodeURIComponent('Convite para a sala ' + s.titulo) + '&body=' + encodeURIComponent(conv) + '">Email</a></div><p class="small muted">Quem receber a ligação precisa de ter conta na Saxovyon (é grátis). Depois de entrar, volta logo a esta sala.</p></div>' +
      '<div class="row" style="flex-wrap:wrap">' + (dono || N.mod() ? '<button class="btn g sm" id="enc" type="button">Encerrar sala</button>' : '') + '<button class="btn g sm" id="den" type="button">Denunciar sala</button></div>' + REGRAS + '</div>';
    var msg = $('#msg');
    if (sessao && sessao.id === id) { $('#vc').hidden = true; var vd0 = $('#vd'); vd0.hidden = false; poe(sessao.box, vd0); }
    atualizaPill();
    $('#ent').onclick = async function () {
      var b = this; b.disabled = true; aviso(msg, 'A ligar…', true);
      var cf = await N.sb.from('config_site').select('valor').eq('chave', 'salas_ativas').maybeSingle();
      var m0 = null;
      if (cf.data && String(cf.data.valor) === 'false') m0 = 'As salas estão desligadas de momento.';
      else if (s.estado !== 'aberta') m0 = 'Esta sala foi encerrada.';
      else if (e[0] === 'terminada') m0 = 'Esta sala já terminou.';
      else if (new Date(s.inicio).getTime() - Date.now() > 10 * 60000) m0 = 'A sala só abre 10 minutos antes da hora.';
      if (m0) { b.disabled = false; return aviso(msg, m0); }
      if (sessao) sai();
      var vd = $('#vd'), vc = $('#vc'), box = document.createElement('div'); box.className = 'sala-vd';
      var ses = sessao = { id: id, titulo: s.titulo, box: box, frame: null, cancelado: false };
      vc.hidden = true; vd.hidden = false; poe(box, vd);
      try {
        ses.frame = await entraP2P(id, box, function (texto) { fimSessao(ses, texto); }, s.max_pessoas, ses);
        if (ses.cancelado) return;
        msg.hidden = true; atualizaPill();
      } catch (x) {
        if (ses.cancelado) return;
        if (sessao === ses) sessao = null; paraTudo(); try { box.remove(); } catch (e2) {}
        var vd2 = $('#vd'), vc2 = $('#vc'), en2 = $('#ent'); if (vd2) vd2.hidden = true; if (vc2) vc2.hidden = false; if (en2) en2.disabled = false; atualizaPill();
        aviso($('#msg'), x && x.message === 'cheia' ? 'A sala está cheia.' : (x && x.name === 'NotAllowedError') ? 'Precisas de permitir a câmara e o microfone no navegador.' : 'Não foi possível entrar na sala. Tenta outra vez.');
      }
    };
    var par = $('#par'); if (par) par.onclick = async function () {
      var d = { title: 'Sala ' + s.titulo + ' · Saxovyon', text: (pr.nome || 'Um amigo') + ' convida-te para a sala "' + s.titulo + '" na Saxovyon (' + hora(s.inicio) + ').', url: link };
      if (navigator.share) { try { await navigator.share(d); } catch (x) {} } else { copia(link, msg); }
    };
    var cop = $('#cop'); if (cop) cop.onclick = function () { copia(link, msg); };
    var enc = $('#enc'); if (enc) enc.onclick = async function () { if (!confirm('Encerrar a sala para todos?')) return; var q = await N.sb.from('salas').update({ estado: 'encerrada' }).eq('id', id).select('id'); if (q.error || !(q.data && q.data.length)) return aviso($('#msg'), 'Não foi possível encerrar a sala.'); if (sessao && sessao.frame && sessao.frame.avisaFim) { try { await sessao.frame.avisaFim(); } catch (x) {} } sai(); location.hash = '#salas'; };
    $('#den').onclick = async function () { var mo = prompt('Qual é o problema com esta sala?'); if (!mo || mo.trim().length < 3) return; var q = await N.sb.from('sala_denuncias').insert({ sala: id, motivo: mo.trim().slice(0, 500) }); aviso(msg, q.error ? 'Não foi possível enviar a denúncia.' : 'Denúncia enviada. Obrigado.', !q.error); };
  }
  var STUN = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }] }, MAXV = 4;
  // Vídeo direto entre as pessoas (WebRTC). O Supabase só serve para as pessoas se encontrarem; o vídeo não passa por nenhum servidor nosso.
  async function entraP2P(salaId, box, fim, maxp, ses) {
    var CAP = Math.max(2, Math.min(MAXV, maxp || MAXV));
    var eu = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()).replace(/-/g, '').slice(0, 16), nome = (N.perfil && N.perfil.nome) || 'Participante';
    var stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 24 } } }); }
    catch (er) { if (er && er.name === 'NotAllowedError') throw er; stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    ativos.push(stream);
    var pcs = {}, pend = {}, tiles = {}, fechado = false, vigia = null, t0 = Date.now(), ch = N.sb.channel('sala-' + salaId, { config: { broadcast: { self: false }, presence: { key: eu } } });
    box.innerHTML = ''; box.className = 'sala-vd sala-p2p';
    var grelha = document.createElement('div'); grelha.className = 'p2p-grelha'; box.appendChild(grelha);
    var barra = document.createElement('div'); barra.className = 'p2p-barra';
    barra.innerHTML = '<button class="btn g sm" type="button" data-a="mic">Silenciar</button><button class="btn g sm" type="button" data-a="cam">Desligar câmara</button><button class="btn g sm" type="button" data-a="mix">Misturador</button><button class="btn g sm" type="button" data-a="part">Partitura</button><button class="btn g sm" type="button" data-a="grav">Gravar-me</button><button class="btn sm" type="button" data-a="sai">Sair</button>';
    box.appendChild(barra);
    var extra = document.createElement('div'); extra.className = 'p2p-extra stack'; box.appendChild(extra);
    var rec = null, recC = null, recT0 = 0;
    var dcs = {}, entra = {}, partilhado = null, painel = null, mats = null, MAXF = 15 * 1024 * 1024;
    function limpoNome(n) { return String(n || 'ficheiro').replace(/[\\\/\u0000-\u001f<>"]/g, '').slice(0, 100) || 'ficheiro'; }
    function mimeDe(t, m) { return t === 'pdf' ? 'application/pdf' : t === 'abc' ? 'text/plain' : (/^image\/(png|jpeg|webp|gif)$/.test(m) ? m : null); }
    function abertos() { return Object.keys(dcs).map(function (k) { return dcs[k]; }).filter(function (d) { return d.readyState === 'open'; }); }
    function ctrl(o) { var t = JSON.stringify(o); abertos().forEach(function (d) { try { d.send(t); } catch (x) {} }); }
    function enviaFicheiro(dc, f, mostrar) {
      dc._q = (dc._q || Promise.resolve()).then(async function () {
        if (dc.readyState !== 'open') return;
        var fid = Math.random().toString(36).slice(2, 10), buf = await f.arrayBuffer();
        dc.send(JSON.stringify({ t: 'meta', id: fid, nome: limpoNome(f.name), mime: f.type, tam: buf.byteLength, mostrar: !!mostrar }));
        for (var o = 0; o < buf.byteLength; o += 16384) {
          while (dc.bufferedAmount > 1048576 && dc.readyState === 'open') await new Promise(function (r) { setTimeout(r, 40); });
          if (dc.readyState !== 'open') return;
          dc.send(buf.slice(o, o + 16384));
        }
        dc.send(JSON.stringify({ t: 'fim', id: fid }));
      }).catch(function () {});
    }
    function dcSetup(id, dc) {
      dc.binaryType = 'arraybuffer'; dcs[id] = dc;
      dc.onopen = function () { if (partilhado) enviaFicheiro(dc, partilhado, true); };
      dc.onclose = function () { if (dcs[id] === dc) delete dcs[id]; };
      dc.onmessage = function (ev) { try { recebe(id, ev.data); } catch (x) { entra[id] = { ignora: true }; } };
    }
    function recebe(id, d) {
      var e = entra[id];
      if (typeof d === 'string') {
        var m = JSON.parse(d);
        if (m.t === 'meta') {
          var f = { name: limpoNome(m.nome), type: String(m.mime || '') }, t = window.NDO_EXT && window.NDO_EXT.tipoDe(f), tam = +m.tam;
          if (!t || ['pdf', 'img', 'abc'].indexOf(t) < 0 || !(tam > 0) || tam > MAXF || !mimeDe(t, f.type)) { entra[id] = { ignora: true }; return; }
          entra[id] = { nome: f.name, mime: mimeDe(t, f.type), tam: tam, mostrar: !!m.mostrar, partes: [], n: 0 };
        } else if (m.t === 'fim') {
          if (e && !e.ignora && e.n === e.tam) aceita(id, e);
          entra[id] = null;
        } else if (m.t === 'parar') { fechaPartilha(true); }
        return;
      }
      if (!e || e.ignora) return;
      e.n += d.byteLength; if (e.n > e.tam) { entra[id] = { ignora: true }; return; }
      e.partes.push(d);
    }
    function aceita(id, e) {
      var f = new File(e.partes, e.nome, { type: e.mime }), quem = nomeDe(id);
      guardaMaterial(f, quem);
      if (e.mostrar) { partilhado = null; mostraTodos(f, quem, false); if (ses && !naSala()) pillAviso(quem); }
    }
    function fechaPartilha(remoto) {
      if (painel) { painel.remove(); painel = null; }
      if (!remoto) { partilhado = null; ctrl({ t: 'parar' }); }
    }
    function mostraTodos(f, quem, meu) {
      if (!painel) { painel = document.createElement('div'); painel.className = 'p2p-shared card'; extra.insertBefore(painel, extra.firstChild); }
      painel.innerHTML = '<h3 style="margin:0">Partilhado na sala</h3><p class="small muted" style="margin:0"></p><div class="pv"></div><div class="row" style="flex-wrap:wrap"><button type="button" class="btn g sm" data-x="1"></button></div>';
      var legenda = painel.querySelector('p'), bt = painel.querySelector('button');
      if (meu) { legenda.textContent = 'Estás a mostrar este ficheiro a todos.'; bt.textContent = 'Parar de mostrar'; bt.onclick = function () { fechaPartilha(false); }; }
      else { legenda.innerHTML = 'Mostrado por <b data-i18n-skip></b>'; legenda.querySelector('b').textContent = quem; bt.textContent = 'Fechar'; bt.onclick = function () { fechaPartilha(true); }; }
      if (window.NDO_EXT) window.NDO_EXT.mostra(f, f.name, painel.querySelector('.pv'), '');
      try { painel.scrollIntoView({ block: 'nearest' }); } catch (x) {}
    }
    function guardaMaterial(f, quem) {
      if (!mats) { mats = document.createElement('div'); mats.className = 'p2p-mat card'; mats.innerHTML = '<h3 style="margin:0">Material recebido</h3><div class="ml stack"></div><div class="pv"></div>'; extra.appendChild(mats); }
      var li = document.createElement('div'); li.className = 'row'; li.style.cssText = 'flex-wrap:wrap;align-items:center;gap:8px';
      li.innerHTML = '<span><b data-i18n-skip></b> <span class="muted small">enviado por</span> <b data-i18n-skip></b></span><button type="button" class="btn g sm" data-a="ab">Abrir</button><button type="button" class="btn g sm" data-a="gu">Guardar</button>';
      var bs = li.querySelectorAll('b'); bs[0].textContent = f.name; bs[1].textContent = quem;
      li.querySelector('[data-a=ab]').onclick = function () { if (window.NDO_EXT) window.NDO_EXT.mostra(f, f.name, mats.querySelector('.pv'), ''); };
      li.querySelector('[data-a=gu]').onclick = function () { var u = URL.createObjectURL(f), a = document.createElement('a'); a.href = u; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); };
      mats.querySelector('.ml').appendChild(li);
    }
    function painelPartitura() {
      if (extra.querySelector('.p2p-part')) { extra.querySelector('.p2p-part').remove(); return; }
      var d = document.createElement('div'), atual = null; d.className = 'p2p-part card';
      d.innerHTML = '<h3 style="margin:0">Partitura e ficheiros</h3><p class="muted small" style="margin:0">Escolhe um PDF, uma foto ou um ABC. Só tu o vês até carregares em «Mostrar a todos».</p><input type="file" id="pf" accept="application/pdf,image/*,.abc,.txt" class="sr-only"><label for="pf" class="btn full" role="button" tabindex="0">Escolher ficheiro (PDF, foto ou ABC)</label><div class="pv"></div>' +
        '<div class="row" style="flex-wrap:wrap"><button type="button" class="btn sm" id="pt" disabled>Mostrar a todos</button><button type="button" class="btn g sm" id="pe" disabled>Enviar a todos</button></div><p class="small muted" id="pm2" role="status" style="margin:0" hidden></p>' +
        '<div class="row" style="flex-wrap:wrap"><a class="btn g sm" href="#mix" data-no="1" id="pm">Partituras do site</a><button type="button" class="btn g sm" id="pc">Fechar</button></div>';
      extra.appendChild(d);
      var info = d.querySelector('#pm2'); function di(t) { info.hidden = !t; info.textContent = t || ''; }
      function valido() {
        if (!atual) return false;
        var t = window.NDO_EXT && window.NDO_EXT.tipoDe(atual);
        if (!t || ['pdf', 'img', 'abc'].indexOf(t) < 0 || !mimeDe(t, atual.type)) { di('Formato não aceite. Usa PDF, foto (JPG, PNG) ou texto ABC.'); return false; }
        if (atual.size > MAXF) { di('O ficheiro é demasiado grande (máximo 15 MB).'); return false; }
        if (!abertos().length) { di('Ainda não há mais ninguém ligado na sala.'); return false; }
        return true;
      }
      d.querySelector('#pc').onclick = function () { d.remove(); };
      d.querySelector('#pm').onclick = function (ev) { ev.preventDefault(); location.hash = '#songs'; };
      d.querySelector('#pf').onchange = function () {
        var f = this.files && this.files[0]; di(''); if (!f) return;
        var t = window.NDO_EXT && window.NDO_EXT.tipoDe(f);
        atual = f; d.querySelector('#pt').disabled = d.querySelector('#pe').disabled = false;
        if (f && window.NDO_EXT) window.NDO_EXT.mostra(f, f.name, d.querySelector('.pv'), 'Só neste ecrã');
      };
      d.querySelector('#pt').onclick = function () {
        if (!valido()) return; var f = atual;
        partilhado = f; abertos().forEach(function (dc) { enviaFicheiro(dc, f, true); }); mostraTodos(f, '', true); di('');
      };
      d.querySelector('#pe').onclick = function () {
        if (!valido()) return; var f = atual;
        abertos().forEach(function (dc) { enviaFicheiro(dc, f, false); }); di('Enviado a todos.');
      };
    }
    function partilhaFicheiro(f) {
      var t = window.NDO_EXT && window.NDO_EXT.tipoDe(f);
      if (!t || ['pdf', 'img', 'abc'].indexOf(t) < 0 || !mimeDe(t, f.type)) return 'formato';
      if (f.size > MAXF) return 'grande';
      partilhado = f; abertos().forEach(function (dc) { enviaFicheiro(dc, f, true); }); mostraTodos(f, '', true);
      return abertos().length ? 'ok' : 'so';
    }
    function gravaMim(b) {
      if (rec) { try { rec.stop(); } catch (x) {} return; }
      if (!window.MediaRecorder) { aviso($('#msg'), 'Este navegador não grava áudio.'); return; }
      var as = new MediaStream(stream.getAudioTracks()), tipo = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0] || '';
      recC = []; rec = new MediaRecorder(as, tipo ? { mimeType: tipo } : undefined); recT0 = Date.now();
      rec.ondataavailable = function (ev) { if (ev.data && ev.data.size) recC.push(ev.data); };
      rec.onstop = function () {
        var bl = new Blob(recC, { type: rec.mimeType || 'audio/webm' }), ext = /mp4/.test(bl.type) ? 'm4a' : /ogg/.test(bl.type) ? 'ogg' : 'webm', du = (Date.now() - recT0) / 1000;
        rec = null; b.textContent = 'Gravar-me';
        var ui = extra.querySelector('.p2p-grav') || document.createElement('div'); ui.className = 'p2p-grav card'; extra.appendChild(ui);
        if (window.NDO_GRAV) window.NDO_GRAV.guardarUI(ui, bl, ext, du, location.hash);
      };
      rec.start(); b.textContent = '■ Parar de gravar';
      var av = extra.querySelector('.p2p-grav'); if (av) av.remove();
    }
    function nomeTile(t, n, nota) {
      var el = t.querySelector('.p2p-nome'); el.textContent = '';
      var b = document.createElement('span'); b.setAttribute('data-i18n-skip', ''); b.textContent = n; el.appendChild(b);
      if (nota) { el.appendChild(document.createTextNode(' ')); var x = document.createElement('span'); x.textContent = '(' + nota + ')'; el.appendChild(x); }
    }
    function tile(id, n, st, local) {
      var t = tiles[id]; if (!t) { t = tiles[id] = document.createElement('div'); t.className = 'p2p-tile'; t.innerHTML = '<video autoplay playsinline></video><span class="p2p-nome"></span>'; grelha.appendChild(t); }
      var v = t.querySelector('video'); if (st && v.srcObject !== st) v.srcObject = st; if (local) v.muted = true;
      nomeTile(t, n || 'Participante', local ? 'tu' : ''); return t;
    }
    function tira(id) { if (pcs[id]) { try { pcs[id].close(); } catch (x) {} delete pcs[id]; } delete pend[id]; if (dcs[id]) { try { dcs[id].close(); } catch (x) {} delete dcs[id]; } delete entra[id]; if (tiles[id]) { tiles[id].remove(); delete tiles[id]; } }
    function envia(para, tipo, dados) { ch.send({ type: 'broadcast', event: 'sig', payload: { de: eu, para: para, tipo: tipo, dados: dados } }); }
    function liga(id, n, oferta) {
      if (pcs[id]) return pcs[id];
      var pc = new RTCPeerConnection(STUN); pcs[id] = pc;
      pc.ondatachannel = function (ev) { dcSetup(id, ev.channel); };
      if (oferta) dcSetup(id, pc.createDataChannel('ficheiros'));
      stream.getTracks().forEach(function (tr) { pc.addTrack(tr, stream); });
      pc.onicecandidate = function (ev) { if (ev.candidate) envia(id, 'ice', ev.candidate.toJSON()); };
      pc.ontrack = function (ev) { tile(id, n, ev.streams[0]); };
      pc.onconnectionstatechange = function () { if (pc.connectionState === 'failed') { var t = tiles[id]; if (t) nomeTile(t, t.querySelector('.p2p-nome').firstChild.textContent, 'sem ligação: rede restritiva'); } };
      tile(id, n, null); return pc;
    }
    async function drena(id) { var pc = pcs[id]; var q = pend[id] || []; pend[id] = []; for (var i = 0; i < q.length; i++) { try { await pc.addIceCandidate(q[i]); } catch (x) {} } }
    function nomeDe(id) { var st = ch.presenceState(), l = st[id]; return (l && l[0] && l[0].nome) || 'Participante'; }
    ch.on('broadcast', { event: 'sig' }, async function (m) {
      var d = m.payload; if (!d || d.para !== eu || fechado) return;
      try {
        if (d.tipo === 'offer') { var pc = liga(d.de, nomeDe(d.de)); await pc.setRemoteDescription(d.dados); await drena(d.de); var an = await pc.createAnswer(); await pc.setLocalDescription(an); envia(d.de, 'answer', { type: an.type, sdp: an.sdp }); }
        else if (d.tipo === 'answer' && pcs[d.de]) { await pcs[d.de].setRemoteDescription(d.dados); await drena(d.de); }
        else if (d.tipo === 'ice' && pcs[d.de]) { if (pcs[d.de].remoteDescription) { try { await pcs[d.de].addIceCandidate(d.dados); } catch (x) {} } else (pend[d.de] = pend[d.de] || []).push(d.dados); }
      } catch (x) {}
    });
    ch.on('broadcast', { event: 'fim' }, async function () {
      var q = await N.sb.from('salas').select('estado').eq('id', salaId).maybeSingle();
      if (q.data && q.data.estado !== 'aberta') terminar('Esta sala foi encerrada.');
    });
    async function sincroniza() {
      if (fechado) return;
      var st = ch.presenceState(), ids = Object.keys(st);
      var ordem = ids.map(function (k) { return { k: k, t: (st[k][0] && st[k][0].t) || 0 }; }).sort(function (a, b) { return a.t - b.t || (a.k < b.k ? -1 : 1); });
      var pos = ordem.findIndex(function (o) { return o.k === eu; });
      if (pos >= CAP) { terminar('Não foi possível entrar: a sala está cheia (máximo de ' + CAP + ' pessoas).'); return; }
      ids.forEach(function (k) {
        if (k === eu) return;
        var n = (st[k][0] && st[k][0].nome) || 'Participante';
        if (!pcs[k] && eu > k) { var pc = liga(k, n, true); pc.createOffer().then(function (o) { return pc.setLocalDescription(o).then(function () { envia(k, 'offer', { type: o.type, sdp: o.sdp }); }); }).catch(function () {}); }
        else if (tiles[k]) nomeTile(tiles[k], n, '');
      });
      Object.keys(pcs).forEach(function (k) { if (!st[k]) tira(k); });
    }
    ch.on('presence', { event: 'sync' }, sincroniza);
    function terminar(texto) {
      if (fechado) return; fechado = true; clearInterval(vigia);
      Object.keys(pcs).forEach(tira); stream.getTracks().forEach(function (tr) { tr.stop(); });
      try { ch.untrack(); N.sb.removeChannel(ch); } catch (x) {}
      box.className = 'sala-vd'; box.innerHTML = ''; if (fim) fim(texto);
    }
    barra.onclick = function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      var a = b.dataset.a;
      if (a === 'sai') { if (rec) { try { rec.stop(); } catch (x) {} } return terminar(null); }
      if (a === 'mix') { if (window.NDO_MIXDOCK) window.NDO_MIXDOCK.abre({ bpm: 80, comp: '4/4' }); return; }
      if (a === 'part') return painelPartitura();
      if (a === 'grav') return gravaMim(b);
      var tipo = a === 'mic' ? stream.getAudioTracks() : stream.getVideoTracks();
      if (!tipo.length) return;
      var lig = !tipo[0].enabled; tipo.forEach(function (tr) { tr.enabled = lig; });
      b.textContent = a === 'mic' ? (lig ? 'Silenciar' : 'Ativar microfone') : (lig ? 'Desligar câmara' : 'Ligar câmara');
    };
    tile(eu, nome, stream, true);
    try {
      await new Promise(function (res, rej) { var t = setTimeout(function () { rej(new Error('tempo')); }, 15000); ch.subscribe(function (st) { if (st === 'SUBSCRIBED') { clearTimeout(t); ch.track({ nome: nome, t: t0 }).then(res); } else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { clearTimeout(t); rej(new Error('canal')); } }); });
    } catch (er2) {
      fechado = true; try { stream.getTracks().forEach(function (tr) { tr.stop(); }); } catch (x) {} try { N.sb.removeChannel(ch); } catch (x) {} throw er2;
    }
    if (ses && ses.cancelado) { terminar(null); return null; }
    vigia = setInterval(async function () { try { var q = await N.sb.from('salas').select('estado').eq('id', salaId).maybeSingle(); if (q.data && q.data.estado !== 'aberta') terminar('Esta sala foi encerrada.'); } catch (x) {} }, 15000);
    return { destroy: function () { terminar(null); }, partilha: partilhaFicheiro, avisaFim: async function () { try { await ch.send({ type: 'broadcast', event: 'fim', payload: {} }); } catch (x) {} await new Promise(function (r) { setTimeout(r, 500); }); } };
  }
  window.addEventListener('hashchange', function () { if (sessao && !naSala()) poe(sessao.box, guardaEl()); atualizaPill(); });
  window.addEventListener('pagehide', function () { paraTudo(); });

  /* botão "Partilhar na sala de vídeo" em todas as partituras do site */
  function botaoPartilha(caixa, texto) {
    try {
      if (!caixa || !texto || !caixa.parentNode || (caixa.closest && caixa.closest('.p2p-extra'))) return;
      var ex = caixa.nextElementSibling; if (ex && ex.classList && ex.classList.contains('salapart')) { ex._texto = texto; return; }
      var w = document.createElement('div'); w.className = 'salapart'; w._texto = texto;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn g full'; b.textContent = '📹 Partilhar na sala de vídeo';
      var m = document.createElement('p'); m.className = 'small muted'; m.setAttribute('role', 'status'); m.style.margin = '0'; m.hidden = true;
      b.onclick = function () {
        m.hidden = false;
        if (!sessao || !sessao.frame) { m.innerHTML = 'Primeiro entra numa sala de vídeo. <a href="#salas">Ver as salas</a>'; return; }
        var tx = w._texto, T = /^T:\s*(.+)$/m.exec(tx), nome = ((T && T[1]) || 'Partitura').replace(/[^\wÀ-ÿ .,()-]/g, '').trim().slice(0, 60) || 'Partitura';
        var r = sessao.frame.partilha(new File([tx], nome + '.abc', { type: 'text/plain' }));
        if (r === 'ok') m.innerHTML = 'Partitura mostrada a todos na sala. <a href="#sala/' + sessao.id + '">Voltar à sala</a>';
        else if (r === 'so') m.innerHTML = 'Partitura pronta. Vai ser mostrada a quem entrar na sala. <a href="#sala/' + sessao.id + '">Voltar à sala</a>';
        else m.textContent = 'Não foi possível partilhar esta partitura.';
      };
      w.appendChild(b); w.appendChild(m); caixa.insertAdjacentElement('afterend', w);
    } catch (er) {}
  }
  if (window.Partitura && window.Partitura.montar && !window.Partitura._sl) {
    var mont1 = window.Partitura.montar;
    window.Partitura.montar = function (caixa, texto) { var r = mont1.apply(this, arguments); botaoPartilha(caixa, texto); return r; };
    window.Partitura._sl = 1;
  }
  window.NDO_SALA = { ativa: function () { return sessao; } };

  var R = window.NDO_ROTAS = window.NDO_ROTAS || {}; R.salas = pgLista; R.sala = pgSala; R['nova-sala'] = pgNova;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.sala = 'salas'; window.NDO_NAV['nova-sala'] = 'salas';
  if (/^#(salas|sala|nova-sala)(\/|$)/.test(location.hash)) A.route();
})();

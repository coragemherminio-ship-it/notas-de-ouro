/* Administração (página separada, fora da aplicação). Todas as permissões são verificadas na base de dados. */
(function () {
  'use strict';
  var URL_ = 'https://nddhbdbbtroiincgvcea.supabase.co', KEY = 'sb_publishable_V3dmEnP2Ns8suBSA357o-g_n4JxJlNs';
  var sb = window.supabase.createClient(URL_, KEY, { auth: { storageKey: 'ndo-admin-auth', persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
  var raiz = document.getElementById('raiz'), E = { perfil: null, users: null, planos: null };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function euro(c) { return (c == null ? '–' : (c / 100).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })); }
  function dat(d, h) { if (!d) return '–'; var x = new Date(d); return x.toLocaleDateString('pt-PT') + (h ? ' ' + x.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }) : ''); }
  function toast(m, er) { var t = document.createElement('div'); t.className = 'toast' + (er ? ' er' : ''); t.textContent = m; $('#aviso').appendChild(t); setTimeout(function () { t.remove(); }, er ? 6000 : 3000); }
  function erro(e) { return (e && e.message) || String(e); }
  async function log(acao, alvo, det) { try { await sb.rpc('admin_log', { acao: acao, alvo: alvo == null ? null : String(alvo), detalhe: det || null }); } catch (e) {} }
  function csv(nome, linhas) {
    var t = linhas.map(function (l) { return l.map(function (c) { c = c == null ? '' : String(c); return /[",;\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(';'); }).join('\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + t], { type: 'text/csv' })); a.download = nome; a.click();
  }
  var SQLAV = '<div class="cartao"><b>Falta ativar esta parte na base de dados.</b><p class="muted small" style="margin:6px 0 0">Abre o SQL Editor do projeto e corre o ficheiro <code>supabase/admin2.sql</code> (uma vez). Depois recarrega esta página.</p></div>';
  function gaveta(html) {
    var g = document.createElement('div'); g.className = 'gaveta'; g.innerHTML = '<div class="in"><button class="btn g sm fecha" type="button">Fechar</button>' + html + '</div>';
    g.onclick = function (e) { if (e.target === g) g.remove(); }; $('.fecha', g).onclick = function () { g.remove(); }; document.body.appendChild(g); return g;
  }

  /* ---------- entrada ---------- */
  function ecraLogin(msg) {
    raiz.innerHTML = '<form class="login" id="fl" autocomplete="on"><h1>Administração</h1><p class="muted small" style="margin:0 0 8px">Acesso reservado.</p>' +
      '<label for="em">Email</label><input id="em" type="email" autocomplete="username" required><label for="pw">Palavra-passe</label><input id="pw" type="password" autocomplete="current-password" required>' +
      '<p class="small" id="lm" style="color:var(--red);min-height:20px">' + esc(msg || '') + '</p><button class="btn" style="width:100%" type="submit">Entrar</button></form>';
    $('#fl').onsubmit = async function (e) {
      e.preventDefault(); var b = $('button', this); b.disabled = true; $('#lm').textContent = '';
      var r = await sb.auth.signInWithPassword({ email: $('#em').value.trim(), password: $('#pw').value });
      b.disabled = false;
      if (r.error) { $('#lm').textContent = 'Email ou palavra-passe errados.'; return; }
      arranca();
    };
  }
  async function pedeSegundoFator() {
    var f = await sb.auth.mfa.listFactors(), fat = f.data && f.data.totp && f.data.totp.filter(function (x) { return x.status === 'verified'; })[0];
    if (!fat) return true;
    return new Promise(function (res) {
      raiz.innerHTML = '<form class="login" id="f2"><h1>Segundo fator</h1><p class="muted small">Escreve o código de 6 números da tua aplicação de autenticação.</p><label for="cd">Código</label><input id="cd" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required><p class="small" id="lm" style="color:var(--red);min-height:20px"></p><button class="btn" style="width:100%" type="submit">Confirmar</button><button class="btn g" style="width:100%;margin-top:8px" type="button" id="sair2">Cancelar</button></form>';
      $('#cd').focus(); $('#sair2').onclick = async function () { await sb.auth.signOut(); res(false); };
      $('#f2').onsubmit = async function (e) {
        e.preventDefault(); var ch = await sb.auth.mfa.challenge({ factorId: fat.id });
        if (ch.error) { $('#lm').textContent = erro(ch.error); return; }
        var v = await sb.auth.mfa.verify({ factorId: fat.id, challengeId: ch.data.id, code: $('#cd').value.trim() });
        if (v.error) { $('#lm').textContent = 'Código errado.'; return; } res(true);
      };
    });
  }
  async function arranca() {
    var s = await sb.auth.getSession();
    if (!s.data.session) { ecraLogin(); return; }
    var aal = await sb.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aal.data && aal.data.nextLevel === 'aal2' && aal.data.currentLevel !== 'aal2') { if (!(await pedeSegundoFator())) { ecraLogin(); return; } }
    var uid = s.data.session.user.id, p = await sb.from('profiles').select('nome,papel').eq('id', uid).maybeSingle();
    if (!p.data || (p.data.papel !== 'admin' && p.data.papel !== 'moderador')) { await sb.auth.signOut(); ecraLogin('Esta conta não tem acesso.'); return; }
    E.perfil = p.data; E.email = s.data.session.user.email; E.uid = uid; E.users = null; casca();
  }

  /* ---------- casca ---------- */
  var PAGS = [['painel', 'Painel', pgPainel], ['utilizadores', 'Utilizadores', pgUtilizadores], ['moderacao', 'Moderação', pgModeracao], ['professores', 'Professores', pgProf], ['diplomas', 'Diplomas', pgDiplomas], ['salas', 'Salas de vídeo', pgSalas], ['planos', 'Planos', pgPlanos], ['subscricoes', 'Subscrições', pgSubs], ['pagamentos', 'Pagamentos', pgPag], ['anuncios', 'Anúncios', pgAnuncios], ['definicoes', 'Definições', pgDef], ['auditoria', 'Auditoria', pgAud], ['seguranca', 'Segurança', pgSeg], ['sistema', 'Sistema', pgSis]];
  var MOD_OK = ['moderacao', 'professores', 'salas', 'seguranca'];
  function paginas() { return E.perfil.papel === 'admin' ? PAGS : PAGS.filter(function (p) { return MOD_OK.indexOf(p[0]) >= 0; }); }
  function casca() {
    raiz.innerHTML = '<div class="app"><nav class="lado" id="lado"><div class="marca">Saxovyon<br><span class="small muted">' + (E.perfil.papel === 'admin' ? 'Administração' : 'Moderação') + '</span></div>' +
      paginas().map(function (p) { return '<a class="it" href="#' + p[0] + '" data-p="' + p[0] + '">' + p[1] + (p[0] === 'moderacao' ? '<span class="badge" id="bdg" hidden></span>' : '') + '</a>'; }).join('') +
      '<div class="fim small muted">' + esc(E.perfil.nome) + '<br>' + esc(E.email) + '<br><button class="btn g sm" id="sai" style="margin-top:8px">Terminar sessão</button></div></nav>' +
      '<main class="main"><div class="topo"><button class="btn g sm menu-m" id="mm" aria-label="Menu">☰ Menu</button><h1 id="tt"></h1><span id="ac"></span></div><div id="cont"></div></main></div>';
    $('#sai').onclick = async function () { await sb.auth.signOut(); location.hash = ''; ecraLogin(); };
    $('#mm').onclick = function () { $('#lado').classList.toggle('aberto'); };
    window.onhashchange = vai; vai(); pendentes();
  }
  async function pendentes() { var r = await sb.from('denuncias').select('id', { count: 'exact', head: true }).eq('tratada', false); var b = $('#bdg'); if (b && r.count) { b.hidden = false; b.textContent = r.count; } else if (b) b.hidden = true; }
  function vai() {
    if (!E.perfil) return;
    var h = (location.hash || '#painel').slice(1), p = paginas().filter(function (x) { return x[0] === h; })[0] || paginas()[0];
    $$('.lado a.it').forEach(function (a) { a.classList.toggle('on', a.dataset.p === p[0]); }); $('#lado').classList.remove('aberto');
    $('#tt').textContent = p[1]; $('#ac').innerHTML = ''; var c = $('#cont'); c.innerHTML = '<p class="muted">A carregar…</p>';
    p[2](c).catch(function (e) { c.innerHTML = '<div class="cartao">Erro: ' + esc(erro(e)) + '</div>'; });
  }
  async function utilizadores(forca) {
    if (E.users && !forca) return E.users;
    var r = await sb.rpc('admin_utilizadores2'); if (r.error) { r = await sb.rpc('admin_utilizadores'); }
    E.users = r.data || []; return E.users;
  }
  async function planos(forca) { if (E.planos && !forca) return E.planos; var r = await sb.from('planos').select('*').order('ordem'); E.planos = r.data || []; E.planosErro = r.error; return E.planos; }
  function mail(id) { var u = (E.users || []).filter(function (x) { return x.id === id; })[0]; return u ? (u.email || u.nome) : (id ? String(id).slice(0, 8) : '–'); }

  /* ---------- painel ---------- */
  async function pgPainel(c) {
    var r = await sb.rpc('admin_kpis'), d = r.data;
    if (r.error || !d) { c.innerHTML = SQLAV; var n = await sb.rpc('admin_resumo'); d = n.data || {}; }
    var K = [['utilizadores', 'Utilizadores'], ['novos7', 'Novos (7 dias)'], ['novos30', 'Novos (30 dias)'], ['ativos7', 'Ativos (7 dias)'], ['ativos30', 'Ativos (30 dias)'], ['violino', 'Violino'], ['saxofone', 'Saxofone'], ['topicos', 'Tópicos'], ['respostas', 'Respostas'], ['composicoes', 'Composições'], ['denuncias', 'Denúncias pendentes', 1], ['suspensos', 'Suspensos'], ['subs_ativas', 'Subscrições ativas'], ['mrr', 'Receita mensal recorrente', 0, 1], ['receita_30', 'Receita (30 dias)', 0, 1], ['receita_total', 'Receita total', 0, 1]];
    var h = '<div class="grelha">' + K.filter(function (k) { return d[k[0]] != null; }).map(function (k) { return '<div class="kpi' + (k[2] && d[k[0]] > 0 ? ' al' : '') + '"><b>' + (k[3] ? euro(d[k[0]]) : d[k[0]]) + '</b><span>' + k[1] + '</span></div>'; }).join('') + '</div>';
    var s = await sb.rpc('admin_serie', { dias: 30 });
    if (s.data && s.data.length) {
      var mx = Math.max.apply(null, s.data.map(function (x) { return +x.novos; }).concat([1])), w = 600, hh = 140, bw = w / s.data.length;
      h += '<div class="cartao"><h3>Novos registos (30 dias)</h3><svg class="svgb" viewBox="0 0 ' + w + ' ' + (hh + 22) + '" role="img" aria-label="Novos registos por dia">' + s.data.map(function (x, i) { var bh = (+x.novos / mx) * hh; return '<rect x="' + (i * bw + 2) + '" y="' + (hh - bh) + '" width="' + (bw - 4) + '" height="' + Math.max(bh, 1) + '" rx="2" fill="#D9A93F"><title>' + dat(x.dia) + ': ' + x.novos + '</title></rect>'; }).join('') + '<text x="0" y="' + (hh + 16) + '" font-size="11" fill="#B8A57A">' + dat(s.data[0].dia) + '</text><text x="' + w + '" y="' + (hh + 16) + '" text-anchor="end" font-size="11" fill="#B8A57A">hoje</text></svg></div>';
    }
    if (!r.error) c.innerHTML = h; else c.insertAdjacentHTML('beforeend', h);
  }

  /* ---------- utilizadores ---------- */
  async function pgUtilizadores(c) {
    var us = await utilizadores(true), pls = await planos(true), q = '', fp = '', fs = '';
    $('#ac').innerHTML = '<button class="btn g sm" id="exp">Exportar CSV</button>';
    $('#exp').onclick = function () { csv('utilizadores.csv', [['nome', 'email', 'instrumento', 'papel', 'plano', 'criado', 'ultimo_acesso', 'suspenso']].concat(us.map(function (u) { return [u.nome, u.email, u.instrumento, u.papel, u.plano || '', u.criado, u.ultimo_acesso || '', u.suspenso ? 'sim' : '']; }))); log('exportar_utilizadores', null, { n: us.length }); };
    c.innerHTML = '<div class="barra"><input id="q" placeholder="Procurar por nome ou email" aria-label="Procurar"><select id="fp"><option value="">Todos os papéis</option><option>membro</option><option>moderador</option><option>admin</option></select><select id="fs"><option value="">Todos</option><option value="s">Suspensos</option><option value="p">Com plano</option></select><span class="muted small" id="n"></span></div><div class="tabw"><table class="tab"><thead><tr><th>Nome</th><th>Email</th><th>Instrumento</th><th>Papel</th><th>Plano</th><th>Desde</th><th>Último acesso</th></tr></thead><tbody id="tb"></tbody></table></div>';
    function lista() {
      var f = us.filter(function (u) { return (!q || (u.nome + ' ' + u.email).toLowerCase().indexOf(q) >= 0) && (!fp || u.papel === fp) && (!fs || (fs === 's' ? u.suspenso : !!u.plano)); });
      $('#n').textContent = f.length + ' de ' + us.length;
      $('#tb').innerHTML = f.slice(0, 300).map(function (u) { return '<tr class="cl" data-id="' + esc(u.id) + '"><td>' + esc(u.nome) + (u.suspenso ? ' <span class="pil er">suspenso</span>' : '') + '</td><td>' + esc(u.email) + '</td><td>' + esc(u.instrumento) + '</td><td>' + esc(u.papel) + '</td><td>' + (u.plano ? '<span class="pil am">' + esc(u.plano) + '</span>' : '–') + '</td><td>' + dat(u.criado) + '</td><td>' + dat(u.ultimo_acesso) + '</td></tr>'; }).join('') || '<tr><td colspan="7" class="muted">Nada encontrado.</td></tr>';
      $$('#tb tr.cl').forEach(function (t) { t.onclick = function () { ficha(t.dataset.id); }; });
    }
    $('#q').oninput = function () { q = this.value.toLowerCase(); lista(); }; $('#fp').onchange = function () { fp = this.value; lista(); }; $('#fs').onchange = function () { fs = this.value; lista(); }; lista();
  }
  async function ficha(id) {
    var u = E.users.filter(function (x) { return x.id === id; })[0]; if (!u) return;
    var sbs = await sb.from('subscricoes').select('*').eq('user_id', id).order('inicio', { ascending: false }), pls = await planos();
    var meu = id === E.uid;
    var g = gaveta('<h2>' + esc(u.nome) + '</h2><p class="muted small">' + esc(u.email) + ' · ' + esc(u.instrumento) + ' · desde ' + dat(u.criado) + (u.ultimo_acesso ? ' · último acesso ' + dat(u.ultimo_acesso, 1) : '') + '</p>' +
      (u.suspenso ? '<p><span class="pil er">Suspenso</span> <span class="small muted">' + esc(u.suspenso_motivo || '') + '</span></p>' : '') +
      '<label>Papel</label><select id="gp"' + (meu ? ' disabled' : '') + '>' + ['membro', 'moderador', 'admin'].map(function (p) { return '<option' + (p === u.papel ? ' selected' : '') + '>' + p + '</option>'; }).join('') + '</select>' +
      '<div style="margin:14px 0"><button class="btn ' + (u.suspenso ? 'g' : 'r') + ' sm" id="gs"' + (meu ? ' disabled' : '') + '>' + (u.suspenso ? 'Reativar conta' : 'Suspender conta') + '</button></div>' +
      '<h3>Subscrições</h3><div id="gl">' + ((sbs.data || []).map(function (s) { return '<p class="small" style="margin:6px 0"><b>' + esc(s.plano) + '</b> · ' + esc(s.periodo) + ' · <span class="pil ' + (s.estado === 'ativa' ? 'ok' : '') + '">' + esc(s.estado) + '</span> · até ' + dat(s.fim) + '</p>'; }).join('') || '<p class="muted small">Sem subscrições.</p>') + '</div>' +
      '<h3 style="margin-top:14px">Dar um plano</h3>' + (pls.length ? '<div class="grid2"><div><label>Plano</label><select id="gpl">' + pls.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.nome) + '</option>'; }).join('') + '</select></div><div><label>Período</label><select id="gpe"><option>mensal</option><option>anual</option><option>vitalicio</option><option>oferta</option></select></div></div><label>Válido até (opcional)</label><input type="date" id="gfi"><label>Nota</label><input id="gno" maxlength="200"><div style="margin-top:12px"><button class="btn sm" id="gdar">Dar plano</button></div>' : '<p class="muted small">Cria primeiro um plano na página Planos.</p>'));
    $('#gp', g).onchange = async function () { if (!confirm('Mudar o papel de ' + u.nome + ' para ' + this.value + '?')) { this.value = u.papel; return; } var r = await sb.rpc('definir_papel', { alvo: id, novo: this.value }); if (r.error) { toast(erro(r.error), 1); this.value = u.papel; } else { u.papel = this.value; await log('papel', id, { papel: this.value }); toast('Papel alterado.'); } };
    $('#gs', g).onclick = async function () { var mo = u.suspenso ? null : prompt('Motivo da suspensão (fica registado):'); if (!u.suspenso && !mo) return; var r = await sb.rpc('admin_suspender', { alvo: id, suspender: !u.suspenso, motivo: mo }); if (r.error) { toast(erro(r.error), 1); return; } toast(u.suspenso ? 'Conta reativada.' : 'Conta suspensa.'); g.remove(); await utilizadores(true); vai(); };
    var dar = $('#gdar', g); if (dar) dar.onclick = async function () { var fi = $('#gfi', g).value; var r = await sb.from('subscricoes').insert({ user_id: id, plano: $('#gpl', g).value, periodo: $('#gpe', g).value, origem: 'manual', fim: fi ? new Date(fi + 'T23:59:59').toISOString() : null, notas: $('#gno', g).value || null }); if (r.error) { toast(erro(r.error), 1); return; } await log('dar_plano', id, { plano: $('#gpl', g).value }); toast('Plano atribuído.'); g.remove(); await utilizadores(true); vai(); };
  }

  /* ---------- moderação ---------- */
  async function pgModeracao(c) {
    var r = await sb.from('denuncias').select('*').eq('tratada', false).order('criado', { ascending: true }).limit(100); await utilizadores();
    var h = '<div class="cartao"><b>Boas práticas</b><ul class="small muted" style="margin:6px 0 0;padding-left:18px"><li>Direitos de autor primeiro: oculta o conteúdo e responde a quem denunciou.</li><li>Ocultar é reversível; apagar não.</li><li>Cada ação fica na Auditoria.</li></ul></div>';
    var itens = r.data || []; h += '<h2 style="margin:12px 0">Denúncias por tratar (' + itens.length + ')</h2>';
    var cart = [];
    for (var i = 0; i < itens.length; i++) {
      var d = itens[i], tab = d.tipo === 'topico' ? 'topicos' : d.tipo === 'resposta' ? 'respostas' : 'composicoes';
      var x = (await sb.from(tab).select('*').eq('id', d.item).maybeSingle()).data;
      cart.push('<div class="cartao" data-d="' + d.id + '"><p class="small muted" style="margin:0 0 6px">' + esc(d.tipo) + ' #' + d.item + ' · denunciado por ' + esc(mail(d.autor)) + ' · ' + dat(d.criado, 1) + '</p><p style="margin:0 0 8px"><b>Motivo:</b> ' + esc(d.motivo) + '</p>' +
        (x ? '<div style="background:#0D0905;border:1px solid var(--line);border-radius:10px;padding:10px;margin-bottom:10px"><b>' + esc(x.titulo || '') + '</b>' + (x.oculto ? ' <span class="pil am">oculto</span>' : '') + '<p class="small" style="margin:4px 0 0;white-space:pre-wrap">' + esc(String(x.corpo || x.abc || '').slice(0, 600)) + '</p><p class="small muted" style="margin:4px 0 0">Autor: ' + esc(mail(x.autor)) + '</p></div>' : '<p class="muted small">O conteúdo já não existe.</p>') +
        '<div class="barra" style="margin:0">' + (x && tab !== 'composicoes' ? '<button class="btn sm" data-a="ocultar" data-t="' + tab + '" data-i="' + d.item + '">' + (x.oculto ? 'Repor' : 'Ocultar') + '</button>' : '') + (x ? '<button class="btn r sm" data-a="apagar" data-t="' + tab + '" data-i="' + d.item + '">Apagar</button>' : '') + '<button class="btn g sm" data-a="tratar" data-d="' + d.id + '">Marcar como tratada</button></div></div>');
    }
    h += cart.join('') || '<p class="muted">Nenhuma denúncia por tratar. 🎉</p>';
    c.innerHTML = h;
    $$('[data-a]', c).forEach(function (b) {
      b.onclick = async function () {
        var a = b.dataset.a, e;
        if (a === 'ocultar') { var rep = b.textContent === 'Repor'; e = (await sb.rpc('moderar', { tab: b.dataset.t, item: +b.dataset.i, esconder: !rep })).error; if (!e) { await log(rep ? 'repor' : 'ocultar', b.dataset.t + ':' + b.dataset.i); b.textContent = rep ? 'Ocultar' : 'Repor'; toast(rep ? 'Reposto.' : 'Ocultado.'); } }
        else if (a === 'apagar') { if (!confirm('Apagar para sempre este conteúdo?')) return; e = (await sb.from(b.dataset.t).delete().eq('id', +b.dataset.i)).error; if (!e) { await log('apagar', b.dataset.t + ':' + b.dataset.i); toast('Apagado.'); } }
        else { e = (await sb.from('denuncias').update({ tratada: true }).eq('id', +b.dataset.d)).error; if (!e) { await log('tratar_denuncia', b.dataset.d); vai(); pendentes(); return; } }
        if (e) toast(erro(e), 1);
      };
    });
  }


  /* ---------- diplomas (verificação de professores de nível avançado) ---------- */
  var VINS = { violino: 'Violino', saxofone: 'Saxofone', piano: 'Piano', viola: 'Viola', guitarra: 'Guitarra portuguesa', bateria: 'Bateria', teoria: 'Teoria e solfejo' };
  var VDOC = { diploma: 'Diploma', certificado: 'Certificado de escola', exame: 'Exame nível 8 ou superior', declaracao: 'Declaração de entidade', contrato: 'Contrato como músico' };
  function vdt(x) { try { return new Date(x).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } }
  async function pgDiplomas(c) {
    c.innerHTML = '<p class="muted">A carregar…</p>';
    var r = await sb.from('prof_verificacoes').select('*').order('criado', { ascending: false }).limit(100);
    if (r.error) { c.innerHTML = SQLAV.replace('admin2.sql', 'verificacao.sql'); return; }
    var l = r.data || [], agora = Date.now(), venc = l.filter(function (x) { return x.ficheiro && x.apagar_em && new Date(x.apagar_em).getTime() < agora; });
    for (var i = 0; i < venc.length; i++) { try { await sb.storage.from('diplomas').remove([venc[i].ficheiro]); await sb.from('prof_verificacoes').update({ ficheiro: null }).eq('id', venc[i].id); venc[i].ficheiro = null; } catch (e) {} }
    var ids = l.map(function (x) { return x.professor; }).filter(function (x, i, a) { return a.indexOf(x) === i; }), nm = {};
    if (ids.length) { var p = await sb.from('profiles').select('id,nome').in('id', ids); (p.data || []).forEach(function (x) { nm[x.id] = x.nome || 'Professor'; }); }
    var pend = l.filter(function (x) { return x.estado === 'pendente'; }), ver = l.filter(function (x) { return x.estado === 'verificado'; });
    function item(x, acoes) { return '<div class="cartao" data-v="' + esc(x.id) + '"><b>' + esc(nm[x.professor] || 'Professor') + ' · ' + esc(VINS[x.instrumento] || x.instrumento) + '</b><p class="muted small" style="margin:4px 0">' + esc(VDOC[x.tipo_documento] || x.tipo_documento) + ' · pedido a ' + vdt(x.criado) + (x.apagar_em ? ' · o documento é apagado a ' + vdt(x.apagar_em) : '') + '</p><div class="vp"></div><div class="barra">' + (x.ficheiro ? '<button class="btn g sm" data-ver="1">Ver documento</button>' : '<span class="muted small">Documento já apagado</span>') + acoes + '</div></div>'; }
    c.innerHTML = '<h3>Para verificar (' + pend.length + ')</h3>' + (pend.map(function (x) { return item(x, '<button class="btn sm" data-ap="1">Verificar</button><button class="btn g sm" data-rc="1">Recusar</button>'); }).join('') || '<p class="muted">Nada à espera.</p>') +
      '<h3>Selos ativos (' + ver.length + ')</h3>' + (ver.map(function (x) { return item(x, '<button class="btn g sm" data-rv="1">Retirar selo</button>'); }).join('') || '<p class="muted">Ainda sem selos.</p>') +
      '<p class="muted small">Os documentos são apagados automaticamente 30 dias depois da decisão, quando abres esta página. O professor só pode indicar o nível avançado se tiver o selo.</p>';
    Array.prototype.forEach.call(c.querySelectorAll('[data-v]'), function (b) {
      var x = l.filter(function (y) { return y.id === b.dataset.v; })[0], pl = b.querySelector('.vp');
      var bv = b.querySelector('[data-ver]'); if (bv) bv.onclick = async function () {
        if (pl.firstChild) { pl.innerHTML = ''; return; } pl.textContent = 'A abrir…';
        var q = await sb.storage.from('diplomas').download(x.ficheiro); if (q.error) { pl.textContent = 'Não consegui abrir.'; return; }
        var u = URL.createObjectURL(q.data), t = q.data.type || '';
        pl.innerHTML = /^image\//.test(t) ? '<img src="' + u + '" alt="Documento" style="max-width:100%;border-radius:8px">' : '<iframe src="' + u + '" title="Documento" style="width:100%;height:60vh;border:0;border-radius:8px;background:#fff"></iframe><p class="small"><a target="_blank" rel="noopener" href="' + u + '">Abrir noutro separador</a></p>';
      };
      var ba = b.querySelector('[data-ap]'); if (ba) ba.onclick = async function () { if (!confirm('Confirmas que o documento prova a habilitação de nível avançado?')) return; var q = await sb.rpc('decidir_verificacao', { v: x.id, aprovar: true, mot: null }); if (q.error) toast(q.error.message, true); else { toast('Selo atribuído.'); pgDiplomas(c); } };
      var br = b.querySelector('[data-rc]'); if (br) br.onclick = async function () { var m = prompt('Motivo da recusa (o professor vai ver):', ''); if (m === null) return; var q = await sb.rpc('decidir_verificacao', { v: x.id, aprovar: false, mot: m.trim().slice(0, 500) || null }); if (q.error) toast(q.error.message, true); else { toast('Recusado.'); pgDiplomas(c); } };
      var bk = b.querySelector('[data-rv]'); if (bk) bk.onclick = async function () { var m = prompt('Motivo para retirar o selo:', ''); if (m === null) return; var q = await sb.rpc('revogar_selo', { prof: x.professor, instr: x.instrumento, mot: m.trim().slice(0, 500) || null }); if (q.error) toast(q.error.message, true); else { toast('Selo retirado.'); pgDiplomas(c); } };
    });
  }

  /* ---------- professores ---------- */
  async function pgProf(c) {
    var r = await sb.from('professores').select('*, profiles(nome,instrumento)').order('criado', { ascending: false }).limit(200);
    if (r.error) { c.innerHTML = SQLAV.replace('admin2.sql', 'professores.sql'); return; }
    var ls = r.data || [], fe = 'pendente';
    c.innerHTML = '<div class="barra"><select id="fe"><option value="pendente">Por rever</option><option value="aprovado">Aprovados</option><option value="recusado">Recusados</option><option value="suspenso">Suspensos</option><option value="">Todos</option></select><span class="muted small" id="n"></span></div><div id="pl"></div>';
    function lista() {
      var f = ls.filter(function (p) { return !fe || p.estado === fe; }); $('#n').textContent = f.length + ' candidaturas';
      $('#pl').innerHTML = f.map(function (p) {
        var pr = p.profiles || {};
        return '<div class="cartao"><div class="topo" style="margin-bottom:6px"><h3 style="flex:1">' + esc(pr.nome || '–') + '</h3><span class="pil ' + (p.estado === 'aprovado' ? 'ok' : p.estado === 'pendente' ? 'am' : 'er') + '">' + esc(p.estado) + '</span></div>' +
          '<p class="small muted" style="margin:0 0 8px">' + esc((p.instrumentos || []).join(', ')) + ' · ' + esc((p.niveis || []).join(', ')) + ' · ' + esc((p.modalidade || []).join(', ')) + (p.cidade ? ' · ' + esc(p.cidade) : '') + ' · ' + dat(p.criado) + '</p>' +
          '<p style="white-space:pre-wrap;margin:0 0 8px">' + esc(p.apresentacao) + '</p>' + (p.experiencia ? '<p class="small" style="white-space:pre-wrap;margin:0 0 8px"><b>Experiência:</b> ' + esc(p.experiencia) + '</p>' : '') +
          '<p class="small muted" style="margin:0 0 10px">Contacto: ' + esc(p.contacto) + (p.preco_info ? ' · ' + esc(p.preco_info) : '') + (p.motivo ? ' · Motivo: ' + esc(p.motivo) : '') + '</p>' +
          '<div class="barra" style="margin:0">' + (p.estado !== 'aprovado' ? '<button class="btn sm" data-a="aprovado" data-u="' + esc(p.user_id) + '">Aprovar</button>' : '') + (p.estado !== 'recusado' ? '<button class="btn r sm" data-a="recusado" data-u="' + esc(p.user_id) + '">Recusar</button>' : '') + '<button class="btn r sm" data-rm="' + esc(p.user_id) + '">Remover</button>' + (p.estado === 'aprovado' ? '<button class="btn r sm" data-a="suspenso" data-u="' + esc(p.user_id) + '">Suspender</button>' : '') + '</div></div>';
      }).join('') || '<p class="muted">Nada por aqui.</p>';
      $$('[data-a]', c).forEach(function (b) {
        b.onclick = async function () {
          var est = b.dataset.a, mo = null;
          if (est !== 'aprovado') { mo = prompt('Motivo (o professor vê isto):'); if (!mo) return; }
          var q = await sb.from('professores').update({ estado: est, motivo: mo }).eq('user_id', b.dataset.u);
          if (q.error) { toast(erro(q.error), 1); return; }
          await log('professor_' + est, b.dataset.u, { motivo: mo }); toast('Feito.'); vai();
        };
      });
    }
    $('#fe').onchange = function () { fe = this.value; lista(); }; lista();
    c.onclick = async function (ev) {
      var b = ev.target.closest && ev.target.closest('[data-rm]'); if (!b) return;
      if (!confirm('Remover este professor? Apaga a candidatura, planos, horários, pedidos, avaliações e diplomas dele. A conta de utilizador fica.')) return;
      var q = await sb.rpc('remover_professor', { u: b.dataset.rm }); if (q.error) { toast(erro(q.error), 1); return; }
      await log('professor_removido', b.dataset.rm, {}); toast('Professor removido.'); vai();
    };
  }


  /* ---------- salas de vídeo ---------- */
  async function pgSalas(c) {
    var r = await sb.from('salas').select('*, profiles(nome)').order('criado', { ascending: false }).limit(150);
    if (r.error) { c.innerHTML = SQLAV.replace('admin2.sql', 'salas.sql'); return; }
    var d = await sb.from('sala_denuncias').select('*').eq('tratada', false).order('criado', { ascending: true }).limit(100), ds = d.data || [], ls = r.data || [];
    var nomes = {}; ls.forEach(function (s) { nomes[s.id] = s; });
    var h = '<h2 style="margin:0 0 10px">Denúncias de salas (' + ds.length + ')</h2>' + (ds.map(function (x) {
      var s = nomes[x.sala];
      return '<div class="cartao"><p class="small muted" style="margin:0 0 6px">' + dat(x.criado, 1) + ' · sala: <b>' + esc(s ? s.titulo : x.sala) + '</b>' + (s ? ' (' + esc((s.profiles || {}).nome || '') + ', ' + esc(s.estado) + ')' : '') + '</p><p style="margin:0 0 10px">' + esc(x.motivo) + '</p><div class="barra" style="margin:0">' + (s ? '<button class="btn r sm" data-e="oculta" data-s="' + esc(s.id) + '" data-d="' + x.id + '">Ocultar e encerrar sala</button>' : '') + '<button class="btn g sm" data-t="' + x.id + '">Marcar como tratada</button></div></div>';
    }).join('') || '<p class="muted">Nenhuma denúncia por tratar.</p>');
    h += '<h2 style="margin:18px 0 10px">Salas recentes</h2><div class="tabw"><table class="tab"><thead><tr><th>Título</th><th>Tipo</th><th>Criada por</th><th>Início</th><th>Estado</th><th></th></tr></thead><tbody>' + (ls.map(function (s) {
      return '<tr><td>' + esc(s.titulo) + '</td><td>' + esc(s.tipo) + '</td><td>' + esc((s.profiles || {}).nome || '') + '</td><td>' + dat(s.inicio, 1) + '</td><td><span class="pil ' + (s.estado === 'aberta' ? 'ok' : 'er') + '">' + esc(s.estado) + '</span></td><td>' + (s.estado === 'aberta' ? '<button class="btn r sm" data-e="oculta" data-s="' + esc(s.id) + '">Ocultar</button>' : '') + '</td></tr>';
    }).join('') || '<tr><td colspan="6" class="muted">Ainda sem salas.</td></tr>') + '</tbody></table></div>';
    c.innerHTML = h;
    $$('[data-e]', c).forEach(function (b) { b.onclick = async function () { if (!confirm('Ocultar e encerrar esta sala?')) return; var q = await sb.from('salas').update({ estado: 'oculta' }).eq('id', b.dataset.s); if (q.error) { toast(erro(q.error), 1); return; } if (b.dataset.d) await sb.from('sala_denuncias').update({ tratada: true }).eq('id', +b.dataset.d); await log('ocultar_sala', b.dataset.s); toast('Sala ocultada.'); vai(); }; });
    $$('[data-t]', c).forEach(function (b) { b.onclick = async function () { await sb.from('sala_denuncias').update({ tratada: true }).eq('id', +b.dataset.t); await log('tratar_denuncia_sala', b.dataset.t); vai(); }; });
  }

  /* ---------- planos ---------- */
  async function pgPlanos(c) {
    var ps = await planos(true); $('#ac').innerHTML = '<button class="btn sm" id="np">Novo plano</button>'; $('#np').onclick = function () { formPlano(null); };
    if (E.planosErro) { c.innerHTML = SQLAV; return; }
    c.innerHTML = '<p class="muted small">Define aqui o que vais oferecer. Um plano só fica visível ao público quando estiver <b>ativo</b>, e a parte de pagamentos só aparece na aplicação quando ligares a opção em Definições. Enquanto isso, nada de pago é mostrado.</p>' +
      (ps.length ? '<div class="tabw"><table class="tab"><thead><tr><th>Plano</th><th>Mensal</th><th>Anual</th><th>Estado</th><th></th></tr></thead><tbody>' + ps.map(function (p) { return '<tr><td><b>' + esc(p.nome) + '</b><br><span class="small muted">' + esc(p.id) + '</span></td><td>' + euro(p.preco_mensal) + '</td><td>' + euro(p.preco_anual) + '</td><td>' + (p.ativo ? '<span class="pil ok">ativo</span>' : '<span class="pil">rascunho</span>') + (p.destaque ? ' <span class="pil am">destaque</span>' : '') + '</td><td><button class="btn g sm" data-e="' + esc(p.id) + '">Editar</button></td></tr>'; }).join('') + '</tbody></table></div>' : '<div class="cartao muted">Ainda não há planos. Carrega em "Novo plano".</div>');
    $$('[data-e]', c).forEach(function (b) { b.onclick = function () { formPlano(ps.filter(function (p) { return p.id === b.dataset.e; })[0]); }; });
  }
  function formPlano(p) {
    var nov = !p; p = p || { ativo: false, destaque: false, ordem: 0, funcionalidades: [] };
    var g = gaveta('<h2>' + (nov ? 'Novo plano' : 'Editar plano') + '</h2><label>Identificador (letras minúsculas, números e -)</label><input id="pi" value="' + esc(p.id || '') + '"' + (nov ? '' : ' disabled') + ' maxlength="30"><label>Nome</label><input id="pn" value="' + esc(p.nome || '') + '" maxlength="60"><label>Descrição</label><textarea id="pd">' + esc(p.descricao || '') + '</textarea>' +
      '<div class="grid2"><div><label>Preço mensal (€)</label><input id="pm" type="number" min="0" step="0.01" value="' + (p.preco_mensal != null ? p.preco_mensal / 100 : '') + '"></div><div><label>Preço anual (€)</label><input id="pa" type="number" min="0" step="0.01" value="' + (p.preco_anual != null ? p.preco_anual / 100 : '') + '"></div></div>' +
      '<label>O que inclui (uma linha por item)</label><textarea id="pf">' + esc((p.funcionalidades || []).join('\n')) + '</textarea><label>Ligação de pagamento mensal (https://…)</label><input id="plm" value="' + esc(p.link_mensal || '') + '"><label>Ligação de pagamento anual (https://…)</label><input id="pla" value="' + esc(p.link_anual || '') + '"><label>Ordem</label><input id="po" type="number" value="' + (p.ordem || 0) + '">' +
      '<div class="cx"><input type="checkbox" id="pat"' + (p.ativo ? ' checked' : '') + '><label for="pat" style="margin:0;color:var(--ink)">Ativo (visível ao público)</label></div><div class="cx"><input type="checkbox" id="pde"' + (p.destaque ? ' checked' : '') + '><label for="pde" style="margin:0;color:var(--ink)">Plano em destaque</label></div>' +
      '<div class="barra" style="margin-top:12px"><button class="btn" id="gu">Guardar</button>' + (nov ? '' : '<button class="btn r" id="gx">Apagar</button>') + '</div>');
    function cent(v) { return v === '' ? null : Math.round(parseFloat(v) * 100); }
    $('#gu', g).onclick = async function () {
      var o = { nome: $('#pn', g).value.trim(), descricao: $('#pd', g).value.trim() || null, preco_mensal: cent($('#pm', g).value), preco_anual: cent($('#pa', g).value), funcionalidades: $('#pf', g).value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean), link_mensal: $('#plm', g).value.trim() || null, link_anual: $('#pla', g).value.trim() || null, ordem: +$('#po', g).value || 0, ativo: $('#pat', g).checked, destaque: $('#pde', g).checked };
      if (!o.nome) { toast('Falta o nome.', 1); return; }
      var r = nov ? await sb.from('planos').insert(Object.assign({ id: $('#pi', g).value.trim() }, o)) : await sb.from('planos').update(o).eq('id', p.id);
      if (r.error) { toast(erro(r.error), 1); return; } await log(nov ? 'criar_plano' : 'editar_plano', nov ? $('#pi', g).value : p.id); toast('Guardado.'); g.remove(); vai();
    };
    var x = $('#gx', g); if (x) x.onclick = async function () { if (!confirm('Apagar este plano?')) return; var r = await sb.from('planos').delete().eq('id', p.id); if (r.error) { toast('Não dá para apagar: tem subscrições. Desativa-o.', 1); return; } await log('apagar_plano', p.id); g.remove(); vai(); };
  }

  /* ---------- subscrições ---------- */
  async function pgSubs(c) {
    await utilizadores(); await planos(true);
    var r = await sb.from('subscricoes').select('*').order('inicio', { ascending: false }).limit(300); if (r.error) { c.innerHTML = SQLAV; return; }
    var ls = r.data || [], fe = '';
    c.innerHTML = '<div class="barra"><select id="fe"><option value="">Todas</option><option>ativa</option><option>cancelada</option><option>expirada</option></select><span class="muted small" id="n"></span></div><div class="tabw"><table class="tab"><thead><tr><th>Utilizador</th><th>Plano</th><th>Período</th><th>Estado</th><th>Início</th><th>Fim</th><th></th></tr></thead><tbody id="tb"></tbody></table></div>';
    function lista() {
      var f = ls.filter(function (s) { return !fe || s.estado === fe; }); $('#n').textContent = f.length + ' subscrições';
      $('#tb').innerHTML = f.map(function (s) { return '<tr><td>' + esc(mail(s.user_id)) + '</td><td>' + esc(s.plano) + '</td><td>' + esc(s.periodo) + '</td><td><span class="pil ' + (s.estado === 'ativa' ? 'ok' : '') + '">' + esc(s.estado) + '</span></td><td>' + dat(s.inicio) + '</td><td>' + dat(s.fim) + '</td><td><button class="btn g sm" data-r="' + s.id + '">' + (s.estado === 'ativa' ? 'Cancelar' : 'Reativar') + '</button></td></tr>'; }).join('') || '<tr><td colspan="7" class="muted">Sem subscrições.</td></tr>';
      $$('[data-r]', c).forEach(function (b) { b.onclick = async function () { var s = ls.filter(function (x) { return x.id === +b.dataset.r; })[0], at = s.estado === 'ativa'; var q = await sb.from('subscricoes').update({ estado: at ? 'cancelada' : 'ativa', fim: at ? new Date().toISOString() : null }).eq('id', s.id); if (q.error) { toast(erro(q.error), 1); return; } await log(at ? 'cancelar_sub' : 'reativar_sub', s.id); vai(); }; });
    }
    $('#fe').onchange = function () { fe = this.value; lista(); }; lista();
    $('#ac').innerHTML = '<span class="muted small">Para dar um plano, abre o utilizador em Utilizadores.</span>';
  }

  /* ---------- pagamentos ---------- */
  async function pgPag(c) {
    await utilizadores(); var r = await sb.from('pagamentos').select('*').order('data', { ascending: false }).limit(500); if (r.error) { c.innerHTML = SQLAV; return; }
    var ls = r.data || [], porMes = {}; ls.forEach(function (p) { var k = new Date(p.data).toISOString().slice(0, 7); porMes[k] = (porMes[k] || 0) + p.valor; });
    var meses = []; for (var i = 11; i >= 0; i--) { var dd = new Date(); dd.setDate(1); dd.setMonth(dd.getMonth() - i); meses.push(dd.toISOString().slice(0, 7)); }
    var mx = Math.max.apply(null, meses.map(function (m) { return Math.abs(porMes[m] || 0); }).concat([1])), w = 600, hh = 130, bw = w / 12;
    $('#ac').innerHTML = '<button class="btn sm" id="np">Registar pagamento</button> <button class="btn g sm" id="exp">Exportar CSV</button>';
    $('#exp').onclick = function () { csv('pagamentos.csv', [['data', 'utilizador', 'valor_eur', 'metodo', 'nota']].concat(ls.map(function (p) { return [p.data, mail(p.user_id), (p.valor / 100).toFixed(2), p.metodo || '', p.nota || '']; }))); log('exportar_pagamentos'); };
    c.innerHTML = '<div class="cartao"><h3>Receita por mês (últimos 12)</h3><svg class="svgb" viewBox="0 0 ' + w + ' ' + (hh + 30) + '">' + meses.map(function (m, i) { var v = porMes[m] || 0, bh = Math.abs(v) / mx * hh; return '<rect x="' + (i * bw + 4) + '" y="' + (hh - bh) + '" width="' + (bw - 8) + '" height="' + Math.max(bh, 1) + '" rx="3" fill="' + (v < 0 ? '#E4572E' : '#D9A93F') + '"><title>' + m + ': ' + euro(v) + '</title></rect><text x="' + (i * bw + bw / 2) + '" y="' + (hh + 16) + '" text-anchor="middle" font-size="10" fill="#B8A57A">' + m.slice(5) + '</text>'; }).join('') + '</svg></div>' +
      '<div class="tabw"><table class="tab"><thead><tr><th>Data</th><th>Utilizador</th><th>Valor</th><th>Método</th><th>Nota</th></tr></thead><tbody>' + (ls.map(function (p) { return '<tr><td>' + dat(p.data) + '</td><td>' + esc(mail(p.user_id)) + '</td><td>' + euro(p.valor) + '</td><td>' + esc(p.metodo || '') + '</td><td>' + esc(p.nota || '') + '</td></tr>'; }).join('') || '<tr><td colspan="5" class="muted">Ainda sem pagamentos registados.</td></tr>') + '</tbody></table></div><p class="muted small">Os pagamentos são registados à mão aqui (ou ligados a um serviço de pagamentos mais tarde). Este valor serve para acompanhar as contas, não substitui a contabilidade.</p>';
    $('#np').onclick = function () {
      var g = gaveta('<h2>Registar pagamento</h2><label>Utilizador (email, opcional)</label><input id="gu" list="lu" placeholder="email@…"><datalist id="lu">' + (E.users || []).map(function (u) { return '<option value="' + esc(u.email) + '">'; }).join('') + '</datalist><label>Valor em € (negativo = reembolso)</label><input id="gv" type="number" step="0.01"><label>Método</label><select id="gm"><option>MB Way</option><option>Multibanco</option><option>PayPal</option><option>Cartão (Stripe)</option><option>Transferência</option><option>Outro</option></select><label>Data</label><input id="gd" type="date" value="' + new Date().toISOString().slice(0, 10) + '"><label>Nota</label><input id="gn" maxlength="200"><div style="margin-top:12px"><button class="btn" id="gs">Guardar</button></div>');
      $('#gs', g).onclick = async function () { var em = $('#gu', g).value.trim().toLowerCase(), u = (E.users || []).filter(function (x) { return (x.email || '').toLowerCase() === em; })[0], v = Math.round(parseFloat($('#gv', g).value) * 100); if (!v) { toast('Falta o valor.', 1); return; } if (em && !u) { toast('Esse email não existe.', 1); return; } var q = await sb.from('pagamentos').insert({ user_id: u ? u.id : null, valor: v, metodo: $('#gm', g).value, nota: $('#gn', g).value || null, data: new Date($('#gd', g).value + 'T12:00:00').toISOString() }); if (q.error) { toast(erro(q.error), 1); return; } await log('registar_pagamento', u ? u.id : null, { valor: v }); g.remove(); vai(); };
    };
  }

  /* ---------- anúncios ---------- */
  async function pgAnuncios(c) {
    var r = await sb.from('anuncios').select('*').order('criado', { ascending: false }).limit(100); if (r.error) { c.innerHTML = SQLAV; return; }
    $('#ac').innerHTML = '<button class="btn sm" id="na">Novo anúncio</button>';
    var ls = r.data || [];
    c.innerHTML = '<p class="muted small">O anúncio ativo aparece como faixa no topo da aplicação (as pessoas podem fechá-lo).</p><div class="tabw"><table class="tab"><thead><tr><th>Texto</th><th>Tipo</th><th>De</th><th>Até</th><th>Estado</th><th></th></tr></thead><tbody>' + (ls.map(function (a) { return '<tr><td>' + esc(a.texto) + '</td><td>' + esc(a.tipo) + '</td><td>' + dat(a.de) + '</td><td>' + dat(a.ate) + '</td><td><span class="pil ' + (a.ativo ? 'ok' : '') + '">' + (a.ativo ? 'ativo' : 'desligado') + '</span></td><td><button class="btn g sm" data-t="' + a.id + '">' + (a.ativo ? 'Desligar' : 'Ligar') + '</button> <button class="btn r sm" data-x="' + a.id + '">Apagar</button></td></tr>'; }).join('') || '<tr><td colspan="6" class="muted">Sem anúncios.</td></tr>') + '</tbody></table></div>';
    $$('[data-t]', c).forEach(function (b) { b.onclick = async function () { var a = ls.filter(function (x) { return x.id === +b.dataset.t; })[0]; await sb.from('anuncios').update({ ativo: !a.ativo }).eq('id', a.id); await log('anuncio_estado', a.id); vai(); }; });
    $$('[data-x]', c).forEach(function (b) { b.onclick = async function () { if (!confirm('Apagar este anúncio?')) return; await sb.from('anuncios').delete().eq('id', +b.dataset.x); await log('apagar_anuncio', b.dataset.x); vai(); }; });
    $('#na').onclick = function () {
      var g = gaveta('<h2>Novo anúncio</h2><label>Texto (máx. 300)</label><textarea id="at" maxlength="300"></textarea><label>Tipo</label><select id="ty"><option value="info">Informação</option><option value="novidade">Novidade</option><option value="aviso">Aviso</option></select><label>Mostrar até (opcional)</label><input type="date" id="ad"><div style="margin-top:12px"><button class="btn" id="as">Publicar</button></div>');
      $('#as', g).onclick = async function () { var t = $('#at', g).value.trim(); if (!t) { toast('Falta o texto.', 1); return; } var d = $('#ad', g).value, q = await sb.from('anuncios').insert({ texto: t, tipo: $('#ty', g).value, ate: d ? new Date(d + 'T23:59:59').toISOString() : null }); if (q.error) { toast(erro(q.error), 1); return; } await log('criar_anuncio'); g.remove(); vai(); };
    };
  }

  /* ---------- definições ---------- */
  async function pgDef(c) {
    var r = await sb.from('config_site').select('*'); if (r.error) { c.innerHTML = SQLAV; return; }
    var cf = {}; (r.data || []).forEach(function (x) { cf[x.chave] = x.valor; });
    var man = cf.manutencao || { ativo: false, mensagem: '' };
    c.innerHTML = '<div class="cartao"><h3>Modo de manutenção</h3><p class="muted small">Quando ligado, as pessoas veem a mensagem em vez da aplicação (tu continuas a poder entrar aqui).</p><div class="cx"><input type="checkbox" id="mt"' + (man.ativo ? ' checked' : '') + '><label for="mt" style="margin:0;color:var(--ink)">Ligar modo de manutenção</label></div><label>Mensagem</label><input id="mm2" maxlength="200" value="' + esc(man.mensagem || '') + '"><div style="margin-top:12px"><button class="btn" id="sm">Guardar</button></div></div>' +
      '<div class="cartao"><h3>Pagamentos</h3><p class="muted small">Enquanto estiver desligado, nada de pago é mostrado na aplicação. Liga só quando tiveres planos ativos, ligações de pagamento e a parte legal (termos, reembolsos, IVA) prontas.</p><div class="cx"><input type="checkbox" id="pv"' + (cf.pagamentos_visiveis === true ? ' checked' : '') + '><label for="pv" style="margin:0;color:var(--ink)">Mostrar planos pagos na aplicação</label></div><div style="margin-top:12px"><button class="btn" id="sp">Guardar</button></div></div>';
    async function grava(k, v) { var q = await sb.from('config_site').upsert({ chave: k, valor: v, atualizado: new Date().toISOString() }); if (q.error) { toast(erro(q.error), 1); return; } await log('definicao', k, { valor: v }); toast('Guardado.'); }
    $('#sm').onclick = function () { grava('manutencao', { ativo: $('#mt').checked, mensagem: $('#mm2').value.trim() }); };
    $('#sp').onclick = function () { grava('pagamentos_visiveis', $('#pv').checked); };
  }

  /* ---------- auditoria ---------- */
  async function pgAud(c) {
    await utilizadores(); var r = await sb.from('auditoria').select('*').order('criado', { ascending: false }).limit(200); if (r.error) { c.innerHTML = SQLAV; return; }
    var AS = []; try { AS = await (await fetch('../data/auditorias.json?v=' + Date.now())).json(); } catch (e) {}
    var hAS = '<h3>Auditorias do site</h3>' + (AS.map(function (a) { return '<div class="cartao"><b>' + esc(a.t) + '</b> <span class="muted small">' + esc(a.d) + ' · ' + esc(a.v) + '</span><p class="small"><b>Feito:</b></p><ul class="small">' + a.ok.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p class="small"><b>Por fazer:</b></p><ul class="small">' + a.pend.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }).join('') || '<p class="muted small">Sem auditorias registadas.</p>') + '<h3>Ações de administração</h3>';
    c.innerHTML = hAS + '<p class="muted small">As últimas 200 ações de administração. Não se pode apagar nem alterar este registo.</p><div class="tabw"><table class="tab"><thead><tr><th>Quando</th><th>Quem</th><th>Ação</th><th>Alvo</th><th>Detalhe</th></tr></thead><tbody>' + ((r.data || []).map(function (a) { return '<tr><td>' + dat(a.criado, 1) + '</td><td>' + esc(mail(a.admin)) + '</td><td>' + esc(a.acao) + '</td><td class="small">' + esc(a.alvo || '') + '</td><td class="small muted">' + esc(a.detalhe ? JSON.stringify(a.detalhe) : '') + '</td></tr>'; }).join('') || '<tr><td colspan="5" class="muted">Ainda sem ações.</td></tr>') + '</tbody></table></div>';
  }

  /* ---------- segurança ---------- */
  async function pgSeg(c) {
    var f = await sb.auth.mfa.listFactors(), fat = f.data && f.data.totp && f.data.totp.filter(function (x) { return x.status === 'verified'; })[0];
    c.innerHTML = '<div class="cartao"><h3>Segundo fator (recomendado)</h3><p class="muted small">Com o segundo fator, mesmo que alguém descubra a palavra-passe não entra sem o código da tua aplicação de autenticação (Google Authenticator, Microsoft Authenticator, Authy…).</p>' +
      (fat ? '<p><span class="pil ok">Ativo</span></p><button class="btn r sm" id="d2">Desativar</button>' : '<button class="btn" id="a2">Ativar segundo fator</button><div id="q2"></div>') + '</div>' +
      '<div class="cartao"><h3>Sessão</h3><p class="muted small">Conta: ' + esc(E.email) + '</p><button class="btn g sm" id="gl">Terminar sessão em todos os dispositivos</button></div>';
    $('#gl').onclick = async function () { await sb.auth.signOut({ scope: 'global' }); ecraLogin(); };
    var a = $('#a2'); if (a) a.onclick = async function () {
      var en = await sb.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Administração ' + new Date().toLocaleDateString('pt-PT') }); if (en.error) { toast(erro(en.error), 1); return; }
      $('#q2').innerHTML = '<p class="small">1. Lê este código QR com a aplicação de autenticação.</p><div style="background:#fff;padding:10px;display:inline-block;border-radius:10px"><img alt="Código QR" width="180" height="180" src="' + en.data.totp.qr_code + '"></div><p class="small muted">Ou escreve esta chave à mão: <code>' + esc(en.data.totp.secret) + '</code></p><label>2. Escreve o código de 6 números</label><input id="c2" inputmode="numeric" maxlength="6"><div style="margin-top:10px"><button class="btn" id="v2">Confirmar</button></div>';
      $('#v2').onclick = async function () { var ch = await sb.auth.mfa.challenge({ factorId: en.data.id }); var v = await sb.auth.mfa.verify({ factorId: en.data.id, challengeId: ch.data && ch.data.id, code: $('#c2').value.trim() }); if (v.error) { toast('Código errado.', 1); return; } await log('ativar_2fa'); toast('Segundo fator ativado.'); vai(); };
    };
    var d = $('#d2'); if (d) d.onclick = async function () { if (!confirm('Desativar o segundo fator?')) return; var q = await sb.auth.mfa.unenroll({ factorId: fat.id }); if (q.error) { toast(erro(q.error), 1); return; } await log('desativar_2fa'); vai(); };
  }

  /* ---------- sistema ---------- */
  async function pgSis(c) {
    var T = ['profiles', 'progresso', 'topicos', 'respostas', 'composicoes', 'denuncias', 'planos', 'subscricoes', 'pagamentos', 'anuncios', 'config_site', 'auditoria', 'salas'], h = '<div class="cartao"><h3>Base de dados</h3><table class="tab"><tbody>';
    for (var i = 0; i < T.length; i++) { var r = await sb.from(T[i]).select('*', { count: 'exact', head: true }); h += '<tr><td>' + T[i] + '</td><td>' + (r.error ? '<span class="pil er">falta</span>' : '<span class="pil ok">ok</span> ' + (r.count == null ? '' : r.count + ' linhas')) + '</td></tr>'; }
    h += '</tbody></table><p class="muted small">Se alguma estiver "em falta", corre <code>supabase/schema.sql</code>, <code>supabase/admin.sql</code> e <code>supabase/admin2.sql</code> no SQL Editor.</p></div>' +
      '<div class="cartao"><h3>Ligações</h3><div class="barra"><a class="btn g sm" target="_blank" rel="noopener noreferrer" href="https://supabase.com/dashboard/project/nddhbdbbtroiincgvcea">Base de dados</a><a class="btn g sm" target="_blank" rel="noopener noreferrer" href="https://dash.cloudflare.com">Domínio e email</a><a class="btn g sm" target="_blank" rel="noopener noreferrer" href="https://github.com/coragemherminio-ship-it/notas-de-ouro">Código</a><a class="btn g sm" target="_blank" rel="noopener noreferrer" href="../">Abrir o site</a></div></div>';
    c.innerHTML = h;
  }

  arranca();
})();

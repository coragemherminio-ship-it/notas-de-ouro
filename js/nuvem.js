/* Contas e dados na nuvem (Supabase). Cada pessoa só acede ao que é seu. */
(function () {
  'use strict';
  var URL_ = 'https://nddhbdbbtroiincgvcea.supabase.co', KEY = 'sb_publishable_V3dmEnP2Ns8suBSA357o-g_n4JxJlNs';
  var ST = window.Store;
  var sb = (window.supabase && window.supabase.createClient) ? window.supabase.createClient(URL_, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;
  var N = { sb: sb, sessao: null, perfil: null, pronto: false, ouvintes: [] };
  N.espera = new Promise(function (res) { N._res = res; });
  function avisa() { N.ouvintes.forEach(function (f) { try { f(); } catch (e) {} }); }
  N.aoMudar = function (f) { N.ouvintes.push(f); };
  N.dentro = function () { return !!(N.sessao && N.sessao.user); };
  N.uid = function () { return N.dentro() ? N.sessao.user.id : null; };
  N.mod = function () { return !!(N.perfil && (N.perfil.papel === 'moderador' || N.perfil.papel === 'admin')); };
  N.msg = function (e) {
    var m = (e && e.message) || String(e || ''), l = m.toLowerCase();
    if (l.indexOf('invalid login') >= 0) return 'Email ou palavra-passe errados.';
    if (l.indexOf('already registered') >= 0 || l.indexOf('already been registered') >= 0) return 'Já existe uma conta com este email.';
    if (l.indexOf('email not confirmed') >= 0) return 'Falta confirmar o email. Abre a mensagem que enviámos.';
    if (l.indexOf('rate limit') >= 0 || l.indexOf('too many') >= 0) return 'Muitas tentativas. Espera um pouco e tenta outra vez.';
    if (l.indexOf('password') >= 0 && l.indexOf('characters') >= 0) return 'A palavra-passe tem de ter pelo menos 8 caracteres.';
    if (l.indexOf('fetch') >= 0 || l.indexOf('network') >= 0) return 'Sem ligação à internet.';
    return 'Não foi possível. ' + m;
  };

  async function carregarPerfil() {
    if (!N.dentro()) { N.perfil = null; return; }
    var r = await sb.from('profiles').select('*').eq('id', N.uid()).maybeSingle();
    N.perfil = r.data || null;
  }

  // ---- progresso (lições, músicas, minutos) ----
  function localDoUtilizador() {
    var id = 'nuvem-' + N.uid(), ps = ST.perfis(), p = null;
    for (var i = 0; i < ps.length; i++) if (ps[i].id === id) p = ps[i];
    if (!p) {
      p = { id: id, nome: (N.perfil && N.perfil.nome) || 'Eu', inst: (N.perfil && /^(saxofone|piano|viola|guitarra|bateria)$/.test(N.perfil.instrumento)) ? N.perfil.instrumento : 'violino', sax: 'tenor', nivel: 1, feitas: {}, musicas: {}, pratica: {}, treino: {}, criado: ST.hoje() };
      ps.push(p);
    }
    if (N.perfil) p.nome = N.perfil.nome;
    return p;
  }
  var tmr = null, aSincronizar = false;
  function dadosDe(p) { return { feitas: p.feitas, musicas: p.musicas, pratica: p.pratica, treino: p.treino, certs: p.certs || {} }; }
  async function empurrar() {
    if (!N.dentro()) return;
    var p = ST.atual(); if (!p || p.id !== 'nuvem-' + N.uid()) return;
    await sb.from('progresso').upsert({ user_id: N.uid(), dados: dadosDe(p), atualizado: new Date().toISOString() });
  }
  async function sincronizar() {
    if (!N.dentro() || aSincronizar) return;
    aSincronizar = true;
    try {
      var p = localDoUtilizador();
      var r = await sb.from('progresso').select('dados').eq('user_id', N.uid()).maybeSingle();
      var c = (r.data && r.data.dados) || {};
      p.certs = p.certs || {};
      ['feitas', 'musicas', 'certs'].forEach(function (k) { var o = c[k] || {}; for (var x in o) if (!p[k][x]) p[k][x] = o[x]; });
      var pr = c.pratica || {}; for (var d in pr) p.pratica[d] = Math.max(p.pratica[d] || 0, pr[d]);
      var tr = c.treino || {}; for (var t in tr) { var a = p.treino[t] || { ok: 0, total: 0 }; p.treino[t] = { ok: Math.max(a.ok, tr[t].ok || 0), total: Math.max(a.total, tr[t].total || 0) }; }
      ST.aoGuardar = null; ST.escolher(p.id); ST.guardar();
      await empurrar();
    } catch (e) {} finally { ST.aoGuardar = agendar; aSincronizar = false; }
    avisa();
  }
  function agendar() { if (!N.dentro()) return; clearTimeout(tmr); tmr = setTimeout(function () { empurrar().catch(function () {}); }, 1500); }
  ST.aoGuardar = agendar;

  // ---- contas ----
  N.registar = async function (email, senha, nome, instrumento) {
    var r = await sb.auth.signUp({ email: email, password: senha, options: { data: { nome: nome, instrumento: instrumento }, emailRedirectTo: location.origin + '/' } });
    if (r.error) throw r.error;
    return { precisaConfirmar: !r.data.session };
  };
  N.entrar = async function (email, senha) { var r = await sb.auth.signInWithPassword({ email: email, password: senha }); if (r.error) throw r.error; if (r.data && r.data.session) { N.sessao = r.data.session; try { await carregarPerfil(); } catch (e) {} avisa(); } };
  N.sair = async function () { await sb.auth.signOut(); };
  N.recuperar = async function (email) { var r = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/' }); if (r.error) throw r.error; };
  N.novaSenha = async function (senha) { var r = await sb.auth.updateUser({ password: senha }); if (r.error) throw r.error; };
  N.atualizarPerfil = async function (campos) { var r = await sb.from('profiles').update(campos).eq('id', N.uid()); if (r.error) throw r.error; await carregarPerfil(); avisa(); };
  N.subirAvatar = async function (blob) {
    var path = N.uid() + '/avatar-' + Date.now() + '.jpg';
    var up = await sb.storage.from('avatares').upload(path, blob, { contentType: 'image/jpeg', upsert: true });
    if (up.error) throw up.error;
    var antigo = N.perfil && N.perfil.avatar;
    var r = await sb.from('profiles').update({ avatar: path }).eq('id', N.uid());
    if (r.error) throw r.error;
    if (antigo && antigo !== path) { sb.storage.from('avatares').remove([antigo]); }
    await carregarPerfil(); avisa();
  };
  N.tirarAvatar = async function () {
    var antigo = N.perfil && N.perfil.avatar;
    var r = await sb.from('profiles').update({ avatar: null }).eq('id', N.uid());
    if (r.error) throw r.error;
    if (antigo) sb.storage.from('avatares').remove([antigo]);
    await carregarPerfil(); avisa();
  };
  async function limpaPasta(b, pre, nivel) {
    var l = await sb.storage.from(b).list(pre, { limit: 1000 }); if (l.error || !l.data) return;
    var ficheiros = [];
    for (var i = 0; i < l.data.length; i++) { var x = l.data[i]; if (x.id) ficheiros.push(pre + '/' + x.name); else if (nivel < 3) await limpaPasta(b, pre + '/' + x.name, nivel + 1); }
    if (ficheiros.length) await sb.storage.from(b).remove(ficheiros);
  }
  N.apagarConta = async function () { var u = N.uid(); for (var bk of ['avatares', 'imagens', 'correio', 'entregas', 'material', 'diplomas']) { try { await limpaPasta(bk, u, 0); } catch (e) {} } var r = await sb.rpc('apagar_conta'); if (r.error) throw r.error; await sb.auth.signOut(); };
  N.meusDados = async function () {
    var u = N.uid(), o = { exportado_em: new Date().toISOString(), email: N.sessao.user.email };
    var q = await Promise.all([
      sb.from('profiles').select('*').eq('id', u), sb.from('progresso').select('*').eq('user_id', u),
      sb.from('topicos').select('*').eq('autor', u), sb.from('respostas').select('*').eq('autor', u),
      sb.from('composicoes').select('*').eq('autor', u), sb.from('denuncias').select('tipo,item,motivo,criado').eq('autor', u)]);
    ['perfil', 'progresso', 'topicos', 'respostas', 'composicoes', 'denuncias'].forEach(function (k, i) { o[k] = q[i].data || []; });
    var ou = function (a, b) { return a + '.eq.' + u + ',' + b + '.eq.' + u; };
    var ex = [['mensagens', sb.from('mensagens').select('*').or(ou('de', 'para'))], ['paginas_e_redes', sb.from('perfil_links').select('*').eq('dono', u)], ['planos_de_aulas', sb.from('planos_aulas').select('*').eq('professor', u)], ['pedidos_de_aulas', sb.from('pedidos_aulas').select('*').or(ou('aluno', 'professor'))], ['horarios_de_aulas', sb.from('horarios_aulas').select('*').eq('professor', u)], ['avaliacoes_de_professores', sb.from('avaliacoes_prof').select('*').or(ou('aluno', 'professor'))], ['formas_de_pagamento', sb.from('prof_pagamentos').select('*').eq('professor', u)], ['verificacoes_de_habilitacao', sb.from('prof_verificacoes').select('instrumento,tipo_documento,estado,motivo,criado,verificado_em').eq('professor', u)], ['candidatura_a_professor', sb.from('professores').select('*').eq('user_id', u)], ['material_privado', sb.from('material').select('*').eq('dono', u)], ['turmas_como_professor', sb.from('turmas').select('*').eq('professor', u)], ['turmas_como_aluno', sb.from('turma_alunos').select('*').eq('aluno', u)], ['entregas', sb.from('entregas').select('*').eq('aluno', u)], ['bloqueios', sb.from('bloqueios').select('*').eq('de', u)]];
    var rr = await Promise.all(ex.map(function (e) { return Promise.resolve(e[1]).then(function (r) { return r; }, function () { return {}; }); }));
    ex.forEach(function (e, i) { o[e[0]] = (rr[i] && rr[i].data) || []; });
    return o;
  };

  N.iniciar = async function () {
    if (!sb) { N.pronto = true; N._res(); avisa(); return; }
    try { var r = await sb.auth.getSession(); N.sessao = r.data.session; if (N.dentro()) { var aal = await sb.auth.mfa.getAuthenticatorAssuranceLevel(); if (aal.data && aal.data.nextLevel === 'aal2' && aal.data.currentLevel !== 'aal2') { await sb.auth.signOut({ scope: 'local' }); N.sessao = null; } else await carregarPerfil(); } } catch (e) {}
    N.pronto = true; N._res();
    sb.auth.onAuthStateChange(function (ev, s) {
      setTimeout(async function () {
        N.sessao = s;
        if (ev === 'PASSWORD_RECOVERY') { location.hash = '#nova-senha'; }
        if (s) { await carregarPerfil(); avisa(); sincronizar(); } else { N.perfil = null; avisa(); }
      }, 0);
    });
    if (N.dentro()) sincronizar(); else avisa();
  };
  window.Nuvem = N;
})();

/* Professores: lista, perfil, candidatura. A aprovação é feita na página de administração. */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem, view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  var INS = { violino: 'Violino', saxofone: 'Saxofone', piano: 'Piano', viola: 'Viola', guitarra: 'Guitarra portuguesa', bateria: 'Bateria', teoria: 'Teoria e solfejo' }, NIV = { iniciante: 'Iniciante', intermedio: 'Intermédio', avancado: 'Avançado' }, MOD = { online: 'Online', presencial: 'Presencial' };
  function aviso(el, t, ok) { if (!el) return; el.hidden = false; el.className = ok ? 'fb' : 'note-err'; el.textContent = t; }
  function etiq(lista, mapa) { return (lista || []).map(function (k) { return '<span class="pil">' + esc(mapa[k] || k) + '</span>'; }).join(' '); }
  function precisa(msg) { return '<div class="tip">' + msg + ' <a href="#entrar">Entra ou cria conta</a>.</div>'; }
  function contactoLink(c) {
    c = String(c || '').trim();
    if (/^https:\/\//i.test(c)) return '<a class="btn full" href="' + esc(c) + '" target="_blank" rel="noopener noreferrer">Abrir contacto</a>';
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c)) return '<a class="btn full" href="mailto:' + esc(c) + '">Enviar email</a><p class="small muted">' + esc(c) + '</p>';
    return '<p><b>' + esc(c) + '</b></p>';
  }
  var AVISO = '<div class="tip small">A Saxovyon apresenta professores que se inscreveram e foram aceites, mas não organiza nem garante as aulas, nem recebe pagamentos. Combina tudo diretamente com o professor. Menores devem ter sempre um adulto responsável. Nunca partilhes dados bancários nem palavras-passe.</div>';

  async function pgLista() {
    await N.espera;
    var topo = '<div class="stack"><a class="back" href="#learn">‹ Aprender</a><div><span class="kicker">Comunidade</span><h1>Professores</h1><p class="muted">Professores de piano, violino, bateria, saxofone, viola e guitarra portuguesa que querem ajudar quem está a aprender.</p></div>';
    if (!N.sb) { view.innerHTML = topo + '<div class="note-err">Serviço indisponível agora.</div></div>'; return; }
    if (!N.dentro()) { view.innerHTML = topo + precisa('Para ver os professores') + '<a class="btn full" href="#ser-professor">Quero ser professor</a></div>'; return; }
    view.innerHTML = topo + '<p class="muted">A carregar…</p></div>';
    var r = await N.sb.from('professores').select('*, profiles(nome,avatar,instrumento)').eq('estado', 'aprovado').order('atualizado', { ascending: false }).limit(100);
    if (r.error) { view.innerHTML = topo + '<div class="note-err">A zona de professores ainda não está ativa.</div></div>'; return; }
    var ls = r.data || [], f = { i: '', n: '', m: '' };
    view.innerHTML = topo + '<div class="stack"><a class="btn full" href="#ser-professor">Quero ser professor</a>' + AVISO +
      '<div class="row"><select id="fi" class="inp" aria-label="Instrumento"><option value="">Todos os instrumentos</option>' + Object.keys(INS).map(function (k) { return '<option value="' + k + '">' + INS[k] + '</option>'; }).join('') + '</select><select id="fn" class="inp" aria-label="Nível"><option value="">Todos os níveis</option>' + Object.keys(NIV).map(function (k) { return '<option value="' + k + '">' + NIV[k] + '</option>'; }).join('') + '</select><select id="fm" class="inp" aria-label="Modalidade"><option value="">Online ou presencial</option><option value="online">Online</option><option value="presencial">Presencial</option></select></div><div id="pl" class="stack"></div></div></div>';
    function lista() {
      var x = ls.filter(function (p) { return (!f.i || p.instrumentos.indexOf(f.i) >= 0) && (!f.n || p.niveis.indexOf(f.n) >= 0) && (!f.m || p.modalidade.indexOf(f.m) >= 0); });
      $('#pl').innerHTML = x.map(function (p) {
        var pr = p.profiles || {};
        return '<a class="lesson" href="#professor/' + esc(p.user_id) + '" style="display:flex;gap:12px;align-items:center;text-decoration:none">' + window.NDO_AVATAR(pr, 'sm') + '<span class="t"><b>' + esc(pr.nome || 'Professor') + '</b><br><span class="small muted">' + esc((p.instrumentos || []).map(function (k) { return INS[k] || k; }).join(', ')) + (p.cidade ? ' · ' + esc(p.cidade) : '') + (p.preco_info ? ' · ' + esc(p.preco_info) : '') + '</span></span></a>';
      }).join('') || '<p class="muted">Ainda não há professores com estes filtros. Sê o primeiro a inscrever-te!</p>';
    }
    $('#fi').onchange = function () { f.i = this.value; lista(); }; $('#fn').onchange = function () { f.n = this.value; lista(); }; $('#fm').onchange = function () { f.m = this.value; lista(); };
    lista();
  }

  async function pgPerfil(p) {
    await N.espera;
    var id = p[1], back = '<a class="back" href="#professores">‹ Professores</a>';
    if (!N.dentro()) { view.innerHTML = '<div class="stack">' + back + precisa('Para ver este professor') + '</div>'; return; }
    var r = await N.sb.from('professores').select('*, profiles(nome,avatar,instrumento)').eq('user_id', id).maybeSingle();
    var d = r.data;
    if (!d) { view.innerHTML = '<div class="stack">' + back + '<div class="soon">Professor não encontrado.</div></div>'; return; }
    var pr = d.profiles || {}, meu = d.user_id === N.uid();
    view.innerHTML = '<div class="stack">' + back + '<div class="avedit">' + window.NDO_AVATAR(pr, 'xl') + '<div class="quem"><h1 style="margin:0;font-size:24px;overflow-wrap:anywhere">' + esc(pr.nome || 'Professor') + '</h1><span class="small muted">' + esc(d.cidade || '') + '</span></div></div>' +
      (d.estado !== 'aprovado' ? '<div class="tip">Estado: <b>' + esc(d.estado) + '</b>' + (d.motivo ? ' · ' + esc(d.motivo) : '') + (meu ? ' <a href="#ser-professor">Editar</a>' : '') + '</div>' : '') +
      '<p>' + etiq(d.instrumentos, INS) + ' ' + etiq(d.niveis, NIV) + ' ' + etiq(d.modalidade, MOD) + '</p>' +
      '<div id="ver-sel"></div>' + '<p class="par">' + esc(d.apresentacao).replace(/\n/g, '<br>') + '</p>' +
      (d.experiencia ? '<h3 class="nivelh">Experiência</h3><p class="par">' + esc(d.experiencia).replace(/\n/g, '<br>') + '</p>' : '') +
      '<p class="small muted">Idiomas: ' + esc(d.idiomas) + (d.preco_info ? ' · ' + esc(d.preco_info) : '') + '</p>' +
      (d.estado === 'aprovado' || meu ? '<h3 class="nivelh">Contacto</h3>' + contactoLink(d.contacto) : '') + (meu ? '<a class="btn gold full" href="#painel-professor">Abrir o meu painel de professor</a>' : '') + (meu ? '' : '<a class="btn ghost full" href="#correio/nova/' + d.user_id + '">Enviar mensagem</a>') + '<a class="btn ghost full" href="#pessoa/' + d.user_id + '">Páginas e redes deste professor</a><div id="esc-prof"></div>' + AVISO + '</div>';
    if (window.NDO_VERIF) window.NDO_VERIF.selos(document.getElementById('ver-sel'), d.user_id);
    if (d.estado === 'aprovado' && window.NDO_ESCOLA) window.NDO_ESCOLA.blocoProfessor(document.getElementById('esc-prof'), d.user_id);
  }

  async function pgCandidatura() {
    await N.espera;
    var back = '<a class="back" href="#professores">‹ Professores</a>';
    if (!N.dentro()) { view.innerHTML = '<div class="stack">' + back + precisa('Para te inscreveres como professor') + '</div>'; return; }
    var r = await N.sb.from('professores').select('*').eq('user_id', N.uid()).maybeSingle();
    if (r.error) { view.innerHTML = '<div class="stack">' + back + '<div class="note-err">A zona de professores ainda não está ativa.</div></div>'; return; }
    var d = r.data || { instrumentos: [], niveis: [], modalidade: [] };
    function chk(nome, mapa, sel) { return '<div class="stack" role="group" aria-label="' + nome + '">' + Object.keys(mapa).map(function (k) { return '<label class="chk"><input type="checkbox" name="' + nome + '" value="' + k + '"' + (sel.indexOf(k) >= 0 ? ' checked' : '') + '><span>' + mapa[k] + '</span></label>'; }).join('') + '</div>'; }
    view.innerHTML = '<div class="stack">' + back + '<div><span class="kicker">Professores</span><h1>' + (r.data ? 'O meu perfil de professor' : 'Quero ser professor') + '</h1></div>' +
      (r.data ? '<div class="tip">Estado: <b>' + esc(d.estado) + '</b>' + (d.motivo ? ' · ' + esc(d.motivo) : '') + '. Se mudares alguma coisa, o perfil volta a ser revisto.</div>' : '<p class="muted">Preenche o perfil. Antes de aparecer, é revisto por nós (normalmente em poucos dias).</p>') +
      '<form id="f" class="stack"><label class="small">Instrumentos que ensinas</label>' + chk('instrumentos', INS, d.instrumentos) + '<label class="small">Níveis</label>' + chk('niveis', NIV, d.niveis) + '<label class="small">Modalidade</label>' + chk('modalidade', MOD, d.modalidade) +
      '<label class="small" for="ap">Apresentação (20 a 1200 letras)</label><textarea id="ap" class="inp" rows="6" maxlength="1200">' + esc(d.apresentacao || '') + '</textarea>' +
      '<label class="small" for="ex">Formação e experiência (opcional)</label><textarea id="ex" class="inp" rows="4" maxlength="600">' + esc(d.experiencia || '') + '</textarea>' +
      '<label class="small" for="ci">Cidade (opcional)</label><input id="ci" class="inp" maxlength="80" value="' + esc(d.cidade || '') + '">' +
      '<label class="small" for="id">Idiomas</label><input id="id" class="inp" maxlength="100" value="' + esc(d.idiomas || 'Português') + '">' +
      '<label class="small" for="pr">Preço (texto livre, opcional)</label><input id="pr" class="inp" maxlength="120" placeholder="Ex.: 25 €/hora · 1.ª aula grátis" value="' + esc(d.preco_info || '') + '">' +
      '<label class="small" for="ct">Contacto (email, telefone ou ligação https://…)</label><input id="ct" class="inp" maxlength="200" value="' + esc(d.contacto || '') + '"><p class="small muted">O contacto só é visto por membros com sessão iniciada, depois de aprovado.</p>' +
      '<label class="chk"><input type="checkbox" id="ok"><span>Confirmo que os dados são verdadeiros, que sou maior de idade e que aceito as regras da comunidade e os <a href="#legal/professores">Termos de professores e alunos</a>. Entendo que a Saxovyon não intermedeia nem garante as aulas e que não responde por professores nem por alunos.</span></label>' +
      '<button class="btn full" id="go" type="submit">' + (r.data ? 'Guardar' : 'Enviar candidatura') + '</button><p id="msg" class="fb" hidden></p>' + (r.data ? '<button class="btn g full" id="rm" type="button">Retirar o meu perfil</button>' : '') + '</form></div>';
    if (window.NDO_VERIF) { var vb = document.createElement('div'); vb.id = 'ver-av'; var st = view.querySelector('.stack'); if (st) { st.appendChild(vb); window.NDO_VERIF.bloco(vb); } }
    function vals(n) { return $$('input[name=' + n + ']:checked').map(function (x) { return x.value; }); }
    $('#f').onsubmit = async function (ev) {
      ev.preventDefault(); var msg = $('#msg'), o = { user_id: N.uid(), instrumentos: vals('instrumentos'), niveis: vals('niveis'), modalidade: vals('modalidade'), apresentacao: $('#ap').value.trim(), experiencia: $('#ex').value.trim() || null, cidade: $('#ci').value.trim() || null, idiomas: $('#id').value.trim() || 'Português', preco_info: $('#pr').value.trim() || null, contacto: $('#ct').value.trim() };
      if (!o.instrumentos.length) return aviso(msg, 'Escolhe pelo menos um instrumento.');
      if (!o.niveis.length) return aviso(msg, 'Escolhe pelo menos um nível.');
      if (!o.modalidade.length) return aviso(msg, 'Escolhe online, presencial ou ambos.');
      if (o.apresentacao.length < 20) return aviso(msg, 'A apresentação precisa de pelo menos 20 letras.');
      if (o.contacto.length < 3) return aviso(msg, 'Falta o contacto.');
      if (!$('#ok').checked) return aviso(msg, 'Tens de confirmar a declaração.');
      $('#go').disabled = true;
      var q = await N.sb.from('professores').upsert(o);
      $('#go').disabled = false;
      if (q.error) return aviso(msg, 'Não foi possível guardar. ' + (q.error.message || ''));
      aviso(msg, r.data ? 'Guardado. O perfil volta a ser revisto.' : 'Candidatura enviada. Vamos rever e o perfil aparece depois de aprovado.', true);
    };
    var rm = $('#rm'); if (rm) rm.onclick = async function () { if (!confirm('Retirar o teu perfil de professor?')) return; await N.sb.from('professores').delete().eq('user_id', N.uid()); location.hash = '#professores'; };
  }

  var R = window.NDO_ROTAS = window.NDO_ROTAS || {}; R.professores = pgLista; R.professor = pgPerfil; R['ser-professor'] = pgCandidatura;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.professor = 'professores'; window.NDO_NAV['ser-professor'] = 'professores';
  if (['professores', 'professor', 'ser-professor'].indexOf((location.hash || '').replace('#', '').split('/')[0]) >= 0 && window.NDO && window.NDO.route) window.NDO.route();
})();

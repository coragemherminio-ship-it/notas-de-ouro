/* Escola: painel do professor, planos, pedidos de aulas, horários, avaliações e área do aluno. */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem; if (!A || !N) return;
  var view = A.view, esc = A.esc;
  function dh(x) { try { return new Date(x).toLocaleString('pt-PT', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
  function erro(e) { var t = (e && e.message) || ''; if (/duplicate|unique/i.test(t)) return 'Já enviaste um pedido a este professor.'; return /relation|does not exist|schema cache|function/i.test(t) ? 'Esta parte ainda não está ativa no servidor.' : t || 'Algo correu mal.'; }
  function precisa() { view.innerHTML = '<div class="stack"><div class="tip">Para usares a escola <a href="#entrar">entra ou cria conta</a> (é grátis).</div></div>'; }
  function estrelas(n) { n = Math.round(n || 0); return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); }
  var EST = { pendente: 'À espera de resposta', aceite: 'Aceite', recusado: 'Recusado', cancelado: 'Cancelado' };
  async function nomes(ids) { var m = {}; ids = ids.filter(function (x, i, a) { return x && a.indexOf(x) === i; }); if (!ids.length) return m; var r = await N.sb.from('profiles').select('id,nome').in('id', ids); (r.data || []).forEach(function (x) { m[x.id] = x.nome || 'Utilizador'; }); return m; }
  async function souProf() { if (!N.dentro()) return false; var r = await N.sb.from('professores').select('estado').eq('user_id', N.uid()).maybeSingle(); return !!(r.data && r.data.estado === 'aprovado'); }

  // ---------- Painel do professor ----------
  async function pgPainel() {
    await N.espera; if (!N.dentro()) return precisa();
    if (!(await souProf())) { view.innerHTML = '<div class="stack"><a class="back" href="#professores">‹ Professores</a><div class="tip">O painel é só para professores aprovados. <a href="#ser-professor">Candidata-te aqui</a>.</div></div>'; return; }
    var u = N.uid();
    var q = await Promise.all([N.sb.from('pedidos_aulas').select('*').eq('professor', u).order('criado', { ascending: false }), N.sb.from('planos_aulas').select('*').eq('professor', u).order('criado'), N.sb.from('horarios_aulas').select('*').eq('professor', u).gte('inicio', new Date(Date.now() - 3600000).toISOString()).order('inicio'), N.sb.from('turmas').select('id,nome').eq('professor', u), N.sb.from('avaliacoes_prof').select('estrelas').eq('professor', u)]);
    if (q[0].error) { view.innerHTML = '<div class="stack"><div class="soon">' + esc(erro(q[0].error)) + '</div></div>'; return; }
    var ped = q[0].data || [], pla = q[1].data || [], hor = q[2].data || [], tur = q[3].data || [], av = q[4].data || [];
    var nm = await nomes(ped.map(function (x) { return x.aluno; }).concat(hor.map(function (x) { return x.reservado_por; })));
    var pend = ped.filter(function (x) { return x.estado === 'pendente'; }), plt = {}; pla.forEach(function (x) { plt[x.id] = x.titulo; });
    var media = av.length ? (av.reduce(function (s, x) { return s + x.estrelas; }, 0) / av.length) : 0;
    var h = '<div class="stack"><a class="back" href="#profile">‹ Perfil</a><div><span class="kicker">Professor</span><h1>O meu painel</h1><p class="muted" style="margin:6px 0 0">' + (av.length ? estrelas(media) + ' · ' + av.length + ' avaliação(ões)' : 'Ainda sem avaliações') + '</p></div>' +
      '<div class="row" style="flex-wrap:wrap"><a class="btn ghost" href="#professor/' + u + '">Ver o meu perfil público</a><a class="btn ghost" href="#ser-professor">Editar candidatura</a></div>' +
      '<div class="card"><h3>Pedidos de aulas (' + pend.length + ' novos)</h3>' + (ped.length ? ped.slice(0, 30).map(function (x) {
        return '<div class="gvit" data-p="' + x.id + '"><div class="gvh"><b data-i18n-skip>' + esc(nm[x.aluno] || 'Aluno') + '</b><span class="muted small">' + (x.plano && plt[x.plano] ? esc(plt[x.plano]) + ' · ' : '') + EST[x.estado] + ' · ' + dh(x.criado) + '</span></div>' + (x.mensagem ? '<p class="par" style="margin:0" data-i18n-skip>' + esc(x.mensagem) + '</p>' : '') +
          (x.estado === 'pendente' ? '<select class="mxsel" data-t><option value="">Aceitar sem pôr em turma</option>' + tur.map(function (t) { return '<option value="' + t.id + '">Aceitar e pôr na turma: ' + esc(t.nome) + '</option>'; }).join('') + '</select><div class="row"><button class="chip" data-r="1">Aceitar</button><button class="chip" data-r="0">Recusar</button></div>' : '') + '</div>';
      }).join('') : '<p class="muted">Ainda não há pedidos. Quando um aluno pedir aulas no teu perfil, aparece aqui.</p>') + '</div>' +
      '<div class="card"><h3>Os meus planos de aulas</h3>' + (pla.map(function (x) { return '<div class="gvit" data-pl="' + x.id + '"><div class="gvh"><b data-i18n-skip>' + esc(x.titulo) + '</b><span class="muted small">' + x.aulas + ' aula(s) de ' + x.duracao_min + ' min' + (x.preco_info ? ' · ' + esc(x.preco_info) : '') + (x.ativo ? '' : ' · desligado') + '</span></div><div class="row"><button class="chip" data-pa="1">' + (x.ativo ? 'Desligar' : 'Ligar') + '</button><button class="chip" data-pd="1">Apagar</button></div></div>'; }).join('') || '<p class="muted">Ainda não tens planos. Cria um para os alunos escolherem.</p>') +
      '<input id="pt" class="mxsel" maxlength="80" placeholder="Nome do plano (ex.: Pacote de 4 aulas)"><textarea id="pd" class="mxsel" rows="2" maxlength="600" placeholder="O que inclui (opcional)"></textarea><div class="row"><input id="pn" class="mxsel" type="number" min="1" max="100" value="1" aria-label="Número de aulas" style="width:90px"><input id="pm" class="mxsel" type="number" min="10" max="240" value="45" aria-label="Minutos por aula" style="width:90px"></div><p class="muted small" style="margin:0">Número de aulas e minutos por aula.</p><input id="pp" class="mxsel" maxlength="120" placeholder="Preço (texto livre, ex.: 80 € no pacote)"><button class="btn gold full" id="pc" type="button">Criar plano</button></div>' +
      '<div class="card"><h3>Horários livres</h3>' + (hor.map(function (x) { return '<div class="row" style="justify-content:space-between"><span data-i18n-skip>' + dh(x.inicio) + ' · ' + x.duracao_min + ' min' + (x.reservado_por ? ' · reservado por ' + esc(nm[x.reservado_por] || 'aluno') : '') + '</span><button class="chip" data-hd="' + x.id + '">Apagar</button></div>'; }).join('') || '<p class="muted">Sem horários. Junta abaixo.</p>') +
      '<label class="small muted" for="hi">Data e hora</label><input id="hi" type="datetime-local" class="mxsel"><label class="small muted" for="hm">Duração (minutos)</label><input id="hm" type="number" class="mxsel" min="10" max="240" value="45"><button class="btn gold full" id="hc" type="button">Juntar horário</button></div>' +
      '<div class="card"><h3>Ferramentas de aula</h3><a class="btn ghost full" href="#turmas">As minhas turmas, tarefas e entregas</a><a class="btn ghost full" href="#material">O meu material de aula (privado)</a><a class="btn ghost full" href="#salas">Salas de vídeo</a><a class="btn ghost full" href="#gravacoes">As minhas gravações</a></div></div>';
    view.innerHTML = h;
    if (window.NDO_PAG) { var pge = document.createElement('div'); var pst = view.querySelector('.stack') || view; pst.appendChild(pge); window.NDO_PAG.editor(pge); }
    function rec() { pgPainel(); }
    Array.prototype.forEach.call(view.querySelectorAll('[data-p]'), function (box) { Array.prototype.forEach.call(box.querySelectorAll('[data-r]'), function (b) { b.onclick = async function () { var t = box.querySelector('[data-t]'); var r = await N.sb.rpc('responder_pedido', { p: box.dataset.p, aceitar: b.dataset.r === '1', t: t && t.value ? t.value : null }); if (r.error) alert(erro(r.error)); else rec(); }; }); });
    Array.prototype.forEach.call(view.querySelectorAll('[data-pl]'), function (box) {
      var x = pla.filter(function (y) { return y.id === box.dataset.pl; })[0];
      box.querySelector('[data-pa]').onclick = function () { N.sb.from('planos_aulas').update({ ativo: !x.ativo }).eq('id', x.id).then(rec); };
      box.querySelector('[data-pd]').onclick = function () { if (confirm('Apagar este plano?')) N.sb.from('planos_aulas').delete().eq('id', x.id).then(rec); };
    });
    Array.prototype.forEach.call(view.querySelectorAll('[data-hd]'), function (b) { b.onclick = function () { N.sb.from('horarios_aulas').delete().eq('id', b.dataset.hd).then(rec); }; });
    document.getElementById('pc').onclick = async function () { var t = document.getElementById('pt').value.trim(); if (t.length < 2) return; var r = await N.sb.from('planos_aulas').insert({ professor: u, titulo: t, descricao: document.getElementById('pd').value.trim() || null, aulas: +document.getElementById('pn').value || 1, duracao_min: +document.getElementById('pm').value || 45, preco_info: document.getElementById('pp').value.trim() || null }); if (r.error) alert(erro(r.error)); else rec(); };
    document.getElementById('hc').onclick = async function () { var v = document.getElementById('hi').value; if (!v) return; var r = await N.sb.from('horarios_aulas').insert({ professor: u, inicio: new Date(v).toISOString(), duracao_min: +document.getElementById('hm').value || 45 }); if (r.error) alert(erro(r.error)); else rec(); };
  }

  // ---------- Bloco no perfil público do professor (aluno) ----------
  async function blocoProfessor(el, prof) {
    if (!N.dentro()) return;
    var u = N.uid(), meu = prof === u;
    var q = await Promise.all([N.sb.from('planos_aulas').select('*').eq('professor', prof).eq('ativo', true).order('criado'), N.sb.from('horarios_aulas').select('*').eq('professor', prof).gte('inicio', new Date().toISOString()).order('inicio').limit(20), N.sb.from('avaliacoes_prof').select('*').eq('professor', prof).order('criado', { ascending: false }).limit(20), N.sb.from('pedidos_aulas').select('*').eq('professor', prof).eq('aluno', u)]);
    if (q[0].error) return;
    var pla = q[0].data || [], hor = (q[1].data || []).filter(function (x) { return !x.reservado_por; }), minhasH = (q[1].data || []).filter(function (x) { return x.reservado_por === u; }), av = q[2].data || [], ped = q[3].data || [], aceite = ped.some(function (x) { return x.estado === 'aceite'; });
    var nm = await nomes(av.map(function (x) { return x.aluno; }));
    var media = av.length ? av.reduce(function (s, x) { return s + x.estrelas; }, 0) / av.length : 0;
    var h = '<h3 class="nivelh">Planos de aulas</h3>' + (pla.length ? pla.map(function (x) { var pd = ped.filter(function (y) { return y.plano === x.id && (y.estado === 'pendente' || y.estado === 'aceite'); })[0]; return '<div class="card"><b data-i18n-skip>' + esc(x.titulo) + '</b><span class="muted small">' + x.aulas + ' aula(s) de ' + x.duracao_min + ' min' + (x.preco_info ? ' · ' + esc(x.preco_info) : '') + '</span>' + (x.descricao ? '<p class="par" style="margin:0" data-i18n-skip>' + esc(x.descricao) + '</p>' : '') + (meu ? '' : pd ? '<p class="muted small" style="margin:0">' + EST[pd.estado] + '</p>' : '<button class="btn gold" data-pedir="' + x.id + '">Pedir este plano</button>') + '</div>'; }).join('') : '<p class="muted">Este professor ainda não publicou planos.' + (meu ? '' : ' Podes pedir aulas na mesma.') + '</p>');
    if (!meu && !pla.length && !ped.length) h += '<button class="btn gold full" data-pedir="">Pedir aulas</button>';
    if (!meu) h += '<h3 class="nivelh">Horários livres</h3>' + (hor.length ? hor.map(function (x) { return '<div class="row" style="justify-content:space-between"><span>' + dh(x.inicio) + ' · ' + x.duracao_min + ' min</span><button class="chip" data-rs="' + x.id + '">Reservar</button></div>'; }).join('') : '<p class="muted">Sem horários livres de momento.</p>') + (minhasH.length ? '<p class="muted small">Tens reservado: ' + minhasH.map(function (x) { return dh(x.inicio); }).join(' · ') + '</p>' : '');
    h += '<h3 class="nivelh">Avaliações' + (av.length ? ' · ' + estrelas(media) + ' (' + av.length + ')' : '') + '</h3>' + (av.map(function (x) { return '<div class="gvit"><span data-i18n-skip>' + estrelas(x.estrelas) + ' · ' + esc(nm[x.aluno] || 'Aluno') + '</span>' + (x.comentario ? '<p class="par" style="margin:0" data-i18n-skip>' + esc(x.comentario) + '</p>' : '') + '</div>'; }).join('') || '<p class="muted">Ainda sem avaliações.</p>');
    if (aceite && !av.some(function (x) { return x.aluno === u; })) h += '<div class="card"><b>Avalia este professor</b><select id="ae" class="mxsel"><option value="5">★★★★★ Excelente</option><option value="4">★★★★☆ Muito bom</option><option value="3">★★★☆☆ Bom</option><option value="2">★★☆☆☆ Fraco</option><option value="1">★☆☆☆☆ Mau</option></select><textarea id="ac" class="mxsel" rows="2" maxlength="600" placeholder="Comentário (opcional)"></textarea><button class="btn gold" id="aen" type="button">Enviar avaliação</button></div>';
    el.innerHTML = h + '<p id="esc-m" class="muted small" role="status"></p>';
    var m = el.querySelector('#esc-m');
    if (aceite && !meu && window.NDO_PAG) window.NDO_PAG.ver(el, prof);
    Array.prototype.forEach.call(el.querySelectorAll('[data-pedir]'), function (b) { b.onclick = async function () { var msg = prompt('Mensagem para o professor (objetivo, instrumento, disponibilidade):', ''); if (msg === null) return; var r = await N.sb.from('pedidos_aulas').insert({ professor: prof, aluno: u, plano: b.dataset.pedir || null, mensagem: msg.trim().slice(0, 800) || null }); if (r.error) m.textContent = /duplicate|unique/i.test(r.error.message) ? 'Já fizeste este pedido.' : erro(r.error); else blocoProfessor(el, prof); }; });
    Array.prototype.forEach.call(el.querySelectorAll('[data-rs]'), function (b) { b.onclick = async function () { var r = await N.sb.rpc('reservar_horario', { h: b.dataset.rs }); if (r.error) m.textContent = erro(r.error); else blocoProfessor(el, prof); }; });
    var ae = el.querySelector('#aen'); if (ae) ae.onclick = async function () { var r = await N.sb.from('avaliacoes_prof').insert({ professor: prof, aluno: u, estrelas: +el.querySelector('#ae').value, comentario: el.querySelector('#ac').value.trim() || null }); if (r.error) m.textContent = erro(r.error); else blocoProfessor(el, prof); };
  }

  // ---------- Área do aluno ----------
  async function pgAulas() {
    await N.espera; if (!N.dentro()) return precisa();
    var u = N.uid(), q = await Promise.all([N.sb.from('pedidos_aulas').select('*').eq('aluno', u).order('criado', { ascending: false }), N.sb.from('horarios_aulas').select('*').eq('reservado_por', u).gte('inicio', new Date().toISOString()).order('inicio'), N.sb.from('turma_alunos').select('turma, turmas(id,nome)').eq('aluno', u)]);
    if (q[0].error) { view.innerHTML = '<div class="stack"><div class="soon">' + esc(erro(q[0].error)) + '</div></div>'; return; }
    var ped = q[0].data || [], hor = q[1].data || [], tur = (q[2].data || []).filter(function (x) { return x.turmas; });
    var nm = await nomes(ped.map(function (x) { return x.professor; }).concat(hor.map(function (x) { return x.professor; })));
    view.innerHTML = '<div class="stack"><a class="back" href="#profile">‹ Perfil</a><div><span class="kicker">Aluno</span><h1>As minhas aulas</h1></div>' +
      '<a class="btn gold full" href="#professores">Encontrar um professor</a>' +
      '<div class="card"><h3>Os meus pedidos</h3>' + (ped.map(function (x) { return '<div class="gvit"><div class="gvh"><b data-i18n-skip>' + esc(nm[x.professor] || 'Professor') + '</b><span class="muted small">' + EST[x.estado] + ' · ' + dh(x.criado) + '</span></div><div class="row"><a class="chip" href="#professor/' + x.professor + '">Ver professor</a>' + (x.estado === 'pendente' ? '<button class="chip" data-c="' + x.id + '">Cancelar</button>' : '') + '</div></div>'; }).join('') || '<p class="muted">Ainda não pediste aulas a nenhum professor.</p>') + '</div>' +
      '<div class="card"><h3>As minhas aulas marcadas</h3>' + (hor.map(function (x) { return '<div class="row" style="justify-content:space-between"><span data-i18n-skip>' + dh(x.inicio) + ' · ' + esc(nm[x.professor] || 'Professor') + '</span><button class="chip" data-l="' + x.id + '">Cancelar</button></div>'; }).join('') || '<p class="muted">Sem aulas marcadas.</p>') + '</div>' +
      '<div class="card"><h3>As minhas turmas</h3>' + (tur.map(function (x) { return '<a class="btn ghost full" href="#turma/' + x.turma + '" data-i18n-skip>' + esc(x.turmas.nome) + '</a>'; }).join('') || '<p class="muted">Ainda não estás em nenhuma turma.</p>') + '<a class="btn ghost full" href="#turmas">Entrar numa turma com código</a></div></div>';
    Array.prototype.forEach.call(view.querySelectorAll('[data-c]'), function (b) { b.onclick = function () { N.sb.from('pedidos_aulas').update({ estado: 'cancelado' }).eq('id', b.dataset.c).then(pgAulas); }; });
    Array.prototype.forEach.call(view.querySelectorAll('[data-l]'), function (b) { b.onclick = function () { N.sb.rpc('libertar_horario', { h: b.dataset.l }).then(pgAulas); }; });
  }

  // ---------- Cartões no perfil ----------
  async function cartoes(el) {
    var h = '<a class="card" href="#aulas" style="text-decoration:none;color:inherit"><h3>As minhas aulas</h3><span class="muted">Pedidos a professores, aulas marcadas e turmas.</span></a>';
    el.innerHTML = h;
    try { if (await souProf()) el.innerHTML = '<a class="card" href="#painel-professor" style="text-decoration:none;color:inherit;border-color:#C9A24B"><h3>Painel do professor</h3><span class="muted">Pedidos de alunos, planos, horários, turmas e material de aula.</span></a>' + h; } catch (e) {}
  }
  window.NDO_ESCOLA = { blocoProfessor: blocoProfessor, cartoes: cartoes };
  window.NDO_ROTAS = window.NDO_ROTAS || {}; window.NDO_ROTAS['painel-professor'] = pgPainel; window.NDO_ROTAS.aulas = pgAulas;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV['painel-professor'] = 'profile'; window.NDO_NAV.aulas = 'profile';
  if (/^#(painel-professor|aulas)(\/|$)/.test(location.hash)) A.route();
})();

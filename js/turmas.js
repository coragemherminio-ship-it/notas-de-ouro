/* Turmas: professores aprovados criam turmas; alunos entram com um código; tarefas com entrega de gravação e comentário. */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem, M = window.NDO_MATERIAL; if (!A || !N) return;
  var view = A.view, esc = A.esc, BUC = 'entregas';
  function d(x) { try { return new Date(x).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short' }); } catch (e) { return ''; } }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function precisa() { view.innerHTML = '<div class="stack"><div class="tip">Para usares as turmas <a href="#entrar">entra ou cria conta</a> (é grátis).</div></div>'; }
  function erro(e) { var t = (e && e.message) || ''; return /relation|does not exist|schema cache|function/i.test(t) ? 'As turmas ainda não estão ativas no servidor.' : t || 'Algo correu mal. Tenta outra vez.'; }

  async function pgLista() {
    await N.espera; if (!N.dentro()) return precisa();
    view.innerHTML = '<div class="stack"><p class="muted">A carregar…</p></div>';
    var minhas = await N.sb.from('turmas').select('*').eq('professor', N.uid()).order('criado', { ascending: false });
    var comoAluno = await N.sb.from('turma_alunos').select('turma, turmas(id,nome)').eq('aluno', N.uid());
    if (minhas.error && /relation|schema cache|does not exist/i.test(minhas.error.message || '')) { view.innerHTML = '<div class="stack"><div class="soon">As turmas ainda não estão ativas no servidor.</div></div>'; return; }
    var prof = await N.sb.from('professores').select('estado').eq('user_id', N.uid()).maybeSingle(), aprov = !!(prof.data && prof.data.estado === 'aprovado');
    var h = '<div class="stack"><div><span class="kicker">Escola</span><h1>As minhas turmas</h1><p class="muted" style="margin:6px 0 0">Aulas, tarefas e gravações entre professor e alunos. Tudo privado: só o professor e o aluno veem cada entrega.</p></div>';
    h += '<div class="card"><h3>Entrar numa turma</h3><p class="muted small" style="margin:0">Pede o código de 6 letras ao teu professor.</p><input id="tc" class="mxsel" maxlength="8" autocomplete="off" placeholder="Código" style="text-transform:uppercase"><button class="btn full" id="te" type="button">Entrar</button><p id="tm" class="muted small" role="status" style="margin:0"></p></div>';
    var al = (comoAluno.data || []).filter(function (x) { return x.turmas; });
    if (al.length) h += '<div class="card"><h3>Sou aluno em</h3>' + al.map(function (x) { return '<a class="btn ghost full" href="#turma/' + x.turma + '" data-i18n-skip>' + esc(x.turmas.nome) + '</a>'; }).join('') + '</div>';
    if (aprov) {
      h += '<div class="card"><h3>As minhas turmas (professor)</h3>' + ((minhas.data || []).map(function (t) { return '<a class="btn ghost full" href="#turma/' + t.id + '" data-i18n-skip>' + esc(t.nome) + '</a>'; }).join('') || '<p class="muted">Ainda não criaste nenhuma turma.</p>') +
        '<input id="tn" class="mxsel" maxlength="80" placeholder="Nome da nova turma"><button class="btn gold full" id="tcr" type="button">Criar turma</button></div>';
    } else h += '<p class="muted small">Quem dá aulas pode pedir a aprovação em <a href="#professores">Professores</a> para criar turmas.</p>';
    view.innerHTML = h + '</div>';
    var tm = document.getElementById('tm');
    document.getElementById('te').onclick = async function () { var c = document.getElementById('tc').value.trim(); if (!c) return; tm.textContent = 'A entrar…'; var r = await N.sb.rpc('entrar_turma', { c: c }); if (r.error) tm.textContent = /não encontrado/i.test(r.error.message) ? 'Código não encontrado.' : erro(r.error); else location.hash = '#turma/' + r.data; };
    var cr = document.getElementById('tcr'); if (cr) cr.onclick = async function () { var n = document.getElementById('tn').value.trim(); if (n.length < 2) return; var r = await N.sb.from('turmas').insert({ professor: N.uid(), nome: n }).select().single(); if (r.error) alert(erro(r.error)); else location.hash = '#turma/' + r.data.id; };
  }

  async function pgTurma(p) {
    await N.espera; if (!N.dentro()) return precisa();
    var id = p[1], t = (await N.sb.from('turmas').select('*').eq('id', id).maybeSingle()).data;
    if (!t) { view.innerHTML = '<div class="stack"><a class="back" href="#turmas">‹ Turmas</a><div class="soon">Turma não encontrada, ou não tens acesso.</div></div>'; return; }
    var prof = t.professor === N.uid();
    var tar = (await N.sb.from('tarefas').select('*').eq('turma', id).order('criado', { ascending: false })).data || [];
    var ent = tar.length ? (await N.sb.from('entregas').select('*').in('tarefa', tar.map(function (x) { return x.id; })).order('criado', { ascending: false })).data || [] : [];
    var alunos = prof ? (await N.sb.rpc('alunos_da_turma', { t: id })).data || [] : [], nomes = {}; alunos.forEach(function (a) { nomes[a.aluno] = a.nome || 'Aluno'; });
    var h = '<div class="stack"><a class="back" href="#turmas">‹ Turmas</a><div><span class="kicker">' + (prof ? 'Sou o professor' : 'Sou aluno') + '</span><h1 data-i18n-skip style="overflow-wrap:anywhere">' + esc(t.nome) + '</h1></div>';
    if (prof) {
      h += '<div class="card"><h3>Código da turma</h3><p style="font-size:34px;letter-spacing:.2em;margin:0;font-weight:700" data-i18n-skip>' + esc(t.codigo) + '</p><p class="muted small" style="margin:0">Dá este código aos alunos. Eles entram em "Turmas".</p><button class="btn ghost" id="tcp" type="button">Partilhar código</button></div>' +
        '<div class="card"><h3>Alunos (' + alunos.length + ')</h3>' + (alunos.map(function (a) { return '<div class="row" style="justify-content:space-between"><span data-i18n-skip>' + esc(a.nome || 'Aluno') + '</span><button class="chip" data-rm="' + a.aluno + '">Remover</button></div>'; }).join('') || '<p class="muted">Ainda ninguém entrou.</p>') + '</div>' +
        '<div class="card"><h3>Nova tarefa</h3><input id="nt" class="mxsel" maxlength="120" placeholder="Título (ex.: Toca a Ode à Alegria)"><textarea id="nd" class="mxsel" rows="3" maxlength="2000" placeholder="Instruções (opcional)"></textarea><label class="small muted" for="np">Prazo (opcional)</label><input id="np" type="date" class="mxsel"><button class="btn gold full" id="ntc" type="button">Criar tarefa</button></div>';
    }
    h += '<div class="card"><h3>Tarefas</h3>' + (tar.map(function (x) {
      var es = ent.filter(function (e) { return e.tarefa === x.id && (prof || e.aluno === N.uid()); });
      return '<div class="gvit" data-t="' + x.id + '"><div class="gvh"><b data-i18n-skip>' + esc(x.titulo) + '</b><span class="muted small">' + (x.prazo ? 'Até ' + d(x.prazo) + ' · ' : '') + es.length + ' entrega(s)</span></div>' + (x.descricao ? '<p class="par" style="margin:0" data-i18n-skip>' + esc(x.descricao).replace(/\n/g, '<br>') + '</p>' : '') +
        es.map(function (e) { return '<div class="tent" data-e="' + e.id + '"><span class="small muted" data-i18n-skip>' + (prof ? esc(nomes[e.aluno] || 'Aluno') + ' · ' : '') + d(e.criado) + '</span><div class="row"><button class="chip" data-ou="' + e.id + '">▶ Ouvir</button>' + (!prof ? '<button class="chip" data-ap="' + e.id + '">Apagar</button>' : '') + '</div><div class="ten-p"></div>' + (e.comentario ? '<p class="small" style="margin:0" data-i18n-skip><b>Professor:</b> ' + esc(e.comentario) + '</p>' : '') + (prof ? '<div class="row"><input class="mxsel" maxlength="2000" placeholder="Comentário para o aluno" value="' + esc(e.comentario || '') + '" data-co="' + e.id + '" style="flex:1"><button class="chip" data-cs="' + e.id + '">Guardar</button></div>' : '') + '</div>'; }).join('') +
        (prof ? '<div class="row"><button class="chip" data-at="' + x.id + '">Apagar tarefa</button></div>' : '<div class="ent-ui"><div class="row" style="flex-wrap:wrap"><input type="file" accept="audio/*,video/*" class="sr-only" id="f' + x.id + '"><label for="f' + x.id + '" class="chip" role="button" tabindex="0">Enviar ficheiro</label><button class="chip" data-gr="' + x.id + '">● Gravar agora</button>' + (M && M.dentro() ? '<button class="chip" data-mg="' + x.id + '">Das minhas gravações</button>' : '') + '</div><p class="muted small" role="status" style="margin:0"></p></div>') + '</div>';
    }).join('') || '<p class="muted">Ainda não há tarefas.</p>') + '</div>';
    if (!prof) h += '<div class="row"><button class="btn ghost sm" id="sair" type="button">Sair da turma</button></div>';
    if (prof) h += '<div class="row"><button class="btn ghost sm" id="apt" type="button">Apagar turma</button></div>';
    view.innerHTML = h + '</div>';
    liga(t, prof, tar, ent);
  }

  function liga(t, prof, tar, ent) {
    function rec() { pgTurma(['turma', t.id]); }
    function ouvir(e, alvo) { alvo.textContent = 'A abrir…'; N.sb.storage.from(BUC).download(e.ficheiro).then(function (r) { if (r.error) throw r.error; var u = URL.createObjectURL(r.data); alvo.innerHTML = (/^video/.test(e.mime || '') ? '<video controls playsinline autoplay src="' + u + '" style="width:100%"></video>' : '<audio controls autoplay src="' + u + '" style="width:100%"></audio>'); }).catch(function () { alvo.textContent = 'Não consegui abrir.'; }); }
    function $$(s, f) { Array.prototype.forEach.call(view.querySelectorAll(s), f); }
    $$('[data-ou]', function (b) { b.onclick = function () { var e = ent.filter(function (x) { return x.id === b.dataset.ou; })[0], al = b.closest('.tent').querySelector('.ten-p'); if (al.firstChild) { al.innerHTML = ''; return; } ouvir(e, al); }; });
    function envia(tarefa, blob, nome, dur, msg) {
      var ext = (nome.match(/\.(\w+)$/) || [])[1] || (/mp4/.test(blob.type) ? 'm4a' : /ogg/.test(blob.type) ? 'ogg' : 'webm'), cam = N.uid() + '/' + tarefa + '/' + Date.now() + '.' + ext;
      msg.textContent = 'A enviar…';
      return N.sb.storage.from(BUC).upload(cam, blob, { contentType: blob.type || 'audio/webm' }).then(function (r) { if (r.error) throw r.error; return N.sb.from('entregas').insert({ tarefa: tarefa, aluno: N.uid(), ficheiro: cam, mime: blob.type || null, duracao: Math.round(dur || 0), tamanho: blob.size }); }).then(function (r) { if (r.error) throw r.error; rec(); }).catch(function (e) { msg.textContent = erro(e); });
    }
    $$('.gvit', function (box) {
      var tid = box.dataset.t, msg = box.querySelector('.ent-ui p'); if (!msg) return;
      var fi = box.querySelector('input[type=file]'); fi.onchange = function () { var f = fi.files[0]; if (f) envia(tid, f, f.name, 0, msg); };
      var gr = box.querySelector('[data-gr]'), mr = null, ch = [], t0 = 0;
      gr.onclick = function () {
        if (mr) { mr.stop(); return; }
        if (!navigator.mediaDevices || !window.MediaRecorder) { msg.textContent = 'Este navegador não grava áudio.'; return; }
        navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
          ch = []; mr = new MediaRecorder(st); t0 = Date.now(); mr.ondataavailable = function (e) { if (e.data.size) ch.push(e.data); };
          mr.onstop = function () { st.getTracks().forEach(function (x) { x.stop(); }); var bl = new Blob(ch, { type: mr.mimeType || 'audio/webm' }); mr = null; gr.textContent = '● Gravar agora'; var du = (Date.now() - t0) / 1000; msg.innerHTML = '<audio controls src="' + URL.createObjectURL(bl) + '" style="width:100%"></audio><button class="btn gold sm" type="button" id="env' + tid + '">Entregar esta gravação</button>'; msg.querySelector('button').onclick = function () { envia(tid, bl, 'gravacao.webm', du, msg); }; };
          mr.start(); gr.textContent = '■ Parar'; msg.textContent = 'A gravar…';
        }).catch(function () { msg.textContent = 'Precisas de permitir o microfone.'; });
      };
      var mg = box.querySelector('[data-mg]'); if (mg) mg.onclick = function () {
        msg.textContent = 'A procurar…';
        M.listaNuvem('gravacao').then(function (l) {
          if (!l.length) { msg.textContent = 'Ainda não tens gravações no perfil.'; return; }
          msg.innerHTML = l.slice(0, 20).map(function (x, i) { return '<button class="chip" data-g="' + i + '" data-i18n-skip>' + esc(x.titulo) + '</button>'; }).join(' ');
          Array.prototype.forEach.call(msg.querySelectorAll('[data-g]'), function (b) { b.onclick = function () { var x = l[+b.dataset.g]; M.blob(x).then(function (bl) { return envia(tid, bl, 'gravacao.webm', x.duracao, msg); }).catch(function () { msg.textContent = 'Não consegui abrir essa gravação.'; }); }; });
        });
      };
    });
    $$('[data-ap]', function (b) { b.onclick = function () { if (!confirm('Apagar esta entrega?')) return; var e = ent.filter(function (x) { return x.id === b.dataset.ap; })[0]; N.sb.storage.from(BUC).remove([e.ficheiro]).then(function () { return N.sb.from('entregas').delete().eq('id', e.id); }).then(rec); }; });
    $$('[data-cs]', function (b) { b.onclick = function () { var v = view.querySelector('[data-co="' + b.dataset.cs + '"]').value.trim().slice(0, 2000) || null; N.sb.from('entregas').update({ comentario: v }).eq('id', b.dataset.cs).then(function () { b.textContent = 'Guardado'; }); }; });
    $$('[data-rm]', function (b) { b.onclick = function () { if (confirm('Remover este aluno da turma?')) N.sb.from('turma_alunos').delete().eq('turma', t.id).eq('aluno', b.dataset.rm).then(rec); }; });
    $$('[data-at]', function (b) { b.onclick = function () { if (confirm('Apagar esta tarefa e as entregas?')) N.sb.from('tarefas').delete().eq('id', b.dataset.at).then(rec); }; });
    var ntc = document.getElementById('ntc'); if (ntc) ntc.onclick = function () { var ti = document.getElementById('nt').value.trim(); if (ti.length < 2) return; N.sb.from('tarefas').insert({ turma: t.id, titulo: ti, descricao: document.getElementById('nd').value.trim() || null, prazo: document.getElementById('np').value || null }).then(function (r) { if (r.error) alert(erro(r.error)); else rec(); }); };
    var cp = document.getElementById('tcp'); if (cp) cp.onclick = function () { var tx = 'Entra na minha turma "' + t.nome + '" no Saxovyon. Em Turmas, usa o código ' + t.codigo + ': ' + location.origin + '/#turmas'; if (navigator.share) navigator.share({ text: tx }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(tx).then(function () { cp.textContent = 'Copiado'; }); };
    var sr = document.getElementById('sair'); if (sr) sr.onclick = function () { if (confirm('Sair desta turma?')) N.sb.from('turma_alunos').delete().eq('turma', t.id).eq('aluno', N.uid()).then(function () { location.hash = '#turmas'; }); };
    var ap = document.getElementById('apt'); if (ap) ap.onclick = function () { if (confirm('Apagar a turma, as tarefas e as entregas? Não se pode desfazer.')) N.sb.from('turmas').delete().eq('id', t.id).then(function () { location.hash = '#turmas'; }); };
  }
  window.NDO_TURMAS = { cartao: function () { return '<a class="card" href="#turmas" style="text-decoration:none;color:inherit"><h3>As minhas turmas</h3><span class="muted">Tarefas, gravações para o professor e comentários. Privado.</span></a>'; } };
  window.NDO_ROTAS = window.NDO_ROTAS || {}; window.NDO_ROTAS.turmas = pgLista; window.NDO_ROTAS.turma = pgTurma;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.turmas = ''; window.NDO_NAV.turma = '';
  if (/^#turmas?(\/|$)/.test(location.hash)) A.route();
})();

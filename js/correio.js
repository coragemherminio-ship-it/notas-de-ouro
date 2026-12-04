/* Caixa de correio (mensagens com ficheiros), páginas e redes do perfil, perfil público de pessoa. */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem, M = window.NDO_MATERIAL; if (!A || !N) return;
  var view = A.view, esc = A.esc, BUC = 'correio', ab = 'rec';
  var REDES = { youtube: 'YouTube', instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', x: 'X (Twitter)', linkedin: 'LinkedIn', site: 'Site pessoal' };
  function dh(x) { try { return new Date(x).toLocaleString('pt-PT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
  function kb(n) { n = n || 0; return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function seguro(n) { return String(n || 'ficheiro').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9._-]+/g, '_').slice(-60); }
  function erro(e) { var t = (e && e.message) || ''; return /relation|does not exist|schema cache|function|bucket/i.test(t) ? 'O correio ainda não está ativo no servidor.' : t || 'Algo correu mal.'; }
  function precisa() { view.innerHTML = '<div class="stack"><div class="tip">Para usares isto <a href="#entrar">entra ou cria conta</a> (é grátis).</div></div>'; }
  async function nomes(ids) { var m = {}; ids = ids.filter(function (x, i, a) { return x && a.indexOf(x) === i; }); if (!ids.length) return m; var r = await N.sb.from('profiles').select('id,nome').in('id', ids); (r.data || []).forEach(function (x) { m[x.id] = x.nome || 'Utilizador'; }); return m; }
  function urlOk(u) { return /^https:\/\/[^\s]+\.[^\s]+$/i.test(u) && u.length <= 300; }

  // ---------- Caixa de correio ----------
  async function pgCorreio(p) {
    await N.espera; if (!N.dentro()) return precisa();
    if (p[1] === 'nova') return pgNova(p[2]);
    if (p[1] === 'ver' && p[2]) return pgMensagem(p[2]);
    var u = N.uid(), r = await N.sb.from('mensagens').select('*').order('criado', { ascending: false }).limit(100);
    if (r.error) { view.innerHTML = '<div class="stack"><div class="soon">' + esc(erro(r.error)) + '</div></div>'; return; }
    var l = r.data || [], rec = l.filter(function (x) { return x.para === u; }), env = l.filter(function (x) { return x.de === u; }), nao = rec.filter(function (x) { return !x.lida; }).length;
    var lista = ab === 'rec' ? rec : env, nm = await nomes(lista.map(function (x) { return ab === 'rec' ? x.de : x.para; }));
    view.innerHTML = '<div class="stack"><a class="back" href="#profile">‹ Perfil</a><div><span class="kicker">Correio</span><h1>A minha caixa de correio</h1><p class="muted" style="margin:6px 0 0">Envia e recebe mensagens, partituras, vídeos e material de aula, entre alunos e professores. Só quem envia e quem recebe vê cada mensagem.</p></div>' +
      '<a class="btn gold full" href="#correio/nova">Nova mensagem</a><div class="row"><button class="chip' + (ab === 'rec' ? ' on' : '') + '" data-ab="rec">Recebidas' + (nao ? ' (' + nao + ' novas)' : '') + '</button><button class="chip' + (ab === 'env' ? ' on' : '') + '" data-ab="env">Enviadas</button></div>' +
      '<div class="card">' + (lista.map(function (x) { return '<a class="gvit" href="#correio/ver/' + x.id + '" style="text-decoration:none;color:inherit"><div class="gvh"><b data-i18n-skip' + (ab === 'rec' && !x.lida ? ' style="color:var(--accent)"' : '') + '>' + esc(x.assunto) + '</b><span class="muted small" data-i18n-skip>' + (ab === 'rec' ? 'De ' : 'Para ') + esc(nm[ab === 'rec' ? x.de : x.para] || 'Utilizador') + ' · ' + dh(x.criado) + '</span></div></a>'; }).join('') || '<p class="muted">' + (ab === 'rec' ? 'Ainda não recebeste mensagens.' : 'Ainda não enviaste mensagens.') + '</p>') + '</div></div>';
    Array.prototype.forEach.call(view.querySelectorAll('[data-ab]'), function (b) { b.onclick = function () { ab = b.dataset.ab; pgCorreio(['correio']); }; });
  }

  async function pgMensagem(id) {
    var u = N.uid(), r = await N.sb.from('mensagens').select('*').eq('id', id).maybeSingle(), m = r.data;
    if (!m) { view.innerHTML = '<div class="stack"><a class="back" href="#correio">‹ Correio</a><div class="soon">Mensagem não encontrada.</div></div>'; return; }
    var an = (await N.sb.from('mensagem_anexos').select('*').eq('mensagem', id)).data || [], nm = await nomes([m.de, m.para]), recebi = m.para === u, outro = recebi ? m.de : m.para;
    if (recebi && !m.lida) N.sb.rpc('marcar_lida', { m: id });
    view.innerHTML = '<div class="stack"><a class="back" href="#correio">‹ Correio</a><div><span class="kicker">' + (recebi ? 'Recebida' : 'Enviada') + ' · ' + dh(m.criado) + '</span><h1 style="overflow-wrap:anywhere;font-size:26px" data-i18n-skip>' + esc(m.assunto) + '</h1><p class="muted small" data-i18n-skip>' + (recebi ? 'De ' : 'Para ') + '<a href="#pessoa/' + outro + '">' + esc(nm[outro] || 'Utilizador') + '</a></p></div>' +
      (m.texto ? '<p class="par" data-i18n-skip>' + esc(m.texto).replace(/\n/g, '<br>') + '</p>' : '') +
      (an.length ? '<div class="card"><h3>Ficheiros (' + an.length + ')</h3>' + an.map(function (x) { return '<div class="gvit" data-an="' + x.id + '"><div class="gvh"><b data-i18n-skip>' + esc(x.nome || 'ficheiro') + '</b><span class="muted small">' + kb(x.tamanho) + '</span></div><div class="gvp"></div><div class="row"><button class="chip" data-v="1">Ver</button><button class="chip" data-d="1">Descarregar</button>' + (M && M.dentro() ? '<button class="chip" data-s="1">Guardar no meu material</button>' : '') + '</div></div>'; }).join('') + '</div>' : '') +
      '<div class="row" style="flex-wrap:wrap">' + (recebi ? '<a class="btn gold" href="#correio/nova/' + m.de + '">Responder</a><button class="btn ghost" id="bl" type="button">Bloquear</button>' : '') + '<button class="btn ghost" id="ap" type="button">Apagar</button></div><p id="cm" class="muted small" role="status"></p></div>';
    var cm = document.getElementById('cm');
    Array.prototype.forEach.call(view.querySelectorAll('[data-an]'), function (box) {
      var x = an.filter(function (y) { return y.id === box.dataset.an; })[0], pl = box.querySelector('.gvp');
      function ob(f) { return N.sb.storage.from(BUC).download(x.ficheiro).then(function (r) { if (r.error) throw r.error; return f(r.data); }).catch(function () { pl.textContent = 'Não consegui abrir este ficheiro.'; }); }
      box.querySelector('[data-v]').onclick = function () {
        if (pl.firstChild) { pl.innerHTML = ''; return; } pl.textContent = 'A abrir…';
        ob(function (b) { var t = x.mime || b.type || '', nome = x.nome || ''; if (window.NDO_EXT && (/pdf$/.test(t) || /^image\//.test(t) || /\.abc$/i.test(nome))) return window.NDO_EXT.mostra(new File([b], nome || 'ficheiro', { type: t }), nome, pl); var uu = URL.createObjectURL(b); pl.innerHTML = /^audio/.test(t) ? '<audio controls src="' + uu + '" style="width:100%"></audio>' : /^video/.test(t) ? '<video controls playsinline src="' + uu + '" style="width:100%"></video>' : '<a class="btn ghost full" target="_blank" rel="noopener" href="' + uu + '">Abrir ' + esc(nome) + '</a>'; });
      };
      box.querySelector('[data-d]').onclick = function () { ob(function (b) { var uu = URL.createObjectURL(b), a = document.createElement('a'); a.href = uu; a.download = x.nome || 'ficheiro'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(uu); }, 4000); }); };
      var bs = box.querySelector('[data-s]'); if (bs) bs.onclick = function () { ob(function (b) { var f = new File([b], x.nome || 'ficheiro', { type: x.mime || b.type }), t = /^audio/.test(f.type) ? 'audio' : /^video/.test(f.type) ? 'video' : (/pdf$/.test(f.type) || /^image\//.test(f.type)) ? 'partitura' : 'documento'; return M.guardaNuvem(f, { tipo: t, titulo: (x.nome || 'ficheiro').replace(/\.[^.]+$/, ''), pasta: 'Recebido por correio' }).then(function () { bs.textContent = 'Guardado'; }); }); };
    });
    var ap = document.getElementById('ap'); ap.onclick = async function () { if (!confirm('Apagar esta mensagem da tua caixa?')) return; var q = await N.sb.rpc('apagar_mensagem', { m: id }); if (q.error) cm.textContent = erro(q.error); else { if (q.data) { var fs = an.filter(function (x) { return x.ficheiro.indexOf(u + '/') === 0; }).map(function (x) { return x.ficheiro; }); if (fs.length) N.sb.storage.from(BUC).remove(fs); } location.hash = '#correio'; } };
    var bl = document.getElementById('bl'); if (bl) bl.onclick = async function () { if (!confirm('Bloquear ' + (nm[m.de] || 'esta pessoa') + '? Deixa de te conseguir enviar mensagens.')) return; var q = await N.sb.from('bloqueios').upsert({ de: u, quem: m.de }); cm.textContent = q.error ? erro(q.error) : 'Pessoa bloqueada.'; };
  }

  async function pgNova(para) {
    var u = N.uid(), dest = null, ficheiros = [];
    if (para) { var n = await nomes([para]); if (n[para]) dest = { id: para, nome: n[para] }; }
    view.innerHTML = '<div class="stack"><a class="back" href="#correio">‹ Correio</a><div><span class="kicker">Correio</span><h1>Nova mensagem</h1></div>' +
      '<div class="card"><label class="small muted" for="cp">Para (escreve o nome da pessoa)</label><input id="cp" class="mxsel" maxlength="60" autocomplete="off" placeholder="Nome" value="' + esc(dest ? dest.nome : '') + '"><div id="cr" class="row" style="flex-wrap:wrap"></div><p id="cd" class="small" style="margin:0"></p>' +
      '<label class="small muted" for="ca">Assunto</label><input id="ca" class="mxsel" maxlength="120"><label class="small muted" for="ct">Mensagem</label><textarea id="ct" class="mxsel" rows="5" maxlength="5000"></textarea>' +
      '<input id="cf" type="file" multiple class="sr-only" aria-label="Juntar ficheiros"><label for="cf" class="btn ghost full" role="button" tabindex="0">Juntar ficheiros (partitura, vídeo, áudio, documento)</label>' + (M && M.dentro() ? '<button class="btn ghost full" id="cm2" type="button">Juntar do meu material</button><div id="cml"></div>' : '') + '<div id="cfl"></div><p class="muted small" style="margin:0">Até 50 MB por ficheiro.</p>' +
      '<button class="btn gold full" id="env" type="button">Enviar</button><p id="cs" class="muted small" role="status" style="margin:0"></p></div></div>';
    var cs = document.getElementById('cs');
    function desenhaF() { document.getElementById('cfl').innerHTML = ficheiros.map(function (f, i) { return '<div class="row" style="justify-content:space-between"><span class="small" data-i18n-skip>' + esc(f.name) + ' · ' + kb(f.size) + '</span><button class="chip" data-x="' + i + '">Tirar</button></div>'; }).join(''); Array.prototype.forEach.call(document.querySelectorAll('[data-x]'), function (b) { b.onclick = function () { ficheiros.splice(+b.dataset.x, 1); desenhaF(); }; }); }
    document.getElementById('cf').onchange = function () { Array.prototype.forEach.call(this.files || [], function (f) { if (f.size > 52428800) cs.textContent = '"' + f.name + '" tem mais de 50 MB.'; else ficheiros.push(f); }); this.value = ''; desenhaF(); };
    var cm2 = document.getElementById('cm2'); if (cm2) cm2.onclick = function () {
      var el = document.getElementById('cml'); el.textContent = 'A procurar…';
      M.listaNuvem().then(function (l) { l = l.filter(function (x) { return x.tipo !== 'gravacao' || true; }); if (!l.length) { el.textContent = 'O teu material no perfil está vazio.'; return; } el.innerHTML = l.slice(0, 40).map(function (x, i) { return '<button class="chip" data-m="' + i + '" data-i18n-skip>' + esc(x.titulo) + '</button>'; }).join(' '); Array.prototype.forEach.call(el.querySelectorAll('[data-m]'), function (b) { b.onclick = function () { var x = l[+b.dataset.m]; b.disabled = true; M.blob(x).then(function (bl) { ficheiros.push(new File([bl], x.titulo + (x.mime === 'application/pdf' ? '.pdf' : /^image\//.test(x.mime || '') ? '.' + x.mime.split('/')[1] : /^audio\//.test(x.mime || '') ? '.webm' : ''), { type: x.mime || bl.type })); desenhaF(); el.textContent = ''; }); }; }); });
    };
    var pi = document.getElementById('cp'), tm = null;
    pi.oninput = function () { dest = null; document.getElementById('cd').textContent = ''; clearTimeout(tm); var q = pi.value.trim(); if (q.length < 2) { document.getElementById('cr').innerHTML = ''; return; } tm = setTimeout(async function () { var r = await N.sb.from('profiles').select('id,nome').ilike('nome', '%' + q.replace(/[%_]/g, '') + '%').neq('id', u).limit(8); document.getElementById('cr').innerHTML = (r.data || []).map(function (x, i) { return '<button class="chip" data-p="' + i + '" data-i18n-skip>' + esc(x.nome || 'Utilizador') + '</button>'; }).join('') || '<span class="muted small">Ninguém encontrado.</span>'; Array.prototype.forEach.call(document.querySelectorAll('[data-p]'), function (b) { b.onclick = function () { var x = r.data[+b.dataset.p]; dest = { id: x.id, nome: x.nome }; pi.value = x.nome; document.getElementById('cr').innerHTML = ''; document.getElementById('cd').textContent = 'Vais enviar para ' + x.nome + '.'; }; }); }, 300); };
    if (dest) document.getElementById('cd').textContent = 'Vais enviar para ' + dest.nome + '.';
    document.getElementById('env').onclick = async function () {
      var b = this, as = document.getElementById('ca').value.trim(), tx = document.getElementById('ct').value.trim();
      if (!dest) { cs.textContent = 'Escolhe a pessoa na lista que aparece quando escreves o nome.'; return; }
      if (!as) { cs.textContent = 'Falta o assunto.'; return; }
      b.disabled = true; cs.textContent = 'A enviar…';
      var r = await N.sb.from('mensagens').insert({ de: u, para: dest.id, assunto: as, texto: tx || null }).select().single();
      if (r.error) { b.disabled = false; cs.textContent = /row-level|policy/i.test(r.error.message || '') ? 'Não foi possível enviar a esta pessoa.' : erro(r.error); return; }
      var falhou = 0;
      for (var i = 0; i < ficheiros.length; i++) {
        var f = ficheiros[i], cam = u + '/' + r.data.id + '/' + Date.now() + '-' + seguro(f.name); cs.textContent = 'A enviar ficheiro ' + (i + 1) + ' de ' + ficheiros.length + '…';
        var up = await N.sb.storage.from(BUC).upload(cam, f, { contentType: f.type || 'application/octet-stream' });
        if (up.error) { falhou++; continue; }
        var ia = await N.sb.from('mensagem_anexos').insert({ mensagem: r.data.id, ficheiro: cam, nome: f.name, mime: f.type || null, tamanho: f.size }); if (ia.error) falhou++;
      }
      if (falhou) { cs.textContent = 'Mensagem enviada, mas ' + falhou + ' ficheiro(s) não seguiram. Tenta enviá-los noutra mensagem.'; b.disabled = false; } else location.hash = '#correio';
    };
  }

  // ---------- Redes e páginas pessoais ----------
  async function pgRedes() {
    await N.espera; if (!N.dentro()) return precisa();
    var u = N.uid(), r = await N.sb.from('perfil_links').select('*').eq('dono', u);
    if (r.error) { view.innerHTML = '<div class="stack"><div class="soon">' + esc(erro(r.error)) + '</div></div>'; return; }
    var d = {}; (r.data || []).forEach(function (x) { d[x.rede] = x; });
    view.innerHTML = '<div class="stack"><a class="back" href="#profile">‹ Perfil</a><div><span class="kicker">Perfil</span><h1>As minhas páginas e redes</h1><p class="muted" style="margin:6px 0 0">Junta o teu YouTube e as tuas redes sociais. <b>Tu escolhes</b> o que fica visível ao público. Por defeito nada é público.</p></div><div class="card">' +
      Object.keys(REDES).map(function (k) { var x = d[k] || {}; return '<div class="gvit"><label class="small muted" for="u-' + k + '">' + REDES[k] + '</label><input id="u-' + k + '" class="mxsel" maxlength="300" inputmode="url" placeholder="https://…" value="' + esc(x.url || '') + '"><label class="chk"><input type="checkbox" id="p-' + k + '"' + (x.publico ? ' checked' : '') + '><span>Visível ao público</span></label></div>'; }).join('') +
      '<button class="btn gold full" id="gl" type="button">Guardar</button><p id="gm" class="muted small" role="status" style="margin:0"></p></div><a class="btn ghost full" href="#pessoa/' + u + '">Ver como o público me vê</a></div>';
    document.getElementById('gl').onclick = async function () {
      var gm = document.getElementById('gm'), erros = 0; gm.textContent = 'A guardar…';
      for (var k in REDES) {
        var v = document.getElementById('u-' + k).value.trim(), pub = document.getElementById('p-' + k).checked;
        if (!v) { if (d[k]) await N.sb.from('perfil_links').delete().eq('dono', u).eq('rede', k); continue; }
        if (!urlOk(v)) { gm.textContent = REDES[k] + ': escreve o endereço completo, a começar por https://'; return; }
        var q = await N.sb.from('perfil_links').upsert({ dono: u, rede: k, url: v, publico: pub }, { onConflict: 'dono,rede' }); if (q.error) erros++;
      }
      gm.textContent = erros ? 'Alguns não foram guardados.' : 'Guardado.';
    };
  }

  // ---------- Perfil público de uma pessoa ----------
  async function pgPessoa(p) {
    await N.espera; if (!N.dentro()) return precisa();
    var id = p[1], pr = (await N.sb.from('profiles').select('id,nome,avatar,bio,instrumento').eq('id', id).maybeSingle()).data;
    if (!pr) { view.innerHTML = '<div class="stack"><a class="back" href="#home">‹ Início</a><div class="soon">Perfil não encontrado.</div></div>'; return; }
    var ls = (await N.sb.from('perfil_links').select('rede,url,publico').eq('dono', id)).data || [], meu = id === N.uid();
    ls = ls.filter(function (x) { return x.publico; });
    var prof = (await N.sb.from('professores').select('estado').eq('user_id', id).maybeSingle()).data;
    view.innerHTML = '<div class="stack"><a class="back" href="javascript:history.back()">‹ Voltar</a><div class="avedit">' + (window.NDO_AVATAR ? window.NDO_AVATAR(pr, 'xl') : '') + '<div class="quem"><h1 style="margin:0;font-size:24px;overflow-wrap:anywhere" data-i18n-skip>' + esc(pr.nome || 'Utilizador') + '</h1>' + (pr.instrumento ? '<span class="small muted">' + esc(pr.instrumento) + '</span>' : '') + '</div></div>' +
      (pr.bio ? '<p class="par" data-i18n-skip>' + esc(pr.bio).replace(/\n/g, '<br>') + '</p>' : '') +
      (ls.length ? '<div class="card"><h3>Páginas e redes</h3>' + ls.map(function (x) { return '<a class="btn ghost full" target="_blank" rel="noopener noreferrer nofollow" href="' + esc(x.url) + '">' + esc(REDES[x.rede] || x.rede) + '</a>'; }).join('') + '<p class="muted small" style="margin:0">Estas ligações levam-te para fora do Saxovyon. A Saxovyon não controla esses sites.</p></div>' : '') +
      '<div class="row" style="flex-wrap:wrap">' + (meu ? '<a class="btn gold" href="#redes">Editar páginas e redes</a>' : '<a class="btn gold" href="#correio/nova/' + id + '">Enviar mensagem</a>') + (prof && prof.estado === 'aprovado' ? '<a class="btn ghost" href="#professor/' + id + '">Ver perfil de professor</a>' : '') + '</div></div>';
  }

  async function cartoes(el) {
    var h = '<a class="card" href="#correio" style="text-decoration:none;color:inherit"><h3 id="cor-t">A minha caixa de correio</h3><span class="muted">Mensagens, partituras, vídeos e material entre alunos e professores.</span></a><a class="card" href="#redes" style="text-decoration:none;color:inherit"><h3>As minhas páginas e redes</h3><span class="muted">YouTube e redes sociais, visíveis ao público só se quiseres.</span></a>';
    el.innerHTML = h;
    try { var r = await N.sb.from('mensagens').select('id', { count: 'exact', head: true }).eq('para', N.uid()).eq('lida', false); if (r.count) { var t = el.querySelector('#cor-t'); if (t) t.textContent = 'A minha caixa de correio (' + r.count + ' nova' + (r.count > 1 ? 's' : '') + ')'; } } catch (e) {}
  }
  window.NDO_CORREIO = { cartoes: cartoes };
  window.NDO_ROTAS = window.NDO_ROTAS || {}; window.NDO_ROTAS.correio = pgCorreio; window.NDO_ROTAS.redes = pgRedes; window.NDO_ROTAS.pessoa = pgPessoa;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.correio = 'profile'; window.NDO_NAV.redes = 'profile'; window.NDO_NAV.pessoa = 'profile';
  if (/^#(correio|redes|pessoa)(\/|$)/.test(location.hash)) A.route();
})();

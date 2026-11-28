/* Administração (moderadores e administradores) e perfil público dos membros. */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem, view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  var F = window.NDO_FMT || { data: function (d) { return d; }, txt: esc };
  var PAPEL = { membro: 'Membro', moderador: 'Moderador', admin: 'Administrador' };
  var SQLMSG = '<div class="card"><b>Falta ativar esta função na base de dados.</b><p class="small" style="margin:6px 0 0">Corre o ficheiro <code>supabase/admin.sql</code> no SQL Editor do projeto notas-de-ouro e recarrega a página.</p></div>';

  function abas(t, adm) {
    var l = [['resumo', 'Resumo'], ['denuncias', 'Denúncias']]; if (adm) l.push(['utilizadores', 'Utilizadores']);
    return '<div class="chips" role="tablist">' + l.map(function (x) { return '<button type="button" role="tab" data-t="' + x[0] + '" aria-pressed="' + (t === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>';
  }
  async function contagem(tab, f) { var q = N.sb.from(tab).select('id', { count: 'exact', head: true }); if (f) q = f(q); var r = await q; return r.count == null ? '–' : r.count; }

  async function resumo(box, adm) {
    box.innerHTML = '<p class="muted">A carregar…</p>';
    var r = await N.sb.rpc('admin_resumo'), d = r.data;
    if (r.error || !d) {
      d = { utilizadores: await contagem('profiles'), topicos: await contagem('topicos'), respostas: await contagem('respostas'), composicoes: await contagem('composicoes'),
        denuncias: await contagem('denuncias', function (q) { return q.eq('tratada', false); }) };
    }
    var K = [['utilizadores', 'Utilizadores'], ['novos7', 'Novos (7 dias)'], ['topicos', 'Tópicos'], ['respostas', 'Respostas'], ['composicoes', 'Composições'], ['publicas', 'Composições públicas'], ['denuncias', 'Denúncias por tratar'], ['ocultos', 'Conteúdos ocultos']];
    var h = '<div class="kpis">' + K.filter(function (k) { return d[k[0]] != null; }).map(function (k) { return '<div class="kpi' + (k[0] === 'denuncias' && d[k[0]] > 0 ? ' alerta' : '') + '"><b>' + esc(d[k[0]]) + '</b><span>' + k[1] + '</span></div>'; }).join('') + '</div>';
    if (adm) h += '<div class="card"><b>Ligações de gestão</b><div class="row" style="margin-top:8px;flex-wrap:wrap">' +
      '<a class="btn ghost sm" target="_blank" rel="noopener noreferrer" href="https://supabase.com/dashboard/project/nddhbdbbtroiincgvcea">Base de dados</a>' +
      '<a class="btn ghost sm" target="_blank" rel="noopener noreferrer" href="https://dash.cloudflare.com">Domínio e email</a>' +
      '<a class="btn ghost sm" target="_blank" rel="noopener noreferrer" href="https://github.com/coragemherminio-ship-it/notas-de-ouro">Código</a></div></div>';
    h += '<div class="card"><b>Boas práticas de moderação</b><ul class="small" style="margin:6px 0 0;padding-left:18px"><li>Trata as denúncias de direitos de autor primeiro: oculta o conteúdo e responde em poucos dias.</li><li>Oculta em vez de apagar, para poder reverter um engano.</li><li>Não partilhes dados de membros fora da plataforma.</li></ul></div>';
    if (r.error) h += '<p class="small muted">Alguns números estão simplificados porque falta ativar o ficheiro admin.sql.</p>';
    box.innerHTML = h;
  }

  async function utilizadores(box) {
    box.innerHTML = '<p class="muted">A carregar…</p>';
    var r = await N.sb.rpc('admin_utilizadores');
    if (r.error) { box.innerHTML = SQLMSG; return; }
    var eu = N.uid(), h = '<p class="small muted" style="margin:0">' + r.data.length + ' utilizador(es). Só administradores veem esta lista.</p>';
    h += r.data.map(function (u) {
      var meu = u.id === eu;
      return '<div class="card utl"><div class="quem"><b>' + esc(u.nome) + (meu ? ' (tu)' : '') + '</b><span class="mail">' + esc(u.email || '') + '</span>' +
        '<span class="small muted">' + esc(u.instrumento) + ' · desde ' + F.data(u.criado) + (u.ultimo_acesso ? ' · último acesso ' + F.data(u.ultimo_acesso) : '') + '</span></div>' +
        '<label class="small">Papel<select data-id="' + esc(u.id) + '"' + (meu ? ' disabled' : '') + '>' + ['membro', 'moderador', 'admin'].map(function (p) { return '<option value="' + p + '"' + (u.papel === p ? ' selected' : '') + '>' + PAPEL[p] + '</option>'; }).join('') + '</select></label></div>';
    }).join('');
    box.innerHTML = h;
    box.querySelectorAll('select[data-id]').forEach(function (s) {
      var antes = s.value;
      s.onchange = async function () {
        if (!confirm('Mudar o papel desta pessoa para ' + PAPEL[s.value] + '?')) { s.value = antes; return; }
        s.disabled = true;
        var q = await N.sb.rpc('definir_papel', { alvo: s.getAttribute('data-id'), novo: s.value });
        s.disabled = false;
        if (q.error) { alert('Não foi possível mudar: ' + q.error.message); s.value = antes; } else antes = s.value;
      };
    });
  }

  async function pgAdmin(p) {
    await N.espera;
    if (!N.mod()) { view.innerHTML = '<div class="stack"><a class="back" href="#profile">‹ Perfil</a><div class="soon">Só moderadores e administradores têm acesso a esta página.</div></div>'; return; }
    var adm = N.perfil.papel === 'admin', t = p[1] || 'resumo'; if (t === 'utilizadores' && !adm) t = 'resumo';
    view.innerHTML = '<div class="stack"><a class="back" href="#profile">‹ Perfil</a><div><span class="kicker">' + PAPEL[N.perfil.papel] + '</span><h1>Administração</h1></div>' + abas(t, adm) + '<div id="ab" class="stack"></div></div>';
    $$('[data-t]').forEach(function (b) { b.onclick = function () { location.hash = '#admin/' + b.getAttribute('data-t'); }; });
    var box = $('#ab');
    if (t === 'denuncias') window.NDO_DEN(box); else if (t === 'utilizadores') utilizadores(box); else resumo(box, adm);
  }

  async function pgMembro(p) {
    var id = p[1];
    view.innerHTML = '<div class="stack"><a class="back" href="#forum">‹ Fórum</a><div id="mb" class="stack"><p class="muted">A carregar…</p></div></div>';
    if (!N.sb || !id) { $('#mb').innerHTML = '<div class="soon">Perfil não encontrado.</div>'; return; }
    var r = await N.sb.from('profiles').select('id,nome,instrumento,bio,avatar,papel,criado').eq('id', id).maybeSingle();
    if (!r.data) { $('#mb').innerHTML = '<div class="soon">Perfil não encontrado.</div>'; return; }
    var u = r.data;
    var c = await N.sb.from('composicoes').select('id,titulo', { count: 'exact' }).eq('autor', id).eq('publica', true).order('criado', { ascending: false }).limit(10);
    var t = await N.sb.from('topicos').select('id', { count: 'exact', head: true }).eq('autor', id);
    $('#mb').innerHTML = '<div class="avedit">' + window.NDO_AVATAR(u, 'xl') + '<div class="quem"><h1 style="margin:0;font-size:24px;overflow-wrap:anywhere">' + esc(u.nome) + '</h1><span class="small muted">' + esc(u.instrumento === 'outro' ? 'Músico' : u.instrumento) + ' · membro desde ' + F.data(u.criado) + '</span>' + (u.papel !== 'membro' ? '<span class="selo">' + PAPEL[u.papel] + '</span>' : '') + '</div></div>' +
      (u.bio ? '<p class="par">' + F.txt(u.bio) + '</p>' : '') +
      '<div class="kpis"><div class="kpi"><b>' + (t.count || 0) + '</b><span>Tópicos</span></div><div class="kpi"><b>' + (c.count || 0) + '</b><span>Composições públicas</span></div></div>' +
      (c.data && c.data.length ? '<h3 class="nivelh">Composições públicas</h3>' + c.data.map(function (x) { return '<div class="lesson"><span class="t"><b>' + esc(x.titulo) + '</b></span></div>'; }).join('') : '');
  }

  var R = window.NDO_ROTAS = window.NDO_ROTAS || {}; R.admin = pgAdmin; R.membro = pgMembro;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.admin = 'profile'; window.NDO_NAV.membro = 'forum';
})();

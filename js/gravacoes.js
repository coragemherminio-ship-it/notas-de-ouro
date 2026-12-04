/* As minhas gravações: privadas por defeito, guardadas no perfil (conta) ou só neste aparelho. */
(function () {
  'use strict';
  var A = window.NDO, M = window.NDO_MATERIAL; if (!A || !M) return;
  var view = A.view, esc = A.esc;
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function nomePadrao() { var d = new Date(); return 'Gravação ' + p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function dur(s) { s = Math.round(s || 0); return Math.floor(s / 60) + ':' + p2(s % 60); }
  function dataTxt(x) { var d = new Date(x.criado); return isNaN(d) ? '' : p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear(); }
  function kb(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }

  /* depois de gravar: ouvir, dar nome e escolher onde guardar (nada é guardado sem escolheres) */
  function guardarUI(el, blob, ext, duracao, ref) {
    var url = URL.createObjectURL(blob), dentro = M.dentro();
    el.innerHTML = '<div class="gvui"><audio controls src="' + url + '" style="width:100%"></audio>' +
      '<label class="small muted" for="gv-n">Nome da gravação</label><input id="gv-n" class="mxsel" maxlength="120" value="' + esc(nomePadrao()) + '" autocomplete="off">' +
      '<div class="row"><button class="btn gold" type="button" id="gv-p"' + (dentro ? '' : ' disabled') + '>Guardar no meu perfil</button><button class="btn ghost" type="button" id="gv-a">Só neste aparelho</button></div>' +
      (dentro ? '' : '<p class="muted small" style="margin:0">Entra na tua conta para guardares no perfil e ouvires em qualquer aparelho.</p>') +
      '<p class="muted small" style="margin:0">Fica privada: só tu a ouves. Ninguém a vê no site.</p>' +
      '<div class="row"><a class="btn ghost" download="gravacao-saxovyon.' + ext + '" href="' + url + '">Descarregar</a><button class="btn ghost" type="button" id="gv-d">Descartar</button></div><p id="gv-m" class="muted small" role="status" style="margin:0"></p></div>';
    var msg = el.querySelector('#gv-m');
    function ficheiro() { var n = (el.querySelector('#gv-n').value || nomePadrao()).trim(); return { f: new File([blob], n.replace(/[^\w.-]+/g, '_') + '.' + ext, { type: blob.type || 'audio/webm' }), n: n }; }
    function feito(t) { msg.textContent = t; el.querySelector('#gv-p').disabled = true; el.querySelector('#gv-a').disabled = true; }
    el.querySelector('#gv-p').onclick = function () {
      var x = ficheiro(); msg.textContent = 'A guardar…';
      M.guardaNuvem(x.f, { tipo: 'gravacao', titulo: x.n, ref: ref || location.hash, duracao: Math.round(duracao || 0) }).then(function () { feito('Guardada no teu perfil, em privado. Encontras em "As minhas gravações".'); })
        .catch(function (e) { var t = (e && e.message) || ''; msg.textContent = /bucket|relation|does not exist|schema cache|not found/i.test(t) ? 'O armazenamento do perfil ainda não está ativo. Usa "Só neste aparelho".' : 'Não consegui guardar: ' + t; });
    };
    el.querySelector('#gv-a').onclick = function () {
      var x = ficheiro(); msg.textContent = 'A guardar…';
      M.guardaLocal(x.f, { tipo: 'gravacao', titulo: x.n, duracao: Math.round(duracao || 0) }).then(function () { feito('Guardada neste aparelho, em privado. Encontras em "As minhas gravações".'); }).catch(function () { msg.textContent = 'Não consegui guardar neste aparelho.'; });
    };
    el.querySelector('#gv-d').onclick = function () { try { URL.revokeObjectURL(url); } catch (e) {} el.innerHTML = ''; };
  }

  function lista(el) {
    el.innerHTML = '<p class="muted small">A procurar…</p>';
    M.lista('gravacao').then(function (l) {
      if (!el.isConnected && !document.body.contains(el)) return;
      if (!l.length) { el.innerHTML = '<p class="muted">Ainda não guardaste nenhuma gravação. Abre o <a href="#mix">misturador</a>, carrega em "Gravar-me a tocar" e escolhe onde guardar.</p>'; return; }
      el.innerHTML = l.map(function (x, i) {
        return '<div class="gvit" data-i="' + i + '"><div class="gvh"><b data-i18n-skip>' + esc(x.titulo) + '</b><span class="muted small">' + dataTxt(x) + (x.duracao ? ' · ' + dur(x.duracao) : '') + ' · ' + (x.onde === 'perfil' ? 'No meu perfil' : 'Neste aparelho') + '</span></div>' +
          '<div class="gvp"></div><div class="row"><button class="chip" data-a="ouvir">▶ Ouvir</button>' + (x.onde === 'perfil' ? '<button class="chip" data-a="nome">Mudar nome</button><button class="chip" data-a="enviar">Enviar</button>' : '') + '<button class="chip" data-a="baixar">Descarregar</button><button class="chip" data-a="apagar">Apagar</button></div></div>';
      }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('.gvit'), function (box) {
        var x = l[+box.dataset.i], pl = box.querySelector('.gvp');
        function ob(f) { return M.blob(x).then(f).catch(function () { pl.textContent = 'Não consegui abrir esta gravação.'; }); }
        box.querySelector('[data-a=ouvir]').onclick = function () { if (pl.querySelector('audio')) { pl.innerHTML = ''; return; } pl.textContent = 'A abrir…'; ob(function (b) { var u = URL.createObjectURL(b); pl.innerHTML = '<audio controls autoplay src="' + u + '" style="width:100%"></audio>'; }); };
        box.querySelector('[data-a=baixar]').onclick = function () { ob(function (b) { var u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = (x.titulo || 'gravacao') + '.' + (/ogg/.test(b.type) ? 'ogg' : /mp4/.test(b.type) ? 'm4a' : 'webm'); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); }); };
        box.querySelector('[data-a=apagar]').onclick = function () { if (!confirm('Apagar "' + x.titulo + '"? Não se pode desfazer.')) return; M.apaga(x).then(function () { lista(el); }).catch(function () { pl.textContent = 'Não consegui apagar.'; }); };
        var bn = box.querySelector('[data-a=nome]'); if (bn) bn.onclick = function () { var n = prompt('Novo nome:', x.titulo); if (!n || !n.trim()) return; window.Nuvem.sb.from('material').update({ titulo: n.trim().slice(0, 120) }).eq('id', x.id).then(function () { lista(el); }); };
        var be = box.querySelector('[data-a=enviar]'); if (be) be.onclick = function () {
          if (!confirm('Vamos criar uma ligação que dura 48 horas. Quem tiver a ligação consegue ouvir esta gravação até lá. Continuar?')) return;
          M.ligacaoTemporaria(x, 48).then(function (u) {
            if (navigator.share) return navigator.share({ title: x.titulo, text: 'Gravação do Saxovyon (a ligação dura 48 horas)', url: u }).catch(function () {});
            return (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { pl.textContent = 'Ligação copiada. Dura 48 horas.'; }, function () { pl.innerHTML = '<input class="mxsel" readonly value="' + esc(u) + '" onclick="this.select()">'; });
          }).catch(function () { pl.textContent = 'Não consegui criar a ligação.'; });
        };
      });
    });
  }

  function pgInterna() {
    view.innerHTML = '<div class="stack"><div><span class="kicker">Perfil</span><h1>As minhas gravações</h1><p class="muted" style="margin:6px 0 0">Tudo o que gravas fica <b>privado</b>: só tu ouves. Podes enviar uma gravação ao teu professor com uma ligação que dura 48 horas.</p></div>' +
      '<a class="btn gold full" href="#mix">● Gravar com o misturador</a><div class="card"><h3>As minhas gravações</h3><div id="gv-lista"></div></div></div>';
    lista(document.getElementById('gv-lista'));
  }
  window.NDO_GRAV = { guardarUI: guardarUI, lista: lista, cartao: function () { return '<a class="card" href="#gravacoes" style="text-decoration:none;color:inherit"><h3>As minhas gravações</h3><span class="muted">Ouve-te, corrige-te e envia ao professor. Privado.</span></a>'; } };
  async function pg() {
    var Nv = window.Nuvem; if (Nv && Nv.espera) await Nv.espera;
    if (!(Nv && Nv.dentro && Nv.dentro())) { view.innerHTML = '<div class="stack"><a class="back" href="#profile">‹ Perfil</a><h1>As minhas gravações</h1><div class="tip">Esta área é pessoal. Para a usares <a href="#entrar">entra ou cria conta</a> (é grátis).</div></div>'; return; }
    return pgInterna();
  }
  window.NDO_ROTAS = window.NDO_ROTAS || {}; window.NDO_ROTAS.gravacoes = pg;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.gravacoes = '';
  if (/^#gravacoes(\/|$)/.test(location.hash)) A.route();
})();

/* O meu material: arquivo privado (partituras, documentos, áudio, vídeo) com pastas; enviar a alunos por ligação temporária. */
(function () {
  'use strict';
  var A = window.NDO, M = window.NDO_MATERIAL; if (!A || !M) return;
  var view = A.view, esc = A.esc, filtro = '';
  function kb(n) { n = n || 0; return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function tipoDe(f) { var t = f.type || '', n = (f.name || '').toLowerCase(); if (/pdf$/.test(t) || /\.pdf$/.test(n) || /^image\//.test(t) || /\.(abc)$/.test(n)) return 'partitura'; if (/^audio\//.test(t)) return 'audio'; if (/^video\//.test(t)) return 'video'; return 'documento'; }
  var ROT = { partitura: 'Partitura', documento: 'Documento', audio: 'Áudio', video: 'Vídeo', outro: 'Outro' };

  function pgInterna() {
    var dentro = M.dentro();
    view.innerHTML = '<div class="stack"><div><span class="kicker">Perfil</span><h1>O meu material</h1><p class="muted" style="margin:6px 0 0">O teu arquivo <b>privado</b>: partituras, documentos, áudio e vídeo das aulas. Só tu vês. Envias a quem quiseres com uma ligação que expira.</p></div>' +
      '<div class="card"><h3>Adicionar</h3><input id="mt-f" type="file" class="sr-only" multiple aria-label="Escolher ficheiros"><label for="mt-f" class="btn full" role="button" tabindex="0">Escolher ficheiros</label>' +
      '<label class="small muted" for="mt-p">Pasta (por exemplo, "Turma 3" ou "Curso de verão")</label><input id="mt-p" class="mxsel" maxlength="60" list="mt-ps" autocomplete="off"><datalist id="mt-ps"></datalist>' +
      '<label class="small muted" for="mt-o">Onde guardar</label><select id="mt-o" class="mxsel"><option value="perfil"' + (dentro ? '' : ' disabled') + '>No meu perfil (em qualquer aparelho)</option><option value="aparelho">Só neste aparelho</option></select>' +
      (dentro ? '' : '<p class="muted small" style="margin:0">Entra na tua conta para guardares no perfil.</p>') + '<p id="mt-m" class="muted small" role="status" style="margin:0"></p></div>' +
      '<div class="card"><h3>Os meus ficheiros</h3><div id="mt-fil" class="row" style="flex-wrap:wrap"></div><div id="mt-l"></div></div></div>';
    if (!dentro) document.getElementById('mt-o').value = 'aparelho';
    var msg = document.getElementById('mt-m');
    document.getElementById('mt-f').onchange = function () {
      var fs = Array.prototype.slice.call(this.files || []), onde = document.getElementById('mt-o').value, pasta = document.getElementById('mt-p').value.trim().slice(0, 60) || null, i = 0, ok = 0, input = this;
      function seg() {
        if (i >= fs.length) { msg.textContent = ok + ' de ' + fs.length + ' guardado(s), em privado.'; input.value = ''; return lista(); }
        var f = fs[i++]; msg.textContent = 'A guardar ' + i + ' de ' + fs.length + '…';
        var meta = { tipo: tipoDe(f), titulo: f.name.replace(/\.[^.]+$/, '').slice(0, 120), pasta: pasta };
        (onde === 'perfil' ? M.guardaNuvem(f, meta) : M.guardaLocal(f, meta)).then(function () { ok++; seg(); }, function (e) { msg.textContent = 'Não consegui guardar "' + f.name + '": ' + ((e && e.message) || ''); seg(); });
      }
      seg();
    };
    lista();
  }

  function lista() {
    var el = document.getElementById('mt-l'); if (!el) return;
    el.innerHTML = '<p class="muted small">A procurar…</p>';
    M.lista().then(function (l) {
      l = l.filter(function (x) { return x.tipo !== 'gravacao'; });
      var pastas = {}; l.forEach(function (x) { pastas[x.pasta || ''] = 1; });
      var dl = document.getElementById('mt-ps'); if (dl) dl.innerHTML = Object.keys(pastas).filter(Boolean).map(function (p) { return '<option value="' + esc(p) + '">'; }).join('');
      var fil = document.getElementById('mt-fil');
      fil.innerHTML = ['Tudo'].concat(Object.keys(pastas).filter(Boolean)).map(function (p) { var v = p === 'Tudo' ? '' : p; return '<button class="chip' + (filtro === v ? ' on' : '') + '" data-p="' + esc(v) + '" aria-pressed="' + (filtro === v) + '">' + esc(p) + '</button>'; }).join('');
      Array.prototype.forEach.call(fil.querySelectorAll('button'), function (b) { b.onclick = function () { filtro = b.dataset.p; lista(); }; });
      var v = l.filter(function (x) { return !filtro || x.pasta === filtro; });
      if (!v.length) { el.innerHTML = '<p class="muted">Ainda não tens ficheiros' + (filtro ? ' nesta pasta' : '') + '.</p>'; return; }
      el.innerHTML = v.map(function (x, i) { return '<div class="gvit" data-i="' + i + '"><div class="gvh"><b data-i18n-skip>' + esc(x.titulo) + '</b><span class="muted small">' + esc(ROT[x.tipo] || 'Ficheiro') + (x.pasta ? ' · ' + esc(x.pasta) : '') + ' · ' + kb(x.tamanho) + ' · ' + (x.onde === 'perfil' ? 'No meu perfil' : 'Neste aparelho') + '</span></div><div class="gvp"></div><div class="row" style="flex-wrap:wrap"><button class="chip" data-a="ver">Ver</button>' + (x.onde === 'perfil' ? '<button class="chip" data-a="pasta">Mudar pasta</button><button class="chip" data-a="enviar">Enviar</button>' : '') + '<button class="chip" data-a="baixar">Descarregar</button><button class="chip" data-a="apagar">Apagar</button></div></div>'; }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('.gvit'), function (box) {
        var x = v[+box.dataset.i], pl = box.querySelector('.gvp');
        function ob(f) { return M.blob(x).then(f).catch(function () { pl.textContent = 'Não consegui abrir este ficheiro.'; }); }
        box.querySelector('[data-a=ver]').onclick = function () {
          if (pl.firstChild) { pl.innerHTML = ''; return; } pl.textContent = 'A abrir…';
          ob(function (b) {
            var nome = x.titulo + (x.mime === 'application/pdf' ? '.pdf' : ''), t = x.mime || b.type || '';
            if (x.tipo === 'partitura' && window.NDO_EXT) { var f = new File([b], x.nome || x.ficheiro || x.titulo, { type: t }); return window.NDO_EXT.mostra(f, f.name, pl); }
            var u = URL.createObjectURL(b);
            pl.innerHTML = /^audio/.test(t) ? '<audio controls src="' + u + '" style="width:100%"></audio>' : /^video/.test(t) ? '<video controls playsinline src="' + u + '" style="width:100%"></video>' : '<a class="btn ghost full" target="_blank" rel="noopener" href="' + u + '">Abrir ' + esc(nome) + '</a>';
          });
        };
        box.querySelector('[data-a=baixar]').onclick = function () { ob(function (b) { var u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = x.titulo; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); }); };
        box.querySelector('[data-a=apagar]').onclick = function () { if (!confirm('Apagar "' + x.titulo + '"? Não se pode desfazer.')) return; M.apaga(x).then(lista).catch(function () { pl.textContent = 'Não consegui apagar.'; }); };
        var bp = box.querySelector('[data-a=pasta]'); if (bp) bp.onclick = function () { var n = prompt('Nome da pasta (deixa vazio para tirar da pasta):', x.pasta || ''); if (n === null) return; window.Nuvem.sb.from('material').update({ pasta: n.trim().slice(0, 60) || null }).eq('id', x.id).then(lista); };
        var be = box.querySelector('[data-a=enviar]'); if (be) be.onclick = function () {
          var h = prompt('Durante quantas horas a ligação deve funcionar? (1 a 168)', '48'); if (!h) return; h = Math.max(1, Math.min(168, parseInt(h, 10) || 48));
          M.ligacaoTemporaria(x, h).then(function (u) {
            if (navigator.share) return navigator.share({ title: x.titulo, text: x.titulo + ' (a ligação dura ' + h + ' horas)', url: u }).catch(function () {});
            return (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { pl.textContent = 'Ligação copiada. Dura ' + h + ' horas.'; }, function () { pl.innerHTML = '<input class="mxsel" readonly value="' + esc(u) + '" onclick="this.select()">'; });
          }).catch(function () { pl.textContent = 'Não consegui criar a ligação.'; });
        };
      });
    });
  }
  window.NDO_MATERIAL_PG = { cartao: function () { return '<a class="card" href="#material" style="text-decoration:none;color:inherit"><h3>O meu material</h3><span class="muted">Partituras, documentos e material de aula, em privado e por pastas. Envia a quem quiseres.</span></a>'; } };
  async function pg() {
    var Nv = window.Nuvem; if (Nv && Nv.espera) await Nv.espera;
    if (!(Nv && Nv.dentro && Nv.dentro())) { view.innerHTML = '<div class="stack"><a class="back" href="#profile">‹ Perfil</a><h1>O meu material</h1><div class="tip">Esta área é pessoal. Para a usares <a href="#entrar">entra ou cria conta</a> (é grátis).</div></div>'; return; }
    return pgInterna();
  }
  window.NDO_ROTAS = window.NDO_ROTAS || {}; window.NDO_ROTAS.material = pg;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.material = '';
  if (/^#material(\/|$)/.test(location.hash)) A.route();
})();

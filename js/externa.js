/* Partitura minha (externa): PDF, fotografia ou ABC, para tocar por cima do misturador. Privada por defeito. */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, esc = A.esc, M = window.NDO_MATERIAL, urlAtual = null, pdfPronto = null;

  function carregaPdf() {
    if (window.pdfjsLib) { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'js/vendor/pdf.worker.min.js'; return Promise.resolve(window.pdfjsLib); }
    if (pdfPronto) return pdfPronto;
    pdfPronto = new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = 'js/vendor/pdf.min.js?v=1';
      s.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'js/vendor/pdf.worker.min.js'; ok(window.pdfjsLib); };
      s.onerror = function () { pdfPronto = null; no(new Error('Não consegui abrir o leitor de PDF. Verifica a ligação e tenta outra vez.')); };
      document.head.appendChild(s);
    });
    return pdfPronto;
  }
  function tipoDe(f) {
    var n = (f.name || '').toLowerCase(), m = f.type || '';
    if (m === 'application/pdf' || /\.pdf$/.test(n)) return 'pdf';
    if (/^image\//.test(m) || /\.(png|jpe?g|webp|gif)$/.test(n)) return 'img';
    if (/\.(abc|txt)$/.test(n) || m === 'text/plain') return 'abc';
    if (/\.(xml|musicxml|mxl|mid|midi)$/.test(n)) return 'nao';
    return 'desc';
  }

  function mostra(blob, nome, caixa, aviso) {
    var t = tipoDe({ name: nome, type: blob.type });
    if (caixa._u) { try { URL.revokeObjectURL(caixa._u); } catch (e) {} caixa._u = null; }
    caixa.innerHTML = '';
    if (t === 'nao') { caixa.innerHTML = '<div class="tip">Ainda não lemos este formato (MusicXML ou MIDI). Pede a quem enviou que exporte em <b>PDF</b> ou tira uma <b>fotografia</b> da partitura.</div>'; return Promise.resolve(false); }
    if (t === 'desc') { caixa.innerHTML = '<div class="tip">Formato não reconhecido. Usa PDF, fotografia (JPG, PNG) ou texto ABC.</div>'; return Promise.resolve(false); }
    var cart = document.createElement('div'); cart.className = 'card fig exvista';
    var barra = '<div class="exbar"><b data-i18n-skip>' + esc(nome) + '</b>' + (aviso ? '<span class="muted small">' + aviso + '</span>' : '') + '</div>';
    caixa.appendChild(cart);
    if (t === 'img') {
      caixa._u = urlAtual = URL.createObjectURL(blob);
      cart.innerHTML = barra + '<div class="eximg"><img alt="Partitura" src="' + urlAtual + '"></div><p class="muted small" style="margin:6px 0 0">Toca na imagem para ampliar ou reduzir.</p>';
      var im = cart.querySelector('img'); im.onclick = function () { im.classList.toggle('grande'); };
      return Promise.resolve(true);
    }
    if (t === 'abc') {
      return blob.text().then(function (txt) {
        if (!/^K:/m.test(txt)) { cart.innerHTML = '<div class="tip">Este texto não parece ABC (falta a linha "K:" com a tonalidade).</div>'; return false; }
        cart.innerHTML = barra + '<div id="exabc"></div>';
        window.Partitura.montar(cart.querySelector('#exabc'), txt, 'violino'); return true;
      });
    }
    cart.innerHTML = barra + '<div class="expdf"><p class="muted">A abrir a partitura…</p></div>';
    var alvo = cart.querySelector('.expdf');
    return carregaPdf().then(function (pdfjs) {
      return blob.arrayBuffer().then(function (buf) { return pdfjs.getDocument({ data: buf }).promise; });
    }).then(function (doc) {
      alvo.innerHTML = '';
      var n = Math.min(doc.numPages, 40), w = Math.max(280, alvo.clientWidth || 340), dpr = Math.min(2.5, window.devicePixelRatio || 2), p = Promise.resolve();
      for (var i = 1; i <= n; i++) (function (k) {
        p = p.then(function () { return doc.getPage(k); }).then(function (pg) {
          var v0 = pg.getViewport({ scale: 1 }), sc = (w * dpr) / v0.width, v = pg.getViewport({ scale: sc });
          var cv = document.createElement('canvas'); cv.width = Math.floor(v.width); cv.height = Math.floor(v.height); cv.style.width = '100%'; cv.style.height = 'auto'; cv.className = 'expag';
          cv.setAttribute('aria-label', 'Página ' + k + ' de ' + doc.numPages); alvo.appendChild(cv);
          return pg.render({ canvasContext: cv.getContext('2d'), viewport: v }).promise;
        });
      })(i);
      if (doc.numPages > n) p = p.then(function () { var d = document.createElement('p'); d.className = 'muted small'; d.textContent = 'Mostrámos as primeiras ' + n + ' páginas.'; alvo.appendChild(d); });
      return p.then(function () { return true; });
    }).catch(function (e) { alvo.innerHTML = '<div class="tip">' + esc((e && e.message) || 'Não consegui abrir este PDF.') + ' Se o PDF tiver palavra-passe, tira uma fotografia das páginas.</div>'; return false; });
  }

  function pg() {
    var dentro = M && M.dentro();
    view.innerHTML = '<div class="stack"><div><span class="kicker">Ferramentas</span><h1>Partitura minha</h1><p class="muted" style="margin:6px 0 0">Alguém enviou-te uma partitura? Abre-a aqui e toca por cima do misturador. Por defeito <b>não fica guardada em lado nenhum</b>: só tu a vês, e desaparece quando saíres desta página.</p></div>' +
      '<div class="card"><h3>Escolher a partitura</h3>' +
      '<input id="ex-f" type="file" accept="application/pdf,image/*,.abc,.txt" class="sr-only" aria-label="Escolher ficheiro">' +
      '<label for="ex-f" class="btn full" role="button" tabindex="0">Escolher ficheiro (PDF, foto ou ABC)</label>' +
      '<fieldset class="exop"><legend class="small muted">O que fazer com ela?</legend>' +
      '<label class="exr"><input type="radio" name="ex-onde" value="agora" checked> <span><b>Só usar agora</b><small>Não é guardada nem enviada. Desaparece ao sair.</small></span></label>' +
      '<label class="exr"><input type="radio" name="ex-onde" value="aparelho"> <span><b>Guardar só neste aparelho</b><small>Fica neste telemóvel ou computador, privada.</small></span></label>' +
      '<label class="exr"><input type="radio" name="ex-onde" value="perfil"' + (dentro ? '' : ' disabled') + '> <span><b>Guardar no meu perfil</b><small>' + (dentro ? 'Privada. Abres em qualquer aparelho com a tua conta.' : 'Entra na tua conta para usar esta opção.') + '</small></span></label></fieldset>' +
      '<input id="ex-t" class="mxsel" placeholder="Nome da partitura (opcional)" maxlength="120" autocomplete="off"><p id="ex-msg" class="muted small" role="status" style="margin:0"></p></div>' +
      '<div id="ex-vista"></div>' +
      '<div class="card"><h3>Tocar com o misturador</h3><p class="muted small" style="margin:0 0 8px">O misturador abre por baixo da partitura e continua a tocar enquanto lês.</p><button class="btn gold full" id="ex-mix" type="button">🎼 Abrir o misturador</button></div>' +
      '<div class="card"><h3>As minhas partituras guardadas</h3><div id="ex-lista"><p class="muted small">A procurar…</p></div></div></div>';
    var f = document.getElementById('ex-f'), msg = document.getElementById('ex-msg'), vista = document.getElementById('ex-vista');
    document.querySelector('label[for=ex-f]').onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } };
    document.getElementById('ex-mix').onclick = function () { if (window.NDO_MIXDOCK) window.NDO_MIXDOCK.abre({ novo: !document.getElementById('mxdock') || document.getElementById('mxdock').hidden }); };
    function lista() {
      var el = document.getElementById('ex-lista'); if (!el) return;
      M.lista('partitura').then(function (l) {
        if (!document.getElementById('ex-lista')) return;
        if (!l.length) { el.innerHTML = '<p class="muted small">Ainda não guardaste nenhuma. Escolhe uma partitura acima e uma das opções de guardar.</p>'; return; }
        el.innerHTML = l.map(function (x, i) { return '<div class="exit"><div class="exnm"><b data-i18n-skip>' + esc(x.titulo) + '</b><span class="muted small">' + (x.onde === 'perfil' ? 'No meu perfil' : 'Neste aparelho') + '</span></div><button class="chip" data-a="' + i + '">Abrir</button><button class="chip" data-x="' + i + '" aria-label="Apagar ' + esc(x.titulo) + '">Apagar</button></div>'; }).join('');
        Array.prototype.forEach.call(el.querySelectorAll('button[data-a]'), function (b) { b.onclick = function () { var it = l[+b.dataset.a]; msg.textContent = 'A abrir…'; M.blob(it).then(function (bl) { return mostra(bl, it.titulo || it.nome || 'partitura', vista, ''); }).then(function () { msg.textContent = ''; vista.scrollIntoView({ block: 'start' }); }).catch(function () { msg.textContent = 'Não consegui abrir esta partitura.'; }); }; });
        Array.prototype.forEach.call(el.querySelectorAll('button[data-x]'), function (b) { b.onclick = function () { var it = l[+b.dataset.x]; if (!confirm('Apagar "' + it.titulo + '"? Não se pode desfazer.')) return; M.apaga(it).then(lista).catch(function () { msg.textContent = 'Não consegui apagar.'; }); }; });
      });
    }
    f.onchange = function () {
      var file = f.files && f.files[0]; if (!file) return;
      if (file.size > 80 * 1024 * 1024) { msg.textContent = 'Este ficheiro é muito grande (máximo 80 MB).'; return; }
      var onde = (document.querySelector('input[name=ex-onde]:checked') || {}).value || 'agora', nome = (document.getElementById('ex-t').value || '').trim() || file.name.replace(/\.[^.]+$/, '');
      msg.textContent = 'A abrir…';
      mostra(file, file.name, vista, onde === 'agora' ? 'Só nesta página. Não foi guardada.' : '').then(function (ok) {
        if (!ok) { msg.textContent = ''; return; }
        vista.scrollIntoView({ block: 'start' });
        if (onde === 'agora') { msg.textContent = 'Aberta. Não está guardada em lado nenhum.'; return; }
        msg.textContent = 'A guardar…';
        var p = onde === 'perfil' ? M.guardaNuvem(file, { tipo: 'partitura', titulo: nome }) : M.guardaLocal(file, { tipo: 'partitura', titulo: nome });
        return p.then(function () { msg.textContent = onde === 'perfil' ? 'Guardada no teu perfil, em privado.' : 'Guardada neste aparelho, em privado.'; lista(); }).catch(function (e) {
          var t = (e && e.message) || ''; msg.textContent = /bucket|relation|does not exist|schema cache|not found/i.test(t) ? 'O armazenamento do perfil ainda não está ativo. Usa "Guardar só neste aparelho".' : 'Não consegui guardar: ' + t;
        });
      });
      f.value = '';
    };
    lista();
  }
  window.NDO_EXT = { mostra: mostra, tipoDe: tipoDe };
  window.NDO_ROTAS = window.NDO_ROTAS || {}; window.NDO_ROTAS.externa = pg;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.externa = '';
  if (/^#externa(\/|$)/.test(location.hash)) A.route();
})();

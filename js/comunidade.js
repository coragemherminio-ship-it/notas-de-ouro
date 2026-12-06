/* Comunidade: entrar, fórum, estúdio de composição, moderação. */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem, PT = window.Partitura, ST = window.Store;
  var view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  var CATS = { ideias: 'Ideias', musica: 'Música', imagens: 'Imagens', videos: 'Vídeos', duvidas: 'Dúvidas', geral: 'Geral' };
  var LICENCAS = ['Todos os direitos reservados ao autor', 'CC BY 4.0 (atribuição)', 'CC BY-SA 4.0 (atribuição, partilha igual)', 'CC0 (domínio público)'];

  function txt(t) { return esc(t).replace(/\n/g, '<br>'); }
  function data(d) { try { return new Date(d).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } }
  function ytId(u) { var m = String(u || '').match(/^https:\/\/(?:www\.|m\.)?(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/i); return m ? m[1] : null; }
  function imgUrl(path) { return N.sb.storage.from('imagens').getPublicUrl(path).data.publicUrl; }
  function autorHtml(o, tam) {
    var pr = o && o.profiles, n = pr && pr.nome ? esc(pr.nome) : 'Membro';
    var av = window.NDO_AVATAR ? window.NDO_AVATAR(pr || { nome: 'M' }, tam || 'sm') : '';
    return '<a class="autor" href="#membro/' + (o && o.autor ? o.autor : '') + '">' + av + '<span>' + n + '</span></a>';
  }
  function nome(o) { return (o && o.profiles && o.profiles.nome) ? esc(o.profiles.nome) : 'Membro'; }
  function semNuvem() { view.innerHTML = '<div class="stack"><div class="note-err">Este serviço não está disponível agora. Verifica a ligação à internet.</div></div>'; }
  function precisaConta(msg) { return '<div class="tip">' + msg + ' <a href="#entrar">Entra ou cria conta</a>.</div>'; }
  function aviso(el, t, ok) { if (!el) return; el.hidden = false; el.className = ok ? 'fb' : 'note-err'; el.textContent = t; }
  function reduzir(file, max, cb) {
    var img = new Image(), url = URL.createObjectURL(file);
    img.onload = function () { var r = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * r); c.height = Math.round(img.height * r); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); c.toBlob(function (b) { URL.revokeObjectURL(url); cb(b); }, 'image/jpeg', 0.82); };
    img.onerror = function () { cb(null); }; img.src = url;
  }
  function quadrado(file, lado, cb) {
    var img = new Image(), url = URL.createObjectURL(file);
    img.onload = function () { var m = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = lado; c.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, lado, lado); c.toBlob(function (b) { URL.revokeObjectURL(url); cb(b); }, 'image/jpeg', 0.85); };
    img.onerror = function () { cb(null); }; img.src = url;
  }
  function nivelLegal() { return '<p class="small">Ao publicar aceitas os <a href="#legal/termos">Termos</a>. Só publiques o que é teu ou tens autorização para partilhar. Mais em <a href="#legal/direitos">Direitos de autor</a>.</p>'; }

  // ---------- entrar / criar conta ----------
  var modo = 'entrar';
  function volta(ver) {
    try { var v = JSON.parse(localStorage.getItem('volta') || 'null'); if (!ver) localStorage.removeItem('volta'); if (v && /^(#sala\/[0-9a-f-]{36}|#lesson\/[\w-]+|#topico\/\d+|#estudio|#forum|#professores)$/.test(v.h) && Date.now() - v.t < 7200000) return v.h; } catch (e) {}
    return null;
  }
  async function pgEntrar() {
    await N.espera;
    if (N.dentro()) { location.hash = volta() || '#profile'; return; }
    var cria = modo === 'criar';
    view.innerHTML = '<div class="stack"><div><span class="kicker">Conta</span><h1>' + (cria ? 'Criar conta' : 'Entrar') + '</h1></div>' +
      '<div class="seg sm" role="group"><button data-m="entrar" aria-pressed="' + !cria + '">Entrar</button><button data-m="criar" aria-pressed="' + cria + '">Criar conta</button></div>' +
      '<p class="muted" style="margin:0">Com conta, o teu progresso fica guardado e podes usar o fórum e o estúdio. Cada pessoa tem o seu perfil, privado.</p>' +
      '<form id="f" class="stack" novalidate>' +
      (cria ? '<label class="small" for="nm">Nome que aparece aos outros</label><input id="nm" class="inp" maxlength="40" autocomplete="nickname"><label class="small" for="in">O que tocas</label><select id="in" class="inp"><option value="violino">Violino</option><option value="saxofone">Saxofone</option><option value="piano">Piano</option><option value="viola">Viola</option><option value="guitarra">Guitarra portuguesa</option><option value="bateria">Bateria</option><option value="outro">Outro</option></select>' : '') +
      '<label class="small" for="em">Email</label><input id="em" type="email" class="inp" autocomplete="email" inputmode="email">' +
      '<label class="small" for="pw">Palavra-passe' + (cria ? ' (mínimo 8 caracteres)' : '') + '</label><div class="pwbox"><input id="pw" type="password" class="inp" autocomplete="' + (cria ? 'new-password' : 'current-password') + '"><button type="button" class="ver" id="ver" aria-pressed="false">Ver</button></div>' +
      (cria ? '<label class="chk"><input type="checkbox" id="ok"><span>Tenho 13 anos ou mais e aceito os <a href="#legal/termos">Termos de Utilização</a> (incluindo a <a href="#legal/isencao">Isenção de responsabilidade</a>) e a <a href="#legal/privacidade">Política de Privacidade</a>, e sei que sou o único responsável por tudo o que faço no site.</span></label>' : '') +
      '<button class="btn full" id="go" type="submit">' + (cria ? 'Criar conta' : 'Entrar') + '</button>' +
      (cria ? '' : '<button class="btn ghost full" type="button" id="esq">Esqueci a palavra-passe</button>') +
      '<p id="msg" class="fb" hidden></p></form></div>';
    verSenha();
    $$('[data-m]').forEach(function (b) { b.onclick = function () { modo = b.dataset.m; pgEntrar(); }; });
    var f = $('#f'), msg = $('#msg');
    f.onsubmit = async function (ev) {
      ev.preventDefault();
      var em = $('#em').value.trim(), pw = $('#pw').value;
      if (!/^\S+@\S+\.\S+$/.test(em)) return aviso(msg, 'Escreve um email válido.');
      if (pw.length < 8) return aviso(msg, 'A palavra-passe tem de ter pelo menos 8 caracteres.');
      var b = $('#go'); b.disabled = true; var alvo = volta(true);
      try {
        if (cria) {
          var nm = $('#nm').value.trim();
          if (nm.length < 2) { b.disabled = false; return aviso(msg, 'Escreve um nome com pelo menos 2 letras.'); }
          if (!$('#ok').checked) { b.disabled = false; return aviso(msg, 'Tens de aceitar os Termos e a Política de Privacidade.'); }
          var r = await N.registar(em, pw, nm, $('#in').value);
          if (r.precisaConta !== false && r.precisaConfirmar) { aviso(msg, 'Conta criada. Enviámos uma mensagem para ' + em + '. Abre-a e toca na ligação para confirmar. Verifica também o spam.', true); b.disabled = false; return; }
        } else { await N.entrar(em, pw); if (window.NDO_2FA) await window.NDO_2FA.exigir(document.getElementById('view')); }
        volta(); location.hash = alvo || volta(true) || '#profile';
      } catch (e) { aviso(msg, N.msg(e)); b.disabled = false; }
    };
    var esq = $('#esq');
    if (esq) esq.onclick = async function () {
      var em = $('#em').value.trim(); if (!/^\S+@\S+\.\S+$/.test(em)) return aviso(msg, 'Escreve primeiro o teu email.');
      try { await N.recuperar(em); aviso(msg, 'Se esse email tiver conta, enviámos uma ligação para criares uma palavra-passe nova.', true); } catch (e) { aviso(msg, N.msg(e)); }
    };
  }
  function verSenha() { var b = $('#ver'), i = $('#pw'); if (!b) return; b.onclick = function () { var v = i.type === 'password'; i.type = v ? 'text' : 'password'; b.textContent = v ? 'Esconder' : 'Ver'; b.setAttribute('aria-pressed', String(v)); }; }
  async function pgNovaSenha() {
    await N.espera;
    view.innerHTML = '<div class="stack"><div><span class="kicker">Conta</span><h1>Nova palavra-passe</h1></div><form id="f" class="stack"><label class="small" for="pw">Nova palavra-passe (mínimo 8 caracteres)</label><div class="pwbox"><input id="pw" type="password" class="inp" autocomplete="new-password"><button type="button" class="ver" id="ver" aria-pressed="false">Ver</button></div><button class="btn full" type="submit">Guardar</button><p id="msg" class="fb" hidden></p></form></div>';
    verSenha();
    $('#f').onsubmit = async function (ev) { ev.preventDefault(); var pw = $('#pw').value; if (pw.length < 8) return aviso($('#msg'), 'Mínimo 8 caracteres.'); try { await N.novaSenha(pw); aviso($('#msg'), 'Palavra-passe alterada.', true); setTimeout(function () { location.hash = '#profile'; }, 900); } catch (e) { aviso($('#msg'), N.msg(e)); } };
  }

  // ---------- fórum ----------
  var FC = { cat: '', n: 0 };
  async function pgForum() {
    if (!N.sb) return semNuvem();
    await N.espera;
    var FM = window.NDO_MAUTOR && (FC.cat === '' || FC.cat === 'musica') ? await window.NDO_MAUTOR.forum() : '';
    view.innerHTML = '<div class="stack"><div><span class="kicker">Comunidade</span><h1>Fórum</h1></div>' +
      '<p class="muted" style="margin:0">Partilha ideias, música, imagens e vídeos. Sê simpático e respeita os direitos de autor.</p>' +
      '<div class="chips"><button class="chip' + (FC.cat === '' ? ' on' : '') + '" data-c="">Tudo</button>' + Object.keys(CATS).map(function (k) { return '<button class="chip' + (FC.cat === k ? ' on' : '') + '" data-c="' + k + '">' + CATS[k] + '</button>'; }).join('') + '</div>' +
      (N.dentro() ? '<a class="btn full" href="#novo-topico">Novo tópico</a>' : precisaConta('Para criares tópicos e responderes,')) + FM +
      '<div id="lista" class="stack"><p class="muted">A carregar…</p></div><button class="btn ghost full" id="mais" hidden>Ver mais</button></div>';
    $$('[data-c]').forEach(function (b) { b.onclick = function () { FC.cat = b.dataset.c; pgForum(); }; });
    var lim = 20, desde = 0, lista = $('#lista');
    async function carregar() {
      var q = N.sb.from('topicos').select('id,titulo,categoria,criado,autor,profiles(nome,avatar),respostas(count)').order('criado', { ascending: false }).range(desde, desde + lim - 1);
      if (FC.cat) q = q.eq('categoria', FC.cat);
      var r = await q;
      if (r.error) { lista.innerHTML = '<div class="note-err">Não foi possível carregar o fórum. ' + esc(r.error.message) + '</div>'; return; }
      if (desde === 0) lista.innerHTML = '';
      if (desde === 0 && !r.data.length) lista.innerHTML = '<div class="soon">Ainda não há tópicos aqui. Sê a primeira pessoa a escrever.</div>';
      r.data.forEach(function (t) {
        var n = t.respostas && t.respostas[0] ? t.respostas[0].count : 0;
        lista.insertAdjacentHTML('beforeend', '<a class="lesson" href="#topico/' + t.id + '"><span class="t"><b>' + esc(t.titulo) + '</b><span>' + CATS[t.categoria] + ' · ' + nome(t) + ' · ' + data(t.criado) + ' · ' + n + ' resp.</span></span></a>');
      });
      var mais = $('#mais'); mais.hidden = r.data.length < lim; desde += lim;
    }
    $('#mais').onclick = carregar; carregar();
  }

  async function pgNovoTopico() {
    await N.espera;
    if (!N.dentro()) { view.innerHTML = '<div class="stack"><a class="back" href="#forum">‹ Fórum</a>' + precisaConta('Para criares tópicos') + '</div>'; return; }
    view.innerHTML = '<div class="stack"><a class="back" href="#forum">‹ Fórum</a><div><span class="kicker">Fórum</span><h1>Novo tópico</h1></div><form id="f" class="stack">' +
      '<label class="small" for="ct">Categoria</label><select id="ct" class="inp">' + Object.keys(CATS).map(function (k) { return '<option value="' + k + '">' + CATS[k] + '</option>'; }).join('') + '</select>' +
      '<label class="small" for="ti">Título</label><input id="ti" class="inp" maxlength="140">' +
      '<label class="small" for="co">Texto</label><textarea id="co" class="inp" rows="6" maxlength="5000"></textarea>' +
      '<label class="small" for="vi">Ligação para vídeo (opcional, https://…)</label><input id="vi" class="inp" inputmode="url" placeholder="https://www.youtube.com/watch?v=…">' +
      '<label class="small" for="im">Imagem (opcional)</label><input id="im" type="file" accept="image/jpeg,image/png,image/webp">' +
      '<label class="chk"><input type="checkbox" id="ok"><span>Declaro que o conteúdo é meu ou que tenho autorização para o partilhar.</span></label>' + nivelLegal() +
      '<button class="btn full" id="go" type="submit">Publicar</button><p id="msg" class="fb" hidden></p></form></div>';
    $('#f').onsubmit = async function (ev) {
      ev.preventDefault(); var msg = $('#msg');
      var ti = $('#ti').value.trim(), co = $('#co').value.trim(), vi = $('#vi').value.trim(), im = $('#im').files[0];
      if (ti.length < 3) return aviso(msg, 'O título precisa de pelo menos 3 letras.');
      if (!co) return aviso(msg, 'Escreve o texto do tópico.');
      if (vi && !/^https:\/\//i.test(vi)) return aviso(msg, 'A ligação do vídeo tem de começar por https://');
      if (!$('#ok').checked) return aviso(msg, 'Confirma que o conteúdo é teu ou tens autorização.');
      var b = $('#go'); b.disabled = true;
      try {
        var path = null;
        if (im) {
          var blob = await new Promise(function (res) { reduzir(im, 1280, res); });
          if (!blob) throw new Error('Não consegui ler essa imagem.');
          if (blob.size > 2097152) throw new Error('A imagem é demasiado grande.');
          path = N.uid() + '/' + Date.now() + '.jpg';
          var up = await N.sb.storage.from('imagens').upload(path, blob, { contentType: 'image/jpeg' });
          if (up.error) throw up.error;
        }
        var r = await N.sb.from('topicos').insert({ autor: N.uid(), categoria: $('#ct').value, titulo: ti, corpo: co, link_video: vi || null, imagem: path }).select('id').single();
        if (r.error) throw r.error;
        location.hash = '#topico/' + r.data.id;
      } catch (e) { aviso(msg, N.msg(e)); b.disabled = false; }
    };
  }

  async function denunciar(tipo, item) {
    if (!N.dentro()) { location.hash = '#entrar'; return; }
    var m = prompt('Porque queres denunciar este conteúdo? (por exemplo: violação de direitos de autor, ofensivo, spam)');
    if (!m || m.trim().length < 3) return;
    var r = await N.sb.from('denuncias').insert({ autor: N.uid(), tipo: tipo, item: item, motivo: m.trim().slice(0, 1000) });
    alert(r.error ? 'Não foi possível enviar a denúncia.' : 'Obrigado. A denúncia foi enviada e vai ser analisada.');
  }

  async function pgTopico(p) {
    if (!N.sb) return semNuvem();
    await N.espera;
    var id = parseInt(p[1], 10); if (!id) { location.hash = '#forum'; return; }
    if (!N.dentro()) { try { localStorage.setItem('volta', JSON.stringify({ h: location.hash, t: Date.now() })); } catch (x) {} view.innerHTML = '<div class="stack"><a class="back" href="#forum">‹ Fórum</a>' + precisaConta('Para ler e participar nos tópicos do fórum,') + '</div>'; return; }
    view.innerHTML = '<div class="stack"><a class="back" href="#forum">‹ Fórum</a><div id="t"><p class="muted">A carregar…</p></div></div>';
    var r = await N.sb.from('topicos').select('id,autor,categoria,titulo,corpo,link_video,imagem,oculto,criado,profiles(nome,avatar)').eq('id', id).maybeSingle();
    var T = $('#t');
    if (r.error || !r.data) { T.innerHTML = '<div class="soon">Este tópico não existe ou foi removido.</div>'; return; }
    var t = r.data, yt = ytId(t.link_video), meu = N.dentro() && t.autor === N.uid();
    var h = '<span class="kicker">' + CATS[t.categoria] + '</span><h1 style="margin:6px 0 4px">' + esc(t.titulo) + '</h1><p class="small autorlin" style="margin:0 0 10px">' + autorHtml(t) + ' · ' + data(t.criado) + (t.oculto ? ' · <b>oculto pela moderação</b>' : '') + '</p><div class="par">' + txt(t.corpo) + '</div>';
    if (t.imagem) h += '<img class="fimg" src="' + esc(imgUrl(t.imagem)) + '" alt="Imagem do tópico">';
    if (yt && window.NDO_CONS && !window.NDO_CONS.yt()) h += '<div class="card"><p class="small" style="margin:0 0 8px">Vídeo do YouTube. Para o ver aqui dentro, aceita os cookies do YouTube.</p><button type="button" class="btn full" id="ytok">Aceitar e ver</button> <a class="btn ghost full" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=' + yt + '">Abrir no YouTube</a></div>';
    else if (yt) h += '<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/' + yt + '" title="Vídeo" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
    else if (t.link_video && /^https:\/\//i.test(t.link_video)) h += '<p><a href="' + esc(t.link_video) + '" target="_blank" rel="noopener noreferrer ugc">Abrir vídeo</a></p>';
    h += '<div class="row" style="margin-top:10px"><button class="btn ghost sm" id="den">Denunciar</button>' + (meu || N.mod() ? '<button class="btn ghost sm" id="apaga">Apagar</button>' : '') + (N.mod() ? '<button class="btn ghost sm" id="ocul">' + (t.oculto ? 'Mostrar' : 'Ocultar') + '</button>' : '') + '</div><h3 style="margin-top:18px">Respostas</h3><div id="rs" class="stack"></div><div id="nova"></div>';
    T.innerHTML = h;
    var yo = $('#ytok'); if (yo) yo.onclick = function () { window.NDO_CONS.aceitaYt(); pgTopico(p); };
    $('#den').onclick = function () { denunciar('topico', t.id); };
    if ($('#apaga')) $('#apaga').onclick = async function () { if (confirm('Apagar este tópico?')) { await N.sb.from('topicos').delete().eq('id', t.id); location.hash = '#forum'; } };
    if ($('#ocul')) $('#ocul').onclick = async function () { await N.sb.rpc('moderar', { tab: 'topicos', item: t.id, esconder: !t.oculto }); pgTopico(p); };
    var rs = await N.sb.from('respostas').select('id,autor,corpo,oculto,criado,profiles(nome,avatar)').eq('topico', id).order('criado', { ascending: true });
    var box = $('#rs');
    if (!rs.data || !rs.data.length) box.innerHTML = '<p class="muted small">Ainda sem respostas.</p>';
    else rs.data.forEach(function (x) {
      var d = document.createElement('div'); d.className = 'resp';
      d.innerHTML = '<p class="small autorlin" style="margin:0 0 6px">' + autorHtml(x) + ' · ' + data(x.criado) + (x.oculto ? ' · oculta' : '') + '</p><div>' + txt(x.corpo) + '</div><div class="row" style="margin-top:6px"><button class="mini2" data-d>Denunciar</button>' + ((N.dentro() && x.autor === N.uid()) || N.mod() ? '<button class="mini2" data-a>Apagar</button>' : '') + (N.mod() ? '<button class="mini2" data-o>' + (x.oculto ? 'Mostrar' : 'Ocultar') + '</button>' : '') + '</div>';
      box.appendChild(d);
      d.querySelector('[data-d]').onclick = function () { denunciar('resposta', x.id); };
      var a = d.querySelector('[data-a]'); if (a) a.onclick = async function () { if (confirm('Apagar esta resposta?')) { await N.sb.from('respostas').delete().eq('id', x.id); pgTopico(p); } };
      var o = d.querySelector('[data-o]'); if (o) o.onclick = async function () { await N.sb.rpc('moderar', { tab: 'respostas', item: x.id, esconder: !x.oculto }); pgTopico(p); };
    });
    var nv = $('#nova');
    if (!N.dentro()) nv.innerHTML = precisaConta('Para responderes,');
    else {
      nv.innerHTML = '<form id="rf" class="stack"><label class="small" for="rc">A tua resposta</label><textarea id="rc" class="inp" rows="4" maxlength="3000"></textarea>' + nivelLegal() + '<button class="btn full" type="submit">Responder</button><p id="rm" class="fb" hidden></p></form>';
      $('#rf').onsubmit = async function (ev) { ev.preventDefault(); var c = $('#rc').value.trim(); if (!c) return aviso($('#rm'), 'Escreve a resposta.'); var q = await N.sb.from('respostas').insert({ topico: id, autor: N.uid(), corpo: c }); if (q.error) aviso($('#rm'), N.msg(q.error)); else pgTopico(p); };
    }
  }

  // ---------- estúdio de composição ----------
  var MODELO = 'X:1\nT:A minha música\nC:O meu nome\nM:4/4\nL:1/4\nQ:1/4=90\nK:C\nC D E F | G A B c | c B A G | F E D C |]\n';
  var PROG = { violino: 40, alto: 65, tenor: 66, piano: 0, viola: 24, guitarra: 25, bateria: 0 };
  var EST = { id: null, voz: null };
  function injeta(t, v) { return /^%%MIDI program/m.test(t) ? t : t.replace(/^K:/m, '%%MIDI program ' + PROG[v] + '\nK:'); }
  async function pgEstudio() {
    await N.espera;
    if (!EST.voz) EST.voz = A.voz();
    var MA = window.NDO_MAUTOR ? await window.NDO_MAUTOR.html() : '';
    var h = '<div class="stack"><div><span class="kicker">Estúdio</span><h1>Compor</h1></div>' + MA +
      '<p class="muted" style="margin:0">Escreve a tua música em notação ABC. A pauta e o som aparecem enquanto escreves. Escreve as notas como o instrumento as lê.</p>' +
      '<div class="seg sm three" role="group" aria-label="Instrumento"><button data-v="violino" aria-pressed="' + (EST.voz === 'violino') + '">Violino</button><button data-v="alto" aria-pressed="' + (EST.voz === 'alto') + '">Sax alto</button><button data-v="tenor" aria-pressed="' + (EST.voz === 'tenor') + '">Sax tenor</button><button data-v="piano" aria-pressed="' + (EST.voz === 'piano') + '">Piano</button><button data-v="viola" aria-pressed="' + (EST.voz === 'viola') + '">Viola</button></div>' +
      '<textarea id="ed" class="inp mono" rows="10" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Partitura em ABC"></textarea>' +
      '<figure class="fig"><div class="abc" id="pv"></div></figure><p id="erro" class="small" style="color:#7A2A0C;margin:0" hidden></p>' +
      '<details class="curso"><summary><b>Como escrever (ABC)</b></summary><ul class="lst small"><li><b>C D E F G A B</b> = notas Dó a Si; <b>c d e</b> (minúsculas) = oitava acima; <b>C,</b> = oitava abaixo.</li><li><b>C2</b> dura 2 tempos; <b>C/</b> é meio tempo; <b>C3/2</b> é tempo e meio; <b>z</b> é pausa.</li><li><b>^C</b> sustenido, <b>_B</b> bemol, <b>=F</b> bequadro.</li><li><b>|</b> separa compassos; <b>|]</b> termina; <b>|: :|</b> repete.</li><li><b>M:</b> compasso, <b>L:</b> valor base, <b>Q:</b> andamento, <b>K:</b> tom (K:G, K:D, K:Am…).</li><li><b>[CEG]</b> notas em simultâneo (acorde). <b>(CDE)</b> ligadura.</li></ul></details>' +
      '<div class="card"><h3>Guardar</h3>' + (N.dentro() ? '<label class="small" for="tt">Título</label><input id="tt" class="inp" maxlength="120"><label class="small" for="lc">Licença</label><select id="lc" class="inp">' + LICENCAS.map(function (l) { return '<option>' + l + '</option>'; }).join('') + '</select><label class="chk"><input type="checkbox" id="pb"><span>Publicar na comunidade (qualquer pessoa pode ver e ouvir)</span></label><label class="chk"><input type="checkbox" id="mn"><span>Declaro que sou o autor desta música, ou tenho autorização para a partilhar.</span></label><button class="btn full" id="gu">Guardar</button><p id="gm" class="fb" hidden></p>' : precisaConta('Para guardares e partilhares,')) + '</div>' +
      '<div id="minhas"></div><div id="comu"></div>' + nivelLegal() + '</div>';
    view.innerHTML = h;
    var ed = $('#ed'); ed.value = EST.texto || MODELO; var tm = null;
    if (window.NDO_ESTPRO) window.NDO_ESTPRO.init(view, ed, function () { if (ed.oninput) ed.oninput(); });
    function desenha() {
      var pv = $('#pv'); if (!pv) return; var er = $('#erro'); er.hidden = true;
      try { PT.parar(); if (!/^X:/m.test(ed.value)) throw new Error('A partitura tem de começar por X:1'); if (!/^K:/m.test(ed.value)) throw new Error('Falta a linha K: (tom), por exemplo K:C'); PT.montar(pv, injeta(ed.value, EST.voz), EST.voz); }
      catch (e) { er.hidden = false; er.textContent = e.message; }
    }
    ed.oninput = function () { EST.texto = ed.value; clearTimeout(tm); tm = setTimeout(desenha, 700); };
    $$('[data-v]').forEach(function (b) { b.onclick = function () { EST.voz = b.dataset.v; $$('[data-v]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); desenha(); }; });
    window.NDO_EST_APLICA = function (abc, voz) { EST.texto = abc; ed.value = abc; EST.voz = voz; $$('[data-v]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === voz)); }); desenha(); };
    desenha();
    var gu = $('#gu');
    if (gu) gu.onclick = async function () {
      var gm = $('#gm'), tt = $('#tt').value.trim() || ((ed.value.match(/^T:(.*)$/m) || [])[1] || '').trim();
      if (!tt) return aviso(gm, 'Dá um título à música.');
      if (!$('#mn').checked) return aviso(gm, 'Confirma que és o autor ou tens autorização.');
      var reg = { titulo: tt, abc: ed.value, publica: $('#pb').checked, licenca: $('#lc').value };
      var r = EST.id ? await N.sb.from('composicoes').update(Object.assign({ atualizado: new Date().toISOString() }, reg)).eq('id', EST.id) : await N.sb.from('composicoes').insert(Object.assign({ autor: N.uid() }, reg)).select('id').single();
      if (r.error) return aviso(gm, N.msg(r.error));
      if (!EST.id && r.data) EST.id = r.data.id;
      aviso(gm, 'Guardado.', true); lista();
    };
    async function lista() {
      if (N.dentro()) {
        var m = await N.sb.from('composicoes').select('id,titulo,abc,publica,licenca,atualizado').eq('autor', N.uid()).order('atualizado', { ascending: false });
        var bx = $('#minhas'); if (!bx) return;
        bx.innerHTML = '<h3>As minhas composições</h3>' + ((m.data && m.data.length) ? '' : '<p class="muted small">Ainda não guardaste nenhuma.</p>');
        (m.data || []).forEach(function (c) {
          var d = document.createElement('div'); d.className = 'lesson'; d.innerHTML = '<span class="t"><b>' + esc(c.titulo) + '</b><span>' + (c.publica ? 'Pública' : 'Privada') + ' · ' + data(c.atualizado) + '</span></span><button class="mini2" data-ab>Abrir</button><button class="mini2" data-ap>Apagar</button>';
          bx.appendChild(d);
          d.querySelector('[data-ab]').onclick = function () { EST.id = c.id; EST.texto = c.abc; pgEstudio(); window.scrollTo(0, 0); };
          d.querySelector('[data-ap]').onclick = async function () { if (confirm('Apagar "' + c.titulo + '"?')) { await N.sb.from('composicoes').delete().eq('id', c.id); if (EST.id === c.id) EST.id = null; lista(); } };
        });
      }
      var o = await N.sb.from('composicoes').select('id,titulo,abc,licenca,autor,profiles(nome,avatar)').eq('publica', true).order('criado', { ascending: false }).limit(20);
      var cb = $('#comu'); if (!cb) return;
      cb.innerHTML = '<h3>Da comunidade</h3>' + ((o.data && o.data.length) ? '' : '<p class="muted small">Ainda ninguém publicou. Sê o primeiro.</p>');
      (o.data || []).forEach(function (c) {
        var cc = /^CC/.test(c.licenca), d = document.createElement('div'); d.className = 'lesson';
        d.innerHTML = '<span class="t"><b>' + esc(c.titulo) + '</b><span>' + nome(c) + ' · ' + esc(c.licenca) + '</span></span><button class="mini2" data-ou>Ouvir</button>' + (cc ? '<button class="mini2" data-co>Copiar</button>' : '') + '<button class="mini2" data-de>Denunciar</button>';
        cb.appendChild(d);
        d.querySelector('[data-ou]').onclick = function () { EST.id = null; EST.texto = c.abc; pgEstudio(); window.scrollTo(0, 0); };
        var co = d.querySelector('[data-co]'); if (co) co.onclick = function () { EST.id = null; EST.texto = c.abc + '\n%% Original de ' + (c.profiles ? c.profiles.nome : 'autor') + ' (' + c.licenca + ')\n'; pgEstudio(); window.scrollTo(0, 0); };
        d.querySelector('[data-de]').onclick = function () { denunciar('composicao', c.id); };
      });
    }
    if (N.sb) lista();
  }

  // ---------- moderação ----------
  async function denuncias(box) {
    box.innerHTML = '<p class="muted">A carregar…</p>';
    var r = await N.sb.from('denuncias').select('id,tipo,item,motivo,criado,tratada').eq('tratada', false).order('criado', { ascending: true });
    box.innerHTML = '';
    if (!r.data || !r.data.length) { box.innerHTML = '<div class="soon">Não há denúncias por tratar.</div>'; return; }
    for (var i = 0; i < r.data.length; i++) (async function (d) {
      var el = document.createElement('div'); el.className = 'card';
      var ref = '';
      if (d.tipo === 'topico') ref = '<a href="#topico/' + d.item + '">Abrir tópico #' + d.item + '</a>';
      else if (d.tipo === 'resposta') { var q = await N.sb.from('respostas').select('topico').eq('id', d.item).maybeSingle(); ref = q.data ? '<a href="#topico/' + q.data.topico + '">Abrir o tópico da resposta #' + d.item + '</a>' : 'Resposta #' + d.item + ' (já não existe)'; }
      else ref = 'Composição #' + d.item;
      el.innerHTML = '<span class="kicker">' + esc(d.tipo) + ' · ' + data(d.criado) + '</span><div>' + txt(d.motivo) + '</div><div class="small">' + ref + '</div><div class="row"><button class="btn ghost sm" data-t>Marcar como tratada</button>' + (d.tipo !== 'composicao' ? '<button class="btn ghost sm" data-o>Ocultar conteúdo</button>' : '<button class="btn ghost sm" data-x>Apagar composição</button>') + '</div>';
      box.appendChild(el);
      el.querySelector('[data-t]').onclick = async function () { await N.sb.from('denuncias').update({ tratada: true }).eq('id', d.id); el.remove(); };
      var o = el.querySelector('[data-o]'); if (o) o.onclick = async function () { await N.sb.rpc('moderar', { tab: d.tipo === 'topico' ? 'topicos' : 'respostas', item: d.item, esconder: true }); await N.sb.from('denuncias').update({ tratada: true }).eq('id', d.id); el.remove(); };
      var x = el.querySelector('[data-x]'); if (x) x.onclick = async function () { await N.sb.from('composicoes').delete().eq('id', d.item); await N.sb.from('denuncias').update({ tratada: true }).eq('id', d.id); el.remove(); };
    })(r.data[i]);
  }
  window.NDO_DEN = denuncias; window.NDO_FMT = { data: data, txt: txt };
  function pgModeracao() { location.hash = '#forum'; }

  // ---------- páginas legais ----------
  function pgLegal(p) {
    var LG = window.LEGAL, L = LG && LG[p[1]];
    if (!L) {
      view.innerHTML = '<div class="stack"><a class="back" href="#home">‹ Início</a><div><span class="kicker">Transparência</span><h1>Informação legal</h1></div><p class="muted" style="margin:0">Tudo o que precisas de saber sobre os teus dados, os direitos de autor e as regras do site, em linguagem simples.</p>' +
        Object.keys(LG).map(function (k) { return '<a class="card cardhub" href="#legal/' + k + '"><span><b>' + LG[k].titulo + '</b><span>' + LG[k].resumo + '</span></span></a>'; }).join('') + '<a class="card cardhub" href="pdf/termos-legais-saxovyon.pdf" target="_blank" rel="noopener" download><span><b>Descarregar todos os termos legais (PDF)</b><span>Todos os documentos num só ficheiro, para guardares ou imprimires.</span></span></a>' + '<p class="small">Contacto: <a href="mailto:contacto@saxovyon.com">contacto@saxovyon.com</a></p></div>';
      return;
    }
    var h = L.html, toc = [], n = 0;
    if (h.indexOf('{{OBRAS}}') >= 0) {
      var pecas = (window.MUSICAS || []).filter(function (m) { return m.tipo !== 'exercicio' && m.fonte; });
      var obras = pecas.map(function (m) { return '<tr><td>' + esc(m.titulo) + '</td><td>' + esc(m.fonte.autor) + (m.fonte.anos ? ' (' + esc(m.fonte.anos) + ')' : '') + '</td><td>' + esc(m.fonte.estado.replace(/^Domínio público: /, 'Domínio público · ')) + '</td></tr>'; }).join('') +
        '<tr><td>Escalas, arpejos, ritmos e notas longas</td><td>Saxovyon</td><td>Exercícios originais, sem direitos de terceiros</td></tr>';
      h = h.replace('{{OBRAS}}', '<table><tr><th>Obra</th><th>Autoria</th><th>Estado</th></tr>' + obras + '</table>');
    }
    h = h.replace(/<h2>(.*?)<\/h2>/g, function (m, t) { n++; toc.push('<li><a href="#" data-sec="s' + n + '">' + t.replace(/^\d+\.\s*/, '') + '</a></li>'); return '<h2 id="s' + n + '">' + t + '</h2>'; });
    view.innerHTML = '<div class="stack legal"><a class="back" href="#legal">‹ Informação legal</a><div><span class="kicker">Informação legal</span><h1>' + L.titulo + '</h1></div><p class="small" style="margin:0">Última atualização: 4 de dezembro de 2026</p>' +
      '<div class="resumo"><b>Em resumo:</b> ' + L.resumo + '</div>' + (toc.length > 2 ? '<div class="toc"><b>Neste documento</b><ol>' + toc.join('') + '</ol></div>' : '') + h + '</div>';
    $$('[data-sec]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var t = document.getElementById(a.dataset.sec); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
  }

  // ---------- registo de rotas ----------
  var R = window.NDO_ROTAS = {
    entrar: pgEntrar, 'nova-senha': pgNovaSenha, forum: pgForum, topico: pgTopico, 'novo-topico': pgNovoTopico,
    estudio: pgEstudio, moderacao: pgModeracao, legal: pgLegal
  };
  window.NDO_NAV = { entrar: 'profile', 'nova-senha': 'profile', forum: 'forum', topico: 'forum', 'novo-topico': 'forum', estudio: 'estudio', moderacao: 'profile', legal: '' };
  // cartão de conta no Perfil
  window.NDO_CONTA = function (raiz) {
    if (!raiz) return;
    var c = document.createElement('div'); c.className = 'card'; raiz.insertBefore(c, raiz.children[1] || null);
    function mostra() {
      if (!N.sb) { c.remove(); return; }
      if (!N.dentro()) { c.innerHTML = '<h3>Conta</h3><span class="muted small">Cria conta para guardares o progresso na nuvem, usares o fórum e partilhares composições.</span><a class="btn full" href="#entrar">Entrar ou criar conta</a>'; return; }
      var pf = N.perfil || {};
      c.innerHTML = '<div class="avedit">' + window.NDO_AVATAR(pf, 'xl') + '<div class="quem"><h3>' + esc(pf.nome || 'A minha conta') + '</h3><span class="mail">' + esc(N.sessao.user.email) + '</span>' + (N.mod() ? '<span class="selo">' + (pf.papel === 'admin' ? 'Administrador' : 'Moderador') + '</span>' : '') + '</div></div>' +
        '<div class="row"><label class="btn ghost sm" for="foto" style="cursor:pointer">Escolher foto</label>' + (pf.avatar ? '<button class="btn ghost sm" id="fx">Tirar foto</button>' : '') + '</div><input id="foto" type="file" accept="image/jpeg,image/png,image/webp" hidden>' +
        '<label class="small" for="cn">Nome público</label><input id="cn" class="inp" maxlength="40" value="' + esc(pf.nome || '') + '"><label class="small" for="cb">Sobre mim (opcional)</label><textarea id="cb" class="inp" rows="2" maxlength="300">' + esc(pf.bio || '') + '</textarea>' +
        '<button class="btn full" id="cg">Guardar perfil</button><p id="cm" class="fb" hidden></p>' +
        '<button class="btn ghost full" id="cd">Descarregar os meus dados</button><button class="btn ghost full" id="cs">Sair</button><button class="btn ghost full" id="cx" style="color:#7A2A0C;border-color:#7A2A0C">Apagar a minha conta</button>';
      $('#foto').onchange = async function () {
        var f = this.files[0]; if (!f) return;
        try { var b = await new Promise(function (res) { quadrado(f, 320, res); }); if (!b) throw new Error('Não consegui ler essa imagem.'); await N.subirAvatar(b); }
        catch (e) { aviso($('#cm'), /avatar|column|bucket|not found/i.test(String(e && e.message)) ? 'A foto de perfil ainda não está ativada neste serviço.' : N.msg(e)); }
      };
      if ($('#fx')) $('#fx').onclick = async function () { try { await N.tirarAvatar(); } catch (e) { aviso($('#cm'), N.msg(e)); } };
      $('#cg').onclick = async function () { var n = $('#cn').value.trim(); if (n.length < 2) return aviso($('#cm'), 'O nome precisa de 2 letras.'); try { await N.atualizarPerfil({ nome: n, bio: $('#cb').value.trim() }); aviso($('#cm'), 'Guardado.', true); } catch (e) { aviso($('#cm'), N.msg(e)); } };
      $('#cs').onclick = async function () { await N.sair(); location.hash = '#home'; };
      $('#cd').onclick = async function () { try { var d = await N.meusDados(), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' })); a.download = 'notas-de-ouro-os-meus-dados.json'; a.click(); } catch (e) { aviso($('#cm'), N.msg(e)); } };
      $('#cx').onclick = async function () { if (!confirm('Apagar a conta e todos os dados na nuvem? Não dá para desfazer.')) return; try { await N.apagarConta(); location.hash = '#home'; } catch (e) { aviso($('#cm'), N.msg(e)); } };
    }
    mostra(); N.espera.then(mostra); N.aoMudar(function () { if (document.body.contains(c)) mostra(); });
  };
  var h0 = (location.hash || '').replace('#', '').split('/')[0];
  if (R[h0]) A.route();
  N.aoMudar(function () { var h = (location.hash || '').replace('#', '').split('/')[0]; if (N.dentro() && (h === '' || h === 'home' || h === 'profile') && (function () { try { return localStorage.getItem('volta'); } catch (x) { return null; } })()) { var vv = volta(); if (vv) { location.hash = vv; return; } } if (h === 'entrar' || h === 'profile' || h === 'home' || h === '') A.route(); });
})();

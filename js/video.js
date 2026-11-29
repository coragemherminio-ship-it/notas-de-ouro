/* Janela flutuante de vídeo (YouTube, incorporação oficial). Continua a tocar ao mudar de página. */
(function () {
  var VID = {
    'vio-1-2': [['uU-mmYqomFU', 'Como segurar o violino'], ['ebDzih1xOBk', 'Como segurar o arco']],
    'vio-p-1': [['uU-mmYqomFU', 'Como segurar o violino']],
    'vio-p-2': [['AOAym5MvXO8', 'Afinar o violino passo a passo']],
    'vio-p-3': [['ivmigFf1Ty0', 'Limpar o violino passo a passo'], ['3dMQtOBSm2c', 'Limpar e guardar o violino']],
    'vio-p-4': [['ebDzih1xOBk', 'Como segurar o arco'], ['ZA-rf2XLtho', 'Como passar breu no arco']],
    'vio-p-6': [['Bi7WnLm7YDA', 'Os 7 erros mais comuns de iniciantes']],
    'vio-p-7': [['Bi7WnLm7YDA', 'Os 7 erros mais comuns de iniciantes']],
    'sax-1-2': [['3V1bYnfgfuQ', 'Como tocar saxofone: montar, palheta, postura'], ['YkqAhQk-Kaw', 'Montar a boquilha e a palheta']],
    'sax-p-1': [['3V1bYnfgfuQ', 'Como tocar saxofone: montar, palheta, postura'], ['YkqAhQk-Kaw', 'Montar a boquilha e a palheta']],
    'sax-p-3': [['iClCAdvKlAU', 'Como limpar o saxofone'], ['SBlz0MGiUmc', 'Cuidados ao guardar o saxofone']],
    'sax-p-4': [['YJzX3xOggCE', 'Como montar a palheta']],
    'sax-p-2': [['uga6-jqr71g', 'Exercícios para melhorar o som']],
    'sax-p-5': [['ZQwrTs1OKxI', 'Como respirar no saxofone'], ['GsIq2pVbYnY', 'Melhorar a respiração']]
  };
  var el = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fechar() { if (el) { el.remove(); el = null; } }
  function abrir(id, titulo) {
    if (!/^[\w-]{11}$/.test(id)) return;
    fechar();
    el = document.createElement('div');
    el.id = 'vflut';
    el.innerHTML = '<div class="vh"><span class="vt">' + esc(titulo || 'Vídeo') + '</span>' +
      '<button type="button" class="vb" data-a="min" aria-label="Minimizar">–</button>' +
      '<button type="button" class="vb" data-a="x" aria-label="Fechar">×</button></div>' +
      '<div class="vc"><div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '?rel=0&playsinline=1" title="' + esc(titulo || 'Vídeo') + '" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
      '<a class="small" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=' + id + '">Não abre? Ver no YouTube</a></div>';
    el.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a');
      if (a === 'x') fechar();
      else if (a === 'min') el.classList.toggle('mini');
    });
    document.body.appendChild(el);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-yt]');
    if (!b) return;
    e.preventDefault();
    abrir(b.getAttribute('data-yt'), b.getAttribute('data-yt-t'));
  });
  function cartao(lid, pesq) {
    var L = VID[lid] || [], h = '<div class="card"><h3>Ver em vídeo</h3>';
    if (L.length) {
      h += '<p class="muted small" style="margin:0 0 8px">Abre numa janela dentro do Saxovyon e continua a tocar enquanto navegas.</p><div class="stack">' +
        L.map(function (v) { return '<button type="button" class="btn ghost full" data-yt="' + v[0] + '" data-yt-t="' + esc(v[1]) + '">▶ ' + esc(v[1]) + '</button>'; }).join('') + '</div>';
    } else h += '<p class="muted small" style="margin:0 0 8px">Aulas de vídeo sobre este tema, no YouTube. Abre noutro separador.</p>';
    h += '<a class="btn ghost full" style="margin-top:8px" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=' + pesq + '">Procurar mais no YouTube</a></div>';
    return h;
  }
  window.NDO_VIDEO = { abrir: abrir, fechar: fechar, cartao: cartao };
})();

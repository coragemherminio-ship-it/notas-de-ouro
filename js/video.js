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
    'teo-0-1': [['r5FsoWHRoTw', 'Ritmo e pulsação'], ['v_1m31T6hQ0', 'O que é o pulso']],
    'teo-1-1': [['v_1m31T6hQ0', 'O que é o pulso'], ['7YD-Kaqp2Zk', 'Elementos da música']],
    'teo-1-2': [['OE3nirJQpIE', 'Pauta, claves e notas na clave de Sol'], ['S7rnmAVPsxU', 'Pauta e leitura na clave de Sol']],
    'teo-1-3': [['Rhd_PGP9ijo', 'Figuras musicais'], ['uTuKzT4C0p8', 'Figuras musicais e tempos']],
    'teo-1-4': [['zohKeOIARck', 'Compasso simples e composto'], ['TBfBXsoEzW0', 'Tempo, compasso e andamento']],
    'teo-1-5': [['Rhd_PGP9ijo', 'Figuras e pausas'], ['j9xhvL4dEa8', 'Semibreve, mínima, semínima e pausas']],
    'teo-1-6': [['6wvsxe_xRVQ', 'Tons, semitons e escala maior']],
    'teo-2-1': [['x1gHjYZtH2A', 'Duração do tempo musical'], ['ws0U8PIrolw', 'Equivalência das figuras']],
    'teo-2-2': [['mII1mgI3cmU', 'Compasso composto e 6/8'], ['7QKsxGQj9V0', 'Como solfejar o 6/8']],
    'teo-2-3': [['HnvyoLq8TlQ', 'Armaduras de clave'], ['v1KTwUvcoE0', 'Escalas e armaduras maiores']],
    'teo-2-4': [['SomH9xQ_6bU', 'Intervalos musicais'], ['uFHCKtkC_JQ', 'Conhecer os intervalos']],
    'teo-2-5': [['giksAPP27_U', 'Andamento musical'], ['7YD-Kaqp2Zk', 'Pulso e andamento']],
    'teo-2-6': [['sfHXFj0TuCQ', 'Sinais de articulação e fermata']],
    'teo-3-1': [['-Mk58c1Mh3Y', 'Círculo das quintas']],
    'teo-3-2': [['27tWm2YA6Ow', 'Escalas menores e círculo das quintas']],
    'teo-3-4': [['zohKeOIARck', 'Compasso simples e composto'], ['mII1mgI3cmU', 'Compasso composto']],
    'teo-4-3': [['zWqHNoXorzE', 'Modos gregos e campo harmónico']],
    'teo-5-4': [['GJSV6PR5o4c', 'Modos gregos para improvisar']],
    'vio-1-3': [['ebDzih1xOBk', 'Como segurar o arco'], ['ZA-rf2XLtho', 'Como passar breu no arco']],
    'vio-1-4': [['7N2_bzay5lM', 'Exercício de cordas soltas']],
    'vio-1-5': [['AOAym5MvXO8', 'Afinar o violino passo a passo']],
    'vio-1-1': [['uU-mmYqomFU', 'Como segurar o violino']],
    'vio-0-2': [['uU-mmYqomFU', 'Como segurar o violino'], ['ebDzih1xOBk', 'Como segurar o arco']],
    'vio-2-1': [['tYKPEVbS1b8', 'Escala de Ré maior no violino'], ['c_bQD8Fi2Rc', 'Como tocar a escala de Ré maior']],
    'vio-4-1': [['v0lIfsKCDQs', 'O jeito certo de fazer vibrato'], ['zJHQZ4df204', 'Como fazer vibrato no violino']],
    'sax-0-2': [['3V1bYnfgfuQ', 'Como tocar saxofone: primeira aula']],
    'sax-1-1': [['3V1bYnfgfuQ', 'Como tocar saxofone: primeira aula']],
    'sax-1-3': [['s5wU86oPDoo', 'Postura e cuidados com o saxofone'], ['ZQwrTs1OKxI', 'Como respirar no saxofone']],
    'sax-1-4': [['1z93XO5vS24', 'Embocadura do saxofone'], ['ojUK8xoH8lg', 'Guia de embocadura']],
    'sax-1-5': [['htev4ZcB1FM', 'Primeiras notas: Si'], ['OLEks5ZFPnE', 'Primeiras notas na partitura']],
    'sax-1-7': [['ZsUdAemEImw', 'Articulação descomplicada'], ['kwogFOYIQ0s', 'Golpe de língua']],
    'sax-2-4': [['iHZnYsSj_5c', 'Legato e staccato no saxofone'], ['zjUNRZeOzAs', 'Notas ligadas e articuladas']],
    'sax-2-5': [['ZQwrTs1OKxI', 'Como respirar no saxofone']],
    'sax-3-3': [['BMRLDHhLQig', 'Estudo do vibrato no saxofone']],
    'sax-3-4': [['DcNs8YpWXJ4', 'Improvisar sobre o blues no sax']],
    'sax-4-1': [['uga6-jqr71g', 'Exercícios para melhorar o som']],
    'sax-4-3': [['DcNs8YpWXJ4', 'Improvisar sobre o blues no sax'], ['riaEDOEPcLo', 'Exercícios de blues no sax']],
    'sax-5-2': [['TGNsqJvwD_c', 'Subtone no saxofone'], ['Z7q_yglUen4', 'Growl no saxofone']],
    'sax-p-5': [['ZQwrTs1OKxI', 'Como respirar no saxofone'], ['GsIq2pVbYnY', 'Melhorar a respiração']],
    'gui-1-11': [['YNHirPHXKR8', 'Diferenças entre a guitarra de Coimbra e a de Lisboa (entrevista)'], ['HoC0mTEVEpc', 'Guitarras à Portuguesa: documentário de Ivan Dias'], ['1MSRVaA9eT8', 'Guitarra de Carlos Paredes: Verdes Anos (Canção de Coimbra)']],
    'gui-1-13': [['odywqKxhy5s', 'Como se faz uma guitarra de fado']],
    'gui-2-8': [['x9aZxGJmamw', 'Guitarra portuguesa ao vivo no Museu do Fado']],
    'gui-3-8': [['-9ANo80hubo', 'Fado corrido: aula de guitarra portuguesa']],
    'gui-4-4': [['pFNz3W6-ZYA', 'Carlos Paredes: Canção Verdes Anos (áudio oficial)'], ['1MSRVaA9eT8', 'Verdes Anos na guitarra de Carlos Paredes']],
    'gui-5-4': [['VGgIlLfVEmQ', 'Amália Rodrigues: Estranha forma de vida (vídeo oficial)'], ['-9ANo80hubo', 'Fado corrido: aula de guitarra portuguesa']],
    'bat-1-1': [['p6VgfT46NV0', 'Nome e som de cada peça da bateria']],
    'bat-1-3': [['ATGyS5sIG1Q', 'Como segurar as baquetas']],
    'bat-1-5': [['H2-cfI_DuQs', 'Bateria com partitura: exercícios iniciais']],
    'bat-1-9': [['Y5wipw6W_CE', 'O primeiro ritmo de bateria']],
    'bat-2-10': [['H2-cfI_DuQs', 'Bateria com partitura: exercícios iniciais']]
  };
  var PADRAO = {
    gui: [['LhpwyoNO9hM', 'Guitarra portuguesa: 1.ª lição'], ['sK2cPEt9PE8', 'Aula de guitarra portuguesa passo a passo']],
    bat: [['ATGyS5sIG1Q', 'Como segurar as baquetas'], ['p6VgfT46NV0', 'Nome e som de cada peça da bateria'], ['Y5wipw6W_CE', 'O primeiro ritmo de bateria']],
    teo: [['OE3nirJQpIE', 'Teoria musical: pauta e clave de Sol'], ['Rhd_PGP9ijo', 'Figuras musicais']],
    par: [['OE3nirJQpIE', 'Pauta, claves e notas'], ['Rhd_PGP9ijo', 'Figuras musicais']],
    vio: [['uU-mmYqomFU', 'Como segurar o violino'], ['ebDzih1xOBk', 'Como segurar o arco']],
    sax: [['3V1bYnfgfuQ', 'Como tocar saxofone: primeira aula'], ['YkqAhQk-Kaw', 'Montar a boquilha e a palheta']]
  };
  var el = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fechar() { if (el) { el.remove(); el = null; } }
  function abrir(id, titulo) {
    if (!/^[\w-]{11}$/.test(id)) return;
    fechar();
    el = document.createElement('div');
    el.id = 'vflut';
    var ok = !window.NDO_CONS || window.NDO_CONS.yt();
    el.innerHTML = '<div class="vh"><span class="vt">' + esc(titulo || 'Vídeo') + '</span>' +
      '<button type="button" class="vb" data-a="min" aria-label="Minimizar">–</button>' +
      '<button type="button" class="vb" data-a="x" aria-label="Fechar">×</button></div>' +
      (ok ? '<div class="vc"><div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '?rel=0&playsinline=1" title="' + esc(titulo || 'Vídeo') + '" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
      '<a class="small" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=' + id + '">Não abre? Ver no YouTube</a></div>' : '<div class="vc vcons"><p>Este vídeo é do YouTube, que pode usar cookies quando o reproduzes. Para o veres aqui dentro, aceita os cookies do YouTube.</p><div class="stack"><button type="button" class="btn full" data-a="ok">Aceitar e ver aqui</button><a class="btn ghost full" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=' + id + '">Abrir no YouTube</a></div></div>');
    el.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a');
      if (a === 'x') fechar();
      else if (a === 'min') el.classList.toggle('mini');
      else if (a === 'ok') { window.NDO_CONS.aceitaYt(); abrir(id, titulo); }
    });
    document.body.appendChild(el);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-yt]');
    if (!b) return;
    e.preventDefault();
    abrir(b.getAttribute('data-yt'), b.getAttribute('data-yt-t'));
  });
  function cartao(lid, pesq, curso) {
    var pre = String(lid).slice(0, 3), L = VID[lid] || (window.NDO_VID_EXTRA && window.NDO_VID_EXTRA[lid]) || PADRAO[PADRAO[pre] ? pre : (curso === 'violino' ? 'vio' : curso === 'saxofone' ? 'sax' : curso === 'teoria' ? 'teo' : 'par')] || [], h = '<div class="card"><h3>Ver em vídeo</h3>';
    if (L.length) {
      h += '<p class="muted small" style="margin:0 0 8px">Abre numa janela dentro do Saxovyon e continua a tocar enquanto navegas.</p><div class="stack">' +
        L.map(function (v) { return '<button type="button" class="btn ghost full" data-yt="' + v[0] + '" data-yt-t="' + esc(v[1]) + '">▶ ' + esc(v[1]) + '</button>'; }).join('') + '</div>';
    } else h += '<p class="muted small" style="margin:0">Ainda não há vídeo verificado para esta aula. Só juntamos vídeos que confirmámos um a um.</p>';
    h += '</div>';
    return h;
  }
  window.NDO_VID_PESSOA = {
    'Carlos Paredes': [['pFNz3W6-ZYA', 'Carlos Paredes: Canção Verdes Anos (áudio oficial)']],
    'Amália Rodrigues': [['VGgIlLfVEmQ', 'Amália Rodrigues: Estranha forma de vida (vídeo oficial)']]
  };
  function porPessoa(n) { var L = (window.NDO_VID_PESSOA || {})[n] || []; return L.map(function (x) { return '<button type="button" class="btn ghost sm" data-yt="' + x[0] + '" data-yt-t="' + esc(x[1]) + '">▶ ' + esc(x[1]) + '</button>'; }).join(''); }
  window.NDO_VIDEO = { pessoa: porPessoa, abrir: abrir, fechar: fechar, cartao: cartao };
})();

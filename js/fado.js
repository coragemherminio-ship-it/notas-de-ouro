/* Fado: história, estilos, instrumentos e exercícios originais para violino e saxofone. */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  var TOM = 'Am';
  var EX = [
    { id: 'f1', l: 'Toca a noite devagar<br>na corda que não adormece,<br>cada nota é um lugar<br>onde a saudade amanhece.', t: 'Frase lenta', d: 'Notas longas, sem pressa. Deixa a nota respirar e termina em silêncio, como quem acaba uma frase cantada.',
      c: '"Am"A3 B c2 B2 | "Dm"A3 G F2 E2 | "E7"^G3 A B2 c2 | "Am"A6 z2 |\n"Am"c3 d e2 d2 | "Dm"c3 B A2 F2 | "E7"E3 ^G B2 ^G2 | "Am"A6 z2 |]' },
    { id: 'f2', l: 'Há um choro pequenino<br>escondido em cada nota,<br>que dá alma ao meu destino<br>e à voz que o vento transporta.', t: 'A mesma frase com ornamentos', d: 'As notas pequenas são apojaturas: toca-as muito depressa, quase coladas à nota seguinte. Dão ao fado o seu «choro».',
      c: '"Am"{B}A3 B {d}c2 B2 | "Dm"{B}A3 G {G}F2 E2 | "E7"{A}^G3 A {c}B2 c2 | "Am"A6 z2 |\n"Am"{d}c3 d {f}e2 d2 | "Dm"{d}c3 B {B}A2 F2 | "E7"E3 ^G {c}B2 ^G2 | "Am"A6 z2 |]' },
    { id: 'f3', l: 'Pergunta a voz no silêncio,<br>responde a corda a chorar;<br>entre o dizer e o ouvir<br>mora o fado a respirar.', t: 'Pergunta e resposta', d: 'No fado a voz canta e o instrumento responde. Aqui tocas a «pergunta» (compassos 1 a 4) e, no compasso 5, entra a «resposta».',
      c: '"Am"e4 d2 c2 | "Dm"d4 c2 B2 | "E7"^G4 A2 B2 | "Am"A6 z2 |\n"Am"z4 c2 d2 | "Dm"e4 d2 c2 | "E7"B4 ^G2 B2 | "Am"A8 |]' }
  ];
  var EXV = [
    { id: 'v1', l: 'Desliza o arco no ar<br>como quem chama um adeus;<br>é o violino a cantar<br>o que não dizem os meus.', t: 'Violino: deslizar entre notas (portamento)', d: 'As ligaduras pedem que deslizes o dedo de uma nota para a outra sem cortar o arco, como a voz do fadista. Arco lento e vibrato suave nas notas longas.',
      c: '"Am"(A2 c2) e4 | "Dm"(d2 c2) A4 | "E7"(^G2 B2) e4 | "Am"(c2 B2) A4 |]' },
    { id: 'v2', l: 'Responde a corda ligeira<br>ao que a voz deixou dito,<br>pequena luz na ladeira<br>de um fado sem um grito.', t: 'Violino: resposta da guitarra portuguesa', d: 'Notas curtas e brilhantes, em staccato leve, para responder à «voz» entre as frases. Toca perto da ponte do violino, com arco leve.',
      c: '"Am"z2 e2 d2 c2 | "Am"B2 A2 ^G2 A2 | "E7"B2 c2 d2 B2 | "Am"A4 z4 |]' }
  ];
  var EXS = [
    { id: 's1', l: 'Respira fundo e começa,<br>deixa o som ser a tua voz;<br>o sax canta sem pressa<br>o que mora dentro de nós.', t: 'Saxofone: som de voz (notas longas)', d: 'Respira fundo antes de cada frase e sustenta a nota até ao fim sem apertar. Ataque suave, quase sem a língua, como quem começa a cantar.',
      c: '"Am"A8 | "Dm"d8 | "E7"^G6 B2 | "Am"A8 |]' },
    { id: 's2', l: 'Entre um fôlego e outro fôlego<br>cabe a saudade inteira;<br>o silêncio é o mais bonito<br>lugar da melodia.', t: 'Saxofone: frase com respiração', d: 'A vírgula (") marca onde respiras. Faz a frase inteira numa só respiração e deixa um pequeno silêncio no fim, como no fado cantado.',
      c: '"Am"c3 d e2 d2 | "Dm"c3 B A4 | "E7"B3 ^G E2 ^G2 | "Am"A8 |]' }
  ];
  var ESTILOS = [
    ['Fado de Lisboa', 'O mais conhecido. Nasceu em Lisboa no início do século XIX, em bairros como a Alfama e a Mouraria, e é cantado por vozes de homem e de mulher com guitarra portuguesa e viola.'],
    ['Fado de Coimbra', 'Ligado à tradição académica da cidade, é muitas vezes cantado ao serão e em serenatas, e tem um carácter mais contido, de poesia e de serenata.'],
    ['Fado corrido', 'Uma das formas tradicionais de acompanhamento: andamento regular e a mesma música para várias quadras do poema. É um bom ponto de partida para quem quer aprender a tocar.'],
    ['Fado menor', 'Uma das formas mais clássicas, em tom menor, com uma melodia mais lenta e dramática. É aqui que se sente melhor a «saudade».'],
    ['Fado vadio', 'O fado cantado por amadores, entre amigos, em casas de fado e coletividades. Lembra que o fado é de todos, e não só dos profissionais.']
  ];
  var VIDS = [
    ['Para conhecer', [['JDM1iO3gxfs', 'Breve história do Fado']]],
    ['Fado corrido', [['BbmrdMMQzIQ', 'Fado corrido (Amália Rodrigues)']]],
    ['Guitarra portuguesa', [['v1Ev-ILUvKU', 'Custódio Castelo: a arte da guitarra portuguesa'], ['GwY_ZyUZ4hM', 'Custódio Castelo: Sobre Lisboa']]],
    ['Violino e fado', [['CdQ6v-fsBCU', 'Natalia Juskiewicz: um violino no fado']]],
    ['Saxofone e fado', [['7pFRewkhcSw', 'Joaquim Pederneira: Fado Cuf, ao saxofone'], ['gjC0Ns4-EL8', 'Rão Kyao: Fado bailado'], ['ZDtgBaoayeI', 'Fado português: sax e piano']]]
  ];
  function blocoVid() {
    return VIDS.map(function (g) {
      return '<h3 style="margin:14px 0 6px">' + g[0] + '</h3><div class="stack" style="gap:8px">' + g[1].map(function (v) { return '<button type="button" class="btn ghost full" data-yt="' + v[0] + '" data-yt-t="' + esc(v[1]) + '">▶ ' + esc(v[1]) + '</button>'; }).join('') + '</div>';
    }).join('');
  }
  function ouvir(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }
  function pgFado() {
    var voz0 = A.voz();
    view.innerHTML = '<div class="stack fadopg">' +
      '<div><span class="kicker">Música portuguesa</span><h1>Fado</h1></div>' +
      '<div class="card"><h3>O fado, em poucas palavras</h3><p>O fado é a canção urbana de Portugal. Junta poesia, voz e a guitarra portuguesa, e fala de saudade, amor, destino e da vida das pessoas. Em 27 de novembro de 2011 foi inscrito pela UNESCO na lista do Património Cultural Imaterial da Humanidade.</p>' +
      '<p class="small"><a href="https://ich.unesco.org/en/RL/fado-urban-popular-song-of-portugal-00563" target="_blank" rel="noopener">Ver a inscrição na UNESCO</a> · <a href="https://museudofado.pt" target="_blank" rel="noopener">Museu do Fado, em Lisboa</a></p></div>' +
      '<h2>Os estilos</h2>' + ESTILOS.map(function (e) { return '<div class="card"><h3>' + e[0] + '</h3><p>' + e[1] + '</p></div>'; }).join('') +
      '<h2>Os instrumentos</h2>' +
      '<div class="card"><h3>Guitarra portuguesa</h3><p>Tem 12 cordas de aço, em seis pares, e um som brilhante e cantante, com a forma de pera. É o instrumento que mais identifica o fado e toca as pequenas frases entre os versos.</p></div>' +
      '<div class="card"><h3>Viola de fado</h3><p>A viola (guitarra clássica) faz o acompanhamento: o baixo e os acordes que seguram a voz. O contrabaixo juntou-se mais tarde em muitos grupos.</p></div>' +
      '<h2>Fado com violino e saxofone</h2>' +
      '<div class="card"><h3>Como pensar</h3><ul><li><b>Violino:</b> pode fazer o papel da guitarra portuguesa, com pequenas respostas entre as frases, ou cantar a melodia com portamento (deslizar entre notas) e vibrato lento.</li><li><b>Saxofone:</b> funciona como a própria voz do fadista. Toca com som cheio, frases longas, ataques suaves e muito silêncio entre elas.</li><li><b>Tom menor:</b> quase tudo começa em Lá menor. Sol sustenido (♯) na dominante dá aquela tensão típica.</li><li><b>Ritmo livre:</b> o fado «fala». Pode demorar um pouco numa nota e adiantar-se noutra (rubato). Primeiro toca certo, depois toca com alma.</li></ul></div>' +
      '<h2>Exercícios e partituras</h2><p class="muted" style="margin:0">Escolhe o teu instrumento. Os exercícios são originais, no estilo do fado, escritos para este site. Toca primeiro devagar, a ouvir a frase.</p>' +
      '<div class="chips" id="fchips">' + [['violino', 'Violino'], ['piano', 'Piano'], ['viola', 'Viola'], ['alto', 'Saxofone alto'], ['tenor', 'Saxofone tenor']].map(function (v) { return '<button class="chip' + (v[0] === voz0 ? ' on' : '') + '" data-v="' + v[0] + '" type="button">' + v[1] + '</button>'; }).join('') + '</div>' +
      '<div class="stack" id="fex"></div>' +
      '<div class="card"><h3>Toca com acompanhamento de fado</h3><p>O Misturador tem agora o estilo <b>Fado</b>, com viola e baixo, e três sequências de acordes de fado. Escolhe e toca por cima.</p><div class="row"><button class="btn" id="fmix" type="button">Abrir no Misturador (Fado menor)</button></div></div>' +
      '<h2>Ouvir e conhecer</h2><div class="card"><p>Ouvir muito é a melhor escola. Os vídeos abrem aqui no site, numa janela que continua a tocar enquanto navegas (o YouTube só carrega depois de aceitares).</p>' + blocoVid() + '</div>' +
      '<p class="small muted">Música e letras desta página: criação original de Hermínio Coragem, escrita de raiz para ensinar. Não copiamos letras nem partituras de fadistas, compositores ou poetas. As obras de outros artistas só aparecem como ligações para os vídeos oficiais.</p>' +
      '</div>';
    function desenha(voz) {
      var sx = voz === 'alto' ? 9 : voz === 'tenor' ? 14 : 0;
      var lista = EX.concat((voz === 'violino' || voz === 'piano' || voz === 'viola') ? EXV : EXS);
      var dica = (voz === 'piano' || voz === 'viola') ? (voz === 'piano' ? 'Piano: toca a melodia com a mão direita, devagar e com toque suave, e acompanha com acordes simples na esquerda.' : 'Viola: toca a melodia nas cordas agudas, devagar, e deixa cada nota soar. Depois experimenta acompanhar com acordes simples.') : voz === 'violino' ? 'Violino: usa arco lento, vibrato suave e deixa as notas «chorar». Um bom ponto de partida é o 1.º dedo na corda Lá.' : (voz === 'alto' ? 'Saxofone alto (em Mi♭): as partituras aparecem já transpostas para o teu instrumento. Fica em Fá♯ menor quando soa em Lá menor.' : 'Saxofone tenor (em Si♭): as partituras aparecem já transpostas para o teu instrumento. Fica em Si menor quando soa em Lá menor.');
      $('#fex').innerHTML = '<div class="tip">' + dica + '</div>' + lista.map(function (x) { return '<div class="card"><h3>' + x.t + '</h3><p class="muted">' + x.d + '</p><div class="fig" id="' + x.id + '"></div><h4 style="margin:12px 0 4px">Letra original</h4><p class="letra">' + x.l + '</p><p class="small muted" style="margin:6px 0 0">Letra e música: Hermínio Coragem</p></div>'; }).join('');
      lista.forEach(function (x) {
        var texto = window.Partitura.abc({ titulo: x.t, compositor: '', compasso: '4/4', unidade: '1/8', tempo: 66, tom: TOM, corpo: x.c }, voz);
        window.Partitura.montar($('#' + x.id), texto, voz, sx ? { render: { visualTranspose: sx }, midiTranspose: 0 } : {});
      });
    }
    desenha(voz0);
    $$('#fchips .chip').forEach(function (b) { b.onclick = function () { $$('#fchips .chip').forEach(function (c) { c.classList.toggle('on', c === b); }); desenha(b.dataset.v); }; });
    $('#fmix').onclick = function () {
      window.NDO_MIX_PRE = { estilo: 'fado', prog: 'fadomenor', comp: '4/4', bpm: 66, tom: 9 };
      location.hash = '#mix';
    };
  }
  window.NDO_ROTAS = window.NDO_ROTAS || {};
  window.NDO_ROTAS.fado = pgFado;
  if (/^#fado(\/|$)/.test(location.hash)) A.route();
})();

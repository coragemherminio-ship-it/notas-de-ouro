/* Grandes mestres do violino, saxofone, piano e viola. Textos próprios; sem fotografias nem gravações de terceiros. */
(function () {
  'use strict';
  var A = window.NDO, view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  var IM = window.NDO_IMSLP || 'https://imslp.org/wiki/Category:';
  // pd: true = obras em domínio público (autor falecido há mais de 70 anos); slug = categoria no IMSLP
  var V = [
    { n: 'Arcangelo Corelli', a: '1653–1713', p: 'Itália', pd: true, s: 'Corelli,_Arcangelo', t: 'Fixou a escrita barroca para violino. As suas sonatas e concerti grossi serviram de modelo a uma geração inteira.', o: ['Sonata "La Follia", Op. 5 n.º 12', 'Concerto grosso "de Natal", Op. 6 n.º 8'] },
    { n: 'Antonio Vivaldi', a: '1678–1741', p: 'Itália (Veneza)', pd: true, s: 'Vivaldi,_Antonio', t: 'Violinista e padre, escreveu centenas de concertos. "As Quatro Estações" são das obras barrocas mais tocadas no mundo.', o: ['As Quatro Estações', 'Concerto em Lá menor, RV 356'] },
    { n: 'Johann Sebastian Bach', a: '1685–1750', p: 'Alemanha', pd: true, s: 'Bach,_Johann_Sebastian', t: 'As suas sonatas e partitas para violino solo são um marco: uma só voz que consegue soar como várias.', o: ['Sonatas e Partitas para violino solo, BWV 1001–1006', 'Concerto para dois violinos, BWV 1043'] },
    { n: 'Giuseppe Tartini', a: '1692–1770', p: 'Itália', pd: true, s: 'Tartini,_Giuseppe', t: 'Virtuoso e professor, escreveu um tratado sobre a arte do arco. Ficou célebre pela sonata do "Trilo do Diabo".', o: ['Sonata em Sol menor, "O Trilo do Diabo"'] },
    { n: 'Wolfgang Amadeus Mozart', a: '1756–1791', p: 'Áustria', pd: true, s: 'Mozart,_Wolfgang_Amadeus', t: 'Foi violinista desde criança. Os seus concertos para violino unem elegância e canto, e são muito estudados.', o: ['Concerto para violino n.º 3, K. 216', 'Concerto para violino n.º 5, K. 219'] },
    { n: 'Ludwig van Beethoven', a: '1770–1827', p: 'Alemanha', pd: true, s: 'Beethoven,_Ludwig_van', t: 'Escreveu um único concerto para violino, de grande amplitude, e sonatas que tratam violino e piano como iguais.', o: ['Concerto para violino em Ré, Op. 61', 'Sonata "Primavera", Op. 24'] },
    { n: 'Niccolò Paganini', a: '1782–1840', p: 'Itália (Génova)', pd: true, s: 'Paganini,_Niccolò', t: 'O grande virtuoso do séc. XIX. Mudou o que se julgava possível no violino. Os seus 24 Caprichos continuam a ser a prova máxima da técnica. Tocava um violino Guarneri apelidado "Il Cannone".', o: ['24 Caprichos, Op. 1', 'Concerto n.º 1 em Ré maior', '"La Campanella" (final do Concerto n.º 2)'] },
    { n: 'Joseph Joachim', a: '1831–1907', p: 'Hungria / Alemanha', pd: true, s: 'Joachim,_Joseph', t: 'Violinista e professor muito influente. Brahms escreveu para ele o seu concerto para violino.', o: ['Brahms: Concerto para violino, Op. 77 (escrito para Joachim)'] },
    { n: 'Henryk Wieniawski', a: '1835–1880', p: 'Polónia', pd: true, s: 'Wieniawski,_Henri', t: 'Virtuoso e compositor de grande lirismo. As suas peças são clássicos do repertório de concerto.', o: ['Concerto n.º 2 em Ré menor, Op. 22', 'Scherzo-Tarantelle, Op. 16', 'Légende, Op. 17'] },
    { n: 'Pablo de Sarasate', a: '1844–1908', p: 'Espanha (Pamplona)', pd: true, s: 'Sarasate,_Pablo_de', t: 'Conhecido pelo som puro e pela afinação impecável. Escreveu peças brilhantes inspiradas em melodias populares.', o: ['Zigeunerweisen (Árias Ciganas), Op. 20', 'Fantasia sobre Carmen, Op. 25'] },
    { n: 'Eugène Ysaÿe', a: '1858–1931', p: 'Bélgica', pd: true, s: 'Ysaÿe,_Eugène', t: 'Violinista e compositor. As suas seis sonatas para violino solo (1923) são uma referência da técnica moderna.', o: ['Seis Sonatas para violino solo, Op. 27'] },
    { n: 'Fritz Kreisler', a: '1875–1962', p: 'Áustria / EUA', pd: false, t: 'Violinista de som doce e inconfundível. As suas pequenas peças de salão são muito queridas do público.', o: ['Liebesleid', 'Liebesfreud', 'Praeludium e Allegro'] },
    { n: 'Jascha Heifetz', a: '1901–1987', p: 'Lituânia / EUA', pd: false, t: 'Considerado por muitos o violinista mais perfeito do séc. XX, pela técnica e pela clareza.', o: ['Gravações de Bach, Brahms e Sibelius'] },
    { n: 'Yehudi Menuhin', a: '1916–1999', p: 'EUA / Reino Unido', pd: false, t: 'Criança prodígio que se tornou músico, professor e humanista. Fundou uma escola de música para jovens.', o: ['Gravações de Bach e de Elgar'] }
  ];
  var S = [
    { n: 'Adolphe Sax', a: '1814–1894', p: 'Bélgica (Dinant)', pd: true, s: 'Sax,_Adolphe', t: 'Construtor de instrumentos que inventou o saxofone. Patenteou-o em Paris em 1846, e a família dos saxofones nasceu com ele.', o: ['Ouve o som original do instrumento em qualquer gravação de saxofone clássico'] },
    { n: 'Georges Bizet', a: '1838–1875', p: 'França', pd: true, s: 'Bizet,_Georges', t: 'Foi dos primeiros grandes compositores a dar ao saxofone alto um papel de solista na orquestra.', o: ['L\'Arlésienne (1872), música de cena e suites'] },
    { n: 'Claude Debussy', a: '1862–1918', p: 'França', pd: true, s: 'Debussy,_Claude', t: 'Escreveu uma rapsódia para saxofone e orquestra, encomendada por uma saxofonista amadora americana.', o: ['Rapsodie pour orchestre et saxophone'] },
    { n: 'Alexander Glazunov', a: '1865–1936', p: 'Rússia', pd: true, s: 'Glazunov,_Aleksandr', t: 'O seu concerto para saxofone alto (1934) é um dos pilares do repertório clássico do instrumento.', o: ['Concerto para saxofone alto em Mi bemol, Op. 109'] },
    { n: 'Maurice Ravel', a: '1875–1937', p: 'França', pd: true, s: 'Ravel,_Maurice', t: 'Usou o saxofone na orquestra com enorme efeito. O solo de saxofone tenor e o de soprano no "Boléro" são famosos.', o: ['Boléro (1928)', '"O Velho Castelo", orquestração de Quadros de uma Exposição'] },
    { n: 'Jacques Ibert', a: '1890–1962', p: 'França', pd: false, t: 'Escreveu para o saxofone um concertino muito brilhante, que faz parte do repertório de concerto.', o: ['Concertino da Camera (1935)'] },
    { n: 'Marcel Mule', a: '1901–2001', p: 'França', pd: false, t: 'O grande pioneiro do saxofone clássico. Fundou o Quarteto de Saxofones de Paris e formou gerações no Conservatório.', o: ['Gravações do Quarteto de Saxofones de Paris'] },
    { n: 'Sigurd Raschèr', a: '1907–2001', p: 'Alemanha / EUA', pd: false, t: 'Saxofonista que levou muitos compositores a escrever para o instrumento e dominou o registo agudo extremo.', o: ['Gravações de Glazunov e de Ibert'] },
    { n: 'Sidney Bechet', a: '1897–1959', p: 'EUA (Nova Orleães)', pd: false, t: 'Um dos primeiros grandes solistas do jazz e mestre do saxofone soprano, com um vibrato inconfundível.', o: ['Petite Fleur (1952)'] },
    { n: 'Coleman Hawkins', a: '1904–1969', p: 'EUA', pd: false, t: 'Fez do saxofone tenor um instrumento de primeiro plano no jazz.', o: ['Body and Soul (1939)'] },
    { n: 'Lester Young', a: '1909–1959', p: 'EUA', pd: false, t: 'Trouxe um tom leve e fluido ao saxofone tenor, que influenciou toda uma geração.', o: ['Gravações com a orquestra de Count Basie'] },
    { n: 'Charlie Parker', a: '1920–1955', p: 'EUA', pd: false, t: 'Saxofonista alto e figura central do bebop, com uma velocidade e uma invenção melódica que mudaram o jazz.', o: ['Ko-Ko (1945)', 'Now\'s the Time'] },
    { n: 'Paul Desmond', a: '1924–1977', p: 'EUA', pd: false, t: 'Saxofonista alto de som leve e cantante. Escreveu "Take Five" para o quarteto de Dave Brubeck.', o: ['Take Five (1959)'] },
    { n: 'John Coltrane', a: '1926–1967', p: 'EUA', pd: false, t: 'Saxofonista tenor e soprano de enorme exigência e profundidade. A sua música fez escola em todo o mundo.', o: ['Giant Steps (1960)', 'A Love Supreme (1965)'] },
    { n: 'Stan Getz', a: '1927–1991', p: 'EUA', pd: false, t: 'Saxofonista tenor de som macio. Ajudou a levar a bossa nova ao mundo, com João Gilberto.', o: ['Getz/Gilberto (1964)'] },
    { n: 'Cannonball Adderley', a: '1928–1975', p: 'EUA', pd: false, t: 'Saxofonista alto de swing e calor invulgares. Tocou no célebre disco Kind of Blue, de Miles Davis.', o: ['Somethin\' Else (1958)', 'Kind of Blue (1959), com Miles Davis'] }
  ];

  var P = [
    { n: 'Johann Sebastian Bach', a: '1685–1750', p: 'Alemanha', pd: true, s: 'Bach,_Johann_Sebastian', t: 'O Cravo Bem Temperado percorre as 24 tonalidades e é a grande escola de quem toca teclado. As Invenções a duas vozes treinam a independência das duas mãos.', o: ['O Cravo Bem Temperado, BWV 846–893', 'Invenções a duas vozes, BWV 772–786', 'Pequeno Caderno de Anna Magdalena Bach'] },
    { n: 'Domenico Scarlatti', a: '1685–1757', p: 'Itália / Espanha', pd: true, s: 'Scarlatti,_Domenico', t: 'Escreveu mais de 500 sonatas em um andamento, curtas e cheias de energia, que desenvolvem muito a técnica das mãos.', o: ['Sonata em Ré menor, K. 9', 'Sonata em Mi maior, K. 380'] },
    { n: 'Wolfgang Amadeus Mozart', a: '1756–1791', p: 'Áustria', pd: true, s: 'Mozart,_Wolfgang_Amadeus', t: 'Tocava piano desde criança. As sonatas e os concertos para piano unem clareza e canto, e as sonatas fáceis são muito usadas no estudo.', o: ['Sonata fácil em Dó, K. 545', 'Sonata em Lá, K. 331 (com a "Marcha Turca")', 'Ah! vous dirai-je, maman, K. 265'] },
    { n: 'Ludwig van Beethoven', a: '1770–1827', p: 'Alemanha', pd: true, s: 'Beethoven,_Ludwig_van', t: 'Foi um grande pianista e levou a sonata para piano a um novo nível de drama. As 32 sonatas acompanham toda a sua vida de compositor.', o: ['Sonata "Ao Luar", Op. 27 n.º 2', 'Para Elisa, WoO 59', 'Sonata "Patética", Op. 13'] },
    { n: 'Muzio Clementi', a: '1752–1832', p: 'Itália / Inglaterra', pd: true, s: 'Clementi,_Muzio', t: 'Pianista, compositor e professor. As suas Sonatinas, Op. 36, continuam a ser repertório de iniciação ao piano.', o: ['Sonatinas, Op. 36', 'Gradus ad Parnassum'] },
    { n: 'Franz Schubert', a: '1797–1828', p: 'Áustria', pd: true, s: 'Schubert,_Franz', t: 'Compôs sonatas, impromptus e peças curtas para piano de grande lirismo, além de centenas de canções.', o: ['Impromptus, D. 899 e D. 935', 'Momentos Musicais, D. 780'] },
    { n: 'Frédéric Chopin', a: '1810–1849', p: 'Polónia / França', pd: true, s: 'Chopin,_Frédéric', t: 'Escreveu quase só para piano. Os seus Noturnos, Valsas, Mazurcas e Estudos fizeram do piano um instrumento cantante e muito expressivo.', o: ['Noturno em Mi bemol, Op. 9 n.º 2', 'Valsa do Minuto, Op. 64 n.º 1', 'Prelúdio, Op. 28 n.º 4'] },
    { n: 'Robert Schumann', a: '1810–1856', p: 'Alemanha', pd: true, s: 'Schumann,_Robert', t: 'O seu Álbum para a Juventude tem peças curtas pensadas para quem está a aprender, e Cenas de Crianças tem uma poesia única.', o: ['Álbum para a Juventude, Op. 68', 'Cenas de Crianças, Op. 15 (inclui "Träumerei")'] },
    { n: 'Franz Liszt', a: '1811–1886', p: 'Hungria', pd: true, s: 'Liszt,_Franz', t: 'O grande virtuoso do piano do séc. XIX. Inventou o recital a solo e escreveu estudos de enorme exigência técnica.', o: ['Sonho de Amor n.º 3', 'Estudos de Paganini', 'Rapsódias Húngaras'] },
    { n: 'Claude Debussy', a: '1862–1918', p: 'França', pd: true, s: 'Debussy,_Claude', t: 'Abriu o piano a novas cores e ao uso do pedal, num estilo ligado ao impressionismo.', o: ['Clair de Lune', 'Children\'s Corner'] },
    { n: 'Erik Satie', a: '1866–1925', p: 'França', pd: true, s: 'Satie,_Erik', t: 'As suas Gymnopédies e Gnossiennes usam poucas notas e muito silêncio, e são um bom ponto de partida para o piano calmo.', o: ['Gymnopédie n.º 1', 'Gnossienne n.º 1'] }
  ];
  var G = [
    { n: 'Fernando Sor', a: '1778–1839', p: 'Espanha', pd: true, s: 'Sor,_Fernando', t: 'Guitarrista e compositor espanhol, chamado por vezes "o Beethoven da viola". Os seus estudos e peças são a base do repertório clássico.', o: ['Estudos, Op. 6, Op. 29 e Op. 35', 'Variações sobre um tema de Mozart, Op. 9'] },
    { n: 'Mauro Giuliani', a: '1781–1829', p: 'Itália', pd: true, s: 'Giuliani,_Mauro', t: 'Virtuoso italiano que viveu em Viena. Os seus estudos de arpejos treinam a mão direita de forma muito completa.', o: ['Estudos de arpejos, Op. 1', 'Concerto para viola n.º 1, Op. 30'] },
    { n: 'Dionisio Aguado', a: '1784–1849', p: 'Espanha', pd: true, s: 'Aguado,_Dionisio', t: 'Autor de um dos métodos mais influentes do séc. XIX e amigo de Sor. Deixou estudos e peças curtas de grande clareza.', o: ['Nuevo Método para Guitarra', 'Estudos e Lições'] },
    { n: 'Matteo Carcassi', a: '1792–1853', p: 'Itália', pd: true, s: 'Carcassi,_Matteo', t: 'Os seus 25 Estudos Melódicos e Progressivos continuam a ser usados em muitas escolas de viola.', o: ['25 Estudos Melódicos, Op. 60'] },
    { n: 'Francisco Tárrega', a: '1852–1909', p: 'Espanha', pd: true, s: 'Tárrega,_Francisco', t: 'Pai da viola clássica moderna. Escreveu peças curtas e delicadas e transcreveu muitas obras de outros compositores.', o: ['Recuerdos de la Alhambra', 'Lágrima', 'Adelita'] },
    { n: 'Miguel Llobet', a: '1878–1938', p: 'Espanha (Catalunha)', pd: true, s: 'Llobet,_Miguel', t: 'Aluno de Tárrega, ficou conhecido pelas suas harmonizações de canções populares catalãs.', o: ['El Testament d\'Amèlia', 'La Canço del Lladre'] },
    { n: 'Agustín Barrios Mangoré', a: '1885–1944', p: 'Paraguai', pd: true, s: 'Barrios_Mangoré,_Agustín', t: 'Violonista e compositor paraguaio de grande poesia, hoje um dos mais tocados no repertório clássico.', o: ['Una Limosna por el Amor de Dios', 'La Catedral'] }
  ];
  var aba = 'v';

  function card(m) {
    var yt = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(m.n + ' ' + (m.o[0] || ''));
    return '<details class="mestre"><summary><span class="mn"><b>' + esc(m.n) + '</b><span>' + esc(m.a) + ' · ' + esc(m.p) + '</span></span><span class="est ' + (m.pd ? 'pd' : 'pr') + '">' + (m.pd ? 'Domínio público' : 'Obra protegida') + '</span></summary>' +
      '<div class="mc"><p>' + esc(m.t) + '</p><p class="small"><b>Para ouvir:</b></p><ul>' + m.o.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<p class="small muted">' + (m.pd ? 'As obras deste autor estão em domínio público. As gravações modernas têm direitos próprios: ouve-as nos serviços oficiais.' : 'As obras e as gravações estão protegidas por direitos de autor. Ouve-as nos serviços oficiais e compra as partituras na editora.') + '</p>' +
      '<div class="row">' + (m.pd && m.s ? '<a class="btn ghost sm" target="_blank" rel="noopener noreferrer" href="' + IM + encodeURI(m.s) + '">Partituras (IMSLP)</a>' : '') +
      '<a class="btn ghost sm" target="_blank" rel="noopener noreferrer" href="' + yt + '">Procurar gravações</a></div></div></details>';
  }
  function pgMestres() {
    var lst = aba === 'v' ? V : aba === 's' ? S : aba === 'p' ? P : G;
    view.innerHTML = '<div class="stack"><div><span class="kicker">Aprender com os melhores</span><h1>Grandes mestres</h1></div>' +
      '<div class="seg sm" role="group" aria-label="Instrumento"><button type="button" data-a="v" aria-pressed="' + (aba === 'v') + '">Violino</button><button type="button" data-a="s" aria-pressed="' + (aba === 's') + '">Saxofone</button><button type="button" data-a="p" aria-pressed="' + (aba === 'p') + '">Piano</button><button type="button" data-a="g" aria-pressed="' + (aba === 'g') + '">Viola</button></div>' +
      '<p class="muted" style="margin:0">Quem foram, o que escreveram e onde ouvir. Textos escritos por nós; não usamos fotografias nem gravações de terceiros. Os autores em domínio público têm ligação às partituras livres no IMSLP, onde cada edição indica a sua licença.</p>' +
      lst.map(card).join('') +
      '<div class="soon">Mais mestres e músicos portugueses a caminho.</div></div>';
    $$('[data-a]').forEach(function (b) { b.onclick = function () { aba = b.getAttribute('data-a'); pgMestres(); }; });
  }
  (window.NDO_ROTAS = window.NDO_ROTAS || {}).mestres = pgMestres;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.mestres = 'songs';
  window.NDO_MESTRES = { violino: V, saxofone: S, piano: P, viola: G };
})();

/* Nível 0 (Iniciação) e ligações das lições ao mapa das notas. */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
(function () {
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function LK(a, x) { return { t: 'link', a: a, x: x }; }
  var C = window.CURSO;
  C.violino.unshift(
    { id: 'vio-0-1', nivel: 0, titulo: 'Antes de começar: o que precisas', min: 8, sub: 'Violino, arco, resina e afinador', obj: 'Saber o que é preciso ter e preparar para estudar violino.',
      corpo: [
        P('Para começar precisas de pouco, mas bem escolhido. Se o violino ou o arco forem maus, qualquer pessoa desanima: pede a alguém que saiba (um professor ou uma loja de instrumentos) para o ver antes de comprares.'),
        L(['<b>Violino</b> do tamanho certo: o 4/4 serve a maioria dos adultos. Se o braço esticado não chega à voluta com o pulso a tocar nela, o violino é grande demais.', '<b>Arco</b> com crina, que se estica ou afrouxa pelo parafuso do talão.', '<b>Resina</b>: passa-se na crina do arco para ele agarrar a corda. Sem resina, o arco desliza e não faz som.', '<b>Queixeira e almofada de ombro</b> (ou um pano dobrado): tornam confortável segurar o violino.', '<b>Afinador</b>: usa o da aplicação (menu Afinador) todos os dias.', '<b>Pano macio</b> para limpar a resina do tampo e das cordas no fim.']),
        S(['Estica o arco só até a crina ficar com cerca de um dedo de folga da vara, a meio. Mais do que isso estraga o arco.', 'Passa a resina na crina de um lado para o outro, algumas vezes, até ficar um pó branco ligeiro. Uma resina nova precisa de mais passagens.', 'Afina as 4 cordas com o afinador (Sol, Ré, Lá, Mi).', 'No fim do estudo, afrouxa o arco, limpa o pó e guarda o violino no estojo.']),
        Q('Para que serve a resina?', ['Para dar brilho ao violino', 'Para o arco agarrar a corda e fazer som', 'Para afinar'], 1, 'Sem resina a crina desliza na corda sem a pôr a vibrar.'),
        D('Estuda 15 a 20 minutos todos os dias. É melhor do que duas horas num dia só.')
      ] },
    { id: 'vio-0-2', nivel: 0, titulo: 'Primeiro dia: 15 minutos', min: 15, sub: 'O que fazer na primeira sessão', obj: 'Fazer uma primeira sessão de estudo completa e segura.',
      corpo: [
        P('Neste primeiro dia não vais tocar melodias. Vais conhecer o instrumento e fazer o primeiro som.'),
        S(['<b>2 min</b>: monta o arco, passa a resina e afina com o afinador.', '<b>3 min</b>: em pé, segura o violino sem arco (lição "Postura e como segurar o violino") e sente o peso a descansar no ombro e no queixo.', '<b>5 min</b>: pizzicato (puxa a corda com o dedo) em cada corda solta: Sol, Ré, Lá, Mi. Diz o nome da corda em voz alta.', '<b>5 min</b>: arco na corda Lá solta, devagar, de uma ponta à outra. Procura um som limpo, sem chiar.']),
        LK('#mapas', 'Ver as 4 cordas e as notas'),
        D('Se doerem os dedos ou o pescoço, pára. O violino exige paciência; não força.')
      ] }
  );
  C.saxofone.unshift(
    { id: 'sax-0-1', nivel: 0, titulo: 'Antes de começar: o que precisas', min: 8, sub: 'Saxofone, palheta, boquilha e correia', obj: 'Saber o que é preciso para estudar saxofone.',
      corpo: [
        P('Para começar com o saxofone precisas do instrumento e de alguns acessórios que gastam: sem eles não há som.'),
        L(['<b>Saxofone</b> (alto é o mais usado para começar; o tenor é maior e mais pesado).', '<b>Boquilha</b>: a peça onde sopras. Para principiantes, uma boquilha de abertura média.', '<b>Palheta</b>: a lâmina de cana que vibra. Para principiantes, dureza 2 ou 2,5. Compra caixas de 10 e alterna-as.', '<b>Abraçadeira (ligadura)</b>: prende a palheta à boquilha.', '<b>Correia</b>: o saxofone é pesado; a correia leva o peso ao pescoço, não aos polegares.', '<b>Pano de limpeza</b> (borracha de limpeza): limpa-se o interior depois de tocar.', '<b>Graxa de rolha</b>: para a rolha do bocal encaixar sem esforço.']),
        S(['Humedece a palheta na boca (nunca a seco).', 'Põe-na na boquilha com a ponta rente à ponta da boquilha, e aperta a abraçadeira.', 'Encaixa a boquilha no bocal e liga o saxofone à correia.']),
        Q('Que dureza de palheta usa um principiante?', ['A mais dura (4)', 'Média-macia (2 ou 2,5)', 'Não se usa palheta'], 1, 'Palhetas macias vibram com menos esforço.'),
        D('No fim de tocar, tira sempre a palheta, seca-a e guarda-a num estojo próprio.')
      ] },
    { id: 'sax-0-2', nivel: 0, titulo: 'Primeiro dia: 15 minutos', min: 15, sub: 'O que fazer na primeira sessão', obj: 'Fazer uma primeira sessão de estudo completa.',
      corpo: [
        P('No primeiro dia vais montar o saxofone, fazer o primeiro som e conhecer as chaves principais.'),
        S(['<b>3 min</b>: monta o saxofone (lição "Montar e cuidar do saxofone").', '<b>3 min</b>: só a boquilha com a palheta: sopra ar quente, como se embaciasses um vidro. Procura um som estável.', '<b>4 min</b>: com o saxofone completo, toca Si só com o dedo 1 da mão esquerda e sopra com ar constante.', '<b>5 min</b>: junta Lá e Sol, uma nota de cada vez, a respirar fundo entre elas.']),
        LK('#mapas', 'Ver os dedos de cada nota'),
        D('Se a palheta guincha, é sinal de que está torta ou a morder demais. Afrouxa o lábio e experimenta de novo.')
      ] }
  );
  C.teoria.unshift(
    { id: 'teo-0-1', nivel: 0, titulo: 'Ouvir e sentir o pulso', min: 8, sub: 'Antes de ler, ouvir', obj: 'Sentir o pulso da música e bater palmas a tempo.',
      corpo: [
        P('Antes de ler uma só nota, aprende a sentir o <b>pulso</b>: as batidas regulares da música, como o coração. Todo o ritmo é construído sobre ele.'),
        S(['Põe uma música de que gostes e bate o pé a cada batida.', 'Conta 1 2 3 4, 1 2 3 4, a apoiar o 1. Repara que há batidas mais fortes e mais fracas.', 'Bate palmas só no 1 e no 3.', 'Abre o metrónomo (menu Ritmo) a 60 e bate palmas a tempo durante um minuto.']),
        Q('O pulso é…', ['A melodia', 'As batidas regulares da música', 'Uma nota longa'], 1, 'É a batida constante sobre a qual se constrói o ritmo.'),
        LK('#metro', 'Abrir o metrónomo')
      ] }
  );
  // ligações ao mapa das notas nas lições de primeiras notas
  function lic(id) { var r = null; ['teoria', 'violino', 'saxofone'].forEach(function (k) { (C[k] || []).forEach(function (l) { if (l.id === id) r = l; }); }); return r; }
  ['vio-1-4', 'vio-1-5', 'vio-1-6', 'vio-1-7', 'vio-2-1', 'vio-2-5', 'vio-2-6', 'vio-3-1', 'sax-1-5', 'sax-1-6', 'sax-2-1', 'sax-2-2', 'sax-2-3', 'sax-2-6', 'sax-3-1'].forEach(function (id) {
    var l = lic(id);
    if (l && id.indexOf('vio') === 0 && !l.corpo.some(function (b) { return b.n === 'regua'; })) l.corpo.push({ t: 'fig', n: 'regua', leg: 'Régua do violino à escala: onde fica cada dedo em cada corda.' });
    if (l && !l.corpo.some(function (b) { return b.a === '#mapas'; })) l.corpo.push(LK('#mapas', 'Ver onde fica cada nota'));
  });
})();

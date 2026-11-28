/* Lições práticas: violino e saxofone. Conselhos, como fazer, antes e depois de tocar. */
(function () {
  'use strict';
  var C = window.CURSO; if (!C) return;
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function LK(a, x) { return { t: 'link', a: a, x: x }; }
  function FT(f, leg, cred) { return { t: 'foto', f: f, leg: leg, cred: cred }; }
  var FOTO = {
    vl: ['img/instrumentos/violino-frente.jpg', 'O violino de frente. Os números dizem o nome de cada parte.', ''],
    vc: ['img/instrumentos/violino-costas.jpg', 'O violino visto de trás.', ''],
    vv: ['img/instrumentos/violino-voluta.jpg', 'A cabeça do violino de perto.', ''],
    arco: ['img/instrumentos/arco.jpg', 'As partes do arco. A foto é de um arco de contrabaixo; o do violino é mais pequeno e o talão mais fino, mas as partes têm os mesmos nomes.', ''],
    sax: ['img/instrumentos/sax-alto.jpg', 'Saxofone alto. Os números dizem o nome de cada parte.', ''],
    boq: ['img/instrumentos/sax-boquilha.jpg', 'A boquilha com a braçadeira, ligada ao pescoço. A palheta fica por baixo da boquilha, presa pela braçadeira.', ''],
  };
  function F(k) { var a = FOTO[k]; return FT(a[0], a[1], a[2]); }
  window.NDO_FOTOS = FOTO;

  var V = C.violino, X = C.saxofone, N = 6;
  function sobe(arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) { var l = arr.splice(i, 1)[0]; l.nivel = 0; l.titulo = l.titulo; arr.unshift(l); return; } }
  window.NDO_PARTES = function () { sobe(V, 'vio-1-1'); sobe(X, 'sax-1-1'); };
  function antes(arr, id, b) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) { arr[i].corpo.unshift(b); return; } }
  window.NDO_PARTES();
  antes(V, 'vio-1-1', F('vc')); antes(V, 'vio-1-1', F('vv')); antes(V, 'vio-1-1', F('vl')); antes(V, 'vio-1-3', F('arco'));
  (function () { var a = V.filter(function (l) { return l.id === 'vio-1-1'; })[0], b = X.filter(function (l) { return l.id === 'sax-1-1'; })[0]; }());
  antes(X, 'sax-1-1', F('sax')); antes(X, 'sax-1-2', F('boq'));
  function add(arr, o) { o.nivel = N; arr.push(o); }

  /* ================= VIOLINO ================= */
  add(V, {
    id: 'vio-p-1', titulo: 'Antes de tocar: 2 minutos', min: 3, sub: 'A lista de verificação',
    obj: 'Preparar o violino e o corpo em 2 minutos, sempre pela mesma ordem.',
    corpo: [
      F('vl'),
      S(['<b>Mãos limpas e secas.</b> A gordura e o suor estragam as cordas. Tira anéis, pulseiras e relógio.',
        '<b>Abre o estojo</b> em cima de uma mesa ou cama. Nunca no chão.',
        '<b>Aperta o arco</b>: roda o parafuso, devagar, até a crina ficar a cerca da largura de um lápis da vara, a meio do arco. Nunca esticar até a vara ficar reta.',
        '<b>Breu</b>: só se o arco fizer pouco som. Passa 5 a 10 vezes, do talão à ponta.',
        '<b>Afina</b> as quatro cordas (lição "Afinar passo a passo").',
        '<b>Alonga</b> o pescoço, os ombros e os pulsos. Respira fundo duas vezes.']),
      D('Se fizeres sempre esta ordem, em pouco tempo fazes sem pensar. É assim que os músicos fazem.'),
      Q('Quanto se deve apertar o arco?', ['Até a vara ficar reta', 'Até haver cerca de um lápis de distância entre a vara e a crina', 'Nada, toca-se com o arco solto'], 1, 'Crina sempre com tensão, mas a vara mantém a sua curvatura.')
    ]
  });
  add(V, {
    id: 'vio-p-2', titulo: 'Afinar passo a passo', min: 8, sub: 'Cravelhas, afinadores finos e o afinador do site',
    obj: 'Afinar as quatro cordas sem as partir.',
    corpo: [
      P('As cordas do violino, do grave ao agudo, são <b>Sol, Ré, Lá, Mi</b>. A mais importante é o <b>Lá</b>: todas as outras afinam a partir dela.'),
      LK('#tuner', 'Abrir o afinador'),
      S(['Abre o afinador e escolhe o violino. Toca a corda <b>Lá</b> solta, com o arco, devagar.',
        'Olha a agulha. <b>À esquerda</b>: a corda está baixa, tem de apertar. <b>À direita</b>: está alta, tem de afrouxar. <b>Ao meio</b>: afinada.',
        'Se estiver muito desafinada, usa a <b>cravelha</b> (o pino grande no topo): empurra-a ligeiramente para dentro enquanto a rodas, aos poucos. Assim fica presa.',
        'Para acertar o último bocadinho, usa o <b>afinador fino</b> (o parafuso pequeno junto ao estandarte). Gira só um pouco de cada vez.',
        'Afina depois o <b>Ré</b>, o <b>Sol</b> e o <b>Mi</b>. Volta ao Lá no fim: as cordas puxam umas às outras.',
        'Corda <b>sempre a subir</b>: se passaste da nota, baixa um pouco e sobe de novo. Assim a afinação dura mais.']),
      L(['Cordas novas esticam durante os primeiros dias: vais ter de afinar muitas vezes.',
        'Se uma corda parece nunca ficar afinada, pede a alguém com experiência (ou a uma loja) para ver as cravelhas.',
        'Nunca rodar com força. Uma corda partida pode ferir os olhos: mantém o rosto afastado.']),
      Q('Qual corda se afina primeiro?', ['Sol', 'Lá', 'Mi'], 1, 'O Lá é a referência (440 Hz).')
    ]
  });
  add(V, {
    id: 'vio-p-3', titulo: 'Depois de tocar: limpar e guardar', min: 4, sub: 'Para o violino durar anos',
    obj: 'Guardar o violino e o arco da maneira certa.',
    corpo: [
      S(['<b>Afrouxa o arco</b> (roda o parafuso ao contrário até a crina ficar solta). Guardar o arco apertado estraga a curvatura da vara.',
        '<b>Limpa o pó do breu</b> das cordas e do tampo com um pano macio e seco. Não uses água nem álcool.',
        '<b>Não toques na crina</b> com os dedos: a gordura impede o breu de pegar.',
        '<b>Guarda no estojo</b>, com o arco preso nos suportes e o fecho bem fechado.',
        'Deixa o estojo longe de <b>calor</b> (carro, radiador, janela com sol) e de <b>humidade</b>.']),
      L(['Troca as cordas cerca de uma vez por ano (mais se tocares muito). Uma de cada vez, para o cavalete não cair.',
        'Se o cavalete se inclinar para o lado do braço, pede a alguém experiente para o endireitar.',
        'A crina do arco troca-se numa loja, normalmente uma vez por ano.']),
      D('O arco é frágil. Não o deixes encostado a uma parede nem em cima do violino.')
    ]
  });
  add(V, {
    id: 'vio-p-4', titulo: 'O arco: curvatura, mão e ponto de contacto', min: 10, sub: 'O que muda o som',
    obj: 'Perceber como o arco funciona e como o segurar.',
    corpo: [
      F('arco'),
      P('A <b>vara</b> do arco é feita de madeira (muitas vezes pernambuco) e é <b>ligeiramente curva</b>. Com a crina esticada, a curva fica quase direita, mas nunca de todo: é essa curvatura que dá elasticidade ao arco.'),
      L(['<b>Muito esticado</b>: a vara fica reta ou a dobrar para o outro lado. Estraga o arco.',
        '<b>Muito solto</b>: o arco toca nas cordas ao lado e o som fica fraco.',
        '<b>Bem esticado</b>: cerca de um lápis entre a vara e a crina.']),
      S(['<b>Polegar</b> dobrado, na curva entre o talão e a vara.',
        '<b>Médio e anelar</b> a abraçar o talão.',
        '<b>Indicador</b> em cima da vara, a dar peso.',
        '<b>Mindinho</b> curvo em cima da vara, como uma pequena ponte.',
        'A mão fica <b>relaxada</b>: nenhum dedo aperta.']),
      P('<b>Ponto de contacto</b> é o sítio onde a crina toca a corda. Perto do cavalete: som forte e brilhante. Perto da escala: som suave e fraco. Para aprender, usa o meio.'),
      D('Treina com um lápis: segura-o como o arco e passa-o de um lado ao outro sem o deixar cair.'),
      Q('Porque é que o arco é curvo?', ['Por enfeite', 'Dá elasticidade e controlo', 'Para não tocar nas cordas'], 1, 'A curvatura dá elasticidade à vara.')
    ]
  });
  add(V, {
    id: 'vio-p-5', titulo: 'Rotina de estudo de 20 minutos', min: 20, sub: 'Todos os dias, um pouco',
    obj: 'Ter um plano diário simples e eficaz.',
    corpo: [
      P('Pouco todos os dias vale mais do que muito num só dia. Vinte minutos bem usados chegam.'),
      S(['<b>3 min · Preparar</b>: lista de verificação e afinar.',
        '<b>4 min · Cordas soltas</b>: arcadas longas, devagar, a ouvir o som.',
        '<b>5 min · Escala</b>: devagar, a ouvir cada nota. Se desafinar, repete.',
        '<b>6 min · A peça</b>: só 2 ou 4 compassos de cada vez, devagar. Depois junta.',
        '<b>2 min · Tocar de memória</b> uma coisa que gostes. Para acabar bem.']),
      D('Usa o metrónomo. Começa lento. Só aumentas quando consegues tocar 3 vezes seguidas sem erro.'),
      LK('#metro', 'Abrir o metrónomo')
    ]
  });
  add(V, {
    id: 'vio-p-6', titulo: 'Problemas comuns e como resolver', min: 8, sub: 'Chiado, desafinação, dor, arco torto',
    obj: 'Saber o que fazer quando algo corre mal.',
    corpo: [
      L(['<b>O som chia ou raspa</b>: menos peso no arco, arco mais perto do meio das cordas, arco paralelo ao cavalete. Verifica se há breu.',
        '<b>As notas saem desafinadas</b>: confirma a afinação das cordas soltas. Põe o dedo sempre na mesma marca. Ouve antes de tocar.',
        '<b>O arco anda para o lado</b>: cotovelo direito sobe e desce consoante a corda. Treina em frente a um espelho.',
        '<b>Dói o pescoço ou o ombro</b>: estás a apertar o violino. Relaxa o maxilar e os ombros, ajusta a queixeira ou usa espaldeira. Para e descansa.',
        '<b>Dói a mão esquerda</b>: não apertes a corda com força. Basta o peso do dedo.',
        '<b>Os dedos caem sozinhos</b>: pousa-os curvos, na ponta, em cima da corda.',
        '<b>O violino escorrega</b>: vê se a espaldeira está bem encaixada e a queixeira no sítio certo.']),
      D('Se tens dor, para. A música não deve doer. Descansa e volta mais tarde.')
    ]
  });
  add(V, {
    id: 'vio-p-7', titulo: 'Como melhorar mais depressa', min: 6, sub: 'Hábitos de quem aprende bem',
    obj: 'Os hábitos que fazem a diferença.',
    corpo: [
      L(['<b>Devagar</b>. Tocar devagar e certo ensina o corpo. Depressa e errado ensina o erro.',
        '<b>Pouco e todos os dias</b>: 20 minutos por dia é melhor do que 2 horas ao domingo.',
        '<b>Parte difícil, parte pequena</b>: isola 2 compassos e repete.',
        '<b>Metrónomo</b> para o ritmo e <b>afinador</b> para a afinação.',
        '<b>Grava-te</b> no telemóvel e ouve. Ouvir é diferente de tocar.',
        '<b>Ouve música</b> de violino todos os dias. O ouvido também aprende.',
        '<b>Descansa</b>. O cérebro guarda o que aprendeste enquanto dormes.',
        '<b>Procura um professor</b> quando puderes. Um olho de fora corrige defeitos que não vês.']),
      LK('#songs', 'Escolher uma música')
    ]
  });
  add(V, {
    id: 'vio-p-8', titulo: 'Plano dos primeiros 30 dias', min: 5, sub: 'Semana a semana',
    obj: 'Saber o que fazer em cada semana.',
    corpo: [
      S(['<b>Semana 1</b>: montar, afinar, segurar o violino e o arco, cordas soltas com arcadas longas.',
        '<b>Semana 2</b>: pizzicato, ritmo com o metrónomo, os primeiros dedos na corda Lá.',
        '<b>Semana 3</b>: dedos 1, 2 e 3 nas cordas Lá e Ré. Primeira melodia simples.',
        '<b>Semana 4</b>: escala de Ré maior devagar, e uma peça curta completa.']),
      D('Cada pessoa tem o seu ritmo. Se precisares de mais tempo numa semana, repete-a. Não há pressa.'),
      LK('#learn', 'Voltar às lições')
    ]
  });

  /* ================= SAXOFONE ================= */
  add(X, {
    id: 'sax-p-1', titulo: 'Montar o saxofone passo a passo', min: 8, sub: 'Antes de tocar',
    obj: 'Montar o saxofone sem o estragar.',
    corpo: [
      F('sax'),
      S(['<b>Molha a palheta</b> na boca ou num copo de água, uns 30 segundos, com o lado plano para ti.',
        'Se a <b>cortiça</b> do pescoço estiver seca, põe um pouco de graxa de cortiça.',
        '<b>Encaixa a boquilha</b> no pescoço, rodando suavemente, até uns 2 a 3 cm da ponta da cortiça (afina-se depois).',
        '<b>Palheta</b>: põe o lado plano contra a boquilha, alinhada com a ponta, deixando uma linha finíssima de boquilha visível.',
        '<b>Braçadeira</b> (ligadura): desliza-a por cima, com os parafusos para o lado da boquilha, e aperta apenas o suficiente para segurar.',
        '<b>Pescoço no corpo</b>: pega no corpo pela parte de baixo e encaixa o pescoço rodando devagar. Não faças força nas chaves.',
        '<b>Correia</b> ao pescoço, prende o gancho e ajusta a altura para a boquilha ficar na boca sem inclinares a cabeça.']),
      F('boq'),
      D('Nunca pegues no saxofone pelas chaves compridas. Agarra o corpo na parte de baixo.')
    ]
  });
  add(X, {
    id: 'sax-p-2', titulo: 'Aquecer e afinar', min: 8, sub: 'Os primeiros minutos',
    obj: 'Aquecer o corpo e o instrumento e acertar a afinação.',
    corpo: [
      S(['Faz <b>3 respirações fundas</b> e alonga o pescoço e os ombros.',
        'Toca <b>tons longos</b> (uma nota, 8 tempos, som firme) em Dó, Si e Lá. Ouve o som.',
        'Abre o afinador e toca a nota de afinação indicada na lição "Afinar o saxofone".',
        'Agulha à esquerda: nota baixa. <b>Empurra a boquilha</b> um pouco. À direita: nota alta. <b>Puxa a boquilha</b> um pouco.',
        'Repete com outra nota para confirmar.']),
      LK('#tuner', 'Abrir o afinador'),
      D('O saxofone fica mais alto com calor. Toca uns minutos antes de afinar.')
    ]
  });
  add(X, {
    id: 'sax-p-3', titulo: 'Depois de tocar: limpar e guardar', min: 5, sub: 'Para o saxofone durar anos',
    obj: 'Limpar e guardar o saxofone.',
    corpo: [
      S(['<b>Tira a palheta</b> da boquilha e seca-a. Guarda-a num estojo de palhetas, nunca deixes na boquilha.',
        '<b>Limpa a boquilha</b> com água morna (sem água quente) e seca com um pano.',
        '<b>Passa o esfregão</b> (swab) pelo pescoço, e depois pelo corpo, de cima a baixo. Tira a humidade.',
        'Limpa o <b>exterior</b> com um pano macio e seco.',
        '<b>Guarda no estojo</b>, com o pescoço no sítio próprio e fecho bem fechado.']),
      L(['Não deixes o saxofone no suporte (stand) em sítios com crianças ou animais.',
        'Se uma chave ficar presa ou o ar fugir, leva a uma oficina. Não dobres as chaves.',
        'Uma revisão de vez em quando evita problemas maiores.']),
      D('Limpar depois de tocar leva 2 minutos e poupa muito dinheiro.')
    ]
  });
  add(X, {
    id: 'sax-p-4', titulo: 'Palhetas: escolher e cuidar', min: 6, sub: 'Durezas, quando trocar',
    obj: 'Escolher a palheta certa e cuidar dela.',
    corpo: [
      L(['As palhetas têm <b>dureza</b>, numa escala: 1½, 2, 2½, 3. <b>Mais baixo = mais mole</b>.',
        'Para quem começa, <b>2 ou 2½</b>. Palhetas duras são mais difíceis de soprar.',
        'Cada caixa tem palhetas diferentes. Prova várias e fica com as melhores.',
        'Troca a palheta quando ficar <b>lascada, rachada</b> ou perder o som. Normalmente dura semanas.',
        'Guarda num estojo de palhetas. Nunca guardes dobradas.',
        'Nunca mordas nem toques na ponta da palheta.']),
      D('Roda 3 ou 4 palhetas durante a semana. Duram mais.')
    ]
  });
  add(X, {
    id: 'sax-p-5', titulo: 'Respiração e som', min: 10, sub: 'O ar é o motor',
    obj: 'Soprar com ar de barriga e ter um som firme.',
    corpo: [
      S(['Põe uma mão na barriga. <b>Inspira pelo nariz e boca</b>; a barriga sobe, os ombros ficam quietos.',
        'Sopra como se aquecesses as mãos: <b>ar quente</b>, rápido e constante, não ar frio.',
        'Faz um <b>tom longo</b> numa nota, 8 tempos, volume igual. Se o som tremer, apoia mais com a barriga.',
        'Descansa. Repete 3 vezes.']),
      L(['<b>Lábio de baixo</b> cobre os dentes de baixo. Dentes de cima apoiam na boquilha.',
        '<b>Cantos da boca</b> apertados em redor da boquilha, como quando bebes com uma palhinha.',
        'A boquilha entra cerca de <b>1 cm</b> na boca.']),
      D('Se ficares tonto, para e respira normalmente. Não forces.')
    ]
  });
  add(X, {
    id: 'sax-p-6', titulo: 'Rotina de estudo de 20 minutos', min: 20, sub: 'Todos os dias, um pouco',
    obj: 'Ter um plano diário simples e eficaz.',
    corpo: [
      S(['<b>3 min · Montar e afinar.</b>',
        '<b>4 min · Tons longos</b>, a ouvir o som.',
        '<b>5 min · Escala</b>, devagar, com o metrónomo.',
        '<b>6 min · A peça</b>: 2 a 4 compassos de cada vez, depois junta.',
        '<b>2 min · Tocar de memória</b> algo de que gostes.']),
      D('Pouco todos os dias é melhor do que muito num só dia.'),
      LK('#metro', 'Abrir o metrónomo')
    ]
  });
  add(X, {
    id: 'sax-p-7', titulo: 'Problemas comuns e como resolver', min: 8, sub: 'Guinchos, notas que não saem',
    obj: 'Saber o que fazer quando algo corre mal.',
    corpo: [
      L(['<b>Guincho (som agudo e feio)</b>: palheta mal colocada, lábio a apertar demais ou ar a fugir por um dedo mal tapado.',
        '<b>A nota não sai</b>: confirma que os dedos tapam totalmente os buracos e as chaves. Sopra com mais ar.',
        '<b>Som fraco e sem corpo</b>: mais ar, boquilha mais fundo, menos pressão do lábio.',
        '<b>Som muito agudo</b>: puxa a boquilha, relaxa a boca.',
        '<b>O lábio dói</b>: dobra o lábio de baixo sobre os dentes. Faz pausas.',
        '<b>As notas saltam para o agudo</b>: aperta menos e dá ar constante.',
        '<b>A palheta faz barulho de "vibração"</b>: palheta seca ou lascada. Molha ou troca.']),
      D('Se não resolver, verifica a palheta primeiro. Muitas vezes é isso.')
    ]
  });
  add(X, {
    id: 'sax-p-8', titulo: 'Alto ou tenor?', min: 5, sub: 'Os dois saxofones mais usados',
    obj: 'Perceber a diferença entre alto e tenor.',
    corpo: [
      F('sax'),
      L(['<b>Alto</b>: mais pequeno e leve, mais fácil para começar. Afinado em Mi♭.',
        '<b>Tenor</b>: maior e mais pesado, som mais grave e encorpado. Afinado em Si♭.',
        'Os dois usam os <b>mesmos dedos</b> para a mesma nota. O que muda é o som que sai.',
        'O site já ajusta as partituras para cada um (transposição). Escolhe o teu em cima.']),
      D('Se podes escolher, o alto é a melhor escolha para começar.')
    ]
  });
  add(X, {
    id: 'sax-p-9', titulo: 'Como melhorar mais depressa', min: 6, sub: 'Hábitos de quem aprende bem',
    obj: 'Os hábitos que fazem a diferença.',
    corpo: [
      L(['<b>Devagar</b>. Tocar devagar e certo ensina o corpo.',
        '<b>Pouco e todos os dias</b>.',
        '<b>Parte difícil, parte pequena</b>: isola 2 compassos e repete.',
        '<b>Metrónomo e afinador</b> sempre à mão.',
        '<b>Grava-te</b> e ouve.',
        '<b>Ouve saxofone</b> todos os dias.',
        '<b>Procura um professor</b> quando puderes.']),
      LK('#songs', 'Escolher uma música')
    ]
  });
  /* o arco e a boquilha também na lição das partes */
  (function () {
    var v = V.filter(function (l) { return l.id === 'vio-1-1'; })[0], x = X.filter(function (l) { return l.id === 'sax-1-1'; })[0];
    if (v) v.corpo.splice(3, 0, F('arco'));
    if (x) x.corpo.splice(2, 0, F('boq'));
  })();
  /* imagens repetidas em todas as lições onde fazem falta */
  function pos(arr, id, k, leg) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) {
      var a = FOTO[k], l = arr[i];
      if (l.corpo.some(function (b) { return b.t === 'foto' && b.f === a[0]; })) return;
      l.corpo.splice(Math.min(1, l.corpo.length), 0, FT(a[0], leg || a[1], a[2])); return;
    }
  }
  var VL = {
    'vio-0-1': ['vl', 'O violino de frente: é este o instrumento de que vais precisar.'],
    'vio-0-2': ['vl', 'O violino de frente. Hoje só tens de o conhecer e pegar nele.'],
    'vio-1-2': ['vl', 'Repara na queixeira (onde descansa o queixo) e no braço, onde pões a mão esquerda.'],
    'vio-1-4': ['vl', 'As quatro cordas, do grave ao agudo: Sol, Ré, Lá, Mi.'],
    'vio-1-5': ['vv', 'As cravelhas, na cabeça do violino, servem para afinar. Empurra-as um pouco para dentro enquanto rodas.'],
    'vio-1-6': ['vl', 'No pizzicato, dedilhas as cordas com o dedo, entre o fim da escala e o cavalete.'],
    'vio-1-7': ['vl', 'Os dedos pousam nas cordas, no braço do violino (a escala).'],
    'vio-p-1': ['arco', 'Antes de tocar, aperta o arco: o parafuso fica no talão.'],
    'vio-p-2': ['vv', 'Cravelhas: afinação grossa. Os afinadores finos ficam no cordal, em baixo.'],
    'vio-p-3': ['arco', 'Depois de tocar, afrouxa o parafuso do arco.'],
    'vio-p-4': ['vl', 'O arco passa entre o cavalete e o fim da escala.'],
    'vio-p-6': ['vl', 'Se o som chia, verifica o arco, o breu e a posição do arco entre o cavalete e a escala.'],
    'vio-p-8': ['vl', 'O teu violino. Todos os dias, um pouco.'],
    'vio-2-2': ['arco', 'O arco: as arcadas fazem-se do talão à ponta.'],
    'vio-2-3': ['arco', 'A dinâmica (forte e fraco) controla-se com o peso e a velocidade do arco.']
  };
  Object.keys(VL).forEach(function (id) { pos(V, id, VL[id][0], VL[id][1]); });
  var SX = {
    'sax-0-1': ['sax', 'O saxofone alto, de frente.'],
    'sax-0-2': ['sax', 'O saxofone alto. Hoje só tens de o conhecer.'],
    'sax-1-2': ['sax', 'Monta de baixo para cima: corpo, pescoço, boquilha com palheta e braçadeira, e por fim a correia.'],
    'sax-1-3': ['sax', 'O saxofone fica pendurado na correia, ao lado do corpo, para as mãos ficarem livres.'],
    'sax-1-4': ['boq', 'A boquilha: a palheta fica por baixo, do lado do lábio de baixo.'],
    'sax-1-5': ['sax', 'A mão esquerda fica nas chaves de cima, e o polegar atrás.'],
    'sax-1-6': ['sax', 'A mão direita fica nas chaves de baixo.'],
    'sax-1-7': ['boq', 'A língua toca a ponta da palheta para começar cada nota.'],
    'sax-2-2': ['sax', 'A chave da oitava fica no pescoço e é carregada com o polegar esquerdo.'],
    'sax-2-7': ['sax', 'Para afinar, a boquilha desliza no pescoço.'],
    'sax-p-2': ['boq', 'Afina deslizando a boquilha na cortiça do pescoço.'],
    'sax-p-3': ['sax', 'Depois de tocar: tira a palheta, limpa a boquilha e passa o esfregão.'],
    'sax-p-4': ['boq', 'A palheta fica presa à boquilha pela braçadeira. Troca-a quando estiver lascada.'],
    'sax-p-5': ['sax', 'O ar vai da boca, pela boquilha, até à campana.'],
    'sax-p-6': ['sax', 'O teu saxofone. Todos os dias, um pouco.'],
    'sax-p-7': ['boq', 'Muitos problemas de som começam na palheta e na boquilha.']
  };
  Object.keys(SX).forEach(function (id) { pos(X, id, SX[id][0], SX[id][1]); });
  /* retira os desenhos antigos dos instrumentos: ficam só as fotos reais */
  var VELHOS = /^(violino|arco|arcadas|pegada|contacto|braco|postura|sax|embocadura|montagem|respira|regua|animarco|animrespira)$/;
  ['violino', 'saxofone'].forEach(function (k) {
    (C[k] || []).forEach(function (l) { l.corpo = l.corpo.filter(function (b) { return !(b.t === 'fig' && VELHOS.test(b.n)); }); });
  });
})();

/* Técnica de violino. Níveis 1 e 2. */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
(function () {
  function A(tit, tom, comp, un, tempo, corpo, leg) { return { t: 'abc', s: { titulo: tit, tom: tom, compasso: comp, unidade: un, tempo: tempo, corpo: corpo }, leg: leg }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  var V = window.CURSO.violino;

  /* ---------- Nível 1 ---------- */
  V.push({
    id: 'vio-1-1', nivel: 1, titulo: 'Conhecer o violino', min: 8, sub: 'As partes e os cuidados',
    obj: 'Dar nome a cada parte do violino e do arco e saber como os cuidar.',
    corpo: [
      P('O violino é pequeno, mas tem muitas partes. Conhecê-las ajuda-te a perceber o que o professor, os livros e este site dizem.'),
      L(['<b>Voluta</b> (ou caracol): a espiral no topo.',
        '<b>Cravelhas</b>: os quatro pinos que esticam as cordas e afinam o violino.',
        '<b>Braço</b> e <b>escala</b> (espelho): a parte comprida e preta onde pões os dedos.',
        '<b>Cavalete</b>: a peça de madeira que segura as cordas e passa a vibração ao corpo.',
        '<b>Efes</b>: as duas aberturas em forma de f no tampo.',
        '<b>Queixeira</b>: onde descansa o queixo.',
        '<b>Estandarte</b> (cordal): onde as cordas prendem em baixo. Pode ter <b>afinadores finos</b>, pequenos parafusos para acertar a afinação com precisão.',
        '<b>Cordas</b>: quatro, do grave para o agudo: Sol, Ré, Lá e Mi.']),
      P('O <b>arco</b> tem a <b>vara</b> (a madeira), a <b>crina</b> (os pelos), o <b>talão</b> (a ponta onde seguras), a <b>ponta</b> (o outro extremo) e o <b>parafuso</b>, que estica ou afrouxa os pelos. O pó que faz o arco morder a corda chama-se <b>breu</b>.'),
      S(['Antes de tocar, aperta o parafuso do arco até haver cerca de um dedo (a largura de um lápis) entre a vara e a crina, a meio do arco.',
        'Passa o breu pela crina umas poucas vezes, só quando o arco quase não faz som. Em cada sessão não precisas de muito.',
        'Depois de tocar, afrouxa sempre o parafuso do arco para o guardar, e limpa o pó de breu das cordas com um pano macio e seco.',
        'Guarda o violino sempre no estojo, longe do calor (carro, janela com sol) e da humidade.']),
      Q('Como se chamam as peças que usas para afinar as cordas com maior mudança?', ['Cravelhas', 'Efes', 'Cavalete'], 0, 'As cravelhas esticam e afrouxam as cordas.'),
      Q('Quantas cordas tem o violino e como se chamam?', ['Quatro: Sol, Ré, Lá, Mi', 'Cinco: Dó, Ré, Mi, Fá, Sol', 'Quatro: Dó, Ré, Mi, Fá'], 0, 'O violino tem quatro cordas: Sol, Ré, Lá e Mi.'),
      D('Se precisares de ajuda para afinar ou se o violino começar a ranger ou a descolar, leva-o a um luthier (violeiro). Não tentes colar nada sozinho.')
    ]
  });

  V.push({
    id: 'vio-1-2', nivel: 1, titulo: 'Postura e como segurar o violino', min: 10, sub: 'O corpo relaxado é o início de tudo',
    obj: 'Segurar o violino sem tensão e sem dor.',
    corpo: [
      P('A maior parte dos problemas de principiante (dor, som feio, cansaço) começam numa postura tensa. Vamos construí-la com calma.'),
      S(['Fica de pé, com os pés à largura dos ombros, os joelhos soltos e o peso bem distribuído. Os ombros descem e relaxam.',
        'Levanta o violino com a mão direita e pousa-o sobre a clavícula esquerda, com o queixo a descansar na queixeira. O violino deve ficar quase paralelo ao chão, com a voluta a apontar para a frente e um pouco para a esquerda.',
        'O braço esquerdo vai por baixo do violino, com o cotovelo ligeiramente para a direita. O pulso fica direito, nem dobrado para dentro nem para fora.',
        'A mão esquerda segura o braço do violino entre o polegar (de lado) e a base do indicador. Os dedos ficam curvos, como se segurasses uma bola pequena.',
        'Verifica: consegues abanar a cabeça e mexer a mão esquerda sem deixar cair o violino? Se sim, estás a segurá-lo bem.']),
      P('Se o violino escorrega ou o pescoço dói, uma <b>almofada de ombro</b> (ou espongina) ajuda muito. Cada pessoa tem um pescoço diferente: experimenta até encontrares uma que dê conforto.'),
      L(['Não encolhas o ombro nem o levantes em direção ao violino.', 'Não aperte o violino com o queixo: o queixo apenas o apoia.', 'Faz pausas de cinco minutos e estica o pescoço e os ombros.']),
      Q('Onde descansa o queixo?', ['Na queixeira', 'No cavalete', 'Na voluta'], 0, 'A queixeira é o apoio para o queixo.'),
      Q('Como deve estar o pulso esquerdo?', ['Dobrado para dentro', 'Direito', 'Muito dobrado para fora'], 1, 'O pulso direito, em linha com o antebraço.'),
      D('Ensaia a postura a olhar-te ao espelho, sem tocar. Treina durante dois minutos, descansa, e repete.')
    ]
  });

  V.push({
    id: 'vio-1-3', nivel: 1, titulo: 'O arco', min: 12, sub: 'Como pegar e puxar o arco',
    obj: 'Segurar o arco com a mão relaxada e fazer o primeiro som.',
    corpo: [
      P('O arco é a "voz" do violino. Segura-se de forma <b>flexível</b>, como um pássaro na mão: com firmeza suficiente para não cair, mas sem apertar.'),
      S(['Põe o polegar dobrado (ligeiramente curvo) no talão, entre a vara e a crina. A ponta do polegar toca o canto do talão.',
        'O dedo médio e o anelar abraçam o talão, do lado da vara, com as pontas dos dedos.',
        'O indicador descansa sobre a vara, na zona da primeira articulação, e dá peso ao arco.',
        'O dedo mindinho fica curvo em cima da vara, como uma ponte pequena. Dá equilíbrio quando levantas o arco.',
        'Faz o <b>exercício do lápis</b>: pega num lápis com a mesma posição da mão e faz círculos no ar, sem apertar.']),
      P('Para o primeiro som, põe o arco na corda Lá, a meio entre o fim da escala e o cavalete, <b>perpendicular à corda</b> (o arco forma um ângulo reto com a corda, paralelo ao cavalete).'),
      S(['Puxa para baixo (do talão para a ponta), devagar, contando até 4. É a arcada para baixo (↓).',
        'Depois empurra para cima (da ponta para o talão), contando também 4. É a arcada para cima (↑).',
        'Mantém o mesmo peso e a mesma velocidade. O som deve ser contínuo, sem chiar nem raspar.',
        'Se o arco deslizar para o lado do cavalete ou da escala, ajusta o cotovelo direito: ele sobe e desce consoante a corda.']),
      P('A distância do arco ao cavalete chama-se <b>ponto de contacto</b>. Muito perto do cavalete o som é forte e áspero; muito longe é fraco e vazio. A meio é o ideal para começar.'),
      Q('A arcada para baixo vai…', ['Do talão para a ponta', 'Da ponta para o talão', 'Da escala para o cavalete'], 0, 'A arcada para baixo (↓) começa no talão e acaba na ponta.'),
      Q('Se o som chia, deves…', ['Pressionar o arco com mais força', 'Aliviar o peso e puxar mais devagar', 'Mudar de corda'], 1, 'Menos peso e mais calma costumam resolver o chiar.'),
      D('Faz tudo muito devagar e olha para o arco: é o teu "professor". Se ele não estiver direito, o som sai torto.')
    ]
  });

  V.push({
    id: 'vio-1-4', nivel: 1, titulo: 'As cordas soltas', min: 10, sub: 'Sol, Ré, Lá e Mi ao ar',
    obj: 'Tocar as quatro cordas soltas com arcadas longas e saber como se escrevem.',
    corpo: [
      P('Tocar "ao ar" é tocar a corda solta, sem pôr nenhum dedo. As quatro cordas estão afinadas em <b>quintas</b>, a 7 notas de distância entre si: Sol, Ré, Lá, Mi.'),
      A('As quatro cordas soltas', 'C', '4/4', '1/4', 60, 'G,4 | D4 | A4 | e4 |]', 'Sol (grave), Ré, Lá e Mi (agudo). Uma arcada para cada nota.'),
      P('A corda <b>Lá</b> (A) toca-se a 440 Hz e é a nota de referência para afinar toda a orquestra.'),
      S(['Toca uma arcada para baixo em cada corda, durante 4 tempos, e depois uma arcada para cima, também 4 tempos.',
        'Muda de corda baixando ou levantando o cotovelo direito. O arco continua perpendicular à corda.',
        'Começa pela corda Lá, que é a do meio. Depois Ré, Sol e finalmente Mi (que é a mais fina e exige mais cuidado).',
        'Escuta cada som até ao fim: o som fica melhor com a prática.']),
      L(['Sol: <b>G</b> (a mais grave). Ré: <b>D</b>. Lá: <b>A</b>. Mi: <b>E</b> (a mais aguda).']),
      Q('Qual é a corda mais aguda do violino?', ['Sol', 'Lá', 'Mi'], 2, 'A corda Mi é a mais fina e a mais aguda.'),
      Q('As cordas soltas estão afinadas em…', ['Segundas', 'Terceiras', 'Quintas'], 2, 'Em quintas: Sol–Ré, Ré–Lá e Lá–Mi.'),
      { t: 'link', a: '#tuner', x: 'Abrir o Afinador' },
      D('Quando acertares a corda ao ar, repara na vibração das outras cordas: é o violino a "cantar" contigo.')
    ]
  });

  V.push({
    id: 'vio-1-5', nivel: 1, titulo: 'Afinar o violino', min: 10, sub: 'Cravelhas, afinadores finos e o nosso afinador',
    obj: 'Afinar as quatro cordas com segurança, sem partir nenhuma.',
    corpo: [
      P('Um violino desafinado soa mal, por muito bem que toques. Afina <b>sempre</b> antes de estudar. No começo vais ter de repetir várias vezes, mas é o melhor treino para o ouvido.'),
      S(['Liga o <b>Afinador</b> do site, escolhe o violino e toca a corda Lá ao ar com arcadas longas.',
        'Se estiver <b>baixa</b>, aperta o afinador fino (parafuso no estandarte) para a direita, com meia volta. Se estiver <b>alta</b>, desaperta.',
        'Só uses as cravelhas quando a corda estiver muito longe. Empurra a cravelha para dentro enquanto a rodas, devagar, para não deslizar.',
        'Afina por ordem: Lá, Ré, Sol, Mi. Repete o processo, porque ao mexer numa corda as outras mudam um pouco.',
        'A corda Mi afina-se <b>só pelo afinador fino</b>, sempre. É fina e parte-se com facilidade.']),
      L(['Nunca rodes uma cravelha com força nem para um lado nem para o outro.', 'Afina sempre <b>de baixo para cima</b> (primeiro mais baixo, depois sobes até à nota). Assim a corda fica estável.', 'Se uma corda partir, troca-a por uma nova (a mesma marca e o mesmo tipo). Leva ao luthier, se for a primeira vez.']),
      { t: 'link', a: '#tuner', x: 'Abrir o Afinador' },
      Q('Que corda se afina só com o afinador fino?', ['Sol', 'Ré', 'Mi'], 2, 'A corda Mi é muito fina e parte-se com as cravelhas.'),
      Q('Se a corda está baixa, deves…', ['Esticar (subir a afinação)', 'Afrouxar', 'Trocar de corda'], 0, 'Corda baixa: esticar ligeiramente.'),
      D('Aprende a reconhecer o som da quinta pura: toca duas cordas soltas juntas. Se baterem ("wob-wob") estão desafinadas entre si. Com o tempo vais afinar só de ouvido.')
    ]
  });

  V.push({
    id: 'vio-1-6', nivel: 1, titulo: 'Pizzicato e o primeiro ritmo', min: 10, sub: 'Dedilhar as cordas e contar em compasso',
    obj: 'Tocar um ritmo simples em pizzicato, em tempo certo.',
    corpo: [
      P('<b>Pizzicato</b> (pizz.) é dedilhar a corda com o dedo da mão direita, em vez de usar o arco. É uma boa forma de treinar o <b>ritmo</b> sem te preocupares com a arcada.'),
      S(['Segura o arco normalmente (ou deixa-o de lado) e usa o dedo indicador da mão direita.',
        'Apoia o polegar direito no lado do braço do violino, perto da escala.',
        'Puxa a corda ao ar suavemente, na direção do chão, sem a levantar muito.',
        'Toca uma batida por cada clique do Ritmo, a 60 batidas por minuto.']),
      A('Ritmo com a corda Lá', 'C', '4/4', '1/4', 70, 'A A A A | A2 A2 | A A A2 | A4 |]', 'Semínimas, mínimas e semibreve. Conta sempre 1-2-3-4.'),
      A('Ritmo com colcheias', 'C', '4/4', '1/4', 70, 'A A A/A/ A/A/ | A/A/A/A/ A2 | A A A2 | A4 |]', 'Podes variar a corda de cada bloco: Lá, Ré, Sol, Mi.'),
      { t: 'link', a: '#metro', x: 'Abrir o Ritmo' },
      Q('Pizzicato significa…', ['Tocar com o arco', 'Tocar dedilhando a corda', 'Tocar muito depressa'], 1, 'Pizzicato é dedilhar a corda com o dedo.'),
      D('Faz este exercício em cada corda. Se conseguires mantê-lo sem errar o tempo durante dois minutos, já podes passar ao próximo passo.')
    ]
  });

  V.push({
    id: 'vio-1-7', nivel: 1, titulo: 'Os dedos na corda Lá', min: 15, sub: 'A primeira melodia',
    obj: 'Colocar os dedos da mão esquerda e tocar as notas Lá, Si, Dó♯, Ré e Mi.',
    corpo: [
      P('Já sabes tocar as cordas soltas. Agora vais começar a usar os dedos da mão esquerda. Os dedos numeram-se: <b>1</b> indicador, <b>2</b> médio, <b>3</b> anelar, <b>4</b> mindinho (o polegar não conta, ele fica a apoiar atrás do braço).'),
      P('Na corda <b>Lá</b>, em <b>primeira posição</b>, as notas são:'),
      { t: 'cordas', corda: 'A' },
      S(['Pousa a ponta do dedo 1 na corda Lá, a cerca de 3 a 4 cm da porca (a peça onde as cordas assentam, no topo do braço). Toca Si.',
        'Para o dedo 2 (Dó♯), deixa o dedo 1 em baixo e põe o 2 mais perto do dedo 3 (os dedos 2 e 3 estão <b>juntos</b>). Toca Dó♯.',
        'Dedo 3 = Ré, quase tocando o dedo 2. Dedo 4 = Mi, que soa igual à corda Mi ao ar.',
        'Toca devagar, uma nota por arcada, e corrige com o Afinador.']),
      A('Lá, Si, Dó♯, Ré, Mi e de volta', 'D', '4/4', '1/4', 60, 'A B c d | e d c B | A4 |]', 'Escala de Lá em Ré maior: dedos 0-1-2-3-4-3-2-1-0.'),
      P('Os dedos 2 e 3 estão sempre juntos neste conjunto de notas, e os dedos 1 e 2, e 3 e 4, estão afastados por um tom. É o padrão "2 e 3 juntos". Memoriza-o!'),
      Q('Qual é a nota do dedo 3 na corda Lá?', ['Si', 'Ré', 'Mi'], 1, 'Dedo 3 na corda Lá toca Ré.'),
      Q('Os dedos 2 e 3 (neste padrão) estão…', ['Juntos (meio-tom)', 'Afastados por um tom', 'No mesmo lugar'], 0, 'Estão juntos: entre Dó♯ e Ré há meio-tom.'),
      { t: 'link', a: '#tuner', x: 'Abrir o Afinador' },
      D('Põe pequenas fitas adesivas na escala a marcar os dedos 1, 2 e 3. Vai tirando-as aos poucos, quando os ouvidos já souberem corrigir.')
    ]
  });

  /* ---------- Nível 2 ---------- */
  V.push({
    id: 'vio-2-1', nivel: 2, titulo: 'Escala de Ré maior (uma oitava)', min: 15, sub: 'Da corda Ré à corda Lá',
    obj: 'Tocar a primeira escala completa, com as duas cordas.',
    corpo: [
      P('A escala de <b>Ré maior</b> é a primeira escala do violino, porque as duas notas mais importantes (Ré e Lá) são cordas soltas. Atravessa as cordas Ré e Lá com o mesmo padrão: <b>0-1-2-3</b> em cada corda.'),
      A('Ré maior, uma oitava', 'D', '4/4', '1/4', 70, 'D E F G | A B c d | d c B A | G F E D |]', 'Ré, Mi, Fá♯, Sol, Lá, Si, Dó♯, Ré; e de volta.'),
      S(['Na corda Ré: ao ar = Ré; dedo 1 = Mi; dedo 2 = Fá♯; dedo 3 = Sol.',
        'Muda para a corda Lá: ao ar = Lá; dedo 1 = Si; dedo 2 = Dó♯; dedo 3 = Ré agudo.',
        'Toca uma nota por arcada (devagar) e depois duas notas por arcada.',
        'Conta 4 batidas por nota a 60 bpm. Quando estiver fácil, sobe para 72 e depois 84.']),
      Q('Qual é a nota do dedo 2 na corda Ré, na escala de Ré maior?', ['Mi', 'Fá♯', 'Sol'], 1, 'Dedo 2 na corda Ré, em Ré maior, é Fá♯.'),
      D('Faz a escala todos os dias antes de qualquer outra coisa. É o aquecimento do violinista.')
    ]
  });

  V.push({
    id: 'vio-2-2', nivel: 2, titulo: 'Arcadas: détaché e legato', min: 12, sub: 'Uma nota por arcada e várias numa só',
    obj: 'Distinguir e executar os dois golpes de arco mais comuns.',
    corpo: [
      P('<b>Détaché</b> (pronuncia "detachê"): cada nota na sua arcada, alternando baixo e cima, com o som a ligar bem uma nota à seguinte. <b>Legato</b>: duas ou mais notas na <b>mesma arcada</b>, ligadas.'),
      A('Détaché', 'D', '4/4', '1/4', 80, '!downbow!A !upbow!A !downbow!B !upbow!B | !downbow!c !upbow!c !downbow!d !upbow!d | A4 |]', 'Uma nota por arcada, alternando ↓ e ↑.'),
      A('Legato', 'D', '4/4', '1/4', 80, '(A B c d) | (e d c B) | A4 |]', 'Quatro notas por arcada: o arco tem de ser mais lento para durar.'),
      S(['No legato, gasta a arcada devagar: se tens 4 notas na mesma arcada, o arco anda 4 vezes mais devagar.',
        'Muda de nota <b>com o dedo</b>, sem mudar o arco. O som não deve ter cortes.',
        'Pratica com a escala de Ré maior: primeiro détaché, depois 2 notas por arcada, depois 4 por arcada.']),
      Q('No legato…', ['Cada nota tem a sua arcada', 'Várias notas na mesma arcada', 'Só se toca com pizzicato'], 1, 'No legato, várias notas partilham a mesma arcada.'),
      D('Olha para o ponto onde o arco toca a corda. Deve mover-se em linha reta, sem tremer.')
    ]
  });

  V.push({
    id: 'vio-2-3', nivel: 2, titulo: 'Dinâmica com o arco', min: 12, sub: 'Forte, fraco e como fazer crescendo',
    obj: 'Controlar o volume com a velocidade, o peso e o ponto de contacto.',
    corpo: [
      P('O volume do violino depende de <b>três coisas</b>, que trabalham juntas:'),
      L(['<b>Velocidade do arco</b>: mais rápido = mais som.', '<b>Peso</b> (pressão do indicador): mais peso = som mais forte e profundo.', '<b>Ponto de contacto</b>: perto do cavalete soa forte e brilhante; perto da escala, fraco e doce.']),
      A('Dinâmica em notas longas', 'D', '4/4', '1/4', 60, '!pp! D4 | !p! E4 | !mf! F4 | !f! G4 | !ff! A4 |]', 'De pianíssimo a fortíssimo. Cada nota é uma arcada inteira.'),
      A('Crescendo e diminuendo', 'D', '4/4', '1/4', 60, '!crescendo(! D2 E2 !crescendo)! | !f! F2 G2 | !diminuendo(! A2 G2 !diminuendo)! | !p! D4 |]', 'Cresce aos poucos e volta a baixar.'),
      S(['Faz o <b>crescendo</b> numa só arcada: começas devagar, perto da escala, e vais aumentando velocidade e peso, aproximando-te do cavalete.',
        'No <b>diminuendo</b> fazes o contrário.',
        'Pratica as cordas soltas com 8 tempos por arcada: 4 a crescer, 4 a diminuir.']),
      Q('Para tocar mais forte podes…', ['Aumentar a velocidade e o peso do arco', 'Afrouxar o arco', 'Tocar mais perto do braço'], 0, 'Mais velocidade e peso, mais perto do cavalete.'),
      D('Um som fraco e doce é tão difícil como um som forte. Treina as duas coisas igualmente.')
    ]
  });

  V.push({
    id: 'vio-2-4', nivel: 2, titulo: 'O dedo 4 e as cordas duplas', min: 12, sub: 'Mindinho em ação e duas cordas ao mesmo tempo',
    obj: 'Usar o quarto dedo e tocar duas cordas juntas (quintas).',
    corpo: [
      P('O <b>dedo 4</b> (mindinho) é o mais fraco, mas tens de o treinar desde cedo. Na corda Lá, o dedo 4 toca Mi, que é o mesmo som da corda Mi solta. Podes usar isto para o afinar: toca os dois em simultâneo, e se baterem, ajusta o dedo.'),
      S(['Coloca o dedo 4 em curva, com a ponta na corda, perto do dedo 3 (a distância de um tom).',
        'Toca a corda Lá com o dedo 4 e depois a corda Mi solta. Os sons têm de ser iguais.',
        'Treina a transição 3–4–3 devagar, com o Afinador ligado.']),
      P('Uma <b>corda dupla</b> é tocar duas cordas ao mesmo tempo, com o arco a tocar nas duas. Começa com as <b>quintas soltas</b>, que soam limpas e fáceis.'),
      A('Quintas ao ar', 'C', '4/4', '1/4', 60, '[G,D]2 [DA]2 | [Ae]4 |]', 'Sol+Ré, Ré+Lá, Lá+Mi. O arco assenta entre as duas cordas.'),
      P('Para tocar duas cordas, põe o arco no meio das duas (na ligação entre elas) e usa um pouco mais de peso. Se uma das cordas falhar, ajusta o ângulo do cotovelo.'),
      Q('O dedo 4 na corda Lá toca…', ['Si', 'Ré', 'Mi'], 2, 'Dedo 4 na corda Lá = Mi, igual à corda Mi ao ar.'),
      D('Treinar o dedo 4 todos os dias evita que ele fique atrasado. Não deixes para depois.')
    ]
  });

  V.push({
    id: 'vio-2-5', nivel: 2, titulo: 'Sol maior e Lá maior', min: 15, sub: 'Novas escalas, o mesmo padrão',
    obj: 'Tocar as escalas de Sol maior e Lá maior numa oitava.',
    corpo: [
      P('Já sabes que a escala de Ré maior usa o padrão de dedos "<b>2 e 3 juntos</b>". As escalas de <b>Sol maior</b> e <b>Lá maior</b> usam exatamente o mesmo padrão, só que começam noutra corda. Por isso são fáceis!'),
      A('Sol maior (corda Sol e corda Ré)', 'G', '4/4', '1/4', 70, 'G, A, B, C | D E F G | G F E D | C B, A, G, |]', 'Um sustenido: Fá♯. Na corda Sol, o dedo 3 toca Dó natural.'),
      A('Lá maior (corda Lá e corda Mi)', 'A', '4/4', '1/4', 70, 'A B c d | e f g a | a g f e | d c B A |]', 'Três sustenidos: Fá♯, Dó♯, Sol♯. Na corda Mi, os dedos 1-2-3 tocam Fá♯, Sol♯, Lá.'),
      S(['Para Sol maior, começa na corda Sol: ao ar = Sol, 1 = Lá, 2 = Si, 3 = Dó. Passa à corda Ré: ao ar = Ré, 1 = Mi, 2 = Fá♯, 3 = Sol.',
        'Para Lá maior, começa na corda Lá: ao ar = Lá, 1 = Si, 2 = Dó♯, 3 = Ré. Passa à corda Mi: ao ar = Mi, 1 = Fá♯, 2 = Sol♯, 3 = Lá.',
        'Toca cada escala a subir e a descer, com um som constante, uma nota por arcada.']),
      Q('As escalas de Ré, Sol e Lá maior (numa oitava) usam o mesmo…', ['Padrão de dedos', 'Número de sustenidos', 'Ponto de contacto'], 0, 'Usam o mesmo padrão 0-1-2-3 em cada corda.'),
      D('Quando dominares estas três escalas, estás pronto para quase todas as melodias fáceis do violino.')
    ]
  });

  V.push({
    id: 'vio-2-6', nivel: 2, titulo: 'Afinação dos dedos e como estudar', min: 12, sub: 'Dó natural, Dó sustenido e um método de estudo',
    obj: 'Corrigir a afinação com o ouvido e organizar uma sessão de estudo eficaz.',
    corpo: [
      P('No violino não há trastes: és <b>tu</b> a decidir onde o som fica certo. Um dedo apenas um milímetro fora desafina a nota. Por isso o ouvido é o teu maior instrumento.'),
      A('Dó♯ e Dó natural', 'D', '4/4', '1/4', 60, 'A B c d | A B =c d |]', 'Na primeira vez, o dedo 2 está perto do 3 (Dó♯). Na segunda, está longe do 3 e colado ao dedo 1 (Dó natural).'),
      P('Os dois padrões principais de primeira posição:'),
      L(['<b>Dedos 2 e 3 juntos</b> (como em Ré, Sol e Lá maior): Si–Dó♯–Ré na corda Lá.', '<b>Dedos 1 e 2 juntos</b> (em tons com bemóis ou Dó natural): Si–Dó natural–Ré: o dedo 2 recua e fica colado ao 1.']),
      P('<b>Plano de estudo diário</b> (30 minutos):'),
      S(['5 min: afinar, aquecer com cordas soltas e arcadas longas.',
        '10 min: escalas e exercícios do nível atual, devagar, com o Afinador ou o Ritmo.',
        '10 min: uma peça ou melodia do <b>Cancioneiro</b>: primeiro uma frase de cada vez, depois tudo.',
        '5 min: tocar algo que goste, só pelo prazer.']),
      L(['Estuda <b>devagar</b>: o dobro da lentidão que achas necessária.', 'Repete as passagens difíceis <b>5 vezes seguidas bem</b>, não 5 tentativas com erros.', 'Grava-te a tocar. O telemóvel diz coisas que o ouvido na hora não apanha.']),
      Q('Quando é que os dedos 2 e 3 ficam juntos?', ['Em Ré, Sol e Lá maior (neste conjunto)', 'Nunca', 'Só na corda Mi'], 0, 'Neste padrão básico, os dedos 2 e 3 estão colados.'),
      D('Tocar 20 a 30 minutos todos os dias é muito melhor do que 3 horas num só dia da semana.')
    ]
  });
})();

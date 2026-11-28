/* Nível 3 (Intermédio): teoria, violino e saxofone. */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
(function () {
  function A(tit, tom, comp, un, tempo, corpo, leg) { return { t: 'abc', s: { titulo: tit, tom: tom, compasso: comp, unidade: un, tempo: tempo, corpo: corpo }, leg: leg }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function F(n, leg) { return { t: 'fig', n: n, leg: leg || '' }; }
  function LK(a, x) { return { t: 'link', a: a, x: x }; }
  var T = window.CURSO.teoria, V = window.CURSO.violino, X = window.CURSO.saxofone;

  /* ================= TEORIA ================= */
  T.push({
    id: 'teo-3-1', nivel: 3, titulo: 'O círculo das quintas', min: 12, sub: 'Todas as tonalidades num só desenho',
    obj: 'Usar o círculo das quintas para saber quantos sustenidos ou bemóis tem cada tonalidade.',
    corpo: [
      P('Já conheces Dó, Sol, Ré e Fá maior. Há doze tonalidades maiores e o <b>círculo das quintas</b> mostra-as todas. Cada passo no sentido dos ponteiros do relógio sobe uma <b>quinta</b> e acrescenta um sustenido; no sentido contrário, sobe uma quarta e acrescenta um bemol.'),
      F('quintas', 'Maiores por fora, menores por dentro, com o número de sustenidos (♯) ou bemóis (♭).'),
      L(['<b>Ordem dos sustenidos:</b> Fá, Dó, Sol, Ré, Lá, Mi, Si.', '<b>Ordem dos bemóis:</b> Si, Mi, Lá, Ré, Sol, Dó, Fá (é a anterior ao contrário).', '<b>Truque dos sustenidos:</b> o último sustenido é a sensível; a tónica fica um meio-tom acima. Se o último sustenido é Dó♯, a tonalidade é Ré maior.', '<b>Truque dos bemóis:</b> a tónica é o penúltimo bemol. Se os bemóis são Si♭ e Mi♭, a tonalidade é Si♭ maior.']),
      A('Lá maior (3 sustenidos)', 'A', '4/4', '1/4', 80, 'A B ^c d | e ^f ^g a | a ^g ^f e | d ^c B A |]', 'Fá♯, Dó♯ e Sol♯ vêm na armação de clave, mas aqui estão escritos para veres onde caem.'),
      A('Si♭ maior (2 bemóis)', 'Bb', '4/4', '1/4', 80, 'B c d _e | f g a b | b a g f | _e d c B |]', 'Si♭ e Mi♭ na armação de clave.'),
      Q('Uma tonalidade com 3 sustenidos é…', ['Ré maior', 'Lá maior', 'Mi maior'], 1, 'Sol 1, Ré 2, Lá 3, Mi 4.'),
      Q('Qual é o primeiro bemol da ordem dos bemóis?', ['Si♭', 'Fá♭', 'Mi♭'], 0, 'A ordem é Si, Mi, Lá, Ré, Sol, Dó, Fá.'),
      D('Aprende de cor as duas ordens (sustenidos e bemóis). Com elas e o círculo, descobres qualquer armação de clave em segundos.')
    ]
  });

  T.push({
    id: 'teo-3-2', nivel: 3, titulo: 'Escalas menores', min: 14, sub: 'Natural, harmónica e melódica',
    obj: 'Reconhecer e tocar as três formas da escala menor e saber qual é a relativa de cada maior.',
    corpo: [
      P('A escala menor soa mais sombria do que a maior. Cada tonalidade maior tem uma <b>relativa menor</b> com a mesma armação de clave, que começa na sexta nota da maior: a relativa de Dó maior é Lá menor; a de Sol maior é Mi menor; a de Ré maior é Si menor.'),
      A('Lá menor natural', 'Am', '4/4', '1/4', 80, 'A B c d | e f g a | a g f e | d c B A |]', 'Sem alterações: só as notas brancas, de Lá a Lá.'),
      P('A escala menor <b>harmónica</b> sobe o sétimo grau meio-tom (Sol♯). Cria uma sensível forte e um salto de tom e meio entre Fá e Sol♯, que lhe dá o som "oriental" e clássico.'),
      A('Lá menor harmónica', 'Am', '4/4', '1/4', 80, 'A B c d | e f ^g a | a ^g f e | d c B A |]', 'Repara no Sol♯ a subir e a descer.'),
      P('A escala menor <b>melódica</b> sobe o sexto e o sétimo graus a subir (Fá♯ e Sol♯) e volta à natural a descer.'),
      A('Lá menor melódica', 'Am', '4/4', '1/4', 80, 'A B c d | e ^f ^g a | a g f e | d c B A |]', 'A subir: Fá♯ e Sol♯. A descer: Sol e Fá naturais.'),
      Q('A relativa menor de Dó maior é…', ['Mi menor', 'Lá menor', 'Ré menor'], 1, 'Começa no sexto grau: Dó, Ré, Mi, Fá, Sol, Lá.'),
      Q('Qual escala menor tem o sétimo grau elevado nas duas direções?', ['Natural', 'Harmónica', 'Melódica'], 1, 'A harmónica mantém o sétimo grau elevado a subir e a descer.'),
      D('Estuda as escalas menores em Músicas › Exercícios: as harmónicas já estão lá para violino e saxofone.'),
      LK('#songs', 'Ir aos exercícios')
    ]
  });

  T.push({
    id: 'teo-3-3', nivel: 3, titulo: 'Acordes e arpejos', min: 14, sub: 'Tríades maiores, menores e diminutas',
    obj: 'Construir tríades maiores, menores e diminutas e tocá-las em arpejo.',
    corpo: [
      P('Um <b>acorde</b> são três ou mais notas tocadas ao mesmo tempo; um <b>arpejo</b> toca as mesmas notas uma de cada vez. A base é a <b>tríade</b>: tónica, terça e quinta, empilhadas de terça em terça.'),
      L(['<b>Maior:</b> terça maior (4 meios-tons) + terça menor (3). Soa alegre. Dó–Mi–Sol.', '<b>Menor:</b> terça menor + terça maior. Soa triste. Dó–Mi♭–Sol.', '<b>Diminuta:</b> duas terças menores. Soa tensa e instável. Dó–Mi♭–Sol♭.', '<b>Aumentada:</b> duas terças maiores. Soa suspensa. Dó–Mi–Sol♯.']),
      A('Tríades sobre Dó', 'C', '4/4', '1/4', 70, '[CEG]2 [C_EG]2 | [C_E_G]2 [CE^G]2 |]', 'Maior, menor, diminuta e aumentada, todas a partir de Dó.'),
      A('Arpejo de Dó maior', 'C', '4/4', '1/4', 90, 'C E G c | G E C2 |]', 'As três notas da tríade, a subir e a descer.'),
      A('Arpejo de Lá menor', 'Am', '4/4', '1/4', 90, 'A c e a | e c A2 |]', 'Lá, Dó, Mi: tríade menor.'),
      Q('De que notas é feita a tríade de Sol maior?', ['Sol, Si, Ré', 'Sol, Si♭, Ré', 'Sol, Dó, Ré'], 0, 'Sol, a terça maior Si e a quinta Ré.'),
      Q('Uma tríade menor tem…', ['Terça maior em baixo e menor em cima', 'Terça menor em baixo e maior em cima', 'Duas terças maiores'], 1, 'Menor = terça menor + terça maior.'),
      D('Os arpejos são a base de muitas melodias. Quando praticares arpejos, ouve o acorde inteiro na cabeça antes de tocares a primeira nota.')
    ]
  });

  T.push({
    id: 'teo-3-4', nivel: 3, titulo: 'Compassos compostos e síncopa', min: 14, sub: '6/8, 9/8, 12/8 e ritmos fora do tempo',
    obj: 'Sentir os compassos compostos e reconhecer uma síncopa.',
    corpo: [
      P('Nos compassos <b>simples</b> (2/4, 3/4, 4/4) cada tempo divide-se em dois. Nos <b>compostos</b> cada tempo divide-se em três: 6/8 tem 2 tempos de três colcheias; 9/8 tem 3 tempos; 12/8 tem 4 tempos.'),
      A('6/8: dois tempos de três', 'C', '6/8', '1/8', 60, 'C D E G F E | D E F A G F | E F G c B A | G6 |]', 'Conta "1 2 3  4 5 6", com apoio em 1 e 4.'),
      P('Uma <b>síncopa</b> acontece quando uma nota começa num tempo fraco (ou entre tempos) e se prolonga pelo tempo forte, deslocando o apoio natural. É o coração do jazz, do funk e de muita música popular.'),
      A('Síncopa em 4/4', 'C', '4/4', '1/8', 90, 'C2 E2 G2 E2 | C E2 G2 E G2 | c4 G2 E2 | C8 |]', 'Nas notas ligadas do 2.º compasso o acento cai entre os tempos.'),
      Q('Quantas colcheias tem cada tempo em 6/8?', ['Duas', 'Três', 'Quatro'], 1, 'Cada tempo composto divide-se em três.'),
      Q('O que é uma síncopa?', ['Um som mais forte no tempo forte', 'Uma nota que começa num tempo fraco e passa o tempo forte', 'Uma pausa longa'], 1, 'O apoio sai do sítio habitual.'),
      D('Bate o pé nos tempos enquanto tocas um ritmo síncopado. O pé mantém o pulso e a síncopa fica "contra" ele.')
    ]
  });

  T.push({
    id: 'teo-3-5', nivel: 3, titulo: 'Tercinas e ornamentos', min: 12, sub: 'Trinado, apogiatura e mordente',
    obj: 'Ler tercinas e conhecer os ornamentos mais comuns do repertório clássico.',
    corpo: [
      P('Uma <b>tercina</b> mete três notas no tempo de duas, marcada com o número 3. Três colcheias em tercina ocupam o mesmo tempo que duas colcheias normais.'),
      A('Tercinas de colcheia', 'C', '4/4', '1/8', 80, '(3CDE (3FGA c2 e2 | (3cBA (3GFE C2 z2 |]', 'Cada grupo de três ocupa um tempo.'),
      P('Os <b>ornamentos</b> enfeitam uma nota principal:'),
      L(['<b>Trinado (tr):</b> alternância rápida entre a nota e a vizinha de cima.', '<b>Apogiatura:</b> nota pequena antes da principal, que "se apoia" nela. Na música clássica ocupa metade do valor da nota principal (um pouco mais em notas com ponto).', '<b>Mordente:</b> nota, vizinha (de cima ou de baixo) e nota, muito rápido.', '<b>Grupeto:</b> pequena volta à volta da nota principal.']),
      A('Trinado escrito e tocado', 'C', '4/4', '1/16', 70, 'E4 z4 z8 | E F E F E F E F z8 |]', 'Em cima o sinal tr; em baixo, uma forma de o tocar: E e F alternados.'),
      Q('Quantas notas leva uma tercina?', ['Duas', 'Três', 'Quatro'], 1, 'Três notas no espaço de duas.'),
      Q('O que é um trinado?', ['Uma nota muito longa', 'A alternância rápida entre duas notas vizinhas', 'Um acorde'], 1, 'A nota principal e a vizinha de cima, repetidas depressa.'),
      D('Nos ornamentos não há uma única maneira "certa": depende da época e do compositor. Ouve boas gravações e imita o estilo.')
    ]
  });

  /* ================= VIOLINO ================= */
  V.push({
    id: 'vio-3-1', nivel: 3, titulo: 'Segunda e terceira posições', min: 18, sub: 'Mudar de posição no braço',
    obj: 'Mudar da 1.ª para a 3.ª posição sem perder a afinação.',
    corpo: [
      P('Até agora tocaste na <b>primeira posição</b>: a mão fica perto da voluta e o primeiro dedo toca a nota um tom acima da corda solta. Para notas mais agudas, a mão <b>desliza</b> ao longo do braço. Cada posição leva o nome do dedo-base: na <b>terceira posição</b> o primeiro dedo toca a nota onde estava o terceiro dedo na primeira (na corda Lá, o primeiro dedo toca Ré).'),
      F('braco', 'Primeira posição: confirma onde estão os dedos antes de subires.'),
      S(['Toca uma nota com o primeiro dedo na primeira posição e deixa o dedo pousado.', 'Desliza a mão toda, com o polegar a acompanhar, até a tua nova nota. Não largues a corda: o dedo desliza leve, sem pressão forte.', 'Chega à nova posição com o dedo que vais usar e toca só quando a mão estiver parada.', 'Volta pelo mesmo caminho, devagar. Repete com o ouvido atento: o glissando tem de ser quase inaudível.']),
      A('Mudança 1.ª ➝ 3.ª na corda Lá', 'A', '4/4', '1/4', 60, 'B2 d2 | B2 d2 | e4 | d4 | B2 d2 | c4 |]', 'Do Si (1.º dedo na 1.ª posição) ao Ré (1.º dedo na 3.ª posição) e de volta.'),
      Q('Na 3.ª posição, o primeiro dedo na corda Lá toca…', ['Si', 'Ré', 'Mi'], 1, 'Corresponde ao lugar do terceiro dedo na 1.ª posição.'),
      Q('O que deve acompanhar a mão ao mudar de posição?', ['O queixo', 'O polegar', 'O arco'], 1, 'O polegar vai junto com a mão, mantendo a forma.'),
      D('Ouve primeiro a nota de chegada na corda solta (ou noutra corda) para teres a afinação certa antes de mudares.')
    ]
  });

  V.push({
    id: 'vio-3-2', nivel: 3, titulo: 'Staccato e as arcadas curtas', min: 14, sub: 'Notas separadas e leves',
    obj: 'Tocar staccato no arco e começar a ouvir diferenças de carácter.',
    corpo: [
      P('O <b>staccato</b> separa as notas com pontos por cima ou por baixo. No violino há várias formas: <b>martelé</b> (acentuado, com ataque seco), <b>staccato</b> (várias notas curtas numa só arcada) e <b>spiccato</b> (o arco salta ligeiramente na corda).'),
      F('arcadas'),
      S(['Para o martelé, apoia o arco na corda, aumenta o peso e arranca com ataque seco. Para depressa no fim de cada nota.', 'Para o spiccato, usa o meio do arco, onde ele é mais leve e salta com facilidade. Relaxa o pulso e deixa o arco "quicar".', 'Começa devagar e escuta o som: cada nota deve ser curta e clara.', 'Alterna 4 notas legato e 4 staccato em escala de Ré maior para sentir a diferença.']),
      A('Staccato em Ré maior', 'D', '4/4', '1/4', 80, 'D. E. F. G. | A. B. c. d. | d. c. B. A. | G. F. E. D. |]', 'Pontos sob as notas pedem som curto e leve.'),
      Q('Em que zona do arco se faz normalmente o spiccato?', ['Perto da ponta', 'No meio', 'No talão'], 1, 'O meio do arco é leve e elástico.'),
      Q('O que distingue o staccato do legato?', ['Notas ligadas na mesma arcada', 'Notas curtas e separadas', 'Notas mais fortes'], 1, 'Staccato é curto e separado.'),
      D('Se o arco "rangir", há demasiada pressão ou o arco está mal esticado. Afrouxa um bocadinho e tenta outra vez.')
    ]
  });

  V.push({
    id: 'vio-3-3', nivel: 3, titulo: 'Cordas duplas e terças', min: 16, sub: 'Duas notas ao mesmo tempo',
    obj: 'Tocar terças e sextas em cordas duplas com afinação limpa.',
    corpo: [
      P('Nas <b>cordas duplas</b> tocas duas cordas ao mesmo tempo. O arco apoia-se entre as duas e os dedos tocam as notas correspondentes. É o primeiro passo para tocar acordes e harmonia no violino.'),
      S(['Começa com as cordas soltas: Ré e Lá juntas, formando uma quinta limpa.', 'Passa a uma nota fixa mais uma corda solta (por exemplo Si no Lá e Ré solto, uma sexta).', 'Toca terças: Lá e Dó♯, Si e Ré. Sente os batimentos desaparecerem quando a afinação está certa.', 'Faz as cordas duplas devagar, com arco leve e igual.']),
      A('Terças em Ré maior (a duas vozes)', 'D', '4/4', '1/4', 60, '[DF]2 [EG]2 | [FA]2 [GB]2 | [Ac]2 [Bd]2 | [ce]2 [df]2 |]', 'Notas simultâneas em terça, subindo pela escala.'),
      Q('Uma corda dupla tem…', ['Uma nota só', 'Duas notas ao mesmo tempo', 'Três notas'], 1, 'Duas cordas soam juntas.'),
      Q('Como sabes que duas notas estão bem afinadas?', ['Soam aos solavancos', 'Soam firmes e quase não há batimentos', 'Desafinam de propósito'], 1, 'Quando estão certas, o som é estável.'),
      D('Treina as terças só com ouvido: toca a de baixo, depois a de cima, e só depois as duas juntas.')
    ]
  });

  V.push({
    id: 'vio-3-4', nivel: 3, titulo: 'Escalas e arpejos de duas oitavas', min: 16, sub: 'Estudar com método',
    obj: 'Tocar escalas e arpejos de duas oitavas com som igual e afinação certa.',
    corpo: [
      P('Escalas e arpejos são a ginástica diária do violinista. Em duas oitavas obrigam-te a mudar de corda e a mudar de posição, e a manter o som igual.'),
      L(['<b>Metrónomo:</b> começa a 60 (semínima) e sobe de 4 em 4 só quando estiver perfeito.', '<b>Ritmos:</b> toca cada escala em colcheias, semicolcheias, tercinas e com ritmo ponteado.', '<b>Arcadas:</b> uma nota por arcada, duas, quatro, oito.', '<b>Afinação:</b> confirma com as cordas soltas (ressonância) e com o afinador.']),
      A('Sol maior, duas oitavas', 'G', '4/4', '1/8', 72, 'G, A, B, C D E F G | A B c d e f g2 | f e d c B A G F | E D C B, A, G,3 |]', 'Do Sol grave ao Sol agudo duas oitavas acima, e de volta.'),
      Q('Porque se estuda com metrónomo?', ['Para sentir pressão', 'Para manter o pulso e subir o andamento aos poucos', 'Para tocar mais depressa logo'], 1, 'Dá segurança rítmica e progressão controlada.'),
      D('Em Músicas › Exercícios tens escalas, arpejos, terças e padrões por nível, prontos a tocar com o metrónomo.'),
      LK('#songs', 'Abrir exercícios')
    ]
  });

  /* ================= SAXOFONE ================= */
  X.push({
    id: 'sax-3-1', nivel: 3, titulo: 'O registo agudo e as chaves palatais', min: 16, sub: 'Do Ré agudo ao Fá agudo',
    obj: 'Tocar as notas agudas com chaves palatais com som seguro e afinado.',
    corpo: [
      P('Acima do Dó agudo, os dedilhados mudam: as notas Ré, Mi♭ e Fá agudos usam as <b>chaves palatais</b> (as chaves de cima, que se carregam com a palma e as costas dos dedos da mão esquerda). Usa-se também a chave da oitava.'),
      L(['<b>Ré agudo:</b> chave da oitava e chave palatal de Ré.', '<b>Mi♭ agudo:</b> chave da oitava e chave palatal de Mi♭.', '<b>Mi agudo:</b> chave da oitava e as duas primeiras chaves de dedo da mão esquerda e chave palatal de Mi.', '<b>Fá agudo:</b> chave da oitava e chave palatal de Fá.']),
      S(['Toca Sol e Lá na posição de sempre, depois Si e Dó agudo.', 'Sobe devagar ao Ré agudo, mantendo a garganta aberta e o ar firme.', 'Mantém a embocadura estável: não mordas para subir.', 'Faz tons longos de cada nota e compara a afinação com o afinador.']),
      A('Escala de Sol subindo ao Ré agudo', 'G', '4/4', '1/4', 70, 'G A B c | d e ^f g | a b c\' d\' | d\'4 |]', 'As últimas notas usam as chaves palatais no teu saxofone.'),
      Q('Que chave se usa em todas as notas agudas?', ['A da oitava', 'A do Sol', 'Nenhuma'], 0, 'A chave da oitava abre o registo agudo.'),
      D('Se uma nota aguda sair "falhada", confirma se a palatal está bem carregada e se o ar não perde pressão.')
    ]
  });

  X.push({
    id: 'sax-3-2', nivel: 3, titulo: 'Escalas maiores e menores no saxofone', min: 16, sub: 'Até quatro alterações',
    obj: 'Tocar escalas maiores e menores com segurança em várias tonalidades.',
    corpo: [
      P('Para tocares em qualquer tom precisas das escalas. Estuda-as por famílias: Dó, Sol, Ré, Lá, Mi (sustenidos) e Fá, Si♭, Mi♭ (bemóis). As escalas menores relativas (Lá, Mi, Si, Ré, Sol, Dó menor) usam a mesma armação de clave.'),
      A('Escala de Si♭ maior (dois bemóis)', 'Bb', '4/4', '1/8', 80, 'B, C D _E F G A B | c d _e f g a b c\' |]', 'A tonalidade preferida de muitos instrumentos de sopro.'),
      A('Escala de Ré menor harmónica', 'Dm', '4/4', '1/8', 80, 'D E F G A _B ^c d |]', 'Repara no Dó♯ (sensível) a subir.'),
      Q('Quantos bemóis tem Si♭ maior?', ['Um', 'Dois', 'Três'], 1, 'Si♭ e Mi♭.'),
      D('Em Músicas › Exercícios tens escalas maiores e menores para o teu saxofone, por nível.'),
      LK('#songs', 'Abrir exercícios')
    ]
  });

  X.push({
    id: 'sax-3-3', nivel: 3, titulo: 'Vibrato e som expressivo', min: 14, sub: 'Dar vida às notas longas',
    obj: 'Iniciar o vibrato de mandíbula de forma regular e controlada.',
    corpo: [
      P('O <b>vibrato</b> é uma ligeira oscilação da altura da nota que dá calor ao som. No saxofone faz-se com pequenos movimentos da <b>mandíbula</b>, que varia a pressão do lábio sobre a palheta.'),
      S(['Toca uma nota longa e estável (Sol ou Lá).', 'Imagina que dizes "uá-uá-uá" sem parar o ar. A mandíbula sobe e desce de leve.', 'Começa devagar, uma ondulação por tempo (uma oscilação por semínima a 60).', 'Passa depois a duas, três e quatro oscilações por tempo. Mantém a regularidade.']),
      Q('Com que parte do corpo se faz o vibrato no sax?', ['A mandíbula', 'Os dedos', 'O estômago'], 0, 'A mandíbula varia a pressão no bocal.'),
      D('Evita o vibrato demasiado largo ou nervoso. Menos é mais, e deve começar depois de a nota estar estável.')
    ]
  });

  X.push({
    id: 'sax-3-4', nivel: 3, titulo: 'Swing e ritmo de jazz', min: 14, sub: 'Tercinas com balanço',
    obj: 'Tocar colcheias com balanço (swing) e perceber o pulso do jazz.',
    corpo: [
      P('No <b>swing</b> as colcheias não são iguais: a primeira de cada par dura cerca de dois terços e a segunda um terço, como numa tercina com a primeira e a segunda ligadas. Escreve-se como colcheias normais, mas toca-se "com balanço".'),
      A('Escala com swing (escrita normal)', 'C', '4/4', '1/8', 120, 'C D E F | G A B c | c B A G | F E D C |]', 'Toca as colcheias em par: longa-curta, longa-curta.'),
      A('A mesma escala escrita em tercinas', 'C', '4/4', '1/8', 120, '(3C-CD (3E-EF (3G-GA (3B-Bc | (3c-cB (3A-AG (3F-FE (3D-DC |]', 'Cada tempo tem 2/3 + 1/3, exatamente o swing.'),
      Q('No swing, as colcheias são…', ['Todas iguais', 'Longa-curta, como uma tercina', 'Muito rápidas'], 1, 'A primeira dura 2/3, a segunda 1/3.'),
      D('Põe uma gravação de jazz e bate o pé nos tempos 2 e 4, como fazem os músicos.')
    ]
  });
})();

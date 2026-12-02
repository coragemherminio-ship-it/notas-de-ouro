/* Teoria e Ler partituras: aulas que completam a escola (instrumentos, solfejo, termos, história, escuta, composição, ler ritmos, piano, lead sheet, orquestra).
   As aulas de teoria marcadas com "cam" entram no Percurso de todos os instrumentos. */
(function () {
  'use strict';
  var C = window.CURSO; if (!C || !C.teoria || !C.partituras) return;
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function A(titulo, tom, corpo, leg, comp, un, tempo) { return { t: 'abc', s: { titulo: titulo, tom: tom, compasso: comp || '4/4', unidade: un || '1/4', tempo: tempo || 60, corpo: corpo }, leg: leg }; }
  function Li(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo, cam: true }; }
  // Aulas de teoria que não repetem as de "Ler partituras" e passam a fazer parte do Percurso.
  ['teo-3-1', 'teo-3-5', 'teo-4-2', 'teo-4-3', 'teo-4-4', 'teo-5-1', 'teo-5-2', 'teo-5-4'].forEach(function (id) {
    C.teoria.forEach(function (l) { if (l.id === id) l.cam = true; });
  });
  var teo = [
    Li('teo-1-7', 1, 'As famílias de instrumentos e a orquestra', 10, 'Cordas, madeiras, metais e percussão', 'Saber as quatro famílias da orquestra e onde se encaixa o teu instrumento.', [
      P('Uma <b>orquestra sinfónica</b> junta cerca de oitenta a cem músicos, organizados em quatro famílias. Cada uma tem um timbre próprio, e saber onde está o teu instrumento ajuda-te a ouvir música em conjunto.'),
      L(['<b>Cordas</b>: violinos, violas de arco, violoncelos e contrabaixos. Soam por fricção ou beliscão das cordas.', '<b>Madeiras</b>: flauta, oboé, clarinete e fagote. O saxofone, apesar de ser de metal, é uma madeira porque soa com palheta.', '<b>Metais</b>: trompa, trompete, trombone e tuba. Soam com os lábios a vibrar num bocal.', '<b>Percussão</b>: timbales, caixa, pratos, xilofone, entre outros.']),
      S(['Ouve o início de uma sinfonia e tenta identificar quando entra cada família.', 'Procura o teu instrumento: a que família pertence? Que instrumentos partilham o seu som?', 'Escolhe um instrumento de outra família e ouve um solo dele.']),
      Q('A que família pertence o saxofone?', ['Metais', 'Madeiras', 'Cordas'], 1, 'Soa com palheta, por isso é uma madeira, apesar do material.'),
      Q('Que instrumentos fazem parte das cordas da orquestra?', ['Violino, viola, violoncelo e contrabaixo', 'Flauta e oboé', 'Trompa e tuba'], 0, 'São os quatro instrumentos da família das cordas.'),
      D('Assiste a um concerto ao vivo, mesmo que seja de uma escola de música: é a melhor forma de aprender os timbres.')]),

    Li('teo-2-7', 2, 'Solfejo: ler e cantar com os nomes das notas', 12, 'Dó, Ré, Mi cantados', 'Cantar uma melodia simples dizendo o nome das notas e mantendo o ritmo.', [
      P('<b>Solfejar</b> é cantar uma melodia dizendo o nome de cada nota (Dó, Ré, Mi...), respeitando altura e ritmo. É o melhor treino para ler música e para afinar o ouvido. Em Portugal usa-se o <b>Dó fixo</b>: Dó é sempre a nota Dó, seja qual for a tonalidade.'),
      S(['Canta a escala de Dó maior, de Dó a Dó, dizendo o nome de cada nota, num andamento lento.', 'Lê a melodia abaixo em voz alta, dizendo só o ritmo ("ta ta ta ta").', 'Agora solfeja: diz o nome das notas mantendo o ritmo. Confirma ao piano ou ao teu instrumento.']),
      A('Para solfejar', 'C', 'C D E C | E F G2 | G A G F | E C C2 |]', 'Diz as notas com o ritmo certo: Dó Ré Mi Dó...'),
      L(['Primeiro o ritmo, depois as notas.', 'Canta devagar, com pulso estável.', 'Se errares uma nota, volta a ouvir a anterior.']),
      Q('O que é solfejar?', ['Tocar sem olhar', 'Cantar dizendo o nome das notas', 'Escrever notas'], 1, 'Solfejo é cantar com os nomes das notas.'),
      Q('No Dó fixo, a nota Dó…', ['Muda com a tonalidade', 'É sempre a mesma nota', 'Não existe'], 1, 'Dó fixo: Dó é sempre Dó.'),
      D('Solfeja cinco minutos por dia: o ouvido melhora muito depressa.')]),

    Li('teo-3-6', 3, 'Termos de expressão: o vocabulário italiano', 12, 'Andamento, dinâmica e carácter', 'Conhecer e usar os termos italianos mais comuns nas partituras.', [
      P('Quase toda a música escrita usa palavras <b>italianas</b> para indicar andamento, dinâmica e carácter. Aprender as principais é como aprender os sinais de trânsito da música.'),
      L(['<b>Andamento</b> (velocidade): Largo (muito lento), Adagio (lento), Andante (a andar), Moderato (moderado), Allegro (vivo), Presto (muito rápido).', '<b>Dinâmica</b> (intensidade): pp (muito suave), p (suave), mp, mf, f (forte), ff (muito forte); crescendo (mais forte), diminuendo (mais suave).', '<b>Carácter</b>: dolce (doce), cantabile (a cantar), espressivo, maestoso (majestoso), con brio (com brilho).', '<b>Mudanças</b>: ritardando (abrandar), accelerando (acelerar), a tempo (volta ao andamento).']),
      S(['Escolhe uma partitura e sublinha os termos que aparecem.', 'Procura o significado de cada um e toca a passagem respeitando-o.', 'Cria um pequeno "dicionário" com os cinco termos que mais aparecem.']),
      Q('O que quer dizer "Allegro"?', ['Lento', 'Vivo', 'Suave'], 1, 'Allegro é um andamento vivo e animado.'),
      Q('O que significa "ritardando"?', ['Acelerar', 'Abrandar', 'Mais forte'], 1, 'Ritardando abranda o andamento.'),
      D('Usa o Dicionário do Saxovyon (Aprender → Dicionário) sempre que encontrares uma palavra nova.')]),

    Li('teo-3-7', 3, 'História da música I: da Idade Média ao Barroco', 14, 'Mil anos em poucos passos', 'Conhecer as três primeiras grandes épocas da música ocidental e alguns nomes a ouvir.', [
      P('A música ocidental escrita tem mais de mil anos. Conhecer as épocas ajuda a perceber porque cada música soa como soa.'),
      L(['<b>Idade Média</b> (c. 500–1400): canto gregoriano, melodias sem acompanhamento. Por volta do ano 1000, Guido d\'Arezzo propôs as linhas e os nomes das notas.', '<b>Renascimento</b> (c. 1400–1600): música coral em várias vozes (Josquin des Prez, Palestrina).', '<b>Barroco</b> (c. 1600–1750): ópera, concerto, baixo contínuo. Monteverdi, Vivaldi, Bach e Handel.']),
      S(['Ouve um exemplo de cada época (um canto gregoriano, uma peça coral renascentista, um concerto de Vivaldi).', 'Repara no que muda: de uma só voz a várias, e depois a música instrumental.', 'Escolhe um compositor e lê dois parágrafos sobre a sua vida.']),
      Q('Quem foi um compositor do Barroco?', ['Bach', 'Chopin', 'Debussy'], 0, 'Johann Sebastian Bach (1685–1750) é o grande nome do Barroco.'),
      Q('Qual é a música característica da Idade Média?', ['Canto gregoriano', 'Sinfonia', 'Jazz'], 0, 'O canto gregoriano é uma melodia sem acompanhamento.'),
      D('Faz uma linha do tempo no caderno com os compositores que vais descobrindo.')]),

    Li('teo-4-6', 4, 'História da música II: do Classicismo ao século XX', 14, 'Quatro épocas, vozes diferentes', 'Conhecer o Classicismo, o Romantismo e o século XX e alguns nomes a ouvir.', [
      P('Depois do Barroco, a música muda de carácter. As épocas seguintes mostram como cada geração procurou algo novo.'),
      L(['<b>Classicismo</b> (c. 1750–1820): equilíbrio e clareza. Haydn, Mozart e Beethoven.', '<b>Romantismo</b> (séc. XIX): emoção e liberdade. Schubert, Chopin, Liszt, Wagner, Brahms, Tchaikovsky.', '<b>Século XX</b>: Debussy, Stravinsky, Schoenberg, Bartók, e o nascimento do jazz.', '<b>Hoje</b>: música de concerto, cinema, jazz, música popular e eletrónica coexistem.']),
      S(['Ouve uma obra de cada época e repara no carácter: equilibrado, emotivo, inovador.', 'Procura um compositor português: por exemplo, João Domingos Bomtempo (1771–1842).', 'Escolhe uma peça para o teu instrumento de cada época e toca uma passagem.']),
      Q('Quem é um compositor do Classicismo?', ['Mozart', 'Vivaldi', 'Stravinsky'], 0, 'Mozart (1756–1791) é um dos grandes nomes do Classicismo.'),
      Q('O que caracteriza o Romantismo?', ['Emoção e liberdade', 'Só música religiosa', 'Música sem som'], 0, 'O Romantismo dá primazia à emoção e à expressão pessoal.'),
      D('Ouve uma obra nova por semana, de épocas diferentes.')]),

    Li('teo-4-7', 4, 'Ouvir música com atenção', 12, 'Escutar uma obra de ponta a ponta', 'Aprender a ouvir uma obra, reconhecendo tema, instrumentos e forma.', [
      P('Ouvir com atenção é diferente de ter música ao fundo. É uma <b>competência</b> que se treina: perceber o tema, quem toca o quê, e como a música se organiza.'),
      S(['Escolhe uma obra de cerca de cinco minutos e ouve-a sem fazer mais nada.', 'Na primeira audição, identifica o tema principal e canta-o ao fim.', 'Na segunda, repara nos instrumentos: quem toca o tema, quem acompanha?', 'Na terceira, nota a forma: onde o tema volta? Onde muda de carácter?']),
      L(['Ouve com bons auscultadores ou colunas.', 'Escreve três coisas que reparaste.', 'Volta à mesma obra dias depois: vais ouvir coisas novas.']),
      Q('Como se treina a escuta?', ['Ouvindo música ao fundo', 'Ouvindo sem fazer mais nada e voltando à obra', 'Só lendo sobre a música'], 1, 'A escuta ativa treina-se com atenção e repetição.'),
      Q('O que é um tema?', ['A melodia principal da obra', 'O nome do compositor', 'O andamento'], 0, 'É a ideia melódica principal.'),
      D('Faz um diário de escuta: uma obra por semana, com três notas.')]),

    Li('teo-5-5', 5, 'Compor uma melodia de oito compassos', 16, 'Pergunta e resposta', 'Escrever uma pequena melodia com início, meio e fim.', [
      P('Compor não é um dom: é um <b>ofício</b> que se aprende. Uma boa melodia tem uma estrutura clara. A forma mais simples é a de <b>pergunta e resposta</b>: quatro compassos que "perguntam" e quatro que "respondem", terminando na tónica.'),
      S(['Escolhe uma tonalidade (por exemplo, Dó maior) e um compasso (4/4).', 'Escreve os quatro primeiros compassos: começa na tónica e termina numa nota que "pede mais" (por exemplo, Mi ou Sol).', 'Escreve os quatro seguintes, parecidos com os primeiros, mas a terminar na tónica, num ponto de repouso.', 'Toca, canta e ajusta o que não soar bem. Troca uma nota de cada vez.']),
      A('Pergunta e resposta', 'C', 'C E G E | D F E2 | C E G E | D G, C2 |]', 'Quatro compassos de pergunta (acaba em Mi) e quatro de resposta (acaba em Dó).'),
      L(['Começa com um motivo curto (duas ou três notas) e repete-o variando.', 'Mistura saltos e notas seguidas.', 'Termina sempre numa nota estável (tónica).']),
      Q('Uma melodia de pergunta e resposta termina…', ['Sempre em suspenso', 'A pergunta em suspenso, a resposta na tónica', 'Sem nota'], 1, 'A pergunta suspende; a resposta repousa na tónica.'),
      Q('Qual é a melhor forma de começar uma melodia?', ['Com um motivo curto', 'Com dez notas diferentes', 'Sem ritmo'], 0, 'Um motivo curto dá identidade à melodia.'),
      D('Compõe uma melodia por semana. Depois de dez, escolhe a melhor e desenvolve-a.')]),

    Li('teo-5-6', 5, 'Caminhos na música: escolas, exames e profissão', 12, 'Que opções existem', 'Conhecer os caminhos de formação e as profissões ligadas à música.', [
      P('Para quem quer ir mais longe, há vários caminhos: <b>aulas particulares</b>, <b>escolas de música</b> e <b>conservatórios</b>, com cursos básicos, secundários e superiores. Depois do ensino superior há mestrados e doutoramentos.'),
      L(['<b>Intérprete</b>: tocar em orquestras, bandas, grupos de câmara ou a solo.', '<b>Professor</b>: ensinar em escolas ou em aulas particulares.', '<b>Compositor, arranjador, produtor</b>: criar música para concerto, cinema, teatro ou jogos.', '<b>Outras</b>: musicoterapia, luthier, técnico de som, crítico ou investigador.']),
      S(['Escreve o que gostarias de fazer com a música daqui a cinco anos.', 'Procura uma escola de música ou conservatório perto de ti e vê o que oferece.', 'Fala com um professor ou músico sobre como chegou onde está.']),
      Q('Que profissão trabalha na criação de instrumentos?', ['Luthier', 'Maestro', 'Crítico'], 0, 'O luthier constrói e repara instrumentos de cordas.'),
      Q('Um conservatório é…', ['Uma escola de música com vários níveis', 'Uma sala de concertos', 'Um instrumento'], 0, 'É uma escola de formação musical.'),
      D('Não precisas de decidir tudo agora: muitos músicos mudam de caminho ao longo da vida.')])
  ];
  var par = [
    Li('ler-1-7', 1, 'Ler ritmos: exercícios de leitura', 12, 'Só ritmo, sem notas', 'Ler e bater ritmos simples sem se preocupar com a altura das notas.', [
      P('Ler <b>ritmo</b> é um treino à parte: usamos uma só nota, para olhar apenas para as figuras e para os silêncios. Quem lê bem o ritmo toca bem em qualquer instrumento.'),
      S(['Lê o primeiro exemplo em voz alta dizendo "ta" em cada nota e deixando passar o tempo nas pausas.', 'Bate o pulso com o pé e as notas com a mão.', 'Repete os exemplos seguintes, cada vez mais depressa.']),
      A('Ritmo 1: quatro semínimas', 'C', 'B B B B | B2 B2 |]', 'Semínimas e mínimas. Conta 1 2 3 4.'),
      A('Ritmo 2: colcheias e ponto', 'C', 'B/B/ B/B/ B2 | B3/2 B/ B2 |]', 'Colcheias e ritmo pontuado.'),
      A('Ritmo 3: com pausas', 'C', 'B2 z B | z B B2 |]', 'As pausas contam como silêncio com a mesma duração.'),
      Q('O que se treina ao ler só o ritmo?', ['A altura das notas', 'As figuras e as pausas', 'A tonalidade'], 1, 'Só se olha para a duração das figuras e dos silêncios.'),
      Q('Uma pausa de semínima dura…', ['Um tempo de silêncio', 'Dois tempos', 'Meio tempo'], 0, 'Uma pausa de semínima vale um tempo.'),
      D('Bate o pulso com o pé e o ritmo com a mão, a olhar só para a partitura.')]),

    Li('ler-2-7', 2, 'Ler uma partitura de piano: duas pautas', 12, 'Mão direita e mão esquerda', 'Ler uma partitura com duas pautas ligadas por uma chave.', [
      P('As partituras de piano têm <b>duas pautas</b> ligadas por uma chaveta (ou acolada). A de cima, em clave de Sol, é normalmente para a <b>mão direita</b>; a de baixo, em clave de Fá, para a <b>mão esquerda</b>. As notas que ficam na mesma vertical tocam-se ao mesmo tempo.'),
      S(['Olha para a partitura e identifica as duas claves e os dois compassos iguais.', 'Lê só a pauta de cima, nota a nota, e toca ou diz o nome das notas.', 'Lê só a pauta de baixo. Repara que as notas graves usam a clave de Fá.', 'Junta as duas, devagar, a olhar para o grupo vertical de notas.']),
      L(['Linha de cima: mão direita (normalmente).', 'Linha de baixo: mão esquerda (normalmente).', 'As duas leem-se ao mesmo tempo, de cima para baixo e da esquerda para a direita.']),
      Q('Qual clave costuma ter a pauta de cima nas partituras de piano?', ['Clave de Fá', 'Clave de Sol', 'Clave de Dó'], 1, 'A mão direita lê normalmente em clave de Sol.'),
      Q('Notas na mesma vertical tocam-se…', ['Ao mesmo tempo', 'Uma depois da outra', 'Nunca'], 0, 'Notas alinhadas na vertical soam em simultâneo.'),
      D('Lê primeiro as duas pautas só com os olhos, sem tocar.')]),

    Li('ler-3-5', 3, 'Ler uma lead sheet: melodia, cifras e forma', 12, 'Repetições, D.C., D.S. e coda', 'Ler uma lead sheet e seguir as repetições e os saltos da forma.', [
      P('Uma <b>lead sheet</b> traz só a melodia e as cifras dos acordes. A estrutura da música (a <b>forma</b>) é indicada com sinais de repetição e de salto, que tens de seguir como num mapa.'),
      L(['<b>Ritornelo</b> (dois pontos): repete a secção.', '<b>1.ª e 2.ª casa</b>: na repetição, toca a 2.ª casa em vez da 1.ª.', '<b>D.C.</b> (<i>da capo</i>): volta ao início. <b>D.S.</b> (<i>dal segno</i>): volta ao sinal.', '<b>Coda</b>: secção final, a que se salta após "al coda".']),
      S(['Lê a cifra e a melodia em silêncio. Segue com o dedo a ordem dos compassos.', 'Escreve a ordem completa (por exemplo: A, A, B, A, coda).', 'Toca seguindo essa ordem, sem te perderes nos saltos.']),
      Q('O que significa D.C.?', ['Volta ao início', 'Termina', 'Toca mais forte'], 0, '"Da capo" significa voltar ao princípio.'),
      Q('Uma lead sheet traz…', ['Só melodia e cifras', 'A partitura completa de orquestra', 'Só o texto'], 0, 'É um resumo: melodia mais cifras.'),
      D('Antes de tocar, escreve a ordem dos compassos num papel.')]),

    Li('ler-4-3', 4, 'Ler uma partitura de orquestra', 14, 'Muitas pautas, um só olhar', 'Perceber como se organiza uma partitura de orquestra e seguir uma linha.', [
      P('Numa <b>partitura de orquestra</b> (a "grade") cada instrumento tem a sua pauta, e todas estão alinhadas na vertical: o que está alinhado toca ao mesmo tempo. O maestro lê-a toda ao mesmo tempo.'),
      L(['A ordem das famílias, de cima para baixo: <b>madeiras</b>, <b>metais</b>, <b>percussão</b>, <b>cordas</b>.', 'Os instrumentos transpositores (clarinete em Si♭, trompa em Fá, saxofone) estão escritos para a sua nota escrita, não para o som real.', 'As barras de compasso atravessam as pautas de cada família.']),
      S(['Abre uma grade de uma obra que conheças (muitas estão na internet em IMSLP, de domínio público).', 'Escolhe uma só pauta (por exemplo, a do primeiro violino) e segue-a do princípio ao fim.', 'Ouve a gravação enquanto segues a linha com o dedo.', 'Procura em que compassos a tua família de instrumentos toca o tema.']),
      Q('Qual família costuma ficar no topo da grade?', ['Madeiras', 'Cordas', 'Percussão'], 0, 'As madeiras são normalmente as primeiras pautas.'),
      Q('Numa grade, notas alinhadas na vertical…', ['Tocam ao mesmo tempo', 'Tocam uma depois da outra', 'Não são tocadas'], 0, 'O alinhamento vertical mostra o que soa em simultâneo.'),
      D('Começa por seguir uma só linha, depois duas, e vai aumentando.')])
  ];
  teo.forEach(function (l) { if (!C.teoria.some(function (x) { return x.id === l.id; })) C.teoria.push(l); });
  par.forEach(function (l) { if (!C.partituras.some(function (x) { return x.id === l.id; })) C.partituras.push(l); });
})();

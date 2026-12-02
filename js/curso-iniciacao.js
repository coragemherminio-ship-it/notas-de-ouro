/* Aulas de iniciação extra: passos pequenos para quem nunca tocou. */
(function () {
  'use strict';
  var C = window.CURSO || {};
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function V() { return { t: 'virtual' }; }
  function A(titulo, tom, corpo, leg, un, tempo) { return { t: 'abc', s: { titulo: titulo, tom: tom, compasso: '4/4', unidade: un || '1/4', tempo: tempo || 60, corpo: corpo }, leg: leg }; }
  function Li(id, titulo, min, sub, obj, corpo) { return { id: id, nivel: 0, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }
  function poe(k, lic) {
    var a = C[k]; if (!a) return;
    lic.forEach(function (l) {
      if (a.some(function (x) { return x.id === l.id; })) return;
      var u = -1; a.forEach(function (x, i) { if (x.nivel === 0) u = i; });
      a.splice(u + 1, 0, l);
    });
  }

  poe('violino', [
    Li('vio-0-3', 'As quatro cordas e os seus nomes', 6, 'Sol, Ré, Lá, Mi', 'Saber o nome de cada corda e ouvir a diferença entre elas.', [
      P('O violino tem <b>quatro cordas</b>. Da mais grossa (grave) à mais fina (aguda) chamam-se <b>Sol, Ré, Lá e Mi</b>. Tocadas "ao ar", isto é, sem pôr nenhum dedo, dão estas quatro notas.'),
      V(),
      P('Toca em cada corda do violino virtual e ouve: quanto mais fina, mais aguda a nota. As quatro cordas soltas estão afinadas de quinta em quinta.'),
      A('As quatro cordas ao ar', 'C', 'G,4 | D4 | A4 | e4 |]', 'Sol, Ré, Lá e Mi, uma de cada vez.', '1/4', 60),
      L(['Corda Sol: a mais grossa e mais grave.', 'Corda Mi: a mais fina e mais aguda.', 'Para te lembrares da ordem: <b>Sol-Ré-Lá-Mi</b>, do grave ao agudo.']),
      Q('Qual é a corda mais aguda do violino?', ['Sol', 'Lá', 'Mi'], 2, 'A corda Mi é a mais fina e a mais aguda.'),
      D('Diz os nomes das cordas em voz alta, da grave à aguda, três vezes. Em dois minutos já os sabes.')]),
    Li('vio-0-4', 'Os dedos têm números', 5, '1, 2, 3 e 4', 'Saber como se numeram os dedos da mão esquerda e o que significa "dedo 1".', [
      P('Em música escrevem-se números por cima das notas para dizer <b>que dedo usar</b>. Na mão esquerda do violino o <b>1</b> é o indicador, o <b>2</b> o médio, o <b>3</b> o anelar e o <b>4</b> o mindinho. O polegar não tem número: apoia-se atrás do braço.'),
      P('No violino virtual, por baixo de cada ponto vês o dedo: "ar" é corda solta, "1" é o indicador, e assim por diante.'),
      V(),
      Q('No violino, que dedo é o número 3?', ['O médio', 'O anelar', 'O mindinho'], 1, 'Indicador 1, médio 2, anelar 3, mindinho 4.'),
      D('Mostra a mão esquerda à frente dos olhos e vai dizendo "1, 2, 3, 4" a mexer cada dedo.')])
  ]);

  poe('saxofone', [
    Li('sax-0-3', 'O sopro: soprar sem instrumento', 6, 'Respirar fundo e soprar devagar', 'Treinar a respiração antes de pegar no saxofone.', [
      P('Tudo no saxofone começa no <b>ar</b>. Antes de tocares, treina sem o instrumento. Em pé, com as costas direitas, inspira devagar pelo nariz e pela boca, deixando a barriga encher um pouco, sem levantar os ombros.'),
      L(['Inspira em 4 tempos.', 'Expira devagar, como se soprasses numa vela sem a apagar, em 8 tempos.', 'Repete 5 vezes, com descanso.']),
      P('Se ficares tonto, pára e respira normalmente: é sinal de ter feito muito esforço. Treina um pouco de cada vez.'),
      Q('Onde começa o som do saxofone?', ['No ar que sopras', 'Só nos dedos', 'Só na palheta, sem ar'], 0, 'Sem ar contínuo e controlado o saxofone não soa.'),
      D('Faz este exercício 2 minutos por dia durante uma semana: vais notar que o ar dura mais.')]),
    Li('sax-0-4', 'Os dedos que tapam as chaves', 6, 'Mão esquerda em cima, mão direita em baixo', 'Perceber como os dedos mudam a nota e experimentar as três primeiras.', [
      P('No saxofone as notas mudam ao <b>tapar chaves</b> com os dedos. Quanto mais chaves tapadas, mais longo é o tubo e mais <b>grave</b> é a nota. A mão esquerda fica em cima e a direita em baixo; o polegar esquerdo também tem a chave da oitava.'),
      V(),
      P('Experimenta no saxofone virtual: tapa só o dedo 1 da mão esquerda (dá <b>Si</b>); acrescenta o 2 (dá <b>Lá</b>); acrescenta o 3 (dá <b>Sol</b>). Cada dedo a mais, uma nota mais grave.'),
      A('Si, Lá, Sol', 'C', 'B4 | A4 | G4 | A4 |]', 'As três primeiras notas do saxofone.', '1/4', 60),
      Q('Quando tapas mais chaves, a nota fica…', ['Mais aguda', 'Mais grave', 'Igual'], 1, 'Mais chaves tapadas é um tubo mais longo, por isso o som é mais grave.')]),
  ]);

  poe('piano', [
    Li('pia-0-3', 'Encontrar o Dó no teclado', 6, 'Grupos de 2 e de 3 teclas pretas', 'Descobrir onde está o Dó e orientar-te no teclado.', [
      P('O teclado repete o mesmo desenho: grupos de <b>2 teclas pretas</b> e grupos de <b>3 teclas pretas</b>, uma e outra vez. Isso serve para te orientares sem pensar.'),
      L(['O <b>Dó</b> é a tecla branca logo à esquerda de cada grupo de 2 teclas pretas.', 'O <b>Fá</b> é a tecla branca logo à esquerda de cada grupo de 3.', 'Depois do Dó seguem Ré, Mi, Fá, Sol, Lá, Si e volta o Dó.']),
      V(),
      P('Toca no piano virtual: procura um grupo de duas teclas pretas e toca a branca à esquerda dele. Ouve: é o Dó. Procura outro Dó mais agudo.'),
      Q('Onde fica o Dó?', ['À esquerda de um grupo de 2 teclas pretas', 'À esquerda de um grupo de 3 teclas pretas', 'Entre duas teclas pretas'], 0, 'O Dó está logo à esquerda do grupo de duas teclas pretas.'),
      D('O Dó mais perto do meio do teclado chama-se Dó central. É daí que começa quase tudo.')]),
    Li('pia-0-4', 'Os dedos têm números', 5, '1 a 5, em cada mão', 'Saber a numeração dos dedos das duas mãos.', [
      P('No piano usam-se os <b>cinco dedos de cada mão</b>, numerados do polegar ao mindinho: <b>1 polegar, 2 indicador, 3 médio, 4 anelar, 5 mindinho</b>. Nas duas mãos é a mesma numeração.'),
      P('Os números escrevem-se por cima ou por baixo das notas e dizem que dedo usar. Mantém a mão redondinha, como se segurasses uma bola pequena, com os dedos curvos.'),
      A('Cinco dedos, cinco notas', 'C', 'C D E F | G F E D | C4 |]', 'Mão direita: dedos 1-2-3-4-5 e a voltar.', '1/4', 70),
      Q('Qual é o dedo número 1?', ['O polegar', 'O indicador', 'O mindinho'], 0, 'No piano o polegar é o dedo 1 nas duas mãos.')])
  ]);

  poe('viola', [
    Li('via-0-3', 'Os trastes e os números dos dedos', 6, 'Cada traste sobe meio-tom', 'Perceber o que são trastes e como se numeram os dedos da mão esquerda.', [
      P('O braço da viola tem barrinhas de metal: são os <b>trastes</b>. Ao carregar a corda <b>logo antes</b> de um traste, a nota sobe <b>meio-tom</b> por cada traste. Corda ao ar é a nota sem dedo.'),
      P('Na mão esquerda numeram-se os dedos: <b>1 indicador, 2 médio, 3 anelar, 4 mindinho</b>. O polegar fica atrás do braço, sem o apertar.'),
      V(),
      P('No braço virtual, os números por baixo mostram os trastes (1.º, 2.º, 3.º…). Toca num ponto de cada traste de uma corda e ouve a nota a subir aos poucos.'),
      Q('O que acontece ao carregar um traste mais acima?', ['A nota sobe meio-tom por traste', 'A nota desce', 'Nada muda'], 0, 'Cada traste acima sobe a nota meio-tom.'),
      D('Carrega sempre perto do traste (logo antes dele), sem apertar a corda em cima do metal.')]),
    Li('via-0-4', 'Ouvir as seis cordas ao ar', 5, 'Mi, Lá, Ré, Sol, Si, Mi', 'Conhecer as seis cordas soltas e o som de cada uma.', [
      P('A viola clássica tem <b>seis cordas</b>. Da mais grossa (grave) à mais fina (aguda): <b>Mi, Lá, Ré, Sol, Si, Mi</b>. Para decorar: "Mi Lá Ré Sol Si Mi".'),
      V(),
      P('Carrega em "Tocar as 6 cordas ao ar" na viola virtual e ouve-as uma a uma, da grave à aguda. Depois toca cada uma sozinha.'),
      A('As cordas ao ar', 'C', 'E,4 | A,4 | D4 | G4 |]', 'As quatro primeiras cordas soltas, em notas escritas (soam uma oitava abaixo).', '1/4', 60),
      Q('Quantas cordas tem a viola clássica?', ['Quatro', 'Seis', 'Doze'], 1, 'A viola clássica tem seis cordas.')])
  ]);

  /* leitura: comum a todos */
  poe('partituras', [
    Li('ler-0-4', 'Como estudar música: pouco e todos os dias', 5, 'O hábito vale mais do que o tempo', 'Começar com um hábito de estudo que funciona.', [
      P('Quem começa pensa que é preciso estudar horas. Não é. <b>Dez a quinze minutos todos os dias</b> rendem mais do que duas horas ao fim de semana, porque o corpo e o ouvido aprendem por repetição.'),
      L(['Escolhe uma hora fixa, de preferência sempre a mesma.', 'Começa devagar: depressa só vem depois de estar certo.', 'Repete pouco material muitas vezes, em vez de tocar tudo uma vez.', 'Acaba sempre com algo que corre bem: fica a vontade de voltar.']),
      Q('O que rende mais a quem começa?', ['10 a 15 minutos todos os dias', '2 horas só ao domingo', 'Estudar só quando apetece'], 0, 'A regularidade é o que fixa a aprendizagem.'),
      D('Marca no calendário o teu horário de estudo desta semana. Se falhares um dia, não desistas: continua no seguinte.')])
  ]);

  /* Plano dos primeiros 30 dias para os outros instrumentos (o do violino está em "Prática e conselhos"). */
  function S(x) { return { t: 'passos', x: x }; }
  function K(a, x) { return { t: 'link', a: a, x: x }; }
  function plano(k, id, passos, links, q) {
    var a = C[k]; if (!a || a.some(function (x) { return x.id === id; })) return;
    var corpo = [S(passos)].concat(links.map(function (l) { return K('#lesson/' + l[0], l[1]); }));
    corpo.push(Q(q[0], q[1], q[2], q[3]));
    corpo.push(D('Cada pessoa tem o seu ritmo. Se precisares de mais tempo numa semana, repete-a. Não há pressa. O Percurso (em Aprender) já põe todas as aulas por ordem.'));
    corpo.push(K('#percurso', 'Abrir o percurso completo'));
    a.push({ id: id, nivel: 6, titulo: 'Plano dos primeiros 30 dias', min: 5, sub: 'Semana a semana', obj: 'Saber o que fazer em cada semana.', corpo: corpo });
  }
  plano('saxofone', 'sax-p-10', [
    '<b>Semana 1</b>: montar o saxofone, postura e respiração, embocadura e o primeiro som.',
    '<b>Semana 2</b>: as primeiras notas, Si, Lá e Sol, e tons longos.',
    '<b>Semana 3</b>: Fá, Mi e Ré, e a articulação com a língua.',
    '<b>Semana 4</b>: Dó e a escala de Dó maior, devagar, e uma peça curta completa.'
  ], [['sax-p-1', 'Montar o saxofone passo a passo'], ['sax-1-4', 'Embocadura e o primeiro som'], ['sax-1-5', 'As primeiras notas: Si, Lá e Sol'], ['sax-1-6', 'Fá, Mi e Ré']],
  ['Que notas se aprendem na semana 2?', ['Si, Lá e Sol', 'Fá, Mi e Ré', 'Só Dó'], 0, 'A semana 2 é de Si, Lá e Sol. Fá, Mi e Ré vêm na semana 3.']);
  plano('piano', 'pia-6-6', [
    '<b>Semana 1</b>: postura, encontrar o Dó e a posição de Dó com a mão direita (cinco notas).',
    '<b>Semana 2</b>: a mão esquerda (clave de Fá) e as duas mãos juntas.',
    '<b>Semana 3</b>: tons e meios-tons, e a escala de Dó maior devagar.',
    '<b>Semana 4</b>: a escala de Dó maior com as duas mãos e o tema da Ode à Alegria.'
  ], [['pia-1-3', 'Postura, mãos e dedos'], ['pia-1-6', 'Mão direita: a posição de Dó'], ['pia-1-7', 'Mão esquerda: clave de Fá'], ['pia-1-10', 'A escala de Dó maior']],
  ['Em que semana começas a mão esquerda?', ['Semana 1', 'Semana 2', 'Semana 4'], 1, 'A mão esquerda e as duas mãos juntas são da semana 2.']);
  plano('viola', 'via-6-5', [
    '<b>Semana 1</b>: as partes da viola, a postura, as seis cordas ao ar e afinar.',
    '<b>Semana 2</b>: a mão direita (polegar, i, m, a), os trastes e as primeiras notas Mi, Fá e Sol na 1.ª corda.',
    '<b>Semana 3</b>: notas na 2.ª e na 3.ª corda e a primeira melodia.',
    '<b>Semana 4</b>: os acordes de Mi menor e Lá menor e mudar de um para o outro sem parar.'
  ], [['via-1-2', 'Postura: como segurar a viola'], ['via-1-4', 'Afinar a viola'], ['via-1-8', 'Primeiras notas: Mi, Fá, Sol'], ['via-1-11', 'Os primeiros acordes: Mi menor e Lá menor']],
  ['Que acordes se aprendem na semana 4?', ['Mi menor e Lá menor', 'Dó e Sol', 'Só Mi menor'], 0, 'A semana 4 junta Mi menor e Lá menor, com mudança sem parar.']);
})();

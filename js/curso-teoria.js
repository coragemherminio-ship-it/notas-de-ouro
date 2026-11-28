/* Teoria musical: serve para o violino e para o saxofone. Níveis 1 e 2. */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
(function () {
  function A(tit, tom, comp, un, tempo, corpo, leg) {
    return { t: 'abc', s: { titulo: tit, tom: tom, compasso: comp, unidade: un, tempo: tempo, corpo: corpo }, leg: leg };
  }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  var T = window.CURSO.teoria;

  T.push({
    id: 'teo-1-1', nivel: 1, titulo: 'O que é a música', min: 6, sub: 'Pulsação, altura, duração e volume',
    obj: 'Perceber os quatro ingredientes da música antes de ver uma única nota escrita.',
    corpo: [
      P('A música é feita de <b>som e silêncio</b> organizados no tempo. Para a ler e tocar, só precisas de perceber quatro coisas:'),
      L(['<b>Pulsação</b>: as batidas regulares, como o coração ou o bater do pé. É o que sentes quando bates palmas a acompanhar uma canção.',
        '<b>Altura</b>: se o som é grave ou agudo. Um violino na corda Sol é grave; na corda Mi é agudo.',
        '<b>Duração</b>: quanto tempo dura cada som, se é longo ou curto.',
        '<b>Volume</b> (dinâmica): se toca baixinho ou forte.']),
      P('Há ainda o <b>timbre</b>: aquilo que faz o violino soar diferente do saxofone, mesmo tocando a mesma nota.'),
      P('Ouve estas oito notas a subir. Cada uma é mais aguda do que a anterior. Carrega em <b>Ouvir</b>:'),
      A('Oito notas a subir', 'C', '4/4', '1/4', 80, 'C D E F | G A B c |]', 'Oito notas a subir: a altura vai aumentando.'),
      P('Agora faz o teste da pulsação: abre o <b>Ritmo</b>, põe 70 batidas por minuto e bate palmas a cada clique durante um minuto, sem falhar. É o exercício mais importante para qualquer músico.'),
      { t: 'link', a: '#metro', x: 'Abrir o Ritmo' },
      Q('Uma nota aguda e outra grave diferem em…', ['Duração', 'Altura', 'Volume'], 1, 'A altura diz-nos se o som é grave ou agudo.'),
      Q('A pulsação é…', ['As batidas regulares da música', 'O nome das notas', 'Um tipo de instrumento'], 0, 'A pulsação é a batida constante que sentimos por baixo da música.'),
      D('Sentir a pulsação com o corpo (pé, palmas, balançar) ajuda muito mais do que só pensar nela.')
    ]
  });

  T.push({
    id: 'teo-1-2', nivel: 1, titulo: 'A pauta e a clave de Sol', min: 10, sub: 'Onde moram as notas',
    obj: 'Reconhecer as linhas e os espaços da pauta e ler as notas de Dó a Sol agudo.',
    corpo: [
      P('As notas escrevem-se numa <b>pauta</b>: cinco linhas e quatro espaços, que se contam <b>de baixo para cima</b>. No início da pauta fica a <b>clave de Sol</b>. Esse desenho em espiral enrola-se à volta da segunda linha e diz-nos que essa linha é a nota <b>Sol</b>.'),
      P('Quanto mais alta a nota na pauta, mais aguda ela soa. Estas são as notas das <b>cinco linhas</b>: Mi, Sol, Si, Ré, Fá.'),
      A('As linhas', 'C', '4/4', '1/4', 70, 'E2 G2 | B2 d2 | f4 |]', 'Linhas, de baixo para cima: Mi, Sol, Si, Ré, Fá.'),
      P('E estas são as notas dos <b>quatro espaços</b>: Fá, Lá, Dó, Mi. Repara que formam a palavra inglesa FACE.'),
      A('Os espaços', 'C', '4/4', '1/4', 70, 'F2 A2 | c2 e2 |]', 'Espaços, de baixo para cima: Fá, Lá, Dó, Mi.'),
      P('A nota <b>Dó central</b> fica numa linha pequenina abaixo da pauta (uma <b>linha suplementar</b>). A partir dela, as notas sobem pela ordem do alfabeto musical: Dó, Ré, Mi, Fá, Sol, Lá, Si, e voltam ao Dó (uma oitava acima).'),
      A('Do Dó central ao Sol agudo', 'C', '4/4', '1/4', 80, 'C D E F | G A B c | d e f g |]', 'Doze notas seguidas, sempre a subir.'),
      L(['Em Portugal usamos <b>Dó Ré Mi Fá Sol Lá Si</b>. Nos países de língua inglesa usam letras: C D E F G A B. Vais ver as duas nas partituras e nos livros.']),
      Q('As cinco linhas da pauta, de baixo para cima, são…', ['Mi Sol Si Ré Fá', 'Dó Ré Mi Fá Sol', 'Fá Lá Dó Mi Sol'], 0, 'Mi, Sol, Si, Ré, Fá. Uma frase para decorar: "Mi Sol Si Ré Fá".'),
      Q('Os quatro espaços, de baixo para cima, são…', ['Fá Lá Dó Mi', 'Ré Fá Lá Dó', 'Mi Sol Si Ré'], 0, 'Fá, Lá, Dó, Mi (FACE).'),
      D('Treina todos os dias no <b>Treino</b> (no separador Aprender). Em duas semanas lês as notas sem pensar.')
    ]
  });

  T.push({
    id: 'teo-1-3', nivel: 1, titulo: 'Duração das notas', min: 10, sub: 'Semibreve, mínima, semínima e colcheia',
    obj: 'Distinguir as figuras de nota e saber quantos tempos vale cada uma.',
    corpo: [
      P('A forma da nota diz quanto tempo ela dura. Pensa num bolo que se vai cortando ao meio:'),
      L(['<b>Semibreve</b>: nota redonda e vazia. Vale <b>4 tempos</b>.',
        '<b>Mínima</b>: vazia e com haste. Vale <b>2 tempos</b>.',
        '<b>Semínima</b>: cheia e com haste. Vale <b>1 tempo</b>.',
        '<b>Colcheia</b>: cheia, com haste e uma bandeirola (ou barra). Vale <b>meio tempo</b>.',
        '<b>Semicolcheia</b>: duas bandeirolas. Vale <b>um quarto de tempo</b>.']),
      A('Semibreve (4 tempos)', 'C', '4/4', '1/4', 70, 'C4 | C4 |]', 'Uma nota que dura 4 tempos. Conta: 1 – 2 – 3 – 4.'),
      A('Mínimas (2 tempos)', 'C', '4/4', '1/4', 70, 'C2 C2 | C2 C2 |]', 'Duas notas por compasso. Conta: 1 – 2 / 3 – 4.'),
      A('Semínimas (1 tempo)', 'C', '4/4', '1/4', 70, 'C C C C | C C C C |]', 'Uma nota em cada tempo. É a pulsação.'),
      A('Colcheias (meio tempo)', 'C', '4/4', '1/4', 70, 'C/C/C/C/ C/C/C/C/ | C C C C |]', 'Duas notas por tempo. Conta: 1 e 2 e 3 e 4 e.'),
      A('Semicolcheias (um quarto)', 'C', '4/4', '1/4', 60, 'C/4C/4C/4C/4 C/4C/4C/4C/4 C/4C/4C/4C/4 C/4C/4C/4C/4 | C4 |]', 'Quatro notas por tempo. Conta: 1 e-e-a 2 e-e-a…'),
      P('Experimenta bater palmas a cada exemplo com o Ritmo ligado. Quando conseguires acompanhar sem perder o tempo, passa à lição seguinte.'),
      Q('Quantos tempos vale uma mínima?', ['1', '2', '4'], 1, 'A mínima vale 2 tempos, metade de uma semibreve.'),
      Q('Quantas colcheias cabem num tempo?', ['2', '4', '1'], 0, 'Cada colcheia vale meio tempo, por isso cabem duas.'),
      D('Quando duas ou mais colcheias vêm seguidas, juntam-se por uma barra em vez de bandeirolas. Facilita a leitura.')
    ]
  });

  T.push({
    id: 'teo-1-4', nivel: 1, titulo: 'Compassos e barras', min: 10, sub: '4/4, 3/4 e 2/4',
    obj: 'Perceber o que é um compasso e ler a fórmula de compasso.',
    corpo: [
      P('As notas agrupam-se em <b>compassos</b>, separados por <b>barras de compasso</b> (traços verticais). Cada compasso tem o mesmo número de tempos. A <b>barra final</b> é uma linha fina seguida de uma linha grossa.'),
      P('No início da partitura há dois números empilhados, a <b>fórmula de compasso</b>. O de cima diz <b>quantos tempos</b> tem cada compasso. O de baixo diz <b>qual a figura</b> que vale um tempo (4 = semínima).'),
      L(['<b>4/4</b>: quatro semínimas por compasso. É o mais comum. Conta-se 1-2-3-4.',
        '<b>3/4</b>: três semínimas. É o compasso da valsa. Conta-se 1-2-3.',
        '<b>2/4</b>: duas semínimas. É o compasso da marcha. Conta-se 1-2.']),
      P('O primeiro tempo de cada compasso é o mais forte. Ouve a diferença:'),
      A('Compasso 4/4', 'C', '4/4', '1/4', 90, 'C E G E | C E G E | C4 |]', 'Quatro tempos. O primeiro soa um pouco mais forte.'),
      A('Compasso 3/4 (valsa)', 'C', '3/4', '1/4', 100, 'C E G | c G E | C3 |]', 'Três tempos: UM-dois-três, UM-dois-três.'),
      A('Compasso 2/4 (marcha)', 'C', '2/4', '1/4', 100, 'C G | E G | C2 |]', 'Dois tempos: UM-dois, UM-dois.'),
      Q('O que indica o número de cima na fórmula de compasso?', ['A velocidade', 'Quantos tempos tem cada compasso', 'A nota inicial'], 1, 'O número de cima diz quantos tempos há em cada compasso.'),
      Q('Quantas semínimas cabem num compasso de 3/4?', ['2', '3', '4'], 1, 'Três semínimas.'),
      D('Em cada partitura, olha primeiro para a fórmula de compasso e conta os tempos mentalmente antes de começares.')
    ]
  });

  T.push({
    id: 'teo-1-5', nivel: 1, titulo: 'Pausas', min: 8, sub: 'O silêncio também se escreve',
    obj: 'Reconhecer as pausas e contar o silêncio com rigor.',
    corpo: [
      P('Cada figura de nota tem uma <b>pausa</b> com a mesma duração. É um sinal de silêncio, e tem de ser contado com tanto cuidado como as notas.'),
      L(['<b>Pausa de semibreve</b>: retângulo pendurado na 4.ª linha. Vale 4 tempos (um compasso inteiro de 4/4).',
        '<b>Pausa de mínima</b>: retângulo pousado em cima da 3.ª linha. Vale 2 tempos.',
        '<b>Pausa de semínima</b>: um sinal em ziguezague. Vale 1 tempo.',
        '<b>Pausa de colcheia</b>: parece um 7 com uma pequena cabeça redonda. Vale meio tempo.']),
      P('Uma dica para não os confundir: a pausa de semibreve <i>pende</i> da linha (como um chapéu pendurado) e a de mínima <i>pousa</i> sobre a linha (como um chapéu na mesa).'),
      A('Notas e pausas', 'C', '4/4', '1/4', 80, 'C z E z | G2 z2 | c z z2 | z4 |]', 'Conta sempre, também no silêncio.'),
      A('Pausas de colcheia', 'C', '4/4', '1/4', 80, 'C/z/ E/z/ G/z/ c/z/ | C4 |]', 'A nota toca meio tempo e a pausa ocupa o outro meio.'),
      Q('Quantos tempos vale uma pausa de semínima?', ['1', '2', '4'], 0, 'Vale um tempo, como a nota semínima.'),
      Q('Num compasso de 4/4, a pausa que ocupa o compasso todo é…', ['Pausa de mínima', 'Pausa de semibreve', 'Pausa de colcheia'], 1, 'A pausa de semibreve ocupa um compasso inteiro (e em qualquer outro compasso também indica silêncio de compasso inteiro).'),
      D('Para os músicos, saber estar em silêncio na hora certa é tão difícil e tão importante como tocar.')
    ]
  });

  T.push({
    id: 'teo-1-6', nivel: 1, titulo: 'Tons, meios-tons e a escala de Dó maior', min: 12, sub: 'Sustenidos, bemóis e a primeira escala',
    obj: 'Perceber o que é um meio-tom, os acidentes e como se constrói a escala maior.',
    corpo: [
      P('A distância mais pequena entre duas notas na música ocidental é o <b>meio-tom</b>. Dois meios-tons formam um <b>tom</b>. Entre as notas naturais há tons, exceto em dois sítios: <b>Mi–Fá</b> e <b>Si–Dó</b>, onde só há meio-tom.'),
      P('Para subir ou descer meio-tom usamos os <b>acidentes</b>:'),
      L(['<b>Sustenido</b> (♯): sobe meio-tom. Fá♯ é meio-tom acima de Fá.',
        '<b>Bemol</b> (♭): desce meio-tom. Si♭ é meio-tom abaixo de Si.',
        '<b>Bequadro</b> (♮): cancela um sustenido ou bemol anterior.']),
      P('O acidente vale até ao fim do compasso onde aparece. No compasso seguinte, volta tudo ao normal.'),
      A('Meios-tons', 'C', '4/4', '1/4', 70, 'F ^F G _A | A _B B c |]', 'Fá, Fá♯, Sol, Lá♭, Lá, Si♭, Si, Dó: sempre meio-tom a subir.'),
      P('A <b>escala maior</b> tem sempre o mesmo desenho de tons (T) e meios-tons (S): <b>T T S T T T S</b>. Começando em Dó, não precisas de acidentes nenhuns, só das teclas brancas do piano:'),
      A('Escala de Dó maior', 'C', '4/4', '1/4', 80, 'C D E F | G A B c | c B A G | F E D C |]', 'A escala de Dó maior, a subir e a descer.'),
      Q('Entre quais notas naturais existe só meio-tom?', ['Dó–Ré e Ré–Mi', 'Mi–Fá e Si–Dó', 'Fá–Sol e Lá–Si'], 1, 'Mi–Fá e Si–Dó são os dois sítios onde só há meio-tom.'),
      Q('O sustenido (♯)…', ['desce meio-tom', 'sobe meio-tom', 'cancela outro acidente'], 1, 'O sustenido sobe meio-tom.'),
      Q('O desenho da escala maior é…', ['T T S T T T S', 'T S T T S T T', 'S T T T S T T'], 0, 'Tom, tom, meio-tom, tom, tom, tom, meio-tom.'),
      D('Toca esta escala de Dó maior com o teu instrumento mais tarde. Será a base de tudo o que vem a seguir.')
    ]
  });

  /* ---------- Nível 2 ---------- */
  T.push({
    id: 'teo-2-1', nivel: 2, titulo: 'Ponto de aumentação e ligadura', min: 10, sub: 'Notas mais longas',
    obj: 'Ler notas pontuadas e ligaduras e somar a duração de cada uma.',
    corpo: [
      P('O <b>ponto de aumentação</b>, colocado ao lado de uma nota, aumenta-lhe <b>metade da duração</b>:'),
      L(['Mínima pontuada = 2 + 1 = <b>3 tempos</b>.', 'Semínima pontuada = 1 + ½ = <b>1 tempo e meio</b>.', 'Colcheia pontuada = ½ + ¼ = <b>três quartos de tempo</b>.']),
      A('Mínimas pontuadas', 'C', '3/4', '1/4', 80, 'C3 | E3 | G3 |]', 'Uma mínima pontuada preenche um compasso de 3/4.'),
      A('Semínima pontuada + colcheia', 'C', '4/4', '1/4', 80, 'C3/2 D/ E3/2 F/ | G3/2 F/ E2 | D3/2 E/ C2 |]', 'O ritmo "longa-curta": 1 tempo e meio + meio tempo.'),
      P('A <b>ligadura de prolongamento</b> junta duas notas <b>iguais</b> e toca-se como uma só nota longa (soma das durações). Serve para prolongar uma nota por cima da barra de compasso.'),
      A('Ligadura de prolongamento', 'C', '4/4', '1/4', 70, 'C2 E G- | G2 E C |]', 'O Sol do fim do primeiro compasso prolonga-se pelo seguinte: dura 3 tempos.'),
      P('A <b>ligadura de expressão</b> junta notas <b>diferentes</b>. Significa tocar tudo ligado, sem separar. No violino é tudo na mesma arcada; no saxofone é um só sopro, sem articular cada nota.'),
      A('Ligadura de expressão', 'C', '4/4', '1/4', 80, '(C D E F) | (G F E D) | (C E G E) | C4 |]', 'Cada grupo ligado toca-se sem interrupção.'),
      Q('Quanto vale uma semínima pontuada?', ['1 tempo', '1 tempo e meio', '2 tempos'], 1, '1 + ½ = 1 tempo e meio.'),
      Q('A ligadura de prolongamento junta…', ['Notas diferentes', 'Duas notas iguais', 'Duas pausas'], 1, 'Só liga notas da mesma altura.'),
      D('Não confundas as duas ligaduras. Se as notas são iguais, toca uma só; se são diferentes, toca todas, mas ligadas.')
    ]
  });

  T.push({
    id: 'teo-2-2', nivel: 2, titulo: 'Compassos 6/8 e semicolcheias', min: 10, sub: 'Compasso binário, ternário e composto',
    obj: 'Reconhecer o compasso 6/8 e agrupar corretamente colcheias e semicolcheias.',
    corpo: [
      P('Em <b>6/8</b> há seis colcheias por compasso, mas sentimos <b>dois grandes tempos</b>, cada um com três colcheias: <b>UM</b>-dois-três <b>QUATRO</b>-cinco-seis. É um compasso <b>composto</b>, com ar de embalo ou barco a balançar.'),
      A('Compasso 6/8', 'C', '6/8', '1/8', 60, 'C E G c G E | C3 G3 | E G c e c G | C6 |]', 'Dois grupos de três colcheias em cada compasso.'),
      P('Em 4/4, as <b>semicolcheias</b> aparecem em grupos de quatro (um tempo). Um padrão muito comum é <b>colcheia + duas semicolcheias</b>:'),
      A('Colcheia e duas semicolcheias', 'C', '4/4', '1/4', 70, 'C/ D/4E/4 F/ G/4A/4 B/ c/4B/4 A/ G/4F/4 | E2 C2 |]', 'Ritmo "ta ti-ka": uma colcheia e duas semicolcheias.'),
      L(['<b>Binário</b>: 2 tempos (2/4, 6/8).', '<b>Ternário</b>: 3 tempos (3/4, 9/8).', '<b>Quaternário</b>: 4 tempos (4/4, 12/8).', 'Os que se dividem em três (6/8, 9/8, 12/8) chamam-se <b>compostos</b>.']),
      Q('Quantas colcheias tem um compasso 6/8?', ['3', '4', '6'], 2, 'Seis colcheias.'),
      Q('Em 6/8, quantos tempos fortes sentimos por compasso?', ['2', '3', '6'], 0, 'Sentimos dois grandes tempos, de três colcheias cada.'),
      D('Para sentir o 6/8, balança o corpo para a esquerda e para a direita, um balanço por cada grupo de três colcheias.')
    ]
  });

  T.push({
    id: 'teo-2-3', nivel: 2, titulo: 'Armação de clave: Sol, Ré e Fá maior', min: 12, sub: 'Os sustenidos e bemóis do início da pauta',
    obj: 'Ler a armação de clave e saber em que tom está uma música.',
    corpo: [
      P('Em vez de escrever o ♯ ou o ♭ de cada nota, a música coloca-os uma vez no início da pauta: é a <b>armação de clave</b>. Eles valem para <b>todas as notas com esse nome</b>, em qualquer oitava, até ao fim da peça.'),
      P('Cada armação corresponde a um <b>tom</b> (uma tonalidade maior e a sua relativa menor). Os primeiros tons que vais usar:'),
      L(['<b>Dó maior</b>: sem acidentes.', '<b>Sol maior</b>: 1 sustenido (Fá♯).', '<b>Ré maior</b>: 2 sustenidos (Fá♯ e Dó♯).', '<b>Fá maior</b>: 1 bemol (Si♭).']),
      A('Escala de Sol maior', 'G', '4/4', '1/4', 80, 'G A B c | d e f g | g f e d | c B A G |]', 'Um sustenido no início: Fá♯. O sétimo grau de Sol maior é Fá♯.'),
      A('Escala de Ré maior', 'D', '4/4', '1/4', 80, 'D E F G | A B c d | d c B A | G F E D |]', 'Dois sustenidos: Fá♯ e Dó♯. É a escala do violino por excelência.'),
      A('Escala de Fá maior', 'F', '4/4', '1/4', 80, 'F G A B | c d e f | f e d c | B A G F |]', 'Um bemol: Si♭.'),
      P('A <b>ordem dos sustenidos</b> é sempre: Fá, Dó, Sol, Ré, Lá, Mi, Si. A <b>ordem dos bemóis</b> é a inversa: Si, Mi, Lá, Ré, Sol, Dó, Fá. Truque para descobrir o tom com sustenidos: o <b>último sustenido</b> está meio-tom abaixo da tónica (a primeira nota da escala). Com 2 sustenidos (Fá♯, Dó♯): o último é Dó♯, logo o tom é Ré maior.'),
      Q('Uma armação com um sustenido (Fá♯) indica o tom de…', ['Fá maior', 'Sol maior', 'Ré maior'], 1, 'Um sustenido: Sol maior (ou Mi menor).'),
      Q('Qual é a armação de Fá maior?', ['Um bemol (Si♭)', 'Um sustenido (Fá♯)', 'Dois bemóis'], 0, 'Fá maior tem um bemol: Si♭.'),
      D('Violino: Ré maior e Sol maior são os tons mais naturais, porque aproveitam as cordas soltas. Saxofone: Fá, Si♭ e Dó são muito usados, mas lembra-te que o saxofone lê notas diferentes das que soam.')
    ]
  });

  T.push({
    id: 'teo-2-4', nivel: 2, titulo: 'Intervalos', min: 12, sub: 'A distância entre duas notas',
    obj: 'Medir e reconhecer os intervalos simples pelo nome e pelo som.',
    corpo: [
      P('Um <b>intervalo</b> é a distância entre duas notas. Conta-se incluindo as duas: de Dó a Mi são três notas (Dó, Ré, Mi), por isso é uma <b>terceira</b>.'),
      L(['2.ª (segunda): notas vizinhas, como Dó–Ré.', '3.ª: Dó–Mi.', '4.ª: Dó–Fá.', '5.ª: Dó–Sol.', '6.ª: Dó–Lá.', '7.ª: Dó–Si.', '8.ª (oitava): Dó–Dó. Soam "iguais", só que uma mais aguda.']),
      P('Ouve os intervalos a partir do Dó. Reconhece cada um pelo som: a 5.ª soa aberta e firme; a 3.ª soa doce; a 2.ª é um passinho.'),
      A('Intervalos a partir do Dó', 'C', '4/4', '1/4', 70, '[CD]2 [CE]2 | [CF]2 [CG]2 | [CA]2 [CB]2 | [Cc]4 |]', 'Segunda, terça, quarta, quinta, sexta, sétima e oitava (tocadas em simultâneo).'),
      P('Em melodia (uma nota depois da outra), tudo funciona da mesma maneira. Muitas canções começam com um intervalo característico, que ajuda a reconhecê-las:'),
      A('Quinta ascendente', 'C', '4/4', '1/4', 70, 'C G A2 | G4 |]', 'Do Dó ao Sol: uma 5.ª, como no início de "Brilha, brilha, estrelinha".'),
      Q('De Dó a Sol é uma…', ['Terceira', 'Quarta', 'Quinta'], 2, 'Dó, Ré, Mi, Fá, Sol: cinco notas, uma quinta.'),
      Q('O que é uma oitava?', ['Duas notas vizinhas', 'A distância entre uma nota e a mesma nota mais aguda', 'Oito notas tocadas juntas'], 1, 'É a distância entre uma nota e a seguinte com o mesmo nome.'),
      D('No violino, as cordas soltas estão afinadas em quintas (Sol–Ré, Ré–Lá, Lá–Mi). Por isso, quando duas cordas soltas soam juntas, ouves uma quinta limpa.')
    ]
  });

  T.push({
    id: 'teo-2-5', nivel: 2, titulo: 'Dinâmica e andamento', min: 8, sub: 'Forte, piano, rápido, lento',
    obj: 'Ler as indicações de volume e velocidade das partituras.',
    corpo: [
      P('As partituras dizem também <b>como</b> tocar. Muitos termos vêm do italiano:'),
      P('<b>Dinâmica</b> (volume):'),
      L(['<b>pp</b> pianíssimo: muito fraco.', '<b>p</b> piano: fraco.', '<b>mp</b> mezzo piano: meio fraco.', '<b>mf</b> mezzo forte: meio forte.', '<b>f</b> forte.', '<b>ff</b> fortíssimo: muito forte.', '<b>cresc.</b> (crescendo): aos poucos mais forte. <b>dim.</b> (diminuendo): aos poucos mais fraco.']),
      P('<b>Andamento</b> (velocidade), do mais lento para o mais rápido:'),
      L(['<b>Largo</b> e <b>Adagio</b>: muito lento (40 a 70 bpm).', '<b>Andante</b>: a andar (76 a 100).', '<b>Moderato</b>: moderado (100 a 120).', '<b>Allegro</b>: alegre e rápido (120 a 160).', '<b>Presto</b>: muito rápido (mais de 170).']),
      A('Dinâmica: do piano ao forte', 'C', '4/4', '1/4', 80, '!p! C D E F | !crescendo(! G A B c !crescendo)! | !f! c B A G | !diminuendo(! F E D !diminuendo)! !p! C |]', 'Começa fraco, cresce até ao forte e volta a diminuir.'),
      Q('O que significa "f" na partitura?', ['Fraco', 'Forte', 'Fino'], 1, 'f é forte.'),
      Q('Qual é o andamento mais rápido?', ['Adagio', 'Andante', 'Presto'], 2, 'Presto é muito rápido.'),
      D('Tocar com dinâmica é o que separa quem "toca as notas" de quem faz música. Começa já: pratica tudo também em piano e em forte.')
    ]
  });

  T.push({
    id: 'teo-2-6', nivel: 2, titulo: 'Repetições, anacruse e fermata', min: 10, sub: 'Os sinais para encurtar e orientar a leitura',
    obj: 'Seguir os sinais de repetição e perceber a anacruse.',
    corpo: [
      P('Para não escrever o mesmo duas vezes, a música usa sinais:'),
      L(['<b>Ritornelo</b> (barra com dois pontos): repete a parte. Se só há ritornelo de fecho, repete desde o início; com ritornelo de abertura, repete desde aí.',
        '<b>Casas 1 e 2</b>: na repetição, salta a primeira casa e toca a segunda.',
        '<b>D.C. al Fine</b> (Da Capo): volta ao início e toca até à palavra Fine.',
        '<b>D.S.</b> (Dal Segno): volta ao sinal 𝄋.',
        '<b>Coda</b>: secção final à qual se salta num sinal indicado.',
        '<b>Fermata</b> (𝄐): prolonga a nota mais do que o valor escrito.']),
      A('Ritornelo e casas', 'C', '4/4', '1/4', 80, '|: C D E F | G2 E2 |1 F E D C | C4 :|2 F E D E | C4 |]', 'Na primeira vez tocas a casa 1 e repetes; na segunda, saltas para a casa 2.'),
      P('A <b>anacruse</b> é um compasso inicial incompleto: a música começa antes do primeiro tempo forte. O último compasso costuma ser incompleto também, de modo a que juntos somem um compasso certo. Exemplo: "Parabéns a Você" começa na anacruse.'),
      A('Anacruse', 'C', '3/4', '1/4', 90, 'G/G/ | A G c | B2 G/G/ | A G d | c3 |]', 'O compasso inicial só tem duas colcheias (anacruse); a música começa "antes do tempo".'),
      A('Fermata', 'C', '4/4', '1/4', 70, 'C D E !fermata!F | G A B !fermata!c |]', 'As notas com fermata prolongam-se à tua escolha.'),
      Q('O que faz um ritornelo?', ['Pede para repetir uma parte', 'Muda o andamento', 'Acaba a música'], 0, 'Indica que se repete a secção.'),
      Q('Uma anacruse é…', ['Um compasso inicial incompleto', 'Uma nota muito aguda', 'O último compasso'], 0, 'É o compasso incompleto que abre a música.'),
      D('Antes de tocar uma partitura, percorre-a com o olho de ponta a ponta e traça o caminho: repetições, casas, D.C., Coda. Poupa muitos enganos.')
    ]
  });
})();

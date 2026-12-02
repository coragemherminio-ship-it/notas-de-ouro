/* Piano: aulas que completam a escola (melodias, ritmo, escalas, ouvido, estilos, história, exame, saúde). */
(function () {
  'use strict';
  var C = window.CURSO; if (!C || !C.piano) return;
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function A(titulo, tom, corpo, leg, comp, un, tempo) { return { t: 'abc', s: { titulo: titulo, tom: tom, compasso: comp || '4/4', unidade: un || '1/4', tempo: tempo || 60, corpo: corpo }, leg: leg }; }
  function Li(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }
  var novas = [
    Li('pia-1-12', 1, 'Primeiras melodias na posição de Dó', 10, 'Cinco notas, uma mão', 'Tocar pequenas melodias só com a mão direita, na posição de Dó.', [
      P('Na <b>posição de Dó</b>, cada dedo tem a sua tecla: dedo 1 em Dó, 2 em Ré, 3 em Mi, 4 em Fá e 5 em Sol. Com estas cinco notas já se toca música.'),
      S(['Põe a mão direita na posição de Dó, com os dedos curvos e o pulso solto.', 'Toca a frase abaixo devagar, uma nota de cada vez, a olhar para a partitura e não para as teclas.', 'Repete até ficar igual, sem hesitar, a 60 batidas por minuto.']),
      A('Primeira melodia', 'C', 'C D E F | G F E D | C E G E | C4 |]', 'Mão direita, dedos 1 a 5 e de volta.'),
      L(['Dedos curvos, como se segurassem uma bola pequena.', 'Só o dedo que toca se mexe, os outros ficam perto das teclas.', 'Respira e conta em voz baixa.']),
      Q('Qual dedo toca o Mi na posição de Dó?', ['O 1', 'O 3', 'O 5'], 1, 'Dedo 1 = Dó, 2 = Ré, 3 = Mi, 4 = Fá, 5 = Sol.'),
      Q('Quantas notas diferentes tem a posição de Dó?', ['Três', 'Cinco', 'Oito'], 1, 'Cinco notas: Dó, Ré, Mi, Fá e Sol.'),
      D('Fecha os olhos por momentos e toca a frase de memória. Se falhares, volta à partitura.')]),

    Li('pia-2-8', 2, 'Ritmos no piano: colcheias, ponto e síncopa', 12, 'Mais figuras, o mesmo pulso', 'Tocar colcheias, ritmos pontuados e síncopas simples, com pulso estável.', [
      P('Quando as notas são mais curtas, os dedos têm de ser mais rápidos e leves. O pulso continua o mesmo: o que muda é o número de notas dentro de cada batida.'),
      S(['Toca uma nota (Dó) em colcheias, duas por tempo, a 60.', 'Passa ao ritmo pontuado: nota longa e nota curta. Conta "1-e-a".', 'Experimenta a síncopa: uma nota começa a meio do tempo e prolonga-se. Bate o pé no pulso.']),
      A('Colcheias e ritmo pontuado', 'C', 'C/C/ C/C/ C/C/ C/C/ | E3/2 D/ E3/2 D/ | G G G2 |]', 'Colcheias, pontuado e notas longas.', '4/4', '1/4', 72),
      Q('Em colcheias, quantas notas há por tempo?', ['Uma', 'Duas', 'Quatro'], 1, 'Duas colcheias valem um tempo.'),
      Q('O que fazes com o pé ao tocar uma síncopa?', ['Paras', 'Bates o pulso', 'Aceleras'], 1, 'O pulso mantém-se enquanto a nota sincopada ocorre fora dele.'),
      D('Estuda cada ritmo com o metrónomo a 60 e só depois acelera.')]),

    Li('pia-2-9', 2, 'Escalas de Ré maior e Lá maior', 14, 'Teclas pretas e o mesmo dedilhado', 'Tocar as escalas de Ré e Lá maior com as duas mãos.', [
      P('As escalas maiores seguem o padrão de tons e meios-tons <b>T T S T T T S</b>. <b>Ré maior</b> tem dois sustenidos (Fá♯, Dó♯). <b>Lá maior</b> tem três (Fá♯, Dó♯, Sol♯). Nestas duas, o dedilhado é o mesmo das escalas de Dó e Sol.'),
      S(['Mão direita: dedos 1-2-3, polegar por baixo, depois 1-2-3-4-5.', 'Mão esquerda: 5-4-3-2-1, passa o 3.º dedo por cima do polegar, depois 3-2-1.', 'Toca devagar, uma mão de cada vez. Só depois junta as duas.', 'Nas teclas pretas, os dedos mais longos (2 e 3) tocam-nas, o polegar fica nas brancas.']),
      A('Ré maior, uma oitava', 'D', 'D E F G | A B c d | d c B A | G F E D |]', 'Fá♯ e Dó♯ na armação.'),
      A('Lá maior, uma oitava', 'A', 'A B c d | e f g a | a g f e | d c B A |]', 'Fá♯, Dó♯ e Sol♯ na armação.'),
      Q('Quantos sustenidos tem a armação de Lá maior?', ['Dois', 'Três', 'Quatro'], 1, 'Fá♯, Dó♯ e Sol♯.'),
      Q('Qual é o padrão de tons e meios-tons de uma escala maior?', ['T T S T T T S', 'T S T T S T T', 'S T T S T T T'], 0, 'Dois tons, meio-tom, três tons e meio-tom.'),
      D('Mantém o pulso constante: uma nota por tempo, sempre igual.')]),

    Li('pia-2-10', 2, 'Ouvido: intervalos e acordes maiores e menores', 12, 'Ouvir a diferença', 'Reconhecer a diferença entre acorde maior e menor e alguns intervalos simples.', [
      P('Um acorde <b>maior</b> soa "claro", um <b>menor</b> soa "triste". A diferença está numa só nota: a terça. Em Dó maior (Dó, Mi, Sol) a terça é Mi; em Dó menor (Dó, Mi♭, Sol) a terça baixa meio-tom.'),
      S(['Toca Dó, Mi e Sol ao mesmo tempo e ouve a cor.', 'Baixa o Mi para Mi♭ e ouve o acorde mudar de cor.', 'Pede a alguém que toque um dos dois sem dizeres qual: tenta adivinhar.', 'Faz o mesmo com intervalos: toca Dó e Sol (quinta) e depois Dó e Mi (terça).']),
      A('Dó maior e Dó menor', 'C', '[CEG]4 | [C_EG]4 |]', 'A única diferença é a terça: Mi e Mi♭.'),
      Q('Qual é a diferença entre um acorde maior e um menor?', ['A terça é meio-tom mais baixa no menor', 'A quinta muda', 'Não há diferença'], 0, 'A terça é a nota que dá a cor maior ou menor.'),
      Q('Como soa um acorde menor?', ['Claro e alegre', 'Mais escuro ou triste', 'Sem nota'], 1, 'O menor tem uma cor mais escura.'),
      D('Treina todos os dias com cinco acordes aleatórios, tocados por alguém ou por uma aplicação.')]),

    Li('pia-3-5', 3, 'Escalas menores: Ré menor e Mi menor', 14, 'Natural, harmónica e melódica', 'Tocar escalas menores nas três formas, com o dedilhado certo.', [
      P('Cada escala menor tem três formas: <b>natural</b>, <b>harmónica</b> (7.º grau subido) e <b>melódica</b> (6.º e 7.º subidos a subir, naturais a descer). Em Ré menor, a armação tem um Si♭; em Mi menor, um Fá♯.'),
      S(['Toca a natural: em Ré menor, Ré Mi Fá Sol Lá Si♭ Dó Ré.', 'Na harmónica, sobe o Dó para Dó♯. Ouve o salto de tom e meio entre Si♭ e Dó♯.', 'Na melódica, a subir toca Si e Dó♯; a descer, Si♭ e Dó natural.', 'Usa o dedilhado das escalas maiores: mão direita 1-2-3-1-2-3-4-5, esquerda 5-4-3-2-1-3-2-1.']),
      A('Ré menor natural', 'F', 'D E F G | A B c d |]', 'Si♭ na armação (a relativa maior é Fá).'),
      A('Ré menor harmónica', 'F', 'D E F G | A B ^c d |]', 'O Dó sobe meio tom: Dó♯.'),
      A('Mi menor natural', 'G', 'E F G A | B c d e |]', 'Fá♯ na armação.'),
      Q('Em Ré menor, que nota tem bemol na armação?', ['Si', 'Mi', 'Lá'], 0, 'A armação tem Si♭.'),
      Q('Na harmónica, que grau sobe meio tom?', ['O 3.º', 'O 6.º', 'O 7.º'], 2, 'O 7.º sobe meio tom.'),
      D('Estuda cada forma com as duas mãos, devagar e com o pulso estável.')]),

    Li('pia-3-6', 3, 'Acompanhar com estilos: valsa e balada', 14, 'Mão esquerda a trabalhar', 'Tocar um acompanhamento de valsa e um de balada com a mão esquerda.', [
      P('A mão esquerda dá o <b>acompanhamento</b>. Dois estilos comuns: a <b>valsa</b> (3/4: baixo e dois acordes) e a <b>balada</b> (acordes quebrados, em arpejo).'),
      S(['Valsa: toca a nota-base do acorde no 1.º tempo e o acorde completo nos tempos 2 e 3.', 'Balada: toca as notas do acorde uma a uma, de baixo para cima, de forma suave, em oitavas ou colcheias.', 'Junta a melodia na mão direita só quando a esquerda estiver automática.']),
      A('Acompanhamento de valsa', 'C', 'C, [CEG] [CEG] | G, [B,DG] [B,DG] |]', 'Baixo no 1.º tempo e acorde nos tempos 2 e 3.', '3/4', '1/4', 90),
      Q('Em 3/4, quando toca o baixo na valsa?', ['No 1.º tempo', 'No 2.º tempo', 'No 3.º tempo'], 0, 'O baixo marca o 1.º tempo.'),
      Q('O que é um acorde quebrado?', ['Um acorde falhado', 'Um acorde tocado nota a nota', 'Um acorde muito forte'], 1, 'É o arpejo: as notas soam uma após outra.'),
      D('Toca primeiro só a mão esquerda, até ela "andar sozinha".')]),

    Li('pia-3-7', 3, 'Tocar de ouvido: melodias e acordes simples', 12, 'Descobrir a música no teclado', 'Descobrir de ouvido uma melodia simples e acompanhá-la com dois acordes.', [
      P('Tocar <b>de ouvido</b> é encontrar no teclado uma música que já conheces. Começa por melodias com poucas notas e acompanha com dois acordes: a <b>tónica</b> e a <b>dominante</b>.'),
      S(['Escolhe uma melodia conhecida e canta-a. Descobre a primeira nota (muitas vezes a tónica).', 'Procura as notas seguintes uma a uma: sobe ou desce? Pouco ou muito?', 'Acompanha com Dó maior e Sol maior (ou Sol 7): troca quando a melodia pede.', 'Grava-te ou escreve as notas. Quando soar bem, repete-a de cor.']),
      L(['Começa em Dó maior, sem armação.', 'Procura a nota em que a melodia "descansa": é a tónica.', 'Se estiveres perdido, volta à primeira nota.']),
      Q('Que dois acordes servem para acompanhar muitas melodias simples?', ['Tónica e dominante', 'Só a tónica', 'Os sete graus'], 0, 'Tónica (I) e dominante (V) cobrem muitas canções simples.'),
      Q('Por onde começa quem toca de ouvido?', ['Pela nota mais aguda', 'Pela primeira nota e pela tónica', 'Pelo ritmo'], 1, 'A primeira nota e a tónica guiam o resto.'),
      D('Tira uma música por semana. O ouvido melhora muito depressa.')]),

    Li('pia-3-8', 3, 'Dedilhado: o polegar por baixo e a passagem da mão', 12, 'Mãos que andam sem saltar', 'Usar o dedilhado certo para tocar frases longas sem saltos da mão.', [
      P('O <b>dedilhado</b> são os números que dizem que dedo toca cada nota. Em escalas e frases longas, o polegar passa <b>por baixo</b> dos outros dedos (ou os dedos passam por cima dele) para a mão continuar a andar sem saltos.'),
      S(['Mão direita, Dó maior: toca Dó, Ré, Mi com os dedos 1, 2, 3. Passa o polegar por baixo do 3 para o Fá (dedo 1) e continua Sol, Lá, Si, Dó com os dedos 2, 3, 4, 5.', 'Repara no pulso: não pode torcer, apenas acompanhar com um pequeno movimento lateral.', 'Treina a passagem do polegar devagar, de modo a que o som não falhe.', 'Regra: o polegar não toca teclas pretas, exceto quando é necessário.']),
      A('Passagem do polegar em Dó maior', 'C', 'C D E F | G A B c |]', 'Dedos 1-2-3, polegar por baixo para o Fá, depois 2-3-4-5.'),
      L(['O polegar prepara-se antes da nota, sem esperar.', 'Mão e pulso acompanham em linha.', 'Marca o dedilhado a lápis na partitura.']),
      Q('O que faz o polegar numa escala?', ['Fica sempre parado', 'Passa por baixo para a mão continuar', 'Toca só teclas pretas'], 1, 'Passa por baixo dos outros dedos, ou eles passam por cima.'),
      Q('Para que serve marcar o dedilhado?', ['Para enfeitar a partitura', 'Para tocar sempre da mesma forma', 'Para tocar mais alto'], 1, 'Um dedilhado fixo dá segurança.'),
      D('Toca a passagem sem pedal e com o som igual, nota a nota.')]),

    Li('pia-4-5', 4, 'A escala cromática e todas as tonalidades', 14, 'Doze notas, doze tonalidades', 'Tocar a escala cromática e organizar o estudo de todas as tonalidades.', [
      P('A <b>escala cromática</b> sobe de meio-tom em meio-tom e passa por todas as teclas, pretas e brancas, numa oitava. Tem doze notas diferentes.'),
      S(['Mão direita, de Dó: dedo 1 em Dó, 3 em Dó♯, 1 em Ré, 3 em Ré♯, 1 em Mi, 1 em Fá, 3 em Fá♯, 1 em Sol, 3 em Sol♯, 1 em Lá, 3 em Lá♯, 1 em Si, 1 em Dó.', 'Toca-a devagar, nota a nota. O dedo 3 toca as teclas pretas e o 1 as brancas.', 'Estuda as tonalidades uma a uma: maior, menor harmónica e melódica, arpejos e acordes.', 'Usa o círculo das quintas para confirmar a armação de cada tom.']),
      A('Escala cromática de Dó', 'C', 'C ^C D ^D E F ^F G | ^G A ^A B c4 |]', 'Doze meios-tons, a subir.', '4/4', '1/8', 72),
      Q('A escala cromática sobe…', ['De tom em tom', 'De meio-tom em meio-tom', 'Só pelas teclas brancas'], 1, 'Passa por todas as teclas, de meio-tom em meio-tom.'),
      Q('Quantas notas diferentes tem a escala cromática numa oitava?', ['Sete', 'Doze', 'Oito'], 1, 'São doze meios-tons.'),
      D('Estuda uma tonalidade por semana: não é preciso fazer tudo de uma vez.')]),

    Li('pia-4-6', 4, 'Acordes de sétima e o ii-V-I', 16, 'A progressão mais usada no jazz', 'Tocar acordes de sétima e a progressão ii-V-I em Dó.', [
      P('Um acorde de <b>sétima</b> junta uma quarta nota ao acorde de três: a sétima. Em Dó: <b>Dm7</b> (Ré, Fá, Lá, Dó), <b>G7</b> (Sol, Si, Ré, Fá) e <b>Cmaj7</b> (Dó, Mi, Sol, Si). Esta ordem chama-se <b>ii-V-I</b>.'),
      S(['Toca cada acorde devagar com a mão esquerda, e ouve a diferença de cor.', 'Liga os três acordes: Dm7, G7, Cmaj7. Mantém dedos comuns e move só o que for preciso.', 'Passa a mão direita a tocar a melodia ou as notas do acorde uma a uma.']),
      A('ii-V-I em Dó', 'C', '[DFAc]2 [GBdf]2 | [CEGB]4 |]', 'Dm7, G7 e Cmaj7.'),
      Q('Em Dó, o ii-V-I é…', ['Dm7 - G7 - Cmaj7', 'C - F - G', 'Am - Dm - G'], 0, 'Ré menor 7, Sol 7 e Dó maior 7.'),
      Q('O que acrescenta um acorde de sétima?', ['Uma quarta nota', 'Uma oitava', 'Um ritmo'], 0, 'A sétima é a quarta nota do acorde.'),
      D('Toca o ii-V-I em Fá e Sol depois de dominares Dó.')]),

    Li('pia-4-7', 4, 'Das épocas ao repertório do piano', 14, 'Barroco, Clássico, Romântico e século XX', 'Conhecer as épocas e os compositores do piano e o que ouvir de cada um.', [
      P('O piano nasceu por volta de 1700 e mudou muito até hoje. Conhecer as épocas ajuda a escolher o que estudar.'),
      L(['<b>Barroco</b> (antes do piano): Bach e Scarlatti, escritos para cravo mas tocados hoje ao piano.', '<b>Clássico</b>: Haydn, Mozart e Beethoven (sonatas e variações).', '<b>Romântico</b>: Chopin (noturnos, valsas), Schumann, Liszt, Brahms.', '<b>Século XX</b>: Debussy, Satie, Bartók e muitos compositores vivos.']),
      S(['Escolhe um compositor de cada época e ouve uma obra curta de cada um.', 'Repara no som: o barroco é claro e rítmico, o clássico equilibrado, o romântico expressivo.', 'Toca uma peça de nível fácil do período de que mais gostares.']),
      Q('Quem escreveu noturnos e valsas para piano no século XIX?', ['Chopin', 'Bach', 'Vivaldi'], 0, 'Chopin é o grande poeta do piano romântico.'),
      Q('Qual destes compositores escreveu para cravo e é hoje tocado ao piano?', ['Bach', 'Debussy', 'Liszt'], 0, 'Bach escreveu muito para cravo e órgão.'),
      D('Faz uma lista de dez peças para piano que queiras tocar, da mais fácil para a mais difícil.')]),

    Li('pia-4-8', 4, 'Acompanhar um cantor ou um instrumento', 14, 'Ouvir e seguir', 'Acompanhar uma voz ou um instrumento com acordes e ritmo, seguindo o solista.', [
      P('Acompanhar é <b>servir a música</b>: o piano apoia, não compete. O pianista acompanhante segue o ritmo e a respiração do solista, e dá-lhe as entradas.'),
      S(['Lê a cifra ou a partitura e marca as entradas, as pausas e as mudanças de acorde.', 'Mantém o ritmo estável: o solista precisa de um pulso seguro.', 'Respira com o solista e entra com ele. Olha para ele em frases e finais.', 'Toca mais baixo do que o solista e ajusta se ele pedir.']),
      L(['Antes de tocar, combina o andamento.', 'Ensaia as entradas e os finais.', 'Se alguém errar, continua: o pulso não pára.']),
      Q('O que faz um bom acompanhador?', ['Toca mais alto que o solista', 'Segue o solista e mantém o pulso', 'Muda o andamento'], 1, 'O acompanhador apoia e mantém o pulso.'),
      Q('Antes de tocar com um solista é bom…', ['Combinar o andamento', 'Esquecer a partitura', 'Tocar sem ensaiar'], 0, 'Combinar o andamento e as entradas evita surpresas.'),
      D('Procura um cantor ou um instrumentista para tocares uma vez por semana: é o melhor treino.')]),

    Li('pia-5-4', 5, 'Preparar um exame de grau', 16, 'Escalas, peças, leitura e ouvido', 'Perceber o que se pede num exame de grau e organizar a preparação.', [
      P('Em muitos países existem <b>exames de grau</b> (do 1 ao 8, e diplomas) em escolas de música e conservatórios. As provas costumam ter quatro partes: <b>escalas e arpejos</b>, <b>peças</b>, <b>leitura à primeira vista</b> e <b>ouvido</b>.'),
      S(['Pede ao professor ou à escola o programa do grau.', 'Divide o estudo: dez minutos de escalas, vinte a trinta em peças, cinco em leitura, cinco em ouvido.', 'Faz um calendário de oito a doze semanas, uma peça de cada vez, com gravações semanais.', 'Nas duas últimas semanas, ensaia o exame completo.']),
      L(['Escolhe peças que mostrem o teu melhor.', 'Treina a leitura à primeira vista todos os dias.', 'Para o ouvido, usa o treino de ouvido do Saxovyon.']),
      Q('Que quatro partes costuma ter um exame de grau?', ['Só peças', 'Escalas, peças, leitura e ouvido', 'Só leitura'], 1, 'São as quatro áreas habituais.'),
      Q('Nas últimas semanas é bom…', ['Mudar de peças', 'Ensaiar o exame completo', 'Parar'], 1, 'Ensaiar tudo seguido prepara o corpo e a cabeça.'),
      D('Grava-te uma vez por semana a tocar a peça.')]),

    Li('pia-5-5', 5, 'Vencer o nervosismo em palco', 12, 'Corpo, respiração e rotina', 'Ter um método simples para tocar em público com menos nervos.', [
      P('É normal ter nervos antes de tocar. O corpo liberta adrenalina: o coração acelera, as mãos suam e tremem. Tudo isto treina-se.'),
      S(['Respira devagar: inspira em quatro tempos, expira em seis, durante dois minutos.', 'Faz uma rotina fixa: aquecer as mãos, ver o programa, sentar-se com calma.', 'Visualiza os primeiros compassos antes de tocar.', 'Toca para alguém em casa, depois para amigos, depois num palco pequeno.']),
      L(['Não pares se errares.', 'Ajusta o banco e a altura antes de começar.', 'Depois do concerto, anota o que correu bem antes do que correu mal.']),
      Q('O que liberta o corpo quando estamos nervosos?', ['Adrenalina', 'Cansaço', 'Fome'], 0, 'A adrenalina acelera o coração.'),
      Q('Se errares a meio da peça…', ['Paras e recomeças', 'Continuas a tocar', 'Pedes desculpa'], 1, 'Continuar é a regra de ouro.'),
      D('Simula concertos em casa: roupa, entrada e peça de uma ponta à outra.')]),

    Li('pia-5-6', 5, 'Estudar e memorizar uma obra grande', 16, 'Por secções, por camadas', 'Aprender e memorizar uma obra longa de forma organizada.', [
      P('Uma obra longa (uma sonata, um prelúdio) estuda-se por <b>secções pequenas</b> e por <b>camadas</b>: notas, dedilhado, ritmo, carácter. A memória apoia-se em quatro formas: visual, auditiva, motora e analítica.'),
      S(['Ouve a obra inteira com a partitura. Marca as secções.', 'Estuda blocos de quatro a oito compassos, uma mão e depois as duas.', 'Treina passagens difíceis com variantes de ritmo.', 'Memoriza por secções: toca sem partitura um bloco, depois junta-o ao anterior.', 'Analisa a harmonia e a forma: saber para onde vai a música ajuda a lembrar.']),
      L(['Estudo lento: metade do andamento.', 'Começa a memorizar a meio da peça, não só no princípio.', 'Toca de memória em lugares diferentes (outro piano, outra sala).']),
      Q('Como se estuda uma obra grande?', ['De uma vez só', 'Por secções e por camadas', 'Só a ouvir'], 1, 'Dividir em blocos é o método mais seguro.'),
      Q('Que formas de memória ajudam ao pianista?', ['Visual, auditiva, motora e analítica', 'Só motora', 'Nenhuma'], 0, 'Combinar várias formas dá mais segurança.'),
      D('Começa a memorizar logo depois de aprenderes as notas.')]),

    Li('pia-6-7', 6, 'Mãos saudáveis: prevenir dores e lesões', 8, 'Postura, pausas e aquecimento', 'Saber prevenir dores nas mãos, pulsos e costas ao tocar piano.', [
      P('Tocar muitas horas, com tensão, pode causar dores nas mãos, nos pulsos, nos ombros e nas costas. A prevenção é simples: <b>postura</b>, <b>pausas</b> e <b>aquecimento</b>.'),
      S(['Senta-te a meio do banco, com os pés no chão, costas direitas e braços soltos. Cotovelos à altura das teclas.', 'Aquece as mãos antes de tocar: abre e fecha os dedos, roda os pulsos, esfrega as palmas.', 'Faz uma pausa de cinco minutos a cada trinta ou quarenta minutos de estudo.', 'Se sentires dor (e não só cansaço), pára e consulta um profissional de saúde.']),
      L(['Tensão não é força: dedos soltos tocam melhor.', 'Respira ao tocar. Quem suspende a respiração tensiona o corpo.', 'Alterna o tipo de estudo: lento, rápido, de ouvido.']),
      Q('Qual é a altura certa dos cotovelos?', ['Muito abaixo das teclas', 'À altura das teclas', 'Muito acima'], 1, 'Cotovelos à altura das teclas dão uma posição natural.'),
      Q('Se sentires dor ao tocar, o que deves fazer?', ['Tocar mais forte', 'Parar e consultar um profissional', 'Ignorar'], 1, 'Dor é um aviso: pára.'),
      D('Programa um alarme para as pausas. Os melhores pianistas descansam muito.')])
  ];
  novas.forEach(function (l) { if (!C.piano.some(function (x) { return x.id === l.id; })) C.piano.push(l); });
})();

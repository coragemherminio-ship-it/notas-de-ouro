/* Violino: aulas que completam a escola (arcadas, escalas, ouvido, posições, grupo, repertório, exame, cuidados). */
(function () {
  'use strict';
  var C = window.CURSO; if (!C || !C.violino) return;
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function A(titulo, tom, corpo, leg, comp, un, tempo) { return { t: 'abc', s: { titulo: titulo, tom: tom, compasso: comp || '4/4', unidade: un || '1/4', tempo: tempo || 60, corpo: corpo }, leg: leg }; }
  function Li(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }
  var novas = [
    Li('vio-1-8', 1, 'As primeiras músicas nas cordas soltas', 10, 'Ritmo e arco, sem dedos', 'Tocar pequenas frases com as cordas soltas, com arco e ritmo certos.', [
      P('Antes de pôr os dedos, já podes fazer <b>música</b>. Com as quatro cordas soltas (Sol, Ré, Lá e Mi) treinas o que mais importa no início: o arco direito, o som limpo e o ritmo certo.'),
      S(['Toca a corda Lá com arco inteiro, devagar, quatro tempos por nota. O som deve ser igual do princípio ao fim.', 'Lê a frase abaixo e toca-a: cada nota dura um tempo (uma batida), por isso o arco anda um quarto do que andava antes.', 'Muda de corda inclinando o braço, sem mexer o ombro. Ouve se uma corda não toca sem querer.']),
      A('Ritmo nas cordas soltas', 'C', 'A A A A | D D D D | A A D D | A4 |]', 'Lá e Ré soltas. Conta 1 2 3 4 em cada compasso.'),
      L(['Cada nota pede um arco bem apoiado, sem rangidos.', 'Em notas curtas usa menos arco, perto do meio.', 'Se uma corda vizinha tocar, baixa ou levanta o cotovelo direito um pouco.']),
      Q('O que se treina ao tocar nas cordas soltas?', ['Só a afinação dos dedos', 'O arco, o som e o ritmo', 'O vibrato'], 1, 'Sem dedos, toda a atenção vai para o arco e para o ritmo.'),
      Q('Quantos tempos dura cada nota de "A A A A"?', ['Um tempo', 'Quatro tempos', 'Meio tempo'], 0, 'São quatro notas no compasso de quatro tempos: uma por tempo.'),
      D('Antes de começar cada exercício, diz o ritmo em voz alta ("1, 2, 3, 4") e só depois toca.')]),

    Li('vio-2-7', 2, 'Dó maior e Fá maior: o 2.º dedo baixo', 14, 'A mesma escala, outro desenho na corda', 'Tocar as escalas de Dó e Fá maior numa oitava, com o 2.º dedo na posição certa.', [
      P('Na escala de <b>Ré maior</b> o 2.º dedo fica afastado do 1.º (Fá♯ e Dó♯). Em <b>Dó maior</b> e <b>Fá maior</b> não há sustenidos nessas notas: o 2.º dedo toca <b>Fá</b> e <b>Dó</b> naturais e fica <b>colado ao 1.º dedo</b>. Chamamos-lhe "2.º dedo baixo".'),
      S(['Toca Ré maior e repara na distância entre os dedos 1 e 2 (um tom).', 'Passa a Dó maior: Dó (3.º dedo na corda Sol), Ré (solta), Mi (1.º dedo, corda Ré), Fá (2.º dedo baixo, corda Ré), Sol (3.º dedo), Lá (solta), Si (1.º dedo, corda Lá) e Dó (2.º dedo baixo).', 'Em Fá maior, o 1.º dedo na corda Lá toca Si♭ (baixo, perto da pestana) e o 2.º dedo toca Dó (baixo).']),
      A('Dó maior, uma oitava', 'C', 'C D E F | G A B c | c B A G | F E D C |]', 'Os dedos 2 em Fá e Dó ficam colados ao dedo 1.'),
      A('Fá maior, uma oitava', 'F', 'F G A B | c d e f | f e d c | B A G F |]', 'A armação de clave tem um Si♭.'),
      Q('Na escala de Dó maior, o 2.º dedo na corda Ré toca…', ['Fá♯', 'Fá natural, colado ao 1.º dedo', 'Mi'], 1, 'Sem sustenidos, o Fá é natural e fica perto do 1.º dedo.'),
      Q('Quantos bemóis tem a armação de Fá maior?', ['Nenhum', 'Um (Si♭)', 'Dois'], 1, 'Fá maior tem só um bemol: Si♭.'),
      D('Põe uma fita fina no braço, só como guia, para treinar os 2.º dedos baixos. Retira-a assim que tenhas o ouvido treinado.')]),

    Li('vio-2-8', 2, 'Ritmos com o arco: colcheias, pontuado e síncopa leve', 12, 'Mais figuras, o mesmo arco', 'Tocar colcheias, ritmos pontuados e síncopas simples com divisão de arco certa.', [
      P('Com notas mais curtas, o arco deve gastar <b>menos</b>. Em colcheias (duas notas por tempo) usa metade do arco que usarias numa seminima. Num ritmo <b>pontuado</b> (longa-curta) o arco anda depressa na nota curta e lento na longa, sem sacudir.'),
      S(['Toca a corda Lá em colcheias, quatro pares por compasso, no meio do arco.', 'Passa ao ritmo pontuado: nota longa (três quartos do tempo) e nota curta (um quarto). Conta "1-e-a" em voz baixa.', 'Experimenta a síncopa leve: a segunda nota começa no meio do tempo e prolonga-se. Bate o pé no pulso para não te perderes.']),
      A('Colcheias e ritmo pontuado', 'C', 'A/A/ A/A/ A/A/ A/A/ | A3/2 A/ A3/2 A/ | D D D2 |]', 'Quatro pares de colcheias, depois ritmo pontuado.', '4/4', '1/4', 72),
      Q('Em colcheias, o arco deve gastar…', ['O mesmo que em seminimas', 'Menos arco', 'Mais arco'], 1, 'Notas mais curtas pedem arcos mais curtos.'),
      Q('No ritmo pontuado (longa-curta), a nota curta é tocada…', ['Devagar e com mais peso', 'Depressa e leve', 'Sem arco'], 1, 'A curta é rápida: pouco arco e pouco peso.'),
      D('Estuda cada ritmo com o metrónomo a 60 e só depois acelera de 4 em 4 batidas.')]),

    Li('vio-2-9', 2, 'Ouvido e afinação: ouvir antes de tocar', 12, 'Afinar de ouvido, não só com os olhos', 'Ouvir a nota certa antes de a tocar e corrigir a afinação de ouvido.', [
      P('O violino não tem trastes. A afinação vem do <b>ouvido</b>: antes de pôr o dedo, canta ou imagina a nota. Se o som estiver errado, o teu ouvido tem de dizer "mais agudo" ou "mais grave" e o dedo ajusta.'),
      S(['Toca a corda Lá solta e canta a nota (Lá). Depois toca a mesma nota com o 4.º dedo na corda Ré: quando estiver certa, soa igual à corda Lá solta (fica "firme").', 'Toca duas cordas ao mesmo tempo: Ré solta e Lá solta. Quando uma delas está afinada, não há batimentos ("uau-uau") entre as notas.', 'Toca uma escala devagar e para em cada nota para ouvir se vibra. Corrige a nota antes de seguir.']),
      L(['Um dedo um pouco alto dá uma nota "aguda demais". Um dedo baixo dá uma nota "triste".', 'As cordas soltas são referências: o Lá do 4.º dedo na corda Ré deve soar igual à corda Lá solta.', 'Grava-te e ouve com atenção. O ouvido de fora ouve mais do que o de dentro.']),
      Q('Como sabes que o 4.º dedo na corda Ré está afinado em Lá?', ['Quando soa igual à corda Lá solta', 'Quando faz o som mais forte', 'Quando se vê na pauta'], 0, 'Duas notas iguais não têm batimentos entre si.'),
      Q('Os batimentos ("uau-uau") entre duas notas significam…', ['Que estão afinadas', 'Que há uma pequena diferença de afinação', 'Que o arco está mal'], 1, 'Quanto mais devagar os batimentos, mais perto da afinação certa.'),
      D('Deixa o afinador de lado nos primeiros minutos de estudo: ouve primeiro, confirma depois.')]),

    Li('vio-3-5', 3, 'Escalas menores no violino', 14, 'Lá menor e Ré menor', 'Tocar as escalas menores natural, harmónica e melódica de Lá menor.', [
      P('As escalas <b>menores</b> têm três formas: <b>natural</b> (sem alterações), <b>harmónica</b> (7.º grau subido) e <b>melódica</b> (6.º e 7.º subidos a subir, naturais a descer). Em Lá menor, a natural tem as mesmas notas de Dó maior.'),
      S(['Toca a Lá menor natural: Lá, Si, Dó, Ré, Mi, Fá, Sol, Lá. Os dedos 2 em Dó e Fá ficam colados ao 1.º.', 'Na harmónica sobe o Sol para Sol♯: há um salto de tom e meio entre Fá e Sol♯. Esse som exótico é a marca desta escala.', 'Na melódica, a subir toca Fá♯ e Sol♯. A descer, volta a Sol e Fá naturais. Ouve a diferença do som.']),
      A('Lá menor natural', 'C', 'A B c d | e f g a | a g f e | d c B A |]', 'Mesmas notas de Dó maior, começando em Lá.'),
      A('Lá menor harmónica', 'C', 'A B c d | e f ^g a | a ^g f e | d c B A |]', 'O Sol sobe meio tom: o salto entre Fá e Sol♯ é tom e meio.'),
      A('Lá menor melódica', 'C', 'A B c d | e ^f ^g a | a g f e | d c B A |]', 'A subir: Fá♯ e Sol♯. A descer: naturais.'),
      Q('Na escala menor harmónica, que grau sobe meio tom?', ['O 3.º', 'O 6.º', 'O 7.º'], 2, 'O 7.º grau sobe para fazer a sensível.'),
      Q('Em Lá menor natural, as notas são as mesmas de…', ['Sol maior', 'Dó maior', 'Ré maior'], 1, 'Lá menor é a relativa menor de Dó maior.'),
      D('Estuda cada forma devagar, com bordão (nota Lá solta a soar) para ouvires a cor menor.')]),

    Li('vio-3-6', 3, 'Mudar de posição (shifting)', 16, 'Da 1.ª à 3.ª posição, sem fazer ruído', 'Fazer uma mudança de posição limpa, com a mão e o polegar a acompanhar.', [
      P('Até agora tocaste na <b>1.ª posição</b>: o 1.º dedo fica perto da pestana. Mudar de posição é mover a mão ao longo do braço para tocar mais agudo. Na <b>3.ª posição</b> o 1.º dedo chega onde estava o 3.º dedo na 1.ª posição.'),
      S(['Escolhe duas notas: Si (1.º dedo, corda Lá, 1.ª posição) e Ré (1.º dedo, corda Lá, 3.ª posição).', 'Toca Si e, sem levantar o dedo, desliza-o até Ré. O polegar acompanha a mão, sem agarrar o braço.', 'Aprende a mudança em silêncio: com o arco parado, desliza só com a mão e ouve com a cabeça a nota a chegar.', 'Junta o arco: a primeira nota chega, o deslize é leve (quase inaudível) e a segunda nota soa limpa.']),
      L(['O "dedo guia" é o dedo que faz o deslize.', 'A mão sobe como um bloco, mantendo a forma.', 'Se a nota de chegada desafinar, treina a mesma mudança com o mesmo ouvido, devagar.']),
      Q('O que deve acompanhar a mão ao mudar de posição?', ['O queixo', 'O polegar', 'O arco inteiro'], 1, 'O polegar acompanha a mão, mantendo a forma.'),
      Q('Na 3.ª posição, o 1.º dedo na corda Lá toca…', ['Si', 'Ré', 'Mi'], 1, 'Chega ao lugar onde estaria o 3.º dedo na 1.ª posição, isto é, Ré.'),
      D('Ouve a nota de chegada primeiro, tocando-a na corda ao lado, para teres a afinação certa antes de mudares.')]),

    Li('vio-3-7', 3, 'Arco: pontos de contacto e velocidade', 14, 'Perto da ponte, no meio, sobre o espelho', 'Perceber como o ponto de contacto, a velocidade e o peso mudam o som.', [
      P('O som do violino depende de três coisas, que trabalham em conjunto: o <b>peso</b> do braço, a <b>velocidade</b> do arco e o <b>ponto de contacto</b> (a que distância da ponte o arco toca). Muda uma e tens de ajustar as outras.'),
      S(['Toca uma nota longa no meio, entre a ponte e o fim do espelho. É o ponto normal.', 'Aproxima o arco da ponte (<i>sul ponticello</i>) com mais peso e menos velocidade: soa brilhante e intenso.', 'Afasta para o espelho (<i>sul tasto</i>) com menos peso e mais velocidade: soa suave e doce.', 'Volta ao normal e usa as três cores numa frase: forte perto da ponte, suave no espelho.']),
      L(['Mais perto da ponte: mais peso, menos velocidade.', 'Mais perto do espelho: menos peso, mais velocidade.', 'Sempre que mudar a dinâmica, mantém a linha do arco recta e paralela à ponte.']),
      Q('Perto da ponte o arco precisa de…', ['Menos peso e mais velocidade', 'Mais peso e menos velocidade', 'O mesmo peso'], 1, 'Perto da ponte a corda oferece mais resistência: mais peso e menos velocidade.'),
      Q('"Sul tasto" quer dizer tocar…', ['Perto da ponte', 'Sobre o espelho, mais suave', 'Com o pau do arco'], 1, 'Tasto é o espelho: som suave e doce.'),
      D('Faz uma nota longa de dez segundos em cada ponto de contacto, a ouvir a mudança de cor.')]),

    Li('vio-3-8', 3, 'Tocar em grupo e em orquestra', 12, 'Ouvir, seguir e tocar junto', 'Saber o que muda ao tocar com outros: afinar, olhar, respirar e entrar juntos.', [
      P('Tocar em <b>grupo</b> não é tocar mais alto: é ouvir mais. Numa orquestra, os violinos dividem-se em <b>primeiros</b> e <b>segundos</b>, e o primeiro violino de cada fila ("concertino" ou "chefe de naipe") dá as indicações de arcadas.'),
      S(['Afina com o grupo: o oboé ou um piano dá o Lá, e todos afinam sem tocar ao mesmo tempo.', 'Olha para o maestro ou para o chefe de naipe. O arco prepara-se com o gesto, antes do som.', 'Ouve à tua volta: se te ouvires mais do que os outros, estás demasiado alto. Procura ficar dentro da soma.', 'Respeita as arcadas marcadas: todos os arcos sobem e descem juntos, é uma imagem visual do naipe.']),
      L(['Entrar a tempo: respira com o gesto do maestro.', 'Cortes e finais: vê quando acaba a nota e levanta o arco no mesmo instante.', 'Em ensaio, marca a lápis o que o maestro diz.']),
      Q('Quem dá normalmente o Lá para afinar a orquestra?', ['O violino', 'O oboé', 'O maestro, a cantar'], 1, 'Por convenção o oboé dá o Lá, porque o seu som é firme e claro.'),
      Q('Em grupo, o que deves procurar?', ['Ouvir-te mais do que os outros', 'Ouvir os outros e misturar o teu som', 'Tocar sempre mais forte'], 1, 'O som do naipe é uma soma: tu entras nela.'),
      D('Treina em casa com uma gravação do teu naipe: toca por cima dela, ouvindo se encaixas.')]),

    Li('vio-4-5', 4, 'Spiccato, sautillé e ricochet', 16, 'Quando o arco salta', 'Distinguir e começar a tocar as arcadas saltadas mais usadas.', [
      P('Nas arcadas <b>saltadas</b> o arco levanta-se da corda entre notas. As principais: <b>spiccato</b> (cada nota com o seu salto controlado, em andamento moderado), <b>sautillé</b> (o arco salta sozinho, em andamento rápido, no meio do arco) e <b>ricochet</b> (várias notas saltam numa só arcada para baixo ou para cima).'),
      S(['Spiccato: no meio do arco, deixa-o cair de leve. Cada nota é um pequeno impulso do dedo e do pulso, com o arco a regressar à corda.', 'Sautillé: depressa (colcheias a cerca de 120 ou mais), no meio ou ligeiramente abaixo. Não tentes controlar cada salto, deixa o arco "vibrar".', 'Ricochet: lança o arco para a corda numa só arcada e deixa-o saltar duas a seis vezes. Começa com duas notas e só depois aumenta.']),
      A('Spiccato em Sol maior', 'G', 'G, A, B, C D E F G | A B c d d c B A |]', 'Um salto por nota. Em cada nota o arco regressa ao meio.', '4/4', '1/8', 84),
      Q('No sautillé, o arco salta…', ['Controlado nota a nota', 'Quase sozinho, em andamento rápido', 'Só no talão'], 1, 'Em andamento rápido o arco salta sozinho: não se controla cada salto.'),
      Q('No ricochet…', ['Uma só nota por arcada', 'Várias notas saltam numa só arcada', 'O arco fica sempre na corda'], 1, 'Atira-se o arco e ele salta várias vezes numa arcada.'),
      D('Experimenta o spiccato em andamento lento e acelera devagar: o ponto de equilíbrio do arco (um pouco abaixo do meio) é o que ajuda.')]),

    Li('vio-4-6', 4, 'Cordas duplas: sextas e oitavas', 16, 'Intervalos maiores, mão firme', 'Tocar sextas e oitavas com afinação e arco repartido entre duas cordas.', [
      P('Depois das terças (aula "Cordas duplas e terças"), vêm as <b>sextas</b> e as <b>oitavas</b>. A mão tem de se adaptar a cada intervalo: os dedos tocam em cordas vizinhas. Nas oitavas, os dedos 1 e 4 formam uma moldura quase fixa.'),
      S(['Sextas: toca Mi (1.º dedo, corda Ré) e Dó (2.º dedo baixo, corda Lá) ao mesmo tempo: é uma sexta. Ouve se soa limpa.', 'Oitavas: toca Lá (1.º dedo, corda Sol) com o Lá do 4.º dedo na corda Ré, mantendo a mão em forma de pinça.', 'Pratica cada intervalo devagar, uma nota de cada vez (a primeira, a segunda, as duas juntas). Só então toca as duas ao mesmo tempo.', 'Em cordas duplas, o arco partilha o peso entre as duas cordas: menos pressão do que numa só, mas mais cuidado com a inclinação.']),
      L(['Terças: duas notas com um dedo de distância (ex.: Lá e Dó♯).', 'Sextas: duas notas separadas por seis graus.', 'Oitavas: a mesma nota, uma mais aguda.']),
      Q('Qual é a ordem do mais pequeno para o maior?', ['Oitava, terça, sexta', 'Terça, sexta, oitava', 'Sexta, oitava, terça'], 1, 'Terça (3 graus), sexta (6 graus) e oitava (8 graus).'),
      Q('Nas cordas duplas, o arco…', ['Toca só a corda de baixo', 'Reparte o peso por duas cordas', 'Fica de fora'], 1, 'O arco assenta entre as duas cordas para as pôr a soar juntas.'),
      D('Estuda cada intervalo cantando a nota de cima: o ouvido ajuda a mão.')]),

    Li('vio-4-7', 4, 'Do Barroco ao século XX: o repertório do violino', 14, 'Quatro séculos de música', 'Conhecer as épocas e os compositores principais do violino e o que ouvir de cada uma.', [
      P('O violino tem quase <b>quinhentos anos</b> de repertório. Conhecer as épocas ajuda a escolher o que estudar e a perceber o estilo de cada obra.'),
      L(['<b>Barroco</b> (c. 1600–1750): Corelli, Vivaldi (<i>As Quatro Estações</i>), Bach (sonatas e partitas para violino solo).', '<b>Clássico</b> (c. 1750–1820): Haydn, Mozart (concertos para violino), Beethoven (sonatas e concerto para violino).', '<b>Romântico</b> (séc. XIX): Paganini (<i>Caprichos</i>), Mendelssohn, Brahms, Tchaikovsky, Sarasate.', '<b>Século XX e hoje</b>: Sibelius, Bartók, Shostakovich, Prokofiev e muitos compositores vivos.']),
      S(['Escolhe um compositor de cada época e ouve uma obra curta de cada um.', 'Repara no som: o barroco é claro e rítmico, o clássico equilibrado, o romântico expressivo e livre.', 'Toca um andamento de uma obra do período que mais gostares (com arranjo fácil, se for preciso).']),
      Q('Quem escreveu as sonatas e partitas para violino solo?', ['Vivaldi', 'Bach', 'Paganini'], 1, 'Johann Sebastian Bach escreveu as sonatas e partitas para violino solo.'),
      Q('Paganini é associado a…', ['Caprichos e virtuosismo', 'Música coral', 'Órgão'], 0, 'Os 24 Caprichos de Paganini são um marco da técnica do violino.'),
      D('Faz uma lista pessoal de dez obras para violino que queiras tocar, ordenadas da mais fácil para a mais difícil.')]),

    Li('vio-4-8', 4, 'Todas as tonalidades: escalas de três oitavas', 16, 'Um método para todas as escalas', 'Organizar o estudo de escalas em todas as tonalidades, com e sem posições.', [
      P('Para tocar com liberdade em qualquer obra, conhece as escalas em <b>todas as tonalidades</b>: as que têm sustenidos e as que têm bemóis. Em três oitavas usas as posições 1 a 7 e as quatro cordas.'),
      S(['Começa com as escalas de duas oitavas em Sol, Ré, Lá (com sustenidos) e Fá, Si♭, Mi♭ (com bemóis).', 'Faz um quadro com a armação de cada tom e verifica-o no círculo das quintas.', 'Estuda uma tonalidade por semana: escala maior, menor harmónica e melódica, arpejo maior, arpejo menor e terças.', 'Passa a três oitavas quando a de duas for limpa e igual no som.']),
      L(['Sustenidos: Sol (1), Ré (2), Lá (3), Mi (4), Si (5).', 'Bemóis: Fá (1), Si♭ (2), Mi♭ (3), Lá♭ (4), Ré♭ (5).', 'Cada tonalidade tem a sua relativa menor, três graus abaixo.']),
      Q('Qual tonalidade tem dois sustenidos?', ['Sol maior', 'Ré maior', 'Lá maior'], 1, 'Ré maior tem Fá♯ e Dó♯.'),
      Q('Quantos bemóis tem Mi♭ maior?', ['Dois', 'Três', 'Quatro'], 1, 'Si♭, Mi♭ e Lá♭: três bemóis.'),
      D('Ao fim de cada escala, toca o arpejo, depois as terças. Uma só tonalidade bem estudada vale mais do que cinco mal tocadas.')]),

    Li('vio-5-4', 5, 'Preparar um exame de grau', 16, 'Escalas, peças, leitura e ouvido', 'Perceber o que se pede num exame de grau e organizar a preparação.', [
      P('Em muitos países existem <b>exames de grau</b> (do 1 ao 8, e depois diplomas) em escolas de música e conservatórios. As provas variam, mas costumam ter quatro partes: <b>escalas e arpejos</b>, <b>peças</b>, <b>leitura à primeira vista</b> e <b>ouvido</b> (cantar, repetir ritmos, reconhecer intervalos).'),
      S(['Pede ao teu professor ou escola o programa do grau: lista de escalas e de peças.', 'Divide o tempo de estudo: uns dez minutos de escalas, vinte a trinta em peças, cinco em leitura, cinco em ouvido.', 'Faz um calendário de oito a doze semanas: uma peça de cada vez, com gravações semanais.', 'Nas duas últimas semanas, ensaia o exame completo, como se fosse a sério, de uma ponta à outra.']),
      L(['Escolhe peças que mostrem o teu melhor, não as mais difíceis.', 'A leitura à primeira vista melhora com prática curta e diária.', 'Para o ouvido, usa uma aplicação ou o treino de ouvido do Saxovyon.']),
      Q('Que quatro partes costuma ter um exame de grau?', ['Só peças', 'Escalas, peças, leitura e ouvido', 'Só leitura'], 1, 'São as quatro áreas habituais de avaliação.'),
      Q('Nas últimas semanas, o ideal é…', ['Mudar de peças', 'Ensaiar o exame completo', 'Parar de estudar'], 1, 'Ensaiar tudo seguido prepara o corpo e a cabeça para o dia.'),
      D('Grava-te a tocar a peça uma vez por semana. Vais notar o que ainda falta e o que já está bom.')]),

    Li('vio-5-5', 5, 'Vencer o nervosismo em palco', 12, 'Corpo, respiração e rotina', 'Ter um método simples para tocar em público com menos nervos.', [
      P('É normal ter nervos antes de tocar. O corpo liberta adrenalina: o coração acelera, as mãos tremem, a boca seca. A boa notícia: pode treinar-se. Quem toca muitas vezes em público aprende a usar essa energia a seu favor.'),
      S(['Respira devagar: inspira em quatro tempos, expira em seis, durante dois minutos antes de entrar.', 'Faz uma rotina fixa de preparação: afinar, aquecer duas escalas, ver o programa.', 'Visualiza os primeiros compassos: ouve-os e sente-os na mão antes de começar.', 'Toca para alguém em casa, depois para amigos, depois num palco pequeno. Cada vez é um passo.']),
      L(['Não pares se errares: continua. O público quase nunca repara.', 'Prepara-te com o tempo certo: chega cedo, mas não demasiado.', 'Depois do concerto, toma nota do que correu bem antes do que correu mal.']),
      Q('O que acontece ao corpo quando estamos nervosos?', ['Liberta adrenalina', 'Fica sem energia', 'Perde a audição'], 0, 'A adrenalina acelera o coração e pode fazer tremer as mãos.'),
      Q('Se errares uma nota a meio de uma peça…', ['Paras e recomeças', 'Continuas a tocar', 'Pedes desculpa ao público'], 1, 'Continuar é a regra de ouro em público.'),
      D('Simula concertos em casa: veste a roupa, afina, entra "em palco" e toca a peça de uma ponta à outra, sem parar.')]),

    Li('vio-5-6', 5, 'Estudar uma obra grande: concerto ou sonata', 16, 'Por secções, por camadas', 'Aprender uma obra longa de forma organizada, do início ao fim.', [
      P('Uma obra longa (um concerto ou uma sonata) assusta, mas estuda-se por <b>secções pequenas</b> e por <b>camadas</b>: primeiro as notas, depois a afinação, depois o ritmo, depois o carácter.'),
      S(['Ouve a obra inteira com a partitura à frente. Marca as secções (introdução, tema, desenvolvimento, final).', 'Divide em blocos de quatro a oito compassos. Estuda cada bloco devagar, só com o arco que precisas.', 'Marca as passagens difíceis e treina-as com variantes de ritmo e de arco.', 'Junta os blocos aos pares, depois a secção inteira, depois a obra, sempre com metrónomo.', 'No fim, toca com o acompanhamento (piano ou gravação) e ensaia a entrada e a saída de cada secção.']),
      L(['Estudo lento: metade do andamento, sem erros.', 'Ritmos de treino: pontuado, ao contrário, em grupos.', 'Memoriza por secções, não de uma só vez.']),
      Q('Como se estuda uma obra grande?', ['De uma só vez, do início ao fim', 'Por secções pequenas e por camadas', 'Só ouvindo'], 1, 'Dividir em blocos e acrescentar camadas é o método mais seguro.'),
      Q('Para uma passagem difícil, o que ajuda?', ['Tocá-la mais depressa', 'Treiná-la com variantes de ritmo e de arco', 'Evitá-la'], 1, 'Variar o ritmo e a arcada obriga o dedo e o ouvido a atenderem.'),
      D('Faz uma folha com o mapa da obra: secções, tonalidades e passagens difíceis. Vais ver o conjunto numa só vista.')]),

    Li('vio-p-9', 6, 'Cuidar do violino: cordas, cavalete e humidade', 8, 'O que fazer e o que deixar ao luthier', 'Saber manter o violino em bom estado e quando chamar um luthier.', [
      P('Um violino bem cuidado dura séculos. Quase tudo o que precisas fazer é <b>limpar</b>, <b>guardar</b> bem e <b>vigiar</b> pequenos sinais.'),
      S(['Depois de tocar, limpa o pó de breu do tampo e das cordas com um pano macio e seco.', 'Troca as cordas <b>uma de cada vez</b>, para o cavalete e a alma (peça interior) não se mexerem. As cordas duram, em média, de seis meses a um ano, conforme o uso.', 'Mantém o cavalete direito: visto de lado, deve estar perpendicular ao tampo. Se estiver inclinado, pede a um luthier.', 'Guarda o violino no estojo, com humidade entre 40% e 60%. Um humidificador no estojo ajuda no inverno.']),
      L(['Nunca deixes o violino no carro, ao sol ou junto a um aquecedor.', 'Se o violino começar a ranger, a descolar ou a zumbir, vai ao luthier.', 'Limpa o arco: não toques nas crinas com os dedos (a gordura estraga-as).']),
      Q('Como se trocam as cordas, de preferência?', ['Todas ao mesmo tempo', 'Uma de cada vez', 'Só as agudas'], 1, 'Assim o cavalete e a alma não se movem.'),
      Q('Qual é uma humidade boa para o violino?', ['10%', 'Entre 40% e 60%', '90%'], 1, 'Nem demasiado seco, nem demasiado húmido.'),
      D('Tira uma fotografia do cavalete na posição certa: ajuda a ver se algum dia mexe.')]),

    Li('vio-p-10', 6, 'Escolher o violino, o arco e o tamanho', 8, 'Tamanhos, preços e onde comprar', 'Saber como escolher um violino do tamanho certo e o que ver ao comprar.', [
      P('O violino existe em vários <b>tamanhos</b>: 1/16, 1/10, 1/8, 1/4, 1/2, 3/4 e 4/4 (inteiro). Os adultos usam quase sempre o 4/4. Para crianças e adolescentes, o tamanho certo depende do comprimento do braço.'),
      S(['Mede o braço esquerdo esticado, do pescoço até à palma da mão aberta. Compara com a tabela do vendedor ou com o professor.', 'Experimenta o violino: com o braço esticado, os dedos devem chegar à voluta sem esforço.', 'Compra num <b>luthier</b> ou numa loja especializada, mesmo para iniciantes. Um violino mal montado desanima.', 'Um conjunto de iniciação (violino, arco, estojo e breu) costuma servir bem para começar.']),
      L(['Arco: deve estar direito, com crina boa e vara sem empenos.', 'Queixeira e almofada: escolhe uma que fique confortável no teu pescoço.', 'Aluguer: muitas lojas alugam, útil enquanto crianças crescem.']),
      Q('Que tamanho usam normalmente os adultos?', ['3/4', '4/4', '1/2'], 1, 'O 4/4 é o tamanho inteiro, para adultos.'),
      Q('Onde comprar o primeiro violino?', ['Num luthier ou loja especializada', 'Num lugar qualquer, sem experimentar', 'Só online, sem ver'], 0, 'Um violino bem montado faz muita diferença para quem começa.'),
      D('Leva o teu professor, se tiveres um. Ele repara em pormenores que escapam a quem está a começar.')])
  ];
  novas.forEach(function (l) { if (!C.violino.some(function (x) { return x.id === l.id; })) C.violino.push(l); });
})();

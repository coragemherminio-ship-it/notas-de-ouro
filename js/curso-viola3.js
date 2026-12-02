/* Viola clássica: aulas que completam a escola (melodia e baixo, estilos, ouvido, posições, rasgueado, apoyando, história, exame, cuidados). */
(function () {
  'use strict';
  var C = window.CURSO; if (!C || !C.viola) return;
  // As partituras de viola escrevem-se uma oitava acima do que soa.
  function sobe(s) { return s.replace(/([_^=]*)([A-Ga-g])([,']*)/g, function (m, a, n, o) { if (o.indexOf(',') >= 0) return a + n + o.slice(1); if (n === n.toUpperCase()) return a + n.toLowerCase() + o; return a + n + o + "'"; }); }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function A(titulo, corpo, leg, comp, un, tempo) { return { t: 'abc', s: { titulo: titulo, tom: 'C', compasso: comp || '4/4', unidade: un || '1/4', tempo: tempo || 70, corpo: sobe(corpo) }, leg: leg }; }
  function Li(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }
  var novas = [
    Li('via-1-12', 1, 'Primeiras melodias nas duas primeiras cordas', 10, 'Mi, Fá, Sol e Si, Dó, Ré', 'Tocar uma melodia curta nas duas cordas mais agudas, com os dedos i e m alternados.', [
      P('As duas cordas mais <b>agudas</b> (1.ª e 2.ª) são as que mais se usam para melodias. Toca-as com os dedos <b>i</b> e <b>m</b> da mão direita, alternando, e com os dedos da mão esquerda a carregarem nos trastes.'),
      S(['Toca a 1.ª corda ao ar (Mi) e as notas Fá (1.º traste) e Sol (3.º traste).', 'Passa à 2.ª corda: Si (ao ar), Dó (1.º traste), Ré (3.º traste).', 'Toca a frase abaixo devagar, alternando i e m, sem apressar. O som deve ser igual em todas as notas.']),
      A('Primeira melodia', 'E F G F | E F G E | D C B, C | B,4 |]', 'Notas das duas primeiras cordas, com i e m alternados.'),
      L(['Dedos da mão esquerda curvos, perto do traste.', 'Mão direita: alterna i e m, nunca o mesmo dedo duas vezes seguidas.', 'Corpo relaxado, com a viola bem apoiada.']),
      Q('Que dedos tocam as cordas agudas em alternância?', ['O polegar', 'O i e o m', 'O mindinho'], 1, 'Alternar i e m dá regularidade e velocidade.'),
      Q('Qual é a 1.ª corda da viola?', ['A mais grave (Mi)', 'A mais aguda (Mi)', 'Lá'], 1, 'A 1.ª corda é a mais fina e aguda: Mi.'),
      D('Toca a frase de olhos fechados e ouve só o som: ele diz-te se os dedos estão certos.')]),

    Li('via-2-8', 2, 'Melodia e baixo: polegar e dedos juntos', 14, 'Duas vozes numa só mão', 'Tocar um baixo com o polegar e uma melodia com os dedos ao mesmo tempo.', [
      P('Na viola clássica, a mão direita pode tocar <b>duas coisas ao mesmo tempo</b>: o polegar (<b>p</b>) toca o baixo nas cordas graves e os dedos <b>i, m, a</b> tocam a melodia nas agudas. É o que torna a viola um instrumento tão completo.'),
      S(['Começa só com o polegar: toca a 5.ª corda (Lá) ao ar num pulso lento.', 'Junta a melodia: toca a 2.ª corda (Si) com o dedo m ao mesmo tempo que o polegar toca o baixo.', 'Alterna: baixo sozinho, melodia sozinha, os dois juntos.', 'Mantém o polegar estável e os dedos relaxados, sem aumentar o volume sem querer.']),
      A('Baixo e melodia', 'A,, B, A,, C | A,, D A,, B, |]', 'Alterna baixo (Lá ao ar) e melodia (Si, Dó, Ré).'),
      L(['O polegar toca para fora (para baixo, sem passar por cima das outras cordas).', 'O baixo deve ser mais suave do que a melodia.', 'Pára o baixo quando mudar de nota, para não misturar.']),
      Q('Que dedo toca normalmente o baixo?', ['O polegar (p)', 'O dedo a', 'O dedo i'], 0, 'O polegar toca as cordas graves.'),
      Q('Em melodia com baixo, o que deve soar mais forte?', ['O baixo', 'A melodia', 'As duas por igual'], 1, 'A melodia é a voz principal e deve destacar-se.'),
      D('Estuda cada voz isolada antes de as juntares.')]),

    Li('via-2-9', 2, 'Estilos: valsa, balada e bossa nova simples', 14, 'Ritmos para acompanhar', 'Tocar três padrões de acompanhamento simples e adaptá-los a uma canção.', [
      P('Com os acordes que já conheces, podes acompanhar muitos estilos. O que muda é o <b>ritmo da mão direita</b>. Três bons começos: a <b>valsa</b> (3/4), a <b>balada</b> (arpejos lentos) e a <b>bossa nova</b> (síncopa suave).'),
      S(['Valsa: toca o baixo no 1.º tempo e o acorde nos tempos 2 e 3. Conta "1, 2, 3".', 'Balada: dedilha o acorde em arpejo, do baixo para a 1.ª corda e de volta, com suavidade.', 'Bossa nova: toca o baixo com o polegar a marcar o pulso, e os dedos em padrão sincopado, com muito pouco volume.', 'Escolhe uma canção simples com dois ou três acordes e experimenta os três estilos.']),
      A('Valsa em Mi menor', '[E,,B,,G,] [E B,] [E B,] |]', 'Baixo no 1.º tempo, acorde nos tempos 2 e 3.', '3/4', '1/4', 90),
      Q('Em que compasso se toca a valsa?', ['2/4', '3/4', '4/4'], 1, 'A valsa tem três tempos por compasso.'),
      Q('O que varia entre estilos?', ['As notas do acorde', 'O ritmo da mão direita', 'A afinação'], 1, 'O mesmo acorde pode soar de maneiras muito diferentes.'),
      D('Grava-te a tocar um estilo e ouve o resultado: o ritmo deve ser regular.')]),

    Li('via-2-10', 2, 'Ouvido: afinar de ouvido e reconhecer acordes', 12, 'Ouvir antes de ver', 'Afinar a viola de ouvido e distinguir acordes maiores de menores.', [
      P('Com o tempo, o ouvido faz o trabalho do afinador. Um truque clássico: a corda <b>5.ª</b> (Lá) afina-se com a 6.ª no 5.º traste, e assim sucessivamente. A 2.ª (Si) afina-se com a 3.ª (Sol) no 4.º traste.'),
      S(['Afina a 6.ª corda (Mi) com um afinador ou diapasão.', 'Toca a 6.ª no 5.º traste e compara com a 5.ª ao ar: devem soar igual. Ajusta a 5.ª.', 'Repete com a 5.ª no 5.º traste e a 4.ª ao ar, e depois a 4.ª no 5.º e a 3.ª ao ar.', 'A 3.ª no 4.º traste dá a 2.ª ao ar, e a 2.ª no 5.º traste dá a 1.ª ao ar.', 'Treina a distinguir acordes: toca Mi maior e Mi menor e ouve a diferença na terça.']),
      L(['Quando duas cordas estão afinadas, o som é estável, sem "ondulações" (batimentos).', 'Afina sempre subindo de baixo para cima, para não ficar frouxo.', 'Confirma com o afinador no fim.']),
      Q('A 6.ª no 5.º traste soa igual a…', ['A 5.ª ao ar', 'A 1.ª ao ar', 'A 3.ª ao ar'], 0, 'É a regra para afinar a 5.ª corda.'),
      Q('Que corda se afina com a 3.ª no 4.º traste?', ['A 2.ª', 'A 4.ª', 'A 6.ª'], 0, 'A 3.ª no 4.º traste dá o Si da 2.ª corda.'),
      D('Faz isto todos os dias. Ao fim de duas semanas já o fazes sem pensar.')]),

    Li('via-3-5', 3, 'Posições: 1.ª, 2.ª, 5.ª e 7.ª', 14, 'Onde fica a mão no braço', 'Perceber o que é uma posição e tocar uma escala em duas posições diferentes.', [
      P('A <b>posição</b> diz onde a mão esquerda está no braço: é o número do traste onde se coloca o dedo 1. Na <b>1.ª posição</b>, o dedo 1 toca o 1.º traste; na <b>5.ª</b>, o 5.º; na <b>7.ª</b>, o 7.º. O traste 12 dá a mesma nota que a corda ao ar, uma oitava acima.'),
      S(['Toca a escala de Dó maior na 1.ª posição (mão a 1 traste do início).', 'Toca a mesma escala na 5.ª posição, numa só corda ou em cordas diferentes, e ouve que é a mesma música com sons de cordas distintos.', 'Muda de posição devagar, com o dedo a deslizar e a mão a acompanhar.', 'Procura o som certo para cada passagem e marca a posição na partitura (por exemplo, "V" para 5.ª).']),
      L(['Posição = traste do dedo 1.', 'A mesma nota pode estar em várias cordas e posições.', 'Escolhe a posição que facilita a passagem e dá o som que queres.']),
      Q('Na 5.ª posição, o dedo 1 toca…', ['O 1.º traste', 'O 5.º traste', 'O 12.º traste'], 1, 'A posição é dada pelo traste do dedo 1.'),
      Q('O traste 12 dá…', ['A mesma nota uma oitava acima', 'Uma nota mais grave', 'Nada'], 0, 'No 12.º traste a corda soa uma oitava acima do ar.'),
      D('Aprende a mesma frase em duas posições e ouve a diferença de timbre.')]),

    Li('via-3-6', 3, 'Rasgueado e o início do flamenco', 14, 'Ritmo com os dedos', 'Fazer um rasgueado simples e acompanhar um ritmo em compasso binário ou ternário.', [
      P('O <b>rasgueado</b> é tocar várias cordas de uma só vez, com um movimento rápido dos dedos da mão direita. É muito usado no flamenco e na música popular. Antes de começar, aquece a mão.'),
      S(['Dobra os dedos na palma da mão, com o polegar encostado ao indicador.', 'Abre-os um a um, do mindinho ao indicador, deixando cada um bater nas cordas. É um "rasgueo" de quatro batidas.', 'Faz um golpe de polegar para baixo: "p" desce pelas cordas graves.', 'Junta tudo num ritmo de quatro tempos com um acorde de Mi menor, devagar.']),
      L(['Não aperte a mão: relaxa.', 'Pratica com um acorde fácil, em Mi menor.', 'Mantém o pulso estável: bate o pé.']),
      Q('O que é um rasgueado?', ['Tocar várias cordas num só movimento rápido', 'Tocar uma só nota', 'Um tipo de afinação'], 0, 'É um movimento rápido dos dedos que toca várias cordas.'),
      Q('Em que estilo é muito usado?', ['Flamenco', 'Ópera', 'Música sacra apenas'], 0, 'O rasgueado é uma marca do flamenco.'),
      D('Faz o rasgueado em câmara lenta antes de o fazeres depressa.')]),

    Li('via-3-7', 3, 'Apoyando e tirando: dois toques de mão direita', 12, 'Som cheio ou som leve', 'Distinguir e tocar os dois toques fundamentais da guitarra clássica.', [
      P('Na viola clássica há dois modos de tocar a corda. No <b>tirando</b> (toque livre), o dedo toca a corda e segue em direção à palma, sem tocar na corda seguinte. No <b>apoyando</b> (toque apoiado), o dedo toca a corda e <b>descansa na corda de baixo</b>.'),
      S(['Toca a 2.ª corda em tirando: o dedo m dobra-se e sai em direção à palma. O som é leve e suave.', 'Toca a mesma corda em apoyando: o dedo m toca e pára na 1.ª corda (a de baixo, mais aguda). O som é mais forte e cheio.', 'Alterna os dois toques e ouve a diferença.', 'Em escalas rápidas e melodias, usa muitas vezes o apoyando. Em arpejos e acordes, o tirando.']),
      L(['Apoyando: som mais cheio, usado em melodias.', 'Tirando: som mais leve, usado em arpejos.', 'O polegar também pode fazer os dois toques.']),
      Q('No apoyando, o dedo…', ['Descansa na corda seguinte', 'Fica no ar', 'Toca duas cordas'], 0, 'Descansa na corda de baixo depois de tocar.'),
      Q('Que toque se usa normalmente em arpejos?', ['Tirando', 'Apoyando', 'Nenhum'], 0, 'O tirando é leve e deixa as cordas ressoar.'),
      D('Escolhe sempre o toque pelo som que queres, não pelo costume.')]),

    Li('via-3-8', 3, 'Cores do som: tasto, ponticello e dinâmica', 12, 'Mudar de timbre com a mão direita', 'Mudar a cor do som deslocando a mão direita e alterando a força do toque.', [
      P('A mão direita tem uma "paleta de cores". Tocar perto da <b>boca</b> (sobre o espelho, <i>tasto</i>) dá um som doce e redondo. Tocar perto do <b>cavalete</b> (<i>ponticello</i>) dá um som metálico e brilhante. Tocar no meio é o som normal.'),
      S(['Toca uma frase curta no ponto normal, perto da boca.', 'Repete-a mais perto do cavalete: ouve o som mais brilhante.', 'Repete-a sobre o espelho, perto do braço: ouve o som mais suave.', 'Junta a dinâmica: toca forte (<i>forte</i>) e suave (<i>piano</i>) alterando a força do toque, sem mudar o ritmo.']),
      L(['Perto do cavalete: som brilhante, metálico.', 'Sobre o espelho: som doce, suave.', 'A unha e a ponta do dedo definem a qualidade do som.']),
      Q('Tocar perto do cavalete dá um som…', ['Doce e redondo', 'Brilhante e metálico', 'Mais grave'], 1, 'Ponticello: brilhante e metálico.'),
      Q('Tocar sobre o espelho dá um som…', ['Mais suave e doce', 'Mais metálico', 'Mais forte'], 0, 'Tasto: suave e doce.'),
      D('Experimenta tocar a mesma frase com três cores diferentes e escolhe a que mais gostas.')]),

    Li('via-4-5', 4, 'Acordes de sétima e cifras', 14, 'Os acordes que enriquecem a canção', 'Ler cifras de acordes de sétima e tocar os mais comuns na posição aberta.', [
      P('Os acordes de <b>sétima</b> acrescentam uma quarta nota ao acorde. Soam mais ricos e dão movimento à música. As cifras indicam-nos: <b>G7</b>, <b>Cmaj7</b>, <b>Am7</b>, <b>Dm7</b>, <b>A7</b>, <b>D7</b>, <b>E7</b>.'),
      S(['Toca estas formas abertas: E7 (0 2 0 1 0 0), A7 (x 0 2 0 2 0), D7 (x x 0 2 1 2), G7 (3 2 0 0 0 1), Cmaj7 (x 3 2 0 0 0), Dm7 (x x 0 2 1 1).', 'Ouve a diferença entre cada acorde de sétima e o respetivo acorde simples.', 'Liga-os em sequência: Dm7, G7, Cmaj7 (o ii-V-I em Dó).']),
      L(['A cifra vem por cima da letra ou da melodia.', '"maj7" é a sétima maior (som doce); "7" é a sétima menor sobre acorde maior (som de tensão).', 'Aprende uma forma de cada vez.']),
      Q('Em Dó, o ii-V-I é…', ['Dm7 - G7 - Cmaj7', 'C - F - G', 'Am - Dm - G'], 0, 'Ré menor 7, Sol 7, Dó maior 7.'),
      Q('Qual acorde aberto tem a forma "3 2 0 0 0 1"?', ['G7', 'E7', 'D7'], 0, 'É o G7 aberto.'),
      D('Aprende primeiro G7 e Cmaj7: dão para tocar muitas canções.')]),

    Li('via-4-6', 4, 'A história da guitarra clássica e o seu repertório', 14, 'Do século XIX aos dias de hoje', 'Conhecer a história da guitarra clássica e os compositores a ouvir.', [
      P('A guitarra clássica (a nossa <b>viola clássica</b>) ganhou a forma atual no século XIX, graças ao construtor espanhol <b>Antonio de Torres</b>. Os grandes intérpretes e compositores deram-lhe um repertório próprio.'),
      L(['<b>Século XIX</b>: Fernando Sor, Mauro Giuliani, Matteo Carcassi, Francisco Tárrega (<i>Recuerdos de la Alhambra</i>).', '<b>Século XX</b>: Agustín Barrios Mangoré, Heitor Villa-Lobos, Andrés Segovia (intérprete que levou a guitarra às salas de concerto).', '<b>Concertos</b>: Joaquín Rodrigo, <i>Concerto de Aranjuez</i> (1939).', '<b>Hoje</b>: guitarristas e compositores vivos em muitos estilos.']),
      S(['Escolhe um compositor de cada século e ouve uma peça curta.', 'Repara na diferença: o XIX é mais cantabile e delicado, o XX traz cores novas.', 'Escolhe uma peça fácil de Sor ou de Carcassi para tocar.']),
      Q('Quem é o autor de "Recuerdos de la Alhambra"?', ['Tárrega', 'Segovia', 'Rodrigo'], 0, 'Francisco Tárrega compôs-a em 1896.'),
      Q('O intérprete que levou a guitarra às salas de concerto foi…', ['Andrés Segovia', 'Mauro Giuliani', 'Fernando Sor'], 0, 'Segovia foi o grande divulgador da guitarra clássica no século XX.'),
      D('Faz uma lista de dez peças de guitarra clássica que queiras tocar, da mais fácil para a mais difícil.')]),

    Li('via-4-7', 4, 'Escalas em todas as tonalidades na viola', 16, 'Um método para o braço todo', 'Organizar o estudo das escalas em várias posições e tonalidades.', [
      P('Na viola, o mesmo desenho de escala serve para muitas tonalidades: basta <b>mover o desenho</b> ao longo do braço. Por isso, aprender o padrão é mais útil do que decorar cada escala.'),
      S(['Aprende a escala de Dó maior na 1.ª posição e na 5.ª posição.', 'Move o mesmo desenho de uma posição para outra, e ouve as escalas de Ré e Mi maiores.', 'Faz o mesmo com a escala menor natural e a harmónica.', 'Junta escalas e arpejos: é um ótimo aquecimento.']),
      L(['Dedilhado da mão direita: alterna i e m, e ocasionalmente m e a.', 'Usa metrónomo e sobe de andamento devagar.', 'Estuda uma tonalidade por semana.']),
      Q('O que acontece se mudares o desenho da escala para outro traste?', ['Passa a ser outra tonalidade', 'Fica igual', 'Soa a corda ao ar'], 0, 'Mover o desenho muda a tonalidade.'),
      Q('Quantas vezes estudas cada tonalidade?', ['Uma só vez', 'Uma por semana, com revisão', 'Todas num dia'], 1, 'Um ritmo regular dá resultados duradouros.'),
      D('Uma tonalidade bem estudada vale mais do que cinco mal tocadas.')]),

    Li('via-4-8', 4, 'Tocar em duo e acompanhar o canto', 14, 'Ouvir e responder', 'Acompanhar um cantor ou outro instrumento com acordes e ritmo.', [
      P('A viola é um instrumento ideal para <b>acompanhar</b>: o canto, uma flauta, um violino. O acompanhador mantém o pulso, escolhe o acorde certo e deixa espaço ao solista.'),
      S(['Combina a tonalidade e o andamento com o solista antes de começar.', 'Toca o padrão de acompanhamento com suavidade, mais baixo do que a voz.', 'Olha e respira com o solista: dás a entrada com o gesto.', 'Troca os acordes a tempo, sem parar o ritmo.']),
      L(['Menos é mais: poucos acordes, bem tocados.', 'Se o cantor mudar o andamento, segue-o.', 'Tem sempre o afinador por perto.']),
      Q('O que faz um bom acompanhador?', ['Toca mais alto que o solista', 'Segue o solista e mantém o pulso', 'Muda de tonalidade'], 1, 'O acompanhador apoia e mantém o pulso.'),
      Q('Antes de começar é bom…', ['Combinar tonalidade e andamento', 'Tocar sem ensaiar', 'Mudar a afinação'], 0, 'Combinar evita surpresas.'),
      D('Procura alguém para tocares uma vez por semana: é o melhor treino.')]),

    Li('via-5-4', 5, 'Preparar um exame de grau', 16, 'Escalas, peças, leitura e ouvido', 'Perceber o que se pede num exame de grau e organizar a preparação.', [
      P('Em muitos países existem <b>exames de grau</b> (do 1 ao 8, e diplomas) em escolas de música e conservatórios. As provas costumam ter quatro partes: <b>escalas e arpejos</b>, <b>peças</b>, <b>leitura à primeira vista</b> e <b>ouvido</b>.'),
      S(['Pede ao professor ou à escola o programa do grau.', 'Divide o estudo: dez minutos de escalas, vinte a trinta em peças, cinco em leitura, cinco em ouvido.', 'Faz um calendário de oito a doze semanas, uma peça de cada vez, com gravações semanais.', 'Nas duas últimas semanas, ensaia o exame completo.']),
      L(['Escolhe peças que mostrem o teu melhor.', 'Treina a leitura à primeira vista todos os dias.', 'Para o ouvido, usa o treino de ouvido do Saxovyon.']),
      Q('Que quatro partes costuma ter um exame de grau?', ['Só peças', 'Escalas, peças, leitura e ouvido', 'Só leitura'], 1, 'São as quatro áreas habituais.'),
      Q('Nas últimas semanas é bom…', ['Mudar de peças', 'Ensaiar o exame completo', 'Parar'], 1, 'Ensaiar tudo seguido prepara o corpo e a cabeça.'),
      D('Grava-te uma vez por semana a tocar a peça.')]),

    Li('via-5-5', 5, 'Vencer o nervosismo em palco', 12, 'Corpo, respiração e rotina', 'Ter um método simples para tocar em público com menos nervos.', [
      P('É normal ter nervos antes de tocar. O corpo liberta adrenalina: o coração acelera, as mãos suam e podem tremer. Na viola, mãos suadas dificultam o toque: tudo isto se treina.'),
      S(['Respira devagar: inspira em quatro tempos, expira em seis, durante dois minutos.', 'Faz uma rotina fixa: afinar, aquecer as mãos, ver o programa.', 'Leva um pano para secar as mãos e confirma a afinação antes de entrar.', 'Toca para alguém em casa, depois para amigos, depois num palco pequeno.']),
      L(['Não pares se errares.', 'Ajusta o banco e o apoio de pé antes de começar.', 'Depois do concerto, anota o que correu bem antes do que correu mal.']),
      Q('O que liberta o corpo quando estamos nervosos?', ['Adrenalina', 'Cansaço', 'Fome'], 0, 'A adrenalina acelera o coração.'),
      Q('Se errares a meio da peça…', ['Paras e recomeças', 'Continuas a tocar', 'Pedes desculpa'], 1, 'Continuar é a regra de ouro.'),
      D('Simula concertos em casa: roupa, entrada e peça de uma ponta à outra.')]),

    Li('via-5-6', 5, 'Estudar e memorizar uma obra grande', 16, 'Por secções, por camadas', 'Aprender e memorizar uma obra longa de forma organizada.', [
      P('Uma obra longa estuda-se por <b>secções pequenas</b> e por <b>camadas</b>: notas, dedilhado das duas mãos, ritmo, carácter. A memória apoia-se em quatro formas: visual, auditiva, motora e analítica.'),
      S(['Ouve a obra inteira com a partitura. Marca as secções.', 'Estuda blocos de quatro a oito compassos, uma mão de cada vez e depois as duas.', 'Treina passagens difíceis com variantes de ritmo.', 'Memoriza por secções: toca sem partitura um bloco, depois junta-o ao anterior.', 'Analisa a harmonia e a forma: saber para onde vai a música ajuda a lembrar.']),
      L(['Estudo lento: metade do andamento.', 'Começa a memorizar a meio da peça, não só no princípio.', 'Toca de memória em lugares diferentes.']),
      Q('Como se estuda uma obra grande?', ['De uma vez só', 'Por secções e por camadas', 'Só a ouvir'], 1, 'Dividir em blocos é o método mais seguro.'),
      Q('Que formas de memória ajudam o guitarrista?', ['Visual, auditiva, motora e analítica', 'Só motora', 'Nenhuma'], 0, 'Combinar várias formas dá mais segurança.'),
      D('Começa a memorizar logo depois de aprenderes as notas.')]),

    Li('via-6-6', 6, 'Trocar as cordas e cuidar do braço', 8, 'Passo a passo', 'Saber trocar as cordas de nylon e manter o braço em bom estado.', [
      P('As cordas de nylon gastam-se: perdem brilho e afinam mal. Quem toca todos os dias troca-as de <b>três em três a seis em seis meses</b>. Trocar cordas é fácil, mas pede cuidado.'),
      S(['Afrouxa uma corda e retira-a do cavalete e da cravelha.', 'Prende a ponta nova ao cavalete com o nó próprio (passa pelo orifício e dá duas voltas, segurando com a própria corda).', 'Enrola-a na cravelha com poucas voltas, para o lado de dentro, e estica devagar até à afinação.', 'As cordas novas esticam-se nos primeiros dias: afina várias vezes até estabilizar.']),
      L(['Troca uma corda de cada vez, para não perder a posição do cavalete.', 'Limpa o espelho com um pano macio.', 'Se o braço empenar ou os trastes saltarem, leva ao luthier.']),
      Q('De quanto em quanto tempo se trocam as cordas de nylon?', ['De 3 a 6 meses, conforme o uso', 'Todos os dias', 'Nunca'], 0, 'Depende de quanto se toca.'),
      Q('O que acontece às cordas novas nos primeiros dias?', ['Esticam e desafinam', 'Ficam sempre afinadas', 'Partem logo'], 0, 'É normal reafinar nos primeiros dias.'),
      D('Guarda um conjunto de cordas sobresselentes no estojo.')]),

    Li('via-6-7', 6, 'Mãos saudáveis: prevenir dores e lesões', 8, 'Postura, pausas e aquecimento', 'Saber prevenir dores nas mãos, pulsos, ombros e costas ao tocar viola.', [
      P('Tocar muitas horas, com tensão, pode causar dores nas mãos, nos pulsos, nos ombros e nas costas. A prevenção é simples: <b>postura</b>, <b>pausas</b> e <b>aquecimento</b>.'),
      S(['Senta-te com a viola equilibrada e as costas direitas. Usa o apoio de pé ou o suporte, para o braço não ficar tenso.', 'Aquece as mãos antes de tocar: abre e fecha os dedos, roda os pulsos, esfrega as palmas.', 'Faz uma pausa de cinco minutos a cada trinta ou quarenta minutos de estudo.', 'Se sentires dor (e não só cansaço), pára e consulta um profissional de saúde.']),
      L(['Tensão não é força: dedos soltos tocam melhor.', 'Respira ao tocar.', 'Alterna o tipo de estudo: lento, rápido, de ouvido.']),
      Q('O que fazer quando sentes dor ao tocar?', ['Tocar mais forte', 'Parar e consultar um profissional', 'Ignorar'], 1, 'Dor é um aviso: pára.'),
      Q('Para que serve o apoio de pé?', ['Para elevar a perna e equilibrar a viola', 'Para enfeitar', 'Para afinar'], 0, 'Eleva a perna esquerda e deixa o braço mais solto.'),
      D('Programa um alarme para as pausas.')])
  ];
  novas.forEach(function (l) { if (!C.viola.some(function (x) { return x.id === l.id; })) C.viola.push(l); });
})();

/* Curso de bateria, parte 2: mais aulas de leitura, estilos, técnica e prática. Os ritmos ouvem-se e veem-se na grelha. */
(function () {
  'use strict';
  var C = window.CURSO && window.CURSO.bateria; if (!C) return;
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function K(a, x) { return { t: 'link', a: a, x: x }; }
  function R(o) { var r = { t: 'rbat' }; for (var k in o) r[k] = o[k]; return r; }
  function Li(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }
  C.push(
    Li('bat-1-11', 1, 'Pausas: o silêncio também se toca', 8, 'Contar o que não se toca', 'Perceber as pausas na pauta de bateria.', [
      P('Na pauta, uma <b>pausa</b> é um sinal de silêncio com a mesma duração de uma nota. Na bateria o silêncio é muito importante: um ritmo é feito tanto dos toques como dos espaços entre eles.'),
      L(['<b>Pausa de semínima</b>: um tempo de silêncio.', '<b>Pausa de colcheia</b>: meio tempo de silêncio.', '<b>Pausa de semicolcheia</b>: um quarto de tempo de silêncio.']),
      P('Quando uma peça tem pausa, <b>continua a contar</b> em voz baixa e deixa essa peça calada. No rock básico, o bombo e a caixa têm pausas nos tempos em que não tocam.'),
      R({ n: 'Os quadrados vazios são as pausas', bpm: 70, dica: 'Repara nos quadrados vazios da caixa: são silêncios que tens de contar.', p: { hh: [0, 2, 4, 6, 8, 10, 12, 14], caixa: [4, 12] } }),
      Q('O que fazes numa pausa?', ['Continuas a contar e não tocas', 'Paras de contar', 'Tocas mais forte'], 0, 'O tempo continua, só a peça fica calada.'),
      D('Se contares em voz alta "1 e 2 e 3 e 4 e", as pausas deixam de ser difíceis.')]),
    Li('bat-2-9', 2, 'Compassos de 3/4 e de 6/8', 10, 'A valsa e o ritmo em seis', 'Conhecer outros compassos além do 4/4.', [
      P('Nem toda a música tem quatro tempos. Na <b>valsa</b> o compasso é de <b>3/4</b>: contas "1, 2, 3", com o acento no primeiro. O compasso de <b>6/8</b> tem seis colcheias, normalmente agrupadas em dois grupos de três: "<b>1</b> 2 3 <b>4</b> 5 6".'),
      L(['<b>3/4</b>: bombo no 1, caixa ou charleston no 2 e no 3.', '<b>6/8</b>: bombo no 1, caixa no 4, charleston em todas as colcheias.', 'O número de cima diz quantos tempos há; o de baixo diz que figura vale um tempo.']),
      P('Os ritmos desta escola estão em 4/4. Para treinar 3/4 e 6/8, usa o metrónomo e bate o pé a contar em voz alta.'),
      K('#metro', 'Abrir o metrónomo'),
      Q('Quantos tempos tem um compasso de 3/4?', ['Três', 'Quatro', 'Seis'], 0, 'O 3/4 tem três tempos, como a valsa.'),
      D('Aprende a sentir o acento no primeiro tempo: é ele que diz onde o compasso recomeça.')]),
    Li('bat-2-10', 2, 'Ler um groove completo na pauta', 10, 'Compasso a compasso', 'Ler um ritmo inteiro na pauta de bateria.', [
      P('Ler um <b>groove</b> (um ritmo) na pauta faz-se sempre pela mesma ordem. Assim não te perdes.'),
      S(['Olha para a legenda: vê onde está escrita cada peça.', 'Vê o compasso (4/4) e o andamento.', 'Lê só o charleston ou o ride (os X de cima).', 'Lê só a caixa.', 'Lê só o bombo (as notas de baixo).', 'Junta as peças duas a duas e depois todas.', 'Repara se há repetições (dois pontos) e acentos.']),
      R({ id: 'rock' }),
      P('Compara a grelha com a pauta: cada quadrado dourado corresponde a uma nota na pauta, no tempo certo.'),
      K('#mapas', 'Ver a pauta de bateria'),
      Q('Por onde se começa a ler um groove?', ['Pela legenda', 'Pelo último compasso', 'Pelo bombo'], 0, 'A legenda diz onde está escrita cada peça.'),
      D('Lê sempre devagar: velocidade só depois de saberes o que está escrito.')]),
    Li('bat-2-11', 2, 'Punk e rock rápido', 9, 'Pulso firme e relaxado', 'Tocar um ritmo rápido sem tensão.', [
      P('O rock rápido e o <b>punk</b> usam o mesmo desenho do rock básico, mas depressa. O desafio já não é a coordenação: é manter o pulso <b>relaxado</b>.'),
      R({ id: 'punk' }),
      S(['Começa a 90 batimentos por minuto e só sobes de 5 em 5.', 'Mantém os ombros e o pulso soltos.', 'Deixa a baqueta ressaltar em vez de a empurrar.', 'Faz pausas de 30 segundos: a tensão acumula-se.']),
      Q('O que é mais importante num ritmo rápido?', ['Estar relaxado', 'Bater com força', 'Fechar os olhos'], 0, 'A tensão trava a velocidade e causa dores.'),
      D('Se a mão começar a doer, pára. Dor não é treino.')]),
    Li('bat-3-5', 3, 'Funk: semicolcheias no charleston', 11, 'Mão regular, bombo a dançar', 'Tocar um groove de funk.', [
      P('No <b>funk</b> o charleston toca <b>todas as semicolcheias</b>, quatro por tempo, e o bombo e a caixa criam o balanço por baixo. É um bom exercício de independência.'),
      R({ id: 'funk' }),
      S(['Toca só o charleston em semicolcheias, bem devagar, com o metrónomo.', 'Junta a caixa no 2 e no 4.', 'Junta o bombo no 1.', 'Acrescenta os outros bombos um de cada vez.']),
      D('Acentua um pouco os toques do charleston que caem nos tempos. Dá-lhe vida.')]),
    Li('bat-3-6', 3, 'Hip-hop e meio tempo', 9, 'Pesado e com balanço', 'Tocar ritmos mais lentos e pesados.', [
      P('No <b>hip-hop</b> e no <b>meio tempo</b> (half-time) o ritmo parece mais lento e pesado. No meio tempo a caixa toca só no 3.º tempo.'),
      R({ id: 'hiphop' }), R({ id: 'meiotempo' }),
      Q('Em que tempo toca a caixa no meio tempo?', ['No terceiro', 'No segundo e no quarto', 'No primeiro'], 0, 'A caixa toca só no 3.º tempo.'),
      D('Num ritmo lento nota-se qualquer falha de tempo. Treina com metrónomo.')]),
    Li('bat-3-7', 3, 'Reggae: o "one drop"', 8, 'O primeiro tempo vazio', 'Perceber o ritmo de reggae.', [
      P('No reggae mais tradicional o ritmo chama-se <b>one drop</b>: o bombo e a caixa tocam juntos no <b>3.º tempo</b> e o 1.º fica vazio. O charleston mantém as colcheias.'),
      R({ id: 'reggae' }),
      D('Aprender a deixar o 1.º tempo vazio é um bom treino de contagem.')]),
    Li('bat-3-8', 3, 'Shuffle e blues: tocar o balanço', 10, 'Pôr a contagem em três na bateria', 'Tocar um shuffle simples.', [
      P('Já sabes contar em três (aula anterior). No <b>shuffle</b> tocas só a <b>primeira</b> e a <b>terceira</b> parte de cada tempo, e isso cria o balanço "saltitante". Toca-se em "1" e em "a": "1 (e) a 2 (e) a 3 (e) a 4 (e) a".'),
      S(['Bate o pé em cada tempo e diz "1 e a 2 e a 3 e a 4 e a".', 'Toca no charleston só no "1" e no "a" de cada tempo.', 'Põe a caixa no 2 e no 4 e o bombo no 1 e no 3.', 'Começa muito devagar e só depois sobes o andamento.']),
      P('O shuffle é a base do <b>blues</b>, que costuma ter 12 compassos a repetir-se. Quando o shuffle estiver firme, treina-o durante vários compassos seguidos, sem acelerar.'),
      P('Esta aula não tem grelha de ritmos: o shuffle precisa de uma grelha em tercinas, que ainda não temos. Usa o metrónomo e os vídeos de exemplo.'),
      D('Ouve blues clássico para sentir o balanço antes de tocares.')]),
    Li('bat-3-9', 3, 'O ride no refrão', 8, 'Abrir o som', 'Usar o ride para dar mais energia.', [
      P('Muitas músicas usam o charleston nas estrofes e o <b>ride</b> nos refrões, porque o som abre e enche. Tocas o mesmo desenho, mas noutra peça.'),
      R({ id: 'rockride' }),
      D('Ao mudar para o ride, mantém o mesmo andamento.')]),
    Li('bat-3-10', 3, 'Preenchimentos pelos toms', 10, 'Descer do agudo ao grave', 'Fazer preenchimentos mais completos.', [
      P('Um preenchimento tem quase sempre uma <b>ideia de direção</b>: sobe ou desce pelos toms. O mais usado é descer do tom agudo para o tom de chão.'),
      R({ id: 'fill2' }),
      S(['Toca o rock básico durante três compassos.', 'No quarto compasso, toca o preenchimento.', 'Entra no compasso seguinte com um prato e o bombo.']),
      D('O mais difícil é voltar ao ritmo no tempo certo. Treina a entrada, não só o preenchimento.')]),
    Li('bat-4-4', 4, 'A mão mais fraca', 8, 'Igualar as duas mãos', 'Treinar a mão menos hábil.', [
      P('A maioria das pessoas tem uma mão mais fraca. Para o ritmo ficar regular, as duas têm de soar iguais.'),
      S(['Toca no pad toques simples só com a mão mais fraca, 1 minuto.', 'Alterna D E D E, a ouvir se os dois lados soam iguais.', 'Treina todos os dias, 5 minutos.']),
      D('Treinar a mão fraca nota-se em semanas, não em dias. Paciência.')]),
    Li('bat-4-5', 4, 'O pé do bombo: técnica', 9, 'Ressaltar e relaxar', 'Melhorar o toque do pedal.', [
      P('O toque do bombo pode fazer-se com o pé todo assente (mais controlo) ou com o calcanhar levantado (mais força). Escolhe a que te dá o melhor som e menos cansaço.'),
      S(['Toca bombos lentos e iguais, a 60 batimentos por minuto.', 'Deixa o batedor ressaltar na pele.', 'Experimenta as duas técnicas e ouve a diferença.', 'Regula a tensão da mola do pedal ao teu gosto.']),
      D('Um pedal bem regulado poupa muito esforço.')]),
    Li('bat-4-6', 4, 'Tocar com metrónomo e gravar-te', 9, 'A verdade sobre o teu tempo', 'Usar o metrónomo e a gravação para melhorar.', [
      S(['Põe o metrónomo a um andamento fácil.', 'Grava-te com o telemóvel durante 1 minuto.', 'Ouve: o ritmo fica sempre em cima do clique?', 'Repete, a ouvir os pontos onde corres ou atrasas.']),
      K('#metro', 'Abrir o metrónomo'),
      D('Gravar-se é o melhor professor: o ouvido não mente.')]),
    Li('bat-5-3', 5, 'Jazz: ride, caixa e balanço (noções)', 10, 'O ride em tercina', 'Conhecer o ponto de partida da bateria de jazz.', [
      P('Na bateria de jazz o <b>ride</b> faz o padrão base, em tercinas ("ding, ding-da, ding, ding-da"), o charleston marca o 2 e o 4 com o pedal, e a caixa e o bombo conversam com os outros músicos. É um mundo à parte e pede muita escuta.'),
      P('Aqui só damos as noções iniciais; o jazz aprende-se melhor com um professor e muita audição.'),
      K('#artistas', 'Ouvir mestres do jazz (Art Blakey, Max Roach)'),
      D('Ouve muito jazz antes de tentares tocar: o balanço aprende-se a ouvir.')]),
    Li('bat-5-4', 5, 'Ritmos tradicionais e populares', 9, 'Samba, bossa e música portuguesa', 'Conhecer ritmos de outras tradições.', [
      P('Muitas tradições têm os seus ritmos de percussão: o <b>samba</b> e a <b>bossa nova</b> (Brasil), o <b>rock</b> e o <b>funk</b> (EUA), o <b>reggae</b> (Jamaica). Em Portugal, a música popular usa o bombo e a caixa, como no <b>zé-pereira</b> (bombos e caixas).'),
      P('Estes ritmos aprendem-se melhor ouvindo e imitando. Procura vídeos de cada estilo e treina primeiro a pulsação.'),
      D('Aprender um estilo novo começa por ouvir: copia o balanço antes de copiar as notas.')]),
    Li('bat-5-5', 5, 'Montar o teu repertório', 9, 'Do estudo ao palco', 'Organizar músicas e ritmos para tocar.', [
      S(['Escolhe cinco músicas ou ritmos que domines.', 'Põe-nos por ordem, dos mais calmos aos mais enérgicos.', 'Treina as passagens entre eles (os finais e as entradas).', 'Ensaia tudo de seguida, com metrónomo.', 'Grava-te e corrige.']),
      D('Um repertório curto e bem tocado vale mais do que um longo e hesitante.')])
  );
})();

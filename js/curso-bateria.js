/* Curso de bateria: níveis 0 a 5 e prática. Os ritmos ouvem-se e veem-se numa grelha (sons sintetizados no aparelho). */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
window.CURSO.bateria = window.CURSO.bateria || [];
(function () {
  'use strict';
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function V() { return { t: 'virtual' }; }
  function K(a, x) { return { t: 'link', a: a, x: x }; }
  function R(o) { var r = { t: 'rbat' }; for (var k in o) r[k] = o[k]; return r; }
  function Li(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }
  var C = window.CURSO.bateria;
  var H8 = [0, 2, 4, 6, 8, 10, 12, 14];

  /* ---------- Nível 0 · Iniciação ---------- */
  C.push(
    Li('bat-0-1', 0, 'Antes de começar: o que precisas', 7, 'Baquetas, banco e proteção para os ouvidos', 'Saber o que é preciso para começar a tocar bateria.', [
      P('A bateria é um conjunto de tambores e pratos que se tocam com <b>baquetas</b> e com <b>dois pedais</b>. Não precisas de uma bateria completa para começar.'),
      L(['<b>Baquetas</b>: um par de tamanho médio (as mais usadas para iniciar são as 5A).', '<b>Um pad de estudo</b> (uma superfície de borracha) ou uma almofada: serve para treinar sem fazer barulho.', '<b>Uma bateria</b>, acústica ou eletrónica. A eletrónica é muito mais silenciosa.', '<b>Um banco de bateria</b>, que se regula em altura.', '<b>Protetores para os ouvidos</b>: a bateria é muito alta e os ouvidos não se curam. Usa-os sempre que tocares numa bateria acústica.']),
      Q('Porque deves usar protetores para os ouvidos?', ['Porque a bateria acústica é muito alta', 'Porque aquece', 'Porque pesa'], 0, 'O barulho pode danificar a audição para sempre.'),
      D('Se vives num prédio ou não tens onde tocar alto, começa por um pad de estudo e uma bateria eletrónica.')]),
    Li('bat-0-2', 0, 'Primeiro dia: 15 minutos', 8, 'Só ouvir, contar e bater o tempo', 'Fazer uma primeira sessão curta, sem pressão.', [
      S(['Senta-te num banco ou cadeira, com os pés no chão.', 'Abre a bateria virtual e toca em cada peça, uma de cada vez, para ouvir como soa.', 'Põe o Metrónomo a 60 e bate uma palma em cada clique.', 'Com uma baqueta (ou com as mãos) bate na coxa no tempo, a contar "1, 2, 3, 4".', 'Descansa os braços. Se sentires tensão nos ombros, pára.']),
      V(),
      D('Acaba sempre com uma coisa que corre bem. Fica a vontade de voltar.')]),
    Li('bat-0-3', 0, 'Pulsação: o tempo que não pára', 7, 'Contar 1-2-3-4', 'Sentir e contar a pulsação.', [
      P('Tudo na música bateria assenta na <b>pulsação</b>: o "tum, tum, tum, tum" regular que sentes quando bates o pé. Conta-se <b>1, 2, 3, 4</b> e volta-se ao 1. Um grupo de quatro tempos chama-se <b>compasso</b>.'),
      R({ n: 'Quatro tempos na caixa', bpm: 70, dica: 'Um toque em cada tempo: 1, 2, 3, 4.', p: { caixa: [0, 4, 8, 12] } }),
      Q('Quantos tempos tem um compasso de 4/4?', ['Quatro', 'Dois', 'Oito'], 0, 'Conta-se 1, 2, 3, 4.'),
      K('#metro', 'Abrir o Metrónomo'),
      D('Bate o pé no chão enquanto tocas: o pé guarda o tempo e as mãos podem enfeitar.')])
  );

  /* ---------- Nível 1 · Primeiros passos ---------- */
  C.push(
    Li('bat-1-1', 1, 'As partes da bateria', 9, 'Cada peça, com o seu nome', 'Dar nome às peças da bateria e saber para que serve cada uma.', [
      P('Uma bateria básica tem <b>bombo, caixa, dois tons, tom de chão, charleston e pratos</b>. Vamos conhecer cada peça, vista de cima, como a vê quem toca.'),
      { t: 'partes', f: 'img/bateria-cima.jpg?v=208', alt: 'Bateria dourada e preta vista de cima', leg: 'Bateria (imagem gerada com inteligência artificial). Toca num número ou numa parte da lista.', pts: [
        [26.1, 14.4, 'Prato de ataque (crash)', 'Som forte, que acaba depressa. Marca o início de uma parte.'],
        [79.1, 19.1, 'Prato de condução (ride)', 'Som mais fino e contínuo, para manter o ritmo.'],
        [13.4, 44.1, 'Charleston (hi-hat)', 'Dois pratos que se fecham com o pedal da esquerda. Toca-se com a baqueta.'],
        [32.2, 48.4, 'Caixa', 'O tambor de som seco. Marca o 2.º e o 4.º tempo.'],
        [43.9, 30.6, 'Tom agudo', 'Tambor pequeno e agudo, usado nos preenchimentos.'],
        [60.9, 31.6, 'Tom médio', 'Um pouco mais grave que o tom agudo.'],
        [53, 48.4, 'Bombo', 'O tambor grande e grave, tocado com o pedal do pé direito.'],
        [76.4, 54.1, 'Tom de chão', 'O tambor mais grave de cima. Tem pernas e apoia-se no chão.'],
        [52.8, 58.1, 'Pedal do bombo', 'O pé direito carrega aqui para bater no bombo.'],
        [25.6, 68.1, 'Pedal do charleston', 'O pé esquerdo carrega aqui para fechar os pratos do charleston.'],
        [51.6, 73.1, 'Banco', 'Onde te sentas. Regula-o à tua altura.'],
        [27.2, 29.4, 'Suporte de prato', 'Segura o prato e regula-se em altura e inclinação.']] },
      P('Os tambores têm uma <b>pele</b> (a superfície onde se bate) em cima e, muitas vezes, outra por baixo. A caixa tem ainda uma <b>esteira</b> (fios de metal) por baixo, que dá o som seco.'),
      Q('Que peça se toca com o pé direito?', ['O bombo', 'A caixa', 'O ride'], 0, 'O pedal do bombo toca-se com o pé direito.'),
      D('Muitos bateristas chamam "peças" a cada elemento da bateria e "kit" ao conjunto todo.')]),
    Li('bat-1-2', 1, 'Postura: como te sentares', 8, 'Costas direitas, peças à tua altura', 'Sentar-te e ajustar a bateria ao teu corpo.', [
      P('Uma boa postura dá-te liberdade e evita dores. A bateria ajusta-se a ti, não tu a ela.'),
      S(['Senta-te na parte da frente do banco, com as costas direitas.', 'A altura do banco deve deixar as coxas ao nível ou um pouco abaixo dos joelhos.', 'Os pés assentam bem nos pedais: o direito no bombo, o esquerdo no charleston.', 'A caixa fica à altura da cintura, um pouco inclinada para ti.', 'Os cotovelos ficam perto do corpo e os ombros descontraídos.']),
      Q('Onde deve estar a caixa?', ['Mais ou menos à altura da cintura', 'À altura da cabeça', 'No chão'], 0, 'A caixa fica à altura da cintura, ligeiramente inclinada.'),
      D('Grava um vídeo curto a tocar de lado: vês logo se as costas ou os ombros estão tensos.')]),
    Li('bat-1-3', 1, 'As baquetas: como pegar', 9, 'A pega simétrica', 'Pegar nas baquetas de forma correta.', [
      P('Há várias maneiras de pegar nas baquetas. A mais simples para começar é a <b>pega simétrica</b>: as duas mãos seguram da mesma maneira.'),
      S(['Encontra o ponto de equilíbrio da baqueta, mais ou menos a um terço da ponta de trás.', 'Aperta a baqueta suavemente entre o polegar e o indicador. É o <b>ponto de apoio</b>.', 'Os outros dedos envolvem a baqueta, sem a apertar.', 'Deixa a baqueta <b>ressaltar</b> na pele: ela volta sozinha, e tu só a levantas.', 'O pulso faz o movimento. O braço quase não se mexe.']),
      Q('Como se deve segurar a baqueta?', ['Com suavidade, deixando-a ressaltar', 'Com toda a força', 'Só com o polegar'], 0, 'Uma pega solta deixa a baqueta ressaltar e cansa menos.'),
      D('Treina primeiro no pad, devagar, a ouvir se os dois lados soam iguais.')]),
    Li('bat-1-4', 1, 'Afinar as peles (noções)', 8, 'Esticar de maneira uniforme', 'Perceber como se afinam os tambores.', [
      P('Na bateria não se afinam notas exatas como numa guitarra, mas é importante que os tambores soem bem. Afinar é ajustar a <b>tensão da pele</b> com os parafusos (tensores) à volta do aro.'),
      S(['Com os dedos, aperta todos os tensores até ficarem em contacto com o aro.', 'Dá um quarto de volta a cada tensor, em estrela (um de um lado, o oposto a seguir).', 'Bate com o dedo perto de cada tensor e ouve: o som deve ser igual em todos.', 'Mais tensão = som mais agudo. Menos tensão = som mais grave.', 'Pede ajuda a um baterista ou a uma loja da primeira vez.']),
      Q('O que acontece ao apertar a pele?', ['O som fica mais agudo', 'O som fica mais grave', 'Nada'], 0, 'Mais tensão dá um som mais agudo.'),
      D('Muda uma pele de cada vez e não mexas na esteira da caixa sem saberes o que fazes.')]),
    Li('bat-1-5', 1, 'Ler a pauta de bateria', 9, 'Cada linha é uma peça', 'Perceber como se escreve a bateria.', [
      P('A bateria escreve-se numa pauta de cinco linhas, mas <b>cada linha e cada espaço é uma peça</b>, não uma nota. Os pratos escrevem-se com um <b>X</b> e os tambores com uma <b>bola</b>.'),
      L(['O <b>bombo</b> escreve-se no espaço mais baixo.', 'A <b>caixa</b> escreve-se no 3.º espaço.', 'O <b>charleston</b> escreve-se com X, acima da pauta.', 'O <b>ride</b> escreve-se com X, na linha de cima.', 'Os <b>toms</b> escrevem-se com bolas entre a caixa e o ride.']),
      K('#mapas', 'Ver a pauta de bateria em Onde fica cada nota'),
      Q('Como se escrevem os pratos?', ['Com um X', 'Com uma bola vazia', 'Com um quadrado'], 0, 'Os pratos escrevem-se com X.'),
      D('Em alguns livros as peças ficam noutras linhas: confirma sempre a legenda no início da partitura.')]),
    Li('bat-1-6', 1, 'O charleston e o pedal', 8, 'Abrir e fechar os pratos', 'Usar o pedal do charleston.', [
      P('O <b>charleston</b> tem dois pratos, um sobre o outro. Com o <b>pedal esquerdo</b> fechas os pratos e com a baqueta tocas em cima.'),
      L(['<b>Fechado</b> (pedal carregado): som curto e seco, o mais usado no ritmo.', '<b>Aberto</b> (pedal solto): som mais longo e a chiar.', '<b>Só o pedal</b>: o som de os dois pratos a baterem um no outro.']),
      R({ n: 'Charleston fechado em colcheias', bpm: 80, dica: 'Oito toques por compasso, a meia pulsação.', p: { hh: H8 } }),
      Q('O que faz o pedal do charleston?', ['Fecha os dois pratos', 'Toca o bombo', 'Muda a pele'], 0, 'Carregar o pedal fecha os pratos.'),
      D('Mantém o pé esquerdo descontraído. Quem aperta demais cansa depressa.')]),
    Li('bat-1-7', 1, 'O bombo e o pedal', 8, 'Bater com o pé direito', 'Tocar o bombo com o pedal.', [
      P('O <b>bombo</b> dá o som grave que sentes no peito. Toca-se com o <b>pedal direito</b>: carregas com o pé e o batedor bate na pele.'),
      S(['Põe o pé no pedal, com o calcanhar baixo.', 'Carrega com um movimento curto e deixa o batedor ressaltar.', 'Toca no 1.º e no 3.º tempo de cada compasso.', 'Conta em voz alta: 1, 2, 3, 4.']),
      R({ n: 'Bombo no 1 e no 3', bpm: 70, dica: 'O bombo toca no tempo 1 e no tempo 3.', p: { bumbo: [0, 8] } }),
      Q('Em que tempos toca o bombo no ritmo básico?', ['No 1 e no 3', 'No 2 e no 4', 'Em todos'], 0, 'O bombo toca no 1.º e no 3.º tempo.'),
      D('Deixa o pedal solto no fim de cada toque: se o prenderes, o som fica abafado.')]),
    Li('bat-1-8', 1, 'A caixa: toques simples', 9, 'Esquerda e direita', 'Tocar na caixa com as duas mãos alternadas.', [
      P('A <b>caixa</b> é o tambor com mais carácter. O primeiro exercício é alternar as duas mãos: <b>D</b> (direita), <b>E</b> (esquerda), D, E…'),
      R({ n: 'Toques alternados na caixa', bpm: 70, dica: 'Um toque a cada meio tempo. Alterna D-E-D-E.', p: { caixa: H8 } }),
      S(['Toca D-E-D-E devagar, com as duas mãos a soar da mesma maneira.', 'Mantém as baquetas a uma altura baixa e igual.', 'Aumenta a velocidade só quando estiver certo.']),
      Q('O que significa alternar as mãos?', ['Tocar D, E, D, E', 'Tocar só com a direita', 'Tocar com os pés'], 0, 'Alternar é usar uma mão a seguir à outra.'),
      D('Começa com a mão mais fraca: assim ficam as duas iguais mais depressa.')]),
    Li('bat-1-9', 1, 'O primeiro ritmo: rock básico', 12, 'Charleston, caixa e bombo', 'Tocar o ritmo mais usado em música.', [
      P('O <b>rock básico</b> junta três peças: o charleston toca todas as colcheias, o bombo toca no 1 e no 3 e a caixa toca no 2 e no 4. Os quadrados dourados mostram quando toca cada peça.'),
      R({ id: 'rock' }),
      S(['Toca só o charleston, a contar "1 e 2 e 3 e 4 e".', 'Junta a caixa no 2 e no 4.', 'Junta o bombo no 1 e no 3.', 'Toca tudo junto, devagar, com metrónomo.']),
      Q('Em que tempos toca a caixa no rock básico?', ['No 2 e no 4', 'No 1 e no 3', 'Em todos'], 0, 'A caixa marca o 2.º e o 4.º tempo.'),
      D('Se te perderes, pára e volta só ao charleston. O resto junta-se depois.')]),
    Li('bat-1-10', 1, 'Colcheias e semicolcheias', 9, 'Contar mais depressa', 'Contar colcheias e semicolcheias.', [
      P('Cada tempo pode dividir-se. Em <b>colcheias</b> contas "1 e 2 e 3 e 4 e". Em <b>semicolcheias</b> contas "1 e & a 2 e & a…", com quatro toques por tempo.'),
      R({ n: 'Colcheias', bpm: 80, dica: 'Dois toques por tempo.', p: { caixa: H8 } }),
      R({ n: 'Semicolcheias', bpm: 70, dica: 'Quatro toques por tempo.', p: { caixa: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] } }),
      Q('Quantos toques tem um tempo em semicolcheias?', ['Quatro', 'Dois', 'Um'], 0, 'Cada tempo divide-se em quatro semicolcheias.'),
      D('Bate o pé a cada tempo e conta em voz alta. Assim não te perdes.')])
  );

  /* ---------- Nível 2 · Fundamentos ---------- */
  C.push(
    Li('bat-2-1', 2, 'Variações do rock: bombo extra', 10, 'Mexer no bombo sem perder o tempo', 'Variar o ritmo básico com bombos extra.', [
      P('Quando o ritmo básico está seguro, podes mexer no <b>bombo</b>. Mantém o charleston e a caixa e acrescenta um bombo antes do 4.º tempo.'),
      R({ id: 'rock2' }),
      R({ id: 'balada' }),
      Q('O que se mantém igual nas variações?', ['O charleston e a caixa', 'Só o bombo', 'Nada'], 0, 'As mãos mantêm-se e só o bombo muda.'),
      D('Muda uma coisa de cada vez. Se mudares duas, perdes-te.')]),
    Li('bat-2-2', 2, 'Rock com semicolcheias no charleston', 10, 'Mão regular e rápida', 'Tocar o charleston em semicolcheias.', [
      P('Em andamentos lentos, o charleston pode tocar <b>quatro vezes por tempo</b>. Exige uma mão regular e relaxada.'),
      R({ id: 'semi' }),
      D('Se a mão cansar, abranda. A regularidade vale mais do que a velocidade.')]),
    Li('bat-2-3', 2, 'Preenchimentos curtos', 10, 'Passar pelos toms', 'Fazer os primeiros preenchimentos.', [
      P('Um <b>preenchimento</b> é uma frase curta, normalmente no fim de um grupo de compassos, que avisa que vem uma mudança. Passa pelos toms e acaba, muitas vezes, num prato de ataque.'),
      R({ id: 'fill' }),
      S(['Toca o rock básico durante três compassos.', 'No quarto compasso, toca o preenchimento.', 'Volta ao rock básico, a começar com um toque de prato.']),
      Q('Para que serve um preenchimento?', ['Para avisar que vem uma mudança', 'Para afinar', 'Para parar a música'], 0, 'Um preenchimento prepara a mudança.'),
      D('Antes de acelerar, toca o preenchimento devagar até acabar sempre no tempo certo.')]),
    Li('bat-2-4', 2, 'Rudimentos: toque simples e duplo', 10, 'RLRL e RRLL', 'Treinar os rudimentos básicos.', [
      P('Os <b>rudimentos</b> são os exercícios básicos de baqueta. O <b>toque simples</b> é D E D E. O <b>toque duplo</b> é D D E E: cada mão toca duas vezes seguidas.'),
      L(['<b>Simples</b>: D E D E D E D E', '<b>Duplo</b>: D D E E D D E E']),
      R({ n: 'Toque simples e duplo (ritmo)', bpm: 60, dica: 'O ritmo é igual: só muda quem toca. Treina primeiro devagar.', p: { caixa: H8 } }),
      Q('Como se escreve o toque duplo?', ['D D E E', 'D E D E', 'D D D D'], 0, 'No toque duplo cada mão toca duas vezes.'),
      D('Treina no pad todos os dias, só 5 minutos. É o exercício que mais rende.')]),
    Li('bat-2-5', 2, 'O paradiddle', 10, 'D E D D, E D E E', 'Aprender o paradiddle.', [
      P('O <b>paradiddle</b> é um dos rudimentos mais famosos. Soa "pa-ra-did-dle" e tem esta sequência de mãos: <b>D E D D  E D E E</b>.'),
      S(['Toca D E D D devagar, a contar "1 e 2 e".', 'Toca E D E E, com a mão contrária.', 'Junta as duas: D E D D E D E E.', 'Aumenta a velocidade aos poucos.']),
      Q('Qual é a sequência do paradiddle?', ['D E D D E D E E', 'D D E E D D E E', 'D E D E D E D E'], 0, 'O paradiddle é D E D D E D E E.'),
      D('Acentua o primeiro toque de cada grupo de quatro: ajuda a contar.')]),
    Li('bat-2-6', 2, 'Disco: bombo em todos os tempos', 10, 'Four on the floor', 'Tocar um ritmo de disco.', [
      P('Na música de dança, o <b>bombo toca em todos os tempos</b> (1, 2, 3 e 4), a caixa toca no 2 e no 4 e o charleston aberto toca entre os bombos.'),
      R({ id: 'disco' }),
      Q('Em que tempos toca o bombo no disco?', ['Em todos os tempos', 'Só no 1', 'Só no 4'], 0, 'No disco o bombo toca em todos os tempos.'),
      D('Mantém o pé do bombo regular: é ele que faz as pessoas dançar.')]),
    Li('bat-2-7', 2, 'Tocar no ride', 9, 'O prato de condução', 'Usar o ride para manter o ritmo.', [
      P('O <b>ride</b> faz o trabalho do charleston, mas com um som mais aberto. Usa-se, por exemplo, nos refrões ou no jazz.'),
      R({ id: 'ride' }),
      D('Toca no ride perto do arco para um som claro e perto do centro para um som mais "sujo".')]),
    Li('bat-2-8', 2, 'Dinâmica: tocar forte e fraco', 8, 'Acentos e suavidade', 'Controlar o volume do toque.', [
      P('A <b>dinâmica</b> é o que faz a música respirar. Toca mais forte nos <b>acentos</b> (por exemplo, na caixa) e mais fraco nos toques de enchimento (por exemplo, no charleston).'),
      S(['Toca a caixa a meia força.', 'Acentua só o 2 e o 4, mais forte.', 'Toca o charleston mais fraco do que a caixa.', 'Ouve a diferença.']),
      Q('O que é um acento?', ['Um toque mais forte', 'Uma pausa', 'Uma peça'], 0, 'O acento é um toque com mais força.'),
      D('Controla a altura da baqueta: mais alto dá mais forte.')])
  );

  /* ---------- Nível 3 · Intermédio ---------- */
  C.push(
    Li('bat-3-1', 3, 'Ritmos ternários: contar em três', 10, 'O conceito, antes de tocar', 'Perceber e contar o tempo dividido em três.', [
      P('Até aqui dividimos cada tempo em <b>dois</b> (colcheias: "1 e 2 e 3 e 4 e"). Nos ritmos <b>ternários</b> dividimos cada tempo em <b>três</b>: "1 e a 2 e a 3 e a 4 e a". Sente-se um balanço mais redondo, típico do blues, do jazz e de muitas baladas.'),
      P('Na pauta, escreve-se muitas vezes em <b>12/8</b>: quatro grupos de três colcheias. Ao contar, o corpo sente quatro tempos, e cada tempo tem três partes.'),
      S(['Bate o pé em cada tempo, devagar.', 'Diz "1 e a 2 e a 3 e a 4 e a" em voz alta, a acompanhar o pé.', 'Depois diz só os números e imagina o "e a" entre eles.', 'Compara com a contagem em dois ("1 e 2 e") e sente a diferença.']),
      Q('Como se conta o tempo dividido em três?', ['1 e a 2 e a 3 e a 4 e a', '1 e 2 e 3 e 4 e', '1 2 3 4'], 0, 'Conta-se três por tempo: 1 e a.'),
      P('Na aula seguinte, <b>Shuffle e blues</b>, passas da contagem à bateria.'),
      D('Aprende a sentir o balanço antes de tocares: bate o pé e diz "1 e a" em voz alta.')]),
    Li('bat-3-2', 3, 'Acompanhar uma canção', 12, 'Tocar com uma gravação', 'Tocar a acompanhar uma música.', [
      S(['Escolhe uma canção que conheças bem.', 'Descobre o andamento (podes usar o Metrónomo ou bater o pé).', 'Toca o rock básico por cima, em surdina.', 'Faz um preenchimento nos finais de frase.', 'Só depois tocas mais alto.']),
      K('#mix', 'Abrir o Misturador'),
      Q('O que fazes primeiro ao acompanhar uma canção?', ['Ouvir e descobrir o andamento', 'Tocar muito alto', 'Mudar o ritmo'], 0, 'Primeiro ouve e descobre o andamento.'),
      D('Usa auscultadores quando tocares por cima de uma gravação.')]),
    Li('bat-3-3', 3, 'Notas fantasma e acentos', 10, 'Toques muito fracos na caixa', 'Acrescentar notas fantasma.', [
      P('As <b>notas fantasma</b> são toques muito fracos na caixa, que quase não se ouvem, mas dão balanço e vida ao ritmo. Escrevem-se entre parênteses.'),
      S(['Toca o rock básico com a caixa no 2 e no 4.', 'Acrescenta toques muito fracos na caixa, entre os acentos.', 'Mantém sempre o 2 e o 4 bem fortes.']),
      Q('Como soam as notas fantasma?', ['Muito fracas', 'Muito fortes', 'Em vez do bombo'], 0, 'São toques muito suaves.'),
      D('As notas fantasma ouvem-se pouco; o que se sente é o balanço.')]),
    Li('bat-3-4', 3, 'Pratos e acentos', 9, 'Quando usar o crash', 'Usar bem os pratos.', [
      P('O <b>prato de ataque (crash)</b> marca o início de uma secção nova (por exemplo, o refrão). Toca-o com o bombo ao mesmo tempo: dá um impacto grande.'),
      L(['Crash + bombo no 1.º tempo de uma parte nova.', 'Não abuses: se tocares crash a toda a hora, perde força.', 'Pára o prato com a mão se o quiseres calar.']),
      D('Um prato bem usado vale mais do que dez mal colocados.')])
  );

  /* ---------- Nível 4 · Avançado ---------- */
  C.push(
    Li('bat-4-1', 4, 'Independência: quatro membros', 12, 'Mãos e pés a fazer coisas diferentes', 'Treinar a independência.', [
      P('Tocar bateria é fazer <b>quatro coisas ao mesmo tempo</b>. A independência treina-se por camadas: primeiro um ritmo, depois outro por cima.'),
      S(['Toca o charleston sozinho até estar automático.', 'Junta o bombo, num padrão simples.', 'Junta a caixa.', 'Muda só um dos elementos (por exemplo, o bombo) sem alterar os outros.']),
      Q('Como se treina a independência?', ['Por camadas, devagar', 'Depressa e sem pensar', 'Só com as mãos'], 0, 'Treina-se camada a camada, devagar.'),
      D('Se não consegues, simplifica: tira um membro e volta a juntá-lo depois.')]),
    Li('bat-4-2', 4, 'Rudimentos avançados: flam e rufo', 11, 'Mais rudimentos', 'Conhecer o flam e o rufo.', [
      P('O <b>flam</b> é um toque duplo muito próximo, em que uma baqueta toca um instante antes da outra e dá a sensação de um toque grande. O <b>rufo</b> (roll) é uma sequência de toques muito rápidos que soa contínua.'),
      L(['<b>Flam</b>: uma baqueta baixa, a outra alta; soam quase juntas.', '<b>Rufo</b>: toques duplos rápidos (D D E E D D E E).']),
      Q('O que é um flam?', ['Dois toques quase juntos', 'Um prato', 'Uma pausa'], 0, 'No flam duas baquetas tocam quase ao mesmo tempo.'),
      D('Procura vídeos de rudimentos e treina com o metrónomo.')]),
    Li('bat-4-3', 4, 'Estudar uma música de ouvido', 10, 'Ouvir e copiar', 'Aprender uma música de ouvido.', [
      S(['Ouve a música várias vezes, só à bateria.', 'Descobre o ritmo do bombo e da caixa.', 'Descobre o que faz o charleston.', 'Anota o que ouves.', 'Toca devagar e vai aumentando.']),
      D('Ouvir bem é metade de tocar bem.')])
  );

  /* ---------- Nível 5 · Profissional ---------- */
  C.push(
    Li('bat-5-1', 5, 'Tocar em banda: o papel do baterista', 10, 'O relógio da banda', 'Perceber o papel do baterista numa banda.', [
      P('O baterista é o <b>relógio da banda</b>: é ele que mantém o tempo. Isso exige ouvir os outros, tocar com firmeza e não correr.'),
      L(['Ouve o baixo: bombo e baixo devem tocar juntos.', 'Toca para a canção, não para ti.', 'Ajusta o volume ao espaço.', 'Combina sempre as entradas e os finais.']),
      Q('Qual é o papel do baterista?', ['Manter o tempo da banda', 'Tocar mais alto', 'Mudar o tom'], 0, 'O baterista guarda o tempo.'),
      D('Treina com um metrónomo e grava-te: dá-te a verdade sobre o teu tempo.')]),
    Li('bat-5-2', 5, 'Preparar uma atuação', 10, 'Do estudo ao palco', 'Preparar uma pequena atuação.', [
      S(['Escolhe músicas que domines.', 'Ensaia em condições parecidas com as do palco.', 'Chega cedo e ajusta o banco e as peças.', 'Faz um aquecimento curto.', 'Se errares, continua: o público quase nunca repara.']),
      Q('O que fazes se errares?', ['Continuas a tocar', 'Paras', 'Sais'], 0, 'Continua e mantém o tempo.'),
      D('Leva sempre baquetas de reserva.')])
  );

  /* ---------- Prática e conselhos ---------- */
  C.push(
    Li('bat-6-1', 6, 'Antes de tocar: aquecer', 5, 'Dois minutos que evitam dores', 'Aquecer os braços e as mãos.', [
      S(['Abre e fecha as mãos dez vezes, devagar.', 'Roda os pulsos.', 'Alonga os dedos e os antebraços.', 'Toca no pad, devagar, durante um minuto.']),
      D('Se sentires dor (não cansaço), pára.')]),
    Li('bat-6-2', 6, 'Rotina de estudo na bateria', 6, 'Um plano de 20 minutos', 'Ter uma rotina simples.', [
      S(['<b>3 min</b>: aquecer no pad.', '<b>5 min</b>: rudimentos (simples, duplo, paradiddle).', '<b>8 min</b>: ritmos e preenchimentos.', '<b>4 min</b>: tocar com uma música de que gostes.']),
      D('Vinte minutos todos os dias valem mais do que uma hora ao domingo.')]),
    Li('bat-6-3', 6, 'Cuidar da bateria e dos ouvidos', 6, 'Proteger o instrumento e a audição', 'Cuidar do instrumento e de ti.', [
      L(['Usa sempre protetores para os ouvidos numa bateria acústica.', 'Limpa os pratos com um pano seco; não uses produtos fortes.', 'Verifica de vez em quando os parafusos e os suportes.', 'Troca as peles quando perderem o som.', 'Guarda a bateria longe da humidade.']),
      D('Os ouvidos não se curam. Protege-os desde o primeiro dia.')]),
    Li('bat-6-4', 6, 'Que bateria escolher', 6, 'Acústica ou eletrónica', 'Escolher a primeira bateria.', [
      P('Uma <b>bateria acústica</b> soa melhor e dá mais sensação, mas é alta e ocupa espaço. Uma <b>bateria eletrónica</b> é silenciosa (podes tocar com auscultadores) e ocupa menos, mas a sensação é diferente.'),
      L(['Se moras num prédio, a eletrónica ou um pad de estudo é a melhor ideia.', 'Experimenta antes de comprar.', 'Verifica se o banco e o pedal são firmes.', 'Compra num sítio de confiança.']),
      Q('Qual é a vantagem da bateria eletrónica?', ['É silenciosa', 'Soa sempre melhor', 'É mais barata sempre'], 0, 'Podes tocar sem incomodar, com auscultadores.')]),
    Li('bat-6-5', 6, 'Plano dos primeiros 30 dias', 5, 'Semana a semana', 'Saber o que fazer em cada semana.', [
      S(['<b>Semana 1</b>: as partes, a postura, as baquetas e contar a pulsação.', '<b>Semana 2</b>: o charleston, o bombo e a caixa, cada um sozinho.', '<b>Semana 3</b>: o rock básico, devagar.', '<b>Semana 4</b>: colcheias e semicolcheias e a primeira variação.']),
      K('#lesson/bat-1-2', 'Postura: como te sentares'),
      K('#lesson/bat-1-3', 'As baquetas: como pegar'),
      K('#lesson/bat-1-9', 'O primeiro ritmo: rock básico'),
      K('#lesson/bat-2-1', 'Variações do rock: bombo extra'),
      Q('O que se treina na semana 3?', ['O rock básico', 'Só os preenchimentos', 'Os pratos'], 0, 'A semana 3 é do rock básico.'),
      D('Cada pessoa tem o seu ritmo. Se precisares de mais tempo numa semana, repete-a. Não há pressa. O Percurso (em Aprender) já põe todas as aulas por ordem.'),
      K('#percurso', 'Abrir o percurso completo')])
  );
})();

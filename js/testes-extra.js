/* Perguntas para as aulas que ainda não tinham nenhuma (cada pergunta tem a resposta explicada).
   Formato: id da aula → lista de [pergunta, opções, índice da certa, explicação]. */
(function () {
  'use strict';
  var C = window.CURSO; if (!C) return;
  var Q = {
    'vio-0-2': [['No primeiro dia, como tocas com o arco na corda Lá solta?', ['Rápido e com muita força', 'Devagar, de uma ponta à outra, a procurar um som limpo', 'Só a meio do arco, muito perto do cavalete'], 1, 'Devagar e de uma ponta à outra: o objetivo é um som limpo, sem chiar.'],
      ['O que é o pizzicato?', ['Tocar com o arco no cavalete', 'Puxar a corda com o dedo', 'Bater com a mão no tampo'], 1, 'Pizzicato é puxar a corda com o dedo.']],
    'vio-p-3': [['Depois de tocar, o que fazes ao arco?', ['Aperto-o bem para não perder a forma', 'Afrouxo a crina rodando o parafuso ao contrário', 'Deixo-o como está'], 1, 'Guardar o arco apertado estraga a curvatura da vara.'],
      ['Podes tocar na crina do arco com os dedos?', ['Sim, para a limpar', 'Não: a gordura impede o breu de pegar', 'Só com a mão esquerda'], 1, 'A gordura dos dedos impede o breu de pegar.']],
    'vio-p-5': [['Quanto tempo dura a rotina de estudo desta lição?', ['5 minutos', '20 minutos', '2 horas'], 1, 'São 20 minutos bem usados.'],
      ['Como se trabalha a peça na rotina?', ['Do princípio ao fim, depressa', 'Só 2 ou 4 compassos de cada vez, devagar, e depois junta-se', 'Só se toca de memória'], 1, 'Pedaços pequenos e devagar; depois juntam-se.']],
    'vio-p-6': [['O som chia ou raspa. O que ajuda?', ['Mais peso no arco', 'Menos peso no arco, arco paralelo ao cavalete e mais perto do meio das cordas', 'Apertar mais a crina'], 1, 'Menos peso, arco paralelo ao cavalete e mais perto do meio das cordas. Verifica também se há breu.'],
      ['Dói o pescoço ou o ombro. O que fazes?', ['Aperto mais o violino', 'Relaxo maxilar e ombros, ajusto a queixeira ou espaldeira, e descanso', 'Toco mais depressa'], 1, 'Estás a apertar o violino. Relaxa, ajusta o apoio e descansa.']],
    'vio-p-7': [['O que rende mais?', ['2 horas ao domingo', '20 minutos por dia', 'Estudar só antes de uma atuação'], 1, 'Pouco e todos os dias vale mais do que muito de vez em quando.'],
      ['Que ferramentas ajudam a estudar?', ['Metrónomo para o ritmo e afinador para a afinação', 'Só o espelho', 'Nenhuma, é só tocar'], 0, 'O metrónomo trata do ritmo e o afinador da afinação.']],
    'vio-p-8': [['O que se faz na semana 1 do plano?', ['Escala de Ré maior', 'Montar, afinar, segurar o violino e o arco, e cordas soltas com arcadas longas', 'Uma peça completa'], 1, 'A semana 1 é de bases: montar, afinar, segurar e cordas soltas.'],
      ['Que escala aparece na semana 4?', ['Ré maior', 'Dó maior', 'Sol menor'], 0, 'A semana 4 traz a escala de Ré maior, devagar, e uma peça curta completa.']],

    'sax-0-2': [['Só com a boquilha e a palheta, como sopras?', ['Ar frio e fraco', 'Ar quente, como se embaciasses um vidro', 'Com o máximo de força'], 1, 'Ar quente e constante, como a embaciar um vidro.'],
      ['Que nota tocas só com o dedo 1 da mão esquerda?', ['Sol', 'Lá', 'Si'], 2, 'Si toca-se só com o dedo 1 da mão esquerda.']],
    'sax-p-1': [['Ao montar, que lado da palheta fica contra a boquilha?', ['O lado plano', 'O lado do corte', 'Tanto faz'], 0, 'O lado plano fica contra a boquilha, alinhado com a ponta.'],
      ['Quanto se aperta a braçadeira (ligadura)?', ['O máximo possível', 'Só o suficiente para segurar', 'Não se aperta'], 1, 'Aperta apenas o suficiente para segurar a palheta.']],
    'sax-p-2': [['A agulha do afinador está à esquerda. Isso quer dizer…', ['A nota está baixa: empurra a boquilha um pouco', 'A nota está alta', 'O afinador está avariado'], 0, 'À esquerda é nota baixa. Empurra a boquilha. À direita é nota alta: puxa-a.'],
      ['Que exercício se faz para aquecer?', ['Tons longos de cerca de 8 tempos', 'Escalas muito rápidas', 'Notas agudas fortes'], 0, 'Tons longos com som firme, a ouvir o som.']],
    'sax-p-3': [['Onde guardas a palheta depois de tocar?', ['Na boquilha', 'Num estojo de palhetas', 'No bolso'], 1, 'Nunca a deixes na boquilha: seca-a e guarda-a no estojo.'],
      ['Como se seca o interior do saxofone?', ['Com esfregão (swab), pelo pescoço e depois pelo corpo', 'Com água quente', 'Não é preciso'], 0, 'O esfregão tira a humidade do pescoço e do corpo.']],
    'sax-p-4': [['Que dureza de palheta é boa para quem começa?', ['2 ou 2½', '4 ou mais', 'Quanto mais dura melhor'], 0, 'Palhetas duras são mais difíceis de soprar.'],
      ['Quando trocas a palheta?', ['Quando estiver lascada, rachada ou perder o som', 'Todos os dias', 'Nunca'], 0, 'Em geral dura semanas.']],
    'sax-p-5': [['Como deve ser o ar ao soprar?', ['Frio e lento', 'Quente, rápido e constante', 'Em rajadas'], 1, 'Sopra como se aquecesses as mãos.'],
      ['Ao inspirar, o que deve subir?', ['Os ombros', 'A barriga, com os ombros quietos', 'A cabeça'], 1, 'A barriga sobe e os ombros ficam quietos.']],
    'sax-p-6': [['Quanto dura a rotina de estudo?', ['20 minutos', '5 minutos', '1 hora'], 0, 'Somando os passos, são 20 minutos.'],
      ['Como acaba a rotina?', ['Com uma escala rápida', 'A tocar de memória algo de que gostes', 'Sem tocar'], 1, 'Acaba-se de forma positiva, com uma música de que gostas.']],
    'sax-p-7': [['Qual destas pode causar o guincho (som agudo e feio)?', ['Lábio a apertar demais', 'Tocar baixinho', 'Palheta nova'], 0, 'Palheta mal colocada, lábio a apertar demais ou ar a fugir por um dedo mal tapado.'],
      ['O som sai muito agudo. O que fazes?', ['Puxo a boquilha e relaxo a boca', 'Aperto mais', 'Sopro menos'], 0, 'Puxa a boquilha e relaxa a boca.']],
    'sax-p-8': [['Qual é mais fácil para começar?', ['O alto, mais pequeno e leve', 'O tenor', 'Nenhum, são iguais'], 0, 'O alto é mais pequeno e leve.'],
      ['Os dedos para a mesma nota são os mesmos no alto e no tenor?', ['Sim, o que muda é o som que sai', 'Não, são totalmente diferentes', 'Só nas notas graves'], 0, 'Os dedos são os mesmos. Muda o som, por causa da transposição.']],
    'sax-p-9': [['Tocar devagar e certo ensina o quê?', ['Ao corpo a forma certa', 'Nada', 'Só o ritmo'], 0, 'Devagar e certo ensina o corpo; depressa e errado ensina o erro.'],
      ['O que rende mais?', ['Pouco e todos os dias', 'Muito, uma vez por mês', 'Só antes de uma atuação'], 0, 'A regularidade vale mais do que a quantidade.']],

    'pia-0-2': [['Como se encontra o Dó no teclado?', ['É a tecla branca à esquerda de cada grupo de duas pretas', 'É a primeira tecla preta', 'É a tecla mais grave'], 0, 'O Dó fica à esquerda de cada grupo de duas teclas pretas.'],
      ['Na posição de Dó, o polegar da mão direita fica…', ['No Sol', 'No Dó', 'No Mi'], 1, 'O polegar fica no Dó e cada dedo numa tecla branca seguinte.']],
    'pia-6-1': [['Quanto tempo dura o aquecimento?', ['Cerca de 2 minutos', '30 minutos', 'Não é preciso'], 0, 'Bastam dois minutos.'],
      ['O que fazes às mãos para as soltar?', ['Sacudo-as soltas, como se estivessem molhadas', 'Aperto-as com força', 'Estalo os dedos'], 0, 'Sacudir as mãos soltas relaxa-as.']],
    'pia-6-2': [['O que fazes ao primeiro erro?', ['Continuo sem parar', 'Paro e volto ao compasso certo', 'Recomeço a peça toda'], 1, 'Parar no primeiro erro e voltar ao compasso certo evita decorar o erro.'],
      ['Como acabas a sessão?', ['Com uma coisa que já sabes tocar bem', 'Com a parte mais difícil', 'Sem tocar'], 0, 'Dá vontade de voltar amanhã.']],
    'pia-6-3': [['Quantas vezes por ano se afina um piano acústico?', ['Uma ou duas', 'Todos os dias', 'Nunca'], 0, 'Uma ou duas vezes por ano, por um técnico.'],
      ['Onde evitas pôr o piano?', ['Perto de radiadores, janelas com sol ou casas de banho', 'Numa sala calma', 'Longe de janelas'], 0, 'O calor e a humidade fazem mal à madeira e às cordas.']],
    'pia-6-4': [['Quantas teclas deve ter o instrumento, se possível?', ['88', '25', '40'], 0, 'O ideal são 88 teclas, de tamanho normal.'],
      ['Um piano digital bom para estudar tem…', ['Teclas com peso, pedal de sustentação e banco da altura certa', 'Só teclas leves', 'Nenhum pedal'], 0, 'As teclas com peso dão a sensação de um piano de verdade.']],
    'pia-4-4': [['Quem escreveu as Sonatinas, Op. 36?', ['Clementi', 'Czerny', 'Schumann'], 0, 'Muzio Clementi escreveu as Sonatinas, Op. 36.'],
      ['Ao estudar uma peça, qual é o primeiro passo?', ['Tocar com as mãos juntas, depressa', 'Mãos separadas', 'Só de memória'], 1, 'Primeiro mãos separadas, depois secções pequenas juntas e, por fim, a peça toda.']],
    'pia-5-3': [['Com quanta antecedência começas a preparar uma atuação?', ['Pelo menos 4 a 6 semanas', '1 dia', '1 hora'], 0, 'Prepara com antecedência.'],
      ['Enganaste-te durante a atuação. O que fazes?', ['Páro e recomeço', 'Continuo', 'Saio'], 1, 'Continua: o público quase nunca repara.']],
    'pia-6-5': [['Quais são as notas da escala pentatónica de Dó usada na lição?', ['Dó, Ré, Mi, Sol, Lá', 'Dó, Fá, Si', 'Dó, Mi, Si'], 0, 'Dó, Ré, Mi, Sol e Lá.'],
      ['Como começas a tocar uma melodia de ouvido?', ['Escolhes uma melodia simples que conheças bem', 'Tocas uma escala', 'Lês uma partitura difícil'], 0, 'Começa por uma melodia simples e conhecida.']],

    'via-0-2': [['Que dedos da mão direita tocam as três cordas agudas?', ['O indicador (i), o médio (m) e o anelar (a)', 'Só o polegar', 'O mindinho'], 0, 'O polegar toca as graves e i, m, a as agudas.'],
      ['Que acorde tocas no fim do primeiro dia?', ['Mi menor', 'Dó maior', 'Sol maior'], 0, 'Mi menor, com os dedos 2 e 3.']],
    'via-4-2': [['No baixo alternado, o polegar…', ['Alterna entre duas cordas graves', 'Toca sempre a mesma corda', 'Não toca'], 0, 'Alterna, por exemplo, entre a 5.ª e a 4.ª corda.'],
      ['E os dedos i, m e a?', ['Tocam o acorde por cima', 'Ficam parados', 'Tocam os baixos'], 0, 'Tocam as notas agudas por cima do balanço do polegar.']],
    'via-4-4': [['Quem escreveu os 25 estudos melódicos e progressivos?', ['Carcassi', 'Sor', 'Aguado'], 0, 'Matteo Carcassi.'],
      ['Como trabalhas cada peça?', ['Primeiro o ritmo, depois as notas, a seguir juntas e por fim o andamento certo', 'Logo depressa', 'Só de ouvido'], 0, 'Por partes e sem pressa.']],
    'via-5-2': [['Quem toca o baixo na viola clássica?', ['O polegar', 'O mindinho', 'O indicador'], 0, 'O polegar toca o baixo e os outros dedos a melodia.'],
      ['Como se juntam baixo e melodia?', ['Devagar, depois de treinar cada um só', 'Logo depressa', 'Só a melodia'], 0, 'Treina cada voz sozinha e junta devagar.']],
    'via-5-3': [['Com quanta antecedência começas a preparar a atuação?', ['4 a 6 semanas', '1 dia', '1 hora'], 0, 'Começa com 4 a 6 semanas.'],
      ['Que quatro tipos de memória se trabalham?', ['Visual, auditiva, muscular e analítica', 'Só visual', 'Nenhuma'], 0, 'Visual, auditiva, muscular e analítica.']],
    'via-6-1': [['No aquecimento, o que fazes com as cordas?', ['Toco-as ao ar, devagar, a ouvir o som', 'Aperto-as', 'Nada'], 0, 'Tocar ao ar devagar acorda as mãos e o ouvido.'],
      ['E com as mãos?', ['Sacudo-as soltas e abro e fecho os dedos sem forçar', 'Aperto com força', 'Nada'], 0, 'Aquece sem forçar.']],
    'via-6-2': [['Quanto tempo gastas na música nova na rotina?', ['8 minutos', '1 minuto', '30 minutos'], 0, '3 min a afinar e aquecer, 5 em escalas e acordes, 8 na música nova e 4 a repetir.'],
      ['Ao primeiro erro, o que fazes?', ['Paro e volto ao compasso certo', 'Continuo', 'Desisto'], 0, 'Evita decorar o erro.']],
    'via-6-3': [['Como devem estar as unhas da mão direita?', ['Um pouco compridas (1 a 2 mm), lixadas e lisas', 'Muito curtas', 'Muito compridas'], 0, 'Dão um som mais bonito. Na mão esquerda, curtas.'],
      ['Que cordas se gastam mais depressa?', ['As graves', 'As agudas', 'Nenhuma'], 0, 'As graves gastam-se mais depressa.']],
    'via-6-4': [['As cordas de nylon são…', ['Mais suaves para os dedos do que as de aço', 'Mais duras', 'Iguais às de aço'], 0, 'Por isso são boas para quem começa.'],
      ['Que tamanho para adultos?', ['4/4', '1/2', '3/4'], 0, 'Adultos: 4/4. Crianças: 1/2 ou 3/4.']],

    'ler-3-4': [['O ouvido faz que caminho?', ['Do som para o símbolo, ao contrário de ler', 'O mesmo de ler', 'Nenhum'], 0, 'Ler transforma símbolos em sons; o ouvido faz o caminho contrário.'],
      ['Qual é o primeiro passo do treino?', ['Ouvir o exemplo e cantar a primeira nota', 'Escrever tudo', 'Tocar depressa'], 0, 'Depois descobres se a melodia sobe ou desce.']],
    'ler-5-1': [['O que fazes antes de tocar à primeira vista?', ['Olhas título, clave, armação, compasso e andamento', 'Começas logo a tocar', 'Fechas os olhos'], 0, 'Primeiro olhas para tudo o que a partitura diz.'],
      ['Qual é o objetivo ao tocar à primeira vista?', ['Manter a pulsação sem parar nem voltar atrás', 'Tocar tudo certo', 'Tocar depressa'], 0, 'O detalhe corrige-se depois.']],
    'ler-5-2': [['Como começas a ensinar a ler?', ['Pelo som e só depois pelo símbolo', 'Pelas regras', 'Com exames'], 0, 'Cantar antes de ler.'],
      ['Como avalias a leitura?', ['Lendo à primeira vista pequenos excertos', 'Com um exame longo', 'Não avalias'], 0, 'Pequenos excertos à primeira vista.']],
    'teo-5-3': [['Qual é o primeiro passo ao analisar uma peça?', ['Ver a tonalidade e o compasso', 'Contar as notas', 'Ouvir só o fim'], 0, 'Vê a armação de clave e as notas inicial e final.'],
      ['Na forma, o que procuras?', ['Secções que se repetem (por exemplo A, B, A)', 'Só as notas agudas', 'O nome do autor'], 0, 'Compara o que se repete e o que muda.']]
  };
  // ler-3-3 só tinha pergunta para o saxofone: acrescenta uma para os outros instrumentos
  (C.partituras || []).forEach(function (l) {
    if (l.id !== 'ler-3-3' || l.corpo.some(function (b) { return b.t === 'quiz' && b.so && b.so.indexOf('violino') >= 0; })) return;
    var d = -1; l.corpo.forEach(function (b, i) { if (d < 0 && b.t === 'dica' && b.so && b.so.indexOf('violino') >= 0) d = i; });
    var q = { t: 'quiz', so: ['violino', 'piano', 'viola'], q: 'O que é um instrumento transpositor?', o: ['Um que escreve numa nota e soa noutra', 'Um que só toca músicas de outros', 'Um que não precisa de partitura'], c: 0, e: 'Num instrumento transpositor a nota escrita não é a que soa (por exemplo, o saxofone ou a clarinete).' };
    if (d >= 0) l.corpo.splice(d, 0, q); else l.corpo.push(q);
  });
  // (mantém as respostas por ordem fixa, sem a certa ficar quase sempre em primeiro)
  Object.keys(Q).forEach(function (id) {
    ['partituras', 'teoria', 'violino', 'saxofone', 'piano', 'viola'].forEach(function (k) {
      (C[k] || []).forEach(function (l) {
        if (l.id !== id || l.corpo.some(function (b) { return b.t === 'quiz'; })) return;
        var qs = Q[id].map(function (q) { return { t: 'quiz', q: q[0], o: q[1], c: q[2], e: q[3] }; });
        var d = -1; l.corpo.forEach(function (b, i) { if (b.t === 'dica') d = i; });
        if (d >= 0) l.corpo.splice.apply(l.corpo, [d, 0].concat(qs)); else l.corpo.push.apply(l.corpo, qs);
      });
    });
  });
  // Embaralha as opções de todas as perguntas de forma estável (a certa não fica quase sempre em primeiro).
  // Não mexe nas perguntas cujas opções dependem da ordem (ex.: "todas as anteriores").
  function sem(a) { var x = 0; for (var i = 0; i < a.length; i++) x = (x * 31 + a.charCodeAt(i)) >>> 0; return x; }
  Object.keys(C).forEach(function (k) {
    (C[k] || []).forEach(function (l) {
      var n = 0;
      (l.corpo || []).forEach(function (b) {
        if (b.t !== 'quiz' || b._m || !b.o || b.o.length < 2) return;
        b._m = 1; n++;
        if (b.o.some(function (x) { return /anterior|nenhuma d|todas as|^ambas|^as duas/i.test(x); })) return;
        var o = b.o, L = o.length, r = sem(l.id + n) % L, o2 = [];
        o.forEach(function (x, j) { o2[(j + r) % L] = x; });
        b.o = o2; b.c = (b.c + r) % L;
      });
    });
  });
})();

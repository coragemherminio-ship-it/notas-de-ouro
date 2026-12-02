/* Vídeos do YouTube (incorporação oficial): lote 2. [id do vídeo, título]. Junta-se a NDO_VID_EXTRA. */
(function () {
  var M = window.NDO_VID_EXTRA = window.NDO_VID_EXTRA || {};
  function add(ids, vids) {
    ids.forEach(function (id) {
      var l = M[id] || (M[id] = []);
      vids.forEach(function (v) { if (!l.some(function (x) { return x[0] === v[0]; })) l.push(v); });
    });
  }
  /* Ler partituras: básico */
  add(['ler-0-2', 'ler-0-3'], [['S7rnmAVPsxU', 'Teoria musical básica: pauta e leitura na clave de Sol'], ['OE3nirJQpIE', 'Pauta, claves e posição das notas na clave de Sol']]);
  add(['ler-0-4'], [['xlYvNL1qOz8', 'Figuras musicais e valores'], ['6ku6qfb5gpE', 'Figuras musicais na prática']]);
  add(['ler-0-5'], [['9mabjJ0MOqE', 'Quanto tempo vale cada figura: compasso e valores']]);
  add(['ler-1-3'], [['auE9LRUolaY', 'A pausa: valores das pausas'], ['_j1bJVFPEQ4', 'Valor relativo das notas e das pausas']]);
  add(['ler-1-6'], [['HnvyoLq8TlQ', 'Armaduras de clave e tonalidades'], ['ilTbK7HGM5I', 'Descobrir o tom pela armadura de clave']]);
  add(['ler-2-1'], [['JFv42UKNI28', 'Claves de Sol, Dó e Fá'], ['tWj1ex8h0Ho', 'Claves de Dó e Fá: como ler e transcrever']]);
  add(['ler-2-3'], [['Di5tX47bqtA', 'Compasso composto 6/8: leitura rítmica'], ['4u-FaGdpLoY', 'Compasso binário composto: solfejo em 6/8']]);
  add(['ler-2-4'], [['SomH9xQ_6bU', 'Intervalos musicais: videoaula de teoria'], ['SbVZ-pwfzAo', 'O que são intervalos musicais']]);
  add(['ler-2-5'], [['w1UtJE_ZGK0', 'Dinâmica e andamento na partitura'], ['hLML0mc0ULk', 'Andamentos na música']]);
  add(['ler-0-1'], [['vb3v-gZvHvI', 'Como encontrar o Dó, Ré, Mi no piano ou teclado'], ['_qptY9gxXRw', 'Notas musicais: nomes e nomenclaturas']]);
  add(['ler-0-0'], [['_qptY9gxXRw', 'Notas musicais: nomes e nomenclaturas']]);
  add(['ler-2-2'], [['16_Lb9G5rHg', 'Divisão rítmica das colcheias e semicolcheias'], ['5ZLLmvpx8Ak', 'Subdivisões de semicolcheias']]);
  add(['ler-2-6'], [['LENns7DXjG8', 'Todos os sinais de repetição: coda, segno, da capo, ritornelo'], ['Unrv9O8h0Bg', 'Como usar sinais de repetição'], ['sSVxprKB6zY', 'Da Capo, Dal Segno, Coda: símbolos de repetição']]);
  add(['ler-3-1'], [['Ch6PqjOJVH4', 'As escalas menores: natural, harmónica e melódica'], ['UgQDOBfAS4o', 'Escalas menores natural, harmónica, melódica e bachiana']]);
  add(['ler-3-2'], [['9lOZRvNuNBk', 'Como ler cifras em 3 minutos'], ['t0YmKOTMKl8', 'A formação dos acordes e o código de cifragem']]);
  add(['ler-3-4'], [['F8JfKO1cCO0', 'Treinar o ouvido: intervalos com músicas conhecidas'], ['dcfQNGi3R1Q', 'Como melhorar a percepção musical']]);
  add(['ler-4-2'], [['bcdc0VpcwiU', 'Fraseologia musical: frase e período'], ['LH_K4NAwzXY', 'Frase, semifrase e motivo'], ['qSREhp3_7DE', 'Fraseologia musical na música tonal']]);
  add(['ler-3-5'], [['qKhnzKumFRk', 'How to read lead sheets'], ['6y9kswMUXkI', 'How to read a lead sheet in 4 steps']]);
  add(['ler-2-7'], [['3kUNW-oxC30', 'Ler partitura: clave de Sol e Fá no piano'], ['FutArEMozJo', 'Ler partitura em 7 minutos: claves de Sol e Fá']]);
  add(['ler-1-2'], [['S7rnmAVPsxU', 'Teoria musical básica: pauta, linhas e espaços suplementares']]);
  /* Piano */
  add(['pia-2-2', 'pia-2-8'], [['3tJnaLd6NGQ', 'O ritmo no piano e no teclado'], ['S7m4o51IhI8', 'Compasso quaternário: 4/4'], ['CZVoSvxHkJU', 'Acompanhamento e ritmo em 3/4 no teclado']]);
  add(['pia-3-1', 'pia-3-5'], [['ttCjaWmyHqk', 'Escalas menores naturais: dedilhados no piano'], ['jQTOWaYMXIo', 'Escala de Lá menor harmónico em 1 minuto']]);
  add(['pia-4-2'], [['X1S10XWEuR4', 'Progressão harmónica I-IV: encadear acordes no piano'], ['C0fDIviB8K4', 'Acordes dos graus I, IV e V'], ['ossIY-zU_g8', 'Músicas de 4 acordes: entender as progressões']]);
  add(['pia-4-3'], [['CgKLxCH3N1c', 'Ler partitura à primeira vista: dicas'], ['SSsHbrYi7XE', 'Como melhorar a leitura à primeira vista']]);
  add(['pia-5-1'], [['XaXXveyQceo', 'Fraseado no piano: a regra mais básica'], ['ONGrzVtorhk', 'Fraseado musical indicado pela ligadura'], ['GQUyY9KzHqU', 'O segredo do fraseado no piano']]);
  add(['pia-5-2'], [['zSS9vZA6V7Y', 'Bach: invenção a duas vozes n.º 4, aula'], ['lCuvBB3c1aE', 'Invenção a duas vozes BWV 775, com partitura']]);
  add(['pia-6-1'], [['Mi4FtbSk6Ho', 'Exercícios de coordenação para as mãos antes de tocar'], ['ftjix94OI5w', 'Aquecer os dedos antes de tocar piano']]);
  add(['pia-6-4'], [['HsowCRMSXbQ', 'Pianistas iniciantes: que piano digital comprar'], ['w7HDcBt7Ra4', 'Teclados para iniciantes: lista de modelos']]);
  add(['pia-6-5', 'pia-3-7'], [['maTNrNDW2s4', 'Tirar uma música de ouvido do zero'], ['OD531evnWb8', 'Como tocar de ouvido'], ['v9Buy52YR4g', 'Improvisar no piano ou teclado como iniciante']]);
  add(['pia-3-8'], [['y6UFcEE0WDI', 'O uso do polegar ao tocar escalas no piano'], ['zDlKJQiqwsU', 'Passar o polegar por baixo nas escalas']]);
  add(['pia-5-6'], [['40ZUFtXFUX0', 'Processo de estudo de uma partitura no piano'], ['urY_-K3Esm0', 'Estudar uma peça de piano do zero'], ['FddyRVamBj4', 'Como memorizar uma peça de piano']]);
  add(['pia-5-5'], [['gJHpuqmQ9SI', 'Como vencer o nervosismo antes de tocar piano']]);
  add(['pia-6-7'], [['-7kLvUpHVpA', 'Eliminar dores ao tocar piano: banco e mãos'], ['28zrNlX2uIg', 'Exercícios de alongamento para prevenir dor na mão'], ['DZlOXb4sZvw', 'Prevenir lesões ao tocar piano']]);
  add(['pia-4-6'], [['ioksgMWD38g', 'Introdução ao jazz no piano: acordes com sétima maior'], ['fs2N2nwnpEQ', 'Como formar os acordes de sétima no piano'], ['nW6BN6x_G-o', 'A progressão ii-V-I (em inglês)']]);
  add(['pia-4-8'], [['ngMu8qJcF0I', 'Dicas de acompanhamento no teclado e piano: parte 2'], ['zjHll3ir9zs', 'Dicas de acompanhamento: acompanhar um cantor']]);
  add(['pia-6-2', 'pia-6-6'], [['enjoSsAGGG8', '20 minutos de rotina para um iniciante ao piano'], ['nVyEupSKizc', 'Estudar piano com apenas 10 minutos por dia'], ['2smREtthefM', 'Pare de tocar: comece a estudar']]);
  add(['pia-4-4'], [['Cox79_rMkjE', 'Czerny: estudos 1 a 10'], ['twTx1uX5Bc0', 'Burgmüller: 25 estudos, op. 100 (tutorial em inglês)']]);
  add(['pia-1-9'], [['gigKCDwVTUM', 'Semitom e tom: sustenido e bemol'], ['B0zkxa_XQD4', 'Intervalo, tom, semitom, sustenido, bemol e escala cromática']]);
  add(['pia-2-7'], [['ko9RIHFWHBM', 'Ode à Alegria de Beethoven com as duas mãos'], ['kyOfdKq3Ruc', 'Ode à Alegria: tutorial de piano']]);
  add(['pia-6-3'], [['4e2epU96QTU', 'Cuidados com o seu piano: onde colocar, limpar e afinar'], ['j2uC4mNXdfM', 'Como limpar um piano']]);
  add(['pia-2-10'], [['2u22e1tVrt4', 'Treinar o ouvido: acordes maiores e menores'], ['uIXHw0ya2vc', 'Diferenciar acordes menores e maiores de ouvido']]);
  /* Viola clássica */
  add(['via-1-6'], [['6zmeKqL_Muo', 'Mão esquerda no violão: dicas iniciais'], ['c81k6Nu2Qds', 'Exercício simples para a mão esquerda']]);
  add(['via-1-7'], [['m_gY0x2NQcc', 'Como ler partitura no violão'], ['U1eak5eftGA', 'Como entender a pauta musical no violão']]);
  add(['via-1-8', 'via-1-9', 'via-1-10', 'via-1-12'], [['bV2sIW_HUKk', 'As notas do violão na primeira região do braço'], ['kVCMoAlOksM', 'Notas na primeira corda'], ['_t6tsr1XtKQ', 'As notas Fá e Sol no violão']]);
  add(['via-1-11', 'via-2-1'], [['cgxGrrZmKg4', 'Acordes abertos no violão'], ['6Ync9xvYKX4', 'Acordes abertos: parte 2']]);
  add(['via-2-2'], [['m_RErjybKoQ', 'Trocar de acorde sem parar a batida'], ['3eSKuOaUIqI', 'Como trocar de acordes sem parar'], ['aKp61DnHqmY', 'O truque para mudar de acorde com rapidez']]);
  add(['via-2-5', 'via-3-4'], [['ZZUfljIwNi0', 'Escala de Dó maior na 1.ª posição do violão'], ['6IX1_xoim4g', 'Notas e escala no braço do violão'], ['QIBVjhT7N9s', 'Tocar a escala maior na prática']]);
  add(['via-4-2', 'via-5-2', 'via-2-8'], [['-fCdrr1yiBs', 'Técnica do polegar no violão clássico'], ['5CJk1keIk9Q', 'Arpejo com polegar: passo a passo'], ['dJKnqA8WqwY', 'Técnica de violão: apagar os baixos com o polegar']]);
  add(['via-3-6'], [['CFaf2HFo8O8', 'Flamenco básico: rasgueado no violão'], ['y-a64b_52Ns', 'Rasgueado e abanico no violão flamenco'], ['Nq_3K0CVtjU', 'Violão clássico: rasgueado']]);
  add(['via-6-6'], [['RQbKACkZ2Vg', 'Como trocar as cordas do violão de nylon'], ['Lw1JH9i_J-k', 'Como trocar as cordas do violão passo a passo']]);
  add(['via-6-4', 'via-0-1'], [['5zKVUMUtw1E', 'Como escolher violão para iniciante'], ['AbJ9UmvtE_o', 'Qual violão comprar para começar'], ['aYQOPeGP6OM', 'Um violão clássico bom e barato']]);
  add(['via-4-4'], [['HiSArwdgBoQ', 'Estudo para violão: Andante, de Carcassi'], ['2zdVkfon3WM', 'Allegretto, de Carcassi: videoaula'], ['f54f0FCBWas', 'Carcassi: 25 estudos, op. 60, n.º 4']]);
  add(['via-6-1', 'via-6-7'], [['PYBQSus2w1I', 'Aquecimento e alongamento da mão esquerda'], ['LoOQgwvxX4c', 'Cuidados com as mãos ao tocar violão']]);
  add(['via-6-3'], [['iphNAecEraA', 'Como lixar as unhas para as cordas do violão'], ['_XUtd3jVdIo', 'Técnica de violão: unhas'], ['7C8j5ymRo0g', 'Cuidados com a unha para tocar violão']]);
  /* Violino */
  add(['vio-0-3'], [['7FeyLlsJ8bE', 'As notas no violino em primeira posição (em espanhol)']]);
  add(['vio-0-4'], [['HhXQho--DlE', 'Posição da mão esquerda no violino (legendas em português)']]);
  add(['vio-1-7'], [['OQxMaKIcirc', 'Ler partitura usando o violino: cordas Lá e Mi'], ['o_HPSpRPUt0', 'Violino básico: primeiras notas']]);
  add(['vio-p-5'], [['6H0QXy7aKss', 'Exercícios de aquecimento antes de tocar violino'], ['2-gkpdbxe0I', 'Aquecer os dedos e as mãos antes de tocar violino (em inglês)']]);
  add(['vio-0-1', 'vio-p-10'], [['D9xqJtQ6OXA', 'Qual é o tamanho ideal do violino para si'], ['ok4aVZa-6_4', 'Tamanhos de violinos'], ['NFTOYjD64_4', 'Como escolher o seu violino']]);
  add(['vio-p-9'], [['QHMqC5q8cao', 'Comprei o meu violino: colocar o cavalete e afinar'], ['ln1ID78ldXI', 'Como montar um violino: posição do cavalete']]);
  add(['vio-1-6'], [['p-9gtYKAsI0', 'Pizzicato no violino (em inglês)'], ['CCPMLoQCrRo', 'Pizzicato: 3 métodos básicos da mão direita (em inglês)']]);
  add(['vio-2-4', 'vio-3-3', 'vio-4-6'], [['IhG5i6T2sBk', 'Aula completa sobre cordas duplas para violino'], ['D4faE186spo', 'Exercício para começar a treinar a corda dupla'], ['I8BIk-Y4eFo', 'Cordas duplas em terças (em inglês)']]);
  add(['vio-5-2'], [['gScHswDG4vA', 'Como começar a estudar as sonatas e partitas de Bach (em inglês)']]);
  add(['vio-4-4'], [['7YRuuR_w7Lk', 'Kreutzer: estudo 8, análise técnica e pedagógica'], ['T0N4d0KPgdw', 'Os 42 estudos de Kreutzer']]);
  add(['vio-2-6', 'vio-2-9'], [['qWu86up4R7E', 'Truque para tocar afinado no violino (em espanhol)'], ['71U4HAs4-jk', 'Aprender a afinar o violino']]);
  add(['vio-3-7'], [['F6wjvFThHrg', 'Produção do som: ponto de contacto, velocidade e pressão do arco'], ['KJED9w2mfdM', 'Mão direita no arco e ponto de contacto'], ['phx5_x1N8rU', 'Demasiada pressão no arco: o que acontece']]);
  add(['vio-3-8'], [['l_OmByPg1ng', 'Tocar ao fundo da orquestra (em inglês)'], ['Ly9ZtjKKFI8', 'Como tocar violino em banda']]);
  add(['vio-5-5', 'vio-5-3'], [['sk8J8hQjbV4', 'Vencer o medo de atuar: 4 dicas em 4 minutos (em inglês)'], ['qUJr57-5H-s', 'Ansiedade de atuação e o Inner Game of Music (em inglês)']]);
  add(['pia-5-5', 'via-5-5', 'sax-5-6', 'sax-5-4', 'pia-5-3', 'via-5-3'], [['sk8J8hQjbV4', 'Vencer o medo de atuar: 4 dicas em 4 minutos (em inglês)'], ['qUJr57-5H-s', 'Ansiedade de atuação e o Inner Game of Music (em inglês)']]);
  add(['vio-p-5', 'vio-p-8'], [['DOxFQPdcccE', 'Aprender violino com 10 minutos por dia'], ['DIHyjpyTKjs', 'Rotina básica de estudo técnico no violino']]);
  add(['vio-1-8'], [['5982imff_5o', 'Primeira aula de violino: os primeiros sons']]);
  add(['vio-2-8'], [['Of7SB9SECr8', 'Regularidade do arco com colcheias'], ['yrA4K2KeN1Y', 'Violino e ritmo: tocar colcheias']]);
  /* Saxofone */
  add(['sax-0-1'], [['3V1bYnfgfuQ', 'Como tocar saxofone: primeira aula, montagem e postura'], ['YkqAhQk-Kaw', 'Como montar a boquilha do saxofone e colocar a palheta'], ['x2F7gojtYvw', 'Como ajustar a palheta na boquilha']]);
  add(['sax-p-12'], [['VRBDIcd4lB4', 'Boquilha de sax: como escolher'], ['0v_ikANUWO0', 'Qual a melhor boquilha para iniciante no sax'], ['fUrbYGA6CGM', 'A melhor boquilha para iniciante']]);
  add(['sax-p-8'], [['uVfBCxbduGY', 'Diferença entre saxofones alto, tenor e soprano'], ['IEsCwhh1Ygk', 'Sax alto, barítono, soprano ou tenor: qual aprender'], ['Ou_IthGrYTk', 'Alto vs tenor (em inglês)']]);
  add(['sax-2-3'], [['C2r3ty_-a4c', 'Saxofone na prática: todas as notas de Sol maior'], ['j-OzVAL71gM', 'Aula de sax: escala de Sol maior']]);
  add(['sax-2-6', 'sax-2-9'], [['6yML0-dJVOs', 'Escala maior no sax alto: Si bemol'], ['hRu2dogtNa0', 'Como montar a escala de Fá e Si bemol maior'], ['nsF_-cl7oCI', 'Escalas maiores com bemol: Fá, Si bemol e Mi bemol']]);
  add(['sax-2-7', 'sax-2-10'], [['WG2pJ9GZEt8', 'Posição correta da boquilha para afinar o sax'], ['8fCjP4BhIxA', 'Afinação do saxofone'], ['-OM8zc9Wo-g', 'Afinar e tocar afinado no saxofone']]);
  add(['sax-3-1'], [['z9kHRc4n2bg', 'Chave do registo agudo no saxofone'], ['9cy38s9bSUQ', 'Escala de Dó maior usando a chave de registo'], ['0pqQ7ZpcHHs', 'Passagem para o registo agudo com a nota Ré']]);
  add(['sax-5-1'], [['5ZoKcOkIFJ4', 'Como tocar notas super agudas no sax: guia com posições'], ['jnnjxJ8M41E', 'Como tocar notas agudas no saxofone'], ['ijAOdZ6hg4E', 'Como tocar altíssimo no saxofone (em inglês)']]);
  add(['sax-3-2'], [['rAaVJR_W9_o', 'Digitação das escalas maiores com sustenidos e bemóis'], ['sr0DCIYkB9o', 'Escala cromática no sax alto']]);
  add(['sax-4-6'], [['2EEbW_eglDc', 'Pentablues no saxofone'], ['RNRLT74OP6E', 'Escala pentatónica no saxofone'], ['s5jr1bj2tSE', 'Escala blues em Sol: prática diária no sax tenor']]);
  add(['sax-5-3'], [['_Owb4cZNI7c', 'Tirar um solo de sax alto de ouvido'], ['nGNYTeBaVko', 'Como transcrever solos de jazz em 3 passos (em inglês)']]);
  add(['sax-p-11'], [['1uPMkKgDXsc', 'Limpeza e manutenção do saxofone'], ['iClCAdvKlAU', 'Como limpar o saxofone'], ['m6j_cl_intk', 'Cuidados com o saxofone: resposta do técnico']]);
  add(['sax-p-7'], [['4ISeWdVeRbE', 'Como fazer as notas agudas saírem no sax'], ['HGAG8M4UrEc', '5 erros que destroem o seu som no saxofone'], ['mLwu7diDzOk', 'Sem som no saxofone: soluções rápidas (em inglês)']]);
  add(['sax-p-6', 'sax-p-9'], [['Ria3k_NUNcI', 'Como aquecer e melhorar o som no saxofone'], ['HGAG8M4UrEc', '5 erros que destroem o seu som no saxofone']]);
  add(['sax-p-10'], [['5R6nACnbgCo', 'Aprender a tocar saxofone: aula completa para iniciantes'], ['N5TnTwkciWA', 'Aula de saxofone para iniciantes: dicas práticas']]);
  add(['sax-3-8'], [['TwHS9UphSyI', 'Aprender a tocar em naipe'], ['kFwX2YXIXR4', 'O que é preciso para tocar saxofone numa banda']]);
  add(['sax-2-8'], [['16_Lb9G5rHg', 'Divisão rítmica das colcheias e semicolcheias']]);
  window.NDO_VID_EXTRA = M;
})();

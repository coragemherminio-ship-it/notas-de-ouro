/* Professor IA: conversa com um assistente que ensina violino e saxofone.
   Com a função do servidor ativa responde a qualquer pergunta; sem ela, dá respostas guiadas e liga às lições. */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem, ST = window.Store, view = A.view, $ = A.$, esc = A.esc;
  var MSGS = [], DONO = null;
  // A conversa fica guardada por conta (neste dispositivo) e só aparece quando a mesma conta inicia sessão. Sem sessão não se vê nada e nunca se misturam contas.
  function chave() { return N && N.dentro && N.dentro() && N.uid ? 'ndo_ia_' + N.uid() : null; }
  function esquece() { MSGS = []; DONO = null; }   // tira da memória, sem apagar o que ficou guardado da conta
  try { sessionStorage.removeItem('ndo_ia'); localStorage.removeItem('ndo_ia'); } catch (e) {}   // conversas antigas sem dono
  function carrega() {
    var k = chave(); if (!k) { if (MSGS.length || DONO) esquece(); return; }
    if (DONO !== k) { MSGS = []; try { MSGS = JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) {} DONO = k; }
  }
  function guarda() { var k = chave(); if (!k || DONO !== k) return; try { localStorage.setItem(k, JSON.stringify(MSGS.slice(-40))); } catch (e) {} }
  if (N && N.aoMudar) N.aoMudar(function () { if (!chave()) esquece(); else carrega(); });

  var GUIA = [
    [/quanto tempo|em quanto tempo|demora a aprender|quantos (meses|anos)/, 'Depende do tempo que estudares e do instrumento, por isso não prometo prazos. Com 20 minutos por dia, a maioria dos alunos nota progresso nas primeiras semanas e toca peças simples ao fim de alguns meses. Estudar pouco todos os dias vale mais do que muito num só dia.', '#learn', 'Ver a próxima lição'],
    [/comprar|escolher (um|o) (violino|saxofone|piano|instrumento)|qual (o )?melhor instrumento|barato|alugar/, 'Para começar, não precisas de um instrumento caro: um modelo de estudo bem afinado e bem montado chega. Se puderes, pede a um professor ou músico para o experimentar antes de comprares, ou aluga primeiro. O mais importante é escolheres o instrumento de que mais gostas de ouvir, porque é esse que vais querer estudar todos os dias.', '#professores', 'Procurar um professor'],
    [/vibrato/, 'O vibrato é uma pequena oscilação da altura da nota. No violino faz-se com a mão esquerda, a balançar o dedo sobre a corda, e só se treina depois de afinares bem e de teres uma 1.ª posição segura. Começa devagar, a balançar o dedo sem som, e só depois com o arco. É matéria dos níveis mais avançados do curso.', '#learn', 'Ver as lições'],
    [/vergonha|nervos|nervoso|ansios|palco|medo de tocar|tocar em p[uú]blico/, 'É normal ficar nervoso. Toca primeiro para uma pessoa de confiança, depois para duas, e grava-te para te habituares a ser ouvido. Escolhe uma peça que já dominas bem e respira fundo antes de começares. No curso há uma lição para preparar uma atuação.', '#learn', 'Ver as lições'],
    [/r[aá]pid|velocidade|depressa|mais veloz/, 'Para tocar mais rápido, estuda devagar. Põe o metrónomo num tempo em que não erras e só sobe 4 a 5 unidades de cada vez. Divide a passagem difícil em pedaços pequenos e repete cada um com calma. A velocidade vem da precisão, não da pressa.', '#metro', 'Abrir o metrónomo'],
    [/iniciante|principiante|come[cç]ar do zero|sou novo|nunca toquei/, 'Boas-vindas! Começa pelo nível 0 do instrumento que escolheste: aprendes a segurar o instrumento, as primeiras notas e a ler a pauta, passo a passo. 15 a 20 minutos por dia chegam. Diz-me o instrumento e eu explico o que vais aprender.', '#learn', 'Ver as lições'],
    [/agud|registo alto|notas altas/, 'No saxofone, para as notas agudas mantém a garganta aberta e o ar rápido e apoiado no abdómen, sem apertar o lábio nem morder o bocal. Treina primeiro as notas longas do registo médio com som estável e vai subindo meio-tom de cada vez. É matéria dos níveis mais avançados do curso.', '#learn', 'Ver as lições de saxofone'],
    [/^\s*(ol[aá]|oi|bom dia|boa tarde|boa noite|boas|hey|ei)(?![a-zà-ú])|tudo bem|como est[aá]s/, 'Olá! Tudo bem por aqui, obrigado. Em que posso ajudar hoje: piano, viola, violino, saxofone, ler partituras, afinar, ritmo, ou um plano de estudo? Diz-me o instrumento e há quanto tempo tocas, e eu adapto a resposta.', '#learn', 'Ver as lições'],
    [/obrigad|valeu|gracias|thanks/, 'De nada! Se quiseres, diz-me o que vais estudar hoje e monto-te um plano curto.', '', ''],
    [/(preciso|quero|pe[cç]o|tenho)?.{0,20}(ajuda|dificuldade|problema|n[aã]o consigo|n[aã]o sei).{0,40}(piano|viola|violino|saxofone|sax)|^(piano|viola|violino|saxofone|sax)\??$/, 'Claro, ajudo. Para te responder bem preciso de perceber onde estás a ter dificuldade. Será: 1) o som (range, assobia, fraco), 2) afinação, 3) ler a pauta e as notas, 4) ritmo e contar o tempo, 5) postura ou como segurar o instrumento, ou 6) uma música em concreto? Responde com o número ou conta-me por palavras tuas.', '', ''],
    [/\barco\b|corda solta|som feio|\brange\b|assobi/, 'Arco: dedos soltos e curvos, polegar dobrado. Toca a corda solta perto do meio do arco, com o arco paralelo à ponte, e deixa o peso do braço fazer o som. Se range, estás com pouca resina ou muita pressão; se assobia, o arco está inclinado ou longe da ponte. Faz 10 arcadas longas por corda, devagar.', '#learn', 'Ver as lições de arco'],
    [/afin|desafin|afina/, 'No violino afina-se em quintas: Sol, Ré, Lá, Mi (da corda mais grave à mais aguda). Começa pelo Lá, com o afinador, e afina as outras a partir dele. Gira os afinadores finos (na ponte) para pequenos ajustes; só usa as cravelhas se estiver muito desafinado. No saxofone, o som sai mais agudo se empurrares o bocal para dentro.', '#tuner', 'Abrir o afinador'],
    [/respir|embocadura|bocal|palheta|l[aá]bio|\bsoprar\b/, 'Saxofone: lábio inferior sobre os dentes de baixo, dentes de cima no bocal, e ar apoiado no abdómen, como quem enche um balão. Humedece a palheta e coloca-a bem alinhada com a ponta do bocal. Começa por notas longas (Sol) 8 segundos cada, com som estável.', '#learn', 'Ver as lições de saxofone'],
    [/postura|\bsegurar\b|ombro|pesco|\bdor\b|\bdores\b|\blesão\b/, 'Postura: pés à largura dos ombros, costas direitas e ombros soltos. O violino assenta na clavícula e o queixo descansa sem apertar. No saxofone, o peso fica na correia, não nos dedos. Se sentires dor nas mãos, no pescoço ou nos lábios, pára e descansa; se continuar, fala com um profissional de saúde.', '#learn', 'Ver as lições de postura'],
    [/ritmo|tempo|compasso|metr[oó]n|pulsa/, 'Ritmo: bate o pulso com o pé e conta em voz alta (1-2-3-4). Começa lento, num tempo em que não erras, e só sobe 4 a 5 unidades de cada vez. O metrónomo é o teu melhor amigo.', '#metro', 'Abrir o metrónomo'],
    [/escala|d[oó] maior|arpej/, 'Escalas: começa por Dó maior (violino: Ré ou Sol maior, que ficam mais naturais) em semínimas, devagar e com afinação limpa. Depois acrescenta ritmos e arcadas diferentes. As escalas animadas no mapa mostram a ordem dos dedos.', '#mapas', 'Ver escalas animadas'],
    [/transpo|mi bemol|si bemol|alto|tenor/, 'O saxofone alto lê em Mi bemol e o tenor em Si bemol: o que lês na pauta não é o que soa no piano. Na app, escolhe alto ou tenor e a pauta já vem escrita para o teu instrumento.', '#mapas', 'Ver as notas do saxofone'],
    [/harmon|acorde|tonalidade|cad[eê]ncia|\bmodos?\b|intervalo/, 'Harmonia em resumo: um acorde são 3 ou mais notas tocadas juntas (a tríade maior é 1.ª, 3.ª maior e 5.ª). Numa tonalidade, os acordes principais são o I, o IV e o V, e muitas músicas vivem só neles. Um intervalo é a distância entre duas notas (3.ª, 5.ª, oitava…). Experimenta no misturador: escolhe uma tonalidade e ouve os acordes por baixo da tua melodia.', '#mix', 'Abrir o misturador'],
    [/hist[oó]ria|quem foi|barroco|cl[aá]ssic|rom[aâ]ntic|bach|vivaldi|mozart|beethoven|paganini|compositor/, 'Os grandes compositores estão na Biblioteca, com retrato, obras importantes e partituras de domínio público: Bach e Vivaldi (barroco), Mozart e Beethoven (clássico), Paganini e Brahms (romântico). Diz-me qual te interessa e conto-te a história e o que tocar primeiro.', '#biblioteca', 'Ver compositores'],
    [/pauta|\bler\b|\bleio\b|clave|solfej|partitura/, 'Ler pauta: aprende primeiro as cinco linhas (Mi Sol Si Ré Fá) e os quatro espaços (Fá Lá Dó Mi) na clave de Sol. Lê uma nota de cada vez, diz o nome em voz alta e só depois toca.', '#learn', 'Ir para as lições'],
    [/estudar|praticar|rotina|quanto tempo|treino|como estudo/, 'Rotina simples de 20 minutos: 5 de afinação e notas longas, 5 de escalas, 7 de uma música lenta por partes, 3 para tocar a música inteira. Todos os dias, melhor do que muito num dia só. Marca a prática na app para veres a sequência.', '#learn', 'Ver a próxima lição'],
    [/ouvido|solfejo|intona|cantar/, 'Treino de ouvido: canta cada nota antes de a tocar, aprende a reconhecer o intervalo de 5.ª (início de "Brilha, brilha, estrelinha") e a de 3.ª, e confere sempre com o afinador. 5 minutos por dia chegam.', '#tuner', 'Abrir o afinador'],
    [/compor|compos|improvis|melodia pr[oó]pria/, 'Para compor: escolhe uma tonalidade, inventa um motivo de 4 compassos, repete-o com uma pequena variação e termina numa nota de repouso (a 1.ª nota da escala). No Estúdio de composição podes escrever e ouvir a tua pauta.', '#estudio', 'Abrir o estúdio'],
    [/acompanh|tocar com|ritmo de fundo|bateria|play ?along|misturador/, 'O misturador cria uma base de ritmo e acordes para tocares por cima. Escolhe o estilo, o compasso e a velocidade, e podes gravar-te a tocar.', '#mix', 'Abrir o misturador'],
    [/\bonde\b|\bdedos?\b|posi[cç][aã]o|\bnotas?\b|dedilh|chaves?\b/, 'Para ver onde fica cada nota, uso o mapa da app: mostra a régua do violino com os dedos 1, 2, 3 e 4 e as posições, e o saxofone com as chaves a carregar. Carrega numa nota para a ouvires e comparares com a tua.', '#mapas', 'Abrir "Onde fica cada nota"'],
    [/professor|aulas|escola|humano/, 'Um professor humano corrige o que eu não vejo, como a postura e o arco ao vivo. Na zona de Professores podes encontrar quem dê aulas online ou presenciais.', '#professores', 'Ver professores'],
    [/m[uú]sica|\bobras?\b|pe[cç]a|\btocar\b|repert[oó]rio|vivaldi|mozart/, 'Para tocar peças de grandes compositores de domínio público, vai às Obras completas: estão por nível e podes aprender por partes, com acompanhamento.', '#obras', 'Ver obras completas'],
    [/piano|teclado digital|teclas/, 'No piano, as teclas brancas e pretas repetem-se em grupos de 2 e 3 pretas. O Dó é a branca logo à esquerda do grupo de 2. A mão direita costuma ler a clave de Sol e a esquerda a clave de Fá. Começa pela lição "Conhecer o piano" e pela posição de Dó (Dó Ré Mi Fá Sol, dedos 1 a 5).'],
    [/viola|guitarra cl[aá]ssica|trastes?/, 'A viola clássica tem seis cordas de nylon: Mi, Lá, Ré, Sol, Si, Mi (da 6.ª, mais grave, à 1.ª, mais aguda). Toca-se sentado, com a viola na perna esquerda. A mão esquerda carrega nos trastes e a direita toca as cordas com p, i, m, a. Abre o curso de viola, na lição "As partes da viola".']
  ];
  var FALLBACK = [
    'Não consegui responder a isso no modo básico. Escreve a pergunta com uma palavra-chave (por exemplo: afinar, arco, respiração, escalas, ritmo, acordes, Bach) ou diz o instrumento e o que queres melhorar.',
    'Ainda não sei responder a essa pergunta aqui. Experimenta perguntar de outra maneira, ou toca num dos atalhos de baixo. Quanto mais concreta for a pergunta, melhor posso ajudar.',
    'Essa pergunta é maior do que o meu modo básico consegue tratar. Posso ajudar com afinação, postura, arco, respiração, notas, ritmo, harmonia, compositores e rotina de estudo.'
  ];
  var GUIA_SITE = '[Mapa do site Saxovyon, para usares nas respostas. Quando sugerires uma página, escreve exatamente o código com #, que o site transforma em link: ' +
    '#learn (lições do zero ao profissional), #plano (plano de estudo semanal), #songs (músicas para tocar), #obras (obras completas), #biblioteca (compositores), #mestres (grandes mestres), #colecoes (mais músicas), #fado (música portuguesa), ' +
    '#mapas (onde fica cada nota), #tuner (afinador), #metro (metrónomo), #mix (misturador), #train (treino de ouvido e leitura de notas), #estudio (compor), #dicionario (palavras de música), ' +
    '#forum (fórum), #salas (salas de vídeo em direto), #agenda (concertos e festivais), #professores (professores humanos), #assistente (este Professor), #profile (o teu perfil), #legal (informação legal). ' +
    'Só quando ajudar mesmo, termina com 1 página destas; em cumprimentos e conversa simples não sugiras nenhuma. Nunca digas ao aluno para escrever o código no chat nem para procurar no menu: ele toca no link que aparece. Não uses asteriscos nem acentos graves. Só usa estes códigos, nunca inventes outros.]\n\n';
  var NOMES_PAG = { learn: 'Aprender', plano: 'Plano de estudo', songs: 'Músicas', obras: 'Obras completas', biblioteca: 'Biblioteca', mestres: 'Grandes mestres', colecoes: 'Coleções', fado: 'Fado', mapas: 'Mapas das notas', tuner: 'Afinador', metro: 'Metrónomo', mix: 'Misturador', train: 'Treino de ouvido', estudio: 'Estúdio', dicionario: 'Dicionário', forum: 'Fórum', salas: 'Salas', agenda: 'Agenda', professores: 'Professores', assistente: 'Professor IA', profile: 'Perfil', legal: 'Informação legal' };
  var NOMEI = { violino: 'violino', saxofone: 'saxofone', piano: 'piano', viola: 'viola clássica (guitarra clássica de 6 cordas de nylon e trastes, não a viola de arco)', guitarra: 'guitarra portuguesa (12 cordas de aço em 6 pares, afinação de Lisboa ou de Coimbra)', bateria: 'bateria (bombo, caixa, toms, charleston e pratos)' };
  function ctxAluno(ins, niv) {
    return '[Contexto: 6 instrumentos (bateria, guitarra portuguesa, piano, saxofone, viola clássica = guitarra clássica de nylon, violino), cursos do nível 0 ao 5. O aluno estuda ' + (NOMEI[ins] || ins) + (niv !== '' ? ', nível ' + niv : '') +
      '; responde sobre o instrumento que ele nomear. Trata-o por tu, em português de Portugal. Num cumprimento, responde só com um cumprimento curto e pergunta como podes ajudar. Curto.]';
  }
  var nFall = 0;
  var ENSINA = {
    piano: 'No Saxovyon o piano vai do nível 0 ao 5: conhecer o teclado e a postura, notas e posição de Dó, duas mãos, acordes, escalas maiores e menores, pedal, legato e staccato, inversões, progressões, leitura à primeira vista, polifonia e preparar uma atuação. Há teclado interativo, partituras com som e treino de ouvido.',
    viola: 'No Saxovyon a viola clássica (guitarra clássica) vai do nível 0 ao 5: partes da viola, afinação, notas nas cordas e trastes, acordes, arpejos com p-i-m-a, escalas, barra, ligados, baixo alternado, harmónicos, tremolo e preparar uma atuação. Há braço interativo, diagramas de acordes e afinador.',
    guitarra: 'No Saxovyon a guitarra portuguesa vai do nível 0 ao 5: partes do instrumento, afinação de Lisboa e de Coimbra, ordens e notas, unhas e dedos, melodias, acordes, ornamentos e preparar uma atuação. Há braço interativo, diagramas e afinador.',
    bateria: 'No Saxovyon a bateria vai do nível 0 ao 5: partes da bateria, postura, baquetas, ler a pauta, charleston, bombo e caixa, o rock básico, preenchimentos, rudimentos, independência e tocar em banda. Há bateria virtual e ritmos com grelha e som.',
    violino: 'No Saxovyon o violino vai do nível 0 ao 5: postura e arco, cordas soltas, notas e dedos, escalas, posições, vibrato, estudos clássicos e Bach. Há mapa de dedos, partituras com som e afinador.',
    saxofone: 'No Saxovyon o saxofone (alto e tenor) vai do nível 0 ao 5: montar e segurar, embocadura e respiração, notas e dedilhados, escalas, articulação, registo agudo, jazz e blues. Há mapa de chaves e dedos e partituras com som.'
  };
  var ESP = {
    piano: [[/afin/, 'O piano acústico afina-se com um técnico afinador, normalmente uma ou duas vezes por ano. O piano digital nunca precisa de afinação. Na app, o afinador aceita piano para conferires uma nota de cada vez.', '#tuner', 'Abrir o afinador'], [/postura|sentar|banco|m[aã]o|dedos/, 'Piano: senta-te na ponta do banco, com os antebraços na horizontal e os pulsos soltos. Os dedos ficam curvos, como se segurasses uma bola, e o polegar cai de lado. Não aperteis os ombros.'], [/escala|arpej/, 'Piano: começa por Dó maior (só teclas brancas) com a digitação 1 2 3 1 2 3 4 5 na mão direita. Depois Sol e Fá maior, e Lá menor.', '#learn', 'Ver as lições']],
    viola: [[/afin/, 'A viola afina-se, da corda mais grave à mais aguda, em Mi, Lá, Ré, Sol, Si, Mi. Abre o afinador, escolhe Viola e afina uma corda de cada vez, de baixo para cima.', '#tuner', 'Abrir o afinador'], [/postura|segur|sentar|m[aã]o|dedos|unhas/, 'Viola: senta-te com a viola apoiada na perna esquerda, o braço inclinado para cima, e o pé esquerdo num apoio. A mão esquerda carrega perto do traste, com o polegar atrás do braço. A direita toca com p, i, m, a.'], [/escala|arpej|acorde/, 'Viola: os primeiros acordes são Mi menor e Lá menor. Para arpejos usa o padrão p-i-m-a, devagar. As escalas começam em Dó maior na primeira posição.', '#learn', 'Ver as lições']]
  };
  var ESP2 = {
    piano: [
      [/sent|postura|banco/, 'Piano: senta-te na ponta do banco, com as costas direitas e os antebraços na horizontal. Os pulsos ficam soltos e os dedos curvos, como se segurasses uma bola pequena. Os pés assentam no chão (ou no pedal).', '#learn', 'Ver as lições de piano'],
      [/pedal/, 'O pedal da direita (de sustain) prolonga o som das notas. Carrega logo depois de tocares o acorde e levanta quando mudas de harmonia, para o som não ficar empastado. Mantém o calcanhar no chão. Começa a estudar sem pedal e acrescenta-o quando a música já estiver segura.', '#learn', 'Ver as lições de piano'],
      [/acorde|tr[ií]ade/, 'No piano, uma tríade maior é a nota de partida, mais 4 meios-tons, mais 3 meios-tons. Dó maior é Dó Mi Sol, tocado com os dedos 1, 3 e 5 da mão direita. Uma tríade menor troca a ordem: 3 meios-tons e depois 4 (Lá menor é Lá Dó Mi).', '#mix', 'Ouvir acordes no misturador'],
      [/escala/, 'A escala de Dó maior só usa teclas brancas: Dó Ré Mi Fá Sol Lá Si Dó. Na mão direita, usa os dedos 1 2 3, passa o polegar por baixo e continua 1 2 3 4 5. Toca devagar, com som igual em todas as notas.', '#learn', 'Ver as lições de piano'],
      [/ler|leio|nota|pauta|clave/, 'No piano, a mão direita costuma ler a clave de Sol e a esquerda a clave de Fá. O Dó central fica no meio do teclado e escreve-se numa linha pequena entre as duas pautas. Lê uma nota de cada vez, diz o nome e só depois toca.', '#train', 'Treinar a leitura de notas']
    ],
    viola: [
      [/traste/, 'Os trastes são as barras de metal no braço da viola. Carrega a corda mesmo antes do traste (não em cima dele), com a ponta do dedo, para o som sair limpo. O traste 12 fica a meio da corda e dá a nota uma oitava acima da corda solta.', '#learn', 'Ver as lições de viola'],
      [/barra|pestana/, 'A barra é quando o indicador carrega várias cordas ao mesmo tempo no mesmo traste, por exemplo no acorde de Fá maior. Usa o lado do dedo, perto do traste, e carrega só o necessário. É normal custar no início: treina poucos minutos de cada vez.', '#learn', 'Ver as lições de viola'],
      [/corda|nota|afina/, 'A viola clássica tem seis cordas de nylon: Mi, Lá, Ré, Sol, Si, Mi (da 6.ª, mais grave, à 1.ª, mais aguda). O mapa mostra onde fica cada nota nos trastes e o afinador tem a opção Viola.', '#mapas', 'Abrir o mapa das notas']
    ],
    saxofone: [
      [/afin|desafin/, 'No saxofone afina-se movendo o bocal na rolha do pescoço: empurrado para dentro o som sobe, puxado para fora desce. Aquece o instrumento, toca uma nota longa e confere com o afinador da app. Se estiver baixo, empurra um pouco o bocal; se estiver alto, puxa-o.', '#tuner', 'Abrir o afinador'],
      [/segur|\bmont|postura|correia/, 'Montagem: põe a correia ao pescoço, encaixa o pescoço no corpo sem forçar as chaves, e depois o bocal com a palheta bem alinhada com a ponta. A correia segura o peso do saxofone e o polegar direito apoia no gancho. Mantém as costas direitas e os ombros soltos.', '#learn', 'Ver as lições de saxofone'],
      [/som limpo|som sujo|chia|abafad|som feio|embocadura|palheta/, 'Para um som limpo no saxofone: palheta bem humedecida e alinhada, lábio inferior sobre os dentes de baixo e ar constante apoiado no abdómen. Se chia, a palheta pode estar rachada ou mal posta; se soa abafado, estás a apertar demais. Treina notas longas todos os dias.', '#learn', 'Ver as lições de saxofone'],
      [/limp|guardar|esfreg/, 'Depois de tocar: passa o esfregão pelo corpo e pelo pescoço, seca o bocal, tira a palheta e guarda-a num estojo próprio. Nunca deixes a palheta no bocal.', '', ''],
      [/dedilh|dedos|chave|nota/, 'O mapa mostra as chaves e os dedos de cada nota: escolhe alto ou tenor, carrega na nota e vês as chaves a carregar, com o som.', '#mapas', 'Abrir o mapa das notas'],
      [/escala/, 'Começa pelas escalas com poucas alterações, devagar, em notas longas e com som estável. O saxofone alto e o tenor são instrumentos transpositores: na app a pauta já vem escrita para o teu. O mapa mostra a sequência de dedos de cada nota.', '#mapas', 'Ver as notas do saxofone']
    ],
    violino: [
      [/quais.*corda|cordas do violino|n[uú]mero de cordas/, 'O violino tem quatro cordas, afinadas em quintas: Sol (a mais grave), Ré, Lá e Mi (a mais aguda).', '#tuner', 'Abrir o afinador'],
      [/resina|pez/, 'A resina passa-se nos pelos do arco, de uma ponta à outra, só quando o arco deixa de agarrar a corda. Em arcos novos é preciso mais. Demasiada resina deixa pó e som áspero. No fim, afrouxa o arco.', '', ''],
      [/primeira posi|1\.?ª posi|1a posi/, 'A 1.ª posição é a posição base da mão esquerda, perto da pestana: os dedos 1, 2, 3 e 4 tocam as notas mais próximas das cordas soltas. É onde começas e onde está quase tudo no início.', '#mapas', 'Ver o mapa de dedos']
    ]
  };
  function instDe(q) { return /guitarra portuguesa|guitarra de coimbra|guitarra de lisboa|guitarra de fado/.test(q) ? 'guitarra' : /bateria|baquetas?|bombo|charleston/.test(q) ? 'bateria' : /piano|teclado|teclas/.test(q) ? 'piano' : /viola|guitarra cl[aá]ssica|trastes?/.test(q) ? 'viola' : /violino|arco/.test(q) ? 'violino' : /saxofone|\bsax\b|palheta|bocal/.test(q) ? 'saxofone' : null; }
  function local(p) {
    var q = p.toLowerCase(), ik = instDe(q), vz = window.NDO && window.NDO.voz ? window.NDO.voz() : 'violino', atual = (vz === 'alto' || vz === 'tenor') ? 'saxofone' : vz;
    var longo = /quanto tempo|demora|quantos (meses|anos)/.test(q);
    if (!longo && /(o que|que|como|quero|queria|gostava).{0,30}(ensin|aprend|curso|ajud|come[cç]ar)|^\s*(piano|viola|violino|saxofone|sax|teclado)\s*\??\s*$/.test(q) && (ik || /o que (me )?(podes )?ensinar/.test(q))) return { texto: ENSINA[ik || atual], link: '#learn', label: 'Ver as lições' };
    if (!longo && ik && /ensin|aprend|adoro|gosto|ent[aã]o|quero|come[cç]ar/.test(q) && !/afin|postura|\barco\b|\bdor\b|ritmo|escala|acorde/.test(q)) return { texto: ENSINA[ik], link: '#learn', label: 'Ver as lições' };
    if (!ik && /^\s*ensinas(-me)?\s*\??\s*$/.test(q)) return { texto: ENSINA[atual], link: '#learn', label: 'Ver as lições' };
    var k2 = ik || atual;
    if (ESP2[k2]) for (var j2 = 0; j2 < ESP2[k2].length; j2++) if (ESP2[k2][j2][0].test(q)) return { texto: ESP2[k2][j2][1], link: ESP2[k2][j2][2] || '', label: ESP2[k2][j2][3] || '' };
    if (ESP[k2]) for (var j = 0; j < ESP[k2].length; j++) if (ESP[k2][j][0].test(q)) return { texto: ESP[k2][j][1], link: ESP[k2][j][2] || '', label: ESP[k2][j][3] || '' };
    for (var i = 0; i < GUIA.length; i++) if (GUIA[i][0].test(q)) return { texto: GUIA[i][1], link: GUIA[i][2], label: GUIA[i][3] };
    return { texto: FALLBACK[nFall++ % FALLBACK.length], link: '#learn', label: 'Ver as lições', basico: true };
  }

  function bolha(m) {
    var l = m.link ? '<br><a class="btn g sm" href="' + esc(m.link) + '">' + esc(m.label || 'Abrir') + '</a>' : '';
    return '<div class="ia-b ' + (m.papel === 'ia' ? 'ia' : 'eu') + '">' + esc(m.texto).replace(/`/g, '').replace(/\*\*/g, '').replace(/\n/g, '<br>').replace(/(^|[\s(`"'*])(#(?:learn|plano|songs|obras|biblioteca|mestres|colecoes|fado|mapas|tuner|metro|mix|train|estudio|dicionario|forum|salas|agenda|professores|assistente|profile|legal))/g, function (_, a, c) { return a + '<a href="' + c + '">' + (NOMES_PAG[c.slice(1)] || c) + '</a>'; }) + l + '</div>';
  }
  function desenha() { var c = $('#iac'); if (!c) return; c.innerHTML = MSGS.map(bolha).join(''); var b = c.querySelectorAll('.ia-b'), u = b[b.length - 1]; c.scrollTop = (u && u.classList.contains('ia')) ? Math.max(0, u.offsetTop - c.offsetTop - 8) : c.scrollHeight; }

  async function pgAssistente() {
    await N.espera;
    var p = ST.atual(), ins = (p && p.inst) || 'violino', niv = (p && p.nivel) != null ? p.nivel : '';
    carrega();
    if (!MSGS.length) MSGS.push({ papel: 'ia', texto: 'Olá! Sou o Professor da Saxovyon, uma inteligência artificial. Sei de música em geral: piano, viola clássica, violino, saxofone, teoria, leitura de pauta, ritmo, harmonia, história, compositores, composição, ouvido e como estudar. Pergunta-me o que quiseres. Um professor humano ajuda no que eu não consigo ver, como a postura ao vivo.' });
    view.innerHTML = '<div class="stack"><a class="back" href="#learn">‹ Aprender</a><div><span class="kicker">Professor IA</span><h1>Pergunta ao Professor</h1></div>' +
      (N.dentro && N.dentro() ? '' : '<div class="tip">Para conversar livremente com o Professor, <a href="#entrar">entra ou cria conta</a>. Sem conta tens respostas guiadas.</div>') +
      '<div id="iac" class="ia-chat" aria-live="polite"></div><form id="iaf" class="row"><input id="iai" class="inp" maxlength="500" placeholder="Escreve a tua pergunta…" aria-label="Pergunta" autocomplete="off"><button class="btn" type="submit" id="iag">Enviar</button></form>' +
      '<div class="row" style="flex-wrap:wrap">' + ['Como afino?', 'O que ensinas de piano?', 'O que ensinas de viola?', 'Como respiro no saxofone?', 'O que são acordes?', 'Quem foi Bach?', 'Como estudo 20 minutos?'].map(function (q) { return '<button type="button" class="btn g sm ia-q">' + q + '</button>'; }).join('') + '</div>' +
      '<p class="small muted">Sou uma IA e posso errar. Em caso de dor, pára e fala com um profissional. <a href="#professores">Procurar um professor</a></p><button class="btn g sm" id="iax" type="button">Nova conversa</button></div>';
    desenha();
    async function envia(t) {
      t = t.trim(); if (!t) return; MSGS.push({ papel: 'eu', texto: t }); desenha(); var g = $('#iag'); g.disabled = true;
      var resp = null;
      var ql = t.toLowerCase(), simples = instDe(ql) && /(o que|quero|queria|gostava).{0,30}(ensin|aprend|come[cç]ar)|^\s*(piano|viola|violino|saxofone|sax)\s*\??\s*$/.test(ql);
      if (N.sb && N.dentro && N.dentro() && !simples) {
        var motivo = '';
        try {
          var r = await Promise.race([N.sb.functions.invoke('rapid-endpoint', { body: { mensagens: MSGS.slice(-12).map(function (m, i, a) { return i === a.length - 1 ? { papel: m.papel, texto: ('Pergunta do aluno: ' + m.texto.slice(0, 600) + '\n\n' + GUIA_SITE + ctxAluno(ins, niv)).slice(0, 1480) } : m; }), instrumento: instDe(t.toLowerCase()) || ins, nivel: String(niv) } }), new Promise(function (_, rej) { setTimeout(function () { rej(new Error('demorou mais de 30 s')); }, 30000); })]);
          if (r.data && r.data.texto) resp = { papel: 'ia', texto: r.data.texto };
          else if (r.error && r.error.context && r.error.context.status === 429) resp = { papel: 'ia', texto: 'Já usaste as perguntas de hoje. Volta amanhã, e entretanto vê as lições e o mapa das notas.', link: '#learn', label: 'Ver lições' };
          if (!resp && r.error) { var st = r.error.context && r.error.context.status; var corpo = ''; try { corpo = await r.error.context.text(); } catch (e2) {} motivo = 'erro ' + (st || '?') + (/WORKER_RESOURCE_LIMIT/.test(corpo) ? ' sem recursos no servidor' : ' ' + String(corpo || r.error.message || '').slice(0, 100)); }
        } catch (e) { motivo = 'falha: ' + (e && e.message ? e.message : e); }
      }
      if (!resp) { var l = local(t); resp = { papel: 'ia', texto: l.texto, link: l.link, label: l.label }; if (!(N.dentro && N.dentro()) && !MSGS.some(function (m) { return m.aviso; })) { resp.texto += '\n\nPara o Professor responder a qualquer pergunta, entra na tua conta (botão Entrar, em cima). Sem conta só tenho respostas guiadas.'; resp.aviso = 1; } if (N.dentro && N.dentro() && (motivo || !MSGS.some(function (m) { return m.aviso; }))) { resp.texto += (motivo ? '\n\n(O Professor completo não respondeu desta vez, por isso esta é a resposta básica. Tenta outra vez daqui a pouco.)' : '\n\n(Estás no modo básico: o Professor completo, que responde a qualquer pergunta, ainda não está ligado no servidor.)') + (motivo ? '\n[' + motivo + ']' : ''); resp.aviso = 1; } }
      MSGS.push(resp); guarda(); desenha(); g.disabled = false; $('#iai').focus();
    }
    (function () {
      var st = view.querySelector('.stack'), ch = $('#iac'), inp = $('#iai'), f = $('#iaf');
      function movel() { return window.innerWidth < 900; }
      function ajusta() {
        if (!movel() || !st.classList.contains('ia-foco')) { ch.style.maxHeight = ''; return; }
        var vv = window.visualViewport, h = vv ? vv.height : window.innerHeight, nav = document.getElementById('nav');
        var topo = ch.getBoundingClientRect().top, nv = nav && nav.getBoundingClientRect().top < h ? nav.offsetHeight : 0, base = nv + f.offsetHeight + 24;
        ch.style.maxHeight = Math.max(120, h - topo - base) + 'px'; desenha();
      }
      inp.addEventListener('focus', function () { if (!movel()) return; st.classList.add('ia-foco'); setTimeout(ajusta, 80); setTimeout(ajusta, 350); });
      inp.addEventListener('blur', function () { setTimeout(function () { if (document.activeElement !== inp) { st.classList.remove('ia-foco'); ajusta(); } }, 200); });
      $('#iag').addEventListener('pointerdown', function (e) { if (st.classList.contains('ia-foco')) e.preventDefault(); });
      if (window.visualViewport) window.visualViewport.addEventListener('resize', ajusta);
    })();
    $('#iaf').onsubmit = function (e) { e.preventDefault(); var i = $('#iai'), t = i.value; i.value = ''; envia(t); };
    Array.prototype.forEach.call(document.querySelectorAll('.ia-q'), function (b) { b.onclick = function () { envia(b.textContent); }; });
    $('#iax').onclick = function () { MSGS = []; guarda(); pgAssistente(); };
  }

  var R = window.NDO_ROTAS = window.NDO_ROTAS || {}; R.assistente = pgAssistente;
  window.NDO_NAV = window.NDO_NAV || {}; window.NDO_NAV.assistente = 'assistente';
  if (/^#assistente(\/|$)/.test(location.hash)) A.route();
})();

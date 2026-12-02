/* Saxofone: aulas que completam a escola (ritmo, ouvido, escalas, intervalos, banda, jazz, história, exame, cuidados). */
(function () {
  'use strict';
  var C = window.CURSO; if (!C || !C.saxofone) return;
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function A(titulo, tom, corpo, leg, comp, un, tempo) { return { t: 'abc', s: { titulo: titulo, tom: tom, compasso: comp || '4/4', unidade: un || '1/4', tempo: tempo || 60, corpo: corpo }, leg: leg }; }
  function Li(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }
  var novas = [
    Li('sax-1-8', 1, 'Primeiras frases com Si, Lá e Sol', 10, 'Três notas, muita música', 'Tocar frases curtas com três notas, com som igual e língua leve.', [
      P('Com só três notas já se faz música. Estas frases usam <b>Si, Lá e Sol</b> (as notas que escreves e dedilhas). O objectivo é um som igual, de uma nota para a outra, e a língua a separar sem pancada.'),
      S(['Sopra Si, Lá e Sol em notas longas, uma de cada vez, e confirma que o som tem a mesma cor.', 'Toca a frase abaixo devagar, com "tu" leve em cada nota nova.', 'Repete com o ar contínuo e a língua só a tocar na palheta. Se a nota tremer, pára e respira.']),
      A('Frase com Si, Lá e Sol', 'C', 'B B A A | G4 | B A G A | B4 |]', 'Conta quatro tempos em cada compasso.'),
      L(['Ar constante: a língua só interrompe, nunca bate.', 'Dedos juntos e relaxados.', 'Respira nos finais de frase.']),
      Q('Que notas usa esta frase?', ['Dó, Ré e Mi', 'Si, Lá e Sol', 'Fá, Mi e Ré'], 1, 'São as três primeiras notas do saxofone.'),
      Q('Para que serve a língua?', ['Soprar mais forte', 'Separar as notas, tocando de leve na palheta', 'Fechar a boca'], 1, 'A língua interrompe o som sem parar o ar.'),
      D('Toca a frase ao som de um metrónomo a 60.')]),

    Li('sax-2-8', 2, 'Ritmos: colcheias, pontuado e síncopa', 12, 'Mais figuras, a língua certa', 'Tocar colcheias, ritmos pontuados e síncopas com articulação clara.', [
      P('Quando as notas são mais curtas, a língua tem de ser mais rápida e mais leve. Nas <b>colcheias</b> (duas notas por tempo) usa a sílaba "tu-tu"; num <b>ritmo pontuado</b> (longa-curta) a nota curta é leve e a longa tem apoio.'),
      S(['Toca uma só nota (Sol) em colcheias, com "tu-tu" leve, quatro pares por compasso.', 'Passa ao ritmo pontuado: nota longa de três quartos de tempo e nota curta de um quarto.', 'Experimenta uma síncopa simples: a nota começa a meio do tempo e prolonga-se. Bate o pé no pulso.']),
      A('Colcheias e ritmo pontuado', 'C', 'G/G/ G/G/ G/G/ G/G/ | A3/2 G/ A3/2 G/ | B B B2 |]', 'Colcheias, ritmo pontuado e notas longas.', '4/4', '1/4', 72),
      Q('Em colcheias, a língua deve ser…', ['Mais lenta', 'Mais leve e rápida', 'Igual a notas longas'], 1, 'Notas curtas pedem articulação curta.'),
      Q('No ritmo pontuado, a nota curta é…', ['A mais forte', 'A mais leve e rápida', 'A mais longa'], 1, 'A curta é leve para não atropelar a longa.'),
      D('Estuda com o metrónomo a 60 e só depois acelera de quatro em quatro batidas.')]),

    Li('sax-2-9', 2, 'Escalas de Ré maior e Si♭ maior', 14, 'Um sustenido e um bemol em cada nota', 'Tocar as escalas de Ré e Si♭ maior numa oitava com a armação de clave certa.', [
      P('Todas as escalas maiores seguem o mesmo padrão de tons (T) e meios-tons (S): <b>T T S T T T S</b>. O que muda é a armação de clave. <b>Ré maior</b> tem dois sustenidos (Fá♯ e Dó♯). <b>Si♭ maior</b> tem dois bemóis (Si♭ e Mi♭).'),
      S(['Consulta, nos Mapas do site (Chaves e dedos), o dedilhado de cada nota nova (Fá♯, Dó♯, Si♭, Mi♭).', 'Toca a escala de Ré maior devagar, uma nota de cada vez, com som longo e igual.', 'Toca a de Si♭ maior com o mesmo cuidado. Repara onde o dedilhado muda para os bemóis.', 'Quando estiverem limpas, toca-as sem parar, a subir e a descer, com metrónomo a 60.']),
      A('Ré maior, uma oitava', 'D', 'D E F G | A B c d | d c B A | G F E D |]', 'Fá♯ e Dó♯ já vêm na armação.'),
      A('Si♭ maior, uma oitava', 'Bb', 'B, C D E | F G A B | B A G F | E D C B, |]', 'Si♭ e Mi♭ já vêm na armação.'),
      Q('Quantos sustenidos tem a armação de Ré maior?', ['Um', 'Dois', 'Três'], 1, 'Ré maior tem Fá♯ e Dó♯.'),
      Q('O padrão de tons e meios-tons de uma escala maior é…', ['T T S T T T S', 'T S T T S T T', 'S T T T S T T'], 0, 'Dois tons, meio-tom, três tons e meio-tom.'),
      D('Aprende cada escala por ouvido, não só pelos dedos: canta-a antes de a tocar.')]),

    Li('sax-2-10', 2, 'Ouvido e afinação no saxofone', 12, 'Ouvir e ajustar com a embocadura', 'Ouvir se uma nota está afinada e corrigir com a embocadura e o ar.', [
      P('O saxofone não afina sozinho: cada nota pode ficar um pouco <b>alta</b> ou <b>baixa</b> consoante a embocadura, a posição da boquilha no pescoço e o ar. O teu ouvido é o primeiro afinador.'),
      S(['Afina primeiro uma nota de referência (Sol ou Lá) com um afinador ou com um piano.', 'Toca uma escala devagar e ouve se alguma nota soa mais alta ou mais baixa do que as outras.', 'Corrige com pequenas mudanças: mais pressão da boca e ar mais rápido sobem a nota; menos pressão, descem.', 'Se todas as notas estiverem altas ou baixas, ajusta a boquilha no pescoço: empurra para dentro para subir, puxa para fora para descer.']),
      L(['Notas agudas tendem a ficar altas, as graves a ficar baixas.', 'Não aperte os lábios para corrigir: usa o ar.', 'Ouve-te com um afinador de vez em quando para treinar o ouvido.']),
      Q('Se todas as notas estão altas, o que fazes?', ['Puxas a boquilha para fora', 'Empurras a boquilha para dentro', 'Mudas de palheta'], 0, 'Puxar a boquilha alonga o tubo e baixa a afinação.'),
      Q('O que pode corrigir uma nota um pouco baixa?', ['Mais ar rápido e embocadura firme', 'Menos ar', 'Mudar de dedilhado'], 0, 'Mais apoio de ar sobe a nota.'),
      D('Faz o mesmo exercício todos os dias: três notas longas, ouvindo o som com atenção.')]),

    Li('sax-3-5', 3, 'Escalas menores no saxofone', 14, 'Lá menor natural, harmónica e melódica', 'Tocar as escalas menores de Lá nas três formas.', [
      P('As escalas <b>menores</b> têm três formas: <b>natural</b> (sem alterações), <b>harmónica</b> (7.º grau subido) e <b>melódica</b> (6.º e 7.º subidos a subir, naturais a descer). Lá menor natural tem as mesmas notas de Dó maior.'),
      S(['Toca a Lá menor natural: Lá, Si, Dó, Ré, Mi, Fá, Sol, Lá.', 'Toca a harmónica: sobe o Sol para Sol♯. O salto entre Fá e Sol♯ é um tom e meio.', 'Toca a melódica: a subir, Fá♯ e Sol♯; a descer, Sol e Fá naturais.']),
      A('Lá menor natural', 'C', 'A B c d | e f g a | a g f e | d c B A |]', 'Mesmas notas de Dó maior, começando em Lá.'),
      A('Lá menor harmónica', 'C', 'A B c d | e f ^g a | a ^g f e | d c B A |]', 'O Sol sobe meio tom.'),
      A('Lá menor melódica', 'C', 'A B c d | e ^f ^g a | a g f e | d c B A |]', 'A subir Fá♯ e Sol♯; a descer naturais.'),
      Q('Na escala menor harmónica, que grau sobe?', ['O 3.º', 'O 6.º', 'O 7.º'], 2, 'O 7.º grau sobe meio tom para fazer a sensível.'),
      Q('Lá menor natural usa as mesmas notas de…', ['Sol maior', 'Dó maior', 'Ré maior'], 1, 'É a relativa menor de Dó maior.'),
      D('Toca cada forma devagar e ouve a cor menor.')]),

    Li('sax-3-6', 3, 'Intervalos e arpejos', 14, 'Saltos limpos entre as notas', 'Tocar saltos e arpejos com som igual e boa afinação.', [
      P('Um <b>arpejo</b> toca as notas de um acorde uma a uma. Os saltos pedem ao ar e aos dedos que trabalhem juntos: o ar não pode cair entre as notas.'),
      S(['Toca o arpejo de Dó maior (Dó, Mi, Sol, Dó) devagar, em notas longas.', 'Passa a Sol maior e Fá maior, sempre com o mesmo padrão: nota 1, 3, 5, 8.', 'Toca os intervalos pelo nome: terça, quinta, oitava. Ouve a sonoridade de cada um.']),
      A('Arpejo de Dó maior', 'C', 'C E G c | c G E C |]', 'Tónica, terça, quinta, oitava, a subir e a descer.'),
      A('Arpejo de Sol maior', 'G', 'G B d g | g d B G |]', 'O mesmo padrão em Sol maior.'),
      Q('Um arpejo toca…', ['Todas as notas ao mesmo tempo', 'As notas de um acorde uma a uma', 'Só a nota mais grave'], 1, 'Arpejar é tocar um acorde nota a nota.'),
      Q('Quais são as notas do arpejo de Dó maior?', ['Dó, Mi, Sol', 'Dó, Ré, Mi', 'Dó, Fá, Sol'], 0, 'Tónica, terça e quinta.'),
      D('Em cada salto, imagina a nota seguinte antes de a tocar.')]),

    Li('sax-3-7', 3, 'Ligar notas e saltar de registo', 14, 'Legato entre o grave e o agudo', 'Ligar notas e mudar de registo sem rachar o som.', [
      P('Passar do registo grave ao agudo pede a chave da oitava e um ar mais rápido. O som só racha quando o ar para ou a embocadura muda de repente.'),
      S(['Toca duas notas ligadas, uma grave e outra aguda (por exemplo, Dó e Dó agudo), com um só sopro.', 'Mantém a embocadura e acelera um pouco o ar na subida.', 'Faz a mesma frase a descer: o ar continua, sem apertar os lábios.']),
      A('Saltos de oitava ligados', 'C', 'C c C c | D d D d | E e E e | C4 |]', 'Cada par é ligado, sem língua.'),
      L(['Polegar: carrega a chave da oitava com rapidez.', 'Sem língua entre as notas ligadas.', 'Ar contínuo e firme.']),
      Q('Para subir de registo é preciso…', ['Menos ar', 'Chave da oitava e ar mais rápido', 'Apertar os lábios'], 1, 'A chave da oitava e o ar mais rápido ajudam o agudo.'),
      Q('Notas ligadas tocam-se…', ['Com língua em cada nota', 'Sem língua entre elas', 'Com pausas'], 1, 'Legato é ligar as notas no mesmo sopro.'),
      D('Grava-te: o ouvido de fora ouve bem se o som racha.')]),

    Li('sax-3-8', 3, 'Tocar em banda e em big band', 12, 'Naipes, partituras e entrada certa', 'Perceber como se toca num grupo de saxofones, de jazz ou de concerto.', [
      P('Numa <b>big band</b> os saxofones formam um naipe: normalmente dois altos, dois tenores e um barítono. Em bandas filarmónicas há também sopranos e outros sopros. Todos têm de tocar com o mesmo estilo e o mesmo som.'),
      S(['Afina com o grupo: um instrumento dá a nota, todos ajustam a boquilha.', 'Ouve o líder do naipe (normalmente o 1.º alto). Segue a sua articulação e dinâmica.', 'Respeita as marcações: onde sobe, onde desce, onde é curto, onde é longo.', 'No ensaio, anota a lápis o que o maestro disser.']),
      L(['Entrar a tempo: respira com o gesto do maestro.', 'O saxofone alto lê em Mi♭ e o tenor em Si♭: cada um tem a sua parte.', 'Em solo, ouve o resto da banda e toca por cima.']),
      Q('Quantos saxofones tem tipicamente um naipe de big band?', ['Dois', 'Cinco', 'Dez'], 1, 'Dois altos, dois tenores e um barítono.'),
      Q('Quem lidera normalmente o naipe de saxofones?', ['O 1.º alto', 'O barítono', 'O baterista'], 0, 'O 1.º alto lidera o naipe.'),
      D('Treina em casa com uma gravação de big band: toca a tua parte por cima dela.')]),

    Li('sax-4-5', 4, 'Escalas em todas as tonalidades', 16, 'Um método para todos os tons', 'Organizar o estudo das escalas em todos os tons maiores e menores.', [
      P('Para tocar com liberdade, conhece as escalas em <b>todas as tonalidades</b>. Um bom método é estudar um tom por semana: escala maior, três formas de menor, arpejos e terças.'),
      S(['Começa pelos tons mais fáceis no saxofone: Dó, Fá, Si♭, Mi♭, Sol e Ré.', 'Faz um quadro com a armação de cada tom e confirma no círculo das quintas.', 'Estuda uma tonalidade por semana: escala maior, menor natural, menor harmónica e melódica, arpejo maior e menor.', 'Passa a duas oitavas quando uma oitava estiver limpa e igual no som.']),
      L(['Sustenidos: Sol (1), Ré (2), Lá (3), Mi (4), Si (5).', 'Bemóis: Fá (1), Si♭ (2), Mi♭ (3), Lá♭ (4), Ré♭ (5).', 'Cada maior tem a sua relativa menor, três graus abaixo.']),
      Q('Quantos bemóis tem Mi♭ maior?', ['Dois', 'Três', 'Quatro'], 1, 'Si♭, Mi♭ e Lá♭.'),
      Q('Qual tonalidade tem um sustenido?', ['Sol maior', 'Ré maior', 'Dó maior'], 0, 'Sol maior tem um sustenido: Fá♯.'),
      D('Uma tonalidade bem estudada vale mais do que cinco mal tocadas.')]),

    Li('sax-4-6', 4, 'A escala de blues e a pentatónica', 16, 'Seis notas para improvisar', 'Tocar a escala de blues e usá-la numa pequena improvisação.', [
      P('A <b>pentatónica menor</b> (cinco notas) e a <b>escala de blues</b> (seis notas) são as ferramentas mais usadas na improvisação. Em Dó, a escala de blues é: Dó, Mi♭, Fá, Sol♭, Sol, Si♭, Dó. A nota Sol♭ chama-se "blue note".'),
      S(['Toca a escala de blues devagar, a subir e a descer.', 'Cria uma frase de quatro compassos usando só estas notas. Repete uma ideia, depois varia-a.', 'Toca por cima de um blues gravado (ou do misturador do site) em Dó.']),
      A('Escala de blues em Dó', 'C', 'C _E F _G | G _B c2 |]', 'Seis notas: a "blue note" é o Sol♭.'),
      L(['Faz pausas: o silêncio também é música.', 'Repete uma ideia curta em vez de tocar muitas notas.', 'Ouve discos de blues e jazz para apanhar o fraseado.']),
      Q('Qual é a "blue note" da escala de blues de Dó?', ['Dó♯', 'Sol♭', 'Fá♯'], 1, 'É o Sol♭ (ou Fá♯), a nota de tensão do blues.'),
      Q('Quantas notas tem a escala de blues?', ['Cinco', 'Seis', 'Sete'], 1, 'São seis notas.'),
      D('Toca a mesma ideia curta três vezes, mudando só uma nota. Já estás a improvisar.')]),

    Li('sax-4-7', 4, 'A história do saxofone e o seu repertório', 14, 'Do século XIX ao jazz', 'Conhecer a história do saxofone e o que ouvir de cada época.', [
      P('O saxofone foi inventado pelo belga <b>Adolphe Sax</b> na década de 1840 e patenteado em 1846. Queria um instrumento que juntasse a força dos metais com a flexibilidade das madeiras. Foi usado primeiro em bandas militares e na música clássica francesa.'),
      L(['<b>Clássico</b>: Debussy (<i>Rapsódia para saxofone</i>), Glazunov (<i>Concerto</i>, 1934), Ibert (<i>Concertino da camera</i>, 1935).', '<b>Jazz</b>: Charlie Parker, John Coltrane, Sonny Rollins, Cannonball Adderley.', '<b>Música popular e pop</b>: saxofone presente em muitos estilos desde o século XX.']),
      S(['Escolhe um saxofonista clássico e um de jazz e ouve uma gravação de cada um.', 'Repara na diferença de som: o clássico é mais claro e estável, o de jazz mais livre e expressivo.', 'Toca uma melodia curta, imitando o fraseado de um dos dois.']),
      Q('Quem inventou o saxofone?', ['Adolphe Sax', 'Charlie Parker', 'Claude Debussy'], 0, 'Adolphe Sax, belga, na década de 1840.'),
      Q('Qual destes é um saxofonista de jazz?', ['John Coltrane', 'Claude Debussy', 'Glazunov'], 0, 'Coltrane é um dos grandes saxofonistas do jazz.'),
      D('Faz uma lista de cinco gravações de saxofone de que gostes e ouve uma por dia.')]),

    Li('sax-4-8', 4, 'Ler cifras e tocar sobre acordes', 16, 'Acordes, escalas e o ii-V-I', 'Ler uma cifra simples e escolher notas que encaixam em cada acorde.', [
      P('Em jazz e música popular a partitura muitas vezes só traz a <b>melodia</b> e as <b>cifras</b> (os acordes por cima). Tu escolhes as notas. O encadeamento mais comum é o <b>ii-V-I</b>: em Dó, Ré menor 7, Sol 7 e Dó maior 7.'),
      S(['Toca os arpejos: Dm7 (Ré, Fá, Lá, Dó), G7 (Sol, Si, Ré, Fá), Cmaj7 (Dó, Mi, Sol, Si).', 'Liga os arpejos a subir e a descer: o último de cada acorde é o primeiro do seguinte.', 'Escolhe as escalas: Ré dórico sobre Dm7, Sol mixolídio sobre G7, Dó jónico (maior) sobre Cmaj7. Todas usam as notas de Dó maior.']),
      A('Arpejos do ii-V-I em Dó', 'C', 'D F A c | G B d f | C E G B |]', 'Dm7, G7 e Cmaj7, um por compasso.'),
      Q('Em Dó, o ii-V-I é…', ['Dm7 – G7 – Cmaj7', 'C – F – G', 'Am – Dm – G'], 0, 'Ré menor 7, Sol 7 e Dó maior 7.'),
      Q('Que escala combina com o acorde Cmaj7?', ['Dó maior (jónico)', 'Blues em Dó', 'Cromática'], 0, 'A escala maior de Dó encaixa em Cmaj7.'),
      D('Aprende primeiro o ii-V-I em Dó e depois em Fá e Sol.')]),

    Li('sax-5-5', 5, 'Preparar um exame de grau', 16, 'Escalas, peças, leitura e ouvido', 'Perceber o que se pede num exame de grau e organizar a preparação.', [
      P('Em muitos países existem <b>exames de grau</b> (do 1 ao 8, e diplomas) em escolas de música e conservatórios. As provas variam, mas costumam ter quatro partes: <b>escalas e arpejos</b>, <b>peças</b>, <b>leitura à primeira vista</b> e <b>ouvido</b>.'),
      S(['Pede ao professor ou à escola o programa do grau: lista de escalas e de peças.', 'Divide o estudo: dez minutos de escalas, vinte a trinta em peças, cinco em leitura, cinco em ouvido.', 'Faz um calendário de oito a doze semanas, com uma peça de cada vez e gravações semanais.', 'Nas duas últimas semanas, ensaia o exame completo, como se fosse a sério.']),
      L(['Escolhe peças que mostrem o teu melhor.', 'Treina a leitura à primeira vista todos os dias, durante poucos minutos.', 'Para o ouvido, usa o treino de ouvido do Saxovyon.']),
      Q('Que quatro partes costuma ter um exame de grau?', ['Só peças', 'Escalas, peças, leitura e ouvido', 'Só ouvido'], 1, 'São as quatro áreas habituais de avaliação.'),
      Q('Nas últimas semanas é bom…', ['Mudar de peças', 'Ensaiar o exame completo', 'Parar de estudar'], 1, 'Ensaiar tudo seguido prepara o corpo e a cabeça.'),
      D('Grava-te uma vez por semana a tocar a peça.')]),

    Li('sax-5-6', 5, 'Vencer o nervosismo em palco', 12, 'Corpo, respiração e rotina', 'Ter um método simples para tocar em público com menos nervos.', [
      P('É normal ter nervos antes de tocar. O corpo liberta adrenalina: o coração acelera, as mãos tremem, a boca seca. No saxofone, a respiração curta também mexe com o som. Tudo isto treina-se.'),
      S(['Respira devagar: inspira em quatro tempos e expira em seis, durante dois minutos antes de entrar.', 'Faz uma rotina fixa: montar, aquecer, afinar, ver o programa.', 'Visualiza os primeiros compassos, o som e o dedilhado.', 'Toca para alguém em casa, depois para amigos, depois num palco pequeno.']),
      L(['Não pares se errares: continua.', 'Chega cedo, mas não demasiado.', 'Depois do concerto, anota o que correu bem antes do que correu mal.']),
      Q('O que liberta o corpo quando estamos nervosos?', ['Adrenalina', 'Cansaço', 'Fome'], 0, 'A adrenalina acelera o coração e pode fazer tremer as mãos.'),
      Q('Se te enganares a meio da peça…', ['Paras e recomeças', 'Continuas a tocar', 'Pedes desculpa'], 1, 'Continuar é a regra de ouro.'),
      D('Simula concertos em casa: roupa de concerto, entrada em palco e peça de uma ponta à outra.')]),

    Li('sax-5-7', 5, 'Estudar uma obra grande', 16, 'Por secções, por camadas', 'Aprender uma obra longa de forma organizada.', [
      P('Uma obra longa (um concerto ou uma sonata) estuda-se por <b>secções pequenas</b> e por <b>camadas</b>: primeiro as notas, depois a afinação, depois o ritmo, depois o carácter.'),
      S(['Ouve a obra inteira com a partitura. Marca as secções.', 'Divide em blocos de quatro a oito compassos e estuda cada um devagar.', 'Marca as passagens difíceis e treina-as com variantes de ritmo e articulação.', 'Junta os blocos aos pares, depois a secção, depois a obra, sempre com metrónomo.', 'No fim, toca com o acompanhamento e ensaia as entradas.']),
      L(['Estudo lento: metade do andamento, sem erros.', 'Respirações marcadas na partitura desde o início.', 'Memoriza por secções.']),
      Q('Como se estuda uma obra grande?', ['De uma vez só', 'Por secções pequenas e por camadas', 'Só a ouvir'], 1, 'Dividir em blocos é o método mais seguro.'),
      Q('Para uma passagem difícil, o que ajuda?', ['Tocá-la mais depressa', 'Treiná-la com variantes de ritmo e de articulação', 'Evitá-la'], 1, 'Variar obriga o dedo e o ouvido a prestar atenção.'),
      D('Faz um mapa da obra numa folha: secções, tons e passagens difíceis.')]),

    Li('sax-p-11', 6, 'Cuidar do saxofone: almofadas, mecanismo e humidade', 8, 'Limpar, guardar e quando ir ao técnico', 'Saber manter o saxofone em bom estado e quando chamar um técnico.', [
      P('Um saxofone bem cuidado toca sem esforço durante muitos anos. As <b>almofadas</b> (que tapam os buracos) e o <b>mecanismo</b> são as partes mais delicadas.'),
      S(['Depois de tocar, passa o limpador (swab) por dentro do corpo e do pescoço para tirar a humidade.', 'Limpa a boquilha com água morna (nunca quente) e seca-a. Tira a palheta e guarda-a numa caixa própria.', 'Passa um pano macio no exterior para tirar a gordura dos dedos.', 'Guarda o saxofone sempre no estojo, bem assente, sem apertar o mecanismo.']),
      L(['Nunca forces o mecanismo: se uma chave não se move, pára.', 'Se uma nota falhar ou o som sair com ar, pode ser uma almofada a fugir: vai ao técnico.', 'Evita calor e frio extremos (carro, janela com sol).']),
      Q('O que se passa por dentro do saxofone depois de tocar?', ['Um limpador (swab)', 'Água a ferver', 'Nada'], 0, 'O limpador tira a humidade do tubo.'),
      Q('Se uma nota sai com ar e não soa bem, pode ser…', ['A palheta estar molhada', 'Uma almofada a fugir', 'O afinador'], 1, 'Uma almofada gasta deixa o ar escapar.'),
      D('Faz uma revisão anual num técnico de instrumentos de sopro.')]),

    Li('sax-p-12', 6, 'Escolher saxofone, boquilha e palhetas', 8, 'Tamanhos, dureza e onde comprar', 'Saber como escolher o instrumento, a boquilha e as palhetas certos.', [
      P('Para começar, o <b>saxofone alto</b> é o mais usado. As <b>palhetas</b> têm uma dureza (força): para iniciantes costuma recomendar-se <b>2 ou 2½</b>. Palhetas muito duras cansam e dão som difícil; muito moles dão som fraco.'),
      S(['Experimenta, se puderes, o alto e o tenor e vê qual te serve melhor. O alto é mais pequeno e mais leve.', 'Compra uma caixa de palhetas de dureza 2 a 2½ e prova-as: nem todas soam igual.', 'Começa com a boquilha que vem com o saxofone. Só mudes quando o teu professor sugerir.', 'Compra numa loja especializada ou a alguém de confiança. Um saxofone mal afinado ou com almofadas gastas desanima.']),
      L(['Usa as palhetas à vez, para durarem mais.', 'Guarda-as numa caixa própria, a direito.', 'Aluguer: útil para experimentar antes de comprar.']),
      Q('Que dureza de palheta se recomenda a quem começa?', ['5', '2 a 2½', '4'], 1, 'Palhetas macias são mais fáceis de soar.'),
      Q('Qual é o saxofone mais usado por iniciantes?', ['Barítono', 'Alto', 'Baixo'], 1, 'O alto é pequeno, leve e comum.'),
      D('Leva o teu professor ou um saxofonista experiente quando fores comprar.')])
  ];
  novas.forEach(function (l) { if (!C.saxofone.some(function (x) { return x.id === l.id; })) C.saxofone.push(l); });
})();

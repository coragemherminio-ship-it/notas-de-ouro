/* Curso de guitarra portuguesa (Lisboa e Coimbra): níveis 0 a 5 e prática. As notas escrevem-se como soam, em clave de Sol. */
window.CURSO = window.CURSO || { teoria: [], violino: [], saxofone: [] };
window.CURSO.guitarra = window.CURSO.guitarra || [];
(function () {
  'use strict';
  function A(tit, tom, corpo, leg, un, tempo) { return { t: 'abc', s: { titulo: tit, tom: tom, compasso: '4/4', unidade: un || '1/4', tempo: tempo || 60, corpo: corpo }, leg: leg }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function V() { return { t: 'virtual' }; }
  function K(a, x) { return { t: 'link', a: a, x: x }; }
  function Li(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }
  var C = window.CURSO.guitarra;

  /* ---------- Nível 0 · Iniciação ---------- */
  C.push(
    Li('gui-0-1', 0, 'Antes de começar: o que precisas', 6, 'O instrumento, as unhas e um afinador', 'Saber o que é preciso para começar a tocar guitarra portuguesa.', [
      P('A <b>guitarra portuguesa</b> é o instrumento do fado. Tem <b>12 cordas de aço</b> em <b>6 ordens</b> (pares de cordas) e toca-se com <b>unhas</b>, pequenas peças que se prendem aos dedos da mão direita.'),
      L(['<b>Uma guitarra portuguesa</b>: há o modelo de Lisboa (mais pequeno e afinado um tom acima) e o de Coimbra (maior e afinado um tom abaixo). Para começar, qualquer um serve.', '<b>Unhas</b> (dedeiras): peças em plástico ou metal que se põem nos dedos. Pede ajuda a um professor ou a uma loja de instrumentos para escolher.', '<b>Uma chave de afinação</b>: os afinadores desta guitarra rodam-se com uma chave pequena.', '<b>O Afinador do Saxovyon</b>, que já tem a guitarra portuguesa (Lisboa e Coimbra).', '<b>Um banco ou cadeira sem braços</b> e um sítio calmo.']),
      Q('Quantas cordas tem a guitarra portuguesa?', ['Seis', 'Doze, em seis pares', 'Quatro'], 1, 'Tem 12 cordas, agrupadas em 6 ordens (pares).'),
      D('Uma guitarra portuguesa boa de aprender é a que se mantém afinada e tem as cordas a uma altura baixa. Se puderes, pede a um guitarrista que a experimente contigo antes de a comprares.')]),
    Li('gui-0-2', 0, 'Primeiro dia: 15 minutos', 8, 'Só ouvir, afinar e tocar uma ordem', 'Fazer uma primeira sessão curta, sem pressão.', [
      S(['Senta-te direito, com a guitarra apoiada na coxa e o braço a subir ligeiramente.', 'Abre o <b>Afinador</b> e afina a 2.ª ordem (Lá) com a ajuda da nota de referência.', 'Toca a 2.ª ordem solta, devagar, uma nota de cada vez, com o polegar ou o indicador. Ouve até o som se apagar.', 'Passa para a 1.ª ordem (Si) e depois para a 3.ª (Mi).', 'Descansa as mãos. Se sentires dor nos dedos, pára: é normal as pontas ficarem sensíveis nos primeiros dias, mas não deve doer o braço nem o pulso.']),
      D('Acaba sempre com uma nota que soa bem. Fica a vontade de voltar.')]),
    Li('gui-0-3', 0, 'As seis ordens e os seus nomes', 6, 'Ré, Lá, Si, Mi, Lá, Si', 'Saber o nome de cada ordem e ouvir a diferença entre elas.', [
      P('As seis ordens soltas, da <b>6.ª</b> (a da esquerda, mais grave) à <b>1.ª</b> (a da direita, mais aguda), são: <b>Ré, Lá, Si, Mi, Lá, Si</b>. Este é o nome da afinação de Lisboa. Para decorar: "Ré Lá Si Mi Lá Si".'),
      V(),
      P('Carrega em "Tocar as 6 ordens soltas" e ouve cada uma. Nas ordens 4, 5 e 6 ouves duas cordas ao mesmo tempo: uma grave e outra uma oitava acima.'),
      A('As ordens soltas', 'C', 'D4 | A,4 | B,4 | E4 | A4 | B4 |]', 'Ré, Lá, Si, Mi, Lá e Si, uma de cada vez (da 6.ª à 1.ª ordem).', '1/4', 60),
      Q('Qual é a ordem mais aguda?', ['A 1.ª (Si)', 'A 6.ª (Ré)', 'A 3.ª (Mi)'], 0, 'A 1.ª ordem, a mais fina, é a mais aguda.'),
      D('Diz as seis notas em voz alta, uma de cada vez, enquanto as ouves. Em dois minutos já as sabes.')])
  );

  /* ---------- Nível 1 · Primeiros passos ---------- */
  C.push(
    Li('gui-1-1', 1, 'As partes da guitarra portuguesa', 8, 'Cada peça, com o seu nome', 'Dar nome às partes da guitarra portuguesa e saber para que serve cada uma.', [
      P('A guitarra portuguesa tem uma forma de <b>pera</b>, um braço curto e uma cabeça em <b>leque</b>, onde ficam as cravelhas. Vamos conhecer as suas partes.'),
      { t: 'partes', f: 'img/guitarra-portuguesa.jpg', alt: 'Guitarra portuguesa dourada', leg: 'Guitarra portuguesa (imagem gerada com inteligência artificial). Toca num número ou numa parte da lista.', pts: [
        [50, 2.7, 'Caracol', 'O enfeite em espiral no topo, típico das guitarras de Lisboa.'],
        [45, 8.8, 'Cravelhas em leque', 'Doze afinadores, em leque. Rodam-se com uma chave pequena para esticar ou largar cada corda.'],
        [50, 16.1, 'Cabeça', 'A peça em forma de leque, de onde as cordas descem até à pestana.'],
        [50, 20.2, 'Pestana', 'Peça no fim da cabeça, com ranhuras que guiam as cordas até ao braço.'],
        [50, 32, 'Braço e escala', 'A parte comprida e escura onde pões os dedos da mão esquerda.'],
        [50, 40, 'Trastes', 'As barrinhas de metal na escala. Cada uma sobe a nota meio-tom.'],
        [50.2, 61.5, 'Boca', 'O buraco redondo, com a roseta à volta, por onde sai o som.'],
        [57.2, 66, 'Guarda-unhas', 'A peça escura onde descansam os dedos da mão direita que não estão a tocar.'],
        [49.8, 73.8, 'Cavalete', 'Peça móvel (em osso, nas guitarras tradicionais) onde as cordas assentam no tampo.'],
        [49, 85, 'Cordas', '12 cordas de aço, em 6 ordens (pares).'],
        [35, 70, 'Tampo', 'A madeira da frente: é ela que faz o som ressoar.'],
        [25.6, 75, 'Ilharga', 'A parte curva lateral do corpo.'],
        [50, 97, 'Atadilho', 'Onde as cordas se prendem no fundo do corpo.']] },
      P('O corpo é uma <b>caixa de ressonância</b> oca. O som das cordas passa pelo cavalete para o tampo e aumenta lá dentro.'),
      Q('Onde descansam os dedos da mão direita que não tocam?', ['No guarda-unhas', 'Na pestana', 'No caracol'], 0, 'O guarda-unhas serve de apoio à mão direita.'),
      Q('Para que servem as cravelhas?', ['Para afinar as cordas', 'Para escolher a nota', 'Para segurar a guitarra'], 0, 'As cravelhas esticam ou largam cada corda e assim afinam-na.'),
      D('Quando alguém falar do "braço" ou da "escala", é a mesma zona: a parte comprida onde pões os dedos.')]),
    Li('gui-1-2', 1, 'Postura: como segurar a guitarra', 9, 'Sentado, com a guitarra bem apoiada', 'Sentar-te e segurar a guitarra de forma confortável.', [
      P('A guitarra portuguesa toca-se <b>sentado</b>. Uma boa postura dá-te liberdade nas mãos e evita dores. Cada pessoa tem um corpo diferente: o teu professor ajusta estas indicações a ti.'),
      S(['Senta-te na <b>ponta da cadeira</b>, com as costas direitas mas sem rigidez.', 'Apoia o <b>corpo da guitarra na coxa</b> (muitos guitarristas usam a coxa direita), com o braço a subir um pouco para a esquerda.', 'O antebraço direito descansa no bordo do corpo, e a mão direita fica por cima das cordas, perto da boca.', 'A mão esquerda segura o braço por baixo, com o polegar atrás, sem o apertar.', 'Relaxa os ombros. Respira. Se sentires tensão no pescoço, no ombro ou no pulso, pára e recomeça.']),
      Q('Como se toca a guitarra portuguesa?', ['Sentado, com a guitarra apoiada', 'De pé, sem apoio', 'Deitado'], 0, 'Toca-se sentado, com o corpo apoiado na coxa.'),
      D('Olha-te num espelho ou grava um vídeo curto a tocar. Vês logo se os ombros estão tensos.')]),
    Li('gui-1-3', 1, 'As unhas e a mão direita', 10, 'Tocar as cordas com a ponta da unha', 'Perceber como se toca uma ordem e como se usam as unhas.', [
      P('Na guitarra portuguesa não se toca com a carne dos dedos: toca-se com a <b>ponta da unha</b> (as "unhas", em plástico ou metal, prendem-se aos dedos). Isto dá o som claro e brilhante que conheces do fado.'),
      S(['Põe as unhas no polegar e no indicador (o teu professor pode sugerir mais dedos).', 'Toca uma ordem de cada vez, com um movimento curto, do pulso e do dedo, não do braço todo.', 'Apoia os dedos que não estão a tocar no <b>guarda-unhas</b>.', 'Toca devagar e ouve se o som é limpo, sem ranger nem abafar.']),
      P('Cada ordem tem <b>duas cordas</b>: ao tocares, as duas soam como se fossem uma só. Com o tempo, a mão aprende a tocar as duas ao mesmo tempo.'),
      Q('Com que se tocam as cordas?', ['Com as unhas (dedeiras) ou a ponta da unha', 'Com a carne do dedo', 'Com um arco'], 0, 'Usam-se unhas, que dão o som claro da guitarra portuguesa.'),
      D('Se as unhas incomodarem no início, usa-as só 5 minutos por sessão e aumenta aos poucos.')]),
    Li('gui-1-4', 1, 'Afinar a guitarra portuguesa', 10, 'Lisboa e Coimbra', 'Afinar a guitarra ordem a ordem com o Afinador.', [
      P('Uma guitarra bem afinada é meio caminho andado. As cordas de aço mudam com a temperatura e desafinam depressa, por isso afina <b>sempre antes de tocar</b>.'),
      P('<b>Afinação de Lisboa</b> (da 6.ª à 1.ª ordem): Ré, Lá, Si, Mi, Lá, Si. A guitarra de <b>Coimbra</b> usa os mesmos nomes de notas, mas soa um tom abaixo. As ordens 4, 5 e 6 têm uma corda grave e outra uma oitava acima: afina uma corda de cada vez, tapando as outras com a mão.'),
      S(['Abre o Afinador e escolhe <b>Guit. Lisboa</b> ou <b>Guit. Coimbra</b>.', 'Toca uma corda e vê no ecrã se está certa. Se estiver abaixo, <b>aperta</b> um pouco a cravelha; se estiver acima, <b>larga</b>.', 'Faz movimentos pequenos com a chave. Estas cravelhas são sensíveis.', 'Termina na 1.ª ordem e volta ao princípio: ao esticar umas cordas, as outras mexem.']),
      K('#tuner', 'Abrir o Afinador'),
      Q('Como soa a guitarra de Coimbra em relação à de Lisboa?', ['Um tom abaixo', 'Um tom acima', 'Igual'], 0, 'A de Coimbra é afinada um tom abaixo.'),
      D('Afina sempre apertando a corda até à nota: se passaste, larga um pouco e volta a apertar. Assim a corda fica estável.')]),
    Li('gui-1-5', 1, 'Mão esquerda: trastes e dedos', 8, 'Cada traste sobe meio-tom', 'Perceber o que são trastes e como se numeram os dedos da mão esquerda.', [
      P('O braço tem barrinhas de metal: são os <b>trastes</b>. Ao carregar uma ordem <b>logo antes</b> de um traste, a nota sobe <b>meio-tom</b> por cada traste. Ordem solta é a nota sem dedo.'),
      P('Na mão esquerda numeram-se os dedos: <b>1 indicador, 2 médio, 3 anelar, 4 mindinho</b>. O polegar fica atrás do braço.'),
      V(),
      P('Na guitarra virtual, os números por baixo mostram os trastes. Toca em pontos de cada ordem e ouve a nota a subir aos poucos.'),
      Q('O que acontece ao carregar um traste mais acima?', ['A nota sobe meio-tom por traste', 'A nota desce', 'Nada muda'], 0, 'Cada traste acima sobe a nota meio-tom.'),
      D('Carrega perto do traste (logo antes dele), sem apertar em cima do metal.')]),
    Li('gui-1-6', 1, 'Ler música para guitarra portuguesa', 8, 'A pauta e a clave de Sol', 'Saber ler as notas da guitarra portuguesa.', [
      P('A música da guitarra portuguesa lê-se na <b>clave de Sol</b>, como a do violino. As notas escrevem-se como soam, por isso lês Ré e soa Ré. Se és novo na música, faz primeiro as lições de Ler partituras.'),
      A('As ordens soltas na pauta', 'C', 'D4 | A,4 | B,4 | E4 | A4 | B4 |]', 'As seis ordens soltas: do Ré (6.ª) ao Si (1.ª).', '1/4', 60),
      P('Cada nota tem uma <b>ordem</b> e um <b>traste</b>. Por exemplo, o Dó mais grave toca-se no traste 1 da 4.ª ordem; o Dó uma oitava acima toca-se no traste 3 da 2.ª ordem ou no traste 1 da 1.ª ordem. Na guitarra, a mesma nota pode estar em vários sítios.'),
      Q('Em que clave se lê a guitarra portuguesa?', ['Clave de Sol', 'Clave de Fá', 'Só tablatura'], 0, 'Lê-se em clave de Sol.'),
      D('Começa por aprender as notas das ordens soltas e as do 1.º ao 3.º traste. Já dá para tocar muita coisa.')]),
    Li('gui-1-7', 1, 'Primeiras notas na 1.ª e na 2.ª ordem', 10, 'Si, Dó, Ré, Mi e Lá, Si, Dó, Ré', 'Tocar as primeiras notas nas duas ordens mais agudas.', [
      P('Vamos começar nas duas ordens mais finas. Toca devagar, uma nota de cada vez.'),
      L(['<b>1.ª ordem</b>: solta é <b>Si</b>; traste 1 é <b>Dó</b>; traste 3 é <b>Ré</b>; traste 5 é <b>Mi</b>.', '<b>2.ª ordem</b>: solta é <b>Lá</b>; traste 2 é <b>Si</b>; traste 3 é <b>Dó</b>; traste 5 é <b>Ré</b>.']),
      V(),
      A('Na 2.ª ordem', 'C', 'A4 | B4 | c4 | d4 |]', 'Lá solta, Si (traste 2), Dó (traste 3) e Ré (traste 5).', '1/4', 60),
      A('Na 1.ª ordem', 'C', 'B4 | c4 | d4 | e4 |]', 'Si solta, Dó (traste 1), Ré (traste 3) e Mi (traste 5).', '1/4', 60),
      Q('Que nota é o traste 3 da 1.ª ordem?', ['Ré', 'Mi', 'Dó'], 0, 'Si solta; Dó no traste 1; Ré no traste 3.'),
      D('Põe o dedo perto do traste e levanta-o logo a seguir: assim a nota soa limpa e as ordens vizinhas ficam livres.')]),
    Li('gui-1-8', 1, 'Notas na 3.ª e na 4.ª ordem', 10, 'Mi, Fá, Sol, Lá e Dó, Ré', 'Tocar as primeiras notas nas ordens do meio.', [
      L(['<b>3.ª ordem</b>: solta é <b>Mi</b>; traste 1 é <b>Fá</b>; traste 3 é <b>Sol</b>; traste 5 é <b>Lá</b>.', '<b>4.ª ordem</b>: solta é <b>Si</b>; traste 1 é <b>Dó</b>; traste 3 é <b>Ré</b>.']),
      V(),
      A('Na 3.ª ordem', 'C', 'E4 | F4 | G4 | A4 |]', 'Mi solta, Fá (traste 1), Sol (traste 3) e Lá (traste 5).', '1/4', 60),
      A('Na 4.ª ordem', 'C', 'B,4 | C4 | D4 |]', 'Si solta, Dó (traste 1) e Ré (traste 3), na 4.ª ordem.', '1/4', 60),
      Q('Que nota é o traste 1 da 3.ª ordem?', ['Fá', 'Sol', 'Mi'], 0, 'Mi solta; Fá no traste 1.'),
      D('Nas ordens 4, 5 e 6 ouves duas notas (uma grave e outra uma oitava acima). É normal: é assim que esta guitarra soa.')]),
    Li('gui-1-9', 1, 'A primeira melodia: Ode à Alegria', 12, 'Em Dó maior, nas ordens 3 e 4', 'Tocar uma melodia completa e conhecida.', [
      P('A Ode à Alegria (Beethoven, música de domínio público) é uma melodia simples e muito conhecida. Toca-se com as notas que já aprendeste, nas ordens 3 e 4.'),
      L(['Mi = 3.ª ordem solta', 'Fá = 3.ª ordem, traste 1', 'Sol = 3.ª ordem, traste 3', 'Ré = 4.ª ordem, traste 3', 'Dó = 4.ª ordem, traste 1']),
      A('Ode à Alegria', 'C', 'E E F G | G F E D | C C D E | E3 D D2 |]', 'Devagar. Repete até estares seguro e depois aumenta a velocidade.', '1/4', 70),
      Q('Que nota é a primeira da melodia?', ['Mi', 'Dó', 'Sol'], 0, 'Começa em Mi (3.ª ordem solta).'),
      D('Toca primeiro em silêncio, só a pôr os dedos, e depois a soar. Assim a mão aprende o caminho.')]),
    Li('gui-1-10', 1, 'Pulsação: tocar a tempo', 8, 'Contar 1-2-3-4', 'Tocar a tempo com um metrónomo.', [
      P('Tocar a tempo é mais importante do que tocar depressa. Usa o <b>Metrónomo</b> do Saxovyon e conta "1-2-3-4" em voz alta.'),
      S(['Escolhe um andamento calmo, por volta de 60 a 70 batimentos por minuto.', 'Toca uma nota por tempo (uma nota em cada "clique").', 'Se perderes o tempo, pára, respira e entra no clique seguinte.', 'Só aumentas a velocidade quando conseguires tocar três vezes seguidas sem falhar.']),
      K('#metro', 'Abrir o Metrónomo'),
      Q('O que é mais importante?', ['Tocar a tempo', 'Tocar depressa', 'Tocar alto'], 0, 'Tocar a tempo é a base de tudo.'),
      D('Acompanha o metrónomo a bater o pé. Quem sente o tempo no corpo toca melhor.')])
  );

  /* ---------- Nível 2 · Fundamentos ---------- */
  C.push(
    Li('gui-2-1', 2, 'Alternar dedos: polegar e indicador', 10, 'O toque alternado', 'Tocar notas seguidas alternando os dedos da mão direita.', [
      P('Para tocar mais depressa e com igualdade, alternam-se os dedos: <b>polegar, indicador, polegar, indicador…</b> É o chamado toque alternado. Não se usa o mesmo dedo duas vezes seguidas.'),
      S(['Escolhe uma ordem solta, por exemplo a 2.ª (Lá).', 'Toca 4 notas: polegar, indicador, polegar, indicador. Devagar, com metrónomo.', 'Repete o exercício começando pelo indicador.', 'Passa para outra ordem, e depois alterna entre ordens.']),
      A('Alternado na 2.ª ordem', 'C', 'A A A A | A A A A | A4 |]', 'Quatro notas por compasso. Alterna os dedos.', '1/4', 70),
      Q('O que é o toque alternado?', ['Usar dois dedos à vez', 'Usar só o polegar', 'Tocar muito forte'], 0, 'Alternam-se os dedos, por exemplo polegar e indicador.'),
      D('Começa devagar: a igualdade do som vale mais do que a velocidade.')]),
    Li('gui-2-2', 2, 'Escala de Dó maior', 12, 'De Dó a Dó, em duas ordens', 'Tocar a escala de Dó maior.', [
      P('Uma <b>escala</b> é uma sequência de notas por ordem. A de Dó maior tem sete notas, sem sustenidos nem bemóis: Dó, Ré, Mi, Fá, Sol, Lá, Si e Dó.'),
      L(['4.ª ordem: Dó (traste 1), Ré (traste 3)', '3.ª ordem: Mi (solta), Fá (traste 1), Sol (traste 3), Lá (traste 5)', '2.ª ordem: Si (traste 2), Dó (traste 3)']),
      A('Escala de Dó maior', 'C', 'C D E F | G A B c |]', 'Dó4 a Dó5, ordem a ordem.', '1/4', 70),
      Q('Quantas notas diferentes tem a escala de Dó maior?', ['Sete', 'Cinco', 'Doze'], 0, 'Dó, Ré, Mi, Fá, Sol, Lá e Si.'),
      D('Toca a escala a subir e a descer, devagar, com metrónomo. É o melhor exercício diário.')]),
    Li('gui-2-3', 2, 'Sustenidos e bemóis: Fá♯ e Dó♯', 9, 'Os meios-tons no braço', 'Perceber os sustenidos e saber encontrá-los.', [
      P('Entre algumas notas há um meio-tom que se escreve com um <b>sustenido (♯)</b> ou com um <b>bemol (♭)</b>. Na guitarra portuguesa, o sustenido é simplesmente o <b>traste seguinte</b>.'),
      L(['<b>Fá♯</b>: 3.ª ordem, traste 2.', '<b>Dó♯</b>: 2.ª ordem, traste 4 (ou 1.ª ordem, traste 2).', '<b>Sol♯</b>: 3.ª ordem, traste 4.']),
      Q('Como se sobe um meio-tom na guitarra?', ['Passando ao traste seguinte', 'Tocando mais forte', 'Passando à ordem de cima'], 0, 'Cada traste é um meio-tom.'),
      D('Sustenidos e bemóis têm nomes diferentes para a mesma nota (Fá♯ = Sol♭). No braço, é o mesmo ponto.')]),
    Li('gui-2-4', 2, 'Duas ordens juntas: as terceiras', 11, 'Tocar duas notas ao mesmo tempo', 'Tocar duas notas ao mesmo tempo em ordens vizinhas.', [
      P('No fado, a guitarra toca muitas vezes <b>duas notas ao mesmo tempo</b>, em ordens vizinhas. Quando entre duas notas há duas notas da escala (por exemplo, Lá e Dó), chama-se uma <b>terça</b> e soa doce.'),
      S(['Toca a 2.ª ordem solta (Lá) e, ao mesmo tempo, a 1.ª ordem no traste 1 (Dó): é uma terça menor.', 'Toca a 2.ª ordem no traste 3 (Dó) e a 1.ª ordem no traste 5 (Mi): é uma terça maior.', 'Põe o polegar numa e o indicador na outra e toca-as juntas.']),
      Q('O que são duas notas tocadas ao mesmo tempo?', ['Um intervalo harmónico', 'Um erro', 'Uma pausa'], 0, 'Chama-se intervalo harmónico quando as notas soam juntas.'),
      D('Ouve primeiro cada nota sozinha e depois as duas juntas: assim treinas o ouvido.')]),
    Li('gui-2-5', 2, 'A mão esquerda: dedos fixos', 9, 'Um dedo por traste', 'Usar um dedo por traste e manter a mão estável.', [
      P('Na mão esquerda, cada dedo cuida de um traste: <b>dedo 1 no traste 1, dedo 2 no 2, dedo 3 no 3, dedo 4 no 4</b>. Isto chama-se "posição" e permite tocar sem saltar com a mão.'),
      S(['Põe os quatro dedos nos trastes 1 a 4, numa ordem.', 'Toca cada nota, levantando só o dedo que acabou de tocar.', 'Mantém o polegar atrás do braço, sem apertar.', 'Repete noutras ordens.']),
      Q('Quantos trastes cobre cada posição normal?', ['Quatro', 'Um', 'Doze'], 0, 'Os quatro dedos cobrem quatro trastes.'),
      D('Se a mão cansar, pára e abana-a. Esforço não é sinal de progresso.')]),
    Li('gui-2-6', 2, 'Os três papéis no fado: voz, guitarra e viola', 8, 'Quem faz o quê', 'Perceber o que faz cada um no fado.', [
      P('O fado é uma conversa entre três: a <b>voz</b> conta a história, a <b>guitarra portuguesa</b> responde com frases e floreados, e a <b>viola</b> (clássica) faz o acompanhamento e o baixo.'),
      L(['Voz: leva a melodia e o poema.', 'Guitarra portuguesa: introdução, respostas curtas entre as frases e fecho.', 'Viola: acordes e baixo, a base que sustenta tudo.']),
      K('#fado', 'Abrir a página Fado'),
      Q('Quem faz o acompanhamento de base no fado?', ['A viola', 'A guitarra portuguesa', 'O bombo'], 0, 'A viola faz o acompanhamento e o baixo; a guitarra faz os floreados.'),
      P('Na aula <b>Responder à voz</b>, aprendes como a guitarra se comporta quando o fadista canta.'),
      D('Ouve fado com atenção só à guitarra: repara onde ela entra e onde se cala.')])
  );

  /* ---------- Nível 3 · Intermédio ---------- */
  C.push(
    Li('gui-3-1', 3, 'As notas até ao 12.º traste', 12, 'Todo o braço', 'Conhecer as notas ao longo do braço.', [
      P('No <b>12.º traste</b>, cada ordem dá a mesma nota que solta, uma oitava acima. Daí para a frente o padrão repete-se.'),
      V(),
      P('Usa o mapa Onde fica cada nota para ver todas as notas, traste a traste.'),
      K('#mapas', 'Abrir Onde fica cada nota'),
      Q('O que acontece no 12.º traste?', ['A nota é a mesma, uma oitava acima', 'A nota desce', 'A corda parte'], 0, 'O 12.º traste dá a mesma nota uma oitava acima.'),
      D('Aprende primeiro as notas do 1.º ao 5.º traste e depois vai subindo.')]),
    Li('gui-3-2', 3, 'Ligados: ligar notas só com a mão esquerda', 10, 'Martelar e puxar', 'Fazer ligados na guitarra portuguesa.', [
      P('Um <b>ligado</b> toca-se só com a mão esquerda, sem tocar de novo a corda. Para <b>subir</b>, bate com o dedo no traste (martelo). Para <b>descer</b>, puxa o dedo para o lado ao largar a corda.'),
      S(['Toca uma nota e, sem voltar a tocar a corda, bate com outro dedo num traste acima.', 'Para descer, põe dois dedos, toca a nota de cima e puxa o dedo para libertar a de baixo.', 'Treina devagar: o ligado deve soar com a mesma força.']),
      Q('Como se toca um ligado?', ['Só com a mão esquerda, sem tocar outra vez a corda', 'Com as duas mãos', 'Com um arco'], 0, 'O ligado usa só a mão esquerda.'),
      D('Os ligados dão fluidez às frases e são muito usados nos floreados do fado.')]),
    Li('gui-3-3', 3, 'Trémolo', 10, 'Repetir a mesma nota depressa', 'Fazer um trémolo simples.', [
      P('O <b>trémolo</b> é repetir a mesma nota muito depressa, para dar a ideia de uma nota longa. Faz-se alternando o polegar e o indicador, ou só com o indicador.'),
      S(['Começa devagar: polegar, indicador, polegar, indicador.', 'Aumenta a velocidade aos poucos, mantendo o som igual.', 'Experimenta numa ordem solta e depois numa nota carregada.']),
      Q('O que é um trémolo?', ['Repetir uma nota muito depressa', 'Tocar muito baixo', 'Parar o som'], 0, 'É a repetição rápida de uma nota.'),
      D('A velocidade vem com a calma. Se o som sair desigual, abranda.')]),
    Li('gui-3-4', 3, 'Escalas maiores e menores', 12, 'Ré menor e Lá menor', 'Conhecer as escalas menores usadas no fado.', [
      P('No fado usam-se muito as escalas <b>menores</b>, que soam mais tristes. A escala de <b>Lá menor</b> usa as mesmas notas que Dó maior, mas começa no Lá: Lá, Si, Dó, Ré, Mi, Fá, Sol, Lá.'),
      A('Escala de Lá menor', 'C', 'A, B, C D | E F G A |]', 'Lá menor natural: as mesmas notas de Dó maior, a começar no Lá.', '1/4', 70),
      Q('Que notas tem a escala de Lá menor natural?', ['As mesmas de Dó maior, a começar no Lá', 'Todas com sustenido', 'Só cinco notas'], 0, 'Lá menor natural usa as mesmas notas de Dó maior.'),
      D('Compara a escala de Dó maior e a de Lá menor: ouve a diferença de ambiente.')]),
    Li('gui-3-5', 3, 'Frases curtas: perguntas e respostas', 10, 'Tocar como se conversasses', 'Tocar frases curtas, com respostas.', [
      P('A guitarra do fado "responde" à voz. Treina frases curtas de dois compassos: uma <b>pergunta</b> e uma <b>resposta</b>. Toca a pergunta, descansa um tempo e toca a resposta, mais calma.'),
      S(['Escolhe quatro notas na escala de Lá menor.', 'Cria uma frase que acabe numa nota "aberta" (Mi, por exemplo).', 'Cria a resposta, que acaba em Lá.', 'Toca as duas, com uma pausa no meio.']),
      Q('Como acaba normalmente a frase de resposta?', ['Na nota de repouso (a principal)', 'Numa nota qualquer', 'Sem nota'], 0, 'A resposta repousa na nota principal.'),
      D('Grava-te a tocar. Ouvir-te de fora ajuda a perceber o que corre bem.')])
  );

  /* ---------- Nível 4 · Avançado ---------- */
  C.push(
    Li('gui-4-1', 4, 'Os fados tradicionais', 10, 'Fado Menor, Corrido e Mouraria', 'Conhecer os nomes dos fados tradicionais.', [
      P('Alguns fados têm um nome próprio e uma estrutura fixa, que os guitarristas conhecem de cor. Entre os mais conhecidos estão o <b>Fado Menor</b>, o <b>Fado Corrido</b> e o <b>Fado Mouraria</b>. Cada um tem o seu ambiente e o seu acompanhamento.'),
      P('Para os aprenderes a sério, procura partituras e gravações de fontes reconhecidas e, se puderes, um professor de guitarra portuguesa. Neste site mostramos só música de domínio público ou original.'),
      Q('O Fado Menor é um nome de...', ['Um fado tradicional', 'Uma corda', 'Uma peça da guitarra'], 0, 'É um dos fados tradicionais.'),
      D('Aprende uma melodia de cada vez e toca-a até a saberes de cor.')]),
    Li('gui-4-2', 4, 'Floreados e ornamentos', 11, 'Enfeitar uma nota', 'Aprender os primeiros ornamentos.', [
      P('Um <b>ornamento</b> é um enfeite curto à volta de uma nota. Os mais simples são o <b>mordente</b> (a nota, a vizinha e outra vez a nota, muito depressa) e o <b>trinado</b> (alternar duas notas vizinhas).'),
      S(['Escolhe uma nota longa.', 'Antes de a tocar, faz um ligado rápido a partir da nota de baixo.', 'Experimenta alternar a nota com a de cima, devagar.', 'Usa ornamentos com cuidado: servem para dar vida, não para encher.']),
      Q('Para que servem os ornamentos?', ['Para dar vida às notas', 'Para afinar', 'Para tocar mais alto'], 0, 'Enfeitam a melodia.'),
      D('Menos é mais: um ornamento bem colocado vale mais do que cinco.')]),
    Li('gui-4-3', 4, 'Estudos e repertório', 10, 'Como estudar uma peça', 'Estudar uma peça com método.', [
      S(['Ouve a peça várias vezes antes de a tocar.', 'Divide-a em partes curtas (4 compassos).', 'Toca cada parte devagar, até sair sem erros.', 'Junta as partes e só depois aumenta a velocidade.', 'Toca de cor e grava-te.']),
      Q('Qual é o primeiro passo?', ['Ouvir a peça', 'Tocar depressa', 'Escolher o fim'], 0, 'Começa por ouvir a peça.'),
      D('Estuda sempre pouca coisa, bem feita e muitas vezes.')])
  );

  /* ---------- Nível 5 · Profissional ---------- */
  C.push(
    Li('gui-5-1', 5, 'Acompanhar uma voz', 10, 'Ouvir antes de tocar', 'Acompanhar um cantor com bom gosto.', [
      P('Quem acompanha tem um trabalho especial: <b>ouvir</b>. A guitarra não compete com a voz; abre espaço para ela e responde nos silêncios.'),
      L(['Ouve a voz e deixa-lhe espaço.', 'Responde nos intervalos entre as frases.', 'Combina antes o tom e a velocidade.', 'Mantém sempre o tempo certo.']),
      Q('Quando entra a guitarra no fado?', ['Nos intervalos entre as frases', 'Sempre ao mesmo tempo que a voz', 'Só no fim'], 0, 'Responde nos intervalos.'),
      D('Treina com gravações: acompanha-as devagar, ouvindo a voz.')]),
    Li('gui-5-2', 5, 'Preparar uma atuação', 10, 'Do estudo ao palco', 'Preparar uma pequena atuação.', [
      S(['Escolhe peças que domines bem.', 'Ensaia a tocar de pé ou sentado, como será na atuação.', 'Afina com calma antes de entrar.', 'Treina a entrada e a saída.', 'Respira e toca. Se errares, continua: o público não sabe o que ia sair.']),
      Q('O que fazes se errares em palco?', ['Continuas a tocar', 'Paras e recomeças', 'Sais'], 0, 'Continua: o público quase nunca repara.'),
      D('Faz um ensaio geral com amigos ou familiares antes do dia.')])
  );

  /* ---------- Prática e conselhos ---------- */
  C.push(
    Li('gui-6-1', 6, 'Antes de tocar: aquecer as mãos', 5, 'Dois minutos que evitam dores', 'Aquecer as mãos antes de tocar.', [
      S(['Abre e fecha as mãos dez vezes, devagar.', 'Roda os pulsos para os dois lados.', 'Alonga os dedos, um a um, com a outra mão.', 'Toca as ordens soltas, bem devagar, durante um minuto.']),
      D('Se sentires dor (não cansaço), pára.')]),
    Li('gui-6-2', 6, 'Rotina de estudo na guitarra', 6, 'Um plano de 20 minutos', 'Ter uma rotina de estudo simples.', [
      S(['<b>3 min</b>: afinar e aquecer.', '<b>5 min</b>: escalas e exercícios (alternado).', '<b>8 min</b>: a peça que estás a aprender, em partes curtas.', '<b>4 min</b>: tocar uma coisa de que gostes, só por prazer.']),
      D('Vinte minutos todos os dias valem mais do que uma hora ao domingo.')]),
    Li('gui-6-3', 6, 'Cuidar da guitarra e das cordas', 6, 'Cordas de aço e humidade', 'Cuidar do instrumento.', [
      L(['Limpa as cordas com um pano seco depois de tocar.', 'Guarda a guitarra num estojo, longe do calor, do sol e da humidade.', 'Troca as cordas quando perderem o brilho ou desafinarem depressa.', 'Usa a chave de afinação com cuidado: movimentos pequenos.', 'Se uma corda se partir, troca só essa e afina de novo.']),
      D('Pede a um luthier ou a uma loja especializada para mudares as cordas pela primeira vez.')]),
    Li('gui-6-4', 6, 'Que guitarra portuguesa escolher', 6, 'Lisboa ou Coimbra', 'Escolher a primeira guitarra portuguesa.', [
      P('Antes de comprares, experimenta, se possível, as duas: a de <b>Lisboa</b>, mais pequena e brilhante, e a de <b>Coimbra</b>, maior e com um som mais grave. Escolhe a que te for mais confortável.'),
      L(['Verifica se as cordas estão a uma altura confortável.', 'Confirma que o instrumento se mantém afinado.', 'Pede a alguém que a toque para ouvires como soa.', 'Compra num sítio de confiança.']),
      Q('Qual é a diferença de afinação entre Lisboa e Coimbra?', ['Um tom', 'Uma oitava', 'Nenhuma'], 0, 'A de Coimbra é um tom abaixo da de Lisboa.')]),
    Li('gui-6-5', 6, 'Plano dos primeiros 30 dias', 5, 'Semana a semana', 'Saber o que fazer em cada semana.', [
      S(['<b>Semana 1</b>: as partes, a postura, as seis ordens soltas e afinar.', '<b>Semana 2</b>: as unhas, a mão direita e as primeiras notas nas ordens 1 e 2.', '<b>Semana 3</b>: notas nas ordens 3 e 4 e a Ode à Alegria.', '<b>Semana 4</b>: tocar a tempo com o metrónomo e a escala de Dó maior.']),
      K('#lesson/gui-1-2', 'Postura: como segurar a guitarra'),
      K('#lesson/gui-1-4', 'Afinar a guitarra portuguesa'),
      K('#lesson/gui-1-7', 'Primeiras notas na 1.ª e na 2.ª ordem'),
      K('#lesson/gui-1-9', 'A primeira melodia: Ode à Alegria'),
      Q('Que melodia se toca na semana 3?', ['A Ode à Alegria', 'Um fado completo', 'Nenhuma'], 0, 'A semana 3 junta as ordens 3 e 4 e a Ode à Alegria.'),
      D('Cada pessoa tem o seu ritmo. Se precisares de mais tempo numa semana, repete-a. Não há pressa. O Percurso (em Aprender) já põe todas as aulas por ordem.'),
      K('#percurso', 'Abrir o percurso completo')])
  );
})();

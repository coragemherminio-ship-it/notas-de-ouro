/* Curso de guitarra portuguesa, parte 2: mais aulas de instrumento, fado, ornamentos e prática. As notas escrevem-se como soam. */
(function () {
  'use strict';
  var C = window.CURSO && window.CURSO.guitarra; if (!C) return;
  function A(tit, tom, corpo, leg, un, tempo) { return { t: 'abc', s: { titulo: tit, tom: tom, compasso: '4/4', unidade: un || '1/4', tempo: tempo || 60, corpo: corpo }, leg: leg }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function K(a, x) { return { t: 'link', a: a, x: x }; }
  function V() { return { t: 'virtual' }; }
  function Li(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }
  C.push(
    Li('gui-1-11', 1, 'Guitarra de Lisboa e de Coimbra', 8, 'Duas tradições, um instrumento', 'Perceber as duas tradições da guitarra portuguesa.', [
      P('A guitarra portuguesa tem duas grandes tradições: a de <b>Lisboa</b> e a de <b>Coimbra</b>. O instrumento é parecido, mas a afinação, o repertório e o carácter são diferentes.'),
      L(['<b>Lisboa</b>: ligada ao fado de Lisboa, de casas de fado e de bairros como a Alfama e a Mouraria. Afina-se em Ré, Lá, Si, Mi, Lá, Si.', '<b>Coimbra</b>: ligada à tradição académica, a serenatas e ao fado de Coimbra. Afina-se um tom abaixo da de Lisboa.', 'No Saxovyon, o afinador tem as duas: escolhe <b>Guit. Lisboa</b> ou <b>Guit. Coimbra</b>.']),
      K('#fado', 'Ler sobre o fado de Lisboa e de Coimbra'),
      Q('Qual é a diferença de afinação entre as duas?', ['Coimbra afina-se um tom abaixo', 'Coimbra afina-se uma oitava acima', 'São iguais'], 0, 'A de Coimbra afina-se um tom abaixo da de Lisboa.'),
      D('Aprende primeiro com uma só afinação. Depois é fácil passar à outra: a posição dos dedos é a mesma.')]),
    Li('gui-1-12', 1, 'Afinar passo a passo', 9, 'Ordem a ordem', 'Afinar a guitarra portuguesa com o afinador.', [
      P('A guitarra tem 12 cordas em 6 ordens (pares). Cada par afina-se à mesma nota ou em oitava, e é muito importante afinar as duas cordas de cada par ao mesmo tempo.'),
      S(['Abre o afinador e escolhe <b>Guit. Lisboa</b> (ou Coimbra).', 'Toca só uma corda do par, abafando a outra com um dedo.', 'Gira a cravelha até a barra ficar ao centro.', 'Afina a outra corda do par e volta a escutar os dois sons juntos.', 'Passa à ordem seguinte e repete.', 'No fim, volta à primeira: as cordas esticam-se e a afinação pode mudar.']),
      K('#tuner', 'Abrir o afinador'),
      D('Gira as cravelhas devagar e sempre a subir até à nota: se passares, desce um pouco e volta a subir. Assim a corda fica estável.')]),
    Li('gui-1-13', 1, 'Cuidar da guitarra', 7, 'Cordas, humidade e transporte', 'Cuidar da guitarra portuguesa.', [
      L(['Limpa as cordas com um pano seco depois de tocar.', 'Evita calor, frio e humidade fortes: a madeira trabalha com o ambiente.', 'Guarda a guitarra numa caixa ou saco acolchoado.', 'As cordas de aço enferrujam: troca-as quando perderem o brilho ou o som.', 'Não deixes a guitarra ao sol nem perto de aquecedores.']),
      D('Antes de trocares todas as cordas, pede a quem sabe que te mostre a primeira vez.')]),
    Li('gui-2-7', 2, 'Escala de Lá menor', 11, 'O tom do fado', 'Tocar a escala de Lá menor.', [
      P('O fado faz-se muito em <b>Lá menor</b> (tom "triste"). Aprender esta escala dá-te as notas da maioria dos fados. A versão <b>harmónica</b> tem o Sol sustenido, que dá a cor típica do fado.'),
      A('Escala de Lá menor harmónica', 'Am', 'A,2 B,2 C2 D2 | E2 F2 ^G2 A2 |]', 'Sobe devagar, uma nota de cada vez. Repara no Sol sustenido.', '1/8', 66),
      S(['Toca a escala a subir e a descer, devagar.', 'Repete até ficar regular.', 'Toca-a também em ritmo diferente (duas notas, quatro notas).']),
      K('#songs', 'Tocar exercícios e peças de guitarra portuguesa'),
      V(),
      D('Ouve a escala várias vezes antes de tocar: o ouvido guia os dedos.')]),
    Li('gui-2-8', 2, 'Responder à voz: tocar entre os versos', 8, 'A técnica de acompanhar o fadista', 'Saber quando entrar e quando calar.', [
      P('Já sabes os três papéis do fado. Agora o gesto: a guitarra não toca por cima da voz, <b>responde-lhe</b>. Quando o fadista canta um verso, esperas; nos silêncios, tocas pequenas frases que completam o sentido.'),
      S(['Ouve um fado e bate palmas só no fim de cada verso, para marcar os silêncios.', 'Imagina uma frase de um ou dois compassos para esse espaço.', 'Toca-a em volume baixo e pára antes de a voz voltar.', 'Durante o canto, mantém-te discreto: só notas leves ou silêncio.']),
      K('#songs', 'Treinar frases de fado'),
      Q('Quando toca a guitarra no fado?', ['Sobretudo entre os versos', 'Sempre por cima da voz', 'Só no fim'], 0, 'A guitarra responde à voz nos espaços entre os versos.'),
      D('Ouvir muitos fados é a melhor escola de guitarra.')]),
    Li('gui-2-9', 2, 'Primeiras melodias', 10, 'Notas ao ar e primeiros dedos', 'Tocar melodias simples.', [
      A('Brilha, brilha (primeiras notas)', 'C', 'C C G G | A A G2 | F F E E | D D C2 |]', 'Melodia tradicional, muito simples. Toca devagar.', '1/4', 70),
      A('Ode à Alegria (início)', 'C', 'E E F G | G F E D | C C D E | E3 D D2 |]', 'Melodia de Beethoven (domínio público).', '1/4', 76),
      S(['Lê as notas e diz o nome em voz alta.', 'Descobre onde está cada nota no braço (usa o braço virtual).', 'Toca devagar, com o metrónomo.']),
      K('#songs', 'Tocar exercícios e peças de guitarra portuguesa'),
      D('Quando erras, pára, vê a nota e recomeça só desse compasso.')]),
    Li('gui-3-6', 3, 'Ornamentos: apojatura e mordente', 11, 'Os enfeites do fado', 'Conhecer e tocar os ornamentos principais.', [
      P('Os <b>ornamentos</b> são pequenas notas que enfeitam a melodia. Na guitarra portuguesa dão ao fado aquele "brilho" que o caracteriza.'),
      L(['<b>Apojatura</b>: uma nota pequena que "cai" sobre a nota principal.', '<b>Mordente</b>: uma volta rápida entre a nota e a vizinha.', '<b>Trilo</b>: alternar depressa entre duas notas vizinhas.']),
      A('Nota simples e com apojatura', 'Am', 'A4 | {B}A4 | E4 | {F}E4 |]', 'As notas pequenas são os enfeites. Toca-as muito depressa, antes da nota principal.', '1/4', 60),
      K('#songs', 'Tocar exercícios e peças de guitarra portuguesa'),
      D('Treina os ornamentos devagar primeiro. Só depois lhes dás velocidade.')]),
    Li('gui-3-7', 3, 'Arpejos na guitarra portuguesa', 10, 'Notas de um acorde, uma a uma', 'Tocar arpejos simples.', [
      P('Um <b>arpejo</b> toca as notas de um acorde uma de cada vez. Na guitarra portuguesa soam muito bem, porque as cordas duplas ressoam.'),
      A('Arpejo de Lá menor', 'Am', 'A,2 C2 E2 A2 | E2 C2 A,4 |]', 'Sobe e desce pelas notas Lá, Dó e Mi.', '1/8', 66),
      S(['Toca o arpejo devagar, uma nota de cada vez.', 'Deixa cada nota soar até tocares a seguinte.', 'Aumenta a velocidade só quando estiver regular.']),
      K('#songs', 'Tocar exercícios e peças de guitarra portuguesa'),
      D('Mantém a mão direita relaxada: o som fica mais bonito.')]),
    Li('gui-3-8', 3, 'Fado corrido e fado menor', 10, 'Estrutura e acordes', 'Perceber a estrutura destes dois fados tradicionais.', [
      P('O <b>fado corrido</b> é um acompanhamento de andamento regular, com a mesma música para várias quadras. O <b>fado menor</b> é mais lento e dramático, em tom menor.'),
      L(['Cada quadra do poema tem quatro versos.', 'A guitarra toca nos intervalos entre as quadras e entre os versos.', 'Os acordes de base são poucos: Lá menor, Ré menor e Mi maior.']),
      K('#mix', 'Tocar com o Misturador (estilo Fado)'),
      D('Ouve o fado corrido primeiro, para sentir o andamento antes de tocares.')]),
    Li('gui-4-4', 4, 'Guitarra de Coimbra: o carácter', 9, 'Serenata e contenção', 'Perceber o carácter da guitarra de Coimbra.', [
      P('A guitarra de Coimbra está ligada à <b>serenata</b> e à vida académica. Costuma ter um carácter mais sóbrio e contido do que a de Lisboa, com frases mais lentas.'),
      P('Artur Paredes (1899–1980) e o seu filho Carlos Paredes (1925–2004) são dois nomes essenciais da guitarra de Coimbra.'),
      K('#artistas', 'Conhecer Artur Paredes e Carlos Paredes'),
      D('Ouve "Verdes Anos" e "Movimento Perpétuo", de Carlos Paredes, nos serviços oficiais de música.')]),
    Li('gui-4-5', 4, 'Improvisar frases entre os versos', 10, 'Pequenas respostas', 'Criar frases curtas de resposta.', [
      S(['Escolhe uma escala (Lá menor).', 'Cria uma frase de duas ou três notas.', 'Repete-a com um pequeno enfeite.', 'Toca-a nos silêncios de um fado que estejas a ouvir.']),
      D('Uma frase curta e bem colocada vale mais do que muitas notas.')]),
    Li('gui-5-3', 5, 'Tocar com cantor e com viola', 10, 'Ensaiar e entrar na altura certa', 'Ensaiar em conjunto.', [
      S(['Combina o tom e o andamento antes de começar.', 'Combina quem faz a introdução e quem faz o final.', 'Ensaia as entradas e as pausas.', 'Ouve a voz e deixa-lhe espaço.', 'No fim do ensaio, anota o que correu bem e o que mudar.']),
      D('Num grupo, ouvir é mais importante do que tocar.')]),
    Li('gui-5-4', 5, 'Estudar fados tradicionais', 9, 'Um repertório de base', 'Organizar o estudo do repertório.', [
      P('Os fados tradicionais têm nomes próprios (por exemplo, o Fado Corrido e o Fado Menor). Aprender os mais conhecidos dá-te um repertório de base para tocar com cantores e em convívio.'),
      S(['Escolhe um fado e ouve-o várias vezes.', 'Descobre o tom e os acordes.', 'Aprende a melodia e os enfeites.', 'Toca com a gravação e depois sozinho.']),
      K('#fado', 'Ouvir fados e conhecer vozes e guitarristas'),
      D('Pergunta a guitarristas e ouve muitos fados: o repertório passa de boca em boca.')])
  );
})();

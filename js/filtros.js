/* Separa o conteúdo partilhado (teoria e leitura) por instrumento: cada aluno só vê o que é do seu instrumento. */
(function () {
  'use strict';
  var C = window.CURSO || {}, IN = ['violino', 'saxofone', 'piano', 'viola', 'guitarra', 'bateria'];
  function acha(id) { var ks = ['partituras', 'teoria'], i, j; for (i = 0; i < ks.length; i++) { var a = C[ks[i]] || []; for (j = 0; j < a.length; j++) if (a[j].id === id) return a[j]; } return null; }
  function clone(b) { return JSON.parse(JSON.stringify(b)); }
  /* variantes para a guitarra portuguesa e para a bateria */
  var NOVO = {
    'teo-1-1:1': { guitarra: 'Na guitarra portuguesa, a ordem Ré (a 6.ª, a da esquerda) soa grave e a ordem Si (a 1.ª, a da direita) soa aguda.', bateria: 'Na bateria, o bombo e o tom de chão são graves; o charleston e os pratos são agudos.' },
    'teo-1-6:5': { guitarra: 'só das notas naturais (sem sustenidos nem bemóis):', bateria: 'só das notas naturais (sem sustenidos nem bemóis):' },
    'teo-2-1:6': { guitarra: 'Na guitarra portuguesa, deixa-se a nota soar até à seguinte (ou liga-se com a mão esquerda).', bateria: 'Na bateria, cada pancada soa por si; os pratos deixam o som correr e podes cortá-lo com a mão.' },
    'teo-2-3:4': { guitarra: 'Uma escala muito usada.', bateria: 'Uma escala muito usada.' },
    'teo-2-3:9': { guitarra: 'Guitarra portuguesa: no fado usam-se muito os tons menores.', bateria: 'Bateria: não tem tom, porque os tambores e os pratos não têm uma nota definida. Os tons servem para os outros instrumentos da banda.' },
    'teo-2-4:8': { guitarra: 'Na guitarra portuguesa, as ordens soltas dão as notas Ré, Lá, Si, Mi, Lá e Si. Ouve-as na guitarra virtual para treinares o ouvido para os intervalos.', bateria: 'Na bateria não há intervalos de notas; treina o ouvido para a diferença entre os sons graves (bombo, tom de chão) e os agudos (charleston, pratos).' },
    'teo-3-2:8': { guitarra: 'Estuda as escalas menores em Músicas › Mapas, na guitarra portuguesa.', bateria: 'A bateria não toca escalas: o que se estuda são ritmos. Experimenta-os em Músicas › Mapas, na bateria.' },
    'teo-4-3:0': { guitarra: 'Tocando só as notas naturais, de Ré a Ré', bateria: 'Tocando só as notas naturais, de Ré a Ré' },
    'ler-0-3:0': { guitarra: 'É a clave da guitarra portuguesa, do violino, da flauta e das vozes agudas.', bateria: 'A bateria usa uma pauta própria, de percussão. Esta é a clave do violino, do saxofone, da flauta e das vozes agudas.' },
    'ler-1-1:0': { guitarra: 'A guitarra portuguesa não a usa, mas um músico completo reconhece-a.', bateria: 'A bateria não a usa (tem uma pauta própria), mas um músico completo reconhece-a.' },
    'ler-1-1:5': { guitarra: 'Não precisas de dominar a clave de Fá para tocar guitarra portuguesa; serve para teres cultura musical.', bateria: 'Não precisas de dominar a clave de Fá para tocar bateria; serve para teres cultura musical.' },
    'ler-1-2:3': { guitarra: 'Na guitarra portuguesa as notas muito graves e muito agudas ficam fora da pauta, por isso conhecer as primeiras linhas suplementares é essencial.', bateria: 'Na bateria os pratos escrevem-se por cima da pauta, em linhas suplementares, por isso conhecer as primeiras é importante.' },
    'ler-1-4:0': { guitarra: 'os sustenidos e bemóis (na guitarra portuguesa, o traste seguinte).', bateria: 'os sustenidos e bemóis (a bateria não os usa, porque as peças não têm uma nota definida).' },
    'ler-2-4:5': { guitarra: 'Aprende a cantar a quinta e a oitava: ajudam-te a afinar a guitarra portuguesa de ouvido.', bateria: 'Aprende a cantar a quinta e a oitava: ajudam-te a ouvir os outros instrumentos da banda.' },
    'ler-2-1:0': { guitarra: '(3.ª linha) é a da viola de arco (instrumento de orquestra);', bateria: '(3.ª linha) é a da viola de arco (instrumento de orquestra);' },
    'ler-4-2:3': { guitarra: 'onde deixas as cordas soar e respirar.', bateria: 'onde descansas as mãos e respiras a frase.' }
  };
  /* troca um bloco por uma variante por instrumento; mapa: {inst: novoTexto|null (null = fica igual)} */
  function rep(id, idx, de, mapa0) {
    var l = acha(id); if (!l || !l.corpo[idx]) return;
    var mapa = Object.assign({}, mapa0, NOVO[id + ':' + idx] || {});
    var b = l.corpo[idx], out = [];
    IN.forEach(function (ins) {
      var v = clone(b); v.so = [ins];
      if (mapa[ins] != null) {
        if (Array.isArray(v.x)) v.x = v.x.map(function (s) { return s.indexOf(de) >= 0 ? s.replace(de, mapa[ins]) : s; });
        else if (typeof v.x === 'string') v.x = v.x.replace(de, mapa[ins]);
        else if (v.leg) v.leg = v.leg.replace(de, mapa[ins]);
      }
      out.push(v);
    });
    l.corpo.splice.apply(l.corpo, [idx, 1].concat(out)); 
  }
  /* aplica de trás para a frente para não deslocar índices */
  function lote(lista) { lista.slice().reverse().forEach(function (x) { rep.apply(null, x); }); }
  function so(id, idx, ins) { var l = acha(id); if (l && l.corpo[idx]) l.corpo[idx].so = ins; }
  function ins(id, idx, blocos) { var l = acha(id); if (l) l.corpo.splice.apply(l.corpo, [idx, 0].concat(blocos)); }
  var P = function (x, s) { return { t: 'p', x: x, so: s }; }, D = function (x, s) { return { t: 'dica', x: x, so: s }; };

  /* teoria */
  lote([
    ['teo-1-1', 1, 'Um violino na corda Sol é grave; na corda Mi é agudo.', { saxofone: 'No saxofone, o Dó grave é grave e o Dó agudo (com a chave da oitava) é agudo.', piano: 'No piano, as teclas da esquerda são graves e as da direita são agudas.', viola: 'Na viola, a corda mais grossa (Mi grave) soa grave e a mais fina soa aguda.' }],
    ['teo-1-6', 5, 'só das teclas brancas do piano:', { violino: 'só das notas naturais (sem sustenidos nem bemóis):', saxofone: 'só das notas naturais (sem sustenidos nem bemóis):', viola: 'só das notas naturais (sem sustenidos nem bemóis):' }],
    ['teo-2-1', 6, 'No violino é tudo na mesma arcada; no saxofone é um só sopro, sem articular cada nota.', { violino: 'No violino, tudo na mesma arcada.', saxofone: 'No saxofone, um só sopro, sem articular cada nota com a língua.', piano: 'No piano, liga-se cada nota à seguinte sem espaço entre elas.', viola: 'Na viola, deixa-se a corda soar até à nota seguinte (ou liga-se com a mão esquerda).' }],
    ['teo-2-3', 4, 'É a escala do violino por excelência.', { saxofone: 'Uma escala muito usada.', piano: 'Uma escala muito usada.', viola: 'Uma escala muito usada.' }],
    ['teo-2-3', 9, 'Violino: Ré maior e Sol maior são os tons mais naturais, porque aproveitam as cordas soltas. Saxofone: Fá, Si♭ e Dó são muito usados, mas lembra-te que o saxofone lê notas diferentes das que soam.', { violino: 'Violino: Ré maior e Sol maior são os tons mais naturais, porque aproveitam as cordas soltas.', saxofone: 'Saxofone: Fá, Si♭ e Dó são muito usados, mas lembra-te que o saxofone lê notas diferentes das que soam.', piano: 'Piano: Dó maior é o mais simples (só teclas brancas); depois vêm Sol maior e Fá maior.', viola: 'Viola: Mi menor, Lá menor, Sol e Ré maior são os mais naturais, porque aproveitam as cordas soltas.' }],
    ['teo-2-4', 8, 'No violino, as cordas soltas estão afinadas em quintas (Sol–Ré, Ré–Lá, Lá–Mi). Por isso, quando duas cordas soltas soam juntas, ouves uma quinta limpa.', { violino: 'No violino, as cordas soltas estão afinadas em quintas (Sol–Ré, Ré–Lá, Lá–Mi). Por isso, quando duas cordas soltas soam juntas, ouves uma quinta limpa.', saxofone: 'No saxofone, treina os intervalos tocando duas notas seguidas e cantando a segunda antes de a tocar.', piano: 'No piano vês cada intervalo no teclado: conta as teclas, brancas e pretas, entre as duas notas.', viola: 'Na viola, as cordas soltas estão afinadas em quartas (Mi–Lá–Ré–Sol), com uma terceira entre Sol e Si e outra quarta até ao Mi agudo.' }],
    ['teo-3-2', 8, 'Estuda as escalas menores em Músicas › Exercícios: as harmónicas já estão lá para violino e saxofone.', { violino: 'Estuda as escalas menores em Músicas › Mapas, no violino.', saxofone: 'Estuda as escalas menores em Músicas › Mapas, no saxofone.', piano: 'Estuda as escalas menores em Músicas › Mapas, no piano.', viola: 'Estuda as escalas menores em Músicas › Mapas, na viola.' }],
    ['teo-4-3', 0, 'Tocando as teclas brancas, de Ré a Ré', { violino: 'Tocando só as notas naturais, de Ré a Ré', saxofone: 'Tocando só as notas naturais, de Ré a Ré', viola: 'Tocando só as notas naturais, de Ré a Ré' }]
  ]);

  /* leitura de partituras */
  var el = acha('ler-0-1');
  if (el) {
    so('ler-0-1', 1, ['piano']); so('ler-0-1', 2, ['piano']); so('ler-0-1', 3, ['piano']);
    ins('ler-0-1', 4, [
      P('<b>Experimenta:</b> toca em cada ponto do violino virtual e vê o nome da nota. As quatro cordas soltas são Sol, Ré, Lá e Mi; cada dedo sobe a corda para a nota seguinte.', ['violino']), { t: 'virtual', so: ['violino'] },
      P('<b>Experimenta:</b> no saxofone virtual tapa os dedos e carrega em Soprar: vês o nome da nota que lês na pauta. Quantos mais dedos tapados, mais grave a nota.', ['saxofone']), { t: 'virtual', so: ['saxofone'] },
      P('<b>Experimenta:</b> toca em cada ponto do braço da viola virtual e vê o nome da nota. As cordas soltas são Mi, Lá, Ré, Sol, Si e Mi; cada traste sobe meio-tom.', ['viola']), { t: 'virtual', so: ['viola'] },
      P('<b>Experimenta:</b> toca em cada ordem da guitarra portuguesa virtual e vê o nome da nota. As ordens soltas são Ré, Lá, Si, Mi, Lá e Si; cada traste sobe meio-tom.', ['guitarra']), { t: 'virtual', so: ['guitarra'] },
      P('<b>Experimenta:</b> toca em cada peça da bateria virtual e ouve a diferença entre os sons graves (bombo, tom de chão) e os agudos (charleston, pratos).', ['bateria']), { t: 'virtual', so: ['bateria'] }
    ]);
  }
  lote([
    ['ler-0-3', 0, 'É a clave do violino, do saxofone, da flauta e das vozes agudas.', { violino: 'É a clave do violino, da flauta e das vozes agudas.', saxofone: 'É a clave do saxofone, da flauta e das vozes agudas.', piano: 'É a clave da mão direita do piano, do violino, da flauta e das vozes agudas.', viola: 'É a clave da viola clássica, do violino, da flauta e das vozes agudas.' }],
    ['ler-1-1', 0, 'O violino e o saxofone não a usam, mas um músico completo reconhece-a.', { violino: 'O violino não a usa, mas um músico completo reconhece-a.', saxofone: 'O saxofone não a usa, mas um músico completo reconhece-a.', piano: 'No piano vais usá-la sempre: é a clave da mão esquerda.', viola: 'A viola clássica não a usa na melodia, mas um músico completo reconhece-a.' }],
    ['ler-1-1', 5, 'Não precisas de dominar a clave de Fá para tocar violino ou saxofone; serve para teres cultura musical.', { violino: 'Não precisas de dominar a clave de Fá para tocar violino; serve para teres cultura musical.', saxofone: 'Não precisas de dominar a clave de Fá para tocar saxofone; serve para teres cultura musical.', piano: 'No piano lês as duas claves ao mesmo tempo: Sol na mão direita e Fá na mão esquerda. Vale a pena treinar desde já.', viola: 'Não precisas de dominar a clave de Fá para tocar viola; serve para teres cultura musical.' }],
    ['ler-1-2', 3, 'O violino sobe muito acima da pauta e o saxofone também usa linhas suplementares nas notas mais graves e agudas. Em ambos, conhecer as primeiras linhas suplementares é essencial.', { violino: 'O violino sobe muito acima da pauta, por isso conhecer as primeiras linhas suplementares é essencial.', saxofone: 'O saxofone usa linhas suplementares nas notas mais graves e nas mais agudas, por isso conhecer as primeiras é essencial.', piano: 'O piano é o instrumento que mais linhas suplementares usa, nas duas claves; por isso conhecer as primeiras é essencial.', viola: 'Na viola as notas graves ficam abaixo da pauta, por isso conhecer as primeiras linhas suplementares é essencial.' }],
    ['ler-1-4', 0, 'as teclas pretas do piano.', { violino: 'os sustenidos e bemóis (no violino, dedos um pouco mais próximos ou mais afastados).', saxofone: 'os sustenidos e bemóis (no saxofone, outros dedilhados).', viola: 'os sustenidos e bemóis (na viola, o traste seguinte).' }],
    ['ler-2-4', 5, 'Aprende a cantar a quinta e a oitava: são os intervalos de afinação do violino.', { violino: 'Aprende a cantar a quinta e a oitava: são os intervalos de afinação do violino.', saxofone: 'Aprende a cantar a quinta e a oitava: ajudam-te a afinar de ouvido.', piano: 'Aprende a cantar a quinta e a oitava: ajudam-te a ouvir os acordes.', viola: 'Aprende a cantar a quarta e a oitava: são os intervalos de afinação da viola.' }],
    ['ler-2-1', 0, '(3.ª linha) é a da viola;', { violino: '(3.ª linha) é a da viola de arco (instrumento de orquestra);', saxofone: '(3.ª linha) é a da viola de arco (instrumento de orquestra);', piano: '(3.ª linha) é a da viola de arco (instrumento de orquestra);', viola: '(3.ª linha) é a da viola de arco, um instrumento de orquestra diferente da viola clássica (a tua lê em clave de Sol);' }],
    ['ler-4-2', 3, 'onde respiras ou levantas o arco.', { violino: 'onde levantas o arco.', saxofone: 'onde respiras.', piano: 'onde levantas as mãos para respirar a frase.', viola: 'onde deixas as cordas soar e respirar.' }]
  ]);
  var t3 = acha('ler-3-3');
  if (t3) {
    t3.titulo = 'Instrumentos transpositores'; t3.sub = 'Escrito e soa não são a mesma nota'; t3.obj = 'Perceber que alguns instrumentos soam diferente do que está escrito.';
    so('ler-3-3', 1, ['saxofone']); so('ler-3-3', 2, ['saxofone']); so('ler-3-3', 3, ['saxofone']); so('ler-3-3', 4, ['saxofone']);
    ins('ler-3-3', 1, [
      P('Alguns instrumentos (como o saxofone, a clarinete ou a trompa) escrevem-se numa nota e soam noutra. O <b>violino</b> não transpõe: lês Dó e soa Dó. Quando tocares com um saxofone, a tonalidade escrita dele será diferente da tua.', ['violino']),
      P('Alguns instrumentos (como o saxofone, a clarinete ou a trompa) escrevem-se numa nota e soam noutra. O <b>piano</b> não transpõe: lês Dó e soa Dó. Quando tocares com um saxofone, a tonalidade escrita dele será diferente da tua.', ['piano']),
      P('Alguns instrumentos (como o saxofone, a clarinete ou a trompa) escrevem-se numa nota e soam noutra. A <b>viola clássica</b> soa uma oitava abaixo do que está escrito (por isso a clave de Sol traz um 8 pequeno por baixo). Em conjunto com um saxofone, a tonalidade escrita dele será diferente da tua.', ['viola']),
      P('Alguns instrumentos (como o saxofone, a clarinete ou a trompa) escrevem-se numa nota e soam noutra. A <b>guitarra portuguesa</b> de Lisboa escreve-se como soa; a de Coimbra usa os nomes das notas da de Lisboa e por isso soa um tom abaixo do que está escrito.', ['guitarra']),
      P('Alguns instrumentos (como o saxofone, a clarinete ou a trompa) escrevem-se numa nota e soam noutra. A <b>bateria</b> não tem notas definidas, por isso não transpõe.', ['bateria']),
      D('Ao tocar em grupo com instrumentos transpositores, combina sempre qual é a nota que soa e não só a que está escrita.', ['violino', 'piano', 'viola', 'guitarra', 'bateria'])
    ]);
    var t0 = t3.corpo[0]; if (t0 && t0.t === 'html') t0.so = null;
  }

  /* o violino e o saxofone ganham o instrumento virtual nas aulas de iniciação */
  ['vio-1-1', 'sax-1-1', 'pia-1-1', 'via-1-1', 'gui-1-1', 'bat-1-1', 'vio-0-2', 'sax-0-2', 'pia-0-2', 'via-0-2'].forEach(function (id) {
    ['violino', 'saxofone', 'piano', 'viola', 'guitarra', 'bateria'].forEach(function (k) {
      (C[k] || []).forEach(function (l) { if (l.id === id && !l.corpo.some(function (b) { return b.t === 'virtual'; })) l.corpo.splice(Math.min(2, l.corpo.length), 0, { t: 'virtual' }); });
    });
  });
  /* aulas de dedos/primeiras notas */
  var ONDE = { violino: ['vio-1-4', 'vio-1-7', 'vio-2-1'], saxofone: ['sax-1-5', 'sax-1-6', 'sax-2-2'], viola: ['via-1-8', 'via-1-9'] };
  Object.keys(ONDE).forEach(function (k) { (C[k] || []).forEach(function (l) { if (ONDE[k].indexOf(l.id) >= 0 && !l.corpo.some(function (b) { return b.t === 'virtual'; })) l.corpo.push({ t: 'virtual' }); }); });
})();

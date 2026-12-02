/* Exercícios com microfone ("Toca e eu ouço") acrescentados às aulas onde se aprendem notas.
   As notas estão em MIDI na nota ESCRITA (no sax e na viola o som real é diferente: o microfone já conta com isso). */
(function () {
  'use strict';
  var C = window.CURSO; if (!C) return;
  var X = {
    violino: {
      'vio-0-3': [['Sol (corda solta)', 55], ['Ré (corda solta)', 62], ['Lá (corda solta)', 69], ['Mi (corda solta)', 76]],
      'vio-1-4': [['Sol (corda solta)', 55], ['Ré (corda solta)', 62], ['Lá (corda solta)', 69], ['Mi (corda solta)', 76]],
      'vio-1-7': [['Lá (ao ar)', 69], ['Si', 71], ['Dó', 72], ['Ré', 74], ['Mi', 76]],
      'vio-2-1': [['Ré', 62], ['Mi', 64], ['Fá♯', 66], ['Sol', 67], ['Lá', 69], ['Si', 71], ['Dó♯', 73], ['Ré', 74]]
    },
    saxofone: {
      'sax-1-5': [['Si', 71], ['Lá', 69], ['Sol', 67]],
      'sax-1-6': [['Fá', 65], ['Mi', 64], ['Ré', 62]],
      'sax-2-1': [['Dó grave', 60], ['Ré', 62], ['Mi', 64], ['Fá', 65], ['Sol', 67], ['Lá', 69], ['Si', 71], ['Dó agudo', 72]]
    },
    piano: {
      'pia-0-3': [['Dó', 60]],
      'pia-1-4': [['Dó', 60], ['Ré', 62], ['Mi', 64], ['Fá', 65], ['Sol', 67], ['Lá', 69], ['Si', 71], ['Dó', 72]],
      'pia-1-6': [['Dó', 60], ['Ré', 62], ['Mi', 64], ['Fá', 65], ['Sol', 67]],
      'pia-1-10': [['Dó', 60], ['Ré', 62], ['Mi', 64], ['Fá', 65], ['Sol', 67], ['Lá', 69], ['Si', 71], ['Dó', 72]]
    },
    viola: {
      'via-0-4': [['Mi (6.ª corda)', 52], ['Lá (5.ª)', 57], ['Ré (4.ª)', 62], ['Sol (3.ª)', 67], ['Si (2.ª)', 71], ['Mi (1.ª)', 76]],
      'via-1-3': [['Mi (6.ª corda)', 52], ['Lá (5.ª)', 57], ['Ré (4.ª)', 62], ['Sol (3.ª)', 67], ['Si (2.ª)', 71], ['Mi (1.ª)', 76]],
      'via-1-8': [['Mi (ao ar)', 76], ['Fá (traste 1)', 77], ['Sol (traste 3)', 79]],
      'via-1-9': [['Si (ao ar)', 71], ['Dó (traste 1)', 72], ['Ré (traste 3)', 74], ['Sol (3.ª, ao ar)', 67], ['Lá (3.ª, traste 2)', 69]],
      'via-2-5': [['Dó', 60], ['Ré', 62], ['Mi', 64], ['Fá', 65], ['Sol', 67], ['Lá', 69], ['Si', 71], ['Dó', 72]]
    }
  };
  var TEXTO = {
    saxofone: 'Monta o saxofone, liga o microfone e toca cada nota pela ordem. Eu digo-te se está certa. A nota que vês é a que está escrita na partitura.',
    viola: 'Liga o microfone e toca cada nota pela ordem, com a viola perto do telemóvel. Eu digo-te se está certa.'
  };
  Object.keys(X).forEach(function (inst) {
    Object.keys(X[inst]).forEach(function (id) {
      var l = (C[inst] || []).filter(function (x) { return x.id === id; })[0]; if (!l) return;
      var bloco = { t: 'ouve', n: X[inst][id], x: TEXTO[inst] };
      var q = -1; l.corpo.forEach(function (b, k) { if (q < 0 && b.t === 'quiz') q = k; });
      if (q < 0) { l.corpo.push(bloco); } else l.corpo.splice(q, 0, bloco);
    });
  });
})();

/* Ritmo e ouvido logo no princípio do percurso (e nas aulas onde fazem sentido). */
(function () {
  'use strict';
  var C = window.CURSO; if (!C) return;
  var X = {
    'teo-0-1': [{ t: 'ritmo', titulo: 'Bate o pulso', x: 'Ouve os 4 tempos de contagem e bate no botão a cada tempo, sempre igual, como o coração.', p: [1, 1, 1, 1, 1, 1, 1, 1], bpm: 60 }, { t: 'ouvido', tipo: 'dir', n: 5 }],
    'ler-0-1': [{ t: 'ouvido', tipo: 'nota', n: 5, titulo: 'Que nota é?' }],
    'ler-0-4': [{ t: 'ritmo', titulo: 'Bate: semínima, semínima, mínima', p: [1, 1, 2], bpm: 60 }, { t: 'ritmo', titulo: 'Bate: duas colcheias', x: 'Duas colcheias fazem um tempo: bate duas vezes dentro de cada tempo.', p: [1, 0.5, 0.5, 1, 1], bpm: 60 }],
    'ler-0-5': [{ t: 'ritmo', titulo: 'Bate um compasso de 4 tempos', p: [2, 1, 1, 4], bpm: 60 }, { t: 'ritmo', titulo: 'Bate um compasso de 3 tempos', m: '3/4', p: [2, 1, 1, 1, 1], bpm: 60 }],
    'ler-1-3': [{ t: 'ritmo', titulo: 'Bate com pausas', x: 'Na pausa não bates, mas continuas a contar o tempo.', p: [1, -1, 1, 1, 1, -1, 2], bpm: 60 }],
    'ler-2-2': [{ t: 'ritmo', titulo: 'Bate semicolcheias', p: [1, 0.25, 0.25, 0.25, 0.25, 1, 1], bpm: 50 }],
    'ler-2-4': [{ t: 'ouvido', tipo: 'dir', n: 6 }],
    'ler-3-4': [{ t: 'ouvido', tipo: 'dir', n: 6 }, { t: 'ouvido', tipo: 'nota', n: 6, titulo: 'Que nota é?' }],
    'vio-1-6': [{ t: 'ritmo', titulo: 'Bate o ritmo do pizzicato', p: [1, 1, 0.5, 0.5, 1], bpm: 60 }],
    'pia-2-2': [{ t: 'ritmo', titulo: 'Bate um compasso de 4/4', p: [1, 1, 2, 1, 1, 1, 1], bpm: 60 }, { t: 'ritmo', titulo: 'Bate um compasso de 3/4', m: '3/4', p: [2, 1, 1, 1, 1], bpm: 60 }],
    'via-2-3': [{ t: 'ritmo', titulo: 'Bate o ritmo da mão direita', p: [1, 0.5, 0.5, 1, 1], bpm: 60 }],
    'sax-1-7': [{ t: 'ritmo', titulo: 'Bate o ritmo da articulação', x: 'Cada batida é uma nota com a língua ("tu"). Ouve a contagem e bate a tempo.', p: [1, 1, 1, 1, 2, 2], bpm: 60 }]
  };
  Object.keys(X).forEach(function (id) {
    ['partituras', 'teoria', 'violino', 'saxofone', 'piano', 'viola'].forEach(function (k) {
      (C[k] || []).forEach(function (l) {
        if (l.id !== id || l.corpo.some(function (b) { return b.t === 'ritmo' || b.t === 'ouvido'; })) return;
        var q = -1; l.corpo.forEach(function (b, i) { if (q < 0 && b.t === 'quiz') q = i; });
        if (q < 0) l.corpo.push.apply(l.corpo, X[id]); else l.corpo.splice.apply(l.corpo, [q, 0].concat(X[id]));
      });
    });
  });
})();

/* "Teoria extra": as aulas que repetem "Ler partituras" ficam assinaladas (nada é retirado) com ligação à aula equivalente. */
(function () {
  'use strict';
  var C = window.CURSO; if (!C || !C.teoria) return;
  var M = {
    'teo-1-1': ['ler-0-0', 'O que é tudo isto? As palavras básicas'],
    'teo-1-2': ['ler-0-3', 'A clave de Sol'],
    'teo-1-3': ['ler-0-4', 'Quanto dura cada nota: tempos e figuras'],
    'teo-1-4': ['ler-0-5', 'Compassos e a pulsação'],
    'teo-1-5': ['ler-1-3', 'Pausas: o silêncio também se escreve'],
    'teo-1-6': ['ler-1-4', 'Sustenidos, bemóis e bequadros'],
    'teo-2-1': ['ler-1-5', 'Ponto de aumento e ligadura'],
    'teo-2-2': ['ler-2-2', 'Semicolcheias e subdivisão'],
    'teo-2-3': ['ler-1-6', 'Tonalidades e armação de clave'],
    'teo-2-4': ['ler-2-4', 'Intervalos'],
    'teo-2-5': ['ler-2-5', 'Dinâmica, andamento e articulação'],
    'teo-2-6': ['ler-2-6', 'Repetições, anacruse e caminho da partitura']
  };
  C.teoria.forEach(function (l) {
    var m = M[l.id]; if (!m || l.rep) return;
    l.rep = m[0]; l.sub = (l.sub ? l.sub + ' · ' : '') + 'repete "Ler partituras"';
    l.corpo.unshift({ t: 'link', a: '#lesson/' + m[0], x: 'Esta aula repete o tema de "' + m[1] + '" (Ler partituras). Podes ir direto a essa.' });
  });
})();

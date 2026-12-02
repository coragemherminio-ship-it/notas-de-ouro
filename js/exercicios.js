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

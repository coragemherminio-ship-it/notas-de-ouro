/* Ordem pedagógica das aulas: as aulas acrescentadas mais tarde ficam no sítio certo do percurso, e não no fim. */
(function () {
  'use strict';
  var C = window.CURSO; if (!C) return;
  var ORDEM = {
    guitarra: ['gui-1-1', 'gui-1-11', 'gui-1-2', 'gui-1-3', 'gui-1-4', 'gui-1-12', 'gui-1-13', 'gui-1-5', 'gui-1-6', 'gui-1-7', 'gui-1-8', 'gui-1-9', 'gui-1-10',
      'gui-2-1', 'gui-2-2', 'gui-2-3', 'gui-2-7', 'gui-2-4', 'gui-2-5', 'gui-2-9', 'gui-2-6', 'gui-2-8',
      'gui-3-1', 'gui-3-2', 'gui-3-6', 'gui-3-3', 'gui-3-7', 'gui-3-4', 'gui-3-5', 'gui-3-8',
      'gui-4-1', 'gui-4-4', 'gui-4-2', 'gui-4-5', 'gui-4-3',
      'gui-5-1', 'gui-5-3', 'gui-5-4', 'gui-5-2'],
    bateria: ['bat-1-1', 'bat-1-2', 'bat-1-3', 'bat-1-4', 'bat-1-5', 'bat-1-11', 'bat-1-6', 'bat-1-7', 'bat-1-8', 'bat-1-9', 'bat-1-10',
      'bat-2-1', 'bat-2-2', 'bat-2-11', 'bat-2-3', 'bat-2-10', 'bat-2-4', 'bat-2-5', 'bat-2-6', 'bat-2-7', 'bat-2-8', 'bat-2-9',
      'bat-3-3', 'bat-3-4', 'bat-3-9', 'bat-3-10', 'bat-3-1', 'bat-3-8', 'bat-3-5', 'bat-3-6', 'bat-3-7', 'bat-3-2',
      'bat-4-1', 'bat-4-4', 'bat-4-5', 'bat-4-2', 'bat-4-6', 'bat-4-3',
      'bat-5-3', 'bat-5-4', 'bat-5-1', 'bat-5-5', 'bat-5-2']
  };
  Object.keys(C).forEach(function (i) {
    var arr = C[i]; if (!arr || !arr.length) return;
    var pos = {}; (ORDEM[i] || []).forEach(function (id, j) { pos[id] = j; });
    var idx = arr.map(function (l, j) { return { l: l, j: j }; });
    idx.sort(function (a, b) {
      if (a.l.nivel !== b.l.nivel) return a.l.nivel - b.l.nivel;
      var pa = pos[a.l.id], pb = pos[b.l.id];
      if (pa != null && pb != null) return pa - pb;
      return a.j - b.j;
    });
    var novo = idx.map(function (x) { return x.l; });
    for (var k = 0; k < novo.length; k++) arr[k] = novo[k];
  });
})();

/* Perfis e progresso, guardados no próprio telemóvel (localStorage). */
(function () {
  'use strict';
  var K = 'ndo_perfis_v1';
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function hoje(d) { d = d || new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function load() { try { var v = JSON.parse(localStorage.getItem(K)); if (v && v.perfis) return v; } catch (e) {} return { perfis: [], atual: null }; }
  var D = load();
  function save() { try { localStorage.setItem(K, JSON.stringify(D)); } catch (e) {} if (Store.aoGuardar) { try { Store.aoGuardar(); } catch (e) {} } }
  function atual() { for (var i = 0; i < D.perfis.length; i++) if (D.perfis[i].id === D.atual) return D.perfis[i]; return null; }

  var Store = {
    aoGuardar: null,
    hoje: hoje,
    perfis: function () { return D.perfis; },
    atual: atual,
    criar: function (nome, inst, sax, nivel) {
      var p = {
        id: 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1000), nome: nome, inst: inst || 'violino', sax: sax || 'alto',
        nivel: nivel || 1, feitas: {}, musicas: {}, pratica: {}, treino: {}, criado: hoje()
      };
      D.perfis.push(p); D.atual = p.id; save(); return p;
    },
    escolher: function (id) { D.atual = id; save(); },
    apagar: function (id) {
      D.perfis = D.perfis.filter(function (p) { return p.id !== id; });
      if (D.atual === id) D.atual = D.perfis.length ? D.perfis[0].id : null; save();
    },
    guardar: save,
    feita: function (id) { var p = atual(); return !!(p && p.feitas[id]); },
    marcar: function (id, v) { var p = atual(); if (!p) return; if (v) p.feitas[id] = hoje(); else delete p.feitas[id]; save(); },
    sei: function (id) { var p = atual(); return !!(p && p.musicas[id]); },
    marcarMusica: function (id, v) { var p = atual(); if (!p) return; if (v) p.musicas[id] = hoje(); else delete p.musicas[id]; save(); },
    praticar: function (min) { var p = atual(); if (!p) return; var h = hoje(); p.pratica[h] = Math.max(0, (p.pratica[h] || 0) + min); if (!p.pratica[h]) delete p.pratica[h]; save(); },
    minutosHoje: function () { var p = atual(); return p ? (p.pratica[hoje()] || 0) : 0; },
    minutosSemana: function () {
      var p = atual(); if (!p) return 0; var t = 0, d = new Date();
      for (var i = 0; i < 7; i++) { t += p.pratica[hoje(d)] || 0; d.setDate(d.getDate() - 1); }
      return t;
    },
    minutosTotal: function () { var p = atual(), t = 0; if (!p) return 0; for (var k in p.pratica) t += p.pratica[k]; return t; },
    sequencia: function () {
      var p = atual(); if (!p) return 0; var d = new Date(), n = 0;
      if (!p.pratica[hoje(d)]) d.setDate(d.getDate() - 1);
      while (p.pratica[hoje(d)]) { n++; d.setDate(d.getDate() - 1); }
      return n;
    },
    treino: function (tipo, ok) {
      var p = atual(); if (!p) return; var t = p.treino[tipo] || (p.treino[tipo] = { ok: 0, total: 0 });
      t.total++; if (ok) t.ok++; save();
    },
    exportar: function () { return JSON.stringify(D); },
    importar: function (txt) {
      try {
        var v = JSON.parse(txt);
        if (!v || !Array.isArray(v.perfis)) return false;
        D = v; if (!atual() && D.perfis.length) D.atual = D.perfis[0].id; save(); return true;
      } catch (e) { return false; }
    }
  };
  window.Store = Store;
})();

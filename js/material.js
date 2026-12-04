/* Material pessoal e privado: guardado só neste aparelho (IndexedDB) ou no perfil (Supabase, privado). */
(function () {
  'use strict';
  var dbp = null, BUCK = 'material';
  function nv() { return window.Nuvem; }
  function abre() {
    if (dbp) return dbp;
    dbp = new Promise(function (ok, no) {
      if (!window.indexedDB) { no(new Error('sem IndexedDB')); return; }
      var r = indexedDB.open('saxovyon-material', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('m', { keyPath: 'id' }); };
      r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); };
    });
    return dbp;
  }
  function tx(modo, f) { return abre().then(function (db) { return new Promise(function (ok, no) { var t = db.transaction('m', modo), s = t.objectStore('m'), q = f(s); t.oncomplete = function () { ok(q && q.result); }; t.onerror = function () { no(t.error); }; }); }); }
  function uid() { return 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function seguro(n) { return String(n || 'ficheiro').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9._-]+/g, '_').slice(-60); }

  var M = {
    dentro: function () { return !!(nv() && nv().dentro && nv().dentro()); },
    /* ----- neste aparelho ----- */
    guardaLocal: function (file, meta) {
      var it = { id: uid(), tipo: (meta && meta.tipo) || 'partitura', titulo: (meta && meta.titulo) || file.name, nome: file.name, pasta: (meta && meta.pasta) || null, mime: file.type, tamanho: file.size, duracao: (meta && meta.duracao) || 0, criado: Date.now(), onde: 'aparelho', blob: file };
      return tx('readwrite', function (s) { return s.put(it); }).then(function () { return it; });
    },
    listaLocal: function (tipo) {
      return tx('readonly', function (s) { return s.getAll(); }).then(function (l) { return (l || []).filter(function (x) { return !tipo || x.tipo === tipo; }).sort(function (a, b) { return b.criado - a.criado; }); }).catch(function () { return []; });
    },
    apagaLocal: function (id) { return tx('readwrite', function (s) { return s.delete(id); }); },
    /* ----- no perfil (privado) ----- */
    guardaNuvem: function (file, meta) {
      if (!M.dentro()) return Promise.reject(new Error('Entra na tua conta para guardar no perfil.'));
      var u = nv().sessao.user.id, caminho = u + '/' + uid() + '-' + seguro(file.name);
      return nv().sb.storage.from(BUCK).upload(caminho, file, { contentType: file.type || 'application/octet-stream', upsert: false }).then(function (r) {
        if (r.error) throw r.error;
        return nv().sb.from('material').insert({ dono: u, tipo: (meta && meta.tipo) || 'partitura', titulo: String((meta && meta.titulo) || file.name).slice(0, 120), nota: (meta && meta.nota) || null, pasta: (meta && meta.pasta) || null, ficheiro: caminho, mime: file.type || null, tamanho: file.size, ref: (meta && meta.ref) || null, duracao: (meta && meta.duracao) || null }).select().single();
      }).then(function (r) {
        if (r.error) { nv().sb.storage.from(BUCK).remove([caminho]); throw r.error; }
        r.data.onde = 'perfil'; return r.data;
      });
    },
    listaNuvem: function (tipo) {
      if (!M.dentro()) return Promise.resolve([]);
      var q = nv().sb.from('material').select('*').order('criado', { ascending: false }).limit(200); if (tipo) q = q.eq('tipo', tipo);
      return q.then(function (r) { return (r.data || []).map(function (x) { x.onde = 'perfil'; return x; }); }, function () { return []; });
    },
    blob: function (it) {
      if (it.blob) return Promise.resolve(it.blob);
      return nv().sb.storage.from(BUCK).download(it.ficheiro).then(function (r) { if (r.error) throw r.error; return r.data; });
    },
    ligacaoTemporaria: function (it, horas) { return nv().sb.storage.from(BUCK).createSignedUrl(it.ficheiro, Math.round((horas || 24) * 3600)).then(function (r) { if (r.error) throw r.error; return r.data.signedUrl; }); },
    apaga: function (it) {
      if (it.onde === 'aparelho') return M.apagaLocal(it.id);
      return nv().sb.storage.from(BUCK).remove([it.ficheiro]).then(function () { return nv().sb.from('material').delete().eq('id', it.id); });
    },
    lista: function (tipo) { return Promise.all([M.listaNuvem(tipo), M.listaLocal(tipo)]).then(function (a) { return a[0].concat(a[1]); }); }
  };
  window.NDO_MATERIAL = M;
})();

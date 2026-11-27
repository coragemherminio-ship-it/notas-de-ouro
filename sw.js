const V='notas-de-ouro-v4';
const FILES=['./','index.html','css/style.css','js/abcjs.min.js','js/pitch.js','js/store.js','js/som.js','js/partitura.js','js/curso-teoria.js','js/curso-violino.js','js/curso-saxofone.js','js/musicas.js','js/app.js','img/capa.jpg','img/violino.jpg','img/saxofone.jpg','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(ca=>ca.put(e.request,c));}return r;}).catch(()=>caches.match(e.request)));});

const V='saxovyon-v207';
const CORE=['./','index.html','css/style.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
function guarda(req,r){if(r&&r.ok){const c=r.clone();caches.open(V).then(ca=>ca.put(req,c));}return r;}
self.addEventListener('fetch',e=>{
  const rq=e.request,u=new URL(rq.url);
  if(rq.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf('/admin/')===0)return;
  // ficheiros com ?v=NN nunca mudam dentro da mesma versão: vêm do telemóvel e só se descarregam uma vez
  if(/[?&]v=\d+/.test(u.search)){
    e.respondWith(caches.match(rq).then(h=>h||fetch(rq).then(r=>guarda(rq,r))));
    return;
  }
  // restante (página, dados): rede primeiro; se a rede demorar mais de 4 s, usa o que está guardado
  const rede=fetch(rq,{cache:'no-cache'}).then(r=>guarda(rq,r));
  const espera=new Promise(res=>{setTimeout(()=>{caches.match(rq).then(h=>{if(h)res(h);});},4000);});
  e.respondWith(Promise.race([rede,espera]).catch(()=>caches.match(rq)));
});

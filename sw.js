// Guarda a página e os mapas já vistos, para a rota abrir sem internet.
const APP='rota3-app-v1',MAPAS='rota3-mapas';
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(['./','index.html'])).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('rota3-app-')&&k!==APP).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.hostname==='server.arcgisonline.com'){e.respondWith(caches.open(MAPAS).then(c=>c.match(e.request.url).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request.url,n.clone());return n;}))));return;}
  if(u.origin===location.origin){e.respondWith(fetch(e.request).then(n=>{const k=n.clone();caches.open(APP).then(c=>c.put(e.request,k));return n;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));}});

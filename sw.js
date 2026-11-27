// guarda a tela do app; os audios vem sempre da internet
const C='natal-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/manifest.json','/icone-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range')||r.url.includes('/audio/')||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copia=res.clone();caches.open(C).then(c=>c.put(r,copia))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('/'))))});

const C='jarvis-v31';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['v31.html','manifest.json','icon-192.png','icon-512.png'].map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const lib=/^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname);
  if(!lib&&u.origin!==location.origin)return;
  const net=()=>fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res});
  e.respondWith(lib?caches.match(r).then(h=>h||net()):net().catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||Response.error())))});

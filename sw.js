/* Offline cache: the app shell and its data files; fonts are cached as they load. */
const CACHE='logbook-v256';
const SHELL=['./','index.html','airports.json','land.json','manifest.json','icon-180.png','icon-192.png','icon-512.png','pa28.png','pa44.png','a319.png','a320.png','a20n.png','rf6.png','rv12.png','ps28.png','b738.png','i18n.js','wrapped.html','wland.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    if(res.ok&&(e.request.url.startsWith(self.location.origin)||/fonts\.(googleapis|gstatic)\.com/.test(e.request.url))){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>hit)));
});

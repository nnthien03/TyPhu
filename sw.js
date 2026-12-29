const CACHE='ctp-3d-v10';
const ASSETS=['./','./index.html','./style.css','./game.js','./board3d.js','./manifest.json','./icon.svg'];

self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(
    caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))).then(()=>
      caches.open(CACHE).then(c=>c.addAll(ASSETS).catch(()=>{}))
    )
  );
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys()
      .then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin) return;
  if(e.request.method!=='GET') return;
  if(u.pathname.includes('/rooms')) return;

  // Ưu tiên mạng để luôn lấy bản mới, fallback cache khi offline
  e.respondWith(
    fetch(e.request, {cache:'no-store'}).then(res=>{
      if(res && res.status===200){
        const clone=res.clone();
        caches.open(CACHE).then(c=>c.put(e.request,clone)).catch(()=>{});
      }
      return res;
    }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html')))
  );
});
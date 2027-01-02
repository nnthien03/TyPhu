const CACHE = 'ctp-pwa-v130';
const URLS = ['./', './index.html', './style.css', './game.js', './board3d.js', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(URLS).catch(() => {})));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res && res.status === 200 && new URL(e.request.url).origin === location.origin) {
        const cl = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, cl)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
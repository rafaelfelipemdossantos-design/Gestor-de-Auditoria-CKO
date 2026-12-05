const CACHE_NAME = 'cko-v4';
const CORE = ['./', './index.html', './manifest.json', './logo.png'];
const EXTERNAL = [
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/lucide@latest',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap'
];
const CDN_HOSTS = ['googleapis', 'gstatic', 'tailwindcss', 'unpkg.com', 'cdnjs.cloudflare.com'];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then(async cache => {
    await cache.addAll(CORE);
    // Recursos externos: se um falhar, a instalação não quebra
    await Promise.all(EXTERNAL.map(u => cache.add(new Request(u, { mode: 'no-cors' })).catch(() => {})));
  }));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // Página principal: rede primeiro (recebe atualizações), cache como reserva offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put('./index.html', copy));
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Demais recursos: cache primeiro, guardando CDNs e arquivos do próprio site
  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res => {
      const sameOrigin = new URL(req.url).origin === self.location.origin;
      if (sameOrigin || CDN_HOSTS.some(h => req.url.includes(h))) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});

const CACHE_NAME = 'cko-v6-operacional';
const CORE = [
  './', './index.html', './styles.css', './manifest.json',
  './logo-transparent.png', './logo-transparent-192.png', './logo-transparent-512.png',
  './market-hero.jpg'
];
const EXTERNAL = [
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/lucide@latest',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap'
];
const CDN_HOSTS = ['googleapis', 'gstatic', 'tailwindcss', 'unpkg.com', 'cdnjs.cloudflare.com'];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then(async cache => {
    await cache.addAll(CORE);
    await Promise.all(EXTERNAL.map(url => cache.add(new Request(url, { mode: 'no-cors' })).catch(() => {})));
  }));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy));
      return response;
    }).catch(() => caches.match('./index.html')));
    return;
  }

  event.respondWith(caches.match(req).then(cached => cached || fetch(req).then(response => {
    const sameOrigin = new URL(req.url).origin === self.location.origin;
    if (sameOrigin || CDN_HOSTS.some(host => req.url.includes(host))) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
    }
    return response;
  })));
});

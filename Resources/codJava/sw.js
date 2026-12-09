const CACHE_NAME = 'atman-v6';

const STATIC_ASSETS = [
  './',
  './index.html',
  './orixas.html',
  './geometrias.html',
  './Resources/codStyle/stInicio.css',
  './Resources/codStyle/stOrixas.css',
  './Resources/codStyle/stGeometrias.css',
  './Resources/codJava/appInicio.js',
  './Resources/codJava/appOrixas.js',
  './Resources/codJava/appGeometrias.js',
  './Resources/arqvIMG/LogoCirc.png',
  './Resources/arqvIMG/ico192.png',
  './Resources/arqvIMG/ico512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Salva cada arquivo individualmente: se algum nome não existir, não cancela os demais
      await Promise.allSettled(
        STATIC_ASSETS.map((url) => cache.add(url).catch(() => null))
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  if (req.method !== 'GET' || url.hostname.includes('onesignal.com')) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req, { ignoreSearch: true });
        if (cached) return cached;

        if (req.mode === 'navigate') {
          const fallbackPage = await caches.match('./index.html');
          if (fallbackPage) return fallbackPage;
        }

        return new Response('Sem conexão no momento.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      })
  );
});
const CACHE_NAME = 'atman-v10';

const STATIC_ASSETS = [
  './',
  './index.html',
  './orixas.html',
  './fratBranca.html',
  './Resources/codStyle/stInicio.css',
  './Resources/codStyle/stOrixas.css',
  './Resources/codStyle/stFraternidade.css',
  './Resources/codJava/srcNarrador.js',
  './Resources/codJava/appInicio.js',
  './Resources/codJava/appOrixas.js',
  './Resources/codJava/appFraternidade.js',
  './Resources/codJson/previsoes.json',
  './Resources/codJson/profissionais.json',
  './Resources/arqvIMG/LogoCirc.png',
  './Resources/arqvIMG/ico192.png',
  './Resources/arqvIMG/ico512.png'
];

function normalizarUrlCache(requestUrl) {
  const url = new URL(requestUrl);
  url.searchParams.delete('t');
  return url.toString();
}

async function criarRespostaLimpa(response) {
  if (!response) return response;
  if (!response.redirected && response.status === 200) return response;

  const buffer = await response.arrayBuffer();
  const headers = new Headers();
  const contentType = response.headers.get('Content-Type');
  if (contentType) headers.set('Content-Type', contentType);

  return new Response(buffer, {
    status: 200,
    statusText: 'OK',
    headers
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        STATIC_ASSETS.map(async (url) => {
          try {
            const res = await fetch(url, { redirect: 'follow' });
            if (res && res.ok) {
              const cleanRes = await criarRespostaLimpa(res);
              await cache.put(url, cleanRes);
            }
          } catch (e) {}
        })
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

  if (
    req.method !== 'GET' ||
    url.hostname.includes('onesignal.com') ||
    url.hostname === 'www.gstatic.com'
  ) {
    return;
  }

  const cacheKey = normalizarUrlCache(req.url);

  event.respondWith(
    fetch(req)
      .then(async (res) => {
        if (res && (res.status === 200 || res.type === 'opaque')) {
          const clone = res.clone();
          const toStore = res.type === 'opaque' ? clone : await criarRespostaLimpa(clone);
          event.waitUntil(
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, toStore))
          );
        }
        return res;
      })
      .catch(async () => {
        if (req.mode === 'navigate') {
          const fallbackPage =
            (await caches.match(cacheKey)) ||
            (await caches.match('./index.html')) ||
            (await caches.match('./'));
          if (fallbackPage) return criarRespostaLimpa(fallbackPage);
        }

        const cached =
          (await caches.match(cacheKey)) ||
          (await caches.match(req, { ignoreSearch: true }));
        if (cached) {
          return cached.type === 'opaque' ? cached : criarRespostaLimpa(cached);
        }

        return new Response('Sem conexão no momento.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      })
  );
});

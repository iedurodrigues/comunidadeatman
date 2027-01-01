const CACHE_NAME = 'atman-v11';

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
  './Resources/codJson/piramSite/fraternidade.json',
  './Resources/codJson/piramSite/orixas.json',
  './Resources/arqvIMG/LogoCirc.png',
  './Resources/arqvIMG/ico192.png',
  './Resources/arqvIMG/ico512.png'
];

const ESTILOS_SCRIPTS_IMAGENS_EXT = /\.(css|js|mjs|png|jpe?g|webp|gif|svg|ico|woff2?)(\?.*)?$/i;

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

function ehAssetEstatico(request, url) {
  if (url.origin !== self.location.origin) return false;
  if (request.mode === 'navigate') return false;
  if (url.pathname.endsWith('.json')) return false;
  return ESTILOS_SCRIPTS_IMAGENS_EXT.test(url.pathname) || request.destination === 'image';
}

async function atualizarCacheEmSegundoPlano(request, cacheKey) {
  try {
    const res = await fetch(request);
    if (!res || (!res.ok && res.type !== 'opaque')) return;

    const clone = res.clone();
    const toStore = res.type === 'opaque' ? clone : await criarRespostaLimpa(clone);
    const cache = await caches.open(CACHE_NAME);
    await cache.put(cacheKey, toStore);
  } catch {
  }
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
          } catch {
          }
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

  if (ehAssetEstatico(req, url)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached =
          (await cache.match(cacheKey)) ||
          (await caches.match(req, { ignoreSearch: true }));

        if (cached) {
          event.waitUntil(atualizarCacheEmSegundoPlano(req, cacheKey));
          return cached.type === 'opaque' ? cached : criarRespostaLimpa(cached);
        }

        try {
          const res = await fetch(req);
          if (res && (res.ok || res.type === 'opaque')) {
            const clone = res.clone();
            const toStore = res.type === 'opaque' ? clone : await criarRespostaLimpa(clone);
            event.waitUntil(cache.put(cacheKey, toStore));
          }
          return res;
        } catch {
          return new Response('Sem conexão no momento.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        }
      })()
    );
    return;
  }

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
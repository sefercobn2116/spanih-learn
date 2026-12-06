const CACHE_NAME = 'espanol-b2-shell-v9';
const RUNTIME_NAME = 'espanol-b2-runtime-v1';

// App shell: cached once, served from cache on repeat visits (offline-first).
// supabase-config.js is intentionally NOT in the shell: it may be a local
// placeholder or missing, and the app degrades to localStorage without it.
const SHELL_URLS = [
  './',
  './index.html',
  './curriculum.js',
  './app.css',
  './manifest.webmanifest',
  './pwa-icon.svg'
];
const SHELL_SET = new Set(SHELL_URLS);

function isShellUrl(url) {
  const p = url.pathname;
  return SHELL_SET.has(p) || p === '/' || SHELL_SET.has('./' + p);
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Cache every shell asset independently: one 404 must not fail the
      // whole Service Worker installation (previous addAll was all-or-nothing).
      return Promise.allSettled(
        SHELL_URLS.map(url =>
          cache.add(url).catch(err => {
            console.warn('[sw] shell asset failed to cache:', url, err);
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    Promise.all([
      // Drop every old espanol-b2-* cache except the current shell + runtime.
      caches.keys().then(keys => Promise.all(
        keys.filter(key =>
          key.startsWith('espanol-b2-') && key !== CACHE_NAME && key !== RUNTIME_NAME
        ).map(key => caches.delete(key))
      )),
      self.registration.navigationPreload.enable(),
      self.clients.claim()
    ])
  );
});

// --- strategies ---

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok || response.type === 'opaque') {
      try { await cache.put(request, response.clone()); } catch (e) { /* quota */ }
    }
    return response;
  } catch (err) {
    if (request.mode === 'navigate') {
      const shell = await cache.match('./index.html');
      if (shell) return shell;
    }
    throw err;
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // 1. App shell: cache-first (instant, offline).
  if (isShellUrl(url)) {
    event.respondWith(cacheFirst(request, CACHE_NAME));
    return;
  }

  // 2. Navigations: network-first via navigation preload, shell fallback offline.
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const preloadResponse = await event.preloadResponse;
        if (preloadResponse && preloadResponse.ok) {
          return preloadResponse;
        }
        const networkResponse = await fetch(request);
        const cache = await caches.open(RUNTIME_NAME);
        cache.put(request, networkResponse.clone()).catch(() => {});
        return networkResponse;
      } catch (err) {
        const shell = await caches.open(CACHE_NAME).then(c => c.match('./index.html'));
        if (shell) return shell;
        throw err;
      }
    })());
    return;
  }

  // 3. Everything else (API, CDN scripts, images): stale-while-revalidate.
  event.respondWith((async () => {
    const cache = await caches.open(RUNTIME_NAME);
    const cached = await cache.match(request);
    const networkPromise = fetch(request).then(async response => {
      if (response.ok || response.type === 'opaque') {
        try { await cache.put(request, response.clone()); } catch (e) { /* quota */ }
      }
      return response;
    });
    return cached || networkPromise;
  })());
});

// Dev helper: `postMessage({ type: 'CLEAR_CACHE' })` from the page purges all caches.
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    event.waitUntil(
      caches.keys().then(keys => Promise.all(keys.map(key => caches.delete(key))))
        .then(() => event.source && event.source.postMessage({ type: 'CACHE_CLEARED' }))
    );
  }
});

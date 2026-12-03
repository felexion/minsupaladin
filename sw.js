/* MINSUPaladin Service Worker — offline asset caching.
 * Bump CACHE_VERSION whenever any precached file changes so clients pick up the update.
 */
const CACHE_VERSION = 'v2';
const CACHE_NAME = `minsupaladin-${CACHE_VERSION}`;

/* The app shell is cached as './' only. Do not add './index.html': many static
 * hosts (including `npx serve`) redirect it to '/', and browsers refuse to use
 * a cached redirect as the response to a page navigation. */
const PRECACHE_URLS = [
  './',
  './css/tokens.css',
  './css/layout.css',
  './css/components.css',
  './js/main.js',
  './js/state.js',
  './js/inkBridge.js',
  './js/mechanics/decreeAnalyzer.js',
  './js/mechanics/archivalBridge.js',
  './js/mechanics/sanctuaryMap.js',
  './narrative/main.ink',
  './narrative/era1_american.ink',
  './narrative/bridge_1938.ink',
  './narrative/era2_japanese.ink',
  './narrative/epilogue.ink',
  './data/dossiers.json',
  './assets/maps/mindanao.svg',
];

/* Third-party runtime dependencies cached on first use. */
const RUNTIME_HOSTS = ['unpkg.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('minsupaladin-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Page navigations: network first so updates show up, fall back to the cached shell offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() => caches.match('./'))
    );
    return;
  }

  // Same-origin assets: cache first, then network (and store the result).
  if (url.origin === self.location.origin) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Allow-listed CDN assets (inkjs): stale-while-revalidate.
  if (RUNTIME_HOSTS.includes(url.hostname)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(CACHE_NAME);
    cache.put(request, response.clone());
  }
  return response;
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached);
  return cached || network;
}

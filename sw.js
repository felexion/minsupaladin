/* MINSUPaladin Service Worker — offline asset caching.
 * Bump CACHE_VERSION whenever any precached file changes so clients pick up the update.
 */
const CACHE_VERSION = 'v9'; // v6 shipped with v0.3.0 and v0.3.1; v7 is 1.0.0-rc.1; v8 was briefly on main; v9 is 1.0.0
const CACHE_NAME = `minsupaladin-${CACHE_VERSION}`;

/* The app shell is cached as './' only. Do not add './index.html': many static
 * hosts (including `npx serve`) redirect it to '/', and browsers refuse to use
 * a cached redirect as the response to a page navigation. */
const PRECACHE_URLS = [
  './',
  './css/tokens.css',
  './css/layout.css',
  './css/components.css',
  './css/overworld.css',
  './js/vendor/ink-full.js',
  './js/main.js',
  './js/state.js',
  './js/inkBridge.js',
  './js/titleScreen.js',
  './js/gameMenu.js',
  './js/creditsRoll.js',
  './js/mechanics/decreeAnalyzer.js',
  './js/mechanics/archivalBridge.js',
  './js/mechanics/sanctuaryMap.js',
  './js/mechanics/archiveQuiz.js',
  './js/overworld/world.js',
  './js/overworld/maps.js',
  './js/overworld/scenes.js',
  './js/overworld/sprites.js',
  './js/overworld/effects.js',
  './js/audio/engine.js',
  './js/audio/blip.js',
  './js/audio/music.js',
  './js/audio/sfx.js',
  './assets/audio/sfx/choice_click.wav',
  './assets/audio/sfx/pop_up.wav',
  './assets/audio/sfx/walk.wav',
  // Music files are not precached: the browser plays either .ogg or .mp3, so
  // caching both would double the download. The one it plays is cached on first
  // play (cacheFirst below) and works offline after that.
  './narrative/main.ink',
  './narrative/era1_american.ink',
  './narrative/bridge_1938.ink',
  './narrative/era2_japanese.ink',
  './narrative/epilogue.ink',
  './data/dossiers.json',
  './assets/maps/mindanao.svg',
  // Written with a plain space (not %20) so the CI "file exists" check finds them.
  // The browser encodes the space itself, so the cache still matches the page requests.
  // (No apostrophes in comments inside this list: CI reads quoted text here as file paths.)
  './assets/logos/ICON_MINSU.svg',
  './assets/logos/ICON_MINSU_DARK MODE.svg',
  './assets/logos/TYPOG_MINSU_DARK MODE.svg',
  './assets/fonts/press-start-2p-latin.woff2',
  './assets/fonts/press-start-2p-latin-ext.woff2',
  './assets/fonts/pixelify-sans-latin-wght.woff2',
  './assets/fonts/pixelify-sans-latin-ext-wght.woff2',
];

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
  // Everything the game needs is same-origin; other requests pass through untouched.
  if (url.origin === self.location.origin) {
    event.respondWith(cacheFirst(request));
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

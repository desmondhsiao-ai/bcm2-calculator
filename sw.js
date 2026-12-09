// BCM2 Scientifictional Calculator — service worker, v2.
// Network first with a 3-second timeout, then the saved copy from cache.
// Same approach as BCM2 Xtra: the splash screen probes for the latest
// version, and this worker makes sure the probe means something — the old
// cache-first worker would have answered the probe from cache even offline.
const CACHE_NAME = 'bcm2-calc-v2';
const ASSETS = [
  './',
  './index.html',
  './splash.html',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png'
];
const FETCH_TIMEOUT_MS = 3000;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    )
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  var url = new URL(event.request.url);
  // Offline mode (?offline=1): serve the saved copy straight from cache,
  // ignoring the query string (the cached copy has no query).
  if (url.searchParams.get('offline') === '1') {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
        return cached || fetch(event.request);
      })
    );
    return;
  }
  // Otherwise: network first, 3-second timeout, then the cached copy.
  // When the network answers, refresh the cache with the fresh copy.
  event.respondWith(
    Promise.race([
      fetch(event.request).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          var updating = caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); });
          if (event.waitUntil) event.waitUntil(updating);
        }
        return res;
      }),
      new Promise(function (_, reject) {
        setTimeout(function () { reject(new Error('fetch timed out')); }, FETCH_TIMEOUT_MS);
      })
    ]).catch(function () {
      return caches.match(event.request).then(function (cached) {
        if (cached) return cached;
        throw new Error('offline and nothing cached');
      });
    })
  );
});

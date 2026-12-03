/* Sports Ticker service worker: cache the app shell only. ESPN is always network-only. */
var CACHE = 'sports-ticker-shell-v1';
var SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(SHELL);
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function isEspn(url) {
  return url.hostname === 'site.api.espn.com' ||
         url.hostname.indexOf('espn.com') !== -1 ||
         url.hostname.indexOf('espncdn.com') !== -1;
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  /* Never cache ESPN (or any other API host). Network only. */
  if (isEspn(url) || url.origin !== self.location.origin) {
    event.respondWith(fetch(req));
    return;
  }
  event.respondWith(caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (res) {
      return res;
    });
  }));
});

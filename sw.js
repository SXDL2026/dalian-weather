const CACHE = 'dalian-weather-v1';
const FILES = [
  '/dalian-weather/',
  '/dalian-weather/index.html',
  '/dalian-weather/manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

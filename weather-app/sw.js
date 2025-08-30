const CACHE_NAME = 'weather-static-v1';
const STATIC_ASSETS = [
  '/weather-app/',
  '/weather-app/index.html',
  '/weather-app/style.css',
  '/weather-app/app.js',
  '/weather-app/offline.html',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(names => Promise.all(
      names.map(name => name !== CACHE_NAME && caches.delete(name))
    ))
  );
});

self.addEventListener('fetch', (event) => {
  // Only intercept HTTP requests
  if (!event.request.url.startsWith('http')) return;

  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request).then(response => {
        return response || caches.match('/weather-app/offline.html');
      });
    })
  );
});

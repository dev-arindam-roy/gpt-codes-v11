const CACHE_NAME = 'cache-demo-v1';
const OFFLINE_URL = '/offline.html';

const ASSETS_TO_CACHE = [
  '/cache-demo/',
  '/cache-demo/index.html',
  '/cache-demo/offline.html',
  '/cache-demo/style.css',
  '/cache-demo/app.js',
];

// Install event
self.addEventListener('install', event => {
  console.log('[Service Worker] Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[Service Worker] Caching assets');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Activate event
self.addEventListener('activate', event => {
  console.log('[Service Worker] Activated');
  event.waitUntil(
    caches.keys().then(cacheNames =>
      Promise.all(
        cacheNames.map(name => {
          if (name !== CACHE_NAME) {
            console.log('[Service Worker] Deleting old cache:', name);
            return caches.delete(name);
          }
        })
      )
    )
  );
});

self.addEventListener('fetch', event => {
  // ⚠️ Ignore non-HTTP requests (e.g., chrome-extension://)
  if (!event.request.url.startsWith('http')) return;

  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then(res => {
        const resClone = res.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, resClone);  // ✅ This won't run for chrome-extension requests now
        });
        return res;
      })
      .catch(() => {
        return caches.match(event.request).then(cachedRes => {
          return cachedRes || caches.match(OFFLINE_URL);
        });
      })
  );
});


// Fetch event
// self.addEventListener('fetch', event => {
//   if (event.request.method !== 'GET') return;

//   event.respondWith(
//     fetch(event.request)
//       .then(response => {
//         // Clone response and cache it
//         const resClone = response.clone();
//         caches.open(CACHE_NAME).then(cache => {
//           cache.put(event.request, resClone);
//         });
//         return response;
//       })
//       .catch(() => {
//         // Try cache match
//         return caches.match(event.request).then(cachedRes => {
//           return cachedRes || caches.match(OFFLINE_URL);
//         });
//       })
//   );
// });

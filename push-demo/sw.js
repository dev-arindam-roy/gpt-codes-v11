self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installed');
  self.skipWaiting(); // Activate immediately
});

self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activated');
});

// Listen to push event (optional in this demo, since we simulate from front-end)
self.addEventListener('push', event => {
  const data = event.data?.text() || 'Default push message';
  event.waitUntil(
    self.registration.showNotification('Push Received', {
      body: data,
      icon: 'https://via.placeholder.com/100'
    })
  );
});

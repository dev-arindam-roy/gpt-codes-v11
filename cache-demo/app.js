// Register the service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then(reg => {
      console.log('Service Worker registered.', reg);
    });
  });
}

// Test fetch to simulate online/offline caching
document.getElementById('fetch-btn').addEventListener('click', async () => {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const data = await res.json();
    document.getElementById('output').textContent = JSON.stringify(data, null, 2);
  } catch (e) {
    document.getElementById('output').textContent = 'Failed to fetch data. Are you offline?';
  }
});

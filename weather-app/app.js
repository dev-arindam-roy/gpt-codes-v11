if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(() => {
    console.log('[SW] Registered');
  });
}

document.getElementById('get-weather').addEventListener('click', async () => {
  const output = document.getElementById('output');

  const apiUrl = 'https://api.open-meteo.com/v1/forecast?latitude=35&longitude=139&current_weather=true';

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.clone().json();
    output.textContent = JSON.stringify(data, null, 2);

    // Save to cache
    const cache = await caches.open('weather-cache');
    await cache.put(apiUrl, response);

    console.log('[Weather] Data cached');

  } catch (err) {
    console.warn('[Weather] Fetch failed, checking cache...', err.message);

    try {
      const cached = await caches.match(apiUrl);
      if (cached) {
        const cachedData = await cached.json();
        output.textContent = '[OFFLINE - CACHED]\n' + JSON.stringify(cachedData, null, 2);
      } else {
        output.textContent = 'Failed to fetch weather data and no cached data found.';
      }
    } catch (cacheError) {
      output.textContent = 'Error accessing cache.';
      console.error('[Weather] Cache Error:', cacheError);
    }
  }
});

// Check for service worker and push support
if ('serviceWorker' in navigator && 'PushManager' in window) {
  navigator.serviceWorker.register('sw.js').then(swReg => {
    console.log('Service Worker Registered', swReg);
    window.swRegistration = swReg;
  }).catch(error => {
    console.error('Service Worker Registration Failed:', error);
  });
} else {
  alert('Push messaging is not supported!');
}

document.getElementById('subscribe').addEventListener('click', () => {
  Notification.requestPermission().then(permission => {
    if (permission === 'granted') {
      console.log('Notification permission granted.');
      // Normally you'd call PushManager.subscribe() here
    } else {
      alert('You blocked notifications.');
    }
  });
});

document.getElementById('test-push').addEventListener('click', () => {
  if (window.swRegistration) {
    const timestamp = Date.now(); // unique tag

    window.swRegistration.showNotification("Hello from Push API!", {
      body: "This is a simulated push notification at " + new Date().toLocaleTimeString(),
      icon: "https://via.placeholder.com/100",
      // Remove tag or make it unique
      tag: "push-tag-" + timestamp
    });
  }
});


// document.getElementById('test-push').addEventListener('click', () => {
//   if (window.swRegistration) {
//     window.swRegistration.showNotification("Hello from Push API!", {
//       body: "This is a simulated push notification.",
//       icon: "https://via.placeholder.com/100",
//       tag: "push-tag-demo"
//     });
//   }
// });

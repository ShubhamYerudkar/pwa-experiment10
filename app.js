// Register the Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(reg => console.log('Service worker registered', reg)) // Successful registration
    .catch(err => console.log('Service worker not registered', err)); // Handle errors
}

// Function to register a Background Sync (for Offline Checkout)
const requestSync = () => {
  navigator.serviceWorker.ready.then(sw => {
    // This allows the browser to perform a 'Create' or 'Update' operation in the background
    return sw.sync.register('order-sync'); 
  });
};

// Function to request Push Notification permission
const configurePushSub = () => {
  Notification.requestPermission(result => {
    if (result !== 'granted') {
      console.log('No notification permission!');
    } else {
      // Logic to subscribe user to push server would go here
      console.log('Permission granted for notifications');
    }
  });
};
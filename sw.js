const staticCacheName = 'site-static-v1';
const assets = [
  '/',
  '/index.html',
  '/app.js',
  '/style.css',
  '/img/logo.png'
];

// Install Event: Create the initial cache (Ref: Create Operation [cite: 8, 9, 10])
self.addEventListener('install', evt => {
  evt.waitUntil(
    caches.open(staticCacheName).then(cache => {
      console.log('Caching shell assets'); // Ref: Example [cite: 30]
      return cache.addAll(assets);
    })
  );
});

// Fetch Event: The "Read" Operation (Ref: Read Operation [cite: 14, 15])
self.addEventListener('fetch', evt => {
  evt.respondWith(
    caches.match(evt.request).then(cacheRes => {
      // Return cache if available, otherwise fetch from network [cite: 17]
      return cacheRes || fetch(evt.request);
    })
  );
});

// Sync Event: Background "Create/Update" for E-commerce [cite: 19, 20]
self.addEventListener('sync', evt => {
  if (evt.tag === 'order-sync') {
    console.log('Syncing data...');
    // evt.waitUntil(sendDataToServer()); 
  }
});

// Push Event: Receiving Server Notifications
self.addEventListener('push', evt => {
  const options = {
    body: 'New Flash Sale! 50% off all items.',
    icon: '/img/logo.png',
    badge: '/img/badge.png'
  };
  evt.waitUntil(
    self.registration.showNotification('E-commerce Update', options)
  );
});
// Cleanup Service Worker for legacy domain (yatindosystem.net)
// Unregisters old cached SW and redirects open clients to siakad.yatindosystem.net
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => {
        clients.forEach((client) => {
          client.navigate('https://siakad.yatindosystem.net/');
        });
      })
  );
});

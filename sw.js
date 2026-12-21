const CACHE_NAME = 'anya-site-v4';
const urlsToCache = [
  '/11533/',
  '/11533/index.html',
  '/11533/css/style.css',
  '/11533/js/main.js',
  '/11533/manifest.json',
  '/11533/pages/about.html',
  '/11533/pages/quotes.html',
  '/11533/pages/memes.html',
  '/11533/pages/creativity.html',
  '/11533/pages/achievements.html',
  '/11533/pages/music.html',
  '/11533/pages/surprise.html',
  '/11533/pages/surprise-games.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

self.addEventListener('sync', event => {
  if (event.tag === 'anya-sync') {
    event.waitUntil(Promise.resolve());
  }
});

self.addEventListener('periodicsync', event => {
  if (event.tag === 'anya-periodic') {
    event.waitUntil(Promise.resolve());
  }
});

self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : { title: 'Аня', body: 'Новое сообщение' };
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: '/11533/images/icons-192.png',
      badge: '/11533/images/icons-192.png'
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow('/11533/index.html'));
});

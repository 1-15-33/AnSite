const CACHE_NAME = 'anya-site-v5';
const urlsToCache = [
  '/AnSite/',
  '/AnSite/index.html',
  '/AnSite/css/style.css',
  '/AnSite/js/main.js',
  '/AnSite/manifest.json',
  '/AnSite/pages/about.html',
  '/AnSite/pages/quotes.html',
  '/AnSite/pages/memes.html',
  '/AnSite/pages/creativity.html',
  '/AnSite/pages/achievements.html',
  '/AnSite/pages/music.html',
  '/AnSite/pages/surprise.html',
  '/AnSite/pages/surprise-games.html'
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
      icon: '/AnSite/images/icons-192.png',
      badge: '/AnSite/images/icons-192.png'
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow('/AnSite/index.html'));
});

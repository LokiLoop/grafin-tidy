/* Граф Аверин · Уютные дела — офлайн-кеш для PWA.
   В production-сборке scripts/build.mjs подставляет CACHE и ASSETS (хэшированные app/*). */
const CACHE = 'grafin-tidy-dev';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './game.js',
  './data.js',
  './icons.js',
  './rooms.js',
  './rooms-extra.js',
  './levels-extra.js',
  './bonuses.js',
  './newyear.js',
  './newyear-game.js',
  './kuzia-stories.js',
  './book.js',
  './book-pages.js',
  './book-quiz.js',
  './level-art.js',
  './manifest.webmanifest',
  './fonts/fonts.css',
  './assets/favicon.svg',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/cover.webp',
  './assets/av-averin.webp',
  './assets/case-1.webp',
  './assets/case-2.webp',
  './assets/case-3.webp',
  './assets/case-4.webp',
  './assets/case-5.webp'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS))
  );
});

// Новая версия ждёт подтверждения игрока (кнопка «Обновить» в тосте),
// чтобы не подменять ассеты под открытой партией.
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // API-эндпоинты Telegram Serverless всегда идут в сеть и не кэшируются.
  if (url.pathname.startsWith('/api/')) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});

/* Граф Аверин · Уютные дела — офлайн-кеш для PWA */
const CACHE = 'grafin-tidy-v29';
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
  './assets/case-5.webp',
  './assets/cards/card-art-card.webp',
  './assets/cards/card-averin-kuzia.webp',
  './assets/cards/card-averin.webp',
  './assets/cards/card-cabinet.webp',
  './assets/cards/card-dark.webp',
  './assets/cards/card-kuzia.webp',
  './assets/cards/card-magic.webp',
  './assets/cards/card-night.webp',
  './assets/cards/card-petersburg.webp',
  './assets/cards/card-tarot.webp',
  './assets/cards/card-tea.webp',
  './assets/cards/card-trap.webp',
  './assets/pinterest/art-book-tower.webp',
  './assets/pinterest/art-cat-man.webp',
  './assets/pinterest/art-cozy-desk.webp',
  './assets/pinterest/art-flower-book.webp',
  './assets/pinterest/art-red-coat.webp',
  './assets/pinterest/art-red-hair.webp',
  './assets/pinterest/art-white-cat-mage.webp',
  './assets/pinterest/art-white-dragon.webp',
  './fonts/CormorantGaramond-500-cyrillic.woff2',
  './fonts/CormorantGaramond-500-latin.woff2',
  './fonts/CormorantGaramond-500i-cyrillic.woff2',
  './fonts/CormorantGaramond-500i-latin.woff2',
  './fonts/CormorantGaramond-600-cyrillic.woff2',
  './fonts/CormorantGaramond-600-latin.woff2',
  './fonts/CormorantGaramond-600i-cyrillic.woff2',
  './fonts/CormorantGaramond-600i-latin.woff2',
  './fonts/CormorantGaramond-700-cyrillic.woff2',
  './fonts/CormorantGaramond-700-latin.woff2',
  './fonts/Manrope-400-cyrillic.woff2',
  './fonts/Manrope-400-latin.woff2',
  './fonts/Manrope-500-cyrillic.woff2',
  './fonts/Manrope-500-latin.woff2',
  './fonts/Manrope-600-cyrillic.woff2',
  './fonts/Manrope-600-latin.woff2',
  './fonts/Manrope-700-cyrillic.woff2',
  './fonts/Manrope-700-latin.woff2'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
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

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

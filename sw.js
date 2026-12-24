// Toont meteen de bewaarde versie en ververst die op de achtergrond:
// een wijziging is dus zichtbaar bij de tweede keer openen.
const CACHE = 'halve-minuut-1';
const BESTANDEN = ['./', 'style.css', 'woorden.js', 'app.js', 'manifest.webmanifest',
  'fonts/sofia-sans.woff2', 'fonts/sofia-xcond.woff2',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(BESTANDEN.map(b => new Request(b, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('halve-minuut-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const sleutel = request.mode === 'navigate' ? new URL('./', location).href : request.url;
  const vers = fetch(sleutel, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(sleutel, r.clone());
    return r;
  });
  e.waitUntil(vers.catch(() => {}));
  e.respondWith(caches.match(sleutel).then(bewaard => bewaard || vers));
});

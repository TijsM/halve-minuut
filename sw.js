// Alles komt uit de cache, dus het spel start altijd zonder internet. Bij het openen kijkt de
// service worker op de achtergrond of er iets gewijzigd is. Pas als álle bestanden binnen zijn
// wordt de cache vervangen, zodat oude en nieuwe bestanden nooit door elkaar lopen.
const CACHE = 'halve-minuut-3';
const BESTANDEN = ['./', 'style.css', 'woorden.js', 'dobbelsteen.js', 'app.js', 'manifest.webmanifest',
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

async function ververs() {
  const cache = await caches.open(CACHE);
  const vers = await Promise.all(BESTANDEN.map(b => fetch(b, { cache: 'no-cache' })));
  if (vers.some(r => !r.ok)) return;
  const anders = await Promise.all(vers.map(async (r, i) => {
    const oud = await cache.match(BESTANDEN[i]);
    if (!oud) return true;
    const [a, b] = (await Promise.all([oud.arrayBuffer(), r.clone().arrayBuffer()])).map(x => new Uint8Array(x));
    return a.length !== b.length || a.some((x, j) => x !== b[j]);
  }));
  if (!anders.includes(true)) return;
  await Promise.all(vers.map((r, i) => cache.put(BESTANDEN[i], r)));
  for (const c of await self.clients.matchAll()) c.postMessage('nieuwe-versie');
}

// Anders hergebruikt de browser bij 'Vernieuwen' soms een oud bestand uit zijn eigen geheugen.
function zonderTussencache(r) {
  const headers = new Headers(r.headers);
  headers.set('Cache-Control', 'no-store');
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers });
}

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const pagina = request.mode === 'navigate';
  if (pagina) e.waitUntil(ververs().catch(() => {}));
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(pagina ? './' : request, { ignoreSearch: true }))
    .then(r => r ? zonderTussencache(r) : fetch(request)));
});

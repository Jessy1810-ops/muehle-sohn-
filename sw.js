// Offline-Cache – "Netz zuerst": Es wird immer die neueste Version geladen,
// der Cache dient nur als Rückfall, wenn keine Verbindung besteht.
const CACHE = 'ms-app-v9';
const FILES = ['./','./index.html','./manifest.webmanifest','./icon.svg',
  './docs/Fluitex.pdf','./docs/Wellpappe.pdf','./docs/V-PER.pdf','./vendor/three.min.js'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(new Request(f, {cache:'reload'})).catch(() => {})))));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, {cache:'no-store'}).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});

// Einfacher Offline-Cache, damit die App beim Kunden auch ohne Netz läuft.
const CACHE = 'ms-app-v2';
const FILES = ['./','./index.html','./manifest.webmanifest','./icon.svg',
  './img/fluitex-cover.jpg','./img/fluitex-silo.jpg','./img/fluitex-anlage.jpg',
  './img/wellpappe-cover.jpg','./img/wellpappe-anlage.jpg','./img/wellpappe-detail.jpg','./img/vper-gewebe.jpg','./img/vper-titel.jpg',
  './docs/Fluitex.pdf','./docs/Wellpappe.pdf','./docs/V-PER.pdf'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));

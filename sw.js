// Offline-Cache: Dateien einzeln cachen, fehlende Dateien werden übersprungen.
const CACHE = 'ms-app-v3';
const FILES = ['./','./index.html','./manifest.webmanifest','./icon.svg',
  './docs/Fluitex.pdf','./docs/Wellpappe.pdf','./docs/V-PER.pdf'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c =>
  Promise.all(FILES.map(f => c.add(f).catch(() => {}))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));

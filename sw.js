// Flujo de Fondos · service worker: deja la app disponible sin conexión.
// Al publicar una versión nueva, subí el número de CACHE.
const CACHE = 'flujo-de-fondos-v6';
const ASSETS = [
  './', './index.html', './manifest.webmanifest', './vendor/jspdf.umd.min.js',
  './fonts/montserrat-400.woff2', './fonts/montserrat-500.woff2', './fonts/montserrat-600.woff2', './fonts/montserrat-700.woff2',
  './fonts/bodoni-500.woff2', './fonts/bodoni-600.woff2',
  './img/logo-blanco.png', './img/logo-terra.png', './img/monograma-blanco.png',
  './icons/icon-64.png', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => {
    const red = fetch(req, {cache: 'no-cache'}).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => hit);
    return hit || red;
  }));
});

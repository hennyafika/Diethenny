// Ambil versi terbaru dulu; pakai simpanan saat offline.
const CACHE = 'diethenny-v2';
const FILES = ['./', 'index.html', 'style.css', 'menu.js', 'gerak.js', 'gambar.js', 'app.js', 'font/rubik-latin-400-normal.woff2', 'font/rubik-latin-600-normal.woff2', 'font/rubik-latin-800-italic.woff2', 'manifest.webmanifest', 'icon.svg', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(e.request, c))); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || Response.error())));
});

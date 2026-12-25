const C = 'bitacora-v54';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './foto-180.png', './foto-192.png', './foto-512.png'];
self.addEventListener('install', e => {
  // cache:'reload' evita guardar una copia vieja del navegador
  e.waitUntil(caches.open(C).then(c => c.addAll(ASSETS.map(u => new Request(u, {cache:'reload'})))));
  self.skipWaiting();
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/sw.js')) return;
  // Abrir la app: siempre la última versión publicada; sin internet, la copia guardada
  const app = e.request.mode === 'navigate' && /\/(index\.html)?$/.test(u.pathname);
  const req = app ? './index.html?v=' + Date.now() : e.request, key = app ? './index.html' : e.request;
  e.respondWith(fetch(req, {cache:'no-store'}).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(key, cp)); }
    else if (app) return caches.match(key).then(old => old || r);
    return r;
  }).catch(() => caches.match(key).then(r => r || caches.match('./index.html'))));
});

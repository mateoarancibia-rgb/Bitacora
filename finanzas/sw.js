// Sube este número cada vez que cambies app.html u otro archivo de esta carpeta
const C = 'finanzas-v4';
const ARCHIVOS = ['./app.html', './manifest.webmanifest', './archivo-400.woff2', './archivo-600.woff2', './archivo-700.woff2', './archivo-800.woff2', './finanzas-180.png', './finanzas-192.png', './finanzas-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())); });
// Solo borra copias viejas de esta app: la Bitácora vive en el mismo sitio y tiene las suyas
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('finanzas-') === 0 && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || /\/(sw\.js|buzon\.json)$/.test(u.pathname)) return; // el buzón siempre va a la red
  if (e.request.mode === 'navigate') {
    // Abrir: la última versión publicada; si la señal es mala (3 s) o no hay internet, la copia guardada
    const copia = () => caches.match('./app.html');
    const red = fetch('./app.html?v=' + Date.now(), {cache: 'no-store'}).then(r => { if (!r.ok) throw 0; const cp = r.clone(); caches.open(C).then(c => c.put('./app.html', cp)); return r; });
    e.respondWith(new Promise(ok => {
      red.then(ok, () => copia().then(r => ok(r || new Response('Sin conexión. Ábrela una vez con internet.', {headers: {'content-type': 'text/plain; charset=utf-8'}}))));
      setTimeout(() => copia().then(r => { if (r) ok(r); }), 3000);
    }));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(x => { if (x.ok) { const cp = x.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return x; })));
});

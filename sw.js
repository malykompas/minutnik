/* Service worker – dzięki niemu aplikacja działa bez internetu.
   WAŻNE przy każdej aktualizacji: zmień numer WERSJA (np. v1 → v2),
   wtedy telefony pobiorą nowe pliki. */
const WERSJA = 'minutnik-v1';
const PLIKI = [
  './', 'index.html', 'style.css', 'app.js', 'manifest.webmanifest',
  'ikony/icon-192.png', 'ikony/icon-512.png', 'ikony/icon-maskable-192.png', 'ikony/icon-maskable-512.png',
  'ikony/apple-touch-icon.png', 'ikony/favicon-32.png',
  'czcionki/lora-latin.woff2', 'czcionki/lora-latin-ext.woff2',
  'czcionki/poppins-400-latin.woff2', 'czcionki/poppins-400-latin-ext.woff2',
  'czcionki/poppins-500-latin.woff2', 'czcionki/poppins-500-latin-ext.woff2',
  'czcionki/poppins-600-latin.woff2', 'czcionki/poppins-600-latin-ext.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(WERSJA).then(c => c.addAll(PLIKI)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== WERSJA).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Najpierw pliki zapisane w telefonie (szybko i offline), a internet tylko dla rzeczy spoza listy.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(WERSJA).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => req.mode === 'navigate' ? caches.match('index.html') : Response.error());
    })
  );
});

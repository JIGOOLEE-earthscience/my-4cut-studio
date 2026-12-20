// MY 4CUT STUDIO — minimal service worker
// Network-first for the app shell, so code updates on GitHub Pages show up immediately,
// with a cached copy as fallback if the venue Wi-Fi drops briefly.
// download.html and Supabase requests are never cached here.
const CACHE = 'my4cut-v17';
const SHELL = ['./', './index.html', './config.js', './manifest.json', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  const isAppShell = req.method === 'GET' && (
    url.origin === location.origin ||
    /(cdn\.tailwindcss\.com|unpkg\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com)$/.test(url.hostname)
  );
  if (!isAppShell || url.pathname.endsWith('/download.html')) return;

  e.respondWith(
    fetch(req)
      .then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || Response.error()))
  );
});

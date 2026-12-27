/* PoultryGuard Pro: κέλυφος εφαρμογής για λειτουργία χωρίς δίκτυο. Τα /api/ μένουν στο δίκτυο. */
const CACHE = 'poultryguard-shell-v3';
const SHELL = ['./', './index.html', './engine.js', './breeds.json', './hosting.json'];
const REMOTE = [
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/react@18/umd/react.production.min.js',
  'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js',
  'https://unpkg.com/@babel/standalone/babel.min.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL);
    for (const url of REMOTE) {
      try { await cache.add(url); } catch (e) {}
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin && url.pathname.startsWith('/api/')) return;
  event.respondWith((async () => {
    try {
      const fresh = await fetch(req);
      const copy = fresh.clone();
      caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
      return fresh;
    } catch (e) {
      const cached = await caches.match(req);
      if (cached) return cached;
      if (req.mode === 'navigate') {
        const shell = await caches.match('./');
        if (shell) return shell;
      }
      throw e;
    }
  })());
});

const CACHE = 'poultryguard-pro-v2.10';
const SHELL = ['./', './index.html', './manifest.json', './icon.svg', './hosting.json'];

// Προ-αποθήκευση και των αρχείων JS/CSS που δηλώνει το index.html, ώστε η επαναφόρτωση
// χωρίς σύνδεση να ανοίγει κανονικά την εφαρμογή (πριν έμενε λευκή οθόνη).
async function precache() {
  const cache = await caches.open(CACHE);
  await cache.addAll(SHELL);
  try {
    const res = await fetch('./index.html', { cache: 'no-store' });
    if (!res.ok) return;
    const html = await res.text();
    const assets = [];
    const re = /(?:src|href)="(\.\/assets\/[^"]+)"/g;
    let m;
    while ((m = re.exec(html))) if (!assets.includes(m[1])) assets.push(m[1]);
    await Promise.all(assets.map((a) => cache.add(a).catch(() => {})));
  } catch {}
}

self.addEventListener('install', (e) => {
  e.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.hostname.includes('textdb.dev')) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => {
        if (r) return r;
        // Μόνο για πλοήγηση επιστρέφουμε το index.html· για JS/CSS ποτέ (αλλιώς σφάλμα MIME και λευκή οθόνη).
        if (e.request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      }))
  );
});

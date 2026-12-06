/* POS Sales Agent — minimal service worker (static demo site).
   Cache-first for the app shell; if the network and the cache both miss,
   show a short offline message. No push handling here — this demo page
   sends no real push notifications. */
const CACHE = 'pos-agent-v1';
const ASSETS = [
  './',
  'index.html',
  'styles.css',
  'manifest.webmanifest',
  'icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response && response.ok && new URL(event.request.url).origin === self.location.origin) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }).catch(() => {
      if (event.request.mode === 'navigate') {
        return new Response(
          '<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><title>POS Sales Agent</title></head>' +
          '<body style="font-family:sans-serif;padding:40px 20px;text-align:center">' +
          '<h1>오프라인 상태입니다</h1><p>인터넷에 연결되면 POS Sales Agent가 다시 열립니다.</p>' +
          '<p>Offline — reconnect to open POS Sales Agent.</p></body></html>',
          { headers: { 'Content-Type': 'text/html; charset=UTF-8' } }
        );
      }
      return new Response('', { status: 504 });
    })
  );
});

/* Duolexia — service worker
   Cache shell lokal + aset font Google agar bisa dibuka offline
   setelah sekali dipakai dengan koneksi. */

const CACHE = 'duolexia-v50';
const RUNTIME = 'duolexia-runtime-v50';

const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './img/avatar-1.png',
  './img/avatar-2.png',
  './img/avatar-3.png',
  './img/avatar-4.png',
  './img/avatar-5.png',
  './img/avatar-6.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './img/kit/dee-lambai.png',
  './img/kit/dee-baca.png',
  './img/kit/dee-kaget.png',
  './img/kit/dee-senang.png',
  './img/kit/star.png',
  './img/kit/cloud.png',
  './img/kit/tree.png',
  './img/kit/grass.png',
  './img/level/level-1.webp',
  './img/level/level-2.webp',
  './img/level/level-3.webp',
  './img/level/level-4.webp',
  './img/level/level-5.webp',
  './img/level/level-6.webp',
  './img/soal/meja.png',
  './img/soal/bola.png',
  './img/soal/kucing.png',
  './img/soal/ikan.png',
  './img/soal/buku.png',
  './img/soal/makan.png',
  './img/soal/sapi.png',
  './img/soal/sepeda.png',
  './correct.mp3',
  './EasyReadingPRO.ttf',
  './EasyReadingPROItalic.ttf'
];

const CDN_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'tessdata.projectnaptha.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(
        ASSETS.map((url) =>
          fetch(url, { cache: 'reload' })
            .then((response) => {
              if (!response || response.status !== 200) return null;
              return cache.put(url, response);
            })
            .catch(() => null)
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE && key !== RUNTIME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch (err) {
    return;
  }

  // Font Google: cache-first supaya tampilan tetap utuh offline.
  if (CDN_HOSTS.indexOf(url.hostname) !== -1) {
    event.respondWith(
      caches.open(RUNTIME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && (response.ok || response.type === 'opaque')) {
            cache.put(request, response.clone());
          }
          return response;
        } catch (err) {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Halaman: network-first agar pembaruan langsung terlihat.
  // no-store memaksa lewati cache HTTP browser supaya HTML lama
  // tidak terus dipakai setelah aplikasi diperbarui.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request, { cache: 'no-store' }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Aset lokal: cache-first.
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (!response || response.status !== 200 || response.type === 'opaque') return response;
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
        return response;
      });
    }).catch(() => caches.match('./index.html'))
  );
});

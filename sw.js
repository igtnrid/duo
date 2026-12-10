/* Duolexia — service worker
   Cache shell lokal + aset font Google agar bisa dibuka offline
   setelah sekali dipakai dengan koneksi. */

const CACHE = 'duolexia-v54';
const RUNTIME = 'duolexia-runtime-v54';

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
  './audio/voice/buka-level.mp3',
  './audio/voice/intro-1.mp3',
  './audio/voice/intro-2.mp3',
  './audio/voice/intro-3.mp3',
  './audio/voice/intro-4.mp3',
  './audio/voice/intro-5.mp3',
  './audio/voice/intro-6.mp3',
  './audio/voice/kata-bola.mp3',
  './audio/voice/kata-mata.mp3',
  './audio/voice/kata-meja.mp3',
  './audio/voice/peta.mp3',
  './audio/voice/q-DB01.mp3',
  './audio/voice/q-DB02.mp3',
  './audio/voice/q-DB03.mp3',
  './audio/voice/q-DB04.mp3',
  './audio/voice/q-DB05.mp3',
  './audio/voice/q-DM01.mp3',
  './audio/voice/q-DM02.mp3',
  './audio/voice/q-DM03.mp3',
  './audio/voice/q-DM04.mp3',
  './audio/voice/q-DM05.mp3',
  './audio/voice/q-KS01.mp3',
  './audio/voice/q-KS02.mp3',
  './audio/voice/q-KS03.mp3',
  './audio/voice/q-KS04.mp3',
  './audio/voice/q-KS05.mp3',
  './audio/voice/q-LK01.mp3',
  './audio/voice/q-LK02.mp3',
  './audio/voice/q-LK03.mp3',
  './audio/voice/q-LK04.mp3',
  './audio/voice/q-LK05.mp3',
  './audio/voice/q-PC01.mp3',
  './audio/voice/q-PC02.mp3',
  './audio/voice/q-PC03.mp3',
  './audio/voice/q-PC04.mp3',
  './audio/voice/q-PC05.mp3',
  './audio/voice/q-PH01.mp3',
  './audio/voice/q-PH02.mp3',
  './audio/voice/q-PH03.mp3',
  './audio/voice/q-PH04.mp3',
  './audio/voice/q-PH05.mp3',
  './audio/voice/salah.mp3',
  './audio/voice/welcome.mp3',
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

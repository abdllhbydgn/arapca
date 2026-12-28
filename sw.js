// Arapça Öğren — Service Worker
// Siteyi bir kez (internetteyken) açtıktan sonra tüm portal ve veriler internetsiz de çalışır.
// İçerik güncellendiğinde CACHE_NAME sürümünü artırın; tarayıcı eski önbelleği silip yenisini indirir.
const CACHE_NAME = 'arapca-ogren-v102';
const APP_SHELL = [
  './',
  './index.html',
  './assets/app.css?v=102',
  './assets/tr-config.js?v=80',
  './assets/app.js?v=102',
  './assets/logo.png',
  './assets/legal.js?v=87',
  './assets/logo-ayn.png',
  './assets/alt-nscs-t-acik.png',
  './assets/alt-nscs-t-koyu.png',
  './assets/alt-nscs-beyaz.png',
  './assets/alt-nscs-siyah.png',
  './assets/alt-nscs-nsiyah.png',
  './assets/portal-logo-seffaf.png',
  './assets/nscs-logo-beyaz.png',
  './data/dict.js?v=80',
  './data/content.js?v=80',
  './data/ortak.js?v=80',
  './data/verbs.js?v=80',
  './assets/fb-config.js?v=80',
  './assets/members.js?v=93',
  './assets/i18n.js?v=102',
  './manifest.json',
  './icon-192.png',
  './icon-192-seffaf.png',
  './icon-512-seffaf.png',
  './favicon.png',
  './favicon-32.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME && k.indexOf('masri-tts') !== 0).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

// Sayfa ve veriler: önce ağ, her seferinde sunucuya sorulur (no-cache) — güncellemeler beklemeden gelir.
// Ses dosyaları: adları içeriklerine göre olduğu için önce önbellek (hızlı ve internetsiz).
// Pages and data: network first, always revalidated (no-cache). Audio clips: cache first (content-addressed names).
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !isFont) return;
  if (sameOrigin && /\.mp4$/.test(url.pathname)) return; // video: tarayıcı kendisi (aralıklı istek) yüklesin
  const put = (res) => {
    if (res && (res.ok || res.type === 'opaque')) {
      const copy = res.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
    }
    return res;
  };
  if (sameOrigin && /\/audio\/[^/]+\.mp3$/.test(url.pathname)) {
    event.respondWith(caches.match(req).then((hit) => hit || fetch(req).then(put)));
    return;
  }
  // Sürüm numaralı (?v=N) dosyalar ve yazı tipleri: önce önbellek (anında açılır; yeni sürümde adres değiştiği için güncel kalır)
  if (isFont || (sameOrigin && /[?&]v=\d+/.test(url.search))) {
    event.respondWith(caches.match(req).then((hit) => hit || fetch(req).then(put)));
    return;
  }
  event.respondWith(
    fetch(sameOrigin ? new Request(req, { cache: 'no-cache' }) : req)
      .then(put)
      .catch(() => caches.match(req, { ignoreSearch: !sameOrigin }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});

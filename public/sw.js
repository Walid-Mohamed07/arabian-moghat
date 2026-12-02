// ============================================================================
// ARABIAN MOGHAT (العربية للمغات) — PROGRESSIVE WEB APP SERVICE WORKER
// Enables standalone home-screen installation and fast asset caching
// ============================================================================

const CACHE_NAME = 'arabian-moghat-pwa-v1';
const PRECACHE_ASSETS = [
  '/',
  '/shop',
  '/images/brand/logo-icon.jpg',
  '/images/brand/zafran-moghat.jpg',
  '/images/brand/herbs-73.jpg',
  '/images/brand/seeds-25.jpg',
  '/images/brand/tea-99.jpg',
  '/images/brand/store-interior.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.url.includes('/api/')) return;

  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

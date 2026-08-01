const CACHE_NAME = 'spectrachromatix-v1-sovereign';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/css/global.css',
  '/projects/resin_yield_diagnostics/index.html',
  '/projects/resin_yield_diagnostics/js/app.js',
  '/projects/resin_yield_diagnostics/js/engine.js',
  '/projects/reactor_pid_simulation/index.html',
  '/projects/reactor_pid_simulation/js/app.js',
  '/projects/thermic_fluid_vs_steam/index.html',
  '/projects/thermic_fluid_vs_steam/js/app.js',
  '/projects/thermic_fluid_vs_steam/js/engine.js',
  '/projects/viscosity_blending/index.html',
  '/projects/viscosity_blending/js/app.js',
  '/projects/viscosity_blending/js/engine.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      }));
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

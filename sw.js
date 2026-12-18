/* Graal Reader Service Worker (graal-reader-v1.0.1-b11-58180892, v1.0.1) */
const SHELL_CACHE = "graal-reader-v1.0.1-b11-58180892";
const PACKS_CACHE = "graal-packs-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./app.min.css",
  "./app.min.js",
  "./manifest.webmanifest",
  "./packs/c036504ae96.pak",
  "./fonts/cormorant-garamond-cyrillic.woff2",
  "./fonts/cormorant-garamond-italic-cyrillic.woff2",
  "./fonts/cormorant-garamond-italic-latin.woff2",
  "./fonts/cormorant-garamond-latin.woff2",
  "./fonts/inter-cyrillic.woff2",
  "./fonts/inter-latin.woff2",
  "./fonts/literata-cyrillic.woff2",
  "./fonts/literata-italic-cyrillic.woff2",
  "./fonts/literata-italic-latin.woff2",
  "./fonts/literata-latin.woff2"
];
const VALID_PACK_PATHS = new Set(["./packs/c036504ae96.pak", "./packs/p025f6ef317.pak", "./packs/p045a5d60b8.pak", "./packs/p0aa99eafcf.pak", "./packs/p0b9d3067c3.pak", "./packs/p0e2c22ce5f.pak", "./packs/p0e58a71fce.pak", "./packs/p0f92b6e166.pak", "./packs/p133a2aeda4.pak", "./packs/p1a71b8741e.pak", "./packs/p1c994b1bda.pak", "./packs/p2198e95ced.pak", "./packs/p221964c485.pak", "./packs/p28cd30e549.pak", "./packs/p2a8405bc2e.pak", "./packs/p2a8d92ab07.pak", "./packs/p2ccf8b112f.pak", "./packs/p333e6a0d07.pak", "./packs/p40d72bbccf.pak", "./packs/p44caab2805.pak", "./packs/p455a21ee95.pak", "./packs/p4b8d068442.pak", "./packs/p5225f22a31.pak", "./packs/p5bc93a0ae4.pak", "./packs/p5edbf1dfe2.pak", "./packs/p5efe0d314b.pak", "./packs/p62062168be.pak", "./packs/p64ebec67c2.pak", "./packs/p66bd4650fb.pak", "./packs/p6977305b4a.pak", "./packs/p6ee4536653.pak", "./packs/p785d83c173.pak", "./packs/p788f497a02.pak", "./packs/p7ef8976640.pak", "./packs/p7f8ecd5332.pak", "./packs/p8a2e5866c9.pak", "./packs/p8a4860ccd2.pak", "./packs/p8fe665d77b.pak", "./packs/p90c49572d9.pak", "./packs/p978fbce46a.pak", "./packs/p97a28c8fd2.pak", "./packs/p9b759b4780.pak", "./packs/p9dab6587e0.pak", "./packs/pa0728a58bb.pak", "./packs/pa270ce6649.pak", "./packs/pa92f43d2e3.pak", "./packs/paca31a354f.pak", "./packs/pad0ff1faaf.pak", "./packs/paee8e1a78d.pak", "./packs/pb5e40a1fc4.pak", "./packs/pb8050b8b5f.pak", "./packs/pb9a6ada9d9.pak", "./packs/pbafded1695.pak", "./packs/pbcdf3ed2cf.pak", "./packs/pbf40e1bd48.pak", "./packs/pc3214de38d.pak", "./packs/pc7a898ec22.pak", "./packs/pcbfdf1819a.pak", "./packs/pd0153d8560.pak", "./packs/pd03d2d2bd9.pak", "./packs/pd3a9b8fb9f.pak", "./packs/pd55dd001d5.pak", "./packs/pdb654dfa05.pak", "./packs/pdd6b617374.pak", "./packs/pebe8d09654.pak", "./packs/ped551fd1a9.pak", "./packs/pf01025a0d4.pak", "./packs/pf0742db9a0.pak", "./packs/pf381de0454.pak", "./packs/pfa97e55f9f.pak", "./packs/pfbd7f75f1d.pak", "./packs/pfff87dbfb4.pak"].map(p => new URL(p, self.location.href).pathname));
const SHELL_ASSET_PATHS = new Set(CORE_ASSETS.map(p => new URL(p, self.location.href).pathname));

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(cache => Promise.all(
      CORE_ASSETS.map(asset => cache.add(new Request(asset, { cache: 'reload' })))
    )).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(k => k !== SHELL_CACHE && k !== PACKS_CACHE).map(k => caches.delete(k))
    );
    try {
      const packsCache = await caches.open(PACKS_CACHE);
      const cachedReqs = await packsCache.keys();
      await Promise.all(
        cachedReqs
          .filter(req => !VALID_PACK_PATHS.has(new URL(req.url).pathname))
          .map(req => packsCache.delete(req))
      );
    } catch (_e) { /* ignore cache prune error */ }
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isPack = VALID_PACK_PATHS.has(url.pathname) || url.pathname.includes('/packs/');
  const targetCache = isPack ? PACKS_CACHE : SHELL_CACHE;
  const isNavigation = req.mode === 'navigate'
    || req.destination === 'document'
    || url.pathname.endsWith('/index.html')
    || url.pathname.endsWith('/');
  if (isNavigation) {
    // Network-first for HTML shell so a fresh export (with new pack salt/names)
    // never stays pinned to an older cached index.html; offline falls back to cache.
    event.respondWith(
      fetch(req, { cache: 'no-cache' }).then(resp => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(SHELL_CACHE).then(cache => cache.put(req, clone)).catch(() => {});
        }
        return resp;
      }).catch(() => caches.match(req).then(cached => cached || caches.match('./index.html')))
    );
    return;
  }
  if (isPack) {
    event.respondWith(
      caches.open(PACKS_CACHE).then(cache => cache.match(req)).then(cached => {
        if (cached) return cached;
        return fetch(req).then(resp => {
          if (resp && resp.ok && VALID_PACK_PATHS.has(url.pathname)) {
            const clone = resp.clone();
            caches.open(PACKS_CACHE).then(cache => cache.put(req, clone)).catch(() => {});
          }
          return resp;
        });
      })
    );
    return;
  }
  const isShellCore = SHELL_ASSET_PATHS.has(url.pathname)
    && (url.pathname.endsWith('/app.min.js') || url.pathname.endsWith('/app.min.css'));
  if (isShellCore) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' }).then(resp => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(SHELL_CACHE).then(cache => cache.put(req, clone)).catch(() => {});
        }
        return resp;
      }).catch(() => caches.match(req))
    );
    return;
  }
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(resp => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(targetCache).then(cache => cache.put(req, clone)).catch(() => {});
        }
        return resp;
      });
    })
  );
});

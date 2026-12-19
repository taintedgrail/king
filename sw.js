/* Graal Reader Service Worker (graal-reader-v1.0.1-b12-6b9cf7c4a1, v1.0.1 build 12, sig 6b9cf7c4a1) */
const SHELL_CACHE = "graal-reader-v1.0.1-b12-6b9cf7c4a1";
const PACKS_CACHE = "graal-packs-v1";
const BUILD_SIG = "6b9cf7c4a1";
const BUILD_VERSION = "1.0.1";
const BUILD_NUMBER = 12;
const REQUIRED_CORE_ASSETS = [
  "./index.html",
  "./app.min.css",
  "./app.min.js",
  "./manifest.webmanifest",
  "./packs/cbf5644507518.pak"
];
const OPTIONAL_CORE_ASSETS = [
  "./",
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
const CORE_ASSETS = [
  "./index.html",
  "./app.min.css",
  "./app.min.js",
  "./manifest.webmanifest",
  "./packs/cbf5644507518.pak",
  "./",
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
const VALID_PACK_PATHS = new Set(["./packs/cbf5644507518.pak", "./packs/p00fd1ff1d5db.pak", "./packs/p0550867ef6c0.pak", "./packs/p06e013c856ce.pak", "./packs/p0bd7ab08ad45.pak", "./packs/p0d03874d2c8f.pak", "./packs/p12441ecadaec.pak", "./packs/p1283eab9c973.pak", "./packs/p13d794475122.pak", "./packs/p18167ad4b752.pak", "./packs/p1cc3f24f6049.pak", "./packs/p1e2cf1e5165c.pak", "./packs/p221a808fedae.pak", "./packs/p298dd241144d.pak", "./packs/p2a007f0c4c83.pak", "./packs/p35fe30d95b6e.pak", "./packs/p3a0f72e0211e.pak", "./packs/p3e182b29526e.pak", "./packs/p414c7fa39e7a.pak", "./packs/p45a77bef327c.pak", "./packs/p47528f3f38c5.pak", "./packs/p478d7076fff3.pak", "./packs/p48b397a660b3.pak", "./packs/p492bccfd6625.pak", "./packs/p495804f5bbec.pak", "./packs/p4a3ee9493fdc.pak", "./packs/p4bcbd5b8f4d9.pak", "./packs/p5201712078d1.pak", "./packs/p5329da43a830.pak", "./packs/p5467e63183f9.pak", "./packs/p5e0802389b8e.pak", "./packs/p62b7e3dc1c63.pak", "./packs/p6b541c9a36f8.pak", "./packs/p70b783fcf8da.pak", "./packs/p763215e8f08f.pak", "./packs/p76f64b83c3bb.pak", "./packs/p77f5d37e2bd2.pak", "./packs/p7af2c27f3082.pak", "./packs/p83061134a87c.pak", "./packs/p85cf9b7bb50c.pak", "./packs/p8f400f443be4.pak", "./packs/p96ce270a7217.pak", "./packs/p9a3e0c3cf5a6.pak", "./packs/p9c5b72574040.pak", "./packs/pa34604834160.pak", "./packs/pa455916bc5a2.pak", "./packs/pa4ab027b0869.pak", "./packs/pa8b864cba319.pak", "./packs/pabc9b559be7b.pak", "./packs/pac90ea2938fc.pak", "./packs/pb19b0c7723a1.pak", "./packs/pc134276d21ce.pak", "./packs/pc21aa8097aad.pak", "./packs/pc7d026f0db40.pak", "./packs/pc8f684f9327d.pak", "./packs/pc92d5cca2566.pak", "./packs/pcd861cbea2a0.pak", "./packs/pcee486ee8d6d.pak", "./packs/pd176e53df6f1.pak", "./packs/pd7c7cba7071b.pak", "./packs/pd97762ad108f.pak", "./packs/pdce2a3c34154.pak", "./packs/pdd8ca919bd1f.pak", "./packs/pdfbd2ccd6ce4.pak", "./packs/pe0168f6e8371.pak", "./packs/pe14479ad6c7f.pak", "./packs/pedc4230fa9f9.pak", "./packs/pf3292bea8707.pak", "./packs/pf36e4eecfd27.pak", "./packs/pf53384173813.pak", "./packs/pfa528547bc39.pak", "./packs/pfd1254c53c19.pak"].map(p => new URL(p, self.location.href).pathname));
const SHELL_ASSET_PATHS = new Set(CORE_ASSETS.map(p => new URL(p, self.location.href).pathname));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await Promise.all(
      REQUIRED_CORE_ASSETS.map(asset => cache.add(new Request(asset, { cache: 'reload' })))
    );
    // Optional assets (root alias & fonts): reuse already-cached font or fetch without failing install.
    await Promise.allSettled(
      OPTIONAL_CORE_ASSETS.map(async asset => {
        if (asset.includes('/fonts/')) {
          const existing = await caches.match(asset);
          if (existing) {
            await cache.put(asset, existing.clone());
            return;
          }
        }
        const resp = await fetch(new Request(asset, { cache: 'reload' }));
        if (resp && resp.ok) await cache.put(asset, resp);
      })
    );
    await self.skipWaiting();
  })());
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
    try {
      const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of clients) {
        client.postMessage({
          type: 'SW_ACTIVATED',
          buildSig: BUILD_SIG,
          version: BUILD_VERSION,
          build: BUILD_NUMBER,
        });
      }
    } catch (_e) { /* ignore client broadcast error */ }
  })());
});

self.addEventListener('message', event => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (data.type === 'GET_BUILD_INFO') {
    const payload = {
      type: 'BUILD_INFO',
      buildSig: BUILD_SIG,
      version: BUILD_VERSION,
      build: BUILD_NUMBER,
    };
    if (event.ports && event.ports[0]) {
      event.ports[0].postMessage(payload);
    } else if (event.source && typeof event.source.postMessage === 'function') {
      event.source.postMessage(payload);
    }
  }
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Never serve stale version.json from cache — used for live update checks.
  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }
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

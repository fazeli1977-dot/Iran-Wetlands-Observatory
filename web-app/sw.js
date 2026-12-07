/* Iran Wetlands Observatory (IWO) — Field-Visit Offline Service Worker (iwo-field-v1-043759e0fb7b) */
const CORE_CACHE = "iwo-field-v1-043759e0fb7b";
const MEDIA_CACHE = 'iwo-field-media-v1';
const EXTERNAL_CACHE = 'iwo-external-runtime-v1';
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/data-phase3-ramsar-DwVuk2AC.js",
  "./assets/data-phase5-biodiversity-DieyZYeK.js",
  "./assets/data-phase8-diagnostics-CI836AqN.js",
  "./assets/data-spatial-monitoring-D18BI0ZL.js",
  "./assets/index-BZ6Cz3O3.css",
  "./assets/index-PV_qQs5c.js",
  "./assets/maplibre-vendor-BzHvU7Mt.js",
  "./assets/maplibre-vendor-MGNviBeR.css",
  "./assets/react-vendor-B0Bpp3mp.js",
  "./data/biodiversity_catalog.json",
  "./data/gis/iran_ramsar_points_16_no_polygon.geojson",
  "./data/gis/iran_ramsar_points_28.geojson",
  "./data/gis/iran_ramsar_polygons_12.geojson",
  "./data/gis/iran_ramsar_polygons_12_web.geojson",
  "./data/gis/neighboring_transboundary_context_8.geojson",
  "./data/gis/phase4_gis_manifest.json",
  "./data/phase4_gis_catalog.json",
  "./data/phase7_monitoring_baseline.json",
  "./data/phase7_monitoring_verification_report.json",
  "./data/phase8_ai_quantitative_baseline.json",
  "./data/phase8_verification_report.json",
  "./data/phase9_qa_audit_report.json",
  "./data/ramsar_sites_28_bilingual_db.json",
  "./data/studies_catalog.json",
  "./icons/favicon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key.startsWith('iwo-field-v1-') && key !== CORE_CACHE) {
            return caches.delete(key);
          }
          return Promise.resolve(false);
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // 1. SPA Navigation: Network-first with offline index.html fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CORE_CACHE).then((c) => c.put('./index.html', clone));
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  // 2. Same-origin core assets, GeoJSON, RIS PDFs, static maps & Sentinel-2 previews
  if (url.origin === self.location.origin) {
    const isImmutableChunk = url.pathname.includes('/assets/') && (url.pathname.endsWith('.js') || url.pathname.endsWith('.css'));
    if (isImmutableChunk) {
      event.respondWith(
        caches.match(req).then((cached) => cached || fetch(req).then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CORE_CACHE).then((c) => c.put(req, clone));
          }
          return res;
        }))
      );
      return;
    }

    // Stale-While-Revalidate for local maps, PDFs, photos & satellite previews
    event.respondWith(
      caches.match(req).then((cached) => {
        const netFetch = fetch(req)
          .then((res) => {
            if (res.ok) {
              const clone = res.clone();
              caches.open(MEDIA_CACHE).then((c) => c.put(req, clone));
            }
            return res;
          })
          .catch(() => cached);
        return cached || netFetch;
      })
    );
    return;
  }

  // 3. External map tiles & scientific APIs: Network-first with cached field fallback
  if (url.protocol === 'https:') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok || res.type === 'opaque') {
            const clone = res.clone();
            caches.open(EXTERNAL_CACHE).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
  }
});

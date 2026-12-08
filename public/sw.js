/* DankeDonkey: funcionamiento sin conexión.
 * - Archivos estáticos de Next y fuentes: primero la copia guardada.
 * - Páginas (y sus datos de navegación): primero la red; sin red, la última copia guardada.
 * - /api/* nunca se guarda: la IA y la voz de Azure necesitan conexión.
 * Subí VERSION cuando cambie la lógica de este archivo. */
const VERSION = "dd-v1";
const STATIC = `${VERSION}-static`;
const PAGES = `${VERSION}-pages`;
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.add("/")).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

const cacheable = (res) => res && res.ok && !res.redirected && (res.type === "basic" || res.type === "cors");

async function cacheFirst(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (cacheable(res) || res.type === "opaque") cache.put(req, res.clone()).catch(() => {});
  return res;
}

async function networkFirst(req) {
  const cache = await caches.open(PAGES);
  try {
    const res = await fetch(req);
    if (cacheable(res)) cache.put(req, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    const hit = await cache.match(req);
    if (hit) return hit;
    if (req.mode === "navigate") {
      const home = await cache.match("/");
      if (home) return home;
    }
    throw err;
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (FONT_HOSTS.includes(url.hostname)) return void e.respondWith(cacheFirst(req, STATIC));
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname === "/sw.js") return;
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) return void e.respondWith(cacheFirst(req, STATIC));
  e.respondWith(networkFirst(req));
});

// Precarga: la página pide guardar rutas (y los archivos que usan) para tenerlas sin conexión.
self.addEventListener("message", (e) => {
  if (!e.data || e.data.type !== "warm" || !Array.isArray(e.data.urls)) return;
  e.waitUntil(
    (async () => {
      const pages = await caches.open(PAGES);
      const statics = await caches.open(STATIC);
      for (const path of e.data.urls.slice(0, 40)) {
        try {
          const res = await fetch(path, { credentials: "same-origin" });
          if (!cacheable(res)) continue;
          const html = await res.clone().text();
          await pages.put(path, res);
          const assets = new Set(html.match(/\/_next\/static\/[^"'\\\s)<>]+\.(?:js|css)/g) ?? []);
          for (const a of assets) {
            if (await statics.match(a)) continue;
            try {
              const r = await fetch(a);
              if (cacheable(r)) await statics.put(a, r);
            } catch {}
          }
        } catch {}
      }
    })(),
  );
});

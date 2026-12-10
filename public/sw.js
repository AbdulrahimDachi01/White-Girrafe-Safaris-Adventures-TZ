// White Giraffe service worker: offline shell, fast repeat visits, safe updates.
const VERSION = "wg-pwa-v1";
const SHELL = ["/", "/index.html", "/manifest.webmanifest", "/assets/logo.png",
  "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function put(req, res) {
  if (res && res.ok) caches.open(VERSION).then((c) => c.put(req, res.clone()));
  return res;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  // pages: the newest version when online, the saved app when offline
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then((res) => put(req, res)).catch(() => caches.match("/index.html"))
    );
    return;
  }

  // hashed build files and photos never change: serve from cache first
  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => put(req, res)))
    );
    return;
  }

  // everything else: show the saved copy at once, refresh it in the background
  event.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => put(req, res)).catch(() => hit);
      return hit || net;
    })
  );
});

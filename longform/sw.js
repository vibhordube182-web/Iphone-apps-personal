// Offline shell. One versioned cache holds every file of a build, installed atomically, so the app can never run a
// mix of old and new files. YouTube's API, thumbnails and player are cross-origin and go straight to the network.
const CACHE = "longform-v1";
const FILES = ["./", "index.html", "style.css?v=1", "app.js", "manifest.webmanifest", "icon-192.png", "icon-touch.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request).catch(() => c.match("index.html"))));
});

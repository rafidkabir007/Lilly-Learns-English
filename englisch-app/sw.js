// Hält die App ohne Internet lauffähig: Alles kommt zuerst aus dem Speicher des Handys.
// Mit Internet wird im Hintergrund die neueste Fassung nachgeladen.
const CACHE = "englisch-app-v1";
const CORE = ["./", "index.html", "style.css", "app.js", "content.js", "audio-map.js",
  "precache.json", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = url.origin + url.pathname;
    const cached = await cache.match(key);
    const fresh = fetch(req).then((res) => {
      if (res && res.ok) cache.put(key, res.clone());
      return res;
    }).catch(() => null);
    if (cached) {
      event.waitUntil(fresh);
      return cached;
    }
    const res = await fresh;
    if (res) return res;
    if (req.mode === "navigate") {
      const page = await cache.match(new URL("./", self.location.href).href);
      if (page) return page;
    }
    return Response.error();
  })());
});

const CACHE_NAME = "running-comeback-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png?v=1",
  "./icons/icon-512.png?v=1",
  "./icons/apple-touch-icon.png?v=1"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(ASSETS.map((url) => new Request(url, { cache: "reload" })))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key.startsWith("running-comeback-"))
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL("./", self.location).pathname)) return;
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      // Look up ONLY this app's own cache, so another app's cache (e.g. the root
      // Core-morning SW capturing first visits across its wider scope) cannot shadow us.
      const lookup = event.request.mode === "navigate"
        ? cache.match("./index.html")
        : cache.match(event.request, { ignoreSearch: true });
      return lookup.then((cached) => {
        if (cached) return cached;
        return fetch(event.request)
          .then((response) => {
            if (!response || response.status !== 200 || response.type !== "basic") {
              return response;
            }
            const clone = response.clone();
            cache.put(event.request, clone);
            return response;
          })
          .catch(() => cache.match("./index.html"));
      });
    })
  );
});

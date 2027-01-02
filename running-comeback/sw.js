const CACHE_NAME = "running-comeback-v5";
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

  // Never intercept or cache cross-origin requests — api.github.com (Private GitHub Sync)
  // and anything else outside this app go straight to the network untouched.
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL("./", self.location).pathname)) return;

  // Page loads: network-first so a new index.html is picked up on the next reload;
  // offline falls back to the cached app shell.
  if (event.request.mode === "navigate") {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        fetch(event.request, { cache: "no-store" })
          .then((response) => {
            if (response && response.status === 200 && response.type === "basic") {
              cache.put("./index.html", response.clone());
            }
            return response;
          })
          .catch(() =>
            cache.match("./index.html").then((cached) => cached || Response.error())
          )
      )
    );
    return;
  }

  // Same-origin static assets: stale-while-revalidate inside this app's own cache.
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      // Look up ONLY this app's own cache, so another app's cache (e.g. the root
      // Core-morning SW capturing first visits across its wider scope) cannot shadow us.
      const lookup = cache.match(event.request, { ignoreSearch: true });
      const network = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            cache.put(event.request, response.clone());
          }
          return response;
        })
        .catch(() => null);
      return lookup.then((cached) => {
        if (cached) return cached;
        return network.then(
          (fresh) => fresh || cache.match("./index.html").then((shell) => shell || Response.error())
        );
      });
    })
  );
});

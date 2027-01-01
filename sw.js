const CACHE_NAME = "core-morning-v5";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png?v=3",
  "./icons/icon-512.png?v=3",
  "./icons/apple-touch-icon.png?v=3"
];

// Only handle Core morning's own root files. Sibling apps live in subfolders
// (once-home/, meds/, ...) and are owned by their own service workers.
const SCOPE_PATH = new URL("./", self.location.href).pathname;

function isOwnAsset(url) {
  if (url.origin !== self.location.origin) return false;
  if (!url.pathname.startsWith(SCOPE_PATH)) return false;
  const rel = url.pathname.slice(SCOPE_PATH.length);
  return (
    rel === "" ||
    rel === "index.html" ||
    rel === "manifest.json" ||
    rel === "sw.js" ||
    rel.startsWith("icons/")
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key.startsWith("core-morning-"))
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (!isOwnAsset(url)) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response;
          }
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});

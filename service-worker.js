const CACHE_NAME = "cristal-app-v1";
const urlsToCache = [
  "login.html",
  "avaliacao-cristal.html",
  "historico.html",
  "detalhes.html",
  "logo.png",
  "manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
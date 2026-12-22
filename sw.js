const CACHE_NAME = "jinrixiaoji-v5";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./apple.html",
  "./heytea.html",
  "./retro.html",
  "./bear.html",
  "./crayon.html",
  "./manifest-apple.json",
  "./manifest-heytea.json",
  "./manifest-retro.json",
  "./manifest-bear.webmanifest",
  "./manifest-crayon.webmanifest",
  "./css/base.css",
  "./css/theme-apple.css",
  "./css/theme-heytea.css",
  "./css/theme-retro.css",
  "./css/theme-bear.css",
  "./css/theme-crayon.css",
  "./js/config.js",
  "./js/demo-data.js",
  "./js/storage.js",
  "./js/ics.js",
  "./js/audio.js",
  "./js/charts.js",
  "./js/app.js",
  "./assets/stickers/heytea-pencil-check.png",
  "./assets/stickers/heytea-dirty-solo.png",
  "./assets/stickers/heytea-milktea.png",
  "./assets/stickers/heytea-notebook.png",
  "./assets/stickers/retro-pudding.png",
  "./assets/stickers/retro-jam.png",
  "./assets/stickers/retro-ribbon.png",
  "./assets/stickers/retro-stamp.png",
  "./assets/stickers/bear-hero.png",
  "./assets/stickers/bear-icon.png",
  "./assets/stickers/crayon-hero.png",
  "./assets/stickers/crayon-icon.png",
  "./assets/stickers/demo-food-brunch.jpg",
  "./assets/icons/icon-apple-192.png",
  "./assets/icons/icon-heytea-192.png",
  "./assets/icons/icon-retro-192.png",
  "./assets/icons/icon-bear-180.png",
  "./assets/icons/icon-bear-192.png",
  "./assets/icons/icon-bear-512.png",
  "./assets/icons/icon-crayon-180.png",
  "./assets/icons/icon-crayon-192.png",
  "./assets/icons/icon-crayon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS.map(url => new Request(url, { cache: "reload" })))).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => /^jinrixiaoji-v\d+$/.test(k) && k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { cacheName: CACHE_NAME, ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return resp;
      }).catch(() => caches.match("./apple.html"));
    })
  );
});

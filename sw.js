// تخزين ملفات الصفحة لتعمل دون إنترنت (المواقيت تُحسب على الجهاز)
const CACHE = "sakina-v7";
const FILES = ["./", "index.html", "adhan.min.js", "astronomy.browser.min.js", "manifest.json", "icon-192.png", "icon-512.png", "markazi.ttf", "calligraphy.ttf", "leaflet/leaflet.js", "leaflet/leaflet.css"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.origin === location.origin ) {
    // الشبكة أولًا، والنسخة المخزنة عند انقطاع الإنترنت
    e.respondWith(
      fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
        .catch(() => caches.match(e.request))
    );
  }
});

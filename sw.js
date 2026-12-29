// Сначала сеть, чтобы новые уроки приходили сразу; без интернета открывается сохранённая копия.
const CACHE = "my-c1";
const FILES = ["./", "index.html", "app.js", "lessons.js", "content.js", "days1.js", "days2.js", "more1.js", "more2.js", "family1.js", "family2.js", "stress.js", "blocks1.js", "blocks2.js", "phrasal.js", "bookwords.js", "say1.js", "say2.js", "say3.js", "read1.js", "prep1.js", "listen1.js", "speak1.js", "gram1.js", "gram2.js", "examples.js", "manifest.webmanifest", "icon-180.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

// Horse Hunt offline support.
// After the first visit, the game is saved on the phone so it opens again
// with weak or no signal. Change VERSION whenever photos, fonts or the
// files in vendor/ are replaced, so phones fetch the new copies.
const VERSION = "v2";
const CACHE = "horsehunt-" + VERSION;

// Needed to play at all. If any of these fail to download, the save is retried on the next visit.
const CORE = [
  "index.html",
  "config.js",
  "vendor/jsQR.js",
  "vendor/supabase.js",
  "fonts/alfa-slab-one-latin-400-normal.woff2",
  "fonts/inter-latin-400-normal.woff2",
  "fonts/inter-latin-500-normal.woff2",
  "fonts/inter-latin-600-normal.woff2",
  "fonts/inter-latin-700-normal.woff2"
];
// Saved one by one, so a single failed photo does not stop the rest.
const PHOTOS = ["hey-you", "bean", "booger", "chico", "chewbacca", "luna", "oak", "juliet", "night-rider",
  "bojack", "bill", "ghost-zapper", "cow", "veno"].map((n) => "horses/" + n + ".jpg");

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      cache.addAll(CORE).then(() =>
        Promise.all(PHOTOS.map((p) => cache.add(p).catch(() => null)))
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("horsehunt-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function timeout(ms) {
  return new Promise((resolve) => setTimeout(() => resolve(null), ms));
}

// Fresh copy if the network answers quickly, otherwise the saved copy.
async function networkFirst(request, key) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(key);
  // "no-store" skips the browser's own short-term cache, so an updated page or
  // settings file is picked up on the very next visit with signal.
  const live = fetch(request.url, { cache: "no-store", credentials: "same-origin" }).then((res) => {
    if (res && res.ok) cache.put(key, res.clone());
    return res;
  }).catch(() => null);
  if (!saved) return (await live) || Response.error();
  const quick = await Promise.race([live, timeout(3500)]);
  return quick && quick.ok ? quick : saved;
}

// Saved copy if there is one, otherwise fetch and save.
async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(request, { ignoreSearch: true });
  if (saved) return saved;
  const res = await fetch(request);
  if (res && res.ok) cache.put(request, res.clone());
  return res;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;            // the database is never cached
  if (!url.pathname.startsWith(new URL("./", self.location).pathname)) return;
  if (url.pathname.endsWith("organizer.html")) return;         // the organizer page is always live

  const scope = new URL("./", self.location).pathname;
  const rel = url.pathname.slice(scope.length);
  if (request.mode === "navigate" || rel === "" || rel === "index.html") {
    event.respondWith(networkFirst(request, new URL("index.html", self.location).href));
  } else if (rel === "config.js") {
    event.respondWith(networkFirst(request, new URL("config.js", self.location).href));
  } else {
    event.respondWith(cacheFirst(request));
  }
});

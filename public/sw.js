// Shows offline.html when a page cannot load because there is no connection.
// Nothing else is stored: people may share a phone, so names and applications stay off it.
// Change the number when offline.html or its logo changes.
const CACHE = "offline-1";
const PAGE = "/offline.html";
const LOGO = "/icons/app-192.png";

self.addEventListener("install", (event) => {
  const files = [PAGE, LOGO].map(
    (url) => new Request(url, { cache: "reload" }),
  );
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(files)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const old = (await caches.keys()).filter((name) => name !== CACHE);
      await Promise.all(old.map((name) => caches.delete(name)));
      // Lets a page start loading without waiting for this file to start.
      await self.registration.navigationPreload?.enable();
      await self.clients.claim();
    })(),
  );
});

const openPage = async (event) => {
  try {
    return (await event.preloadResponse) || (await fetch(event.request));
  } catch {
    return (await caches.match(PAGE)) || Response.error();
  }
};

const openLogo = async (request) => {
  try {
    return await fetch(request);
  } catch {
    return (await caches.match(LOGO)) || Response.error();
  }
};

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  if (request.mode === "navigate") event.respondWith(openPage(event));
  else if (request.url === self.location.origin + LOGO)
    event.respondWith(openLogo(request));
});

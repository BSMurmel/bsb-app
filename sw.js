/* Lets the app start without reception. The build fills in the capital names. */
const SHELL = "bsb-shell-28fb63e113d3";
const FILES = ["./","assets/MapView-DvLqZMaM.js","assets/barlow-latin-400-normal-szvvFNgt.woff2","assets/barlow-latin-600-normal-DFH1XzM5.woff2","assets/emblem-DoA7Al7I.webp","assets/index-BNjzn32c.js","assets/index-CKclScEP.css","assets/logo-CE6IxMrz.webp","assets/region.worker-CTKEvx0U.js","assets/roads-Dn7inemr.webp","assets/saira-latin-600-normal-BC-GgC5C.woff2","assets/service-worker-CnSABHHw.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","manifest.webmanifest","maplibre-gl-worker.mjs","region/manifest.json","traffic/roadworks.json"];
const ENTRY = "assets/index-BNjzn32c.js";
const REGION = "bsb-region";
const REGION_FILES = new Set(["roads-v4-2026-12-29.bin","places-v4-2026-12-29.bin","pois-v5-2026-12-29.bin","houses-0-v4-2026-12-29.bin","houses-1-v4-2026-12-29.bin","houses-2-v4-2026-12-29.bin","houses-3-v4-2026-12-29.bin","houses-4-v4-2026-12-29.bin","houses-5-v4-2026-12-29.bin","houses-6-v4-2026-12-29.bin","houses-7-v4-2026-12-29.bin","houses-8-v4-2026-12-29.bin","houses-9-v4-2026-12-29.bin","houses-10-v4-2026-12-29.bin","houses-11-v4-2026-12-29.bin","houses-12-v4-2026-12-29.bin","houses-13-v4-2026-12-29.bin","houses-14-v4-2026-12-29.bin","houses-15-v4-2026-12-29.bin","houses-16-v4-2026-12-29.bin","houses-17-v4-2026-12-29.bin","houses-18-v4-2026-12-29.bin","houses-19-v4-2026-12-29.bin","houses-20-v4-2026-12-29.bin","houses-21-v4-2026-12-29.bin","houses-22-v4-2026-12-29.bin","houses-23-v4-2026-12-29.bin","houses-24-v4-2026-12-29.bin","houses-25-v4-2026-12-29.bin","houses-26-v4-2026-12-29.bin","houses-27-v4-2026-12-29.bin","houses-28-v4-2026-12-29.bin","houses-29-v4-2026-12-29.bin","houses-30-v4-2026-12-29.bin","houses-31-v4-2026-12-29.bin","houses-32-v4-2026-12-29.bin","houses-33-v4-2026-12-29.bin","houses-34-v4-2026-12-29.bin","houses-35-v4-2026-12-29.bin","houses-36-v4-2026-12-29.bin","houses-37-v4-2026-12-29.bin","houses-38-v4-2026-12-29.bin","houses-39-v4-2026-12-29.bin","houses-40-v4-2026-12-29.bin","houses-41-v4-2026-12-29.bin","houses-42-v4-2026-12-29.bin","houses-43-v4-2026-12-29.bin","houses-44-v4-2026-12-29.bin","houses-45-v4-2026-12-29.bin","houses-46-v4-2026-12-29.bin","houses-47-v4-2026-12-29.bin","houses-48-v4-2026-12-29.bin","houses-49-v4-2026-12-29.bin","houses-50-v4-2026-12-29.bin","houses-51-v4-2026-12-29.bin","houses-52-v4-2026-12-29.bin","houses-53-v4-2026-12-29.bin","houses-54-v4-2026-12-29.bin","houses-55-v4-2026-12-29.bin","houses-56-v4-2026-12-29.bin","houses-57-v4-2026-12-29.bin","houses-58-v4-2026-12-29.bin","houses-59-v4-2026-12-29.bin","houses-60-v4-2026-12-29.bin","houses-61-v4-2026-12-29.bin","houses-62-v4-2026-12-29.bin","houses-63-v4-2026-12-29.bin","houses-64-v4-2026-12-29.bin","houses-65-v4-2026-12-29.bin","houses-66-v4-2026-12-29.bin","houses-67-v4-2026-12-29.bin","houses-68-v4-2026-12-29.bin","houses-69-v4-2026-12-29.bin","houses-70-v4-2026-12-29.bin","houses-71-v4-2026-12-29.bin","houses-72-v4-2026-12-29.bin","houses-73-v4-2026-12-29.bin","houses-74-v4-2026-12-29.bin","houses-75-v4-2026-12-29.bin","houses-76-v4-2026-12-29.bin","houses-77-v4-2026-12-29.bin","houses-78-v4-2026-12-29.bin","houses-79-v4-2026-12-29.bin","houses-80-v4-2026-12-29.bin","houses-81-v4-2026-12-29.bin","houses-82-v4-2026-12-29.bin","houses-83-v4-2026-12-29.bin","houses-84-v4-2026-12-29.bin","houses-85-v4-2026-12-29.bin","houses-86-v4-2026-12-29.bin","houses-87-v4-2026-12-29.bin","houses-88-v4-2026-12-29.bin","houses-89-v4-2026-12-29.bin","houses-90-v4-2026-12-29.bin","houses-91-v4-2026-12-29.bin","houses-92-v4-2026-12-29.bin","houses-93-v4-2026-12-29.bin","houses-94-v4-2026-12-29.bin","houses-95-v4-2026-12-29.bin","houses-96-v4-2026-12-29.bin","houses-97-v4-2026-12-29.bin","houses-98-v4-2026-12-29.bin","houses-99-v4-2026-12-29.bin","houses-100-v4-2026-12-29.bin","houses-101-v4-2026-12-29.bin","houses-102-v4-2026-12-29.bin","houses-103-v4-2026-12-29.bin","houses-104-v4-2026-12-29.bin","houses-105-v4-2026-12-29.bin","houses-106-v4-2026-12-29.bin","houses-107-v4-2026-12-29.bin","houses-108-v4-2026-12-29.bin","houses-109-v4-2026-12-29.bin","houses-110-v4-2026-12-29.bin","houses-111-v4-2026-12-29.bin","houses-112-v4-2026-12-29.bin","houses-113-v4-2026-12-29.bin","houses-114-v4-2026-12-29.bin","houses-115-v4-2026-12-29.bin","houses-116-v4-2026-12-29.bin","houses-117-v4-2026-12-29.bin","houses-118-v4-2026-12-29.bin","houses-119-v4-2026-12-29.bin","houses-120-v4-2026-12-29.bin","houses-121-v4-2026-12-29.bin","houses-122-v4-2026-12-29.bin","houses-123-v4-2026-12-29.bin","houses-124-v4-2026-12-29.bin","houses-125-v4-2026-12-29.bin","houses-126-v4-2026-12-29.bin","houses-127-v4-2026-12-29.bin"]);
const MAP = "bsb-map";
const MAP_ORIGIN = "https://tiles.openfreemap.org";
/** Map tiles that were seen, roughly 30 to 60 MB. The oldest make room. */
const MAX_MAP_FILES = 1200;
const TRAFFIC_WAIT_MS = 5000;

/** The files do not depend on who asks. Servers name request headers in "Vary" all the same. */
const SAME = { ignoreSearch: true, ignoreVary: true };

const address = (file) => new URL(file, self.registration.scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    await cache.addAll(FILES.map((file) => new Request(address(file), { cache: "reload" })));
    // Right after an upload the server may still hand out the old page. It must not be kept with the new files.
    if (!(await (await cache.match(address("./"))).text()).includes(ENTRY)) {
      await caches.delete(SHELL);
      throw new Error("The page is older than its files.");
    }
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith("bsb-shell-") && name !== SHELL) await caches.delete(name);
    const region = await caches.open(REGION);
    for (const request of await region.keys()) if (!REGION_FILES.has(new URL(request.url).pathname.split("/").at(-1))) await region.delete(request);
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => { if (event.data === "activate") void self.skipWaiting(); });

/** From the cache, else from the network and then kept. A full device keeps working without. */
async function kept(event, name, limit) {
  const cache = await caches.open(name);
  const known = await cache.match(event.request, { ignoreVary: true });
  if (known) return known;
  const response = await fetch(event.request);
  if (response.status === 200) {
    const copy = response.clone();
    event.waitUntil(cache.put(event.request, copy).then(() => limit && makeRoom(cache, limit)).catch(() => {}));
  }
  return response;
}
let added = 0;
async function makeRoom(cache, limit) {
  if (++added % 50 !== 1) return;
  const keys = await cache.keys();
  for (const request of keys.slice(0, Math.max(0, keys.length - limit))) await cache.delete(request);
}

/** The newest answer, else the last one. */
async function fresh(request, name, wait) {
  const cache = await caches.open(name);
  try {
    const response = await fetch(request, wait ? { signal: AbortSignal.timeout(wait) } : {});
    if (response.ok) await cache.put(request, response.clone()).catch(() => {});
    return response;
  } catch (error) {
    const known = await cache.match(request, { ignoreVary: true });
    if (known) return known;
    throw error;
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET") return;
  if (url.origin === MAP_ORIGIN) return event.respondWith(url.pathname === "/planet" ? fresh(request, MAP) : kept(event, MAP, MAX_MAP_FILES));
  if (!request.url.startsWith(self.registration.scope)) return;
  const file = request.url.slice(self.registration.scope.length).split(/[?#]/)[0];
  if (file.startsWith("region/") && file.endsWith(".bin")) {
    // The page itself keeps what it asks for like this.
    if (request.cache !== "reload") event.respondWith(kept(event, REGION));
  } else if (file.startsWith("traffic/")) event.respondWith(fresh(request, SHELL, TRAFFIC_WAIT_MS));
  else event.respondWith(caches.open(SHELL).then(async (cache) => (await cache.match(request.mode === "navigate" ? address("./") : request, SAME)) ?? fetch(request)));
});

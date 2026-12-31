/* Lets the app start without reception. The build fills in the capital names. */
const SHELL = "bsb-shell-227e4de9b137";
const FILES = ["./","assets/MapView-DcDmv9zY.js","assets/accident-spots-DmPSaF9L.js","assets/barlow-latin-400-normal-szvvFNgt.woff2","assets/barlow-latin-600-normal-DFH1XzM5.woff2","assets/emblem-Bj_dYzX8.webp","assets/index-BoGDMi5y.js","assets/index-CVBDU1N6.css","assets/logo-CE6IxMrz.webp","assets/motorcycle-bans-CGxkhfe-.js","assets/region.worker-BCozA9SP.js","assets/roads-Dn7inemr.webp","assets/saira-latin-600-normal-BC-GgC5C.woff2","assets/service-worker-BGGOpxpc.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","manifest.webmanifest","maplibre-gl-worker.mjs","region/manifest.json","traffic/motorways.json","traffic/roadworks.json"];
const ENTRY = "assets/index-BoGDMi5y.js";
const REGION = "bsb-region";
const VOICES = ["female-v3.bin","male-v3.bin"];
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
    const list = await (await (await caches.open(SHELL)).match(address("region/manifest.json"))).text();
    const current = new Set([...VOICES, ...(list.match(/[\w-]+\.bin/g) ?? [])]);
    const region = await caches.open(REGION);
    for (const request of await region.keys()) if (!current.has(new URL(request.url).pathname.split("/").at(-1))) await region.delete(request);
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
  if (/^(region|voices)\/.*\.bin$/.test(file)) {
    // The page itself keeps what it asks for like this.
    if (request.cache !== "reload") event.respondWith(kept(event, REGION));
  } else if (file.startsWith("traffic/")) event.respondWith(fresh(request, SHELL, TRAFFIC_WAIT_MS));
  else event.respondWith(caches.open(SHELL).then(async (cache) => (await cache.match(request.mode === "navigate" ? address("./") : request, SAME)) ?? fetch(request)));
});

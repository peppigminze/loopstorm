// LOOPSTORM Service Worker – App-Shell offline. Same-Origin: Netzwerk zuerst, Cache als Rückfall.
const CACHE = 'loopstorm-v1';
const ASSETS = [
  "./",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/icon.svg",
  "./index.html",
  "./manifest.webmanifest",
  "./src/data/achievements.json",
  "./src/data/bosses.json",
  "./src/data/classes.json",
  "./src/data/enemies.json",
  "./src/data/events.json",
  "./src/data/items.json",
  "./src/data/missions.json",
  "./src/data/perks.json",
  "./src/data/skills.json",
  "./src/data/zones.json",
  "./src/index.html",
  "./src/logic/bot.js",
  "./src/logic/content.js",
  "./src/logic/loot.js",
  "./src/logic/missions.js",
  "./src/logic/progress.js",
  "./src/logic/rng.js",
  "./src/logic/run.js",
  "./src/logic/save.js",
  "./src/logic/stats.js",
  "./src/main.js",
  "./src/pm-kit.js",
  "./src/style.css",
  "./src/tests/bench.js",
  "./src/tests/dbg.js",
  "./src/tests/diag.js",
  "./src/tests/load.js",
  "./src/tests/m1.test.js",
  "./src/tests/m2.test.js",
  "./src/tests/m4.test.js",
  "./src/tests/run-tests.js",
  "./src/tests/sim.js",
  "./src/tools/bundle.js",
  "./src/ui/audio.js",
  "./src/ui/fx.js",
  "./src/ui/input.js",
  "./src/ui/pmbar.js",
  "./src/ui/render.js",
  "./src/ui/screens.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(ASSETS.map((a) => c.add(a).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('loopstorm-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))));
});

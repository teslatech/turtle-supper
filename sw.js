// Offline support. The page itself is fetched network-first, so updates show up on the next launch
// when online; with no connection the cached copy is used. Icons and fonts are served cache-first.
const CACHE = 'turtle-supper-v8';
const MODERN = ['Ton', 'Nan', 'Shaa', 'Pei', 'Chun', 'Hatsu', ...['Pin', 'Sou', 'Man'].flatMap(s => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => s + n))].map(n => `./tiles/modern/${n}.svg`);
const PICS = ["red_apple", "banana", "grapes", "watermelon", "lemon", "cherries", "strawberry", "pineapple", "carrot", "turtle", "rabbit_face", "frog", "tropical_fish", "butterfly", "elephant", "owl", "pig_face", "octopus", "automobile", "bicycle", "rocket", "sailboat", "airplane", "locomotive", "bus", "helicopter", "kick_scooter", "rainbow", "cloud", "cloud_with_rain", "wind_face", "gem_stone", "crown", "glowing_star"].map(n => `./tiles/pics/${n}.svg`);
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', ...MODERN, ...PICS];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting() });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim() });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const page = req.mode === 'navigate' || /\/(index\.html)?$/.test(new URL(req.url).pathname);
  e.respondWith(caches.open(CACHE).then(async c => {
    const put = r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r };
    if (page) {
      const net = fetch(req, { cache: 'no-cache' }).then(put);
      const timeout = new Promise(res => setTimeout(res, 4000));
      try { const r = await Promise.race([net, timeout]); if (r) return r } catch {}
      return (await c.match(req, { ignoreSearch: true })) || (await c.match('./index.html')) || net;
    }
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(put).catch(() => hit);
    return hit || net;
  }));
});

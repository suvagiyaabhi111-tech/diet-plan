/* Offline support: keeps the app, fonts and food pictures on the phone. Bump CACHE when files change. */
const CACHE = 'diet-plan-v1';
const ASSETS = [
  './', 'index.html', 'app.js?v=1', 'manifest.webmanifest', 'data/week-1.json',
  'icons/apple-touch-icon.png', 'icons/favicon-48.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'fonts/inter-latin-400-normal.woff2', 'fonts/inter-latin-500-normal.woff2', 'fonts/inter-latin-600-normal.woff2', 'fonts/inter-latin-700-normal.woff2',
  'fonts/bricolage-grotesque-latin-700-normal.woff2', 'fonts/bricolage-grotesque-latin-800-normal.woff2',
  'img/besan_chilla.webp', 'img/buttermilk.webp', 'img/chana_chaat.webp', 'img/chia_water.webp', 'img/cucumber_roti.webp', 'img/dal_rice.webp',
  'img/fruit_apple.webp', 'img/fruit_dragon.webp', 'img/fruit_kiwi.webp', 'img/fruit_mixed.webp', 'img/fruit_papaya.webp',
  'img/fruit_papaya_kiwi.webp', 'img/fruit_strawberry_apple.webp', 'img/idli_sambar.webp', 'img/juice_abc.webp', 'img/juice_abc_2.webp',
  'img/juice_abc_3.webp', 'img/juice_cucumber_lemon.webp', 'img/juice_cucumber_mint.webp', 'img/juice_lauki_mint.webp', 'img/juice_lauki_pudina.webp',
  'img/lauki_sabzi.webp', 'img/lemon_water.webp', 'img/makhana_chaat.webp', 'img/millet_khichdi.webp', 'img/moong_dal_chilla.webp',
  'img/night_powder.webp', 'img/oats_chilla.webp', 'img/oats_chilla_veg.webp', 'img/oats_khichdi.webp', 'img/p_bhel.webp', 'img/p_chilla.webp',
  'img/p_dalrice.webp', 'img/p_khichdi.webp', 'img/p_roti.webp', 'img/p_sabzi.webp', 'img/p_soup.webp', 'img/quinoa_khichdi.webp',
  'img/quinoa_pulao.webp', 'img/roasted_makhana.webp', 'img/sattu_drink.webp', 'img/seed_flax.webp', 'img/seed_pumpkin.webp', 'img/seed_sesame.webp',
  'img/seed_sunflower.webp', 'img/sprouts_bhel.webp', 'img/sprouts_bhel_bowl.webp', 'img/sweet_potato_chaat.webp', 'img/tea_coriander_mint.webp',
  'img/tea_ginger_mint.webp', 'img/tea_mint_elaichi.webp', 'img/tea_mint_ginger_elaichi.webp', 'img/tea_saunf_coriander.webp',
  'img/tea_saunf_jeera.webp', 'img/tea_saunf_jeera_coriander.webp', 'img/warm_water.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // Pages: try the network first so updates arrive, fall back to the saved copy when offline.
    event.respondWith(
      fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('index.html', copy)); return res; })
        .catch(() => caches.match('index.html'))
    );
    return;
  }
  // Everything else: saved copy first, then the network.
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});

const CACHE = 'rdm-v70055';
const CORE = [
  './',
  'index.html',
  'portals.html',
  'preview.html',
  'style.css?v=70.0.53',
  'firebase-applet-config.json',
  'firebase-config.js?v=39.0.1',
  'firebase-modular.js?v=1.0.1',
  'app.js?v=38.0.18',
  'firebase-login.js?v=38.0.0',
  'access-links.js?v=38.0.0',
  'qr-lite.js?v=38.0.0',
  'firebase-backend.js?v=38.0.9',
  'enhancements.js?v=38.0.1',
  'admin-player-manager.js?v=38.0.0',
  'admin-auth-email.js?v=38.0.1',
  'assets/d3.min.js?v=38.0.0',
  'live-score.js?v=38.0.0',
  'v6.js?v=38.0.19',
  'gallery-v686.js?v=38.0.6',
  'updates.js?v=38.0.0',
  'forms-v6821.js?v=38.9.6',
  'rdm-v6901.js?v=39.0.1',
  'rdm-v6902.js?v=38.0.0',
  'rdm-global-mini.js?v=38.0.0',
  'premium-select.js?v=38.0.3',
  'rdm-pwa.js?v=38.0.0',
  'rdm-matchday-suite.js?v=38.0.3',
  'rdm-apple-suite.js?v=40.0.1',
  'rdm-pro-redesign.js?v=1.8.1',
  'rdm-desk-decor.js?v=2027.5.0',
  'site.webmanifest?v=38000',
  'assets/rdm-logo.png?v=38000',
  'assets/trophy-2024.png',
  'assets/trophy-2025.png',
  'assets/trophy-2026.png',
  'assets/fonts/outfit-latin-500-normal.woff2',
  'assets/fonts/outfit-latin-600-normal.woff2',
  'assets/fonts/outfit-latin-700-normal.woff2',
  'assets/fonts/outfit-latin-800-normal.woff2',
  'assets/fonts/oswald-latin-500-normal.woff2',
  'assets/fonts/oswald-latin-600-normal.woff2',
  'assets/fonts/oswald-latin-700-normal.woff2',
  'assets/fonts/plus-jakarta-sans-latin-400-normal.woff2',
  'assets/fonts/plus-jakarta-sans-latin-500-normal.woff2',
  'assets/fonts/plus-jakarta-sans-latin-600-normal.woff2',
  'assets/fonts/plus-jakarta-sans-latin-700-normal.woff2',
  'assets/fonts/jetbrains-mono-latin-500-normal.woff2',
  'assets/fonts/jetbrains-mono-latin-700-normal.woff2',
  'assets/fonts/barlow-condensed-latin-500-normal.woff2',
  'assets/fonts/barlow-condensed-latin-600-normal.woff2',
  'assets/fonts/barlow-condensed-latin-700-normal.woff2',
  'assets/fonts/barlow-condensed-latin-800-normal.woff2',
  'src/assets/images/hero_cricket_stadium_action_1796305990277.jpg',
  'src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg',
  'src/assets/images/club_victory_gallery_scene_1796305990889.jpg',
  'src/assets/images/portals_club_pavilion_1796305991604.jpg',
  'src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg',
  'src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg',
  'src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg',
  'src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg',
  'src/assets/images/rdm_locker_jersey_banner_1798127649227.jpg',
  'src/assets/images/rdm_ny2027_stadium_banner_1798754708788.jpg',
  'src/assets/images/rdm_ny2027_gala_bg_1798770573453.jpg',
  'src/assets/images/rdm_ny2027_grand_finale_1798770918944.jpg',
  'favicon-32x32.png?v=38000',
  'pwa-192x192.png?v=38000',
  'pwa-512x512.png?v=38000',
  'pwa-maskable-512x512.png?v=38000',
  'apple-touch-icon.png?v=38000'
];
const PLAYER_NAMES = {
  'RDM001': 'Rehan Akhtar', 'RDM002': 'Asif Ali', 'RDM003': 'Saif Ali', 'RDM004': 'Akib Ansari',
  'RDM005': 'Sahil Ali', 'RDM006': 'Soaib Akhtar', 'RDM007': 'Wasim', 'RDM008': 'Jubed',
  'RDM009': 'SK. Hanif', 'RDM010': 'Gulam', 'RDM011': 'Sahil Ansari', 'RDM012': 'Lucky',
  'RDM013': 'Abushad', 'RDM014': 'Sabre Alam', 'RDM015': 'Zishan', 'RDM016': 'Kaif Lefty', 'RDM017': 'Javed'
};

function buildPortalManifestResponse(reqUrl) {
  const portal = (reqUrl.searchParams.get('portal') || '').trim().toLowerCase();
  const id = (reqUrl.searchParams.get('id') || '').trim().toUpperCase();
  const isAdmin = portal === 'admin';
  const pName = portal === 'player' ? (PLAYER_NAMES[id] || '') : '';
  const baseUrl = new URL('./', self.registration.scope);
  const startUrl = isAdmin
    ? new URL('?portal=admin', baseUrl).href
    : (pName ? new URL('?portal=player&id=' + encodeURIComponent(id), baseUrl).href : baseUrl.href);
  const first = (pName.split(' ')[0] || 'Player').slice(0, 7);
  const manifest = {
    id: startUrl,
    name: isAdmin ? 'RDM Admin Panel' : (pName ? pName + ' · RDM Profile' : 'REHAN DOMINATORS MAHUAWAN'),
    short_name: isAdmin ? 'RDM Admin' : (pName ? (first + ' RDM').slice(0, 12) : 'RDM'),
    description: isAdmin
      ? 'Official RDM Admin Control Panel'
      : (pName ? 'Official RDM Player Profile — ' + pName : 'Official REHAN DOMINATORS MAHUAWAN cricket team app.'),
    start_url: startUrl,
    scope: baseUrl.href,
    display: 'standalone',
    orientation: 'any',
    background_color: '#0C0C0E',
    theme_color: '#D11924',
    prefer_related_applications: false,
    categories: ['sports'],
    icons: [
      { src: new URL('pwa-192x192.png', baseUrl).href, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: new URL('pwa-512x512.png', baseUrl).href, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: new URL('pwa-maskable-512x512.png', baseUrl).href, sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ]
  };
  return new Response(JSON.stringify(manifest), {
    status: 200,
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(CORE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/rdm-portal.webmanifest') || url.pathname === '/rdm-portal.webmanifest') {
    e.respondWith(buildPortalManifestResponse(url));
    return;
  }
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put('./', copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('./').then(r => r || caches.match('index.html')))
    );
    return;
  }
  if (/\.(js|css|html|webmanifest)$/i.test(url.pathname) || /(?:manifest|version)\.json$/i.test(url.pathname)) {
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' })
        .then(res => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(cached => {
      const net = fetch(e.request).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const targetUrl = new URL('./', self.registration.scope).href;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
      return null;
    })
  );
});

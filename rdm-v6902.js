/* RDM V8.0.0 — Real-time Crest & Brand Assets Manager */
(() => {
  'use strict';
  const STATIC_PLAYER = /^(?:\.?\/)?assets\/(?:rehan\.png|players\/)/i;
  const BRAND_DOC = () => window.rdmDB?.collection('BrandSettings').doc('main');
  const BRAND_LOCAL_KEY = 'RDM_LOCAL_BRAND_V1';
  let brand = { logo: '', favicon: '', appIcon: '', socialPreview: '', brandVersion: '' };
  let brandWatchActive = false;
  const LEGACY_LOGO = /(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem)/i;

  try {
    const saved = JSON.parse(localStorage.getItem(BRAND_LOCAL_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      brand = { ...brand, ...saved };
      if (LEGACY_LOGO.test(brand.logo || '')) brand.logo = '';
    }
  } catch {}

  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const DEFAULT_LOGO = 'assets/rdm-logo.png?v=38000';
  const DEFAULT_FAVICON = 'favicon-32x32.png?v=38000';
  const DEFAULT_FAVICON_192 = 'pwa-192x192.png?v=38000';
  const DEFAULT_APPLE = 'apple-touch-icon.png?v=38000';

  function isMissingPlayerPhoto(src) {
    const s = String(src || '').trim();
    return !s || STATIC_PLAYER.test(s) || /^data:image\/svg\+xml/i.test(s) || LEGACY_LOGO.test(s);
  }
  function cleanPlayers() {
    if (!window.D?.players) return;
    const fallback = (brand.logo && !LEGACY_LOGO.test(brand.logo)) ? brand.logo : DEFAULT_LOGO;
    D.players.forEach(p => { if (isMissingPlayerPhoto(p.image)) p.image = fallback; });
  }
  window.rdmCleanStaticPlayerImages = cleanPlayers;
  window.rdmDefaultPlayerLogo = () => ((brand.logo && !LEGACY_LOGO.test(brand.logo)) ? brand.logo : DEFAULT_LOGO);

  function applyBrand() {
    const cleanLogo = (brand.logo && !LEGACY_LOGO.test(brand.logo)) ? brand.logo : DEFAULT_LOGO;
    const logo = cleanLogo;
    const customFav = brand.favicon || brand.appIcon || '';
    const app = brand.appIcon || DEFAULT_APPLE;
    const social = brand.socialPreview || logo;
    document.querySelectorAll('header .brand img,.heroLogo img,footer img,.downloadAppCard>img,#brandLogoPreview,.installGuideHead img').forEach(x => {
      if (x.getAttribute('src') !== logo) x.src = logo;
      if (!x.dataset.rdmLogoFallback) {
        x.dataset.rdmLogoFallback = '1';
        x.addEventListener('error', () => {
          if (x.getAttribute('src') !== DEFAULT_LOGO) x.src = DEFAULT_LOGO;
        });
      }
    });
    document.querySelectorAll('link[rel="icon"]').forEach(x => {
      const target = customFav || (x.getAttribute('sizes') === '192x192' ? DEFAULT_FAVICON_192 : DEFAULT_FAVICON);
      if (x.getAttribute('href') !== target) x.href = target;
    });
    document.querySelectorAll('link[rel="apple-touch-icon"]').forEach(x => { if (x.getAttribute('href') !== app) x.href = app; });
    const og = document.querySelector('meta[property="og:image"]'); if (og && og.content !== social) og.content = social;
    const tw = document.querySelector('meta[name="twitter:image"]'); if (tw && tw.content !== social) tw.content = social;
  }

  function applyRemoteBrand(remote) {
    if (!remote || typeof remote !== 'object') return;
    brand = { ...brand, ...remote };
    if (LEGACY_LOGO.test(brand.logo || '')) brand.logo = '';
    try { localStorage.setItem(BRAND_LOCAL_KEY, JSON.stringify(brand)); } catch {}
    cleanPlayers();
    applyBrand();
  }

  async function loadBrand() {
    try {
      if (!BRAND_DOC()) return;
      const d = await BRAND_DOC().get();
      if (d.exists) applyRemoteBrand(d.data());
      else applyBrand();
    } catch {
      applyBrand();
    }
  }

  function watchBrandRealtime() {
    if (brandWatchActive || !BRAND_DOC()) return;
    brandWatchActive = true;
    try {
      BRAND_DOC().onSnapshot(doc => {
        if (doc.exists) applyRemoteBrand(doc.data());
      }, err => console.warn('Brand realtime watch error:', err?.code || err));
    } catch {}
  }

  async function compress(file, max = 700, q = 0.76) {
    if (!file) return '';
    const u = await new Promise((r, j) => {
      const f = new FileReader();
      f.onload = () => r(f.result);
      f.onerror = j;
      f.readAsDataURL(file);
    });
    const im = await new Promise((r, j) => {
      const x = new Image();
      x.onload = () => r(x);
      x.onerror = j;
      x.src = u;
    });
    const s = Math.min(1, max / Math.max(im.width, im.height));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(im.width * s));
    c.height = Math.max(1, Math.round(im.height * s));
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    let out = c.toDataURL('image/png');
    if (out.length > 780000) out = c.toDataURL('image/jpeg', q);
    if (out.length > 900000) throw Error('IMAGE_TOO_LARGE');
    return out;
  }

  function brandingBox() {
    const logo = (brand.logo && !LEGACY_LOGO.test(brand.logo)) ? brand.logo : DEFAULT_LOGO;
    return `<section class="brandAdminBox">
      <div class="sectionHead subHead">
        <div>
          <span>Identity &amp; Assets</span>
          <h2>Team Crest &amp; Branding</h2>
          <p>Update the official team logo, favicon, app icon, and social share preview — syncs across Web &amp; APK</p>
        </div>
      </div>
      <div class="brandLogoPreviewRow">
        <img id="brandLogoPreview" src="${esc(logo)}" alt="Current RDM Logo">
        <div>
          <strong>Current Team Crest</strong>
          <p>Displayed across header, hero emblem, footer, and Android APK.</p>
          <button type="button" class="tinyBtn danger" onclick="rdmResetBrandAsset('logo')">Reset to Default Logo</button>
        </div>
      </div>
      <div class="brandAdminGrid">
        <label><span>Website Logo</span><input id="brandLogoFile" type="file" accept="image/*"><button type="button" class="primary" onclick="rdmSaveBrandAsset('logo','brandLogoFile')">Update Logo</button></label>
        <label><span>Favicon</span><input id="brandFaviconFile" type="file" accept="image/*"><button type="button" class="primary" onclick="rdmSaveBrandAsset('favicon','brandFaviconFile')">Update Favicon</button></label>
        <label><span>PWA / App Icon</span><input id="brandAppFile" type="file" accept="image/*"><button type="button" class="primary" onclick="rdmSaveBrandAsset('appIcon','brandAppFile')">Update App Icon</button></label>
        <label><span>Social / SEO Preview</span><input id="brandSocialFile" type="file" accept="image/*"><button type="button" class="primary" onclick="rdmSaveBrandAsset('socialPreview','brandSocialFile')">Update Preview</button></label>
      </div>
      <p class="adminHint">Player portraits are edited inside individual player profiles; team trophy imagery remains preserved.</p>
    </section>`;
  }

  window.rdmSaveBrandAsset = async function (key, inputId) {
    try {
      if (!window.rdmAdmin?.()) return;
      const f = document.getElementById(inputId)?.files?.[0];
      if (!f) return window.toast?.('Select an image');
      const val = await compress(f, key === 'favicon' ? 256 : key === 'appIcon' ? 512 : 800);
      brand[key] = val;
      brand.brandVersion = 'v9.0';
      try { localStorage.setItem(BRAND_LOCAL_KEY, JSON.stringify(brand)); } catch {}
      try {
        await BRAND_DOC().set({ [key]: val, brandVersion: 'v9.0', updatedMs: Date.now(), updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
      } catch (err) {
        window.rdmReportWriteError?.(err, 'Branding sync');
      }
      applyBrand();
      window.toast?.('Branding updated & synced');
    } catch (e) {
      console.error(e);
      window.toast?.('Update failed');
    }
  };

  window.rdmResetBrandAsset = async function (key) {
    try {
      if (!window.rdmAdmin?.()) return;
      brand[key] = '';
      brand.brandVersion = 'v9.0';
      try { localStorage.setItem(BRAND_LOCAL_KEY, JSON.stringify(brand)); } catch {}
      try {
        await BRAND_DOC().set({ [key]: '', brandVersion: 'v9.0', updatedMs: Date.now(), updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
      } catch (err) {
        window.rdmReportWriteError?.(err, 'Reset branding');
      }
      applyBrand();
      window.toast?.('Logo reset to default');
    } catch (e) {
      console.error(e);
      window.toast?.('Reset failed');
    }
  };

  function buildActivityCard() {
    const Dref = window.D || {};
    const items = [];
    const pushItem = (tag, title, detail, ms) => {
      const ts = Number(ms || 0);
      if (!title) return;
      items.push({ tag, title: String(title), detail: String(detail || ''), ts });
    };
    (Dref.matches || []).forEach(x => pushItem('Match', `vs ${x.opponent || 'Opponent'}`, x.result || x.date || x.status || '', x.updatedMs || x.createdMs || Date.parse(x.date || '') || 0));
    (Dref.news || []).forEach(x => pushItem('News', x.title || 'Team News', x.date || x.body?.slice(0, 60) || '', x.updatedMs || x.createdMs || 0));
    (Dref.updates || []).forEach(x => pushItem('Update', x.title || x.text?.slice(0, 50) || 'Official Update', x.date || '', x.updatedMs || x.createdMs || 0));
    (Dref.gallery || []).forEach(x => pushItem('Gallery', x.title || x.caption || 'Gallery Photo', x.date || '', x.updatedMs || x.createdMs || 0));
    (Dref.players || []).forEach(x => { if (x.updatedMs) pushItem('Squad', x.name || 'Player', x.role || '', x.updatedMs); });
    items.sort((a, b) => (b.ts || 0) - (a.ts || 0));
    const top = items.slice(0, 6);
    const fmtWhen = ts => {
      if (!ts) return 'Recent';
      const diffMin = Math.floor((Date.now() - ts) / 60000);
      if (diffMin < 1) return 'Just now';
      if (diffMin < 60) return `${diffMin}m ago`;
      const diffH = Math.floor(diffMin / 60);
      if (diffH < 24) return `${diffH}h ago`;
      const diffD = Math.floor(diffH / 24);
      if (diffD < 30) return `${diffD}d ago`;
      try { return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }); } catch { return 'Recent'; }
    };
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const rows = top.length
      ? top.map(it => `<div class="rdmActivityItem"><div class="rdmActivityMeta"><strong>${esc(it.title)}</strong><span>${esc(it.detail ? it.detail + ' · ' : '')}${esc(fmtWhen(it.ts))}</span></div><span class="rdmActivityTag">${esc(it.tag)}</span></div>`).join('')
      : '<div class="rdmActivityItem"><div class="rdmActivityMeta"><strong>No recent changes recorded yet</strong><span>Updates to matches, news, squad, or gallery appear here.</span></div></div>';
    return `<section class="card rdmActivityCard"><span class="sectionKicker" style="font-size:0.72rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--accent);">Audit Trail</span><h3 style="margin:4px 0 2px;">Recent Team Activity</h3><p class="muted" style="margin:0;">Latest updates synced across Website, PWA &amp; Android APK.</p><div class="rdmActivityList">${rows}</div></section>`;
  }

  function injectAdmin() {
    const b = document.getElementById('adminWorkspaceMain') || document.getElementById('adminBody');
    if (!b || !window.rdmAdmin?.()) return;
    if (!b.querySelector('.brandAdminBox')) {
      b.insertAdjacentHTML('beforeend', brandingBox());
    }
    const existingAct = b.querySelector('.rdmActivityCard');
    if (existingAct) existingAct.outerHTML = buildActivityCard();
    else b.insertAdjacentHTML('beforeend', buildActivityCard());
  }
  window.rdmInjectBrandAdmin = injectAdmin;

  const oldAdmin = window.renderAdmin;
  window.renderAdmin = function () { oldAdmin?.(); setTimeout(injectAdmin, 40); };
  const oldRefresh = window.rdmRefresh;
  window.rdmRefresh = function () { cleanPlayers(); oldRefresh?.(); applyBrand(); };
  const oldLoad = window.rdmLoadAll;
  if (oldLoad) {
    window.rdmLoadAll = async function () {
      await oldLoad.apply(this, arguments);
      cleanPlayers();
      try {
        if (!window.rdmHasOpenModalOrTyping?.()) {
          window.render?.();
          if (session?.mode === 'player' && window.__rdmUrlKeyRole === 'player') window.renderProfile?.();
          if (window.rdmAdmin?.()) {
            window.refreshAdminWorkspaceKpis?.();
            window.rdmInjectPlayerManager?.();
            injectAdmin();
            window.rdmInjectEmailToolCard?.();
          }
        }
      } catch {}
      applyBrand();
    };
  }

  let brandRaf = 0;
  new MutationObserver(() => {
    if (brandRaf) return;
    brandRaf = requestAnimationFrame(() => {
      brandRaf = 0;
      applyBrand();
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => {
    cleanPlayers();
    loadBrand();
    watchBrandRealtime();
    setTimeout(injectAdmin, 800);
  });
  loadBrand();
  watchBrandRealtime();
})();

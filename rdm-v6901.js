/* RDM V7.0.0 — Leadership DOM sync + 20 Apple Themes + SVG Normalizer + All Permissions & Realtime Notifications */
(function () {
  'use strict';

  const CLOSE_SVG = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  const THEMES = [
    { id: 'crimson', label: 'RDM Crimson', desc: 'Mineral Chalk & RDM Crimson', dark: false, swatches: ['#F5F5F7', '#FFFFFF', '#D11924'] },
    { id: 'floodlight', label: 'Floodlight Carbon', desc: 'Stadium Night & Match Crimson', dark: true, swatches: ['#050608', '#111319', '#E11D2E'] },
    { id: 'royal', label: 'Royal Cobalt', desc: 'Daylight Frost & Midnight Cobalt', dark: false, swatches: ['#F4F6FB', '#FFFFFF', '#1D4ED8'] },
    { id: 'emerald', label: 'Pavilion Emerald', desc: 'Turf Mint & Pavilion Green', dark: false, swatches: ['#F4F7F5', '#FFFFFF', '#0F5132'] },
    { id: 'saffron', label: 'Bharat Saffron', desc: 'Warm Ivory & Championship Saffron', dark: false, swatches: ['#FDF8F3', '#FFFFFF', '#EA580C'] },
    { id: 'gold', label: 'Trophy Gold', desc: 'Alabaster Cream & Heritage Gold', dark: false, swatches: ['#FAF7EF', '#FFFFFF', '#B45309'] },
    { id: 'violet', label: 'Imperial Plum', desc: 'Lavender Mist & Royal Violet', dark: false, swatches: ['#F6F4FB', '#FFFFFF', '#6D28D9'] },
    { id: 'teal', label: 'Coastal Teal', desc: 'Seafoam Pearl & Ocean Teal', dark: false, swatches: ['#F2F8F8', '#FFFFFF', '#0F766E'] },
    { id: 'rose', label: 'Sunset Rose', desc: 'Blush Porcelain & Match Rose', dark: false, swatches: ['#FDF4F6', '#FFFFFF', '#BE123C'] },
    { id: 'indigo', label: 'Deccan Indigo', desc: 'Crisp Silver & Deep Indigo', dark: false, swatches: ['#F4F5FA', '#FFFFFF', '#4338CA'] },
    { id: 'jade', label: 'Outfield Jade', desc: 'Morning Dew & Botanical Jade', dark: false, swatches: ['#F2FAF6', '#FFFFFF', '#047857'] },
    { id: 'amber', label: 'Pitch Terracotta', desc: 'Warm Clay & Burnt Sienna', dark: false, swatches: ['#FBF5F1', '#FFFFFF', '#C2410C'] },
    { id: 'cyan', label: 'Glacier Cyan', desc: 'Arctic Frost & Electric Sky', dark: false, swatches: ['#F2F8FC', '#FFFFFF', '#0284C7'] },
    { id: 'obsidian', label: 'Obsidian Gold', desc: 'Deep Onyx & Championship Gold', dark: true, swatches: ['#08080A', '#141310', '#D97706'] },
    { id: 'midnight', label: 'Midnight Sapphire', desc: 'Night Sky & Electric Blue', dark: true, swatches: ['#060A14', '#0F172A', '#3B82F6'] },
    { id: 'turf-night', label: 'Night Outfield', desc: 'Floodlit Turf & Neon Emerald', dark: true, swatches: ['#050C09', '#0C1A13', '#10B981'] },
    { id: 'amethyst', label: 'Dusk Amethyst', desc: 'Deep Slate & Luminous Violet', dark: true, swatches: ['#090711', '#141022', '#8B5CF6'] },
    { id: 'ember', label: 'Volcanic Ember', desc: 'Charcoal Ash & Solar Orange', dark: true, swatches: ['#0B0706', '#19110E', '#F97316'] },
    { id: 'arctic-dark', label: 'Nordic Cyber', desc: 'Dark Graphite & Arctic Cyan', dark: true, swatches: ['#060B0E', '#0F1920', '#06B6D4'] },
    { id: 'graphite', label: 'Titanium Pro', desc: 'Space Titanium & Pure Silver', dark: true, swatches: ['#090A0D', '#16181F', '#52525B'] }
  ];
  const THEME_MAP = new Map(THEMES.map(t => [t.id, t]));
  const DARK_RE = /^(dark|floodlight|obsidian|midnight|turf-night|amethyst|ember|arctic-dark|graphite)$/;

  function escHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function miniSafe(s) {
    try { return typeof mini === 'function' ? mini(s || '') : (s || ''); }
    catch (_) { return s || ''; }
  }

  function invalidPhoto(src) {
    src = String(src || '').trim();
    return !src || /^data:image\/svg\+xml/i.test(src) ||
      /(?:^|\/)(?:assets\/(?:logo\.jpg|favicon-(?:48|192|512)\.png|aistudio\/CRICKET_YOUR_TAGLINE_HERE-[^?#]+)|src\/assets\/images\/rdm_(?:crest_emblem|official_crest)_[^?#]+|pwa-(?:192x192|512x512|maskable-512x512)\.png|apple-touch-icon\.png)(?:[?#].*)?$/i.test(src);
  }

  function fallbackLogo() {
    return (typeof window.rdmDefaultPlayerLogo === 'function' ? window.rdmDefaultPlayerLogo() : 'assets/rdm-logo.png?v=38000');
  }

  function playerByName(name) {
    return window.D && Array.isArray(window.D.players)
      ? window.D.players.find(p => String(p.name || '').trim().toUpperCase() === name)
      : null;
  }

  function squadImage(name) {
    const cards = [...document.querySelectorAll('#players .player')];
    const card = cards.find(c => String(c.querySelector('h3')?.textContent || '').toUpperCase().includes(name.split(' ')[0]));
    const src = card?.querySelector('.photo img')?.getAttribute('src') || '';
    return invalidPhoto(src) ? '' : src;
  }

  function setLeader(name, prefix) {
    const p = playerByName(name);
    if (!p) return;
    const im = document.getElementById(prefix + 'Image');
    const nm = document.getElementById(prefix + 'Name');
    const dt = document.getElementById(prefix + 'Detail');
    let src = invalidPhoto(p.image) ? '' : String(p.image || '');
    if (!src) src = squadImage(name) || fallbackLogo();
    if (im) {
      const card = im.closest('.leadCard');
      const ph = card?.querySelector('.leaderInitials');
      im.src = src;
      im.hidden = false;
      if (ph) ph.hidden = true;
    }
    if (nm) nm.textContent = miniSafe(p.name);
    if (dt) dt.textContent = miniSafe([p.role, p.detail].filter(Boolean).join(' • '));
  }

  function sync() {
    setLeader('REHAN AKHTAR', 'homeCaptain');
    setLeader('SAIF ALI', 'homeVice');
  }
  window.rdmSyncLeadership = sync;

  /* ---------- Crisp Close SVG Normalizer ---------- */
  function normalizeCloseButtons(root) {
    const scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll?.('.close, .squadSearchClear').forEach(btn => {
      if (btn.querySelector('svg')) return;
      const txt = String(btn.textContent || '').trim();
      if (txt === '×' || txt === '✕' || txt === 'X' || txt === '') {
        btn.innerHTML = CLOSE_SVG;
      }
    });
  }

  /* ---------- 20 Apple Themes Modal & Switcher ---------- */
  function currentWebsiteThemeId() {
    const raw = (localStorage.getItem('rdm-theme') || document.documentElement.dataset.rdmTheme || 'floodlight').trim();
    if (raw === 'dark') return 'floodlight';
    if (raw === 'light') return 'crimson';
    if (raw === 'auto') return matchMedia('(prefers-color-scheme: dark)').matches ? 'floodlight' : 'crimson';
    return THEME_MAP.has(raw) ? raw : 'crimson';
  }

  window.rdmApplyTheme = function (themeId) {
    const info = THEME_MAP.get(themeId) || THEMES[0];
    localStorage.setItem('rdm-theme', info.id);
    document.documentElement.dataset.rdmThemeMode = info.id;
    document.documentElement.dataset.rdmTheme = info.id;
    document.documentElement.dataset.rdmScheme = DARK_RE.test(info.id) ? 'dark' : 'light';
    if (typeof window.__rdmPaintTheme === 'function') {
      try { window.__rdmPaintTheme(info.id); } catch {}
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', info.swatches[2] || '#D11924');
    window.toast?.(`Theme switched to ${info.label}`);
  };

  window.rdmOpenThemeSheet = function () {
    document.getElementById('rdmWebsiteThemeModal')?.remove();
    const cur = currentWebsiteThemeId();
    const m = document.createElement('div');
    m.id = 'rdmWebsiteThemeModal';
    m.className = 'modal show';
    m.innerHTML = `
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="rdmThemeSheetTitle">
        <button class="close" type="button" aria-label="Close">${CLOSE_SVG}</button>
        <span class="sectionKicker">Appearance</span>
        <h2 id="rdmThemeSheetTitle">Website Themes</h2>
        <p class="authModalSub">20 Apple-curated light and stadium-dark palettes synced across all buttons and cards.</p>
        <div class="rdmThemeChoiceList">
          ${THEMES.map(t => `
            <button type="button" class="rdmThemeChoiceRow ${cur === t.id ? 'active' : ''}" data-pick-website-theme="${escHtml(t.id)}">
              <div class="rdmThemeSwatchGroup" aria-hidden="true">
                ${t.swatches.map(c => `<span style="background:${c}"></span>`).join('')}
              </div>
              <div class="rdmThemeChoiceCopy">
                <strong>${escHtml(t.label)}</strong>
                <span>${escHtml(t.desc)}</span>
              </div>
              <span class="rdmThemeChoiceCheck">${cur === t.id ? 'Active' : 'Apply'}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(m);
    const close = () => { document.removeEventListener('keydown', onEsc); m.remove(); };
    const onEsc = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onEsc);
    m.querySelector('.close').onclick = close;
    m.addEventListener('click', e => { if (e.target === m) close(); });
    m.querySelectorAll('[data-pick-website-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.rdmApplyTheme(btn.dataset.pickWebsiteTheme);
        close();
      });
    });
  };

  /* ---------- Website Permissions & Live Team Notifications ---------- */
  const CONSENT_KEY = 'rdm-permission-consent-v1';
  const BASELINE_KEY = 'rdm-web-notify-baseline-v1';
  const ALERTS_KEY = 'rdm-web-alerts-history-v1';
  const PROMPT_SEEN_KEY = 'rdm-web-perm-prompted-v1';
  const MAX_ALERTS = 35;

  function loadJson(key, fallback) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || 'null');
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  function saveConsent(kind, status) {
    const all = loadJson(CONSENT_KEY, {});
    all[kind] = { status: String(status), updatedAt: new Date().toISOString() };
    saveJson(CONSENT_KEY, all);
  }

  function getAlertsHistory() {
    const list = loadJson(ALERTS_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function getUnreadAlertCount() {
    return getAlertsHistory().filter(a => !a.read).length;
  }

  function syncAlertDot() {
    const dot = document.getElementById('topWebsiteAlertDot');
    if (!dot) return;
    const unread = getUnreadAlertCount();
    dot.hidden = unread === 0;
    const btn = document.getElementById('topWebsiteAlertBtn');
    if (btn) {
      btn.setAttribute('aria-label', unread > 0 ? `Team Alerts (${unread} unread)` : 'Team Alerts and Permissions');
    }
  }

  function recordAlert(item) {
    const history = getAlertsHistory();
    const dedup = `${item.category}|${item.title}|${item.body}`;
    if (history.some(x => x.dedup === dedup && Date.now() - Number(x.ts || 0) < 120000)) {
      return null;
    }
    const entry = {
      id: 'wa_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      dedup,
      category: item.category || 'Team Alert',
      title: String(item.title || 'Rehan Dominators Mahuawan').slice(0, 120),
      body: String(item.body || '').slice(0, 220),
      targetPage: item.targetPage || 'updates',
      ts: Date.now(),
      read: false
    };
    const next = [entry, ...history].slice(0, MAX_ALERTS);
    saveJson(ALERTS_KEY, next);
    syncAlertDot();
    return entry;
  }

  async function fireBrowserNotification(title, body) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const opts = {
      body: String(body || ''),
      icon: 'pwa-192x192.png?v=38000',
      badge: 'favicon-32x32.png?v=38000',
      tag: 'rdm-live-' + Date.now()
    };
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg && typeof reg.showNotification === 'function') {
          await reg.showNotification(title, opts);
          return;
        }
      }
    } catch {}
    try {
      const n = new Notification(title, opts);
      n.onclick = () => { try { window.focus(); n.close(); } catch {} };
    } catch {}
  }

  async function queryBrowserPermissions() {
    const out = {
      notifications: 'Notification' in window ? Notification.permission : 'unsupported',
      geolocation: 'prompt',
      camera: 'prompt',
      storage: 'prompt'
    };
    if (navigator.permissions?.query) {
      for (const name of ['geolocation', 'camera']) {
        try {
          const res = await navigator.permissions.query({ name });
          out[name] = res?.state || 'prompt';
        } catch {}
      }
    }
    try {
      if (navigator.storage?.persisted) {
        out.storage = (await navigator.storage.persisted()) ? 'granted' : 'prompt';
      }
    } catch {}
    return out;
  }

  window.rdmRequestNotificationPermission = async function () {
    if (!('Notification' in window)) {
      saveConsent('notifications', 'unsupported');
      return 'unsupported';
    }
    let status = Notification.permission;
    if (status === 'default') {
      try { status = await Notification.requestPermission(); }
      catch (_) { status = Notification.permission || 'default'; }
    }
    saveConsent('notifications', status);
    return status;
  };

  window.rdmRequestWebsiteAllPermissions = async function () {
    const notif = await window.rdmRequestNotificationPermission();
    try {
      if (navigator.storage?.persist) {
        const ok = await navigator.storage.persist();
        saveConsent('storage', ok ? 'granted' : 'prompt');
      }
    } catch {}
    if (navigator.geolocation?.getCurrentPosition) {
      try {
        await new Promise(resolve => {
          navigator.geolocation.getCurrentPosition(
            () => { saveConsent('geolocation', 'granted'); resolve(); },
            () => { saveConsent('geolocation', 'denied'); resolve(); },
            { timeout: 4500, maximumAge: 60000 }
          );
        });
      } catch {}
    }
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach(t => { try { t.stop(); } catch {} });
        saveConsent('camera', 'granted');
      } catch {
        saveConsent('camera', 'prompt');
      }
    }
    localStorage.setItem(PROMPT_SEEN_KEY, '1');
    syncAlertDot();
    return notif;
  };

  window.rdmPermissionPreferences = function () {
    return loadJson(CONSENT_KEY, {});
  };

  /* ---------- Realtime Content Diff Engine ---------- */
  let diffReady = false;

  function buildFingerprints() {
    const maps = {};
    if (window.D && Array.isArray(window.D.matches) && window.D.matches.length) {
      maps.matches = Object.fromEntries(window.D.matches.map((m, idx) => {
        const key = m._docId || `${m.opponent || idx}|${m.date || ''}`;
        return [key, {
          fp: `${m.matchStatus || m.status || ''}|${m.ourScore || ''}|${m.oppScore || ''}|${m.note || ''}|${m.date || ''}`,
          title: `Match: RDM vs ${miniSafe(m.opponent || 'Opponent')}`,
          body: [m.matchStatus || m.status || 'Fixture', m.ourScore || m.oppScore ? `${m.ourScore || '—'} vs ${m.oppScore || '—'}` : (m.date || m.venue || '')].filter(Boolean).join(' · '),
          category: 'Match Update',
          targetPage: 'matches'
        }];
      }));
    }
    if (window.D && Array.isArray(window.D.news) && window.D.news.length) {
      maps.news = Object.fromEntries(window.D.news.map((n, idx) => {
        const key = n._docId || `news_${idx}_${n.title || ''}`;
        return [key, {
          fp: `${n.title || ''}|${n.text || ''}`,
          title: `Team News: ${miniSafe(n.title || 'New Notice')}`,
          body: String(n.text || 'Tap to view announcement').slice(0, 140),
          category: 'Team News',
          targetPage: 'news'
        }];
      }));
    }
    if (Array.isArray(window.RDM_UPDATES) && window.RDM_UPDATES.length) {
      maps.updates = Object.fromEntries(window.RDM_UPDATES.map((u, idx) => {
        const key = u._docId || `upd_${idx}_${u.title || ''}`;
        return [key, {
          fp: `${u.title || ''}|${u.text || ''}|${u.pinned ? 1 : 0}`,
          title: `Official Update: ${miniSafe(u.title || 'Announcement')}`,
          body: String(u.text || 'New team update published').slice(0, 140),
          category: 'Official Update',
          targetPage: 'updates'
        }];
      }));
    }
    if (window.XD && Array.isArray(window.XD.lineups) && window.XD.lineups.length) {
      maps.lineups = Object.fromEntries(window.XD.lineups.map((l, idx) => {
        const key = l._docId || `xi_${idx}_${l.title || ''}`;
        return [key, {
          fp: `${l.title || ''}|${l.match || ''}|${(l.players || []).length}`,
          title: `Playing XI: ${miniSafe(l.title || 'Matchday Lineup')}`,
          body: `${(l.players || []).length} Players selected${l.match ? ' · ' + miniSafe(l.match) : ''}`,
          category: 'Playing XI',
          targetPage: 'lineup'
        }];
      }));
    }
    if (window.D && Array.isArray(window.D.honours) && window.D.honours.length) {
      maps.honours = Object.fromEntries(window.D.honours.map((h, idx) => {
        const key = h._docId || `hon_${idx}_${h.year || ''}_${h.title || ''}`;
        return [key, {
          fp: `${h.year || ''}|${h.title || ''}|${h.sub || ''}`,
          title: `Team Honour: ${h.year || ''} ${miniSafe(h.title || 'Trophy')}`.trim(),
          body: miniSafe(h.sub || 'Trophy added to RDM cabinet'),
          category: 'Team Honour',
          targetPage: 'honours'
        }];
      }));
    }
    if (window.D && Array.isArray(window.D.gallery) && window.D.gallery.length) {
      maps.gallery = Object.fromEntries(window.D.gallery.map((g, idx) => {
        const key = g._docId || `gal_${idx}_${g.caption || ''}`;
        return [key, {
          fp: `${g.caption || ''}|${g.album || ''}`,
          title: `Gallery Photo: ${miniSafe(g.caption || 'RDM Memory')}`,
          body: `Added to ${miniSafe(g.album || 'Memories')}`,
          category: 'Team Gallery',
          targetPage: 'gallery'
        }];
      }));
    }
    if (window.D && Array.isArray(window.D.players) && window.D.players.length) {
      maps.players = Object.fromEntries(window.D.players.map(p => [p.id, {
        fp: `${p.name || ''}|${p.role || ''}|${p.jersey || ''}`,
        title: `Squad Update: ${miniSafe(p.name || p.id)}`,
        body: [miniSafe(p.role || ''), p.jersey ? `Jersey #${p.jersey}` : ''].filter(Boolean).join(' · '),
        category: 'Squad Update',
        targetPage: 'squad'
      }]));
    }
    return maps;
  }

  function scanForRealtimeDiffs() {
    if (!diffReady || !window.D) return;
    const current = buildFingerprints();
    const baseline = loadJson(BASELINE_KEY, {});
    let baselineChanged = false;
    const pendingAlerts = [];

    Object.entries(current).forEach(([col, entries]) => {
      if (!baseline[col] || typeof baseline[col] !== 'object') {
        // Seed silent baseline per collection so initial data doesn't spam
        baseline[col] = Object.fromEntries(Object.entries(entries).map(([k, v]) => [k, v.fp]));
        baselineChanged = true;
        return;
      }
      const prevMap = baseline[col];
      Object.entries(entries).forEach(([k, info]) => {
        if (!(k in prevMap)) {
          pendingAlerts.push(info);
          prevMap[k] = info.fp;
          baselineChanged = true;
        } else if (prevMap[k] !== info.fp) {
          pendingAlerts.push(info);
          prevMap[k] = info.fp;
          baselineChanged = true;
        }
      });
    });

    if (baselineChanged) saveJson(BASELINE_KEY, baseline);

    if (pendingAlerts.length) {
      pendingAlerts.slice(0, 4).forEach(info => {
        const entry = recordAlert(info);
        if (entry) fireBrowserNotification(entry.title, entry.body);
      });
      if (pendingAlerts.length === 1) {
        window.toast?.(pendingAlerts[0].title);
      } else {
        window.toast?.(`${pendingAlerts.length} new team updates received`);
      }
    }
  }

  window.rdmOpenAlertsModal = async function () {
    document.getElementById('rdmWebsiteAlertsModal')?.remove();
    const permState = await queryBrowserPermissions();
    const alerts = getAlertsHistory();

    const permRow = (label, desc, state) => {
      const ok = state === 'granted';
      const badge = state === 'granted' ? 'Allowed' : state === 'denied' ? 'Blocked' : state === 'unsupported' ? 'Unsupported' : 'Needed';
      return `<div class="rdmPermRow">
        <div class="rdmPermCopy">
          <strong>${escHtml(label)}</strong>
          <span>${escHtml(desc)}</span>
        </div>
        <span class="rdmPermBadge ${ok ? 'is-ok' : 'is-needed'}">${badge}</span>
      </div>`;
    };

    const formatWhen = ts => {
      if (!ts) return '';
      try {
        return new Date(ts).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: 'numeric', minute: '2-digit' });
      } catch {
        return '';
      }
    };

    const m = document.createElement('div');
    m.id = 'rdmWebsiteAlertsModal';
    m.className = 'modal show';
    m.innerHTML = `
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="rdmAlertsModalTitle">
        <button class="close" type="button" aria-label="Close">${CLOSE_SVG}</button>
        <span class="sectionKicker">Permissions &amp; Alerts</span>
        <h2 id="rdmAlertsModalTitle">Live Team Alerts</h2>
        <p class="authModalSub">Enable notifications &amp; device permissions to get instant alerts whenever a new match, scorecard, news notice, Playing XI, or squad update is published.</p>

        <div class="rdmPermList">
          ${permRow('Push & Live Alerts', 'Instant alert on new matches, scores, news, updates & Playing XI', permState.notifications)}
          ${permRow('Match Venue Location', 'Auto-fill venue coordinates & stadium directions', permState.geolocation)}
          ${permRow('Camera & Photo Access', 'Take or crop player profile avatars directly', permState.camera)}
          ${permRow('Offline & Storage Sync', 'Keep squad roster and career stats ready offline', permState.storage)}
        </div>

        <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">
          <button type="button" class="primary" id="rdmModalAllowAllBtn" style="flex:1 1 200px;">Allow All Permissions</button>
          ${alerts.length ? `<button type="button" class="secondary" id="rdmModalMarkReadBtn">Mark Read</button><button type="button" class="secondary" id="rdmModalClearAlertsBtn">Clear</button>` : ''}
        </div>

        <div class="rdmAlertList" style="margin-top:18px;">
          ${alerts.length ? alerts.map(a => `
            <button type="button" class="rdmAlertRow ${a.read ? '' : 'is-unread'}" data-alert-page="${escHtml(a.targetPage || 'updates')}" data-alert-id="${escHtml(a.id)}">
              <div class="rdmAlertRowTop">
                <strong>${escHtml(a.title)}</strong>
                <span>${escHtml(formatWhen(a.ts))}</span>
              </div>
              <p>${escHtml(a.body || a.category || '')}</p>
            </button>
          `).join('') : '<div class="rdmPermRow"><div class="rdmPermCopy"><strong>No recent alerts yet</strong><span>Live alerts will appear here whenever Admin adds a match, score, news, update, or Playing XI.</span></div></div>'}
        </div>
      </div>
    `;
    document.body.appendChild(m);
    const close = () => { document.removeEventListener('keydown', onEsc); m.remove(); };
    const onEsc = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onEsc);
    m.querySelector('.close').onclick = close;
    m.addEventListener('click', e => { if (e.target === m) close(); });

    m.querySelector('#rdmModalAllowAllBtn')?.addEventListener('click', async e => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = 'Requesting Permissions...';
      const permStatus = await window.rdmRequestWebsiteAllPermissions();
      window.toast?.(permStatus === 'granted' ? 'Permissions updated & alerts active' : 'Permissions updated');
      close();
      window.rdmOpenAlertsModal();
    });

    m.querySelector('#rdmModalMarkReadBtn')?.addEventListener('click', () => {
      const next = getAlertsHistory().map(x => ({ ...x, read: true }));
      saveJson(ALERTS_KEY, next);
      syncAlertDot();
      close();
      window.rdmOpenAlertsModal();
    });

    m.querySelector('#rdmModalClearAlertsBtn')?.addEventListener('click', () => {
      saveJson(ALERTS_KEY, []);
      syncAlertDot();
      close();
      window.rdmOpenAlertsModal();
    });

    m.querySelectorAll('[data-alert-page]').forEach(row => {
      row.addEventListener('click', () => {
        const id = row.dataset.alertId;
        const page = row.dataset.alertPage;
        const next = getAlertsHistory().map(x => x.id === id ? { ...x, read: true } : x);
        saveJson(ALERTS_KEY, next);
        syncAlertDot();
        close();
        if (typeof window.go === 'function' && page) window.go(page);
      });
    });
  };

  /* ---------- Delegated Click Handlers (Works on index.html & portals.html) ---------- */
  document.addEventListener('click', async e => {
    const themeBtn = e.target.closest?.('#topWebsiteThemeBtn');
    if (themeBtn) {
      e.preventDefault();
      e.stopPropagation();
      window.rdmOpenThemeSheet();
      return;
    }
    const alertBtn = e.target.closest?.('#topWebsiteAlertBtn');
    if (alertBtn) {
      e.preventDefault();
      e.stopPropagation();
      window.rdmOpenAlertsModal();
      return;
    }
    const enableNotifBtn = e.target.closest?.('#enableRdmNotifications');
    if (enableNotifBtn) {
      enableNotifBtn.disabled = true;
      const s = await window.rdmRequestWebsiteAllPermissions();
      enableNotifBtn.textContent = s === 'granted' ? 'Notifications Allowed' : s === 'denied' ? 'Notifications Blocked' : 'Notifications';
      enableNotifBtn.disabled = false;
      window.toast?.(s === 'granted' ? 'Live team notifications enabled' : 'Check browser permission settings');
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    normalizeCloseButtons(document);
    syncAlertDot();

    if (document.getElementById('players')) {
      sync();
      [300, 800, 1600, 3200, 6500].forEach(t => setTimeout(sync, t));
      const box = document.getElementById('players');
      if (box) {
        new MutationObserver(() => queueMicrotask(sync)).observe(box, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['src']
        });
      }

      setTimeout(() => {
        diffReady = true;
        scanForRealtimeDiffs();
      }, 2600);
      setInterval(scanForRealtimeDiffs, 4000);

      // Show a clean one-time non-blocking prompt sheet if Notifications haven't been granted/dismissed yet
      if ('Notification' in window && Notification.permission === 'default' && !localStorage.getItem(PROMPT_SEEN_KEY)) {
        setTimeout(() => {
          if (localStorage.getItem(PROMPT_SEEN_KEY)) return;
          if (document.querySelector('.modal.show')) return;
          localStorage.setItem(PROMPT_SEEN_KEY, '1');
          window.rdmOpenAlertsModal();
        }, 3200);
      }
    }

    if (document.body && typeof MutationObserver === 'function') {
      new MutationObserver(muts => {
        for (const m of muts) {
          m.addedNodes.forEach(node => {
            if (node.nodeType === 1) normalizeCloseButtons(node);
          });
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
  });
})();

/* Merged from rdm-v6900.js — reliable live leadership sync */
(function () {
  'use strict';
  function m(s) { try { return typeof mini === 'function' ? mini(s || '') : (s || ''); } catch (e) { return s || ''; } }
  function player(name) { return (window.D && Array.isArray(D.players)) ? D.players.find(function (p) { return String(p.name || '').trim().toUpperCase() === name; }) : null; }
  function validPlayerImage(src) {
    src = String(src || '').trim();
    if (!src || /^data:image\/svg\+xml/i.test(src)) return '';
    if (/(?:^|\/)assets\/(?:logo\.jpg|aistudio\/CRICKET_YOUR_TAGLINE_HERE-[^?#]+|images\/rdm_(?:crest_emblem|official_crest)_[^?#]+)(?:[?#].*)?$/i.test(src)) return '';
    if (/(?:^|\/)(?:pwa-(?:192x192|512x512|maskable-512x512)|apple-touch-icon|assets\/favicon-(?:48|192|512))\.png(?:[?#].*)?$/i.test(src)) return '';
    return src;
  }
  function fallbackLogo() { return (typeof window.rdmDefaultPlayerLogo === 'function' ? window.rdmDefaultPlayerLogo() : 'assets/rdm-logo.png?v=38000'); }
  function setLeader(p, prefix, fallback) {
    if (!p) return;
    var im = document.getElementById(prefix + 'Image'), n = document.getElementById(prefix + 'Name'), d = document.getElementById(prefix + 'Detail');
    if (im) {
      var src = validPlayerImage(p.image) || validPlayerImage(fallback) || fallbackLogo();
      im.hidden = false; im.src = src; im.removeAttribute('data-no-player-photo');
      var card = im.closest('.leadCard');
      if (card) { var ph = card.querySelector('.leaderInitials'); if (ph) ph.hidden = true; }
    }
    if (n) n.textContent = m(p.name);
    if (d) d.textContent = m([p.role, p.detail].filter(Boolean).join(' • '));
  }
  function sync() { setLeader(player('REHAN AKHTAR'), 'homeCaptain', ''); setLeader(player('SAIF ALI'), 'homeVice', ''); }
  window.rdmSyncLeadership = sync;
  var old = window.render;
  if (typeof old === 'function') window.render = function () { var r = old.apply(this, arguments); queueMicrotask(sync); return r; };
  document.addEventListener('DOMContentLoaded', function () { sync(); [250, 700, 1500, 3000, 6000].forEach(function (t) { setTimeout(sync, t); }); });
})();


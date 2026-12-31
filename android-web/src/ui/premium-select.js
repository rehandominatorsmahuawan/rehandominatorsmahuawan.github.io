/* RDM Android APK Centered Colorful Select Dialog System
   Swapped with Website per request:
   - Android APK now uses the vibrant centered modal dialog box (header, kicker, count, close, optional search, colorful icon badges & check pills).
   - Website now uses the inline anchored colorful dropdown popover. */

const PALETTES = [
  { fg: '#2563EB', bg: 'rgba(37, 99, 235, 0.14)', ring: 'rgba(37, 99, 235, 0.28)' },
  { fg: '#7C3AED', bg: 'rgba(124, 58, 237, 0.14)', ring: 'rgba(124, 58, 237, 0.28)' },
  { fg: '#059669', bg: 'rgba(5, 150, 105, 0.14)', ring: 'rgba(5, 150, 105, 0.28)' },
  { fg: '#EA580C', bg: 'rgba(234, 88, 12, 0.14)', ring: 'rgba(234, 88, 12, 0.28)' },
  { fg: '#E11D48', bg: 'rgba(225, 29, 72, 0.14)', ring: 'rgba(225, 29, 72, 0.28)' },
  { fg: '#0891B2', bg: 'rgba(8, 145, 178, 0.14)', ring: 'rgba(8, 145, 178, 0.28)' },
  { fg: '#4F46E5', bg: 'rgba(79, 70, 229, 0.14)', ring: 'rgba(79, 70, 229, 0.28)' },
  { fg: '#D97706', bg: 'rgba(217, 119, 6, 0.14)', ring: 'rgba(217, 119, 6, 0.28)' }
];

const ICONS = {
  calendar: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></svg>',
  users: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  flame: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  star: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  mic: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></svg>',
  table: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>',
  image: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
  award: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  heart: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>'
};

const EXACT_ICONS = {
  ALL_ROLES: ['users', 0],
  ALL: ['users', 0],
  LEADERS: ['award', 7],
  ALLROUNDER: ['flame', 1],
  BATSMAN: ['star', 2],
  FIXTURES: ['calendar', 0],
  XI: ['users', 2],
  TOURNAMENTS: ['trophy', 7],
  POINTS: ['table', 6],
  H2H: ['shield', 4],
  BESTMATCH: ['star', 3],
  COMMENTARY: ['mic', 4],
  CALENDAR: ['calendar', 5],
  AVAILABILITY: ['users', 1],
  LEADERBOARDS: ['chart', 0],
  SQUADSTATS: ['table', 1],
  MVP: ['award', 7],
  COMPARE: ['users', 2],
  PLAYERRECORDS: ['star', 4],
  TEAMRECORDS: ['trophy', 6],
  PARTNERSHIPS: ['flame', 3],
  'TEAM PHOTOS': ['users', 0],
  MEMORIES: ['heart', 1],
  UPDATES: ['star', 2]
};

let avatarResolver = null;
let activeOverlay = null;
let activeSelect = null;
let activeAnchor = null;
let observer = null;
let syncQueued = false;

function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveDialogMeta(select) {
  const aria = (select?.getAttribute?.('aria-label') || '').trim();
  if (select?.id === 'apkMatchesHubSelect') return { kicker: 'Match Centre', title: 'Choose Matches View' };
  if (select?.id === 'apkRecordsHubSelect') return { kicker: 'Team Almanac', title: 'Choose Records View' };
  if (select?.id === 'apkSquadRoleSelect') return { kicker: 'Squad Filter', title: 'Filter By Role' };
  if (select?.id === 'apkGalleryAlbumSelect') return { kicker: 'Photo Archive', title: 'Filter Gallery Album' };
  if (select?.hasAttribute?.('data-apk-season-select') || /season|year/i.test(select?.id || '')) {
    return { kicker: 'Season Filter', title: 'Select Season' };
  }
  return { kicker: 'Choose Option', title: aria || 'Select Option' };
}

function pickOptionMeta(select, opt, idx) {
  const val = String(opt?.value ?? '').trim();
  const valUp = val.toUpperCase();
  const lbl = String(opt?.textContent || '').trim();
  const key = `${val} ${lbl}`.toLowerCase();
  const isGallery = select?.id === 'apkGalleryAlbumSelect';
  const isSeason = select?.hasAttribute?.('data-apk-season-select') || /season|year/i.test(select?.id || '');

  if (isGallery && valUp === 'ALL') return { icon: ICONS.image, pal: PALETTES[4] };
  if (isSeason) return { icon: ICONS.calendar, pal: PALETTES[idx % PALETTES.length] };

  if (EXACT_ICONS[valUp]) {
    const [iconKey, palIdx] = EXACT_ICONS[valUp];
    return { icon: ICONS[iconKey] || ICONS.chart, pal: PALETTES[palIdx] };
  }

  let iconKey = 'chart';
  if (/^20\d\d$/.test(val) || /season|year|fixture|calendar|schedule/.test(key)) iconKey = 'calendar';
  else if (/tournament|trophy|honour|cup/.test(key)) iconKey = 'trophy';
  else if (/photo|gallery|album/.test(key)) iconKey = 'image';
  else if (/memor|heart/.test(key)) iconKey = 'heart';
  else if (/leader|mvp|award/.test(key)) iconKey = 'award';
  else if (/all-round|partner|six|flame|power/.test(key)) iconKey = 'flame';
  else if (/point|table|career|squad stats/.test(key)) iconKey = 'table';
  else if (/head|h2h|ground|rival|shield|keeper/.test(key)) iconKey = 'shield';
  else if (/commentary|live|mic/.test(key)) iconKey = 'mic';
  else if (/bat|best|record|update/.test(key)) iconKey = 'star';
  else if (/xi|squad|role|compare|avail|player/.test(key)) iconKey = 'users';

  return { icon: ICONS[iconKey] || ICONS.chart, pal: PALETTES[idx % PALETTES.length] };
}

function getAnchorForSelect(select) {
  return select.closest('.apkHubSelectWrap') || select.closest('.apkNativeDropHost') || select;
}

function closeActiveDialog() {
  if (activeAnchor) {
    activeAnchor.classList.remove('is-drop-open');
    const shield = activeAnchor.querySelector(':scope > .apkSelectTapShield');
    if (shield) shield.setAttribute('aria-expanded', 'false');
  }
  if (activeOverlay) {
    const layer = activeOverlay;
    activeOverlay = null;
    layer.classList.remove('is-open');
    setTimeout(() => layer.remove(), 180);
  }
  activeSelect = null;
  activeAnchor = null;
}

export function openPremiumSelectDialog(select) {
  if (typeof document === 'undefined' || !select || select.disabled || !select.options?.length) return;
  if (activeSelect === select && activeOverlay) {
    closeActiveDialog();
    return;
  }
  closeActiveDialog();

  const anchor = getAnchorForSelect(select);
  const options = Array.from(select.options);
  const currentIdx = select.selectedIndex;
  const currentVal = select.value;
  const meta = resolveDialogMeta(select);
  const searchable = options.length >= 7;

  const items = options.map((opt, idx) => {
    const val = opt.value;
    const label = String(opt.textContent || '').trim() || val;
    const selected = idx === currentIdx || (currentIdx < 0 && val === currentVal);
    const disabled = Boolean(opt.disabled);
    const { icon, pal } = pickOptionMeta(select, opt, idx);
    const avatar = (!select.hasAttribute('data-apk-season-select') && typeof avatarResolver === 'function' && /^RDM\d+$/i.test(val))
      ? avatarResolver(val)
      : '';
    return { idx, val, label, selected, disabled, icon, pal, avatar };
  });

  const renderRows = (list) => {
    if (!list.length) return `<div class="apkDlgEmpty">No matching option found</div>`;
    return list.map(it => {
      const leadHtml = it.avatar
        ? `<span class="apkDlgIcon is-avatar" style="--apk-opt-ring:${it.pal.ring}"><img src="${esc(it.avatar)}" alt="" loading="lazy" referrerPolicy="no-referrer"></span>`
        : `<span class="apkDlgIcon" style="--apk-opt-fg:${it.pal.fg};--apk-opt-bg:${it.pal.bg};--apk-opt-ring:${it.pal.ring}" aria-hidden="true">${it.icon}</span>`;
      return `
        <button
          type="button"
          class="apkDlgOption${it.selected ? ' is-selected' : ''}"
          role="option"
          aria-selected="${it.selected ? 'true' : 'false'}"
          data-opt-index="${it.idx}"
          ${it.disabled ? 'disabled' : ''}
          style="--apk-opt-fg:${it.pal.fg};--apk-opt-bg:${it.pal.bg};--apk-opt-ring:${it.pal.ring}"
        >
          ${leadHtml}
          <span class="apkDlgLabel">${esc(it.label)}</span>
          <span class="apkDlgCheck" aria-hidden="true">${it.selected ? ICONS.check : ''}</span>
        </button>
      `;
    }).join('');
  };

  const overlay = document.createElement('div');
  overlay.className = 'apkDlgOverlay';
  overlay.setAttribute('role', 'presentation');
  overlay.innerHTML = `
    <div class="apkDlgCard" role="dialog" aria-modal="true" aria-label="${esc(meta.title)}">
      <div class="apkDlgHead">
        <div class="apkDlgHeadText">
          <span class="apkDlgKicker">${esc(meta.kicker)}</span>
          <h3 class="apkDlgTitle">${esc(meta.title)}</h3>
          <span class="apkDlgCount">${items.length} ${items.length === 1 ? 'option' : 'options'}</span>
        </div>
        <button type="button" class="apkDlgClose" aria-label="Close selector">${ICONS.close}</button>
      </div>
      ${searchable ? `
        <div class="apkDlgSearchWrap">
          <span class="apkDlgSearchIcon" aria-hidden="true">${ICONS.search}</span>
          <input type="search" class="apkDlgSearchInput" placeholder="Search options..." autocomplete="off">
        </div>
      ` : ''}
      <div class="apkDlgList" role="listbox" aria-label="${esc(meta.title)}">
        ${renderRows(items)}
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  activeOverlay = overlay;
  activeSelect = select;
  activeAnchor = anchor;
  anchor.classList.add('is-drop-open');
  const shield = anchor.querySelector(':scope > .apkSelectTapShield');
  if (shield) shield.setAttribute('aria-expanded', 'true');

  requestAnimationFrame(() => {
    overlay.classList.add('is-open');
    const selEl = overlay.querySelector('.apkDlgOption.is-selected');
    if (selEl) selEl.scrollIntoView({ block: 'center', behavior: 'instant' });
  });

  const listEl = overlay.querySelector('.apkDlgList');
  const searchEl = overlay.querySelector('.apkDlgSearchInput');
  const closeBtn = overlay.querySelector('.apkDlgClose');

  closeBtn?.addEventListener('click', closeActiveDialog);
  overlay.addEventListener('pointerdown', e => {
    if (e.target === overlay) {
      e.preventDefault();
      closeActiveDialog();
    }
  });

  if (searchEl) {
    searchEl.addEventListener('input', () => {
      const q = searchEl.value.trim().toLowerCase();
      const filtered = q
        ? items.filter(it => `${it.label} ${it.val}`.toLowerCase().includes(q))
        : items;
      listEl.innerHTML = renderRows(filtered);
    });
  }

  listEl.addEventListener('click', e => {
    const btn = e.target.closest('.apkDlgOption');
    if (!btn || btn.disabled) return;
    const idx = Number(btn.getAttribute('data-opt-index'));
    if (Number.isNaN(idx) || !select.options[idx]) return;
    const changed = select.selectedIndex !== idx || select.value !== select.options[idx].value;
    Array.from(select.options).forEach((o, i) => { o.selected = i === idx; });
    select.selectedIndex = idx;
    select.value = select.options[idx].value;
    closeActiveDialog();
    if (changed) {
      select.dispatchEvent(new Event('input', { bubbles: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
}

function attachTapShield(select) {
  if (!select || select.dataset.apkDropBound === '1') return;
  if (select.multiple || select.size > 1 || select.dataset.nativeOnly === '1') return;

  select.dataset.apkDropBound = '1';
  select.setAttribute('tabindex', '-1');

  let host = select.closest('.apkHubSelectWrap');
  if (!host) {
    host = select.parentElement?.classList?.contains('apkNativeDropHost') ? select.parentElement : null;
    if (!host && select.parentNode) {
      host = document.createElement('div');
      host.className = 'apkNativeDropHost';
      select.parentNode.insertBefore(host, select);
      host.appendChild(select);
    }
  }
  if (!host) return;

  let shield = host.querySelector(':scope > .apkSelectTapShield');
  if (!shield) {
    shield = document.createElement('button');
    shield.type = 'button';
    shield.className = 'apkSelectTapShield';
    shield.setAttribute('aria-haspopup', 'dialog');
    shield.setAttribute('aria-expanded', 'false');
    shield.setAttribute('aria-label', select.getAttribute('aria-label') || 'Open selector');
    host.appendChild(shield);
  }

  shield.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    openPremiumSelectDialog(select);
  });

  shield.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      openPremiumSelectDialog(select);
    }
  });
}

export function setPremiumSelectAvatarResolver(fn) {
  avatarResolver = typeof fn === 'function' ? fn : null;
}

export function syncPremiumSelect(select) {
  if (!select) return;
  attachTapShield(select);
}

export function enhanceSelects(root = document) {
  if (typeof document === 'undefined' || !root?.querySelectorAll) return;
  root.querySelectorAll('select').forEach(attachTapShield);
}

export function initPremiumSelectSystem() {
  if (typeof document === 'undefined') return;

  enhanceSelects(document);

  if (!observer && typeof MutationObserver === 'function') {
    observer = new MutationObserver(() => {
      if (syncQueued) return;
      syncQueued = true;
      queueMicrotask(() => {
        syncQueued = false;
        enhanceSelects(document);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (!window.__rdmApkDropListenersBound) {
    window.__rdmApkDropListenersBound = true;
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && activeOverlay) closeActiveDialog();
    });
  }
}

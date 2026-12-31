/* RDM Colorful Anchored Dropdown System (Public Website & Portals)
   Swapped with APK per request:
   - Website now uses the sleek, inline-anchored colorful dropdown popover.
   - Android APK now uses the centered colorful modal dialog box. */
(() => {
  const ENHANCED_FLAG = '__rdmSiteSelectAttached';
  let activeLayer = null;
  let activeSelect = null;
  let activeTrigger = null;
  let globalObserver = null;
  let syncQueued = false;

  const OPTION_PALETTES = [
    { bg: 'rgba(37, 99, 235, 0.14)', fg: '#2563EB', ring: 'rgba(37, 99, 235, 0.28)' },
    { bg: 'rgba(124, 58, 237, 0.14)', fg: '#7C3AED', ring: 'rgba(124, 58, 237, 0.28)' },
    { bg: 'rgba(5, 150, 105, 0.14)', fg: '#059669', ring: 'rgba(5, 150, 105, 0.28)' },
    { bg: 'rgba(234, 88, 12, 0.14)', fg: '#EA580C', ring: 'rgba(234, 88, 12, 0.28)' },
    { bg: 'rgba(225, 29, 72, 0.14)', fg: '#E11D48', ring: 'rgba(225, 29, 72, 0.28)' },
    { bg: 'rgba(8, 145, 178, 0.14)', fg: '#0891B2', ring: 'rgba(8, 145, 178, 0.28)' },
    { bg: 'rgba(79, 70, 229, 0.14)', fg: '#4F46E5', ring: 'rgba(79, 70, 229, 0.28)' },
    { bg: 'rgba(217, 119, 6, 0.14)', fg: '#D97706', ring: 'rgba(217, 119, 6, 0.28)' },
    { bg: 'rgba(190, 24, 93, 0.14)', fg: '#BE185D', ring: 'rgba(190, 24, 93, 0.28)' }
  ];

  const ICONS = {
    calendar: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></svg>',
    users: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    flame: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    mic: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></svg>',
    table: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function extractInitials(text) {
    const clean = String(text || '').replace(/[^A-Za-z0-9\s]/g, ' ').trim();
    if (!clean) return 'RD';
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function resolveAvatar(val) {
    const id = String(val || '').trim();
    if (!id || typeof window === 'undefined') return '';
    const players = window.D?.players;
    if (!Array.isArray(players)) return '';
    const p = players.find(x => String(x?.id || '') === id);
    if (!p?.image) return '';
    if (typeof window.playerPhotoUrl === 'function') return window.playerPhotoUrl(p.image);
    return String(p.image || '');
  }

  function pickIconSvg(value, label) {
    const key = `${value} ${label}`.toLowerCase();
    if (/fixture|match|calendar|schedule/.test(key) && !/best match/.test(key)) return ICONS.calendar;
    if (/tournament|trophy|honour|cup/.test(key)) return ICONS.trophy;
    if (/leaderboard|stats|record|career|score|economy|rate/.test(key)) return ICONS.chart;
    if (/lineup|xi|squad|partner|compare|avail|role|batsman|round|leader/.test(key)) return ICONS.users;
    if (/keeper|wicket/.test(key)) return ICONS.shield;
    if (/mvp|star|best match|potm|photo|memor|album|gallery|update/.test(key)) return ICONS.star;
    if (/commentary|live|mic/.test(key)) return ICONS.mic;
    if (/point|table|standings/.test(key)) return ICONS.table;
    if (/h2h|head|ground|rival|shield/.test(key)) return ICONS.shield;
    if (/all season|20\d\d|year/.test(key)) return ICONS.calendar;
    if (/six|power|flame|fire/.test(key)) return ICONS.flame;
    if (/quick|tool|bolt/.test(key)) return ICONS.bolt;
    return ICONS.sliders;
  }

  function resolveSelectKind(select) {
    if (!select) return { kicker: 'Choose Option', kind: 'default' };
    if (select.id === 'rdmHubSelect') {
      const aria = (select.getAttribute('aria-label') || '').toLowerCase();
      if (aria.includes('match')) return { kicker: 'Match Centre', kind: 'matches' };
      return { kicker: 'Team Almanac', kind: 'records' };
    }
    if (select.id === 'squadRoleSelect') return { kicker: 'Squad Filter', kind: 'squad' };
    if (select.id === 'galleryAlbumSelect') return { kicker: 'Album Filter', kind: 'gallery' };
    if (select.classList.contains('seasonSelect') || /season|year/i.test(select.id || '') || /year|season/i.test(select.getAttribute('aria-label') || '')) {
      return { kicker: 'Season Filter', kind: 'season' };
    }
    return { kicker: 'Select Option', kind: 'default' };
  }

  function parseOptionDisplay(rawLabel, optEl) {
    const text = String(rawLabel || '').trim();
    const value = String(optEl?.value ?? '');
    const dataSub = optEl?.getAttribute?.('data-sub') || '';

    const dotMatch = text.match(/^(.+?)\s*[·•]\s*(.+)$/);
    if (dotMatch) {
      return {
        title: dotMatch[1].trim(),
        sub: dataSub || dotMatch[2].replace(/[()]/g, '').replace(/\s+/g, ' ').trim(),
        isEntity: /\bRDM\d+\b/i.test(text) || /^RDM\d+$/i.test(value),
        initials: extractInitials(dotMatch[1])
      };
    }

    const parenMatch = text.match(/^(.+?)\s*\(([^)]{2,36})\)$/);
    if (parenMatch) {
      return {
        title: parenMatch[1].trim(),
        sub: dataSub || parenMatch[2].trim(),
        isEntity: /^RDM\d+$/i.test(value),
        initials: extractInitials(parenMatch[1])
      };
    }

    return {
      title: text || 'Select Option',
      sub: dataSub,
      isEntity: /^RDM\d+$/i.test(value),
      initials: extractInitials(text)
    };
  }

  function resolveSelectTitle(select) {
    const explicit = select.getAttribute('data-select-title');
    if (explicit) return explicit.trim();
    const aria = select.getAttribute('aria-label');
    if (aria) return aria.trim();
    const label = select.closest('label');
    if (label) {
      const span = label.querySelector(':scope > span, :scope > .proLabel');
      if (span?.textContent) return span.textContent.replace(/\*/g, '').trim();
      const clone = label.cloneNode(true);
      clone.querySelectorAll('select, .rdmSelectWrap, input, textarea, small, .rdmSelectTrigger').forEach(n => n.remove());
      const txt = clone.textContent.replace(/\*/g, '').replace(/\s+/g, ' ').trim();
      if (txt) return txt;
    }
    if (select.id) {
      const assoc = document.querySelector(`label[for="${CSS.escape(select.id)}"]`);
      if (assoc?.textContent) return assoc.textContent.replace(/\*/g, '').trim();
    }
    return 'Choose Option';
  }

  function getSelectedOption(select) {
    if (!select?.options?.length) return null;
    if (select.selectedIndex >= 0 && select.options[select.selectedIndex]) return select.options[select.selectedIndex];
    return select.options[0] || null;
  }

  function syncSelect(select) {
    if (!select || !select._rdmTrigger) return;
    const trigger = select._rdmTrigger;
    const wrap = select._rdmWrap;
    const selectedOpt = getSelectedOption(select);
    const parsed = parseOptionDisplay(selectedOpt ? selectedOpt.textContent.trim() : 'Select…', selectedOpt);
    const selIdx = Math.max(0, select.selectedIndex);
    const pal = OPTION_PALETTES[selIdx % OPTION_PALETTES.length];
    const kindInfo = resolveSelectKind(select);

    const valueEl = trigger.querySelector('.rdmSelectTriggerValue');
    const metaEl = trigger.querySelector('.rdmSelectTriggerMeta');
    const iconEl = trigger.querySelector('.rdmSelectTriggerIcon');

    if (valueEl) valueEl.textContent = parsed.title;
    if (metaEl) {
      if (parsed.sub) {
        metaEl.textContent = parsed.sub;
        metaEl.hidden = false;
      } else {
        metaEl.textContent = '';
        metaEl.hidden = true;
      }
    }
    if (iconEl) {
      iconEl.innerHTML = pickIconSvg(selectedOpt?.value || '', parsed.title);
      iconEl.style.setProperty('--rdm-trig-bg', pal.bg);
      iconEl.style.setProperty('--rdm-trig-fg', pal.fg);
    }

    trigger.dataset.selectKind = kindInfo.kind;
    trigger.style.setProperty('--rdm-trig-accent', pal.fg);

    const isDisabled = Boolean(select.disabled);
    trigger.disabled = isDisabled;
    if (wrap) {
      wrap.classList.toggle('is-disabled', isDisabled);
      wrap.dataset.selectKind = kindInfo.kind;
      wrap.hidden = Boolean(select.hidden);
    }
  }

  function closeActiveDropdown(restoreFocus = false) {
    if (!activeLayer) return;
    const layer = activeLayer;
    const trigger = activeTrigger;
    activeLayer = null;
    activeSelect = null;
    activeTrigger = null;
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
      trigger.classList.remove('is-drop-open');
    }
    layer.classList.remove('is-open');
    setTimeout(() => layer.remove(), 170);
    if (restoreFocus && trigger?.isConnected) {
      try { trigger.focus({ preventScroll: true }); } catch (_) {}
    }
  }

  function positionPopover(popover, anchorRect, optionCount, maxLabelLen = 14) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 12;
    const gap = 8;
    const estRowH = 48;
    const desiredH = Math.min(350, optionCount * estRowH + 16);

    const maxAllowedW = vw - pad * 2;
    const estContentW = Math.min(maxAllowedW, Math.round(maxLabelLen * 9 + 114));
    const width = Math.min(maxAllowedW, Math.max(anchorRect.width, estContentW, 206));

    let left = anchorRect.left;
    if (left + width > vw - pad) left = vw - pad - width;
    if (left < pad) left = pad;

    const bottomSafe = 24;
    const spaceBelow = vh - bottomSafe - anchorRect.bottom - gap;
    const spaceAbove = anchorRect.top - 64 - gap;

    let openAbove = false;
    let maxHeight = Math.max(180, Math.min(360, spaceBelow));
    if (spaceBelow < Math.min(desiredH, 210) && spaceAbove > spaceBelow) {
      openAbove = true;
      maxHeight = Math.max(180, Math.min(360, spaceAbove));
    }

    popover.style.width = `${Math.round(width)}px`;
    popover.style.left = `${Math.round(left)}px`;
    popover.style.maxHeight = `${Math.round(maxHeight)}px`;

    if (openAbove) {
      popover.style.top = 'auto';
      popover.style.bottom = `${Math.round(vh - anchorRect.top + gap)}px`;
      popover.classList.add('is-above');
    } else {
      popover.style.bottom = 'auto';
      popover.style.top = `${Math.round(anchorRect.bottom + gap)}px`;
      popover.classList.remove('is-above');
    }
  }

  function openAnchoredDropdown(select) {
    if (!select || select.disabled || !select.options?.length) return;
    if (activeSelect === select && activeLayer) {
      closeActiveDropdown(false);
      return;
    }
    closeActiveDropdown(false);

    const trigger = select._rdmTrigger;
    if (!trigger) return;
    const anchorRect = trigger.getBoundingClientRect();
    const title = resolveSelectTitle(select);
    const options = Array.from(select.options);
    const currentIdx = select.selectedIndex;
    const currentVal = select.value;

    const layer = document.createElement('div');
    layer.className = 'rdmDropLayer';

    const popover = document.createElement('div');
    popover.className = 'rdmDropMenu';
    popover.setAttribute('role', 'listbox');
    popover.setAttribute('aria-label', title);

    const listHtml = options.map((opt, idx) => {
      const parsed = parseOptionDisplay(opt.textContent, opt);
      const avatarUrl = opt.getAttribute('data-avatar') || resolveAvatar(opt.value);
      const selected = idx === currentIdx || (currentIdx < 0 && opt.value === currentVal);
      const palette = OPTION_PALETTES[idx % OPTION_PALETTES.length];
      const leadHtml = avatarUrl
        ? `<span class="rdmDropIcon is-avatar" style="--rdm-opt-ring:${palette.ring}"><img src="${esc(avatarUrl)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()"></span>`
        : `<span class="rdmDropIcon" style="--rdm-opt-fg:${palette.fg};--rdm-opt-bg:${palette.bg};--rdm-opt-ring:${palette.ring}" aria-hidden="true">${pickIconSvg(opt.value, parsed.title)}</span>`;

      return `
        <button
          type="button"
          class="rdmDropOption${selected ? ' is-selected' : ''}"
          role="option"
          aria-selected="${selected ? 'true' : 'false'}"
          data-opt-idx="${idx}"
          style="--rdm-opt-fg:${palette.fg};--rdm-opt-bg:${palette.bg};--rdm-opt-ring:${palette.ring}"
          ${opt.disabled ? 'disabled' : ''}
        >
          ${leadHtml}
          <span class="rdmDropText">
            <span class="rdmDropLabel">${esc(parsed.title)}</span>
            ${parsed.sub ? `<span class="rdmDropSub">${esc(parsed.sub)}</span>` : ''}
          </span>
          <span class="rdmDropCheck" aria-hidden="true">${selected ? ICONS.check : ''}</span>
        </button>
      `;
    }).join('');

    popover.innerHTML = `<div class="rdmDropScroll">${listHtml}</div>`;
    layer.appendChild(popover);
    document.body.appendChild(layer);

    const maxLabelLen = options.reduce((m, opt) => Math.max(m, parseOptionDisplay(opt.textContent, opt).title.length), 0);
    positionPopover(popover, anchorRect, options.length, maxLabelLen);

    activeLayer = layer;
    activeSelect = select;
    activeTrigger = trigger;
    trigger.setAttribute('aria-expanded', 'true');
    trigger.classList.add('is-drop-open');

    requestAnimationFrame(() => {
      layer.classList.add('is-open');
      const selEl = popover.querySelector('.rdmDropOption.is-selected');
      if (selEl) selEl.scrollIntoView({ block: 'nearest' });
    });

    layer.addEventListener('pointerdown', (e) => {
      if (e.target === layer) {
        e.preventDefault();
        closeActiveDropdown(false);
      }
    });

    popover.addEventListener('click', (e) => {
      const btn = e.target.closest('.rdmDropOption');
      if (!btn || btn.disabled) return;
      const idx = Number(btn.dataset.optIdx);
      const chosen = select.options[idx];
      if (!chosen || chosen.disabled) return;
      const changed = select.selectedIndex !== idx || select.value !== chosen.value;
      Array.from(select.options).forEach((o, i) => { o.selected = i === idx; });
      select.selectedIndex = idx;
      if (select.value !== chosen.value) select.value = chosen.value;
      syncSelect(select);
      closeActiveDropdown(true);
      if (changed) {
        select.dispatchEvent(new Event('input', { bubbles: true }));
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  }

  function attachSelect(select) {
    if (!select || select[ENHANCED_FLAG] || select.hasAttribute('data-native-select') || select.multiple) return;
    select[ENHANCED_FLAG] = true;

    const wrap = document.createElement('div');
    wrap.className = 'rdmSelectWrap';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'rdmSelectTrigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `
      <span class="rdmSelectTriggerIcon" aria-hidden="true">${ICONS.sliders}</span>
      <span class="rdmSelectTriggerMain">
        <span class="rdmSelectTriggerValue"></span>
        <span class="rdmSelectTriggerMeta" hidden></span>
      </span>
      <span class="rdmSelectChevron" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </span>
    `;

    select.parentNode?.insertBefore(wrap, select);
    wrap.appendChild(trigger);
    wrap.appendChild(select);

    select.classList.add('rdmNativeSelectHidden');
    select.setAttribute('tabindex', '-1');
    select.setAttribute('aria-hidden', 'true');
    select._rdmTrigger = trigger;
    select._rdmWrap = wrap;

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openAnchoredDropdown(select);
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        openAnchoredDropdown(select);
      }
    });

    select.addEventListener('change', () => syncSelect(select));
    select.addEventListener('invalid', (e) => {
      e.preventDefault();
      trigger.focus({ preventScroll: false });
      openAnchoredDropdown(select);
    });

    const form = select.form;
    if (form && !form.__rdmSelectResetBound) {
      form.__rdmSelectResetBound = true;
      form.addEventListener('reset', () => requestAnimationFrame(() => enhanceAll(form)));
    }

    try {
      const valDesc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
      const idxDesc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'selectedIndex');
      if (valDesc?.get && valDesc?.set) {
        Object.defineProperty(select, 'value', {
          configurable: true,
          get() { return valDesc.get.call(this); },
          set(v) { valDesc.set.call(this, v); syncSelect(this); }
        });
      }
      if (idxDesc?.get && idxDesc?.set) {
        Object.defineProperty(select, 'selectedIndex', {
          configurable: true,
          get() { return idxDesc.get.call(this); },
          set(v) { idxDesc.set.call(this, v); syncSelect(this); }
        });
      }
    } catch (_) {}

    const optionObserver = new MutationObserver(() => syncSelect(select));
    optionObserver.observe(select, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'hidden'] });

    syncSelect(select);
  }

  function enhanceAll(root = document) {
    if (!root) return;
    const scope = root instanceof Element || root instanceof Document ? root : document;
    scope.querySelectorAll('select').forEach(sel => {
      if (sel[ENHANCED_FLAG]) syncSelect(sel);
      else attachSelect(sel);
    });
  }

  function start() {
    enhanceAll(document);
    if (globalObserver || !document.body) return;
    globalObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'childList' && m.addedNodes?.length) {
          if (!syncQueued) {
            syncQueued = true;
            requestAnimationFrame(() => {
              syncQueued = false;
              enhanceAll(document);
            });
          }
          break;
        }
      }
    });
    globalObserver.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeLayer) {
        e.preventDefault();
        closeActiveDropdown(true);
      }
    });
    window.addEventListener('resize', () => {
      if (activeLayer) closeActiveDropdown(false);
    });
    window.addEventListener('scroll', (e) => {
      if (!activeLayer) return;
      if (activeLayer.contains(e.target)) return;
      closeActiveDropdown(false);
    }, true);
  }

  window.rdmEnhanceSelects = enhanceAll;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();

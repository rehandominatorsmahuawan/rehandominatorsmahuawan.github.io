/* RDM Colorful Professional Select Dialog System (Public Website & Portals)
   Upgrades every <select> on the Website into a colorful, icon-enhanced trigger
   that opens a vibrant centered dialog box (mobile & desktop).
   Note: The Android APK disables this dialog system and uses styled native dropdowns. */
(() => {
  const ENHANCED_FLAG = '__rdmSiteSelectAttached';
  let activeOverlay = null;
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
    bolt: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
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

  function closeActiveOverlay(restoreFocus = true) {
    if (!activeOverlay) return;
    const { overlay, trigger, cleanup } = activeOverlay;
    activeOverlay = null;
    cleanup?.();
    overlay.classList.remove('is-open');
    setTimeout(() => overlay.remove(), 180);
    if (restoreFocus && trigger?.isConnected) {
      try { trigger.focus({ preventScroll: true }); } catch (_) {}
    }
  }

  function openDialog(select) {
    if (!select || select.disabled || !select.options?.length) return;
    closeActiveOverlay(false);

    const title = resolveSelectTitle(select);
    const kindInfo = resolveSelectKind(select);
    const options = Array.from(select.options);
    const currentValue = select.value;
    const currentIdx = select.selectedIndex;
    const searchable = options.length >= 7 || select.getAttribute('data-searchable') === 'true';

    const overlay = document.createElement('div');
    overlay.className = 'rdmSelectOverlay';
    overlay.setAttribute('role', 'presentation');

    const items = options.map((opt, idx) => {
      const parsed = parseOptionDisplay(opt.textContent, opt);
      const avatarUrl = opt.getAttribute('data-avatar') || resolveAvatar(opt.value);
      const selected = idx === currentIdx || (currentIdx < 0 && opt.value === currentValue);
      const palette = OPTION_PALETTES[idx % OPTION_PALETTES.length];
      return {
        idx,
        value: opt.value,
        disabled: Boolean(opt.disabled),
        rawText: opt.textContent.trim(),
        title: parsed.title,
        sub: parsed.sub,
        isEntity: parsed.isEntity || Boolean(avatarUrl),
        initials: parsed.initials,
        avatarUrl,
        palette,
        iconSvg: pickIconSvg(opt.value, parsed.title),
        selected
      };
    });

    const renderRows = (list) => {
      if (!list.length) return `<div class="rdmSelectEmpty">No matching option found</div>`;
      return list.map(item => `
        <button
          type="button"
          class="rdmSelectOption${item.selected ? ' is-selected' : ''}"
          role="option"
          aria-selected="${item.selected ? 'true' : 'false'}"
          data-opt-idx="${item.idx}"
          style="--opt-bg:${item.palette.bg};--opt-fg:${item.palette.fg};--opt-ring:${item.palette.ring}"
          ${item.disabled ? 'disabled' : ''}
        >
          ${item.isEntity ? `
            <span class="rdmSelectAvatar" aria-hidden="true">
              ${item.avatarUrl ? `<img src="${esc(item.avatarUrl)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}
              <span>${esc(item.initials)}</span>
            </span>
          ` : `
            <span class="rdmSelectOptIcon" aria-hidden="true">${item.iconSvg}</span>
          `}
          <span class="rdmSelectOptionText">
            <span class="rdmSelectOptionTitle">${esc(item.title)}</span>
            ${item.sub ? `<span class="rdmSelectOptionSub">${esc(item.sub)}</span>` : ''}
          </span>
          <span class="rdmSelectCheck" aria-hidden="true">
            ${item.selected ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
          </span>
        </button>
      `).join('');
    };

    overlay.innerHTML = `
      <div class="rdmSelectDialog" role="dialog" aria-modal="true" aria-label="${esc(title)}" data-dialog-kind="${esc(kindInfo.kind)}">
        <div class="rdmSelectHead">
          <div class="rdmSelectHeadText">
            <span class="rdmSelectKicker">${esc(kindInfo.kicker)}</span>
            <h3 class="rdmSelectTitle">${esc(title)}</h3>
            <span class="rdmSelectCount">${items.length} ${items.length === 1 ? 'option' : 'options'}</span>
          </div>
          <button type="button" class="rdmSelectClose" aria-label="Close selector">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        ${searchable ? `
          <div class="rdmSelectSearchWrap">
            <svg class="rdmSelectSearchIcon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="search" class="rdmSelectSearchInput" placeholder="Search ${esc(title.toLowerCase())}..." autocomplete="off">
          </div>
        ` : ''}
        <div class="rdmSelectList" role="listbox" aria-label="${esc(title)}">
          ${renderRows(items)}
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('is-open'));

    const listEl = overlay.querySelector('.rdmSelectList');
    const searchEl = overlay.querySelector('.rdmSelectSearchInput');
    const closeBtn = overlay.querySelector('.rdmSelectClose');
    const trigger = select._rdmTrigger;
    if (trigger) trigger.setAttribute('aria-expanded', 'true');

    const commitChoice = (optIdx) => {
      const idx = Number(optIdx);
      const chosen = select.options[idx];
      if (!chosen || chosen.disabled) return;
      const changed = select.selectedIndex !== idx || select.value !== chosen.value;
      select.selectedIndex = idx;
      if (select.value !== chosen.value) select.value = chosen.value;
      syncSelect(select);
      closeActiveOverlay(true);
      if (changed) {
        select.dispatchEvent(new Event('input', { bubbles: true }));
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    };

    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.rdmSelectOption');
      if (btn && !btn.disabled) commitChoice(btn.dataset.optIdx);
    });

    if (searchEl) {
      searchEl.addEventListener('input', () => {
        const q = searchEl.value.trim().toLowerCase();
        const filtered = q
          ? items.filter(it => `${it.rawText} ${it.title} ${it.sub} ${it.value}`.toLowerCase().includes(q))
          : items;
        listEl.innerHTML = renderRows(filtered);
      });
    }

    closeBtn?.addEventListener('click', () => closeActiveOverlay(true));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeActiveOverlay(true);
    });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeActiveOverlay(true);
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const buttons = Array.from(listEl.querySelectorAll('.rdmSelectOption:not([disabled])'));
        if (!buttons.length) return;
        e.preventDefault();
        const activeIdx = buttons.findIndex(b => b === document.activeElement);
        const nextIdx = e.key === 'ArrowDown'
          ? (activeIdx < buttons.length - 1 ? activeIdx + 1 : 0)
          : (activeIdx > 0 ? activeIdx - 1 : buttons.length - 1);
        buttons[nextIdx]?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown, true);

    activeOverlay = {
      overlay,
      trigger,
      cleanup: () => {
        document.removeEventListener('keydown', onKeyDown, true);
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      }
    };

    setTimeout(() => {
      const selRow = listEl.querySelector('.rdmSelectOption.is-selected');
      if (selRow) selRow.scrollIntoView({ block: 'center', behavior: 'instant' });
      if (searchEl && window.matchMedia?.('(pointer: fine)').matches) {
        searchEl.focus({ preventScroll: true });
      } else {
        (selRow || listEl.querySelector('.rdmSelectOption'))?.focus({ preventScroll: true });
      }
    }, 45);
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
      openDialog(select);
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        openDialog(select);
      }
    });

    select.addEventListener('change', () => syncSelect(select));
    select.addEventListener('invalid', (e) => {
      e.preventDefault();
      trigger.focus({ preventScroll: false });
      openDialog(select);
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
  }

  window.rdmEnhanceSelects = enhanceAll;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();

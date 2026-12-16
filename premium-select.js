/* RDM Premium Select Dialog System (Public Website & Portals)
   Automatically upgrades all <select> dropdowns across Compare Players,
   Gallery, Updates, Forms, and Live Scorer into an interactive, searchable
   bottom sheet (mobile) / centered dialog (desktop). */
(() => {
  const ENHANCED_FLAG = '__rdmSiteSelectAttached';
  let activeOverlay = null;
  let globalObserver = null;
  let syncQueued = false;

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

    const valueEl = trigger.querySelector('.rdmSelectTriggerValue');
    const metaEl = trigger.querySelector('.rdmSelectTriggerMeta');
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

    const isDisabled = Boolean(select.disabled);
    trigger.disabled = isDisabled;
    if (wrap) {
      wrap.classList.toggle('is-disabled', isDisabled);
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
          ${item.disabled ? 'disabled' : ''}
        >
          ${item.isEntity ? `
            <span class="rdmSelectAvatar" aria-hidden="true">
              ${item.avatarUrl ? `<img src="${esc(item.avatarUrl)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}
              <span>${esc(item.initials)}</span>
            </span>
          ` : ''}
          <span class="rdmSelectOptionText">
            <span class="rdmSelectOptionTitle">${esc(item.title)}</span>
            ${item.sub ? `<span class="rdmSelectOptionSub">${esc(item.sub)}</span>` : ''}
          </span>
          <span class="rdmSelectCheck" aria-hidden="true">
            ${item.selected ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
          </span>
        </button>
      `).join('');
    };

    overlay.innerHTML = `
      <div class="rdmSelectDialog" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="rdmSelectHandle" aria-hidden="true"></div>
        <div class="rdmSelectHead">
          <div class="rdmSelectHeadText">
            <span class="rdmSelectKicker">Choose Option</span>
            <h3 class="rdmSelectTitle">${esc(title)}</h3>
            <span class="rdmSelectCount">${items.length} ${items.length === 1 ? 'option' : 'options'}</span>
          </div>
          <button type="button" class="rdmSelectClose" aria-label="Close selector">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        ${searchable ? `
          <div class="rdmSelectSearchWrap">
            <svg class="rdmSelectSearchIcon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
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
      <span class="rdmSelectTriggerMain">
        <span class="rdmSelectTriggerValue"></span>
        <span class="rdmSelectTriggerMeta" hidden></span>
      </span>
      <span class="rdmSelectChevron" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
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

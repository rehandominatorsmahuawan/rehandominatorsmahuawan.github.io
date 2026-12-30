import {
  CLUB_INFO,
  PLAYER_CODES,
  escHtml,
  formatTextCase,
  resolvePlayerImage
} from '../data/roster.js';
import { THEMES } from '../data/themes.js';
import { openExternalUrl, saveImageToDeviceGallery } from '../services/native-bridge.js';
import { enhanceSelects } from './premium-select.js';
import { drawQrOnCanvas } from '../utils/qr.js';
import {
  getEditPinLockoutSeconds,
  isValidFourDigitPin,
  normalizeFourDigitPinInput,
  removePlayerEditPin,
  setPlayerEditPin,
  verifyPlayerEditPin
} from '../services/player-pin.js';

let activeModalStack = [];

export function showToast(message) {
  const el = document.getElementById('rdmToast');
  if (!el) return;
  el.textContent = String(message || '');
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 2200);
}

export function hasOpenOverlay() {
  return Boolean(document.querySelector('.rdmSelectOverlay')) || activeModalStack.length > 0;
}

export function closeTopOverlay() {
  const selectOverlay = document.querySelector('.rdmSelectOverlay');
  if (selectOverlay) {
    const closeBtn = selectOverlay.querySelector('.rdmSelectClose');
    if (closeBtn) closeBtn.click();
    else selectOverlay.remove();
    return true;
  }
  const top = activeModalStack.pop();
  if (top && top.isConnected) {
    top.remove();
    window.dispatchEvent(new CustomEvent('rdm-overlay-closed'));
    return true;
  }
  return false;
}

function registerModal(el) {
  activeModalStack.push(el);
  return () => {
    activeModalStack = activeModalStack.filter(item => item !== el);
    if (el.isConnected) {
      el.remove();
      window.dispatchEvent(new CustomEvent('rdm-overlay-closed'));
    }
  };
}

function isPermErr(err) {
  return err?.code === 'permission-denied' || /Missing (?:or insufficient|cloud) permissions/i.test(String(err?.message || ''));
}

export function openConfirmSheet({ title, message, confirmLabel = 'Confirm', danger = false, onConfirm, onPermissionDenied }) {
  const overlay = document.createElement('div');
  overlay.className = 'sheetOverlay show';
  overlay.innerHTML = `
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <h3>${escHtml(title)}</h3>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <p class="confirmMessage">${escHtml(message)}</p>
      <div class="sheetActions">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="button" class="${danger ? 'btnDanger' : 'btnPrimary'}" data-ok>${escHtml(confirmLabel)}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  const close = registerModal(overlay);
  overlay.querySelector('[data-cancel]').onclick = close;
  overlay.querySelector('[data-close-sheet]').onclick = close;
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.querySelector('[data-ok]').onclick = async e => {
    const btn = e.currentTarget;
    btn.disabled = true;
    try {
      await onConfirm();
      close();
    } catch (err) {
      if (isPermErr(err) && typeof onPermissionDenied === 'function') {
        close();
        onPermissionDenied(err);
        return;
      }
      btn.disabled = false;
      showToast(err?.message || 'Action failed');
    }
  };
}

export function openFormSheet({ title, subtitle = '', fields, submitLabel = 'Save', onSubmit, onPermissionDenied }) {
  const overlay = document.createElement('div');
  overlay.className = 'sheetOverlay show';

  const fieldsHtml = fields.map(f => {
    const req = f.required ? 'required' : '';
    const val = escHtml(f.value ?? '');
    if (f.type === 'textarea') {
      return `
        <label class="fieldBlock">
          <span>${escHtml(f.label)}</span>
          <textarea name="${escHtml(f.name)}" rows="${f.rows || 4}" placeholder="${escHtml(f.placeholder || '')}" ${req}>${val}</textarea>
        </label>
      `;
    }
    if (f.type === 'select') {
      const opts = (f.options || []).map(o => {
        const optVal = typeof o === 'object' ? o.value : o;
        const optLabel = typeof o === 'object' ? o.label : o;
        const sel = String(optVal) === String(f.value ?? '') ? 'selected' : '';
        return `<option value="${escHtml(optVal)}" ${sel}>${escHtml(optLabel)}</option>`;
      }).join('');
      return `
        <label class="fieldBlock">
          <span>${escHtml(f.label)}</span>
          <select name="${escHtml(f.name)}">${opts}</select>
        </label>
      `;
    }
    if (f.type === 'checkbox') {
      return `
        <label class="checkboxRow">
          <input type="checkbox" name="${escHtml(f.name)}" ${f.checked ? 'checked' : ''}>
          <span>${escHtml(f.label)}</span>
        </label>
      `;
    }
    if (f.type === 'file') {
      return `
        <label class="fieldBlock">
          <span>${escHtml(f.label)}</span>
          <input type="file" name="${escHtml(f.name)}" accept="image/*" ${req}>
        </label>
      `;
    }
    return `
      <label class="fieldBlock">
        <span>${escHtml(f.label)}</span>
        <input type="${escHtml(f.type || 'text')}" name="${escHtml(f.name)}" value="${val}" placeholder="${escHtml(f.placeholder || '')}" ${req}>
      </label>
    `;
  }).join('');

  overlay.innerHTML = `
    <form class="sheetCard formSheet" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${escHtml(title)}</h3>
          ${subtitle ? `<p class="sheetSub">${escHtml(subtitle)}</p>` : ''}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="formStack">${fieldsHtml}</div>
      <div class="sheetFooterSticky">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="submit" class="btnPrimary">${escHtml(submitLabel)}</button>
      </div>
    </form>
  `;

  document.body.appendChild(overlay);
  enhanceSelects(overlay);
  const close = registerModal(overlay);
  overlay.querySelector('[data-cancel]').onclick = close;
  overlay.querySelector('[data-close-sheet]').onclick = close;
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

  overlay.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const submitBtn = formEl.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    try {
      const data = {};
      fields.forEach(f => {
        const inp = formEl.elements[f.name];
        if (!inp) return;
        if (f.type === 'checkbox') data[f.name] = inp.checked;
        else if (f.type === 'file') data[f.name] = inp.files?.[0] || null;
        else if (f.type === 'textarea') data[f.name] = String(inp.value ?? '').replace(/\r\n?/g, '\n').replace(/^\n+|\s+$/g, '');
        else data[f.name] = String(inp.value ?? '').trim();
      });
      await onSubmit(data);
      close();
    } catch (err) {
      if (isPermErr(err) && typeof onPermissionDenied === 'function') {
        close();
        onPermissionDenied(err);
        return;
      }
      submitBtn.disabled = false;
      showToast(err?.message || 'Save failed');
    }
  };
}

export function openThemeSheet({ currentTheme, onSelectTheme }) {
  const overlay = document.createElement('div');
  overlay.className = 'sheetOverlay show';

  overlay.innerHTML = `
    <div class="sheetCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>App Appearance</h3>
          <p class="sheetSub">4 clean decorated team palettes — 2 Light &amp; 2 Dark</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="themeChoiceList">
        ${THEMES.map(t => `
          <button type="button" class="themeChoiceRow ${currentTheme === t.id ? 'active' : ''}" data-pick-theme="${t.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${t.swatches.map(c => `<span style="background:${c}"></span>`).join('')}
            </div>
            <div class="themeChoiceCopy">
              <strong>${escHtml(t.label)}</strong>
              <span>${escHtml(t.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${currentTheme === t.id ? 'Active' : (t.dark ? 'Dark' : 'Light')}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  const close = registerModal(overlay);
  overlay.querySelector('[data-close-sheet]').onclick = close;
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.querySelectorAll('[data-pick-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
      onSelectTheme(btn.dataset.pickTheme);
      close();
    });
  });
}

export function openLightbox(src, caption = '') {
  const overlay = document.createElement('div');
  overlay.className = 'lightboxOverlay show';
  overlay.innerHTML = `
    <div class="lightboxTopBar">
      <div class="lightboxLeft">
        <button type="button" class="iconCloseBtn darkSurface" aria-label="Back">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span class="lightboxCaption">${escHtml(caption || 'Team Gallery')}</span>
      </div>
    </div>
    <div class="lightboxCanvas">
      <img src="${escHtml(src)}" alt="${escHtml(caption || 'Gallery image')}" referrerPolicy="no-referrer">
    </div>
  `;
  document.body.appendChild(overlay);
  const close = registerModal(overlay);
  overlay.querySelector('.iconCloseBtn').onclick = close;
  overlay.addEventListener('click', e => {
    if (e.target === overlay || e.target.classList.contains('lightboxCanvas')) close();
  });
}

export function openAvatarCropper({ onSaveDataUrl }) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = () => {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const overlay = document.createElement('div');
        overlay.className = 'sheetOverlay show';
        overlay.innerHTML = `
          <div class="sheetCard cropSheet" role="dialog" aria-modal="true">
            <div class="sheetHandle"></div>
            <div class="sheetHeader">
              <div>
                <h3>Adjust Profile Photo</h3>
                <p class="sheetSub">Drag to center and slide zoom</p>
              </div>
              <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
            </div>
            <div class="cropStageWrap">
              <canvas id="rdmCropCanvas" width="300" height="300"></canvas>
            </div>
            <label class="fieldBlock">
              <span>Zoom</span>
              <input id="rdmCropZoom" type="range" min="1" max="3" step="0.02" value="1">
            </label>
            <div class="sheetActions">
              <button type="button" class="btnSecondary" data-cancel>Cancel</button>
              <button type="button" class="btnPrimary" data-save>Save Photo</button>
            </div>
          </div>
        `;
        document.body.appendChild(overlay);
        const close = registerModal(overlay);
        overlay.querySelector('[data-close-sheet]').onclick = close;
        const canvas = overlay.querySelector('#rdmCropCanvas');
        const zoomInp = overlay.querySelector('#rdmCropZoom');
        const ctx = canvas.getContext('2d');
        const crop = { scale: 1, x: 0, y: 0, drag: false, lx: 0, ly: 0 };

        const draw = () => {
          ctx.clearRect(0, 0, 300, 300);
          const base = Math.max(300 / img.width, 300 / img.height);
          const sc = base * crop.scale;
          const w = img.width * sc;
          const h = img.height * sc;
          const x = (300 - w) / 2 + crop.x;
          const y = (300 - h) / 2 + crop.y;
          ctx.save();
          ctx.beginPath();
          ctx.arc(150, 150, 146, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(img, x, y, w, h);
          ctx.restore();
        };
        draw();

        zoomInp.oninput = e => {
          crop.scale = Number(e.target.value) || 1;
          draw();
        };
        canvas.onpointerdown = e => {
          crop.drag = true;
          crop.lx = e.clientX;
          crop.ly = e.clientY;
          canvas.setPointerCapture(e.pointerId);
        };
        canvas.onpointermove = e => {
          if (!crop.drag) return;
          crop.x += e.clientX - crop.lx;
          crop.y += e.clientY - crop.ly;
          crop.lx = e.clientX;
          crop.ly = e.clientY;
          draw();
        };
        canvas.onpointerup = () => { crop.drag = false; };

        overlay.querySelector('[data-cancel]').onclick = close;
        overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

        overlay.querySelector('[data-save]').onclick = async e => {
          const btn = e.currentTarget;
          btn.disabled = true;
          try {
            const out = document.createElement('canvas');
            out.width = 320;
            out.height = 320;
            out.getContext('2d').drawImage(canvas, 0, 0, 320, 320);
            const dataUrl = out.toDataURL('image/jpeg', 0.72);
            await onSaveDataUrl(dataUrl);
            close();
          } catch (err) {
            btn.disabled = false;
            showToast(err?.message || 'Photo save failed');
          }
        };
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

export async function downloadPlayerProfileCard({
  player,
  stat = null,
  availability = '',
  potmCount = 0,
  brandLogo
}) {
  try {
    if (document.fonts?.ready) {
      await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 400))]);
    }
  } catch (_) {}

  const W = 1080;
  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');

  const wrapLines = (ctx2d, rawText, maxW, font) => {
    ctx2d.font = font;
    const paragraphs = String(rawText || '').replace(/\r/g, '').split('\n');
    const out = [];
    for (const para of paragraphs) {
      const trimmed = para.trim();
      if (!trimmed) {
        if (out.length && out[out.length - 1] !== '') out.push('');
        continue;
      }
      const words = trimmed.split(/\s+/);
      let line = '';
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx2d.measureText(test).width <= maxW) {
          line = test;
        } else {
          if (line) out.push(line);
          if (ctx2d.measureText(word).width <= maxW) {
            line = word;
          } else {
            let chunk = '';
            for (const ch of word) {
              if (ctx2d.measureText(chunk + ch).width <= maxW) {
                chunk += ch;
              } else {
                if (chunk) out.push(chunk);
                chunk = ch;
              }
            }
            line = chunk;
          }
        }
      }
      if (line) out.push(line);
    }
    while (out.length && out[out.length - 1] === '') out.pop();
    return out;
  };

  const code = PLAYER_CODES[player.id] || player.id;
  const fullName = formatTextCase(player.name || 'RDM Player');
  const roleLabel = formatTextCase(player.role || 'Squad Member');
  const detailText = formatTextCase(player.detail || '');
  const nickText = formatTextCase(player.nick || '');
  const statusText = formatTextCase(availability || 'Squad Member');
  const bioText = formatTextCase(player.bio || '');
  const socials = (Array.isArray(player.socials) ? player.socials : []).filter(s => s && (typeof s === 'string' || s.url || s.name));

  const nameLines = wrapLines(mctx, fullName, 840, '700 48px "Outfit", "Plus Jakarta Sans", sans-serif');
  const detailLines = detailText
    ? wrapLines(mctx, detailText, 820, '500 22px "Plus Jakarta Sans", sans-serif')
    : [];
  const bioLines = bioText
    ? wrapLines(mctx, bioText, 856, '500 22px "Plus Jakarta Sans", sans-serif')
    : [];

  // Calculate dynamic Apple card layout heights
  const nameBlockH = Math.max(1, nameLines.length) * 56;
  const detailBlockH = detailLines.length ? (detailLines.length * 32 + 12) : 0;
  const nickBlockH = nickText ? 34 : 0;
  const potmPillH = potmCount > 0 ? 44 : 0;
  const heroH = 440 + nameBlockH + detailBlockH + nickBlockH + potmPillH;

  const metaStripH = 114;
  const statsSectionH = 386;
  const bioCardH = bioLines.length
    ? (96 + bioLines.length * 32)
    : 120;
  const socialsRows = socials.length ? Math.ceil(socials.length / 2) : 0;
  const socialsSectionH = socialsRows ? (88 + socialsRows * 80) : 0;
  const footerH = 148;

  const cardInnerStart = 68;
  const gap = 24;
  let totalCardH = 24 + heroH + gap + metaStripH + gap + statsSectionH + gap + bioCardH;
  if (socialsSectionH) totalCardH += gap + socialsSectionH;
  totalCardH += gap + footerH;

  const H = Math.max(1520, totalCardH + 88);
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  const loadImg = async src => {
    const clean = String(src || '').trim();
    if (!clean) throw new Error('empty image');

    const loadElement = resolvedSrc => new Promise((res, rej) => {
      const im = new Image();
      if (!resolvedSrc.startsWith('data:') && !resolvedSrc.startsWith('blob:')) {
        im.crossOrigin = 'anonymous';
      }
      const timer = setTimeout(() => rej(new Error('image timeout')), 6500);
      im.onload = () => {
        clearTimeout(timer);
        res(im);
      };
      im.onerror = () => {
        clearTimeout(timer);
        rej(new Error('image load failed'));
      };
      im.src = resolvedSrc;
    });

    if (/^https?:\/\//i.test(clean) && typeof fetch === 'function') {
      const ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const ft = ac ? setTimeout(() => { try { ac.abort(); } catch (_) {} }, 6000) : null;
      try {
        const resp = await fetch(clean, { mode: 'cors', credentials: 'omit', cache: 'no-store', signal: ac?.signal });
        if (resp.ok) {
          const b = await resp.blob();
          const objUrl = URL.createObjectURL(b);
          tempObjectUrls.push(objUrl);
          return await loadElement(objUrl);
        }
      } catch (_) {
        // Fallback to direct image attempt or crest/monogram below
      } finally {
        if (ft) clearTimeout(ft);
      }
    }

    return await loadElement(clean);
  };

  const tempObjectUrls = [];
  try {
    const roundRectPath = (x, y, w, h, r) => {
      const rad = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.arcTo(x + w, y, x + w, y + h, rad);
      ctx.arcTo(x + w, y + h, x, y + h, rad);
      ctx.arcTo(x, y + h, x, y, rad);
      ctx.arcTo(x, y, x + w, y, rad);
      ctx.closePath();
    };

    const drawBox = (x, y, w, h, r, fill, stroke, lineWidth = 1.5) => {
      roundRectPath(x, y, w, h, r);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
    };

    // Apple Titanium Outer Backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#E9EAF0');
    bg.addColorStop(0.45, '#F5F5F7');
    bg.addColorStop(1, '#E6E7ED');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle ambient top tint
    const glow = ctx.createRadialGradient(W / 2, 160, 40, W / 2, 160, 560);
    glow.addColorStop(0, 'rgba(200, 30, 37, 0.10)');
    glow.addColorStop(1, 'rgba(200, 30, 37, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, 720);

    // Outer Floating Championship Card Shell with metallic brass frame
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 16;
    drawBox(44, 44, W - 88, H - 88, 44, '#FFFFFF', null);
    ctx.restore();
    const outerGold = ctx.createLinearGradient(44, 44, W - 44, H - 44);
    outerGold.addColorStop(0, '#D4AF37');
    outerGold.addColorStop(0.5, '#C81E25');
    outerGold.addColorStop(1, '#D4AF37');
    drawBox(44, 44, W - 88, H - 88, 44, null, outerGold, 3);

    // 1. Dark Obsidian-Crimson-Gold Stadium Hero Banner
    const heroX = 68;
    const heroY = cardInnerStart;
    const heroW = W - 136;
    ctx.save();
    roundRectPath(heroX, heroY, heroW, heroH, 34);
    ctx.clip();

    const heroGrad = ctx.createLinearGradient(heroX, heroY, heroX + heroW, heroY + heroH);
    heroGrad.addColorStop(0, '#090B12');
    heroGrad.addColorStop(0.52, '#1D0A12');
    heroGrad.addColorStop(1, '#10162B');
    ctx.fillStyle = heroGrad;
    ctx.fillRect(heroX, heroY, heroW, heroH);

    // Diagonal gold speed stripes
    ctx.strokeStyle = 'rgba(245, 200, 105, 0.045)';
    ctx.lineWidth = 26;
    for (let i = heroX - 240; i < heroX + heroW + 240; i += 108) {
      ctx.beginPath();
      ctx.moveTo(i, heroY + heroH);
      ctx.lineTo(i + 280, heroY);
      ctx.stroke();
    }

    // Subtle micro-dot broadcast grid
    ctx.fillStyle = 'rgba(255, 255, 255, 0.032)';
    for (let gx = heroX + 24; gx < heroX + heroW - 12; gx += 28) {
      for (let gy = heroY + 24; gy < heroY + heroH - 12; gy += 28) {
        ctx.beginPath();
        ctx.arc(gx, gy, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const portraitGlow = ctx.createRadialGradient(W / 2, heroY + 240, 20, W / 2, heroY + 240, 360);
    portraitGlow.addColorStop(0, 'rgba(245, 200, 105, 0.24)');
    portraitGlow.addColorStop(0.5, 'rgba(225, 29, 72, 0.26)');
    portraitGlow.addColorStop(1, 'rgba(225, 29, 72, 0)');
    ctx.fillStyle = portraitGlow;
    ctx.fillRect(heroX, heroY, heroW, heroH);

    // Top specular brass bar
    const topBrass = ctx.createLinearGradient(heroX + 80, 0, heroX + heroW - 80, 0);
    topBrass.addColorStop(0, 'rgba(245,200,105,0)');
    topBrass.addColorStop(0.5, 'rgba(253,230,138,0.92)');
    topBrass.addColorStop(1, 'rgba(245,200,105,0)');
    ctx.fillStyle = topBrass;
    ctx.fillRect(heroX + 80, heroY + 1, heroW - 160, 3.5);

    // Golden broadcast L-corner ticks inside hero
    ctx.save();
    ctx.strokeStyle = 'rgba(253, 230, 138, 0.58)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    const tl = 22;
    const ox = heroX + 18;
    const oy = heroY + 18;
    const ow = heroW - 36;
    const oh = heroH - 36;
    ctx.beginPath();
    ctx.moveTo(ox, oy + tl); ctx.lineTo(ox, oy); ctx.lineTo(ox + tl, oy);
    ctx.moveTo(ox + ow - tl, oy); ctx.lineTo(ox + ow, oy); ctx.lineTo(ox + ow, oy + tl);
    ctx.moveTo(ox, oy + oh - tl); ctx.lineTo(ox, oy + oh); ctx.lineTo(ox + tl, oy + oh);
    ctx.moveTo(ox + ow - tl, oy + oh); ctx.lineTo(ox + ow, oy + oh); ctx.lineTo(ox + ow, oy + oh - tl);
    ctx.stroke();
    ctx.restore();

    // Hero Top Bar (Circular Gold-Ringed Crest + Team Title + Code Pill)
    let logo = null;
    try { logo = await loadImg(brandLogo || CLUB_INFO.logoPath); } catch (_) {
      try { logo = await loadImg(CLUB_INFO.logoPath); } catch (_) {}
    }
    if (logo) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(heroX + 60, heroY + 56, 26, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(logo, heroX + 34, heroY + 30, 52, 52);
      ctx.restore();
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.arc(heroX + 60, heroY + 56, 28, 0, Math.PI * 2);
      ctx.fillStyle = '#C81E25';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 18px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('RDM', heroX + 60, heroY + 62);
      ctx.restore();
    }
    ctx.strokeStyle = '#F5C869';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(heroX + 60, heroY + 56, 28, 0, Math.PI * 2);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 24px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Rehan Dominators Mahuawan', heroX + 102, heroY + 52);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Official Cricket Team · Mahuawan, Gopalganj, Bihar', heroX + 102, heroY + 75);

    const badgeText = `${code} · ${player.id}`;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    const badgeW = Math.max(150, ctx.measureText(badgeText).width + 36);
    drawBox(heroX + heroW - badgeW - 30, heroY + 34, badgeW, 40, 20, 'rgba(255,255,255,0.10)', 'rgba(255,255,255,0.22)', 1.5);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText(badgeText, heroX + heroW - badgeW / 2 - 30, heroY + 60);

    // Portrait Circle
    let avatar = null;
    try {
      avatar = await loadImg(resolvePlayerImage(player.image, brandLogo));
    } catch (_) {
      avatar = logo;
    }
    const avatarY = heroY + 236;
    const avatarR = 118;
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, avatarY, avatarR, 0, Math.PI * 2);
    ctx.fillStyle = '#18181B';
    ctx.fill();
    ctx.clip();
    if (avatar) {
      const sc = Math.max((avatarR * 2) / avatar.width, (avatarR * 2) / avatar.height);
      ctx.drawImage(avatar, W / 2 - (avatar.width * sc) / 2, avatarY - (avatar.height * sc) / 2, avatar.width * sc, avatar.height * sc);
    } else {
      const initials = fullName.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'RD';
      ctx.fillStyle = '#E11D48';
      ctx.fillRect(W / 2 - avatarR, avatarY - avatarR, avatarR * 2, avatarR * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 72px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(initials, W / 2, avatarY + 24);
    }
    ctx.restore();
    const dpRing = ctx.createLinearGradient(W / 2 - avatarR, avatarY - avatarR, W / 2 + avatarR, avatarY + avatarR);
    dpRing.addColorStop(0, '#FDE68A');
    dpRing.addColorStop(0.5, '#E11D48');
    dpRing.addColorStop(1, '#F5C869');
    ctx.strokeStyle = dpRing;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(W / 2, avatarY, avatarR + 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.save();
    ctx.setLineDash([10, 7]);
    ctx.strokeStyle = 'rgba(253, 230, 138, 0.52)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(W / 2, avatarY, avatarR + 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Role Pill just below portrait
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    const rolePillW = Math.min(heroW - 80, Math.max(200, ctx.measureText(roleLabel).width + 48));
    drawBox(W / 2 - rolePillW / 2, heroY + 372, rolePillW, 38, 19, 'rgba(225, 29, 72, 0.24)', 'rgba(253, 164, 175, 0.45)', 1.5);
    ctx.fillStyle = '#FECDD3';
    ctx.textAlign = 'center';
    ctx.fillText(roleLabel, W / 2, heroY + 397);

    // Player Name
    let hy = heroY + 462;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 48px "Outfit", "Plus Jakarta Sans", sans-serif';
    for (const line of nameLines) {
      ctx.fillText(line, W / 2, hy);
      hy += 56;
    }

    if (potmCount > 0) {
      const potmLabel = `★ ${potmCount}× Player of the Match`;
      ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
      const pw = Math.max(210, ctx.measureText(potmLabel).width + 40);
      drawBox(W / 2 - pw / 2, hy - 22, pw, 36, 18, 'rgba(245, 158, 11, 0.22)', 'rgba(251, 191, 36, 0.5)', 1.5);
      ctx.fillStyle = '#FDE68A';
      ctx.fillText(potmLabel, W / 2, hy + 2);
      hy += 44;
    }

    if (nickText) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Nickname: "${nickText}"`, W / 2, hy);
      hy += 34;
    }

    if (detailLines.length) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
      ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
      for (const line of detailLines) {
        ctx.fillText(line, W / 2, hy + 6);
        hy += 32;
      }
    }

    ctx.restore();
    drawBox(heroX, heroY, heroW, heroH, 34, null, 'rgba(255,255,255,0.12)', 1.5);

    let curY = heroY + heroH + gap;

    // 2. Identity Metadata Bento Strip (4 equal Apple cells)
    const metaItems = [
      ['PLAYER CODE', code],
      ['SQUAD ID', player.id || '—'],
      ['JERSEY NO', player.jersey ? `#${player.jersey}` : '—'],
      ['MATCH STATUS', statusText]
    ];
    const cellW4 = (heroW - 36) / 4;
    metaItems.forEach(([k, v], i) => {
      const cx = heroX + i * (cellW4 + 12);
      drawBox(cx, curY, cellW4, metaStripH, 22, '#F5F5F7', '#E4E4EA', 1.5);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#C81E25';
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(k, cx + cellW4 / 2, curY + 38);
      ctx.fillStyle = '#0F172A';
      ctx.font = v.length > 10 ? '700 20px "Outfit", sans-serif' : '700 24px "JetBrains Mono", monospace';
      ctx.fillText(v, cx + cellW4 / 2, curY + 78, cellW4 - 20);
    });

    curY += metaStripH + gap;

    // 3. Verified Career Statistics Section
    drawBox(heroX, curY, heroW, statsSectionH, 28, '#F5F5F7', '#E4E4EA', 1.5);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#C81E25';
    ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('PERFORMANCE RECORD', heroX + 28, curY + 38);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 26px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Verified Career Statistics', heroX + 28, curY + 70);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#64748B';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText(stat ? 'OFFICIAL MATCH STATS' : 'SEASON LOG READY', heroX + heroW - 28, curY + 56);

    const primaryStats = [
      ['MATCHES', String(Number(stat?.matches || 0))],
      ['RUNS SCORED', String(Number(stat?.runs || 0))],
      ['HIGH SCORE', String(Number(stat?.highScore || 0))],
      ['WICKETS', String(Number(stat?.wickets || 0))]
    ];
    const statCardW = (heroW - 56 - 36) / 4;
    const statRowY = curY + 94;
    primaryStats.forEach(([label, val], i) => {
      const sx = heroX + 28 + i * (statCardW + 12);
      drawBox(sx, statRowY, statCardW, 118, 20, '#FFFFFF', '#E4E4EA', 1.5);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 42px "Outfit", sans-serif';
      ctx.fillText(val, sx + statCardW / 2, statRowY + 62);
      ctx.fillStyle = '#64748B';
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(label, sx + statCardW / 2, statRowY + 94);
    });

    const secondaryStats = [
      ['BALLS FACED', String(Number(stat?.ballsFaced || 0))],
      ['4s / 6s', `${Number(stat?.fours || 0)} / ${Number(stat?.sixes || 0)}`],
      ['50s / 100s', `${Number(stat?.fifties || 0)} / ${Number(stat?.hundreds || 0)}`],
      ['STRIKE RATE', String(Number(stat?.strikeRate || 0))],
      ['ECONOMY', String(Number(stat?.economy || 0))],
      ['BEST BOWLING', String(stat?.bestBowling || '—')],
      ['RUN OUTS', String(Number(stat?.runOuts || 0))],
      ['POTM AWARDS', String(potmCount)]
    ];
    const subCellW = (heroW - 56 - 36) / 4;
    const subRowY = statRowY + 134;
    secondaryStats.forEach(([label, val], idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const bx = heroX + 28 + col * (subCellW + 12);
      const by = subRowY + row * 68;
      drawBox(bx, by, subCellW, 58, 16, '#FFFFFF', '#E4E4EA', 1.2);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#64748B';
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(label, bx + 12, by + 34);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillText(val, bx + subCellW - 12, by + 35);
    });

    curY += statsSectionH + gap;

    // 4. Full Player Biography & Profile Section (Zero truncation)
    drawBox(heroX, curY, heroW, bioCardH, 28, '#F5F5F7', '#E4E4EA', 1.5);
    drawBox(heroX + 24, curY + 26, 6, bioCardH - 52, 3, '#C81E25', null);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#C81E25';
    ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ABOUT PLAYER', heroX + 44, curY + 42);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 22px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Player Biography & Squad Profile', heroX + 44, curY + 70);

    if (bioLines.length) {
      ctx.fillStyle = '#334155';
      ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
      let by = curY + 104;
      for (const line of bioLines) {
        if (line) ctx.fillText(line, heroX + 44, by);
        by += 32;
      }
    } else {
      ctx.fillStyle = '#475569';
      ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Official squad member of Rehan Dominators Mahuawan (${roleLabel}).`, heroX + 44, curY + 102);
    }

    curY += bioCardH + gap;

    // 5. Official Social Links (if player has socials)
    if (socialsSectionH) {
      drawBox(heroX, curY, heroW, socialsSectionH, 28, '#F5F5F7', '#E4E4EA', 1.5);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#C81E25';
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('OFFICIAL CONNECTIONS', heroX + 28, curY + 38);
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 22px "Outfit", sans-serif';
      ctx.fillText('Verified Social Profiles', heroX + 28, curY + 66);

      const socW = (heroW - 56 - 14) / 2;
      socials.forEach((s, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const sx = heroX + 28 + col * (socW + 14);
        const sy = curY + 84 + row * 74;
        const sName = formatTextCase(typeof s === 'string' ? `Social ${idx + 1}` : (s.name || `Social ${idx + 1}`));
        const sUrl = String(typeof s === 'string' ? s : (s.url || '')).replace(/^https?:\/\//i, '').replace(/\/$/, '');
        drawBox(sx, sy, socW, 64, 18, '#FFFFFF', '#E4E4EA', 1.2);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(sName, sx + 18, sy + 27, socW - 36);
        ctx.fillStyle = '#64748B';
        ctx.font = '500 14px "JetBrains Mono", monospace';
        ctx.fillText(sUrl || 'Verified RDM Link', sx + 18, sy + 49, socW - 36);
      });
      curY += socialsSectionH + gap;
    }

    // 6. Apple Collector Footer + Scannable QR Profile Link
    ctx.strokeStyle = '#E4E4EA';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(heroX, curY + 4);
    ctx.lineTo(heroX + heroW, curY + 4);
    ctx.stroke();

    const qrUrl = `${CLUB_INFO.websiteUrl}#player=${encodeURIComponent(player.id || '')}`;
    const qrBoxSize = 104;
    const qrBoxX = heroX + heroW - qrBoxSize - 10;
    const qrBoxY = curY + 18;
    try {
      drawBox(qrBoxX - 6, qrBoxY - 6, qrBoxSize + 12, qrBoxSize + 12, 14, '#FFFFFF', '#D4D4DD', 1.5);
      drawQrOnCanvas(ctx, qrUrl, qrBoxX, qrBoxY, qrBoxSize, { fg: '#0F172A', bg: '#FFFFFF', quietModules: 2 });
    } catch (_) {}

    ctx.textAlign = 'left';
    ctx.fillStyle = '#B45309';
    ctx.font = '700 19px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ONE TEAM · ONE DREAM · ONE DOMINATION', heroX + 8, curY + 44);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.fillText('REHAN DOMINATORS MAHUWAN · EST. 2024', heroX + 8, curY + 74);
    ctx.fillStyle = '#64748B';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Scan QR on right for Live Stats & Official Squad Profile', heroX + 8, curY + 102);

    const fileName = `${player.id}-${String(player.name || 'PLAYER').replace(/\s+/g, '-')}-RDM-CARD.png`;
    let blob = null;
    try {
      blob = await new Promise(resolve => {
        try { c.toBlob(resolve, 'image/png'); } catch (_) { resolve(null); }
      });
    } catch (_) {}

    let dataUrl = '';
    try {
      dataUrl = c.toDataURL('image/png');
    } catch (_) {
      if (blob && typeof FileReader !== 'undefined') {
        dataUrl = await new Promise(res => {
          const fr = new FileReader();
          fr.onload = () => res(String(fr.result || ''));
          fr.onerror = () => res('');
          fr.readAsDataURL(blob);
        });
      }
    }

    const saveRes = await saveImageToDeviceGallery({ dataUrl, blob, fileName, playerId: player.id });
    if (saveRes?.method === 'gallery') {
      showToast('Player card saved to Gallery');
    } else if (saveRes?.method === 'share') {
      showToast('Choose Photos / Gallery to save card');
    } else if (saveRes?.method === 'downloads') {
      showToast('Player card saved to Downloads');
    } else if (saveRes?.method === 'cancelled') {
      showToast('Card save cancelled');
    } else if (saveRes?.method === 'preview') {
      openPlayerCardPreviewSheet({
        dataUrl: saveRes.dataUrl || dataUrl,
        blob: saveRes.blob || blob,
        fileName: saveRes.fileName || fileName,
        playerName: fullName,
        playerId: saveRes.playerId || player.id
      });
    } else {
      showToast('Unable to save card to Gallery');
    }
  } finally {
    setTimeout(() => {
      tempObjectUrls.forEach(u => {
        try { URL.revokeObjectURL(u); } catch (_) {}
      });
    }, 4000);
  }
}

export async function downloadMatchPosterCard({ match, liveState = null, brandLogo = '' }) {
  if (!match) {
    showToast('Match record unavailable');
    return;
  }
  try {
    if (document.fonts?.ready) {
      await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 450))]);
    }
  } catch (_) {}

  const W = 1080;
  const H = 1350;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  const roundRectPath = (x, y, w, h, r) => {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  };

  const drawBox = (x, y, w, h, r, fill, stroke, lw = 1.5) => {
    roundRectPath(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  };

  const loadImg = src => new Promise((res, rej) => {
    if (!src) return rej(new Error('empty'));
    const im = new Image();
    if (!src.startsWith('data:') && !src.startsWith('blob:')) im.crossOrigin = 'anonymous';
    const tm = setTimeout(() => rej(new Error('timeout')), 5000);
    im.onload = () => { clearTimeout(tm); res(im); };
    im.onerror = () => { clearTimeout(tm); rej(new Error('failed')); };
    im.src = src;
  });

  // Outer canvas background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0F1117');
  bg.addColorStop(0.5, '#190B11');
  bg.addColorStop(1, '#0F1117');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  drawBox(38, 38, W - 76, H - 76, 36, '#FFFFFF', '#E2E4EB', 2);

  // Dark stadium header
  const heroX = 64;
  const heroY = 64;
  const heroW = W - 128;
  const heroH = 420;
  ctx.save();
  roundRectPath(heroX, heroY, heroW, heroH, 28);
  ctx.clip();
  const hGrad = ctx.createLinearGradient(heroX, heroY, heroX + heroW, heroY + heroH);
  hGrad.addColorStop(0, '#101218');
  hGrad.addColorStop(0.6, '#230A13');
  hGrad.addColorStop(1, '#3D0F1C');
  ctx.fillStyle = hGrad;
  ctx.fillRect(heroX, heroY, heroW, heroH);

  let logo = null;
  try { logo = await loadImg(brandLogo || CLUB_INFO.logoPath); } catch (_) {
    try { logo = await loadImg(CLUB_INFO.logoPath); } catch (_) {}
  }
  if (logo) {
    ctx.save();
    ctx.drawImage(logo, heroX + 30, heroY + 26, 56, 56);
    ctx.restore();
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 22px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('REHAN DOMINATORS MAHUAWAN', heroX + 98, heroY + 50);
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('OFFICIAL MATCH RESULT POSTER · GOPALGANJ, BIHAR', heroX + 98, heroY + 72);

  const badgeTxt = formatTextCase(match.tournament || match.matchType || 'OFFICIAL MATCH').slice(0, 30);
  ctx.font = '700 14px "JetBrains Mono", monospace';
  const bw = Math.min(340, Math.max(150, ctx.measureText(badgeTxt).width + 32));
  drawBox(heroX + heroW - bw - 26, heroY + 34, bw, 36, 18, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.25)', 1.2);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F8FAFC';
  ctx.fillText(badgeTxt, heroX + heroW - bw / 2 - 26, heroY + 57);

  // Venue & Date line
  const dateVenue = [formatTextCase(match.date || match.matchDate || ''), formatTextCase(match.venueName || match.venue || 'Mahuawan Ground')].filter(Boolean).join(' · ');
  ctx.fillStyle = '#FCA5A5';
  ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(dateVenue.slice(0, 68), W / 2, heroY + 128);

  // RDM vs Opponent
  const oppName = formatTextCase(match.opponent || 'Opponent XI').slice(0, 24);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 34px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`RDM  vs  ${oppName}`, W / 2, heroY + 178);

  // Split Score Cards
  const scW = (heroW - 76) / 2;
  const scY = heroY + 206;
  drawBox(heroX + 26, scY, scW, 128, 20, 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.18)', 1.2);
  drawBox(heroX + 50 + scW, scY, scW, 128, 20, 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.18)', 1.2);

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('REHAN DOMINATORS', heroX + 26 + scW / 2, scY + 34);
  ctx.fillText(oppName.toUpperCase(), heroX + 50 + scW + scW / 2, scY + 34);

  const ourScoreStr = String(match.ourScore || (liveState ? `${liveState.s?.R?.r ?? 0}/${liveState.s?.R?.w ?? 0}` : '—'));
  const oppScoreStr = String(match.oppScore || (liveState ? `${liveState.s?.O?.r ?? 0}/${liveState.s?.O?.w ?? 0}` : '—'));
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 44px "JetBrains Mono", monospace';
  ctx.fillText(ourScoreStr, heroX + 26 + scW / 2, scY + 86);
  ctx.fillText(oppScoreStr, heroX + 50 + scW + scW / 2, scY + 86);

  const ourOv = match.ourOvers ? `${match.ourOvers} Ov` : (match.overs ? `${match.overs} Ov` : '');
  const oppOv = match.oppOvers ? `${match.oppOvers} Ov` : (match.overs ? `${match.overs} Ov` : '');
  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  if (ourOv) ctx.fillText(ourOv, heroX + 26 + scW / 2, scY + 112);
  if (oppOv) ctx.fillText(oppOv, heroX + 50 + scW + scW / 2, scY + 112);

  // Result Margin Banner
  const resText = formatTextCase([match.result, match.margin].filter(Boolean).join(' · ') || match.matchStatus || 'Match Result');
  const won = /won|win|victory|champion/i.test(String(match.result || ''));
  drawBox(heroX + 26, heroY + 352, heroW - 52, 48, 14, won ? 'rgba(16, 185, 129, 0.24)' : 'rgba(225, 29, 72, 0.28)', won ? 'rgba(52, 211, 153, 0.55)' : 'rgba(251, 113, 133, 0.5)', 1.5);
  ctx.fillStyle = won ? '#A7F3D0' : '#FECDD3';
  ctx.font = '700 20px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(resText.slice(0, 56), W / 2, heroY + 383);
  ctx.restore();

  // Top Performers Cards
  let curY = heroY + heroH + 28;
  const colW = (heroW - 22) / 2;
  const perfH = 440;
  drawBox(heroX, curY, colW, perfH, 24, '#F6F7FA', '#E4E6EE', 1.5);
  drawBox(heroX + colW + 22, curY, colW, perfH, 24, '#F6F7FA', '#E4E6EE', 1.5);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#C81E25';
  ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('RDM TOP BATTERS', heroX + 24, curY + 38);
  ctx.fillText('RDM TOP BOWLERS', heroX + colW + 46, curY + 38);

  ctx.fillStyle = '#0F172A';
  ctx.font = '700 22px "Outfit", sans-serif';
  ctx.fillText('Batting Leaders', heroX + 24, curY + 68);
  ctx.fillText('Bowling Leaders', heroX + colW + 46, curY + 68);

  const batList = [...(liveState?.bt?.R || [])]
    .filter(x => x && x.n)
    .sort((a, b) => (Number(b.r || 0) - Number(a.r || 0)) || (Number(a.b || 0) - Number(b.b || 0)))
    .slice(0, 3);
  const bowlList = [...(liveState?.bw?.R || [])]
    .filter(x => x && x.n)
    .sort((a, b) => (Number(b.w || 0) - Number(a.w || 0)) || (Number(a.r || 0) - Number(b.r || 0)))
    .slice(0, 3);

  for (let i = 0; i < 3; i++) {
    const ry = curY + 94 + i * 106;
    const bat = batList[i];
    drawBox(heroX + 20, ry, colW - 40, 92, 16, '#FFFFFF', '#E4E6EE', 1.2);
    if (bat) {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(formatTextCase(bat.n).slice(0, 20), heroX + 36, ry + 36);
      ctx.fillStyle = '#64748B';
      ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.fillText(`${Number(bat.f4 || 0)}×4 · ${Number(bat.f6 || 0)}×6`, heroX + 36, ry + 66);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#C81E25';
      ctx.font = '800 24px "JetBrains Mono", monospace';
      ctx.fillText(`${Number(bat.r || 0)}(${Number(bat.b || 0)})`, heroX + colW - 36, ry + 54);
    } else if (i === 0) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#64748B';
      ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(match.batting ? String(match.batting).slice(0, 28) : 'Scorecard summary recorded', heroX + colW / 2, ry + 52);
    }

    const bwl = bowlList[i];
    const bx = heroX + colW + 42;
    drawBox(bx, ry, colW - 40, 92, 16, '#FFFFFF', '#E4E6EE', 1.2);
    if (bwl) {
      const ov = `${Math.floor(Number(bwl.b || 0) / 6)}.${Number(bwl.b || 0) % 6}`;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(formatTextCase(bwl.n).slice(0, 20), bx + 16, ry + 36);
      ctx.fillStyle = '#64748B';
      ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.fillText(`${ov} Overs · ${Number(bwl.m || 0)}M`, bx + 16, ry + 66);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 24px "JetBrains Mono", monospace';
      ctx.fillText(`${Number(bwl.w || 0)}/${Number(bwl.r || 0)}`, bx + colW - 56, ry + 54);
    } else if (i === 0) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#64748B';
      ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(match.bowling ? String(match.bowling).slice(0, 28) : 'Bowling summary recorded', bx + (colW - 40) / 2, ry + 52);
    }
  }

  curY += perfH + 26;
  // POTM Spotlight Strip
  drawBox(heroX, curY, heroW, 110, 22, '#FFFBEB', '#FCD34D', 1.5);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#B45309';
  ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PLAYER OF THE MATCH', heroX + 26, curY + 38);
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 30px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(match.potm ? `★ ${formatTextCase(match.potm)}` : 'Team Effort · Rehan Dominators Mahuawan', heroX + 26, curY + 80);

  // Footer with QR
  curY += 132;
  ctx.strokeStyle = '#E4E6EE';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(heroX, curY);
  ctx.lineTo(heroX + heroW, curY);
  ctx.stroke();

  const qrSize = 114;
  const qrX = heroX + heroW - qrSize - 6;
  const qrY = curY + 18;
  try {
    drawBox(qrX - 6, qrY - 6, qrSize + 12, qrSize + 12, 12, '#FFFFFF', '#D4D4DD', 1.5);
    drawQrOnCanvas(ctx, `${CLUB_INFO.websiteUrl}#matches`, qrX, qrY, qrSize, { fg: '#0F172A', bg: '#FFFFFF', quietModules: 2 });
  } catch (_) {}

  ctx.textAlign = 'left';
  ctx.fillStyle = '#C81E25';
  ctx.font = '700 20px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ONE TEAM · ONE DREAM · ONE DOMINATION', heroX + 8, curY + 48);
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillText('REHAN DOMINATORS MAHUWAN · MATCH POSTER', heroX + 8, curY + 80);
  ctx.fillStyle = '#64748B';
  ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Scan QR for complete ball-by-ball scorecard & league tables', heroX + 8, curY + 108);

  const fileName = `RDM-vs-${String(match.opponent || 'Match').replace(/[^a-zA-Z0-9]+/g, '-')}-Poster.png`;
  let blob = null;
  try {
    blob = await new Promise(res => { try { c.toBlob(res, 'image/png'); } catch { res(null); } });
  } catch (_) {}
  let dataUrl = '';
  try { dataUrl = c.toDataURL('image/png'); } catch (_) {}

  const saveRes = await saveImageToDeviceGallery({ dataUrl, blob, fileName, playerId: '' });
  if (saveRes?.method === 'gallery') showToast('Match poster saved to Gallery');
  else if (saveRes?.method === 'share') showToast('Choose Photos / Gallery to save poster');
  else if (saveRes?.method === 'downloads') showToast('Match poster downloaded');
  else if (saveRes?.method === 'preview') {
    openPlayerCardPreviewSheet({
      dataUrl: saveRes.dataUrl || dataUrl,
      blob: saveRes.blob || blob,
      fileName: saveRes.fileName || fileName,
      playerName: `vs ${oppName}`,
      playerId: ''
    });
  }
}

export function openPlayerCardPreviewSheet({ dataUrl, blob, fileName, playerName = 'Player', playerId = '' }) {
  const overlay = document.createElement('div');
  overlay.className = 'sheetOverlay show';
  const dlHref = dataUrl || (blob && typeof URL !== 'undefined' ? URL.createObjectURL(blob) : '');
  const webCardUrl = playerId
    ? `${CLUB_INFO.websiteUrl}?downloadCard=${encodeURIComponent(playerId)}`
    : CLUB_INFO.websiteUrl;

  overlay.innerHTML = `
    <div class="sheetCard is-wide" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${escHtml(playerName)} · Player Card</h3>
          <p class="sheetSub">Tap Open in Chrome to save PNG immediately, or update the APK once for direct 1-tap Gallery saving.</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="cardPreviewImgWrap">
        <img src="${escHtml(dlHref)}" alt="${escHtml(playerName)} Card">
      </div>
      <div class="equalBtnGrid">
        <button type="button" class="btnPrimary btnSm" id="btnCardOpenChrome">Open in Chrome &amp; Save</button>
        <button type="button" class="btnSecondary btnSm" id="btnCardPreviewShare">Share / Save via App</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  const close = registerModal(overlay);
  overlay.querySelector('[data-close-sheet]').onclick = close;
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

  overlay.querySelector('#btnCardOpenChrome')?.addEventListener('click', async () => {
    const opened = await openExternalUrl(webCardUrl);
    if (!opened) {
      showToast('Unable to open browser — check internet connection');
    }
  });

  overlay.querySelector('#btnCardPreviewShare')?.addEventListener('click', async () => {
    try {
      if (typeof window !== 'undefined' && window.RdmAndroidBridge?.saveImageToGallery && dataUrl) {
        const saved = window.RdmAndroidBridge.saveImageToGallery(dataUrl, fileName || 'RDM-Player-Card.png');
        if (saved) {
          showToast('Player card saved to Gallery');
          close();
          return;
        }
      }
      if (blob && typeof File !== 'undefined' && navigator.share) {
        const file = new File([blob], fileName || 'RDM-Player-Card.png', { type: blob.type || 'image/png' });
        const canShare = typeof navigator.canShare !== 'function' || navigator.canShare({ files: [file] });
        if (canShare) {
          await navigator.share({ files: [file], title: fileName || 'RDM Player Card' });
          showToast('Choose Photos / Gallery to save card');
          close();
          return;
        }
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    showToast('Use "Open in Chrome & Save" or install latest APK update for direct Gallery save');
  });
}

export function openPermissionsSheet({
  perms = {},
  alerts = [],
  isNative = false,
  onAllowAll,
  onOpenAppSettings,
  onOpenInstallSettings,
  onMarkAllRead,
  onClearAlerts,
  onOpenAlertTarget
}) {
  const overlay = document.createElement('div');
  overlay.className = 'sheetOverlay show';

  const permRows = [
    {
      label: 'Live Notifications',
      desc: 'Match updates, team news, official notices & squad alerts',
      granted: Boolean(perms.notifications)
    },
    {
      label: 'Photos & Gallery Storage',
      desc: 'Save HD Player Cards and view gallery photos',
      granted: Boolean(perms.media)
    },
    {
      label: 'Camera Access',
      desc: 'Capture and crop your player profile photo',
      granted: Boolean(perms.camera)
    },
    ...(isNative ? [{
      label: 'In-App APK Updates',
      desc: 'Install official RDM updates directly without losing data',
      granted: Boolean(perms.installUpdates)
    }] : [])
  ];

  const renderAlertsHtml = list => {
    if (!list.length) {
      return '<div class="emptyState" style="padding:18px;">No recent alerts yet. Live team updates will appear here automatically.</div>';
    }
    return `
      <div class="alertList">
        ${list.map((a, idx) => `
          <button type="button" class="alertRow ${a.read ? '' : 'is-unread'}" data-alert-idx="${idx}">
            <div class="alertRowTop">
              <strong>${escHtml(formatTextCase(a.title || 'RDM Update'))}</strong>
              <span>${a.timeMs ? new Date(a.timeMs).toLocaleDateString() : 'Now'}</span>
            </div>
            <p>${escHtml(formatTextCase(a.body || ''))}</p>
          </button>
        `).join('')}
      </div>
    `;
  };

  overlay.innerHTML = `
    <div class="sheetCard is-wide" role="dialog" aria-modal="true" aria-label="Alerts & Permissions">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>Alerts &amp; App Permissions</h3>
          <p class="sheetSub">Live match &amp; notice alerts + device permissions</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>

      <div class="permList">
        ${permRows.map(r => `
          <div class="permRow">
            <div class="permCopy">
              <strong>${escHtml(r.label)}</strong>
              <span>${escHtml(r.desc)}</span>
            </div>
            <span class="permBadge ${r.granted ? 'is-ok' : 'is-needed'}">${r.granted ? 'Allowed' : 'Needed'}</span>
          </div>
        `).join('')}
      </div>

      <div class="equalBtnGrid" style="margin-top:12px;">
        <button type="button" class="btnPrimary btnSm" data-allow-all>Allow All Permissions</button>
        ${isNative
          ? '<button type="button" class="btnSecondary btnSm" data-open-settings>App Settings</button>'
          : ''}
        ${(isNative && !perms.installUpdates)
          ? '<button type="button" class="btnSecondary btnSm" data-install-perm>Allow App Updates</button>'
          : ''}
      </div>

      <div class="sectionHeader" style="margin:18px 0 8px;">
        <div>
          <span class="sectionKicker">Notification Inbox</span>
          <h4 class="sectionTitle is-sub" style="margin:0;">Recent Live Alerts</h4>
        </div>
        <div class="rowActions">
          <button type="button" class="btnGhost btnSm" data-mark-read>Mark Read</button>
          <button type="button" class="btnGhost btnSm" data-clear-alerts>Clear</button>
        </div>
      </div>
      <div id="rdmAlertsInboxWrap">${renderAlertsHtml(alerts)}</div>
    </div>
  `;

  document.body.appendChild(overlay);
  const close = registerModal(overlay);
  overlay.querySelector('[data-close-sheet]').onclick = close;
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

  overlay.querySelector('[data-allow-all]')?.addEventListener('click', async e => {
    const btn = e.currentTarget;
    btn.disabled = true;
    try {
      const next = await onAllowAll?.();
      showToast(next?.notifications ? 'All permissions updated' : 'Please allow permissions when prompted');
      close();
    } catch (_) {
      btn.disabled = false;
    }
  });

  overlay.querySelector('[data-open-settings]')?.addEventListener('click', () => {
    onOpenAppSettings?.();
  });

  overlay.querySelector('[data-install-perm]')?.addEventListener('click', () => {
    onOpenInstallSettings?.();
  });

  overlay.querySelector('[data-mark-read]')?.addEventListener('click', () => {
    onMarkAllRead?.();
    overlay.querySelectorAll('.alertRow.is-unread').forEach(el => el.classList.remove('is-unread'));
    showToast('All alerts marked read');
  });

  overlay.querySelector('[data-clear-alerts]')?.addEventListener('click', () => {
    onClearAlerts?.();
    const wrap = overlay.querySelector('#rdmAlertsInboxWrap');
    if (wrap) wrap.innerHTML = renderAlertsHtml([]);
    showToast('Alerts cleared');
  });

  overlay.querySelectorAll('[data-alert-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = alerts[Number(btn.dataset.alertIdx)];
      onMarkAllRead?.();
      close();
      if (item?.target && typeof onOpenAlertTarget === 'function') {
        onOpenAlertTarget(item.target);
      }
    });
  });
}

export function openAppUpdateSheet({
  currentVersion,
  currentCode = 0,
  latestVersion,
  latestCode = 0,
  notes,
  forceUpdate = false,
  isNative = false,
  needsInstallPermission = false,
  onDownload,
  onOpenPermissionSettings,
  onSubscribeProgress
}) {
  if (document.getElementById('rdmUpdateSheetOverlay')) return;
  const overlay = document.createElement('div');
  overlay.id = 'rdmUpdateSheetOverlay';
  overlay.className = 'sheetOverlay show';

  let permMissing = Boolean(isNative && needsInstallPermission);
  const actionLabel = isNative
    ? (permMissing ? 'Allow App Updates Setting' : `Update App In-Place (v${escHtml(latestVersion)})`)
    : `Download APK v${escHtml(latestVersion)}`;
  const curCodeSuffix = Number(currentCode) > 0 ? ` (Code ${Number(currentCode)})` : '';
  const latCodeSuffix = Number(latestCode) > 0 ? ` (Code ${Number(latestCode)})` : '';
  const dismissVersionCode = () => {
    try {
      sessionStorage.setItem(`rdm-dismiss-update-${latestVersion}-${Number(latestCode) || 0}`, '1');
      sessionStorage.setItem(`rdm-dismiss-update-${latestVersion}`, '1');
    } catch (_) {}
  };

  overlay.innerHTML = `
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="App Update Available">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">New Version Available</span>
          <h3>${isNative ? 'Update RDM Official' : 'Update RDM Official APK'}</h3>
        </div>
        ${forceUpdate ? '' : '<button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>'}
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="metaCode">Installed: v${escHtml(currentVersion)}${escHtml(curCodeSuffix)}</span>
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${escHtml(latestVersion)}${escHtml(latCodeSuffix)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${escHtml(notes || 'A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.')}</p>
      <div class="updatePermBox" id="rdmUpdatePermBox" style="${permMissing ? '' : 'display:none;'}">
        <strong>One-Time Android Permission Needed</strong>
        <span>Allow "Install unknown apps" for RDM Official so Android can update your app automatically in place without losing your login or data.</span>
      </div>
      <div class="updateProgressWrap" id="rdmUpdateProgressWrap" style="display:none;">
        <div class="updateProgressTop">
          <span id="rdmUpdateStatusText">Preparing update...</span>
          <span id="rdmUpdatePercentText" class="num">0%</span>
        </div>
        <div class="updateProgressTrack">
          <div class="updateProgressFill" id="rdmUpdateProgressFill" style="width:0%;"></div>
        </div>
      </div>
      <div class="errorBanner" id="rdmUpdateErrorBox" style="display:none;margin-bottom:12px;"></div>
      <div class="sheetActions"${forceUpdate ? ' style="grid-template-columns:1fr;"' : ''}>
        ${forceUpdate ? '' : '<button type="button" class="btnSecondary" data-later>Later</button>'}
        <button type="button" class="btnPrimary" data-download>${actionLabel}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  const rawClose = registerModal(overlay);

  const permBox = overlay.querySelector('#rdmUpdatePermBox');
  const progressWrap = overlay.querySelector('#rdmUpdateProgressWrap');
  const statusEl = overlay.querySelector('#rdmUpdateStatusText');
  const pctEl = overlay.querySelector('#rdmUpdatePercentText');
  const fillEl = overlay.querySelector('#rdmUpdateProgressFill');
  const errEl = overlay.querySelector('#rdmUpdateErrorBox');
  const dlBtn = overlay.querySelector('[data-download]');
  const laterBtn = overlay.querySelector('[data-later]');

  let unsubProgress = () => {};
  const close = () => {
    unsubProgress();
    rawClose();
  };

  if (typeof onSubscribeProgress === 'function') {
    unsubProgress = onSubscribeProgress(({ percent = 0, downloadedBytes = 0, totalBytes = 0 }) => {
      progressWrap.style.display = 'block';
      errEl.style.display = 'none';
      const safePct = Math.max(0, Math.min(100, Number(percent) || 0));
      fillEl.style.width = `${safePct}%`;
      pctEl.textContent = `${safePct}%`;
      const mbDown = (downloadedBytes / (1024 * 1024)).toFixed(1);
      if (totalBytes > 0) {
        const mbTot = (totalBytes / (1024 * 1024)).toFixed(1);
        statusEl.textContent = safePct >= 100 ? 'Verifying & opening Android updater...' : `Downloading ${mbDown} / ${mbTot} MB...`;
      } else {
        statusEl.textContent = `Downloading ${mbDown} MB...`;
      }
    });
  }

  const closeBtn = overlay.querySelector('[data-close-sheet]');
  if (closeBtn && !forceUpdate) {
    closeBtn.onclick = () => {
      dismissVersionCode();
      close();
    };
  }
  if (laterBtn) {
    laterBtn.onclick = () => {
      dismissVersionCode();
      close();
    };
  }
  if (!forceUpdate) {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) {
        dismissVersionCode();
        close();
      }
    });
  }

  dlBtn.onclick = async () => {
    errEl.style.display = 'none';
    if (isNative && permMissing) {
      permMissing = false;
      permBox.style.display = 'none';
      dlBtn.textContent = `Update App In-Place (v${latestVersion})`;
      if (typeof onOpenPermissionSettings === 'function') {
        await onOpenPermissionSettings();
      }
      return;
    }

    if (!isNative) {
      if (typeof onDownload === 'function') onDownload();
      if (!forceUpdate) close();
      return;
    }

    dlBtn.disabled = true;
    dlBtn.textContent = 'Downloading Update...';
    progressWrap.style.display = 'block';
    statusEl.textContent = 'Starting secure download...';
    try {
      const result = await onDownload?.();
      if (result && result.needsPermission) {
        permMissing = true;
        permBox.style.display = 'flex';
        progressWrap.style.display = 'none';
        dlBtn.disabled = false;
        dlBtn.textContent = 'Allow App Updates Setting';
        return;
      }
      statusEl.textContent = 'Installer ready. Confirm Update on Android prompt.';
      pctEl.textContent = '100%';
      fillEl.style.width = '100%';
      dlBtn.disabled = false;
      dlBtn.textContent = `Install Update v${latestVersion}`;
      if (!forceUpdate) {
        setTimeout(() => close(), 900);
      }
    } catch (err) {
      dlBtn.disabled = false;
      dlBtn.textContent = `Retry Update (v${latestVersion})`;
      errEl.textContent = err?.message || 'Unable to download update. Please check your connection and try again.';
      errEl.style.display = 'block';
    }
  };
}

export function openCustomSheet({ title, subtitle = '', bodyHtml = '', wide = false, onReady }) {
  const overlay = document.createElement('div');
  overlay.className = 'sheetOverlay show';
  overlay.innerHTML = `
    <div class="sheetCard${wide ? ' is-wide' : ''}" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${escHtml(title)}</h3>
          ${subtitle ? `<p class="sheetSub">${escHtml(subtitle)}</p>` : ''}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="customSheetBody">${bodyHtml}</div>
    </div>
  `;
  document.body.appendChild(overlay);
  const close = registerModal(overlay);
  overlay.querySelector('[data-close-sheet]').onclick = close;
  overlay.addEventListener('click', e => {
    if (e.target === overlay) close();
  });
  if (typeof onReady === 'function') {
    onReady(overlay, close);
  }
  return close;
}

function buildFourDigitPinControl(id, { label = '4-Digit Edit PIN', allowReveal = true } = {}) {
  return `
    <label class="fieldBlock">
      <span>${escHtml(label)}</span>
      <div class="pinInputRow">
        <div class="pinSlotsWrap" data-pin-wrap="${escHtml(id)}">
          <div class="pinDotsTrack" aria-hidden="true">
            <div class="pinDigitBox is-active" data-pin-slot="0"></div>
            <div class="pinDigitBox" data-pin-slot="1"></div>
            <div class="pinDigitBox" data-pin-slot="2"></div>
            <div class="pinDigitBox" data-pin-slot="3"></div>
          </div>
          <input id="${escHtml(id)}" class="pinSlotsOverlayInput" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" aria-label="${escHtml(label)}" required>
        </div>
        ${allowReveal ? `<button type="button" class="btnSecondary btnSm" data-pin-reveal="${escHtml(id)}" style="min-width:68px;flex-shrink:0;">Show</button>` : ''}
      </div>
    </label>
  `;
}

function wireFourDigitPinControl(rootEl, id, onValueChange) {
  const input = rootEl.querySelector(`#${id}`);
  const wrap = rootEl.querySelector(`[data-pin-wrap="${id}"]`);
  const revealBtn = rootEl.querySelector(`[data-pin-reveal="${id}"]`);
  const boxes = Array.from(wrap?.querySelectorAll('[data-pin-slot]') || []);
  let revealed = false;

  const syncVisual = () => {
    const val = normalizeFourDigitPinInput(input?.value || '');
    if (input && input.value !== val) input.value = val;
    boxes.forEach((box, idx) => {
      const ch = val[idx] || '';
      box.textContent = ch ? (revealed ? ch : '•') : '';
      box.classList.toggle('is-filled', Boolean(ch));
      box.classList.toggle('is-active', idx === Math.min(val.length, 3));
    });
  };

  input?.addEventListener('input', () => {
    syncVisual();
    if (typeof onValueChange === 'function') onValueChange(input.value);
  });
  input?.addEventListener('focus', () => {
    wrap?.classList.add('is-focused');
    syncVisual();
  });
  input?.addEventListener('blur', () => {
    wrap?.classList.remove('is-focused');
  });
  revealBtn?.addEventListener('click', () => {
    revealed = !revealed;
    if (input) input.type = revealed ? 'text' : 'password';
    revealBtn.textContent = revealed ? 'Hide' : 'Show';
    syncVisual();
    input?.focus();
  });

  syncVisual();
  return { input, syncVisual };
}

export function openPlayerPinPromptSheet({
  player,
  biometricAvailable = false,
  onBiometricUnlock,
  onUnlocked,
  onOpenPasswordReset
}) {
  const overlay = document.createElement('div');
  overlay.className = 'sheetOverlay show';
  const playerName = formatTextCase(player?.name || 'Player');
  overlay.innerHTML = `
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="Enter 4-Digit Edit PIN">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Edit Security Lock</span>
          <h3>Enter 4-Digit Edit PIN</h3>
          <p class="sheetSub">${escHtml(playerName)} · Verify PIN before editing profile</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <form id="rdmApkPinVerifyForm" class="formStack">
        <div class="pinSecurityShieldRow">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          <span>Editing unlocks for 15 minutes during this session and locks automatically on sign-out.</span>
        </div>
        ${buildFourDigitPinControl('rdmApkPinInput', { label: '4-Digit Profile Edit PIN', allowReveal: true })}
        <div class="pinErrorBanner" id="rdmApkPinErr" hidden></div>
        <div class="equalBtnGrid" style="padding-top:6px;">
          <button type="submit" class="btnPrimary" id="rdmApkPinSubmit">Unlock Editing</button>
          ${biometricAvailable ? `<button type="button" class="btnSecondary" id="rdmApkPinBiometric">Use Fingerprint / Face</button>` : ''}
          <button type="button" class="btnSecondary" data-cancel-pin>Cancel</button>
        </div>
        <button type="button" class="linkInlineBtn" id="rdmApkPinForgot">Forgot PIN? Reset with Player Password</button>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);
  const closeBase = registerModal(overlay);
  let lockoutTimer = null;
  const close = () => {
    clearInterval(lockoutTimer);
    closeBase();
  };

  const form = overlay.querySelector('#rdmApkPinVerifyForm');
  const errEl = overlay.querySelector('#rdmApkPinErr');
  const submitBtn = overlay.querySelector('#rdmApkPinSubmit');
  const bioBtn = overlay.querySelector('#rdmApkPinBiometric');

  const { input: pinInput, syncVisual } = wireFourDigitPinControl(overlay, 'rdmApkPinInput', () => {
    if (getEditPinLockoutSeconds(player?.id) <= 0) errEl.hidden = true;
  });

  const syncLockoutBanner = () => {
    const sec = getEditPinLockoutSeconds(player?.id);
    if (sec > 0) {
      errEl.textContent = `Too many wrong attempts. Try again in ${sec}s or reset PIN with your Password.`;
      errEl.hidden = false;
      submitBtn.disabled = true;
    } else if (submitBtn.disabled && !lockoutTimer) {
      submitBtn.disabled = false;
    }
    return sec;
  };

  if (syncLockoutBanner() > 0) {
    lockoutTimer = setInterval(() => {
      if (!overlay.isConnected) return clearInterval(lockoutTimer);
      if (syncLockoutBanner() <= 0) {
        clearInterval(lockoutTimer);
        lockoutTimer = null;
        errEl.hidden = true;
        submitBtn.disabled = false;
      }
    }, 1000);
  }

  overlay.querySelector('[data-close-sheet]').onclick = close;
  overlay.querySelector('[data-cancel-pin]').onclick = close;
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

  overlay.querySelector('#rdmApkPinForgot')?.addEventListener('click', () => {
    close();
    if (typeof onOpenPasswordReset === 'function') onOpenPasswordReset();
  });

  bioBtn?.addEventListener('click', async () => {
    if (typeof onBiometricUnlock !== 'function') return;
    bioBtn.disabled = true;
    try {
      const ok = await onBiometricUnlock();
      if (ok) {
        close();
        showToast('Unlocked via biometrics');
        if (typeof onUnlocked === 'function') onUnlocked();
        return;
      }
    } catch (err) {
      errEl.textContent = err?.message || 'Biometric verification cancelled.';
      errEl.hidden = false;
    }
    bioBtn.disabled = false;
  });

  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const cleaned = normalizeFourDigitPinInput(pinInput?.value || '');
    if (pinInput) pinInput.value = cleaned;
    syncVisual();
    if (!isValidFourDigitPin(cleaned)) {
      errEl.textContent = 'Enter your exact 4-digit numeric PIN.';
      errEl.hidden = false;
      pinInput?.focus();
      return;
    }
    submitBtn.disabled = true;
    try {
      const res = await verifyPlayerEditPin(player?.id, cleaned);
      if (res.ok) {
        close();
        showToast('Editing unlocked');
        if (typeof onUnlocked === 'function') onUnlocked();
        return;
      }
      if (res.code === 'LOCKED_OUT') {
        clearInterval(lockoutTimer);
        syncLockoutBanner();
        lockoutTimer = setInterval(() => {
          if (!overlay.isConnected) return clearInterval(lockoutTimer);
          if (syncLockoutBanner() <= 0) {
            clearInterval(lockoutTimer);
            lockoutTimer = null;
            errEl.hidden = true;
            submitBtn.disabled = false;
          }
        }, 1000);
      } else {
        errEl.textContent = `Incorrect PIN. ${res.attemptsLeft} attempt${res.attemptsLeft === 1 ? '' : 's'} remaining.`;
        errEl.hidden = false;
        submitBtn.disabled = false;
        if (pinInput) pinInput.value = '';
        syncVisual();
        pinInput?.focus();
      }
    } catch (err) {
      errEl.textContent = err?.message || 'Unable to verify PIN right now.';
      errEl.hidden = false;
      submitBtn.disabled = false;
    }
  });

  setTimeout(() => pinInput?.focus(), 60);
  return close;
}

export function openManagePlayerPinSheet({
  player,
  mode = 'setup',
  cloudSyncDefault = true,
  verifyPassword,
  onSavePinCloud,
  onChanged
}) {
  const overlay = document.createElement('div');
  overlay.className = 'sheetOverlay show';
  const playerName = formatTextCase(player?.name || 'Player');
  const isRemove = mode === 'remove';
  const titleMap = {
    setup: 'Set 4-Digit Edit PIN',
    change: 'Change 4-Digit Edit PIN',
    reset: 'Reset 4-Digit Edit PIN',
    remove: 'Remove 4-Digit Edit PIN'
  };
  const subMap = {
    setup: 'Require a 4-digit PIN before any profile edits can be made.',
    change: 'Verify your Player Password to choose a new 4-digit Edit PIN.',
    reset: 'Verify your Player Password to reset a forgotten Edit PIN.',
    remove: 'Verify your Player Password to turn off the 4-digit Edit PIN lock.'
  };

  overlay.innerHTML = `
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="${escHtml(titleMap[mode] || 'Edit PIN Settings')}">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Security Settings</span>
          <h3>${escHtml(titleMap[mode] || 'Edit PIN Security')}</h3>
          <p class="sheetSub">${escHtml(playerName)} · ${escHtml(subMap[mode] || '')}</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <form id="rdmApkPinManageForm" class="formStack">
        <div class="pinSecurityShieldRow">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <span>Only salted SHA-256 PIN hashes are stored — your plain PIN is never saved or transmitted.</span>
        </div>
        <label class="fieldBlock">
          <span>Player Password (Required)</span>
          <div class="passwordWrap">
            <input id="rdmApkPinPw" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
            <button type="button" class="togglePwBtn" id="rdmApkPinPwToggle">Show</button>
          </div>
        </label>
        ${isRemove ? '' : `
          ${buildFourDigitPinControl('rdmApkPinNew', { label: mode === 'setup' ? 'New 4-Digit Edit PIN' : 'New 4-Digit PIN', allowReveal: true })}
          ${buildFourDigitPinControl('rdmApkPinConfirm', { label: 'Confirm 4-Digit PIN', allowReveal: false })}
          <label class="checkboxRow">
            <input type="checkbox" id="rdmApkPinCloudSync" ${cloudSyncDefault ? 'checked' : ''}>
            <span>Sync encrypted PIN hash across my devices (Cloud Sync)</span>
          </label>
        `}
        <div class="pinErrorBanner" id="rdmApkPinManageErr" hidden></div>
        <div class="equalBtnGrid" style="padding-top:6px;">
          <button type="submit" class="btnPrimary ${isRemove ? 'btnDanger' : ''}" id="rdmApkPinManageSubmit">${isRemove ? 'Remove PIN' : 'Save 4-Digit PIN'}</button>
          <button type="button" class="btnSecondary" data-cancel-pin>Cancel</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);
  const close = registerModal(overlay);
  overlay.querySelector('[data-close-sheet]').onclick = close;
  overlay.querySelector('[data-cancel-pin]').onclick = close;
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

  const form = overlay.querySelector('#rdmApkPinManageForm');
  const pwEl = overlay.querySelector('#rdmApkPinPw');
  const pwToggle = overlay.querySelector('#rdmApkPinPwToggle');
  const errEl = overlay.querySelector('#rdmApkPinManageErr');
  const submitBtn = overlay.querySelector('#rdmApkPinManageSubmit');
  const cloudSyncCheck = overlay.querySelector('#rdmApkPinCloudSync');

  pwToggle?.addEventListener('click', () => {
    if (!pwEl) return;
    const show = pwEl.type === 'password';
    pwEl.type = show ? 'text' : 'password';
    pwToggle.textContent = show ? 'Hide' : 'Show';
  });

  const pinNewCtrl = !isRemove ? wireFourDigitPinControl(overlay, 'rdmApkPinNew', () => { errEl.hidden = true; }) : null;
  const pinConfCtrl = !isRemove ? wireFourDigitPinControl(overlay, 'rdmApkPinConfirm', () => { errEl.hidden = true; }) : null;
  const pinNewEl = pinNewCtrl?.input;
  const pinConfEl = pinConfCtrl?.input;

  form?.addEventListener('submit', async e => {
    e.preventDefault();
    errEl.hidden = true;
    const pw = String(pwEl?.value || '');
    if (!pw.trim()) {
      errEl.textContent = 'Enter your Player Password to continue.';
      errEl.hidden = false;
      pwEl?.focus();
      return;
    }

    let nextPin = '';
    if (!isRemove) {
      nextPin = normalizeFourDigitPinInput(pinNewEl?.value || '');
      const conf = normalizeFourDigitPinInput(pinConfEl?.value || '');
      if (!isValidFourDigitPin(nextPin)) {
        errEl.textContent = 'Enter a valid 4-digit numeric PIN (digits 0–9 only).';
        errEl.hidden = false;
        pinNewEl?.focus();
        return;
      }
      if (nextPin !== conf) {
        errEl.textContent = 'PIN confirmation does not match.';
        errEl.hidden = false;
        pinConfEl?.focus();
        return;
      }
    }

    submitBtn.disabled = true;
    try {
      const pwOk = await verifyPassword?.(player?.id, pw);
      if (!pwOk) {
        errEl.textContent = 'Incorrect Player Password.';
        errEl.hidden = false;
        submitBtn.disabled = false;
        pwEl?.focus();
        return;
      }

      if (isRemove) {
        removePlayerEditPin(player?.id);
        if (typeof onSavePinCloud === 'function') {
          await onSavePinCloud(player?.id, '').catch(() => {});
        }
        close();
        showToast('Edit PIN lock removed');
      } else {
        const record = await setPlayerEditPin(player?.id, nextPin, {
          cloudSync: Boolean(cloudSyncCheck?.checked)
        });
        if (cloudSyncCheck?.checked && typeof onSavePinCloud === 'function' && record) {
          await onSavePinCloud(player?.id, record).catch(() => {});
        }
        close();
        showToast(mode === 'setup' ? '4-digit Edit PIN enabled' : '4-digit Edit PIN updated');
      }
      if (typeof onChanged === 'function') onChanged();
    } catch (err) {
      errEl.textContent = err?.message || 'Unable to save PIN settings.';
      errEl.hidden = false;
      submitBtn.disabled = false;
    }
  });

  setTimeout(() => pwEl?.focus(), 60);
  return close;
}


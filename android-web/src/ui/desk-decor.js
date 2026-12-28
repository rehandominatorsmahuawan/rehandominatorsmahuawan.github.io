/* ==========================================================================
   RDM ANDROID APK — JEWEL-CRAFT AMBIENT & SECTION DECOR v3.0.0
   Rich, clean ambient layer (dot-grid, aurora orbs, constellation corner
   orbits, twinkling diamond stars, bokeh dots) + inline-positioned SVG
   banner collages + KPI radar watermarks & mini rings + jewel dividers.
   Zero noisy text clutter behind cards.
   ========================================================================== */

const SPARKLES = [
  { top: '7%',  left: '10%',  size: 13, color: '#F59E0B', delay: '0s' },
  { top: '14%', right: '9%',  size: 12, color: '#7C3AED', delay: '0.8s' },
  { top: '26%', left: '5%',   size: 10, color: '#E11D48', delay: '1.6s' },
  { top: '35%', right: '5%',  size: 11, color: '#0D9488', delay: '1.1s' },
  { top: '46%', left: '6%',   size: 12, color: '#2563EB', delay: '0.4s' },
  { top: '57%', right: '7%',  size: 13, color: '#E11D48', delay: '0.5s' },
  { top: '69%', left: '9%',   size: 11, color: '#F59E0B', delay: '1.9s' },
  { top: '81%', right: '11%', size: 12, color: '#0D9488', delay: '1.3s' },
  { top: '90%', left: '16%',  size: 10, color: '#7C3AED', delay: '0.9s' },
];

const DOTS = [
  { top: '5%',  left: '34%',  size: 5, color: '#2563EB' },
  { top: '11%', left: '72%',  size: 5, color: '#F59E0B' },
  { top: '22%', right: '16%', size: 4, color: '#0D9488' },
  { top: '31%', right: '8%',  size: 5, color: '#E11D48' },
  { top: '42%', left: '4%',   size: 5, color: '#0D9488' },
  { top: '52%', left: '18%',  size: 4, color: '#7C3AED' },
  { top: '63%', right: '5%',  size: 5, color: '#2563EB' },
  { top: '74%', left: '5%',   size: 5, color: '#D97706' },
  { top: '84%', right: '22%', size: 4, color: '#E11D48' },
  { top: '93%', right: '34%', size: 5, color: '#0284C7' },
];

const SHAPES = [
  { top: '20%', left: '2.5%',  color: '#7C3AED', svg: '<polygon points="12,2 22,12 12,22 2,12" fill="none" stroke="currentColor" stroke-width="1.6"/>', cls: 'rdmFloatMid' },
  { top: '49%', right: '2.5%', color: '#0D9488', svg: '<polygon points="12,3 22,20 2,20" fill="none" stroke="currentColor" stroke-width="1.6"/>', cls: 'rdmFloatSlow' },
  { top: '76%', left: '3%',    color: '#F59E0B', svg: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/>', cls: 'rdmFloatMid' },
];

function pos(item) {
  return `top:${item.top};${item.left ? `left:${item.left};` : ''}${item.right ? `right:${item.right};` : ''}`;
}

export function mountApkDeskDecor() {
  let el = document.getElementById('rdmApkDeskDecor');
  if (el && el.dataset.v === '5') return;
  if (el) el.remove();
  el = document.createElement('div');
  el.id = 'rdmApkDeskDecor';
  el.dataset.v = '5';
  el.className = 'rdmApkDeskDecor';
  el.setAttribute('aria-hidden', 'true');
  el.style.cssText = 'position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;user-select:none;';

  const sparkles = SPARKLES.map((s) =>
    `<svg viewBox="0 0 24 24" class="rdmApkSparkle rdmTwinkle" style="position:absolute;${pos(s)}width:${s.size}px;height:${s.size}px;color:${s.color};animation-delay:${s.delay};pointer-events:none;"><path fill="currentColor" d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6L12 1z"/></svg>`
  ).join('');

  const dots = DOTS.map((d) =>
    `<span class="rdmApkDot" style="position:absolute;${pos(d)}width:${d.size}px;height:${d.size}px;border-radius:9999px;background:${d.color};pointer-events:none;"></span>`
  ).join('');

  const shapes = SHAPES.map((sh) =>
    `<svg viewBox="0 0 24 24" class="rdmApkShape ${sh.cls}" style="position:absolute;${pos(sh)}width:17px;height:17px;color:${sh.color};pointer-events:none;">${sh.svg}</svg>`
  ).join('');

  el.innerHTML = `
    <div class="rdmApkDeskGrid" style="position:absolute;inset:0;pointer-events:none;"></div>
    <div class="rdmApkBlueprintGrid" style="position:absolute;inset:0;pointer-events:none;"></div>
    <div class="rdmApkFloodBeam is-left" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkFloodBeam is-right" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkOrb is-blue rdmFloatSlow" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkOrb is-teal rdmFloatMid" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkOrb is-violet rdmFloatSlow" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkOrb is-amber rdmFloatMid" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkOrb is-rose rdmFloatSlow" style="position:absolute;pointer-events:none;"></div>

    <!-- Corner spinning constellation orbits -->
    <svg viewBox="0 0 180 180" class="rdmApkSvgOrbitTL rdmSpinSlow" style="position:absolute;top:-54px;left:-54px;width:190px;height:190px;pointer-events:none;">
      <circle cx="90" cy="90" r="78" fill="none" stroke="#2563EB" stroke-width="1.3" stroke-dasharray="7 9"/>
      <circle cx="90" cy="90" r="54" fill="none" stroke="#7C3AED" stroke-width="1.05" stroke-dasharray="4 7"/>
      <circle cx="90" cy="90" r="32" fill="none" stroke="#0D9488" stroke-width="0.95" stroke-dasharray="2 5"/>
      <circle cx="168" cy="90" r="4" fill="#2563EB"/>
      <circle cx="90" cy="36" r="3.4" fill="#F59E0B"/>
      <circle cx="36" cy="90" r="3" fill="#E11D48"/>
    </svg>
    <svg viewBox="0 0 180 180" class="rdmApkSvgOrbitBR rdmSpinSlow" style="position:absolute;bottom:-58px;right:-58px;width:205px;height:205px;pointer-events:none;">
      <circle cx="90" cy="90" r="78" fill="none" stroke="#4F46E5" stroke-width="1.3" stroke-dasharray="6 8"/>
      <circle cx="90" cy="90" r="54" fill="none" stroke="#0D9488" stroke-width="1.05" stroke-dasharray="3 6"/>
      <circle cx="168" cy="90" r="4" fill="#F59E0B"/>
      <circle cx="12" cy="90" r="3.4" fill="#E11D48"/>
      <circle cx="90" cy="12" r="3.4" fill="#2563EB"/>
    </svg>

    <!-- Subtle cricket seam & oval edge watermarks -->
    <svg viewBox="0 0 160 300" class="rdmApkCricketArc rdmApkCricketArcL rdmFloatSlow" style="position:absolute;top:24%;left:-68px;width:160px;height:300px;pointer-events:none;">
      <ellipse cx="52" cy="150" rx="84" ry="128" fill="none" stroke="#2563EB" stroke-width="1.3"/>
      <ellipse cx="52" cy="150" rx="60" ry="96" fill="none" stroke="#0D9488" stroke-width="1.1" stroke-dasharray="6 7"/>
      <path d="M22 48 C82 110, 82 190, 22 252" fill="none" stroke="#E11D48" stroke-width="1.2" stroke-dasharray="4 5"/>
      <circle cx="112" cy="150" r="3.5" fill="#F59E0B"/>
    </svg>
    <svg viewBox="0 0 160 300" class="rdmApkCricketArc rdmApkCricketArcR rdmFloatMid" style="position:absolute;top:40%;right:-68px;width:160px;height:300px;pointer-events:none;">
      <ellipse cx="108" cy="150" rx="84" ry="128" fill="none" stroke="#7C3AED" stroke-width="1.3"/>
      <ellipse cx="108" cy="150" rx="60" ry="96" fill="none" stroke="#2563EB" stroke-width="1.1" stroke-dasharray="5 7"/>
      <path d="M138 48 C78 110, 78 190, 138 252" fill="none" stroke="#D97706" stroke-width="1.2" stroke-dasharray="4 5"/>
      <circle cx="48" cy="150" r="3.5" fill="#0D9488"/>
    </svg>

    <!-- Flowing multi-hue silk wave across lower APK canvas -->
    <svg viewBox="0 0 600 220" preserveAspectRatio="none" class="rdmApkSilkWave" style="position:absolute;left:0;right:0;bottom:0;width:100%;height:26vh;min-height:170px;pointer-events:none;">
      <defs>
        <linearGradient id="rdmApkWaveFill1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#2563EB" stop-opacity="0.18"/>
          <stop offset="40%" stop-color="#0D9488" stop-opacity="0.16"/>
          <stop offset="75%" stop-color="#7C3AED" stop-opacity="0.17"/>
          <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.14"/>
        </linearGradient>
        <linearGradient id="rdmApkWaveFill2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.12"/>
          <stop offset="55%" stop-color="#2563EB" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#E11D48" stop-opacity="0.12"/>
        </linearGradient>
        <linearGradient id="rdmApkWaveLine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#2563EB" stop-opacity="0.44"/>
          <stop offset="38%" stop-color="#0D9488" stop-opacity="0.40"/>
          <stop offset="72%" stop-color="#7C3AED" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.40"/>
        </linearGradient>
      </defs>
      <path d="M0,122 C110,72 220,162 340,108 C450,58 530,148 600,92 L600,220 L0,220 Z" fill="url(#rdmApkWaveFill1)"/>
      <path d="M0,152 C140,102 260,188 400,138 C495,104 555,165 600,128 L600,220 L0,220 Z" fill="url(#rdmApkWaveFill2)"/>
      <path d="M0,122 C110,72 220,162 340,108 C450,58 530,148 600,92" fill="none" stroke="url(#rdmApkWaveLine)" stroke-width="1.5"/>
      <path d="M0,98 C125,148 250,56 385,112 C480,152 545,76 600,108" fill="none" stroke="url(#rdmApkWaveLine)" stroke-width="1.1" stroke-dasharray="5 7" opacity="0.72"/>
    </svg>

    <!-- Mobile constellation connector web -->
    <svg viewBox="0 0 420 520" preserveAspectRatio="xMidYMin slice" class="rdmApkConstellationWeb" style="position:absolute;top:0;left:0;right:0;width:100%;height:72vh;pointer-events:none;">
      <g fill="none" stroke-width="1" stroke-dasharray="4 6">
        <polyline points="24,110 112,68 232,126 336,78 402,138" stroke="#2563EB" stroke-opacity="0.34"/>
        <polyline points="30,300 132,248 268,318 392,262" stroke="#7C3AED" stroke-opacity="0.30"/>
        <line x1="112" y1="68" x2="132" y2="248" stroke="#0D9488" stroke-opacity="0.24"/>
        <line x1="232" y1="126" x2="268" y2="318" stroke="#D97706" stroke-opacity="0.22"/>
      </g>
      <circle cx="24" cy="110" r="2.8" fill="#2563EB"/>
      <circle cx="112" cy="68" r="3.4" fill="#F59E0B"/>
      <circle cx="232" cy="126" r="2.8" fill="#0D9488"/>
      <circle cx="336" cy="78" r="3.4" fill="#E11D48"/>
      <circle cx="132" cy="248" r="3" fill="#7C3AED"/>
      <circle cx="268" cy="318" r="3.2" fill="#F59E0B"/>
      <circle cx="392" cy="262" r="2.8" fill="#0D9488"/>
    </svg>

    <!-- Soft floating stadium bokeh halos -->
    <span class="rdmApkBokehHalo is-a rdmFloatSlow" style="position:absolute;top:16%;left:7%;width:42px;height:42px;border-radius:9999px;pointer-events:none;"></span>
    <span class="rdmApkBokehHalo is-b rdmFloatMid" style="position:absolute;top:36%;right:6%;width:36px;height:36px;border-radius:9999px;pointer-events:none;"></span>
    <span class="rdmApkBokehHalo is-c rdmFloatSlow" style="position:absolute;bottom:24%;left:11%;width:46px;height:46px;border-radius:9999px;pointer-events:none;"></span>

    ${shapes}
    ${sparkles}
    ${dots}
  `;
  document.body.insertBefore(el, document.body.firstChild);
}

const KPI_COLORS = ['#2563EB', '#0D9488', '#D97706', '#7C3AED'];

function bannerCollageHtml() {
  return `<svg aria-hidden="true" class="rdmApkBannerCollage" viewBox="0 0 480 160" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:0.24;">
    <g fill="none" stroke="white" stroke-width="1.15">
      <polygon points="36,20 56,32 56,56 36,68 16,56 16,32" stroke-opacity="0.34"/>
      <path d="M68,132 Q132,76 196,132 T324,132 T452,132" stroke="#99F6E4" stroke-opacity="0.46"/>
      <circle cx="408" cy="78" r="50" stroke-dasharray="5 6"/>
      <circle cx="408" cy="78" r="30" stroke-opacity="0.6"/>
      <ellipse cx="408" cy="78" rx="70" ry="20" transform="rotate(-18 408 78)" stroke-opacity="0.54"/>
      <ellipse cx="408" cy="78" rx="70" ry="20" transform="rotate(24 408 78)" stroke-opacity="0.38"/>
      <circle cx="448" cy="118" r="3.4" fill="#FDE68A" stroke="none"/>
      <circle cx="342" cy="36" r="2.8" fill="#99F6E4" stroke="none"/>
    </g>
    <path fill="#FDE68A" fill-opacity="0.88" d="M276 48l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
    <path fill="white" fill-opacity="0.84" d="M446 22l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8z"/>
  </svg>`;
}

export function decorateApkView() {
  document.querySelectorAll('.heroBannerCard, .apkPosterBanner').forEach((banner) => {
    if (banner.dataset.rdmBannerDecor === '3') return;
    banner.querySelectorAll('.rdmApkBannerHairline,.rdmApkBannerCollage').forEach((n) => n.remove());
    banner.dataset.rdmBannerDecor = '3';
    banner.insertAdjacentHTML('afterbegin',
      `<span class="rdmApkBannerHairline" aria-hidden="true" style="position:absolute;top:0;left:20px;right:20px;height:1.5px;pointer-events:none;z-index:2;"></span>${bannerCollageHtml()}`
    );
  });

  document.querySelectorAll('.kpiStripGrid > .kpiCardBtn').forEach((card, i) => {
    if (card.dataset.rdmKpiDecor === '3') return;
    card.querySelectorAll('.rdmApkKpiHairline,.rdmApkKpiRingBg,.rdmApkMiniRing').forEach((n) => n.remove());
    card.dataset.rdmKpiDecor = '3';
    const hex = KPI_COLORS[i % KPI_COLORS.length];
    card.style.setProperty('--kpi-hex', hex);
    card.insertAdjacentHTML('beforeend', `
      <span class="rdmApkKpiHairline" aria-hidden="true" style="position:absolute;top:0;left:12px;right:12px;height:2.5px;pointer-events:none;"></span>
      <svg viewBox="0 0 90 90" class="rdmApkKpiRingBg" aria-hidden="true" style="position:absolute;right:-16px;bottom:-16px;width:74px;height:74px;opacity:0.13;pointer-events:none;">
        <circle cx="58" cy="58" r="28" fill="none" stroke="${hex}" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="58" cy="58" r="16" fill="none" stroke="${hex}" stroke-width="1.4"/>
        <circle cx="58" cy="58" r="4.5" fill="${hex}"/>
      </svg>
    `);
  });

  document.querySelectorAll('.rdmApkSparkDivider').forEach((n) => n.remove());
}

export function initApkDeskDecor() {
  mountApkDeskDecor();
  decorateApkView();
  const root = document.getElementById('appViewport') || document.getElementById('rdmAppRoot');
  if (root && typeof MutationObserver === 'function') {
    let t = 0;
    new MutationObserver(() => {
      clearTimeout(t);
      t = setTimeout(decorateApkView, 50);
    }).observe(root, { childList: true, subtree: true });
  }
}

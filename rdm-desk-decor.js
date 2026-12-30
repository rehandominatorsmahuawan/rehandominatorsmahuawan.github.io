/* ==========================================================================
   RDM JEWEL-CRAFT DECOR & BANNER ENGINE v3.0.0 (rdm-desk-decor.js)
   Rich, museum-grade ambient visual polish for "Vibrant Daylight Sapphire
   & Rich Midnight Multi-Hue" — layered dot-grid, soft multi-hue aurora orbs,
   constellation corner orbits, twinkling diamond stars, hollow geometric
   crystals, micro-bokeh dots, luminous top hairlines, SVG orbital banner
   collages, KPI radar watermarks + mini progress rings, and sleek card arcs.
   ZERO noisy text behind cards · pointer-events: none · reduced-motion safe.
   ========================================================================== */
(function () {
  'use strict';

  const isPortalView = () => {
    const p = (document.documentElement.dataset.rdmPortal || '').toLowerCase();
    return p === 'admin' || p === 'player';
  };

  /* ── 1. RICH AMBIENT JEWEL-CRAFT LAYER (NO TEXT CLUTTER) ── */
  const SPARKLES = [
    { top: '6%',  left: '11%', size: 13, color: '#F59E0B', delay: '0s' },
    { top: '9%',  left: '48%', size: 10, color: '#0D9488', delay: '1.1s' },
    { top: '11%', right: '12%', size: 14, color: '#7C3AED', delay: '0.7s' },
    { top: '18%', left: '24%', size: 9,  color: '#E11D48', delay: '1.6s' },
    { top: '22%', right: '6%', size: 12, color: '#2563EB', delay: '0.4s' },
    { top: '31%', left: '5%',  size: 11, color: '#D97706', delay: '2.0s' },
    { top: '37%', right: '16%', size: 10, color: '#0D9488', delay: '1.3s' },
    { top: '44%', left: '17%', size: 12, color: '#7C3AED', delay: '0.9s' },
    { top: '52%', right: '5%', size: 13, color: '#E11D48', delay: '0.3s' },
    { top: '59%', left: '8%',  size: 10, color: '#2563EB', delay: '1.8s' },
    { top: '66%', right: '13%', size: 12, color: '#F59E0B', delay: '0.6s' },
    { top: '74%', left: '14%', size: 11, color: '#0284C7', delay: '1.5s' },
    { top: '81%', right: '7%', size: 13, color: '#7C3AED', delay: '2.2s' },
    { top: '89%', left: '6%',  size: 12, color: '#0D9488', delay: '0.8s' },
    { top: '93%', right: '18%', size: 11, color: '#E11D48', delay: '1.2s' },
  ];

  const DOTS = [
    { top: '5%',  left: '33%', size: 5, color: '#2563EB' },
    { top: '8%',  left: '64%', size: 4, color: '#E11D48' },
    { top: '13%', right: '26%', size: 6, color: '#F59E0B' },
    { top: '17%', left: '14%', size: 4, color: '#7C3AED' },
    { top: '24%', right: '3%', size: 6, color: '#0D9488' },
    { top: '29%', left: '41%', size: 4, color: '#2563EB' },
    { top: '35%', left: '2%',  size: 5, color: '#059669' },
    { top: '42%', right: '21%', size: 4, color: '#E11D48' },
    { top: '49%', left: '26%', size: 5, color: '#0D9488' },
    { top: '56%', right: '9%', size: 6, color: '#7C3AED' },
    { top: '63%', left: '3%',  size: 5, color: '#D97706' },
    { top: '70%', right: '27%', size: 4, color: '#0284C7' },
    { top: '77%', left: '22%', size: 5, color: '#2563EB' },
    { top: '84%', right: '4%', size: 6, color: '#E11D48' },
    { top: '91%', left: '38%', size: 4, color: '#7C3AED' },
    { top: '95%', right: '34%', size: 5, color: '#0D9488' },
  ];

  const SHAPES = [
    { top: '19%', left: '2.5%',  color: '#7C3AED', svg: '<polygon points="12,2 22,12 12,22 2,12" fill="none" stroke="currentColor" stroke-width="1.6"/>', cls: 'rdmFloatMid' },
    { top: '39%', right: '2.2%', color: '#0D9488', svg: '<polygon points="12,3 22,20 2,20" fill="none" stroke="currentColor" stroke-width="1.6"/>', cls: 'rdmFloatSlow' },
    { top: '54%', left: '3.2%',  color: '#E11D48', svg: '<rect x="5" y="5" width="14" height="14" rx="3" transform="rotate(45 12 12)" fill="none" stroke="currentColor" stroke-width="1.5"/>', cls: 'rdmFloatSlow' },
    { top: '68%', left: '2.8%',  color: '#F59E0B', svg: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/>', cls: 'rdmFloatMid' },
    { top: '76%', right: '2.8%', color: '#2563EB', svg: '<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke="currentColor" stroke-width="1.5"/>', cls: 'rdmFloatSlow' },
    { top: '26%', right: '3.4%', color: '#D97706', svg: '<circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="2" fill="currentColor"/>', cls: 'rdmFloatMid' },
  ];

  function pos(item) {
    return `top:${item.top};${item.left ? `left:${item.left};` : ''}${item.right ? `right:${item.right};` : ''}`;
  }

  function mountAmbientDecor() {
    let el = document.getElementById('rdmDeskDecor');
    if (el && el.dataset.v === '5') return;
    if (el) el.remove();
    el = document.createElement('div');
    el.id = 'rdmDeskDecor';
    el.dataset.v = '5';
    el.className = 'rdmDeskDecor';
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = 'position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;user-select:none;';

    const sparklesHtml = SPARKLES.map((s) =>
      `<svg viewBox="0 0 24 24" class="rdmDecorSparkle rdmTwinkle" style="position:absolute;${pos(s)}width:${s.size}px;height:${s.size}px;color:${s.color};animation-delay:${s.delay};pointer-events:none;"><path fill="currentColor" d="M12 1l2.5 7.5L22 11l-7.5 2.5L12 21l-2.5-7.5L2 11l7.5-2.5L12 1z"/></svg>`
    ).join('');

    const dotsHtml = DOTS.map((d) =>
      `<span class="rdmDecorDot" style="position:absolute;${pos(d)}width:${d.size}px;height:${d.size}px;border-radius:9999px;background:${d.color};pointer-events:none;"></span>`
    ).join('');

    const shapesHtml = SHAPES.map((sh) =>
      `<svg viewBox="0 0 24 24" class="rdmDecorShape ${sh.cls}" style="position:absolute;${pos(sh)}width:20px;height:20px;color:${sh.color};pointer-events:none;">${sh.svg}</svg>`
    ).join('');

    el.innerHTML = `
      <div class="rdmDeskGrid" style="position:absolute;inset:0;pointer-events:none;"></div>
      <div class="rdmBlueprintGrid" style="position:absolute;inset:0;pointer-events:none;"></div>
      <div class="rdmFloodBeam is-left" style="position:absolute;pointer-events:none;"></div>
      <div class="rdmFloodBeam is-right" style="position:absolute;pointer-events:none;"></div>
      <div class="rdmAuroraOrb is-blue rdmFloatSlow" style="position:absolute;pointer-events:none;"></div>
      <div class="rdmAuroraOrb is-teal rdmFloatMid" style="position:absolute;pointer-events:none;"></div>
      <div class="rdmAuroraOrb is-violet rdmFloatSlow" style="position:absolute;pointer-events:none;"></div>
      <div class="rdmAuroraOrb is-amber rdmFloatMid" style="position:absolute;pointer-events:none;"></div>
      <div class="rdmAuroraOrb is-rose rdmFloatSlow" style="position:absolute;pointer-events:none;"></div>
      <div class="rdmAuroraStreak is-top" style="position:absolute;pointer-events:none;"></div>
      <div class="rdmAuroraStreak is-bot" style="position:absolute;pointer-events:none;"></div>

      <!-- Top-left corner spinning constellation -->
      <svg viewBox="0 0 220 220" class="rdmDecorSvg rdmSvgOrbitTL rdmSpinSlow" style="position:absolute;top:-70px;left:-70px;width:260px;height:260px;pointer-events:none;">
        <circle cx="110" cy="110" r="96" fill="none" stroke="#2563EB" stroke-width="1.35" stroke-dasharray="7 9"/>
        <circle cx="110" cy="110" r="70" fill="none" stroke="#7C3AED" stroke-width="1.1" stroke-dasharray="4 7"/>
        <circle cx="110" cy="110" r="44" fill="none" stroke="#0D9488" stroke-width="1" stroke-dasharray="2 5"/>
        <circle cx="206" cy="110" r="4.5" fill="#2563EB"/>
        <circle cx="110" cy="40" r="3.8" fill="#F59E0B"/>
        <circle cx="40" cy="110" r="3.5" fill="#E11D48"/>
        <circle cx="154" cy="110" r="3" fill="#0D9488"/>
      </svg>

      <!-- Bottom-right corner spinning constellation -->
      <svg viewBox="0 0 220 220" class="rdmDecorSvg rdmSvgOrbitBR rdmSpinSlow" style="position:absolute;bottom:-76px;right:-76px;width:270px;height:270px;pointer-events:none;">
        <circle cx="110" cy="110" r="96" fill="none" stroke="#4F46E5" stroke-width="1.35" stroke-dasharray="6 8"/>
        <circle cx="110" cy="110" r="68" fill="none" stroke="#0D9488" stroke-width="1.1" stroke-dasharray="3 6"/>
        <circle cx="110" cy="110" r="42" fill="none" stroke="#D97706" stroke-width="0.95" stroke-dasharray="2 5"/>
        <circle cx="206" cy="110" r="4.5" fill="#F59E0B"/>
        <circle cx="14" cy="110" r="3.8" fill="#E11D48"/>
        <circle cx="110" cy="14" r="3.8" fill="#2563EB"/>
      </svg>

      <!-- Left-edge subtle cricket seam & stadium pitch oval watermark -->
      <svg viewBox="0 0 260 440" class="rdmCricketArc rdmCricketArcL rdmFloatSlow" style="position:absolute;top:24%;left:-96px;width:260px;height:440px;pointer-events:none;">
        <ellipse cx="90" cy="220" rx="126" ry="188" fill="none" stroke="#2563EB" stroke-width="1.4"/>
        <ellipse cx="90" cy="220" rx="92" ry="142" fill="none" stroke="#0D9488" stroke-width="1.15" stroke-dasharray="7 8"/>
        <path d="M40 76 C125 160, 125 280, 40 364" fill="none" stroke="#E11D48" stroke-width="1.3" stroke-dasharray="4 5"/>
        <path d="M52 76 C137 160, 137 280, 52 364" fill="none" stroke="#E11D48" stroke-width="1.05" stroke-dasharray="2 6"/>
        <circle cx="90" cy="78" r="3.5" fill="#0D9488"/>
        <circle cx="90" cy="362" r="3.5" fill="#2563EB"/>
        <circle cx="182" cy="220" r="4" fill="#F59E0B"/>
      </svg>

      <!-- Right-edge subtle cricket ball seam & pitch oval watermark -->
      <svg viewBox="0 0 260 440" class="rdmCricketArc rdmCricketArcR rdmFloatMid" style="position:absolute;top:16%;right:-96px;width:260px;height:440px;pointer-events:none;">
        <ellipse cx="170" cy="220" rx="126" ry="188" fill="none" stroke="#7C3AED" stroke-width="1.4"/>
        <ellipse cx="170" cy="220" rx="92" ry="142" fill="none" stroke="#2563EB" stroke-width="1.15" stroke-dasharray="6 8"/>
        <path d="M220 76 C135 160, 135 280, 220 364" fill="none" stroke="#D97706" stroke-width="1.3" stroke-dasharray="4 5"/>
        <path d="M208 76 C123 160, 123 280, 208 364" fill="none" stroke="#D97706" stroke-width="1.05" stroke-dasharray="2 6"/>
        <circle cx="78" cy="220" r="4" fill="#7C3AED"/>
        <circle cx="170" cy="32" r="3.5" fill="#E11D48"/>
      </svg>

      <!-- Flowing multi-hue silk horizon wave across lower viewport -->
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none" class="rdmSilkWave" style="position:absolute;left:0;right:0;bottom:0;width:100%;height:34vh;min-height:220px;pointer-events:none;">
        <defs>
          <linearGradient id="rdmWaveFill1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#2563EB" stop-opacity="0.16"/>
            <stop offset="38%" stop-color="#0D9488" stop-opacity="0.14"/>
            <stop offset="72%" stop-color="#7C3AED" stop-opacity="0.15"/>
            <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.13"/>
          </linearGradient>
          <linearGradient id="rdmWaveFill2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.11"/>
            <stop offset="50%" stop-color="#2563EB" stop-opacity="0.13"/>
            <stop offset="100%" stop-color="#E11D48" stop-opacity="0.11"/>
          </linearGradient>
          <linearGradient id="rdmWaveLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#2563EB" stop-opacity="0.40"/>
            <stop offset="35%" stop-color="#0D9488" stop-opacity="0.38"/>
            <stop offset="70%" stop-color="#7C3AED" stop-opacity="0.40"/>
            <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.38"/>
          </linearGradient>
        </defs>
        <path d="M0,190 C220,115 440,245 720,175 C1000,105 1210,235 1440,145 L1440,320 L0,320 Z" fill="url(#rdmWaveFill1)"/>
        <path d="M0,225 C280,155 510,275 820,210 C1080,155 1260,250 1440,195 L1440,320 L0,320 Z" fill="url(#rdmWaveFill2)"/>
        <path d="M0,190 C220,115 440,245 720,175 C1000,105 1210,235 1440,145" fill="none" stroke="url(#rdmWaveLine)" stroke-width="1.6"/>
        <path d="M0,155 C260,225 520,95 790,165 C1050,230 1240,110 1440,160" fill="none" stroke="url(#rdmWaveLine)" stroke-width="1.15" stroke-dasharray="6 8" opacity="0.72"/>
      </svg>

      <!-- Delicate constellation connector web across upper-mid backdrop -->
      <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMin slice" class="rdmConstellationWeb" style="position:absolute;top:0;left:0;right:0;width:100%;height:68vh;pointer-events:none;">
        <g fill="none" stroke-width="1" stroke-dasharray="4 7">
          <polyline points="90,140 240,92 420,175 610,118 820,168 1060,96 1280,156 1390,108" stroke="#2563EB" stroke-opacity="0.34"/>
          <polyline points="150,360 340,295 540,390 770,312 980,382 1210,304 1370,372" stroke="#7C3AED" stroke-opacity="0.30"/>
          <line x1="240" y1="92" x2="340" y2="295" stroke="#0D9488" stroke-opacity="0.24"/>
          <line x1="610" y1="118" x2="540" y2="390" stroke="#2563EB" stroke-opacity="0.22"/>
          <line x1="820" y1="168" x2="770" y2="312" stroke="#D97706" stroke-opacity="0.24"/>
          <line x1="1060" y1="96" x2="1210" y2="304" stroke="#E11D48" stroke-opacity="0.22"/>
        </g>
        <g>
          <circle cx="90" cy="140" r="3" fill="#2563EB"/>
          <circle cx="240" cy="92" r="4" fill="#F59E0B"/>
          <circle cx="420" cy="175" r="2.8" fill="#0D9488"/>
          <circle cx="610" cy="118" r="3.4" fill="#7C3AED"/>
          <circle cx="820" cy="168" r="3.6" fill="#2563EB"/>
          <circle cx="1060" cy="96" r="4" fill="#E11D48"/>
          <circle cx="1280" cy="156" r="3.2" fill="#0D9488"/>
          <circle cx="340" cy="295" r="3.2" fill="#7C3AED"/>
          <circle cx="540" cy="390" r="3.4" fill="#F59E0B"/>
          <circle cx="770" cy="312" r="3" fill="#0D9488"/>
          <circle cx="980" cy="382" r="3.6" fill="#2563EB"/>
          <circle cx="1210" cy="304" r="3.2" fill="#E11D48"/>
        </g>
      </svg>

      <!-- Soft floating stadium bokeh halos -->
      <span class="rdmBokehHalo is-a rdmFloatSlow" style="position:absolute;top:14%;left:11%;width:58px;height:58px;border-radius:9999px;pointer-events:none;"></span>
      <span class="rdmBokehHalo is-b rdmFloatMid" style="position:absolute;top:24%;right:14%;width:44px;height:44px;border-radius:9999px;pointer-events:none;"></span>
      <span class="rdmBokehHalo is-c rdmFloatSlow" style="position:absolute;bottom:22%;left:18%;width:52px;height:52px;border-radius:9999px;pointer-events:none;"></span>
      <span class="rdmBokehHalo is-d rdmFloatMid" style="position:absolute;bottom:28%;right:11%;width:64px;height:64px;border-radius:9999px;pointer-events:none;"></span>

      ${shapesHtml}
      ${sparklesHtml}
      ${dotsHtml}
    `;
    document.body.insertBefore(el, document.body.firstChild);
  }

  /* ── 2. HERO & SUB-PAGE TOP BANNERS (INLINE-ABS POSITIONED) ── */
  const PAGE_META = {
    squad:       { tone: 'blue',    icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
    matches:     { tone: 'teal',    icon: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' },
    records:     { tone: 'violet',  icon: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>' },
    tournaments:  { tone: 'amber',   icon: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55-.47.98-.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>' },
    h2h:          { tone: 'rose',    icon: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>' },
    commentary:   { tone: 'indigo',  icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' },
    calendar:     { tone: 'teal',    icon: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' },
    posters:      { tone: 'amber',   icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>' },
    leaderboards: { tone: 'violet',  icon: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>' },
    points:       { tone: 'sky',     icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/>' },
    bestmatch:    { tone: 'amber',   icon: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>' },
    mvp:          { tone: 'violet',  icon: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>' },
    compare:      { tone: 'indigo',  icon: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>' },
    playerrecords:{ tone: 'blue',    icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' },
    teamrecords:  { tone: 'rose',    icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
    partnerships: { tone: 'emerald', icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
    breakdown:    { tone: 'teal',    icon: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' },
    lineup:       { tone: 'emerald', icon: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>' },
    availability: { tone: 'teal',    icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>' },
    honours:      { tone: 'amber',   icon: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>' },
    socials:      { tone: 'sky',     icon: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>' },
    gallery:      { tone: 'rose',    icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>' },
    news:         { tone: 'indigo',  icon: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/>' },
    updates:      { tone: 'teal',    icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>' },
    download:     { tone: 'violet',  icon: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>' },
    profile:      { tone: 'sky',     icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' },
    admin:        { tone: 'indigo',  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
  };

  function bannerCollageSvg(isHero) {
    const w = isHero ? 760 : 680;
    const h = isHero ? 220 : 140;
    const cx = isHero ? 640 : 596;
    const cy = isHero ? 110 : 70;
    return `<svg aria-hidden="true" class="rdmBannerCollage" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:0.16;">
      <g fill="none" stroke="white" stroke-width="1.15">
        <line x1="0" y1="${cy}" x2="${w}" y2="${cy}" stroke-dasharray="3 9" stroke-opacity="0.22"/>
        <polygon points="56,22 78,35 78,61 56,74 34,61 34,35" stroke-opacity="0.32"/>
        <circle cx="56" cy="48" r="10" stroke-dasharray="3 3" stroke-opacity="0.32"/>
        <path d="M110,${isHero ? 178 : 116} Q185,${isHero ? 110 : 64} 260,${isHero ? 178 : 116} T410,${isHero ? 178 : 116} T560,${isHero ? 178 : 116}" stroke="#99F6E4" stroke-opacity="0.48" stroke-width="1.25"/>
        <polyline points="175,36 242,18 312,44 388,18 456,48" stroke-dasharray="4 5" stroke-opacity="0.36"/>
        <circle cx="${cx}" cy="${cy}" r="${isHero ? 68 : 54}" stroke-dasharray="5 6"/>
        <circle cx="${cx}" cy="${cy}" r="${isHero ? 42 : 33}" stroke-opacity="0.62"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${isHero ? 96 : 74}" ry="${isHero ? 26 : 20}" transform="rotate(-18 ${cx} ${cy})" stroke-opacity="0.54"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${isHero ? 96 : 74}" ry="${isHero ? 26 : 20}" transform="rotate(24 ${cx} ${cy})" stroke-opacity="0.40"/>
        <circle cx="${cx + (isHero ? 72 : 54)}" cy="${cy + (isHero ? 50 : 38)}" r="3.6" fill="#FDE68A" stroke="none"/>
        <circle cx="${cx - (isHero ? 64 : 48)}" cy="${cy - (isHero ? 44 : 30)}" r="3" fill="#99F6E4" stroke="none"/>
        <circle cx="242" cy="18" r="2.8" fill="#FDE68A" stroke="none"/>
        <circle cx="388" cy="18" r="3" fill="#99F6E4" stroke="none"/>
      </g>
      <path fill="#FDE68A" fill-opacity="0.88" d="M${cx - 118} ${isHero ? 44 : 30}l2.2 5.4 5.4 2.2-5.4 2.2-2.2 5.4-2.2-5.4-5.4-2.2 5.4-2.2z"/>
      <path fill="white" fill-opacity="0.86" d="M${cx + (isHero ? 76 : 50)} 22l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8z"/>
      <path fill="#99F6E4" fill-opacity="0.82" d="M126 ${isHero ? 148 : 96}l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8z"/>
      <path fill="#F9A8D4" fill-opacity="0.82" d="M474 ${isHero ? 36 : 26}l1.6 3.8 3.8 1.6-3.8 1.6-1.6 3.8-1.6-3.8-3.8-1.6 3.8-1.6z"/>
    </svg>`;
  }

  function enhanceBanners() {
    const hero = document.querySelector('#home .clubHero');
    if (hero && hero.dataset.rdmHeroV !== '3') {
      hero.dataset.rdmHeroV = '3';
      hero.querySelectorAll('.rdmBannerHairline,.rdmBannerCollage,.rdmBannerTwinkleA,.rdmBannerTwinkleB').forEach((n) => n.remove());
      hero.insertAdjacentHTML('beforeend',
        `<span class="rdmBannerHairline" aria-hidden="true" style="position:absolute;top:0;left:24px;right:24px;height:1.5px;pointer-events:none;z-index:2;"></span>` +
        bannerCollageSvg(true) +
        `<svg viewBox="0 0 24 24" class="rdmBannerTwinkleA rdmTwinkle" aria-hidden="true" style="position:absolute;top:14px;right:26%;width:14px;height:14px;pointer-events:none;z-index:3;"><path fill="#FDE68A" d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4L12 1z"/></svg>` +
        `<svg viewBox="0 0 24 24" class="rdmBannerTwinkleB rdmSparkDrift" aria-hidden="true" style="position:absolute;bottom:14px;left:42%;width:12px;height:12px;pointer-events:none;z-index:3;"><path fill="rgba(255,255,255,0.88)" d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4L12 1z"/></svg>`
      );
    }

    document.querySelectorAll('main > section.page:not(#home)').forEach((sec) => {
      const id = sec.id || '';
      const meta = PAGE_META[id] || { tone: 'blue', icon: '<circle cx="12" cy="12" r="8"/>' };
      const head = sec.querySelector(':scope > .sectionHead');
      if (!head || head.dataset.rdmDecorated === '3') return;
      head.querySelectorAll('.rdmBannerHairline,.rdmBannerCollage,.rdmBannerOrbitCrest,.rdmBannerTwinkleA,.rdmBannerTwinkleB').forEach((n) => n.remove());
      head.dataset.rdmDecorated = '3';
      head.classList.add('rdmToneBanner', `rdmTone-${meta.tone}`);

      head.insertAdjacentHTML('afterbegin',
        `<span class="rdmBannerHairline" aria-hidden="true" style="position:absolute;top:0;left:24px;right:24px;height:1.5px;pointer-events:none;z-index:2;"></span>` +
        bannerCollageSvg(false) +
        `<svg viewBox="0 0 120 120" class="rdmBannerOrbitCrest rdmSpinSlow" aria-hidden="true" style="position:absolute;right:-24px;top:-24px;width:118px;height:118px;pointer-events:none;z-index:2;opacity:0.18;"><circle cx="60" cy="60" r="46" fill="none" stroke="white" stroke-width="1.2" stroke-dasharray="5 7"/><circle cx="60" cy="14" r="3" fill="#FDE68A"/><circle cx="106" cy="60" r="2.5" fill="#99F6E4"/></svg>`
      );

      const titleBox = head.querySelector(':scope > div:first-of-type');
      if (titleBox && !head.querySelector('.rdmBannerIconRing')) {
        const ring = document.createElement('span');
        ring.className = 'rdmBannerIconRing';
        ring.setAttribute('aria-hidden', 'true');
        ring.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${meta.icon}</svg>`;
        titleBox.classList.add('rdmBannerTitleWrap');
        titleBox.insertBefore(ring, titleBox.firstChild);
      } else if (titleBox) {
        titleBox.classList.add('rdmBannerTitleWrap');
      }
    });

    const appStrip = document.querySelector('#home .clubAppStrip');
    if (appStrip && appStrip.dataset.rdmStripV !== '4') {
      appStrip.dataset.rdmStripV = '4';
      appStrip.querySelectorAll('.rdmBannerHairline,.rdmBannerCollage,.rdmCardCornerArc').forEach((n) => n.remove());
      appStrip.insertAdjacentHTML('afterbegin',
        `<svg viewBox="0 0 110 90" class="rdmCardCornerArc" aria-hidden="true" style="position:absolute;top:-10px;right:-10px;width:110px;height:90px;opacity:0.16;pointer-events:none;z-index:0;"><circle cx="80" cy="24" r="28" fill="none" stroke="#4F46E5" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="80" cy="24" r="14" fill="none" stroke="#0D9488" stroke-width="1.2"/><circle cx="96" cy="12" r="3" fill="#2563EB"/></svg>`
      );
    }
  }

  /* ── 3. HOME KPI CARDS: GLOSSY JEWEL-GRADIENT SQUIRCLE ICON BADGES ── */
  const KPI_SPECS = [
    {
      hex: '#2563EB',
      grad: 'linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)',
      glow: 'rgba(37, 99, 235, 0.48)',
      icon: '<path d="M5 3a1 1 0 0 1 1 1v1h11.6a1 1 0 0 1 .8 1.6L16 9.8l2.4 3.2a1 1 0 0 1-.8 1.6H6V20a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1Z" fill="currentColor" fill-opacity="0.95"/>'
    },
    {
      hex: '#0D9488',
      grad: 'linear-gradient(135deg, #0D9488 0%, #059669 100%)',
      glow: 'rgba(13, 148, 136, 0.48)',
      icon: '<path d="M7 3h10v2h3a1 1 0 0 1 1 1v2a4 4 0 0 1-3.3 3.94A5.5 5.5 0 0 1 13 15.9V18h3a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2h3v-2.1a5.5 5.5 0 0 1-4.7-3.96A4 4 0 0 1 3 8V6a1 1 0 0 1 1-1h3V3Zm0 4H5v1a2 2 0 0 0 1.4 1.9A5.6 5.6 0 0 1 7 7Zm10 0a5.6 5.6 0 0 1 .6 2.9A2 2 0 0 0 19 8V7h-2Z" fill="currentColor"/>'
    },
    {
      hex: '#D97706',
      grad: 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
      glow: 'rgba(217, 119, 6, 0.48)',
      icon: '<circle cx="9" cy="8" r="3.5" fill="currentColor"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0 1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1Z" fill="currentColor"/><circle cx="16.5" cy="9" r="2.6" fill="currentColor" fill-opacity="0.72"/><path d="M15.6 13.7a4.6 4.6 0 0 1 5.9 4.4v.9a1 1 0 0 1-1 1h-4.8a6.8 6.8 0 0 0-.1-6.3Z" fill="currentColor" fill-opacity="0.72"/>'
    },
    {
      hex: '#7C3AED',
      grad: 'linear-gradient(135deg, #7C3AED 0%, #DB2777 100%)',
      glow: 'rgba(124, 58, 237, 0.48)',
      icon: '<path d="M12 2.4 14.8 8l6.2.9-4.5 4.4 1 6.2L12 16.6 6.5 19.5l1-6.2L3 8.9 9.2 8 12 2.4Z" fill="currentColor"/>'
    },
  ];

  function enhanceKpiCards() {
    document.querySelectorAll('#home .metricItem').forEach((card, i) => {
      if (card.dataset.rdmKpiDecor === '4') return;
      card.querySelectorAll('.rdmKpiHairline,.rdmKpiCornerRing,.rdmKpiMiniRing,.rdmKpiJewelBadge').forEach((n) => n.remove());
      card.dataset.rdmKpiDecor = '4';
      const spec = KPI_SPECS[i % KPI_SPECS.length];
      card.style.setProperty('--kpi-hex', spec.hex);

      card.insertAdjacentHTML('beforeend', `
        <span class="rdmKpiHairline" aria-hidden="true" style="position:absolute;top:0;left:14px;right:14px;height:2.5px;pointer-events:none;"></span>
        <svg viewBox="0 0 100 100" class="rdmKpiCornerRing" aria-hidden="true" style="position:absolute;right:-20px;bottom:-20px;width:82px;height:82px;opacity:0.12;pointer-events:none;">
          <circle cx="62" cy="62" r="34" fill="none" stroke="${spec.hex}" stroke-width="2" stroke-dasharray="5 5"/>
          <circle cx="62" cy="62" r="20" fill="none" stroke="${spec.hex}" stroke-width="1.4"/>
          <circle cx="62" cy="62" r="5" fill="${spec.hex}"/>
        </svg>
        <span class="rdmKpiJewelBadge" aria-hidden="true" style="position:absolute;top:12px;right:12px;width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#FFFFFF;background:${spec.grad};box-shadow:0 8px 18px -5px ${spec.glow},inset 0 1px 0 rgba(255,255,255,0.42);pointer-events:none;">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" style="display:block;width:19px;height:19px;filter:drop-shadow(0 1px 2px rgba(0,0,0,0.18));">${spec.icon}</svg>
        </span>
      `);
    });
  }

  /* ── 4. PORTAL HUB TILES: CORNER ORB + MICRO DIAMOND SPARKLE ── */
  const HUB_TONES = ['#2563EB', '#0D9488', '#7C3AED', '#D97706', '#0284C7', '#D97706', '#059669', '#E11D48'];
  function enhanceHubTiles() {
    document.querySelectorAll('#home .rdmPortalHubGrid .rdmHubTile').forEach((tile, i) => {
      if (tile.dataset.rdmTileDecor === '3') return;
      tile.querySelectorAll('.rdmTileCornerOrb,.rdmTileSpark').forEach((n) => n.remove());
      tile.dataset.rdmTileDecor = '3';
      const hex = HUB_TONES[i % HUB_TONES.length];
      tile.style.setProperty('--tile-hex', hex);
      tile.insertAdjacentHTML('afterbegin',
        `<span class="rdmTileCornerOrb" aria-hidden="true" style="position:absolute;top:-18px;right:-18px;width:60px;height:60px;border-radius:9999px;pointer-events:none;"></span>` +
        `<svg viewBox="0 0 24 24" class="rdmTileSpark" aria-hidden="true" style="position:absolute;top:11px;right:12px;width:11px;height:11px;color:${hex};opacity:0.42;pointer-events:none;"><path fill="currentColor" d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4L12 1z"/></svg>`
      );
    });
  }

  /* ── 5. SLEEK CORNER ORBIT ARCS ON INTEL, SPOTLIGHT, LEADERS & TROPHIES ── */
  function enhanceFeatureCards() {
    const defs = [
      { sel: '#rdmProIntelSection .rdmProFormCard', hex: '#2563EB' },
      { sel: '#rdmProIntelSection .rdmProRolesCard', hex: '#7C3AED' },
      { sel: '#home .leadCard.captain', hex: '#2563EB' },
      { sel: '#home .leadCard.vice', hex: '#0D9488' },
      { sel: '#honours .honours > .honour', hex: '#D97706' },
      { sel: '#home .rdmProSpotlightCard.is-bat', hex: '#2563EB' },
      { sel: '#home .rdmProSpotlightCard.is-impact', hex: '#7C3AED' },
    ];
    defs.forEach(({ sel, hex }) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (el.dataset.rdmArc === '3') return;
        el.dataset.rdmArc = '3';
        el.insertAdjacentHTML('afterbegin',
          `<svg viewBox="0 0 110 90" class="rdmCardCornerArc" aria-hidden="true" style="position:absolute;top:-8px;right:-8px;width:96px;height:78px;opacity:0.15;pointer-events:none;z-index:0;"><circle cx="80" cy="24" r="28" fill="none" stroke="${hex}" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="80" cy="24" r="14" fill="none" stroke="${hex}" stroke-width="1.2"/><circle cx="96" cy="12" r="3" fill="${hex}"/></svg>`
        );
      });
    });
  }

  /* ── 6. COMPACT JEWEL-LINE DIVIDERS (NO TEXT NOISE) ── */
  function makeJewelDivider(id, c1, c2) {
    if (document.getElementById(id)) return null;
    const d = document.createElement('div');
    d.id = id;
    d.className = 'rdmJewelDivider';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" class="rdmPulseSoft" style="color:${c1};flex-shrink:0;"><path fill="currentColor" d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6L12 1z"/></svg>` +
      `<span class="rdmJewelDot" style="background:${c2};"></span>` +
      `<svg viewBox="0 0 24 24" width="10" height="10" class="rdmPulseSoft" style="color:${c2};animation-delay:0.9s;flex-shrink:0;"><path fill="currentColor" d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6L12 1z"/></svg>`;
    return d;
  }

  function enhanceDividers() {
    const home = document.getElementById('home');
    if (!home) return;
    const targets = [
      { id: 'rdmJDivIntel', sel: '#rdmProIntelSection', c1: '#2563EB', c2: '#7C3AED' },
      { id: 'rdmJDivTrophy', sel: '#rdmProTrophySection', c1: '#D97706', c2: '#E11D48' },
      { id: 'rdmJDivApp', sel: '#home .clubAppStrip', c1: '#0D9488', c2: '#4F46E5' },
    ];
    targets.forEach(({ id, sel, c1, c2 }) => {
      const target = document.querySelector(sel);
      if (target && !document.getElementById(id)) {
        const div = makeJewelDivider(id, c1, c2);
        if (div) target.insertAdjacentElement('beforebegin', div);
      }
    });
  }

  function applyAll() {
    if (isPortalView()) return;
    mountAmbientDecor();
    enhanceBanners();
    enhanceKpiCards();
    enhanceHubTiles();
    enhanceFeatureCards();
    enhanceDividers();
  }

  function init() {
    applyAll();
    [350, 1200, 2600].forEach((ms) => setTimeout(applyAll, ms));
    window.addEventListener('rdm:data-updated', applyAll);
    window.addEventListener('hashchange', () => setTimeout(applyAll, 60));
    document.addEventListener('click', (e) => {
      if (e.target.closest && e.target.closest('[data-page],[data-go]')) {
        setTimeout(applyAll, 60);
      }
    });
    window.rdmDeskDecorRefresh = applyAll;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

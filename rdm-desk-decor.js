/* ==========================================================================
   RDM AUTOMATIC NEW YEAR 2027 — COUTURE 24K GOLD GALA (v2027.5.0)
   100% automatic, zero extra top banners/garlands/buttons, zero click blocking.
   - Today-only (Dec 31 2026 / Jan 1 2027) full-bleed Grand Finale wallpaper
     framing the viewport with fireworks, aurora & sky lanterns
   - Dual high-DPI click-through Canvas layers with additive glow blending
   - Shooting golden comets, expanding firework shockwave rings & crackle pops
   - Glitter rain curtain, twinkling starfield, diamond dust & fairy bokeh orbs
   - Rising sky lanterns, glossy edge balloons, embers & curled foil streamers
   - Multi-shape confetti storm with metallic specular flashes
   - Pointer fairy-spark trail + click/tap grand firework + confetti cannon
   Respects prefers-reduced-motion & tab visibility automatically.
   ========================================================================== */
(function () {
  'use strict';

  const GALA_BG_IMG = 'src/assets/images/rdm_ny2027_grand_finale_1798770918944.jpg';

  const isPortalView = () => {
    try {
      const p = (document.documentElement.dataset.rdmPortal || '').toLowerCase();
      return p === 'admin' || p === 'player';
    } catch {
      return false;
    }
  };

  const getCelebrationCopy = (now = new Date()) => {
    const y = now.getFullYear();
    const m = now.getMonth();
    const d = now.getDate();
    if (m === 0) {
      return {
        phase: 'newyear',
        year: y,
        title: `WELCOME ${y}`,
        sub: `Happy New Year · Rehan Dominators Mahuawan`,
        caption: `Happy New Year ${y}`,
        aria: `Welcome ${y} — Happy New Year from Rehan Dominators Mahuawan`
      };
    }
    if (m === 11) {
      return {
        phase: 'farewell',
        year: y,
        title: `BYE BYE ${y}`,
        sub: d === 31
          ? `Welcome ${y + 1} Soon · Rehan Dominators Mahuawan`
          : `Season Finale · Rehan Dominators Mahuawan`,
        caption: `Bye Bye ${y}`,
        aria: `Bye Bye ${y} from Rehan Dominators Mahuawan`
      };
    }
    return {
      phase: 'year',
      year: y,
      title: `WELCOME ${y}`,
      sub: '',
      caption: `Welcome ${y}`,
      aria: `Welcome ${y} — Rehan Dominators Mahuawan`
    };
  };

  const isCelebrationDay = () => true;

  function syncCelebrationDayAttr() {
    try {
      const info = getCelebrationCopy();
      document.documentElement.dataset.ny27Phase = info.phase;
      document.documentElement.dataset.ny27Year = String(info.year);
      if (isCelebrationDay()) {
        document.documentElement.dataset.ny27Day = '1';
      } else {
        delete document.documentElement.dataset.ny27Day;
      }
    } catch {}
  }

  const prefersReducedMotion = () => {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  };

  const isDarkTheme = () => {
    try {
      return document.documentElement.classList.contains('dark');
    } catch {
      return false;
    }
  };

  const FESTIVE_COLORS = [
    '#D4AF37', // 24K Champagne Gold
    '#F5E6B8', // Pale Champagne
    '#ECC96B', // Liquid Gold
    '#B8860B', // Burnished Bronze
    '#E5A39B', // Rose Gold
    '#E5E7EB', // Platinum Silver
    '#FFFDF5', // Pearl Ivory
    '#FFFFFF', // Diamond White
    '#10B981', // Rare Emerald Jewel
    '#9F1239'  // Rare Pigeon-Blood Ruby
  ];

  const BALLOON_COLORS = [
    ['#FFF6D6', '#B8860B'], // 24K Brushed Gold
    ['#FDE8E4', '#BE7A72'], // Couture Rose Gold
    ['#FFFFFF', '#9CA3AF'], // Platinum Pearl
    ['#FEF3C7', '#92400E'], // Burnished Champagne
    ['#ECFDF5', '#065F46'], // Imperial Emerald
    ['#FFF1F2', '#881337']  // Royal Ruby
  ];

  const FW_PALETTES = [
    ['#D4AF37', '#F5E6B8', '#FFFDF5'],
    ['#ECC96B', '#FFFFFF', '#B8860B'],
    ['#E5A39B', '#F5E6B8', '#FFFDF5'],
    ['#F5E6B8', '#E5E7EB', '#FFFFFF'],
    ['#D4AF37', '#9F1239', '#FFFDF5'],
    ['#D4AF37', '#10B981', '#F5E6B8'],
    ['#B8860B', '#ECC96B', '#FFFFFF']
  ];

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);

  let bgCanvas = null;
  let bgCtx = null;
  let fgCanvas = null;
  let fgCtx = null;
  let cw = 0;
  let ch = 0;
  let dpr = 1;
  let rafId = 0;
  let lastFrame = 0;
  let nextLaunchAt = 0;
  let nextCometAt = 0;
  let nextAutoConfettiAt = 0;
  let lastTrailAt = 0;
  let reduced = prefersReducedMotion();

  const MAX_SPARKS = 1600;
  const MAX_EXTRA_CONFETTI = 220;
  const MAX_TRAIL = 110;

  // Pooled arrays delivering 3,000+ smooth celebratory elements on desktop
  const stars = [];
  const bokeh = [];
  const lanterns = [];
  const balloons = [];
  const embers = [];
  const glitterRain = [];
  const confetti = [];
  const extraConfetti = [];
  const streamers = [];
  const glints = [];
  const comets = [];
  const shockwaves = [];
  const trail = [];
  const rockets = [];
  const sparks = [];

  /* ── 1. CLEANUP OLD / MANUAL DECOR ── */
  function removeLegacyNodes() {
    ['rdmDeskDecor', 'rdmNY2027Banner', 'rdmNY2027Reopen', 'ny27GarlandWrap'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
    document.querySelectorAll(
      '.rdmBannerCollage,.rdmBannerTwinkleA,.rdmBannerTwinkleB,.rdmBannerOrbitCrest,' +
      '.rdmTileCornerOrb,.rdmTileSpark,.rdmCardCornerArc,.rdmJewelDivider,.rdmKpiCornerRing'
    ).forEach((n) => n.remove());
  }

  /* ── 2. MOUNT DUAL AUTOMATIC LAYERS ── */
  function mountStage() {
    if (!document.body) return;
    syncCelebrationDayAttr();
    const todayTheme = isCelebrationDay();

    let stage = document.getElementById('rdmNY2027Stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.id = 'rdmNY2027Stage';
      stage.className = 'rdmNY2027Stage';
      stage.setAttribute('aria-hidden', 'true');
      stage.innerHTML = `
        ${todayTheme ? `<img class="ny27GalaBgImg" src="${GALA_BG_IMG}" alt="" decoding="async" onerror="this.style.display='none'"><div class="ny27GalaScrim"></div>` : ''}
        <div class="ny27Beam is-left"></div>
        <div class="ny27Beam is-left-inner"></div>
        <div class="ny27Beam is-right"></div>
        <div class="ny27Beam is-right-inner"></div>
        <div class="ny27Glow is-gold"></div>
        <div class="ny27Glow is-crimson"></div>
        <div class="ny27Glow is-amber"></div>
        <div class="ny27Glow is-rose"></div>
        <svg class="ny27Corner is-tl" viewBox="0 0 220 220" fill="none" focusable="false">
          <path d="M0 192 A192 192 0 0 0 192 0" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.9"/>
          <path d="M0 182 A182 182 0 0 0 182 0" stroke="#F5E6B8" stroke-opacity="0.22" stroke-width="0.6" stroke-dasharray="3 6"/>
          <path d="M0 144 A144 144 0 0 0 144 0" stroke="#D4AF37" stroke-opacity="0.38" stroke-width="0.9"/>
          <path d="M0 104 A104 104 0 0 0 104 0" stroke="#F5E6B8" stroke-opacity="0.26" stroke-width="0.7" stroke-dasharray="2 5"/>
          <line x1="0" y1="0" x2="176" y2="38" stroke="#D4AF37" stroke-opacity="0.18" stroke-width="0.6"/>
          <line x1="0" y1="0" x2="148" y2="108" stroke="#D4AF37" stroke-opacity="0.20" stroke-width="0.6"/>
          <line x1="0" y1="0" x2="108" y2="148" stroke="#D4AF37" stroke-opacity="0.18" stroke-width="0.6"/>
          <line x1="0" y1="0" x2="38" y2="176" stroke="#D4AF37" stroke-opacity="0.16" stroke-width="0.6"/>
          <path d="M126 30l2.2 7.2 7.2 2.2-7.2 2.2-2.2 7.2-2.2-7.2-7.2-2.2 7.2-2.2 2.2-7.2Z" fill="#F5E6B8" fill-opacity="0.90"/>
          <path d="M126 33.5l0.9 5 5 0.9-5 0.9-0.9 5-0.9-5-5-0.9 5-0.9 0.9-5Z" fill="#FFFDF5" fill-opacity="0.95"/>
          <path d="M46 116l1.9 6.2 6.2 1.9-6.2 1.9-1.9 6.2-1.9-6.2-6.2-1.9 6.2-1.9 1.9-6.2Z" fill="#D4AF37" fill-opacity="0.86"/>
          <rect x="99" y="99" width="6" height="6" transform="rotate(45 102 102)" stroke="#F5E6B8" stroke-opacity="0.6" stroke-width="0.8" fill="#D4AF37" fill-opacity="0.28"/>
        </svg>
        <svg class="ny27Corner is-tr" viewBox="0 0 220 220" fill="none" focusable="false">
          <path d="M28 0 A192 192 0 0 0 220 192" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.9"/>
          <path d="M38 0 A182 182 0 0 0 220 182" stroke="#F5E6B8" stroke-opacity="0.22" stroke-width="0.6" stroke-dasharray="3 6"/>
          <path d="M76 0 A144 144 0 0 0 220 144" stroke="#D4AF37" stroke-opacity="0.38" stroke-width="0.9"/>
          <path d="M116 0 A104 104 0 0 0 220 104" stroke="#F5E6B8" stroke-opacity="0.26" stroke-width="0.7" stroke-dasharray="2 5"/>
          <line x1="220" y1="0" x2="44" y2="38" stroke="#D4AF37" stroke-opacity="0.18" stroke-width="0.6"/>
          <line x1="220" y1="0" x2="72" y2="108" stroke="#D4AF37" stroke-opacity="0.20" stroke-width="0.6"/>
          <line x1="220" y1="0" x2="112" y2="148" stroke="#D4AF37" stroke-opacity="0.18" stroke-width="0.6"/>
          <path d="M94 30l2.2 7.2 7.2 2.2-7.2 2.2-2.2 7.2-2.2-7.2-7.2-2.2 7.2-2.2 2.2-7.2Z" fill="#F5E6B8" fill-opacity="0.90"/>
          <path d="M174 116l1.9 6.2 6.2 1.9-6.2 1.9-1.9 6.2-1.9-6.2-6.2-1.9 6.2-1.9 1.9-6.2Z" fill="#D4AF37" fill-opacity="0.86"/>
          <rect x="115" y="99" width="6" height="6" transform="rotate(45 118 102)" stroke="#F5E6B8" stroke-opacity="0.6" stroke-width="0.8" fill="#D4AF37" fill-opacity="0.28"/>
        </svg>
        <svg class="ny27Corner is-bl" viewBox="0 0 220 220" fill="none" focusable="false">
          <path d="M0 28 A192 192 0 0 1 192 220" stroke="#D4AF37" stroke-opacity="0.30" stroke-width="0.9"/>
          <path d="M0 38 A182 182 0 0 1 182 220" stroke="#F5E6B8" stroke-opacity="0.20" stroke-width="0.6" stroke-dasharray="3 6"/>
          <path d="M0 76 A144 144 0 0 1 144 220" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.9"/>
          <line x1="0" y1="220" x2="148" y2="112" stroke="#D4AF37" stroke-opacity="0.18" stroke-width="0.6"/>
          <line x1="0" y1="220" x2="108" y2="72" stroke="#D4AF37" stroke-opacity="0.16" stroke-width="0.6"/>
          <path d="M102 152l2.1 6.8 6.8 2.1-6.8 2.1-2.1 6.8-2.1-6.8-6.8-2.1 6.8-2.1 2.1-6.8Z" fill="#D4AF37" fill-opacity="0.84"/>
          <rect x="64" y="138" width="5.5" height="5.5" transform="rotate(45 66.75 140.75)" stroke="#F5E6B8" stroke-opacity="0.58" stroke-width="0.8" fill="#D4AF37" fill-opacity="0.24"/>
        </svg>
        <svg class="ny27Corner is-br" viewBox="0 0 220 220" fill="none" focusable="false">
          <path d="M28 220 A192 192 0 0 1 220 28" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.9"/>
          <path d="M38 220 A182 182 0 0 1 220 38" stroke="#F5E6B8" stroke-opacity="0.22" stroke-width="0.6" stroke-dasharray="3 6"/>
          <path d="M76 220 A144 144 0 0 1 220 76" stroke="#D4AF37" stroke-opacity="0.38" stroke-width="0.9"/>
          <path d="M116 220 A104 104 0 0 1 220 116" stroke="#F5E6B8" stroke-opacity="0.26" stroke-width="0.7" stroke-dasharray="2 5"/>
          <line x1="220" y1="220" x2="72" y2="112" stroke="#D4AF37" stroke-opacity="0.20" stroke-width="0.6"/>
          <line x1="220" y1="220" x2="112" y2="72" stroke="#D4AF37" stroke-opacity="0.18" stroke-width="0.6"/>
          <path d="M114 158l2.2 7.2 7.2 2.2-7.2 2.2-2.2 7.2-2.2-7.2-7.2-2.2 7.2-2.2 2.2-7.2Z" fill="#F5E6B8" fill-opacity="0.90"/>
          <path d="M114 161.5l0.9 5 5 0.9-5 0.9-0.9 5-0.9-5-5-0.9 5-0.9 0.9-5Z" fill="#FFFDF5" fill-opacity="0.95"/>
          <path d="M170 96l1.9 6.2 6.2 1.9-6.2 1.9-1.9 6.2-1.9-6.2-6.2-1.9 6.2-1.9 1.9-6.2Z" fill="#D4AF37" fill-opacity="0.86"/>
          <rect x="148" y="132" width="6" height="6" transform="rotate(45 151 135)" stroke="#F5E6B8" stroke-opacity="0.6" stroke-width="0.8" fill="#D4AF37" fill-opacity="0.28"/>
        </svg>
        <canvas id="rdmNY2027Canvas" class="ny27Canvas"></canvas>
      `;
      document.body.insertBefore(stage, document.body.firstChild);
    } else if (todayTheme && !stage.querySelector('.ny27GalaBgImg')) {
      stage.insertAdjacentHTML('afterbegin', `<img class="ny27GalaBgImg" src="${GALA_BG_IMG}" alt="" decoding="async" onerror="this.style.display='none'"><div class="ny27GalaScrim"></div>`);
    }

    let overlay = document.getElementById('rdmNY2027Overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'rdmNY2027Overlay';
      overlay.className = 'rdmNY2027Overlay';
      overlay.setAttribute('aria-hidden', 'true');
      overlay.innerHTML = `<canvas id="rdmNY2027FgCanvas" class="ny27Canvas"></canvas>`;
      document.body.appendChild(overlay);
    }

    bgCanvas = document.getElementById('rdmNY2027Canvas');
    fgCanvas = document.getElementById('rdmNY2027FgCanvas');
    try { bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null; } catch { bgCtx = null; }
    try { fgCtx = fgCanvas ? fgCanvas.getContext('2d') : null; } catch { fgCtx = null; }

    resizeCanvases();
    seedWorld();
  }

  function resizeCanvases() {
    try {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      cw = Math.max(1, window.innerWidth || 1280);
      ch = Math.max(1, window.innerHeight || 720);

      [[bgCanvas, bgCtx], [fgCanvas, fgCtx]].forEach(([cv, cx]) => {
        if (!cv || !cx) return;
        cv.width = Math.round(cw * dpr);
        cv.height = Math.round(ch * dpr);
        cv.style.width = `${cw}px`;
        cv.style.height = `${ch}px`;
        cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      });
    } catch {}
  }

  /* ── 3. SEED 3,000+ CELEBRATORY ELEMENTS ── */
  function seedWorld() {
    const mobile = cw < 700;

    // 1) Twinkling starfield & diamond glitter dust
    stars.length = 0;
    const starCount = mobile ? 460 : 1050;
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: rand(0, cw), y: rand(0, ch), r: rand(0.5, 2.1),
        phase: rand(0, Math.PI * 2), speed: rand(0.9, 3.6),
        diamond: i % 8 === 0,
        color: i % 13 === 0 ? '#E5A39B' : (i % 11 === 0 ? '#E5E7EB' : (i % 4 === 0 ? '#FFFDF5' : '#D4AF37'))
      });
    }

    // 2) Out-of-focus champagne fairy bokeh orbs
    bokeh.length = 0;
    const bokehCount = mobile ? 46 : 120;
    for (let i = 0; i < bokehCount; i++) {
      bokeh.push({
        x: rand(0, cw), y: rand(0, ch), r: rand(12, mobile ? 34 : 56),
        vx: rand(-0.2, 0.2), vy: rand(-0.24, 0.12),
        phase: rand(0, Math.PI * 2), alpha: rand(0.03, 0.085),
        color: pick(['#D4AF37', '#F5E6B8', '#ECC96B', '#E5A39B', '#FFFDF5', '#B8860B'])
      });
    }

    // 3) Floating golden sky lanterns
    lanterns.length = 0;
    const lanternCount = mobile ? 10 : 24;
    for (let i = 0; i < lanternCount; i++) {
      lanterns.push({
        x: rand(0, cw), y: rand(0, ch), s: rand(0.6, 1.35),
        vy: -rand(0.22, 0.56), vx: rand(-0.18, 0.18),
        sway: rand(0, Math.PI * 2), swayAmp: rand(0.25, 0.65)
      });
    }

    // 4) Glossy celebration balloons along outer sky/edges
    balloons.length = 0;
    const balloonCount = mobile ? 8 : 16;
    for (let i = 0; i < balloonCount; i++) {
      const left = i % 2 === 0;
      const x = cw > 920
        ? (left ? rand(cw * 0.02, cw * 0.2) : rand(cw * 0.8, cw * 0.98))
        : rand(cw * 0.05, cw * 0.95);
      const [hi, base] = pick(BALLOON_COLORS);
      balloons.push({
        x, y: rand(ch * 0.05, ch * 1.15), r: rand(13, 23),
        vy: -rand(0.26, 0.58), sway: rand(0, Math.PI * 2), hi, base, left
      });
    }

    // 5) Rising golden & aurora firefly embers
    embers.length = 0;
    const emberCount = mobile ? 110 : 220;
    for (let i = 0; i < emberCount; i++) {
      embers.push({
        x: rand(0, cw), y: rand(0, ch), r: rand(0.9, 2.7),
        vy: -rand(0.26, 1.05), vx: rand(-0.32, 0.32), phase: rand(0, Math.PI * 2),
        color: i % 9 === 0 ? '#E5A39B' : (i % 5 === 0 ? '#FFFDF5' : (i % 3 === 0 ? '#F5E6B8' : '#D4AF37'))
      });
    }

    // 6) Cascading 24K gold-leaf glitter rain curtain (foreground)
    glitterRain.length = 0;
    const grCount = mobile ? 110 : 260;
    for (let i = 0; i < grCount; i++) {
      glitterRain.push({
        x: rand(0, cw), y: rand(-ch, ch),
        vy: rand(1.05, 2.75), vx: rand(-0.22, 0.22),
        r: rand(0.75, 1.8), phase: rand(0, Math.PI * 2), speed: rand(4, 10),
        color: pick(['#F5E6B8', '#D4AF37', '#FFFDF5', '#ECC96B', '#E5A39B'])
      });
    }

    // 7) Multi-shape foil confetti storm with metallic specular flash
    confetti.length = 0;
    const confCount = mobile ? 190 : 400;
    for (let i = 0; i < confCount; i++) {
      const shape = i % 5 === 0 ? 'circle' : (i % 3 === 0 ? 'diamond' : 'rect');
      confetti.push({
        x: rand(0, cw), y: rand(-ch, ch),
        vy: rand(0.62, 2.05), vx: rand(-0.48, 0.48),
        w: rand(3.5, 8.4), h: rand(2.2, 5.2),
        rot: rand(0, Math.PI * 2), vRot: rand(-0.085, 0.085),
        sway: rand(0, Math.PI * 2), swayFreq: rand(1.5, 3.4),
        depth: rand(0.55, 1.15), shape, color: pick(FESTIVE_COLORS)
      });
    }

    // 8) Curled champagne & gold-foil serpentine streamers
    streamers.length = 0;
    const streamerCount = mobile ? 20 : 44;
    for (let i = 0; i < streamerCount; i++) {
      streamers.push({
        x: rand(0, cw), y: rand(-ch * 0.6, ch),
        vy: rand(0.62, 1.55), vx: rand(-0.32, 0.32),
        len: rand(22, 44), amp: rand(4.5, 9),
        phase: rand(0, Math.PI * 2), freq: rand(2.2, 4.2), rot: rand(-0.5, 0.5),
        color: pick(['#D4AF37', '#F5E6B8', '#ECC96B', '#E5A39B', '#B8860B', '#E5E7EB'])
      });
    }

    // 9) Crisp 4-point diamond glints shimmering across viewport
    glints.length = 0;
    const glintCount = mobile ? 72 : 165;
    for (let i = 0; i < glintCount; i++) {
      glints.push({
        x: rand(0, cw), y: rand(0, ch), size: rand(3.2, 8.6),
        phase: rand(0, Math.PI * 2), speed: rand(1.6, 4.2),
        color: pick(['#F5E6B8', '#FFFFFF', '#D4AF37', '#ECC96B', '#E5A39B'])
      });
    }
  }

  /* ── 4. NEXT-GEN FIREWORKS, COMETS, SHOCKWAVES & CRACKLE ── */
  function pushSpark(s) {
    if (sparks.length >= MAX_SPARKS) return;
    sparks.push(s);
  }

  function spawnShockwave(x, y, color, maxR = 110) {
    if (shockwaves.length > 14) shockwaves.shift();
    shockwaves.push({ x, y, r: 8, maxR, color, alpha: 0.72, life: 0.62, maxLife: 0.62 });
  }

  function spawnComet() {
    const fromLeft = Math.random() < 0.65;
    comets.push({
      x: fromLeft ? -40 : cw + 40,
      y: rand(ch * 0.04, ch * 0.28),
      vx: (fromLeft ? 1 : -1) * rand(8.5, 13.5),
      vy: rand(2.2, 4.4),
      len: rand(95, 165),
      color: pick(['#F5E6B8', '#FFFDF5', '#D4AF37', '#ECC96B']),
      life: 1.8, age: 0
    });
  }

  function spawnBurst(x, y, scale = 1, isSecondary = false) {
    const pal = pick(FW_PALETTES);
    const dark = isDarkTheme() || document.documentElement.dataset.ny27Day === '1';
    const style = isSecondary ? 'crackle' : pick(['peony', 'willow', 'ring', 'double-ring', 'star', 'chrysanthemum']);
    const baseCount = isSecondary ? 14 : (cw < 700 ? 42 : 70);
    const count = Math.round(baseCount * scale);
    const alphaBase = dark ? 1.0 : 0.86;

    if (!isSecondary) {
      spawnShockwave(x, y, pal[0], (cw < 700 ? 85 : 135) * scale);
    }

    if (style === 'ring' || style === 'double-ring') {
      const rings = style === 'double-ring' ? 2 : 1;
      for (let r = 0; r < rings; r++) {
        const ringSpeed = (r === 0 ? 4.0 : 2.2) * scale;
        const ringColor = r === 0 ? pal[0] : pal[1];
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count;
          const life = rand(1.1, 1.6);
          pushSpark({
            x, y, prevX: x, prevY: y,
            vx: Math.cos(angle) * ringSpeed * rand(0.95, 1.05),
            vy: Math.sin(angle) * ringSpeed * rand(0.95, 1.05),
            size: r === 0 ? 2.7 : 2.0,
            color: i % 5 === 0 ? pal[2] : ringColor,
            alpha: alphaBase, life, maxLife: life,
            drag: 0.968, gravity: 0.042, glitter: i % 3 === 0, crackle: false
          });
        }
      }
      return;
    }

    if (style === 'star') {
      const points = 5;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const starFactor = 0.56 + 0.58 * Math.abs(Math.cos((angle * points) / 2));
        const speed = 4.25 * starFactor * scale;
        const life = rand(1.1, 1.55);
        pushSpark({
          x, y, prevX: x, prevY: y,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          size: rand(1.9, 3.1), color: i % 3 === 0 ? pal[2] : pal[0],
          alpha: alphaBase, life, maxLife: life,
          drag: 0.965, gravity: 0.042, glitter: true, crackle: false
        });
      }
      return;
    }

    const isWillow = style === 'willow';
    const isChrys = style === 'chrysanthemum';
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + rand(-0.1, 0.1);
      const speed = isSecondary ? rand(0.8, 2.3) : rand(1.0, isWillow ? 4.3 : (isChrys ? 5.3 : 4.8)) * scale;
      const life = isSecondary ? rand(0.32, 0.58) : (isWillow ? rand(1.45, 2.1) : (isChrys ? rand(1.18, 1.7) : rand(0.95, 1.48)));
      pushSpark({
        x, y, prevX: x, prevY: y,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        size: isSecondary ? rand(1.1, 1.9) : rand(1.5, 2.9),
        color: i % 4 === 0 ? pal[2] : (i % 2 === 0 ? pal[0] : pal[1]),
        alpha: alphaBase, life, maxLife: life,
        drag: isWillow ? rand(0.954, 0.97) : rand(0.96, 0.976),
        gravity: isWillow ? 0.07 : 0.048,
        glitter: isChrys || isSecondary || i % 4 === 0,
        crackle: !isSecondary && (isWillow || isChrys) && i % 14 === 0
      });
    }
  }

  function spawnConfettiCannon(x, y, amount = 44) {
    for (let i = 0; i < amount; i++) {
      if (extraConfetti.length >= MAX_EXTRA_CONFETTI) extraConfetti.shift();
      const angle = rand(0, Math.PI * 2);
      const spd = rand(2.4, 9.0);
      extraConfetti.push({
        x, y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - rand(1.8, 4.4),
        w: rand(4.5, 9.2), h: rand(2.6, 5.4),
        rot: rand(0, Math.PI * 2), vRot: rand(-0.2, 0.2),
        life: rand(1.9, 3.6), age: 0, color: pick(FESTIVE_COLORS)
      });
    }
  }

  function launchRocket(tx, ty, scale = 1) {
    if (!cw || !ch) return;
    const gx = tx !== undefined ? tx : rand(cw * 0.05, cw * 0.95);
    const gy = ty !== undefined ? ty : rand(ch * 0.08, ch * 0.54);
    rockets.push({
      x: gx + rand(-40, 40),
      y: Math.min(ch * 0.96, gy + rand(180, 320)),
      tx: gx, ty: gy, vy: -rand(7.2, 10.0),
      color: pick(['#F5C96B', '#FFE8A3', '#FB7185', '#34D399', '#38BDF8', '#FFFFFF']),
      scale
    });
  }

  function triggerSalvo(times = 5) {
    if (reduced || document.hidden) return;
    for (let i = 0; i < times; i++) {
      setTimeout(() => {
        if (!document.hidden && !reduced) {
          launchRocket(rand(cw * 0.08, cw * 0.92), rand(ch * 0.09, ch * 0.44), rand(0.92, 1.28));
        }
      }, i * 160);
    }
  }

  /* ── 5. DRAWING HELPERS ── */
  function drawDiamond(ctx, x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + r * 0.26, y - r * 0.26);
    ctx.lineTo(x + r, y);
    ctx.lineTo(x + r * 0.26, y + r * 0.26);
    ctx.lineTo(x, y + r);
    ctx.lineTo(x - r * 0.26, y + r * 0.26);
    ctx.lineTo(x - r, y);
    ctx.lineTo(x - r * 0.26, y - r * 0.26);
    ctx.closePath();
    ctx.fill();
  }

  function drawLantern(ctx, l, glowMode) {
    const w = 13 * l.s;
    const h = 17 * l.s;
    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.globalAlpha = glowMode ? 0.24 : 0.16;
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(0, 0, w * 1.75, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = glowMode ? 0.92 : 0.78;
    ctx.fillStyle = '#F5C96B';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, 4);
    else ctx.rect(-w / 2, -h / 2, w, h);
    ctx.fill();

    ctx.globalAlpha = 0.96;
    ctx.fillStyle = '#FFFBEB';
    ctx.beginPath();
    ctx.arc(0, h * 0.14, w * 0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#92400E';
    ctx.fillRect(-w * 0.28, h * 0.44, w * 0.56, 2);
    ctx.restore();
  }

  function drawBalloon(ctx, b, glowMode) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.globalAlpha = glowMode ? 0.36 : 0.28;
    ctx.strokeStyle = b.hi;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, b.r * 1.12);
    ctx.quadraticCurveTo(Math.sin(b.sway) * 7, b.r * 2.1, -Math.cos(b.sway) * 4, b.r * 3.1);
    ctx.stroke();

    ctx.globalAlpha = glowMode ? 0.66 : 0.56;
    ctx.fillStyle = b.base;
    ctx.beginPath();
    ctx.ellipse(0, 0, b.r * 0.86, b.r * 1.05, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 0.62;
    ctx.fillStyle = b.hi;
    ctx.beginPath();
    ctx.ellipse(-b.r * 0.28, -b.r * 0.34, b.r * 0.24, b.r * 0.38, -0.45, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = b.base;
    ctx.fillRect(-2, b.r * 1.03, 4, 3);
    ctx.restore();
  }

  /* ── 6. MAIN RENDER LOOP ── */
  function drawFrame(now) {
    rafId = 0;
    if (document.hidden || reduced || (!bgCtx && !fgCtx)) return;

    try {
      const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
      lastFrame = now;
      const glowMode = isDarkTheme() || document.documentElement.dataset.ny27Day === '1';

      if (now >= nextLaunchAt) {
        const volley = cw < 700 ? 1 : (Math.random() < 0.62 ? 2 : 1);
        for (let v = 0; v < volley; v++) {
          launchRocket(undefined, undefined, cw < 700 ? rand(0.82, 1.06) : rand(0.92, 1.28));
        }
        nextLaunchAt = now + rand(850, 1750);
      }

      if (now >= nextCometAt) {
        spawnComet();
        nextCometAt = now + rand(2800, 5200);
      }

      if (now >= nextAutoConfettiAt) {
        const fromLeft = Math.random() < 0.5;
        spawnConfettiCannon(fromLeft ? cw * 0.08 : cw * 0.92, ch * rand(0.18, 0.54), cw < 700 ? 18 : 28);
        nextAutoConfettiAt = now + rand(3400, 5800);
      }

      /* ── BACKGROUND CANVAS ── */
      if (bgCtx) {
        bgCtx.clearRect(0, 0, cw, ch);

        for (let i = 0; i < bokeh.length; i++) {
          const b = bokeh[i];
          b.phase += dt * 0.85; b.x += b.vx; b.y += b.vy;
          if (b.x < -b.r) b.x = cw + b.r; if (b.x > cw + b.r) b.x = -b.r;
          if (b.y < -b.r) b.y = ch + b.r; if (b.y > ch + b.r) b.y = -b.r;
          bgCtx.globalAlpha = b.alpha * (glowMode ? 1.28 : 0.85) * (0.7 + 0.3 * Math.sin(b.phase));
          bgCtx.fillStyle = b.color;
          bgCtx.beginPath(); bgCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2); bgCtx.fill();
        }

        for (let i = 0; i < stars.length; i++) {
          const st = stars[i]; st.phase += dt * st.speed;
          const tw = 0.22 + 0.78 * (0.5 + 0.5 * Math.sin(st.phase));
          bgCtx.globalAlpha = tw * (glowMode ? 0.94 : 0.56);
          bgCtx.fillStyle = st.color;
          if (st.diamond) drawDiamond(bgCtx, st.x, st.y, st.r * 2.2);
          else { bgCtx.beginPath(); bgCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2); bgCtx.fill(); }
        }

        for (let i = 0; i < lanterns.length; i++) {
          const l = lanterns[i]; l.sway += dt * 1.1;
          l.x += l.vx + Math.sin(l.sway) * l.swayAmp; l.y += l.vy;
          if (l.y < -36) { l.y = ch + 30; l.x = rand(0, cw); }
          drawLantern(bgCtx, l, glowMode);
        }

        for (let i = 0; i < balloons.length; i++) {
          const b = balloons[i]; b.sway += dt * 1.3;
          b.x += Math.sin(b.sway) * 0.28; b.y += b.vy;
          if (b.y < -b.r * 4) {
            b.y = ch + b.r * 3;
            b.x = cw > 920 ? (b.left ? rand(cw * 0.02, cw * 0.2) : rand(cw * 0.8, cw * 0.98)) : rand(cw * 0.05, cw * 0.95);
          }
          drawBalloon(bgCtx, b, glowMode);
        }

        for (let i = 0; i < embers.length; i++) {
          const e = embers[i]; e.phase += dt * 2.2;
          e.x += e.vx + Math.sin(e.phase) * 0.26; e.y += e.vy;
          if (e.y < -12) { e.y = ch + 10; e.x = rand(0, cw); }
          if (e.x < -12) e.x = cw + 8; if (e.x > cw + 12) e.x = -8;
          bgCtx.globalAlpha = (0.35 + 0.62 * (0.5 + 0.5 * Math.sin(e.phase * 1.5))) * (glowMode ? 0.94 : 0.74);
          bgCtx.fillStyle = e.color;
          bgCtx.beginPath(); bgCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2); bgCtx.fill();
        }
        bgCtx.globalAlpha = 1;
      }

      /* ── FOREGROUND CLICK-THROUGH CANVAS ── */
      if (fgCtx) {
        fgCtx.clearRect(0, 0, cw, ch);

        // Cascading golden glitter rain curtain
        for (let i = 0; i < glitterRain.length; i++) {
          const g = glitterRain[i];
          g.phase += dt * g.speed;
          g.x += g.vx; g.y += g.vy;
          if (g.y > ch + 10) { g.y = -10; g.x = rand(0, cw); }
          const flash = Math.sin(g.phase);
          if (flash < -0.1) continue;
          fgCtx.globalAlpha = (0.28 + 0.56 * ((flash + 0.1) / 1.1)) * (glowMode ? 0.68 : 0.42);
          fgCtx.fillStyle = g.color;
          fgCtx.fillRect(g.x, g.y, g.r, g.r * 1.7);
        }

        // Curled metallic serpentine streamers
        for (let i = 0; i < streamers.length; i++) {
          const s = streamers[i]; s.phase += dt * s.freq;
          s.x += s.vx + Math.sin(s.phase * 0.6) * 0.45; s.y += s.vy;
          if (s.y > ch + 60) { s.y = -50; s.x = rand(0, cw); }
          fgCtx.save(); fgCtx.translate(s.x, s.y);
          fgCtx.rotate(s.rot + Math.sin(s.phase * 0.4) * 0.28);
          fgCtx.globalAlpha = glowMode ? 0.48 : 0.30;
          fgCtx.strokeStyle = s.color; fgCtx.lineWidth = glowMode ? 2.0 : 1.6; fgCtx.lineCap = 'round';
          fgCtx.beginPath(); fgCtx.moveTo(0, 0);
          fgCtx.bezierCurveTo(
            s.amp * Math.sin(s.phase), s.len * 0.33,
            -s.amp * Math.cos(s.phase), s.len * 0.66,
            s.amp * 0.4 * Math.sin(s.phase + 1), s.len
          );
          fgCtx.stroke(); fgCtx.restore();
        }

        // Multi-shape foil confetti storm with metallic flash (delicate so card text stays sharp)
        const confAlpha = glowMode ? 0.54 : 0.36;
        const confScale = glowMode ? 0.88 : 0.70;
        for (let i = 0; i < confetti.length; i++) {
          const c = confetti[i]; c.sway += dt * c.swayFreq;
          c.x += c.vx + Math.sin(c.sway) * 0.52 * c.depth; c.y += c.vy * c.depth; c.rot += c.vRot;
          if (c.y > ch + 18) { c.y = -18; c.x = rand(0, cw); }
          if (c.x < -16) c.x = cw + 12; if (c.x > cw + 16) c.x = -12;

          const cosSway = Math.abs(Math.cos(c.sway));
          const cwDraw = c.w * confScale;
          const chDraw = c.h * confScale;
          fgCtx.save(); fgCtx.translate(c.x, c.y); fgCtx.rotate(c.rot);
          fgCtx.globalAlpha = confAlpha * clamp(c.depth, 0.45, 0.92);
          fgCtx.fillStyle = cosSway > 0.94 ? '#FFFFFF' : c.color;
          if (c.shape === 'circle') {
            fgCtx.beginPath(); fgCtx.arc(0, 0, chDraw * 0.62, 0, Math.PI * 2); fgCtx.fill();
          } else if (c.shape === 'diamond') {
            const dw = cwDraw * 0.62; const dh = chDraw * 0.9;
            fgCtx.beginPath(); fgCtx.moveTo(0, -dh); fgCtx.lineTo(dw, 0); fgCtx.lineTo(0, dh); fgCtx.lineTo(-dw, 0); fgCtx.closePath(); fgCtx.fill();
          } else {
            fgCtx.fillRect(-cwDraw / 2, -chDraw / 2, cwDraw, chDraw * (0.35 + 0.65 * cosSway));
          }
          fgCtx.restore();
        }

        // Cannon burst confetti
        for (let i = extraConfetti.length - 1; i >= 0; i--) {
          const c = extraConfetti[i]; c.age += dt;
          if (c.age >= c.life || c.y > ch + 30) { extraConfetti.splice(i, 1); continue; }
          c.vx *= 0.985; c.vy = c.vy * 0.985 + 0.14; c.x += c.vx; c.y += c.vy; c.rot += c.vRot;
          const fade = c.age > c.life - 0.6 ? Math.max(0, (c.life - c.age) / 0.6) : 1;
          fgCtx.save(); fgCtx.translate(c.x, c.y); fgCtx.rotate(c.rot);
          fgCtx.globalAlpha = fade * 0.94; fgCtx.fillStyle = c.color;
          fgCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * 0.72); fgCtx.restore();
        }

        // Switch to additive glow for blazing fireworks, comets, shockwaves, glints & trail
        if (glowMode) fgCtx.globalCompositeOperation = 'lighter';

        // Shooting golden comets
        for (let i = comets.length - 1; i >= 0; i--) {
          const cm = comets[i]; cm.age += dt; cm.x += cm.vx; cm.y += cm.vy;
          if (cm.age > cm.life || cm.x < -220 || cm.x > cw + 220 || cm.y > ch + 80) {
            comets.splice(i, 1); continue;
          }
          const mag = Math.hypot(cm.vx, cm.vy) || 1;
          const tx = cm.x - (cm.vx / mag) * cm.len;
          const ty = cm.y - (cm.vy / mag) * cm.len;
          const fade = Math.min(1, cm.age * 4) * Math.max(0, 1 - cm.age / cm.life);
          fgCtx.globalAlpha = fade * 0.85;
          fgCtx.strokeStyle = cm.color;
          fgCtx.lineWidth = 2.6; fgCtx.lineCap = 'round';
          fgCtx.beginPath(); fgCtx.moveTo(tx, ty); fgCtx.lineTo(cm.x, cm.y); fgCtx.stroke();
          fgCtx.globalAlpha = fade; fgCtx.fillStyle = '#FFFFFF';
          drawDiamond(fgCtx, cm.x, cm.y, 7.5);
        }

        // Expanding firework shockwave halo rings
        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i]; sw.life -= dt;
          if (sw.life <= 0) { shockwaves.splice(i, 1); continue; }
          const p = 1 - sw.life / sw.maxLife;
          const ease = 1 - Math.pow(1 - p, 3);
          fgCtx.globalAlpha = sw.alpha * (1 - p) * (1 - p) * (glowMode ? 0.85 : 0.45);
          fgCtx.strokeStyle = sw.color;
          fgCtx.lineWidth = 2.6 * (1 - p) + 0.6;
          fgCtx.beginPath(); fgCtx.arc(sw.x, sw.y, sw.r + ease * sw.maxR, 0, Math.PI * 2); fgCtx.stroke();
        }

        // Crisp 4-point diamond glints
        for (let i = 0; i < glints.length; i++) {
          const g = glints[i]; g.phase += dt * g.speed;
          const v = Math.sin(g.phase); if (v <= 0.14) continue;
          const sc = (v - 0.14) / 0.86;
          fgCtx.globalAlpha = sc * (glowMode ? 0.92 : 0.68);
          fgCtx.fillStyle = g.color;
          drawDiamond(fgCtx, g.x, g.y, g.size * sc);
        }

        // Pointer fairy spark trail
        for (let i = trail.length - 1; i >= 0; i--) {
          const t = trail[i]; t.life -= dt;
          if (t.life <= 0) { trail.splice(i, 1); continue; }
          t.x += t.vx; t.y += t.vy; t.vy += 0.03;
          const ratio = t.life / t.maxLife;
          fgCtx.globalAlpha = ratio * 0.95; fgCtx.fillStyle = t.color;
          drawDiamond(fgCtx, t.x, t.y, t.size * ratio);
        }

        // Ascending fireworks rockets
        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i]; const prevY = r.y;
          r.x += (r.tx - r.x) * 0.045; r.y += r.vy; r.vy *= 0.985;
          fgCtx.globalAlpha = glowMode ? 0.92 : 0.72;
          fgCtx.strokeStyle = r.color; fgCtx.lineWidth = 2.4; fgCtx.lineCap = 'round';
          fgCtx.beginPath(); fgCtx.moveTo(r.x, prevY + 16); fgCtx.lineTo(r.x, r.y); fgCtx.stroke();
          if (r.y <= r.ty || r.vy > -1.35) { spawnBurst(r.x, r.y, r.scale); rockets.splice(i, 1); }
        }

        // Blazing explosion sparks (+ crackle secondary micro-bursts!)
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.prevX = s.x; s.prevY = s.y;
          s.vx *= s.drag; s.vy = s.vy * s.drag + s.gravity;
          s.x += s.vx; s.y += s.vy; s.life -= dt;
          if (s.life <= 0) {
            if (s.crackle && sparks.length < MAX_SPARKS - 18) {
              spawnBurst(s.x, s.y, 0.36, true);
            }
            sparks.splice(i, 1);
            continue;
          }
          const ratio = Math.max(0, s.life / s.maxLife);
          const twinkle = s.glitter && ratio < 0.58 ? (Math.sin(now * 0.035 + i) > 0 ? 1 : 0.32) : 1;
          fgCtx.globalAlpha = s.alpha * ratio * ratio * twinkle;
          fgCtx.strokeStyle = s.color;
          fgCtx.lineWidth = s.size * (0.45 + 0.55 * ratio);
          fgCtx.lineCap = 'round';
          fgCtx.beginPath(); fgCtx.moveTo(s.prevX, s.prevY); fgCtx.lineTo(s.x, s.y); fgCtx.stroke();
        }

        fgCtx.globalCompositeOperation = 'source-over';
        fgCtx.globalAlpha = 1;
      }
    } catch {}

    rafId = requestAnimationFrame(drawFrame);
  }

  function startLoop() {
    if (rafId || document.hidden || reduced || (!bgCtx && !fgCtx)) return;
    lastFrame = 0;
    rafId = requestAnimationFrame(drawFrame);
  }

  function stopLoop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }

  /* ── 7. SUBTLE GOLD HAIRLINE POLISH ON EXISTING KPI CARDS ── */
  const KPI_SPECS = [
    {
      grad: 'linear-gradient(145deg, #ECC96B 0%, #B8860B 56%, #7C5107 100%)',
      glow: 'rgba(184, 134, 11, 0.44)',
      icon: '<path d="M5 3a1 1 0 0 1 1 1v1h11.6a1 1 0 0 1 .8 1.6L16 9.8l2.4 3.2a1 1 0 0 1-.8 1.6H6V20a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1Z" fill="currentColor"/>'
    },
    {
      grad: 'linear-gradient(145deg, #BE123C 0%, #881337 60%, #4C0519 100%)',
      glow: 'rgba(136, 19, 55, 0.44)',
      icon: '<path d="M7 3h10v2h3a1 1 0 0 1 1 1v2a4 4 0 0 1-3.3 3.94A5.5 5.5 0 0 1 13 15.9V18h3a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2h3v-2.1a5.5 5.5 0 0 1-4.7-3.96A4 4 0 0 1 3 8V6a1 1 0 0 1 1-1h3V3Zm0 4H5v1a2 2 0 0 0 1.4 1.9A5.6 5.6 0 0 1 7 7Zm10 0a5.6 5.6 0 0 1 .6 2.9A2 2 0 0 0 19 8V7h-2Z" fill="currentColor"/>'
    },
    {
      grad: 'linear-gradient(145deg, #0D9488 0%, #065F46 60%, #043927 100%)',
      glow: 'rgba(6, 95, 70, 0.44)',
      icon: '<circle cx="9" cy="8" r="3.5" fill="currentColor"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0 1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1Z" fill="currentColor"/><circle cx="16.5" cy="9" r="2.6" fill="currentColor" fill-opacity="0.72"/><path d="M15.6 13.7a4.6 4.6 0 0 1 5.9 4.4v.9a1 1 0 0 1-1 1h-4.8a6.8 6.8 0 0 0-.1-6.3Z" fill="currentColor" fill-opacity="0.72"/>'
    },
    {
      grad: 'linear-gradient(145deg, #D4AF37 0%, #9A6B11 58%, #5C3D06 100%)',
      glow: 'rgba(154, 107, 17, 0.44)',
      icon: '<path d="M12 2.4 14.8 8l6.2.9-4.5 4.4 1 6.2L12 16.6 6.5 19.5l1-6.2L3 8.9 9.2 8 12 2.4Z" fill="currentColor"/>'
    }
  ];

  function refineKpiCards() {
    document.querySelectorAll('#home .metricItem').forEach((card, i) => {
      if (card.dataset.rdmNy27Kpi === '4') return;
      card.querySelectorAll('.rdmKpiHairline,.rdmKpiCornerRing,.rdmKpiMiniRing,.rdmKpiJewelBadge,.ny27KpiHairline').forEach((n) => n.remove());
      card.dataset.rdmNy27Kpi = '4';
      const spec = KPI_SPECS[i % KPI_SPECS.length];
      card.insertAdjacentHTML('beforeend',
        `<span class="ny27KpiHairline" aria-hidden="true"></span>` +
        `<span class="rdmKpiJewelBadge ny27KpiBadge" aria-hidden="true" style="position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:11px;display:flex;align-items:center;justify-content:center;color:#FFFFFF;background:${spec.grad};box-shadow:0 8px 18px -6px ${spec.glow},inset 0 1px 0 rgba(255,255,255,0.48);pointer-events:none;">` +
        `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" style="display:block;">${spec.icon}</svg>` +
        `</span>`
      );
    });
  }

  function syncHeroSeasonCopy(info) {
    try {
      const cap = document.querySelector('.clubHeroMedia figcaption span:last-child');
      if (cap && /new year|welcome \d{4}|bye bye \d{4}/i.test(cap.textContent || '')) {
        cap.textContent = info.caption;
      }
      const origin = document.querySelector('.clubHeroOrigin');
      if (origin && /Season \d{4}/i.test(origin.textContent || '')) {
        origin.textContent = origin.textContent.replace(/Season \d{4}/i, `Season ${info.year}`);
      }
    } catch {}
  }

  function mountWelcomeRibbon() {
    try {
      const info = getCelebrationCopy();
      syncCelebrationDayAttr();
      syncHeroSeasonCopy(info);
      const existing = document.getElementById('rdmNY2027Ribbon');
      if (!isCelebrationDay()) {
        if (existing) existing.remove();
        return;
      }
      const header = document.querySelector('header.top');
      if (!header || !header.parentNode) return;
      const html =
        `<span class="ny27RibSweep" aria-hidden="true"></span>` +
        `<span class="ny27RibInner">` +
          `<svg class="ny27RibStar" viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12 1.8l2.5 7.4L22 12l-7.5 2.8L12 22.2l-2.5-7.4L2 12l7.5-2.8L12 1.8z"/></svg>` +
          `<strong class="ny27RibTitle">${info.title}</strong>` +
          (info.sub
            ? `<span class="ny27RibDot" aria-hidden="true"></span><span class="ny27RibSub">${info.sub}</span>`
            : '') +
          `<svg class="ny27RibStar is-alt" viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12 1.8l2.5 7.4L22 12l-7.5 2.8L12 22.2l-2.5-7.4L2 12l7.5-2.8L12 1.8z"/></svg>` +
        `</span>`;
      if (existing) {
        if (existing.dataset.phase !== info.phase || existing.dataset.year !== String(info.year)) {
          existing.dataset.phase = info.phase;
          existing.dataset.year = String(info.year);
          existing.setAttribute('aria-label', info.aria);
          existing.innerHTML = html;
        }
        return;
      }
      const ribbon = document.createElement('div');
      ribbon.id = 'rdmNY2027Ribbon';
      ribbon.className = 'rdmNY2027Ribbon';
      ribbon.dataset.phase = info.phase;
      ribbon.dataset.year = String(info.year);
      ribbon.setAttribute('role', 'status');
      ribbon.setAttribute('aria-label', info.aria);
      ribbon.innerHTML = html;
      header.insertAdjacentElement('afterend', ribbon);
    } catch {}
  }

  function applyAll() {
    try {
      removeLegacyNodes();
      mountStage();
      mountWelcomeRibbon();
      refineKpiCards();
    } catch {}
  }

  function init() {
    try {
      applyAll();
      if (!reduced) {
        const now = typeof performance !== 'undefined' ? performance.now() : 0;
        nextLaunchAt = now + 380;
        nextCometAt = now + 1200;
        nextAutoConfettiAt = now + 1400;
        startLoop();
        setTimeout(() => {
          triggerSalvo(5);
          spawnComet();
          spawnConfettiCannon(cw * 0.12, ch * 0.24, 42);
          spawnConfettiCannon(cw * 0.88, ch * 0.24, 42);
        }, 260);
      }

      window.addEventListener('resize', () => { resizeCanvases(); seedWorld(); });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopLoop();
        else if (!reduced) {
          const now = typeof performance !== 'undefined' ? performance.now() : 0;
          nextLaunchAt = now + 450; nextCometAt = now + 1500; nextAutoConfettiAt = now + 1600;
          startLoop();
        }
      });

      // Fairy spark trail on mouse/touch glide
      document.addEventListener('pointermove', (e) => {
        try {
          if (reduced || !fgCtx) return;
          const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
          if (now - lastTrailAt < 28) return;
          lastTrailAt = now;
          if (typeof e.clientX !== 'number' || typeof e.clientY !== 'number') return;
          for (let i = 0; i < 2; i++) {
            if (trail.length >= MAX_TRAIL) trail.shift();
            trail.push({
              x: e.clientX + rand(-5, 5), y: e.clientY + rand(-5, 5),
              vx: rand(-0.6, 0.6), vy: rand(-0.9, 0.2),
              size: rand(3.5, 7.2), life: rand(0.45, 0.85), maxLife: 0.85,
              color: pick(['#F5E6B8', '#D4AF37', '#FFFDF5', '#ECC96B', '#E5A39B'])
            });
          }
          startLoop();
        } catch {}
      }, { passive: true });

      // Grand burst + shockwave + confetti cannon on click/tap empty space
      document.addEventListener('pointerdown', (e) => {
        try {
          if (reduced || !fgCtx) return;
          if (e.target && e.target.closest && e.target.closest('button,a,input,select,textarea,form,.modal,.dialog')) return;
          if (typeof e.clientX === 'number' && typeof e.clientY === 'number') {
            spawnBurst(e.clientX, e.clientY, 1.12);
            spawnConfettiCannon(e.clientX, e.clientY, 36);
            startLoop();
          }
        } catch {}
      }, { passive: true });

      document.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('[data-page],[data-go]')) {
          setTimeout(() => { applyAll(); triggerSalvo(2); }, 80);
        }
      });

      window.addEventListener('rdm:data-updated', () => setTimeout(applyAll, 80));
      window.addEventListener('hashchange', () => setTimeout(applyAll, 60));
      [450, 1400].forEach((ms) => setTimeout(applyAll, ms));

      window.rdmDeskDecorRefresh = applyAll;
    } catch {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

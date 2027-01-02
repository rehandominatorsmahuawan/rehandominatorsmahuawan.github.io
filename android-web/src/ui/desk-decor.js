/* ==========================================================================
   RDM ANDROID APK — AUTOMATIC 2027 GRAND FINALE EDITION (v2027.4.0)
   100% automatic, zero extra top card, garland, or manual buttons.
   - Today-only (Dec 31 2026 / Jan 1 2027) Grand Finale wallpaper framing app
   - Additive blazing multi-style fireworks, shockwave rings & shooting comets
   - Glitter rain, starfield, bokeh orbs, lanterns, balloons, embers & streamers
   - Multi-shape confetti storm + tap-anywhere firework & confetti cannon
   Respects prefers-reduced-motion & tab visibility automatically.
   ========================================================================== */

const GALA_BG_IMG = 'src/assets/images/rdm_ny2027_grand_finale_1798770918944.jpg';

const FESTIVE_COLORS = [
  '#D4AF37', '#F5E6B8', '#ECC96B', '#B8860B', '#E5A39B',
  '#E5E7EB', '#FFFDF5', '#FFFFFF', '#10B981', '#9F1239'
];

const BALLOON_COLORS = [
  ['#FFF6D6', '#B8860B'], ['#FDE8E4', '#BE7A72'],
  ['#FFFFFF', '#9CA3AF'], ['#FEF3C7', '#92400E'], ['#ECFDF5', '#065F46']
];

const FW_PALETTES = [
  ['#D4AF37', '#F5E6B8', '#FFFDF5'], ['#ECC96B', '#FFFFFF', '#B8860B'],
  ['#E5A39B', '#F5E6B8', '#FFFDF5'], ['#F5E6B8', '#E5E7EB', '#FFFFFF'],
  ['#D4AF37', '#9F1239', '#FFFDF5'], ['#D4AF37', '#10B981', '#F5E6B8']
];

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

const isCelebrationDay = () => {
  try {
    const now = new Date();
    const y = now.getFullYear(), m = now.getMonth(), d = now.getDate();
    return (y === 2026 && m === 11 && d === 31) || (y === 2027 && m === 0 && d === 1);
  } catch { return false; }
};

const prefersReducedMotion = () => {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
};

const isDarkTheme = () => {
  try { return document.documentElement.classList.contains('dark'); } catch { return false; }
};

let bgCanvas = null, bgCtx = null, fgCanvas = null, fgCtx = null;
let cw = 0, ch = 0, rafId = 0, lastFrame = 0;
let nextLaunchAt = 0, nextCometAt = 0, nextCannonAt = 0;
let reduced = prefersReducedMotion();

const MAX_SPARKS = 900;
const MAX_TRAIL = 90;
const stars = [], bokeh = [], lanterns = [], balloons = [], embers = [];
const glitterRain = [], confetti = [], extraConfetti = [], streamers = [];
const glints = [], comets = [], shockwaves = [], trail = [], rockets = [], sparks = [];
let lastTrailAt = 0;

function removeLegacyApkDecor() {
  try {
    ['rdmApkDeskDecor', 'rdmApkNY2027Card'].forEach((id) => {
      const el = document.getElementById(id); if (el) el.remove();
    });
    document.querySelectorAll('.rdmApkBannerCollage,.rdmApkKpiRingBg,.rdmApkSparkDivider,.ny27ApkGarland,.ny27ApkCard').forEach((n) => n.remove());
  } catch {}
}

function resizeCanvases() {
  try {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    cw = Math.max(1, window.innerWidth || 390);
    ch = Math.max(1, window.innerHeight || 844);
    [[bgCanvas, bgCtx], [fgCanvas, fgCtx]].forEach(([cv, cx]) => {
      if (!cv || !cx) return;
      cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
      cv.style.width = `${cw}px`; cv.style.height = `${ch}px`;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  } catch {}
}

function seedWorld() {
  stars.length = 0;
  for (let i = 0; i < 460; i++) {
    stars.push({
      x: rand(0, cw), y: rand(0, ch), r: rand(0.55, 1.9),
      phase: rand(0, Math.PI * 2), speed: rand(0.9, 3.4), diamond: i % 9 === 0,
      color: i % 13 === 0 ? '#E5A39B' : (i % 11 === 0 ? '#E5E7EB' : (i % 4 === 0 ? '#FFFDF5' : '#D4AF37'))
    });
  }
  bokeh.length = 0;
  for (let i = 0; i < 48; i++) {
    bokeh.push({
      x: rand(0, cw), y: rand(0, ch), r: rand(14, 34),
      vx: rand(-0.15, 0.15), vy: rand(-0.2, 0.12), phase: rand(0, Math.PI * 2), alpha: rand(0.03, 0.08),
      color: pick(['#D4AF37', '#F5E6B8', '#ECC96B', '#E5A39B', '#FFFDF5', '#B8860B'])
    });
  }
  lanterns.length = 0;
  for (let i = 0; i < 12; i++) {
    lanterns.push({ x: rand(0, cw), y: rand(0, ch), s: rand(0.65, 1.15), vy: -rand(0.24, 0.56), vx: rand(-0.15, 0.15), sway: rand(0, Math.PI * 2) });
  }
  balloons.length = 0;
  for (let i = 0; i < 9; i++) {
    const [hi, base] = pick(BALLOON_COLORS);
    balloons.push({ x: rand(cw * 0.04, cw * 0.96), y: rand(ch * 0.06, ch * 1.15), r: rand(12, 20), vy: -rand(0.28, 0.58), sway: rand(0, Math.PI * 2), hi, base });
  }
  embers.length = 0;
  for (let i = 0; i < 110; i++) {
    embers.push({
      x: rand(0, cw), y: rand(0, ch), r: rand(0.9, 2.3),
      vy: -rand(0.25, 0.85), vx: rand(-0.25, 0.25), phase: rand(0, Math.PI * 2),
      color: i % 9 === 0 ? '#E5A39B' : (i % 5 === 0 ? '#FFFDF5' : '#D4AF37')
    });
  }
  glitterRain.length = 0;
  for (let i = 0; i < 120; i++) {
    glitterRain.push({
      x: rand(0, cw), y: rand(-ch, ch), vy: rand(1.05, 2.55), vx: rand(-0.2, 0.2),
      r: rand(0.75, 1.75), phase: rand(0, Math.PI * 2), speed: rand(4, 9),
      color: pick(['#F5E6B8', '#D4AF37', '#FFFDF5', '#ECC96B', '#E5A39B'])
    });
  }
  confetti.length = 0;
  for (let i = 0; i < 200; i++) {
    const shape = i % 5 === 0 ? 'circle' : (i % 3 === 0 ? 'diamond' : 'rect');
    confetti.push({
      x: rand(0, cw), y: rand(-ch, ch), vy: rand(0.65, 1.95), vx: rand(-0.4, 0.4),
      w: rand(3.5, 7.8), h: rand(2.2, 4.8), rot: rand(0, Math.PI * 2), vRot: rand(-0.08, 0.08),
      sway: rand(0, Math.PI * 2), swayFreq: rand(1.4, 3.2), shape, color: pick(FESTIVE_COLORS)
    });
  }
  streamers.length = 0;
  for (let i = 0; i < 24; i++) {
    streamers.push({
      x: rand(0, cw), y: rand(-ch * 0.5, ch), vy: rand(0.65, 1.45), vx: rand(-0.28, 0.28),
      len: rand(20, 38), amp: rand(4, 8), phase: rand(0, Math.PI * 2), freq: rand(2.2, 4.0),
      color: pick(['#D4AF37', '#F5E6B8', '#ECC96B', '#E5A39B', '#B8860B', '#E5E7EB'])
    });
  }
  glints.length = 0;
  for (let i = 0; i < 78; i++) {
    glints.push({
      x: rand(0, cw), y: rand(0, ch), size: rand(3.2, 7.8),
      phase: rand(0, Math.PI * 2), speed: rand(1.6, 4.0),
      color: pick(['#F5E6B8', '#FFFFFF', '#D4AF37', '#ECC96B', '#E5A39B'])
    });
  }
}

function drawDiamond(ctx, x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.26, y - r * 0.26); ctx.lineTo(x + r, y);
  ctx.lineTo(x + r * 0.26, y + r * 0.26); ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.26, y + r * 0.26);
  ctx.lineTo(x - r, y); ctx.lineTo(x - r * 0.26, y - r * 0.26); ctx.closePath(); ctx.fill();
}

function spawnComet() {
  const fromLeft = Math.random() < 0.6;
  comets.push({
    x: fromLeft ? -30 : cw + 30, y: rand(ch * 0.04, ch * 0.26),
    vx: (fromLeft ? 1 : -1) * rand(7.5, 11.5), vy: rand(2.0, 3.8),
    len: rand(75, 125), color: pick(['#F5E6B8', '#FFFDF5', '#D4AF37', '#ECC96B']), life: 1.5, age: 0
  });
}

function spawnBurst(x, y, scale = 0.92, isSecondary = false) {
  const pal = pick(FW_PALETTES);
  const style = isSecondary ? 'crackle' : pick(['peony', 'willow', 'ring', 'star']);
  const count = Math.round((isSecondary ? 12 : 42) * scale);
  if (!isSecondary) {
    if (shockwaves.length > 10) shockwaves.shift();
    shockwaves.push({ x, y, r: 6, maxR: 92 * scale, color: pal[0], life: 0.56, maxLife: 0.56 });
  }
  for (let i = 0; i < count; i++) {
    if (sparks.length >= MAX_SPARKS) break;
    const angle = (Math.PI * 2 * i) / count + (style === 'ring' || style === 'star' ? 0 : rand(-0.08, 0.08));
    let speed = isSecondary ? rand(0.8, 2.1) : rand(1.0, style === 'willow' ? 3.8 : 4.4) * scale;
    if (style === 'ring') speed = 3.4 * scale;
    if (style === 'star') speed = 3.8 * (0.56 + 0.58 * Math.abs(Math.cos((angle * 5) / 2))) * scale;
    const life = isSecondary ? rand(0.3, 0.52) : (style === 'willow' ? rand(1.3, 1.85) : rand(0.92, 1.42));
    sparks.push({
      x, y, prevX: x, prevY: y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      size: isSecondary ? rand(1.1, 1.7) : rand(1.4, 2.6),
      color: i % 4 === 0 ? pal[2] : (i % 2 === 0 ? pal[0] : pal[1]),
      alpha: 0.98, life, maxLife: life,
      drag: style === 'willow' ? 0.956 : 0.966, gravity: style === 'willow' ? 0.065 : 0.046,
      crackle: !isSecondary && style === 'willow' && i % 14 === 0
    });
  }
}

function spawnConfettiCannon(x, y, amount = 26) {
  for (let i = 0; i < amount; i++) {
    if (extraConfetti.length >= 130) extraConfetti.shift();
    const angle = rand(0, Math.PI * 2), spd = rand(2.2, 7.6);
    extraConfetti.push({
      x, y, vx: Math.cos(angle) * spd, vy: Math.sin(angle) * spd - rand(1.4, 3.6),
      w: rand(4, 7.8), h: rand(2.4, 4.6), rot: rand(0, Math.PI * 2), vRot: rand(-0.18, 0.18),
      life: rand(1.7, 3.0), age: 0, color: pick(FESTIVE_COLORS)
    });
  }
}

function launchRocket(tx, ty, scale = 0.94) {
  if (!cw || !ch) return;
  const gx = tx !== undefined ? tx : rand(cw * 0.08, cw * 0.92);
  const gy = ty !== undefined ? ty : rand(ch * 0.09, ch * 0.48);
  rockets.push({
    x: gx + rand(-26, 26), y: Math.min(ch * 0.92, gy + rand(160, 260)),
    tx: gx, ty: gy, vy: -rand(6.8, 9.0),
    color: pick(['#F5C96B', '#FFE8A3', '#FB7185', '#34D399', '#38BDF8']), scale
  });
}

function triggerSalvo(times = 3) {
  if (reduced || document.hidden) return;
  for (let i = 0; i < times; i++) {
    setTimeout(() => {
      if (!document.hidden && !reduced) {
        launchRocket(rand(cw * 0.14, cw * 0.86), rand(ch * 0.1, ch * 0.4), rand(0.86, 1.12));
      }
    }, i * 190);
  }
}

function tick(now) {
  rafId = 0;
  if (document.hidden || reduced || (!bgCtx && !fgCtx)) return;
  try {
    const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;
    const glowMode = isDarkTheme() || document.documentElement.dataset.ny27Day === '1';

    if (now >= nextLaunchAt) { launchRocket(undefined, undefined, rand(0.82, 1.1)); nextLaunchAt = now + rand(1200, 2200); }
    if (now >= nextCometAt) { spawnComet(); nextCometAt = now + rand(3200, 5800); }
    if (now >= nextCannonAt) { spawnConfettiCannon(Math.random() < 0.5 ? cw * 0.12 : cw * 0.88, ch * rand(0.2, 0.5), 20); nextCannonAt = now + rand(3800, 6200); }

    if (bgCtx) {
      bgCtx.clearRect(0, 0, cw, ch);
      for (let i = 0; i < bokeh.length; i++) {
        const b = bokeh[i]; b.phase += dt * 0.9; b.x += b.vx; b.y += b.vy;
        if (b.x < -b.r) b.x = cw + b.r; if (b.x > cw + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = ch + b.r; if (b.y > ch + b.r) b.y = -b.r;
        bgCtx.globalAlpha = b.alpha * (glowMode ? 1.25 : 0.85) * (0.7 + 0.3 * Math.sin(b.phase));
        bgCtx.fillStyle = b.color; bgCtx.beginPath(); bgCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2); bgCtx.fill();
      }
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i]; st.phase += dt * st.speed;
        bgCtx.globalAlpha = (0.24 + 0.76 * (0.5 + 0.5 * Math.sin(st.phase))) * (glowMode ? 0.92 : 0.52);
        bgCtx.fillStyle = st.color;
        if (st.diamond) drawDiamond(bgCtx, st.x, st.y, st.r * 2.1);
        else { bgCtx.beginPath(); bgCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2); bgCtx.fill(); }
      }
      for (let i = 0; i < lanterns.length; i++) {
        const l = lanterns[i]; l.sway += dt * 1.1; l.x += l.vx + Math.sin(l.sway) * 0.35; l.y += l.vy;
        if (l.y < -28) { l.y = ch + 26; l.x = rand(0, cw); }
        const w = 11 * l.s, h = 15 * l.s;
        bgCtx.globalAlpha = 0.22; bgCtx.fillStyle = '#F59E0B';
        bgCtx.beginPath(); bgCtx.arc(l.x, l.y, w * 1.6, 0, Math.PI * 2); bgCtx.fill();
        bgCtx.globalAlpha = 0.9; bgCtx.fillStyle = '#F5C96B'; bgCtx.fillRect(l.x - w / 2, l.y - h / 2, w, h);
        bgCtx.fillStyle = '#FFFBEB'; bgCtx.beginPath(); bgCtx.arc(l.x, l.y + 2, w * 0.24, 0, Math.PI * 2); bgCtx.fill();
      }
      for (let i = 0; i < balloons.length; i++) {
        const b = balloons[i]; b.sway += dt * 1.3; b.x += Math.sin(b.sway) * 0.25; b.y += b.vy;
        if (b.y < -b.r * 4) { b.y = ch + b.r * 3; b.x = rand(cw * 0.04, cw * 0.96); }
        bgCtx.globalAlpha = 0.32; bgCtx.strokeStyle = b.hi; bgCtx.lineWidth = 1;
        bgCtx.beginPath(); bgCtx.moveTo(b.x, b.y + b.r * 1.1); bgCtx.lineTo(b.x, b.y + b.r * 2.8); bgCtx.stroke();
        bgCtx.globalAlpha = 0.62; bgCtx.fillStyle = b.base;
        bgCtx.beginPath(); bgCtx.ellipse(b.x, b.y, b.r * 0.86, b.r * 1.04, 0, 0, Math.PI * 2); bgCtx.fill();
        bgCtx.globalAlpha = 0.54; bgCtx.fillStyle = b.hi;
        bgCtx.beginPath(); bgCtx.arc(b.x - b.r * 0.26, b.y - b.r * 0.3, b.r * 0.22, 0, Math.PI * 2); bgCtx.fill();
      }
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i]; e.phase += dt * 2.1; e.x += e.vx + Math.sin(e.phase) * 0.22; e.y += e.vy;
        if (e.y < -10) { e.y = ch + 8; e.x = rand(0, cw); }
        bgCtx.globalAlpha = (0.35 + 0.6 * (0.5 + 0.5 * Math.sin(e.phase * 1.4))) * (glowMode ? 0.92 : 0.72);
        bgCtx.fillStyle = e.color; bgCtx.beginPath(); bgCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2); bgCtx.fill();
      }
      bgCtx.globalAlpha = 1;
    }

    if (fgCtx) {
      fgCtx.clearRect(0, 0, cw, ch);
      for (let i = 0; i < glitterRain.length; i++) {
        const g = glitterRain[i]; g.phase += dt * g.speed; g.x += g.vx; g.y += g.vy;
        if (g.y > ch + 10) { g.y = -10; g.x = rand(0, cw); }
        if (Math.sin(g.phase) < -0.05) continue;
        fgCtx.globalAlpha = glowMode ? 0.56 : 0.34; fgCtx.fillStyle = g.color;
        fgCtx.fillRect(g.x, g.y, g.r, g.r * 1.6);
      }
      for (let i = 0; i < streamers.length; i++) {
        const s = streamers[i]; s.phase += dt * s.freq; s.x += s.vx + Math.sin(s.phase * 0.6) * 0.4; s.y += s.vy;
        if (s.y > ch + 48) { s.y = -42; s.x = rand(0, cw); }
        fgCtx.save(); fgCtx.translate(s.x, s.y);
        fgCtx.globalAlpha = glowMode ? 0.46 : 0.28; fgCtx.strokeStyle = s.color; fgCtx.lineWidth = glowMode ? 1.9 : 1.5; fgCtx.lineCap = 'round';
        fgCtx.beginPath(); fgCtx.moveTo(0, 0);
        fgCtx.bezierCurveTo(s.amp * Math.sin(s.phase), s.len * 0.33, -s.amp * Math.cos(s.phase), s.len * 0.66, 0, s.len);
        fgCtx.stroke(); fgCtx.restore();
      }
      const confAlpha = glowMode ? 0.52 : 0.34;
      const confScale = glowMode ? 0.86 : 0.68;
      for (let i = 0; i < confetti.length; i++) {
        const c = confetti[i]; c.sway += dt * c.swayFreq; c.x += c.vx + Math.sin(c.sway) * 0.45; c.y += c.vy; c.rot += c.vRot;
        if (c.y > ch + 14) { c.y = -14; c.x = rand(0, cw); }
        const cs = Math.abs(Math.cos(c.sway));
        const cwDraw = c.w * confScale, chDraw = c.h * confScale;
        fgCtx.save(); fgCtx.translate(c.x, c.y); fgCtx.rotate(c.rot);
        fgCtx.globalAlpha = confAlpha; fgCtx.fillStyle = cs > 0.94 ? '#FFFFFF' : c.color;
        if (c.shape === 'circle') { fgCtx.beginPath(); fgCtx.arc(0, 0, chDraw * 0.6, 0, Math.PI * 2); fgCtx.fill(); }
        else if (c.shape === 'diamond') drawDiamond(fgCtx, 0, 0, cwDraw * 0.6);
        else fgCtx.fillRect(-cwDraw / 2, -chDraw / 2, cwDraw, chDraw * (0.35 + 0.65 * cs));
        fgCtx.restore();
      }
      for (let i = extraConfetti.length - 1; i >= 0; i--) {
        const c = extraConfetti[i]; c.age += dt;
        if (c.age >= c.life || c.y > ch + 24) { extraConfetti.splice(i, 1); continue; }
        c.vx *= 0.985; c.vy = c.vy * 0.985 + 0.14; c.x += c.vx; c.y += c.vy; c.rot += c.vRot;
        fgCtx.save(); fgCtx.translate(c.x, c.y); fgCtx.rotate(c.rot);
        fgCtx.globalAlpha = Math.min(1, (c.life - c.age) / 0.5) * 0.92; fgCtx.fillStyle = c.color;
        fgCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * 0.7); fgCtx.restore();
      }

      if (glowMode) fgCtx.globalCompositeOperation = 'lighter';
      for (let i = comets.length - 1; i >= 0; i--) {
        const cm = comets[i]; cm.age += dt; cm.x += cm.vx; cm.y += cm.vy;
        if (cm.age > cm.life || cm.x < -180 || cm.x > cw + 180) { comets.splice(i, 1); continue; }
        const mag = Math.hypot(cm.vx, cm.vy) || 1;
        const fade = Math.min(1, cm.age * 4) * Math.max(0, 1 - cm.age / cm.life);
        fgCtx.globalAlpha = fade * 0.85; fgCtx.strokeStyle = cm.color; fgCtx.lineWidth = 2.4; fgCtx.lineCap = 'round';
        fgCtx.beginPath(); fgCtx.moveTo(cm.x - (cm.vx / mag) * cm.len, cm.y - (cm.vy / mag) * cm.len); fgCtx.lineTo(cm.x, cm.y); fgCtx.stroke();
        fgCtx.fillStyle = '#FFFFFF'; drawDiamond(fgCtx, cm.x, cm.y, 6.5);
      }
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i]; sw.life -= dt; if (sw.life <= 0) { shockwaves.splice(i, 1); continue; }
        const p = 1 - sw.life / sw.maxLife;
        fgCtx.globalAlpha = (1 - p) * (1 - p) * 0.65; fgCtx.strokeStyle = sw.color; fgCtx.lineWidth = 2.2 * (1 - p) + 0.5;
        fgCtx.beginPath(); fgCtx.arc(sw.x, sw.y, sw.r + (1 - Math.pow(1 - p, 3)) * sw.maxR, 0, Math.PI * 2); fgCtx.stroke();
      }
      for (let i = 0; i < glints.length; i++) {
        const g = glints[i]; g.phase += dt * g.speed;
        const v = Math.sin(g.phase); if (v <= 0.16) continue;
        const sc = (v - 0.16) / 0.84;
        fgCtx.globalAlpha = sc * (glowMode ? 0.9 : 0.64); fgCtx.fillStyle = g.color;
        drawDiamond(fgCtx, g.x, g.y, g.size * sc);
      }
      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i]; t.life -= dt;
        if (t.life <= 0) { trail.splice(i, 1); continue; }
        t.x += t.vx; t.y += t.vy; t.vy += 0.03;
        const ratio = t.life / t.maxLife;
        fgCtx.globalAlpha = ratio * 0.95; fgCtx.fillStyle = t.color;
        drawDiamond(fgCtx, t.x, t.y, t.size * ratio);
      }
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]; const py = r.y;
        r.x += (r.tx - r.x) * 0.045; r.y += r.vy; r.vy *= 0.985;
        fgCtx.globalAlpha = 0.88; fgCtx.strokeStyle = r.color; fgCtx.lineWidth = 2.2;
        fgCtx.beginPath(); fgCtx.moveTo(r.x, py + 12); fgCtx.lineTo(r.x, r.y); fgCtx.stroke();
        if (r.y <= r.ty || r.vy > -1.3) { spawnBurst(r.x, r.y, r.scale); rockets.splice(i, 1); }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]; s.prevX = s.x; s.prevY = s.y;
        s.vx *= s.drag; s.vy = s.vy * s.drag + s.gravity; s.x += s.vx; s.y += s.vy; s.life -= dt;
        if (s.life <= 0) { if (s.crackle && sparks.length < MAX_SPARKS - 14) spawnBurst(s.x, s.y, 0.34, true); sparks.splice(i, 1); continue; }
        const ratio = Math.max(0, s.life / s.maxLife);
        fgCtx.globalAlpha = s.alpha * ratio * ratio; fgCtx.strokeStyle = s.color;
        fgCtx.lineWidth = s.size * (0.45 + 0.55 * ratio); fgCtx.lineCap = 'round';
        fgCtx.beginPath(); fgCtx.moveTo(s.prevX, s.prevY); fgCtx.lineTo(s.x, s.y); fgCtx.stroke();
      }
      fgCtx.globalCompositeOperation = 'source-over';
      fgCtx.globalAlpha = 1;
    }
  } catch {}
  rafId = requestAnimationFrame(tick);
}

function startLoop() { if (!rafId && !document.hidden && !reduced && (bgCtx || fgCtx)) { lastFrame = 0; rafId = requestAnimationFrame(tick); } }
function stopLoop() { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }

function getApkCelebrationCopy(now = new Date()) {
  const y = now.getFullYear();
  const m = now.getMonth();
  const d = now.getDate();
  if (m === 0) {
    return {
      phase: 'newyear',
      year: y,
      title: `WELCOME ${y}`,
      sub: 'Happy New Year',
      aria: `Welcome ${y} — Happy New Year`
    };
  }
  if (m === 11) {
    return {
      phase: 'farewell',
      year: y,
      title: `BYE BYE ${y}`,
      sub: d === 31 ? `Welcome ${y + 1} Soon` : 'Season Finale',
      aria: `Bye Bye ${y}`
    };
  }
  return {
    phase: 'year',
    year: y,
    title: `WELCOME ${y}`,
    sub: '',
    aria: `Welcome ${y}`
  };
}

export function mountApkDeskDecor() {
  try {
    removeLegacyApkDecor();
    if (!document.body) return;
    const info = getApkCelebrationCopy();
    document.documentElement.dataset.ny27Day = '1';
    document.documentElement.dataset.ny27Phase = info.phase;
    document.documentElement.dataset.ny27Year = String(info.year);

    let stage = document.getElementById('rdmApkNY2027Stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.id = 'rdmApkNY2027Stage'; stage.className = 'rdmApkNY2027Stage'; stage.setAttribute('aria-hidden', 'true');
      stage.innerHTML = `
        <img class="ny27ApkGalaBgImg" src="${GALA_BG_IMG}" alt="" decoding="async" onerror="this.style.display='none'"><div class="ny27ApkGalaScrim"></div>
        <div class="ny27ApkBeam is-left"></div>
        <div class="ny27ApkBeam is-left-inner"></div>
        <div class="ny27ApkBeam is-right"></div>
        <div class="ny27ApkBeam is-right-inner"></div>
        <div class="ny27ApkGlow is-gold"></div>
        <div class="ny27ApkGlow is-crimson"></div>
        <div class="ny27ApkGlow is-amber"></div>
        <div class="ny27ApkGlow is-rose"></div>
        <svg class="ny27ApkCorner is-tl" viewBox="0 0 220 220" fill="none" focusable="false">
          <path d="M0 192 A192 192 0 0 0 192 0" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.9"/>
          <path d="M0 182 A182 182 0 0 0 182 0" stroke="#F5E6B8" stroke-opacity="0.22" stroke-width="0.6" stroke-dasharray="3 6"/>
          <path d="M0 144 A144 144 0 0 0 144 0" stroke="#D4AF37" stroke-opacity="0.38" stroke-width="0.9"/>
          <path d="M0 104 A104 104 0 0 0 104 0" stroke="#F5E6B8" stroke-opacity="0.26" stroke-width="0.7" stroke-dasharray="2 5"/>
          <path d="M126 30l2.2 7.2 7.2 2.2-7.2 2.2-2.2 7.2-2.2-7.2-7.2-2.2 7.2-2.2 2.2-7.2Z" fill="#F5E6B8" fill-opacity="0.90"/>
          <path d="M46 116l1.9 6.2 6.2 1.9-6.2 1.9-1.9 6.2-1.9-6.2-6.2-1.9 6.2-1.9 1.9-6.2Z" fill="#D4AF37" fill-opacity="0.86"/>
          <rect x="99" y="99" width="6" height="6" transform="rotate(45 102 102)" stroke="#F5E6B8" stroke-opacity="0.6" stroke-width="0.8" fill="#D4AF37" fill-opacity="0.28"/>
        </svg>
        <svg class="ny27ApkCorner is-tr" viewBox="0 0 220 220" fill="none" focusable="false">
          <path d="M28 0 A192 192 0 0 0 220 192" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.9"/>
          <path d="M38 0 A182 182 0 0 0 220 182" stroke="#F5E6B8" stroke-opacity="0.22" stroke-width="0.6" stroke-dasharray="3 6"/>
          <path d="M76 0 A144 144 0 0 0 220 144" stroke="#D4AF37" stroke-opacity="0.38" stroke-width="0.9"/>
          <path d="M94 30l2.2 7.2 7.2 2.2-7.2 2.2-2.2 7.2-2.2-7.2-7.2-2.2 7.2-2.2 2.2-7.2Z" fill="#F5E6B8" fill-opacity="0.90"/>
          <path d="M174 116l1.9 6.2 6.2 1.9-6.2 1.9-1.9 6.2-1.9-6.2-6.2-1.9 6.2-1.9 1.9-6.2Z" fill="#D4AF37" fill-opacity="0.86"/>
          <rect x="115" y="99" width="6" height="6" transform="rotate(45 118 102)" stroke="#F5E6B8" stroke-opacity="0.6" stroke-width="0.8" fill="#D4AF37" fill-opacity="0.28"/>
        </svg>
        <svg class="ny27ApkCorner is-bl" viewBox="0 0 220 220" fill="none" focusable="false">
          <path d="M0 28 A192 192 0 0 1 192 220" stroke="#D4AF37" stroke-opacity="0.30" stroke-width="0.9"/>
          <path d="M0 38 A182 182 0 0 1 182 220" stroke="#F5E6B8" stroke-opacity="0.20" stroke-width="0.6" stroke-dasharray="3 6"/>
          <path d="M0 76 A144 144 0 0 1 144 220" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.9"/>
          <path d="M102 152l2.1 6.8 6.8 2.1-6.8 2.1-2.1 6.8-2.1-6.8-6.8-2.1 6.8-2.1 2.1-6.8Z" fill="#D4AF37" fill-opacity="0.84"/>
          <rect x="64" y="138" width="5.5" height="5.5" transform="rotate(45 66.75 140.75)" stroke="#F5E6B8" stroke-opacity="0.58" stroke-width="0.8" fill="#D4AF37" fill-opacity="0.24"/>
        </svg>
        <svg class="ny27ApkCorner is-br" viewBox="0 0 220 220" fill="none" focusable="false">
          <path d="M28 220 A192 192 0 0 1 220 28" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.9"/>
          <path d="M38 220 A182 182 0 0 1 220 38" stroke="#F5E6B8" stroke-opacity="0.22" stroke-width="0.6" stroke-dasharray="3 6"/>
          <path d="M76 220 A144 144 0 0 1 220 76" stroke="#D4AF37" stroke-opacity="0.38" stroke-width="0.9"/>
          <path d="M114 158l2.2 7.2 7.2 2.2-7.2 2.2-2.2 7.2-2.2-7.2-7.2-2.2 7.2-2.2 2.2-7.2Z" fill="#F5E6B8" fill-opacity="0.90"/>
          <path d="M170 96l1.9 6.2 6.2 1.9-6.2 1.9-1.9 6.2-1.9-6.2-6.2-1.9 6.2-1.9 1.9-6.2Z" fill="#D4AF37" fill-opacity="0.86"/>
          <rect x="148" y="132" width="6" height="6" transform="rotate(45 151 135)" stroke="#F5E6B8" stroke-opacity="0.6" stroke-width="0.8" fill="#D4AF37" fill-opacity="0.28"/>
        </svg>
        <canvas id="rdmApkNY2027Canvas" class="ny27ApkCanvas"></canvas>
      `;
      document.body.insertBefore(stage, document.body.firstChild);
    }
    let overlay = document.getElementById('rdmApkNY2027Overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'rdmApkNY2027Overlay'; overlay.className = 'rdmApkNY2027Overlay'; overlay.setAttribute('aria-hidden', 'true');
      overlay.innerHTML = `<canvas id="rdmApkNY2027FgCanvas" class="ny27ApkCanvas"></canvas>`;
      document.body.appendChild(overlay);
    }
    bgCanvas = document.getElementById('rdmApkNY2027Canvas');
    fgCanvas = document.getElementById('rdmApkNY2027FgCanvas');
    try { bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null; } catch { bgCtx = null; }
    try { fgCtx = fgCanvas ? fgCanvas.getContext('2d') : null; } catch { fgCtx = null; }
    resizeCanvases(); seedWorld();
  } catch {}
}

function mountApkWelcomeRibbon() {
  try {
    const info = getApkCelebrationCopy();
    document.documentElement.dataset.ny27Day = '1';
    document.documentElement.dataset.ny27Phase = info.phase;
    document.documentElement.dataset.ny27Year = String(info.year);
    const existing = document.getElementById('rdmApkNY2027Ribbon');
    const header = document.querySelector('header.topBar');
    if (!header || !header.parentNode) return;
    const html =
      `<span class="ny27ApkRibSweep" aria-hidden="true"></span>` +
      `<span class="ny27ApkRibInner">` +
        `<svg class="ny27ApkRibStar" viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M12 1.8l2.5 7.4L22 12l-7.5 2.8L12 22.2l-2.5-7.4L2 12l7.5-2.8L12 1.8z"/></svg>` +
        `<strong class="ny27ApkRibTitle">${info.title}</strong>` +
        (info.sub
          ? `<span class="ny27ApkRibDot" aria-hidden="true"></span><span class="ny27ApkRibSub">${info.sub}</span>`
          : '') +
        `<svg class="ny27ApkRibStar" viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M12 1.8l2.5 7.4L22 12l-7.5 2.8L12 22.2l-2.5-7.4L2 12l7.5-2.8L12 1.8z"/></svg>` +
      `</span>`;
    if (existing && existing.previousElementSibling === header) {
      if (existing.dataset.phase !== info.phase || existing.dataset.year !== String(info.year)) {
        existing.dataset.phase = info.phase;
        existing.dataset.year = String(info.year);
        existing.setAttribute('aria-label', info.aria);
        existing.innerHTML = html;
      }
      return;
    }
    if (existing) existing.remove();
    const ribbon = document.createElement('div');
    ribbon.id = 'rdmApkNY2027Ribbon';
    ribbon.className = 'rdmApkNY2027Ribbon';
    ribbon.dataset.phase = info.phase;
    ribbon.dataset.year = String(info.year);
    ribbon.setAttribute('role', 'status');
    ribbon.setAttribute('aria-label', info.aria);
    ribbon.innerHTML = html;
    header.insertAdjacentElement('afterend', ribbon);
  } catch {}
}

export function decorateApkView() {
  try {
    removeLegacyApkDecor();
    mountApkWelcomeRibbon();
    document.querySelectorAll('.kpiStripGrid > .kpiCardBtn').forEach((card) => {
      if (card.dataset.rdmNy27Kpi === '4') return;
      card.querySelectorAll('.rdmApkKpiHairline,.rdmApkKpiRingBg,.rdmApkMiniRing,.ny27ApkKpiHairline').forEach((n) => n.remove());
      card.dataset.rdmNy27Kpi = '4';
      card.insertAdjacentHTML('beforeend', `<span class="ny27ApkKpiHairline" aria-hidden="true"></span>`);
    });
  } catch {}
}

export function initApkDeskDecor() {
  try {
    mountApkDeskDecor(); decorateApkView();
    if (!reduced) {
      const now = typeof performance !== 'undefined' ? performance.now() : 0;
      nextLaunchAt = now + 400; nextCometAt = now + 1400; nextCannonAt = now + 1600; startLoop();
      setTimeout(() => { triggerSalvo(4); spawnComet(); spawnConfettiCannon(cw * 0.5, ch * 0.24, 32); }, 280);
    }
    window.addEventListener('resize', () => { resizeCanvases(); seedWorld(); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else if (!reduced) { const now = typeof performance !== 'undefined' ? performance.now() : 0; nextLaunchAt = now + 500; nextCometAt = now + 1600; nextCannonAt = now + 1800; startLoop(); }
    });
    document.addEventListener('pointermove', (e) => {
      try {
        if (reduced || !fgCtx) return;
        const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
        if (now - lastTrailAt < 30) return;
        lastTrailAt = now;
        if (typeof e.clientX !== 'number' || typeof e.clientY !== 'number') return;
        for (let i = 0; i < 2; i++) {
          if (trail.length >= MAX_TRAIL) trail.shift();
          trail.push({
            x: e.clientX + rand(-5, 5), y: e.clientY + rand(-5, 5),
            vx: rand(-0.6, 0.6), vy: rand(-0.9, 0.2),
            size: rand(3.2, 6.8), life: rand(0.42, 0.8), maxLife: 0.8,
            color: pick(['#F5E6B8', '#D4AF37', '#FFFDF5', '#ECC96B', '#E5A39B'])
          });
        }
        startLoop();
      } catch {}
    }, { passive: true });
    document.addEventListener('pointerdown', (e) => {
      try {
        if (reduced || !fgCtx) return;
        if (e.target && e.target.closest && e.target.closest('button,a,input,select,textarea,form,.modal,.dialog')) return;
        if (typeof e.clientX === 'number' && typeof e.clientY === 'number') {
          spawnBurst(e.clientX, e.clientY, 1.06); spawnConfettiCannon(e.clientX, e.clientY, 28); startLoop();
        }
      } catch {}
    }, { passive: true });
    const root = document.getElementById('appViewport') || document.getElementById('rdmAppRoot');
    if (root && typeof MutationObserver === 'function') {
      let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(decorateApkView, 60); }).observe(root, { childList: true, subtree: true });
    }
  } catch {}
}

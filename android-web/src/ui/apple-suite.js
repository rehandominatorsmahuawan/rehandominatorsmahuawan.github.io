/* ==========================================================================
   RDM ANDROID APK · APPLE-STYLE FEATURE SUITE
   Full parity with Website (zero Anthem, zero Hindi/English toggle,
   strict Public vs Admin gating, styled Unicode Match Challenge with
   NO preview box and NO Copy Text button).
   ========================================================================== */
import { CLUB_INFO, PLAYER_CODES, escHtml, resolvePlayerImage } from '../data/roster.js';
import { isVerifiedAdmin, state } from '../services/firebase-service.js';
import { openExternalUrl } from '../services/native-bridge.js';
import { drawQrOnCanvas } from '../utils/qr.js';
import { openCustomSheet, openFormSheet, openLightbox, showToast } from './components.js';

const CUR_YEAR = new Date().getFullYear();
const CUR_YY = String(CUR_YEAR).slice(-2);
const SEASON_RANGE = `2024–${CUR_YY}`;
const STORE_KEY = 'RDM_APPLE_SUITE_V1';
const ADMIN_ONLY_TOOLS = new Set(['ledger', 'attendance', 'kits', 'gear', 'fines', 'scouting', 'practice', 'checklist', 'grounds', 'reminder']);
const uiState = {
  calc: { target: 128, overs: 12, runs: 64, wickets: 2, bowled: 36 },
  remLang: 'HI'
};

function loadStore() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch { return {}; }
}
function saveStore(o) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(o)); } catch {}
}
function getData() {
  const s = loadStore();
  return {
    ledger: [
      { date: '2026-12-01', item: 'MPL Entry Fund Collected', type: 'IN', amt: 2500 },
      { date: '2026-12-05', item: 'Match Balls & Tape', type: 'OUT', amt: 650 }
    ],
    attendance: {},
    kits: {},
    gear: [
      { item: 'Match Tennis Balls', qty: 6, cond: 'Good' },
      { item: 'Kashmir Willow Bats', qty: 3, cond: 'Match Ready' },
      { item: 'Wooden Stumps Set', qty: 1, cond: 'Good' },
      { item: 'White Grip Tape', qty: 4, cond: 'Low Stock' },
      { item: 'First-Aid Spray & Bandage', qty: 1, cond: 'Good' }
    ],
    fines: [
      { date: '2026-12-10', player: 'Late Arrival Pool', kind: 'FINE', reason: 'Practice 15+ min late', amt: 50 }
    ],
    scouting: [
      { team: 'Mahuawan Lions XI', danger: 'Aggressive powerplay openers', plan: 'Hard length early, yorkers at death' }
    ],
    practice: [
      { date: 'Sunday', time: '6:30 AM', venue: 'Mahuawan Ground', focus: 'Powerplay batting & death yorkers' },
      { date: 'Wednesday', time: '4:30 PM', venue: 'Mahuawan Ground', focus: 'High-catch fielding & relay throws' }
    ],
    checklist: [
      { text: 'Match tennis balls (min 4)', done: true },
      { text: 'Stumps, bails & boundary cones', done: true },
      { text: 'First-aid kit & ORS water', done: false },
      { text: 'Toss coin & scorebook / scorer phone', done: true },
      { text: 'Full team jersey check', done: false },
      { text: 'Confirm Playing XI 30 min pre-toss', done: false }
    ],
    grounds: [
      { name: 'Mahuawan Home Ground', pitch: 'Hard mat / tennis bounce', phone: '', note: 'Reporting point near main gate' },
      { name: 'Gopalganj Stadium', pitch: 'Even turf · fast outfield', phone: '', note: 'Arrive 45 min early for parking' }
    ],
    ...s
  };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function pStat(pid) {
  const arr = Array.isArray(state.stats) ? state.stats : [];
  const s = arr.find(z => String(z.playerId || z.id || z._docId || '') === String(pid)) || {};
  return {
    matches: +s.matches || 0,
    runs: +s.runs || 0,
    balls: +s.ballsFaced || 0,
    hs: +s.highScore || 0,
    sr: +s.strikeRate || 0,
    wkts: +s.wickets || 0,
    econ: +s.economy || 0,
    last5: String(s.last5 || '')
  };
}

function toSansBoldItalic(str) {
  return String(str || '').replace(/[A-Za-z]/g, ch => {
    const c = ch.charCodeAt(0);
    return String.fromCodePoint(c >= 97 ? 0x1D656 + (c - 97) : 0x1D63C + (c - 65));
  });
}

function triggerDownloadDataUrl(dataUrl, filename) {
  const a = document.createElement('a');
  a.download = filename;
  a.href = dataUrl;
  a.click();
}

// ---------- #9 CHAMPIONSHIP EDITION DIGITAL PLAYER ID CARD PNG (WITH QR) ----------
export function downloadAppleWalletPlayerCard(playerId) {
  const p = (state.players || []).find(x => x.id === playerId) || (state.players || [])[0];
  if (!p) return;
  const st = pStat(p.id);
  const code = PLAYER_CODES[p.id] || p.id;
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 680;
  const ctx = c.getContext('2d');

  const loadImgSafe = (src) => new Promise((resolve) => {
    if (!src) return resolve(null);
    const im = new Image();
    if (!/^data:|^blob:/i.test(src)) im.crossOrigin = 'anonymous';
    const timer = setTimeout(() => resolve(null), 5000);
    im.onload = () => { clearTimeout(timer); resolve(im); };
    im.onerror = () => { clearTimeout(timer); resolve(null); };
    im.src = src;
  });

  const fitText = (text, maxW, maxPx, minPx, weight, fam) => {
    let sz = maxPx;
    while (sz >= minPx) {
      ctx.font = `${weight} ${sz}px ${fam}`;
      if (ctx.measureText(text).width <= maxW) return sz;
      sz -= 2;
    }
    ctx.font = `${weight} ${minPx}px ${fam}`;
    return minPx;
  };

  const drawCornerTicks = (x, y, w, h, len, color, lw) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y + len); ctx.lineTo(x, y); ctx.lineTo(x + len, y);
    ctx.moveTo(x + w - len, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + len);
    ctx.moveTo(x, y + h - len); ctx.lineTo(x, y + h); ctx.lineTo(x + len, y + h);
    ctx.moveTo(x + w - len, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - len);
    ctx.stroke();
    ctx.restore();
  };

  const drawCoverCircle = (im, cx, cy, r) => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    const sc = Math.max((r * 2) / im.width, (r * 2) / im.height);
    const dw = im.width * sc;
    const dh = im.height * sc;
    ctx.drawImage(im, cx - dw / 2, cy - dh / 2, dw, dh);
    ctx.restore();
  };

  const photoSrc = resolvePlayerImage(p.image) || CLUB_INFO.logoPath;
  const crestSrc = CLUB_INFO.logoPath;

  Promise.all([loadImgSafe(photoSrc), loadImgSafe(crestSrc)]).then(([photoImg, crestImg]) => {
    const sans = '-apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", system-ui, sans-serif';
    const disp = '"Outfit", -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
    const mono = '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';

    const bg = ctx.createLinearGradient(0, 0, 1080, 680);
    bg.addColorStop(0, '#07090F');
    bg.addColorStop(0.42, '#160B15');
    bg.addColorStop(0.75, '#0F1528');
    bg.addColorStop(1, '#07090E');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 680);

    const glowCrimson = ctx.createRadialGradient(176, 250, 18, 176, 250, 380);
    glowCrimson.addColorStop(0, 'rgba(225, 29, 72, 0.34)');
    glowCrimson.addColorStop(1, 'rgba(225, 29, 72, 0)');
    ctx.fillStyle = glowCrimson;
    ctx.fillRect(0, 0, 1080, 680);

    const glowGold = ctx.createRadialGradient(910, 110, 16, 910, 110, 460);
    glowGold.addColorStop(0, 'rgba(245, 200, 105, 0.24)');
    glowGold.addColorStop(1, 'rgba(245, 200, 105, 0)');
    ctx.fillStyle = glowGold;
    ctx.fillRect(0, 0, 1080, 680);

    ctx.save();
    roundRect(ctx, 26, 26, 1028, 628, 40);
    ctx.clip();

    ctx.strokeStyle = 'rgba(245, 200, 105, 0.045)';
    ctx.lineWidth = 24;
    for (let i = -300; i < 1200; i += 110) {
      ctx.beginPath();
      ctx.moveTo(i, 680);
      ctx.lineTo(i + 340, 0);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.032)';
    for (let gx = 48; gx < 1040; gx += 26) {
      for (let gy = 48; gy < 640; gy += 26) {
        ctx.beginPath();
        ctx.arc(gx, gy, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.strokeStyle = 'rgba(245, 200, 105, 0.07)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(1060, 680, 420, Math.PI, Math.PI * 1.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(1060, 680, 470, Math.PI, Math.PI * 1.5);
    ctx.stroke();

    const sheen = ctx.createLinearGradient(0, 0, 560, 420);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.065)');
    sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.015)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, 1080, 680);
    ctx.restore();

    const goldBorder = ctx.createLinearGradient(26, 26, 1054, 654);
    goldBorder.addColorStop(0, '#FDE68A');
    goldBorder.addColorStop(0.32, 'rgba(212, 175, 55, 0.45)');
    goldBorder.addColorStop(0.68, 'rgba(225, 29, 72, 0.48)');
    goldBorder.addColorStop(1, '#F5C869');
    roundRect(ctx, 26, 26, 1028, 628, 40);
    ctx.strokeStyle = goldBorder;
    ctx.lineWidth = 3;
    ctx.stroke();

    roundRect(ctx, 38, 38, 1004, 604, 30);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const lineGrad = ctx.createLinearGradient(120, 0, 960, 0);
    lineGrad.addColorStop(0, 'rgba(245, 200, 105, 0)');
    lineGrad.addColorStop(0.5, 'rgba(253, 230, 138, 0.92)');
    lineGrad.addColorStop(1, 'rgba(245, 200, 105, 0)');
    ctx.fillStyle = lineGrad;
    ctx.fillRect(140, 26, 800, 3.5);
    ctx.fillRect(220, 650.5, 640, 2.5);

    drawCornerTicks(52, 52, 976, 576, 22, 'rgba(253, 230, 138, 0.62)', 2.2);

    if (crestImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(96, 88, 26, 0, Math.PI * 2);
      ctx.fillStyle = '#0F1526';
      ctx.fill();
      ctx.restore();
      drawCoverCircle(crestImg, 96, 88, 23);
    } else {
      ctx.beginPath();
      ctx.arc(96, 88, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#E11D48';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `800 15px ${disp}`;
      ctx.fillText('RDM', 96, 94);
      ctx.textAlign = 'left';
    }
    ctx.strokeStyle = '#F5C869';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(96, 88, 26, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = `800 19px ${sans}`;
    ctx.fillText('OFFICIAL PLAYER PASS', 136, 84);
    ctx.fillStyle = 'rgba(253, 230, 138, 0.88)';
    ctx.font = `600 12.5px ${mono}`;
    ctx.fillText(`SEASON ${SEASON_RANGE}  ·  ${CUR_YEAR} EDITION`, 136, 105);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#FDE68A';
    ctx.font = `800 20px ${disp}`;
    ctx.fillText('REHAN DOMINATORS MAHUAWAN', 1004, 84);
    ctx.fillStyle = 'rgba(248, 250, 252, 0.62)';
    ctx.font = `600 12.5px ${mono}`;
    ctx.fillText('VERIFIED SQUAD MEMBER  ·  BIHAR', 1004, 105);
    ctx.textAlign = 'left';

    const divGrad = ctx.createLinearGradient(70, 0, 1010, 0);
    divGrad.addColorStop(0, 'rgba(245, 200, 105, 0.55)');
    divGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.16)');
    divGrad.addColorStop(1, 'rgba(245, 200, 105, 0.55)');
    ctx.fillStyle = divGrad;
    ctx.fillRect(70, 128, 940, 1.5);

    const px = 168;
    const py = 262;
    const pr = 84;

    const halo = ctx.createRadialGradient(px, py, pr - 8, px, py, pr + 44);
    halo.addColorStop(0, 'rgba(245, 200, 105, 0.42)');
    halo.addColorStop(0.55, 'rgba(225, 29, 72, 0.22)');
    halo.addColorStop(1, 'rgba(245, 200, 105, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(px, py, pr + 44, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = 'rgba(253, 230, 138, 0.48)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, pr + 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const ringGrad = ctx.createLinearGradient(px - pr, py - pr, px + pr, py + pr);
    ringGrad.addColorStop(0, '#FDE68A');
    ringGrad.addColorStop(0.5, '#E11D48');
    ringGrad.addColorStop(1, '#F5C869');
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(px, py, pr + 4, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fillStyle = '#121520';
    ctx.fill();

    if (photoImg) {
      drawCoverCircle(photoImg, px, py, pr - 1);
    } else if (crestImg) {
      drawCoverCircle(crestImg, px, py, pr - 12);
    } else {
      const initials = String(p.name || 'RD').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'RD';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `800 54px ${disp}`;
      ctx.fillText(initials, px, py + 19);
      ctx.textAlign = 'left';
    }

    const pidUp = String(p.id || '').toUpperCase();
    const isCap = pidUp === 'RDM001' || /\bCAPTAIN\b/i.test(String(p.detail || ''));
    const isVc = pidUp === 'RDM003' || /\bVICE/i.test(String(p.detail || ''));
    if (isCap || isVc) {
      const ribLabel = isCap ? '★ CAPTAIN' : '★ VICE-CAPTAIN';
      ctx.font = `800 12px ${mono}`;
      const rw = ctx.measureText(ribLabel).width + 26;
      roundRect(ctx, px - rw / 2, py + pr - 12, rw, 26, 13);
      const ribGrad = ctx.createLinearGradient(px - rw / 2, 0, px + rw / 2, 0);
      ribGrad.addColorStop(0, '#B45309');
      ribGrad.addColorStop(0.5, '#FDE68A');
      ribGrad.addColorStop(1, '#B45309');
      ctx.fillStyle = ribGrad;
      ctx.fill();
      ctx.fillStyle = '#0B0F19';
      ctx.textAlign = 'center';
      ctx.fillText(ribLabel, px, py + pr + 5);
      ctx.textAlign = 'left';
    }

    const nameStr = String(p.name || 'Player');
    fitText(nameStr, 466, 52, 32, '800', disp);
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 14;
    ctx.fillText(nameStr, 286, 224);
    ctx.shadowBlur = 0;

    const roleLine = String(p.role || 'Squad Player') + (p.nick ? `  ·  "${p.nick}"` : '');
    fitText(roleLine, 466, 22, 16, '600', sans);
    ctx.fillStyle = 'rgba(253, 230, 138, 0.90)';
    ctx.fillText(roleLine, 286, 260);

    const drawChip = (x, y, text, tint, strokeCol, color) => {
      ctx.font = `700 16px ${mono}`;
      const w = ctx.measureText(text).width + 28;
      roundRect(ctx, x, y, w, 36, 18);
      ctx.fillStyle = tint;
      ctx.fill();
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.fillText(text, x + 14, y + 23.5);
      return x + w + 10;
    };
    let cx = 286;
    cx = drawChip(cx, 286, `${p.id} · ${code}`, 'rgba(255,255,255,0.09)', 'rgba(255,255,255,0.22)', '#F8FAFC');
    if (p.jersey) {
      cx = drawChip(cx, 286, `#${p.jersey}`, 'rgba(245,200,105,0.16)', 'rgba(253,230,138,0.52)', '#FDE68A');
    }
    if (cx + 104 < 766) {
      drawChip(cx, 286, 'EST. 2024', 'rgba(225,29,72,0.16)', 'rgba(251,113,133,0.44)', '#FECDD3');
    }

    ctx.fillStyle = 'rgba(248, 250, 252, 0.56)';
    ctx.font = `500 15.5px ${sans}`;
    ctx.fillText('One Team  ·  One Dream  ·  One Domination', 286, 354);

    const statItems = [
      ['MATCHES', st.matches, 'CAREER'],
      ['RUNS', st.runs, st.hs ? `HS ${st.hs}` : 'BATTING'],
      ['STRIKE RATE', st.sr || '—', 'SCORING'],
      ['WICKETS', st.wkts, st.econ ? `EC ${st.econ}` : 'BOWLING']
    ];
    statItems.forEach(([lbl, val, sub], i) => {
      const bx = 70 + i * 170;
      const by = 400;
      const bw = 156;
      const bh = 140;

      roundRect(ctx, bx, by, bw, bh, 22);
      const tileBg = ctx.createLinearGradient(bx, by, bx, by + bh);
      tileBg.addColorStop(0, 'rgba(255, 255, 255, 0.095)');
      tileBg.addColorStop(1, 'rgba(255, 255, 255, 0.035)');
      ctx.fillStyle = tileBg;
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 200, 105, 0.24)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      const barG = ctx.createLinearGradient(bx + 24, 0, bx + bw - 24, 0);
      barG.addColorStop(0, 'rgba(245, 200, 105, 0)');
      barG.addColorStop(0.5, i === 1 || i === 3 ? 'rgba(253, 230, 138, 0.85)' : 'rgba(244, 63, 94, 0.8)');
      barG.addColorStop(1, 'rgba(245, 200, 105, 0)');
      ctx.fillStyle = barG;
      ctx.fillRect(bx + 24, by + 1, bw - 48, 2.5);

      ctx.fillStyle = 'rgba(248, 250, 252, 0.62)';
      ctx.font = `700 13px ${mono}`;
      ctx.fillText(lbl, bx + 18, by + 34);

      ctx.fillStyle = '#FFFFFF';
      const valStr = String(val);
      fitText(valStr, bw - 34, 42, 26, '800', disp);
      ctx.fillText(valStr, bx + 18, by + 90);

      ctx.fillStyle = 'rgba(253, 230, 138, 0.72)';
      ctx.font = `600 11.5px ${mono}`;
      ctx.fillText(sub, bx + 18, by + 120);
    });

    const qx = 774;
    const qy = 266;
    const qw = 236;
    const qh = 274;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;
    roundRect(ctx, qx, qy, qw, qh, 28);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.restore();

    roundRect(ctx, qx - 4, qy - 4, qw + 8, qh + 8, 31);
    ctx.strokeStyle = 'rgba(245, 200, 105, 0.68)';
    ctx.lineWidth = 2;
    ctx.stroke();

    try {
      drawQrOnCanvas(ctx, `${CLUB_INFO.websiteUrl}#player=${encodeURIComponent(p.id)}`, qx + 24, qy + 20, 188, { fg: '#09090d', bg: '#ffffff', quietModules: 1 });
    } catch {}

    roundRect(ctx, qx + 22, qy + 222, qw - 44, 32, 16);
    ctx.fillStyle = '#0F1526';
    ctx.fill();
    ctx.fillStyle = '#FDE68A';
    ctx.textAlign = 'center';
    ctx.font = `700 12.5px ${mono}`;
    ctx.fillText('SCAN FOR LIVE STATS', qx + qw / 2, qy + 242.5);
    ctx.textAlign = 'left';

    ctx.fillStyle = divGrad;
    ctx.fillRect(70, 566, 940, 1.2);

    ctx.fillStyle = 'rgba(248, 250, 252, 0.72)';
    ctx.font = `600 15.5px ${sans}`;
    ctx.fillText('Mahuawan · Gopalganj, Bihar', 70, 606);

    ctx.fillStyle = 'rgba(253, 230, 138, 0.72)';
    ctx.font = `600 14px ${mono}`;
    ctx.fillText('rehandominatorsmahuawan.github.io', 70, 628);

    const seedStr = `${p.id}${code}RDM${CUR_YEAR}`;
    let bx = 816;
    for (let i = 0; i < 34; i++) {
      const ch = seedStr.charCodeAt(i % seedStr.length);
      const bw = ((ch + i * 7) % 3) === 0 ? 3.2 : 1.7;
      ctx.fillStyle = i % 5 === 0 ? 'rgba(253, 230, 138, 0.72)' : 'rgba(255, 255, 255, 0.42)';
      ctx.fillRect(bx, 584, bw, 28);
      bx += bw + (((ch + i) % 2) ? 2.4 : 3.6);
    }
    ctx.fillStyle = 'rgba(248, 250, 252, 0.56)';
    ctx.textAlign = 'right';
    ctx.font = `700 11.5px ${mono}`;
    ctx.fillText(`AUTH · ${p.id} · ${code} · ${CUR_YEAR}`, 1010, 628);
    ctx.textAlign = 'left';

    triggerDownloadDataUrl(c.toDataURL('image/png'), `RDM-Pass-${p.id}-${CUR_YEAR}.png`);
    showToast(`${p.name} ${CUR_YEAR} Championship ID Card downloaded!`);
  });
}

// ---------- #3 BROADCAST MATCH POSTER PNG (1080×1350) ----------
export const POSTER_THEMES = {
  royal: {
    label: 'Royal',
    bg0: '#030611', bg1: '#0C1736', bg2: '#040710',
    glowA: 'rgba(99, 102, 241, 0.38)', glowB: 'rgba(56, 189, 248, 0.24)',
    beam: 'rgba(186, 220, 255, 0.14)',
    turf: 'rgba(16, 185, 129, 0.16)', turfDeep: 'rgba(6, 78, 59, 0.34)',
    gold: '#F5C869', goldLight: '#FFF2C0', goldDeep: '#C68E28',
    cardA: '#818CF8', cardB: '#38BDF8',
    swatch: '#4F46E5'
  },
  gold: {
    label: 'Gold',
    bg0: '#090602', bg1: '#231807', bg2: '#080502',
    glowA: 'rgba(245, 158, 11, 0.36)', glowB: 'rgba(253, 224, 71, 0.22)',
    beam: 'rgba(254, 240, 178, 0.15)',
    turf: 'rgba(132, 204, 22, 0.10)', turfDeep: 'rgba(54, 83, 20, 0.26)',
    gold: '#FDE047', goldLight: '#FEF9C3', goldDeep: '#CA8A04',
    cardA: '#FBBF24', cardB: '#FB923C',
    swatch: '#D97706'
  },
  crimson: {
    label: 'Crimson',
    bg0: '#0E0207', bg1: '#2D0A18', bg2: '#0B0206',
    glowA: 'rgba(244, 63, 94, 0.40)', glowB: 'rgba(245, 200, 105, 0.24)',
    beam: 'rgba(254, 205, 211, 0.14)',
    turf: 'rgba(16, 185, 129, 0.12)', turfDeep: 'rgba(6, 78, 59, 0.28)',
    gold: '#F5C869', goldLight: '#FFF2C0', goldDeep: '#B45309',
    cardA: '#FB7185', cardB: '#FBBF24',
    swatch: '#E11D48'
  },
  emerald: {
    label: 'Turf',
    bg0: '#020E09', bg1: '#092B1D', bg2: '#020B07',
    glowA: 'rgba(16, 185, 129, 0.38)', glowB: 'rgba(56, 189, 248, 0.22)',
    beam: 'rgba(167, 243, 208, 0.14)',
    turf: 'rgba(16, 185, 129, 0.22)', turfDeep: 'rgba(6, 78, 59, 0.40)',
    gold: '#F5C869', goldLight: '#FFF2C0', goldDeep: '#CA8A04',
    cardA: '#34D399', cardB: '#38BDF8',
    swatch: '#059669'
  }
};
let _posterLogoImg = null;
const _oppLogoCache = new Map();

function loadPosterLogo(cb) {
  if (_posterLogoImg && _posterLogoImg.complete && _posterLogoImg.naturalWidth > 0) {
    cb(_posterLogoImg);
    return;
  }
  const domImg = Array.from(document.querySelectorAll('img')).find(
    el => /rdm-logo/i.test(el.getAttribute('src') || '') && el.complete && el.naturalWidth > 0
  );
  if (domImg) {
    _posterLogoImg = domImg;
    cb(domImg);
    return;
  }
  const candidates = [
    CLUB_INFO.logoPath,
    'assets/rdm-logo.png?v=38000',
    'assets/rdm-logo.png',
    './assets/rdm-logo.png',
    state.brandLogo
  ].filter(Boolean);
  let idx = 0;
  const tryNext = () => {
    if (idx >= candidates.length) { cb(null); return; }
    const src = candidates[idx++];
    const img = new Image();
    if (/^https?:/i.test(src)) img.crossOrigin = 'anonymous';
    img.onload = () => { _posterLogoImg = img; cb(img); };
    img.onerror = tryNext;
    img.src = src;
  };
  tryNext();
}

function loadOppLogo(src, cb) {
  const clean = String(src || '').trim();
  if (!clean) { cb(null); return; }
  const cached = _oppLogoCache.get(clean);
  if (cached && cached.complete && cached.naturalWidth > 0) {
    cb(cached);
    return;
  }
  const img = new Image();
  if (/^https?:/i.test(clean)) img.crossOrigin = 'anonymous';
  img.onload = () => {
    _oppLogoCache.set(clean, img);
    cb(img);
  };
  img.onerror = () => cb(null);
  img.src = clean;
}

function drawCoverImageInCircle(ctx, img, cx, cy, r) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return false;
  const diam = r * 2;
  const scale = Math.max(diam / iw, diam / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  return true;
}

function fitCanvasText(ctx, text, maxW, startPx, minPx, weight, family) {
  let sz = startPx;
  while (sz > minPx) {
    ctx.font = `${weight} ${sz}px ${family}`;
    if (ctx.measureText(text).width <= maxW) break;
    sz -= 2;
  }
  ctx.font = `${weight} ${sz}px ${family}`;
  return text;
}

function wrapCanvasLines(ctx, text, maxW, maxLines = 2) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [''];
  const lines = [];
  let cur = words[0];
  for (let i = 1; i < words.length; i++) {
    const next = `${cur} ${words[i]}`;
    if (ctx.measureText(next).width <= maxW) {
      cur = next;
    } else {
      lines.push(cur);
      cur = words[i];
      if (lines.length === maxLines - 1) {
        const rest = [cur, ...words.slice(i + 1)].join(' ');
        cur = rest;
        break;
      }
    }
  }
  lines.push(cur);
  return lines.slice(0, maxLines);
}

let _posterFontsPromise = null;
function ensurePosterFonts(cb) {
  if (typeof document === 'undefined' || !document.fonts || !document.fonts.load) {
    cb();
    return;
  }
  if (!_posterFontsPromise) {
    const specs = [
      '800 68px "Barlow Condensed"',
      '700 42px "Barlow Condensed"',
      '700 32px "Oswald"',
      '800 18px "Outfit"',
      '700 18px "Outfit"',
      '600 18px "Plus Jakarta Sans"'
    ];
    const loads = Promise.allSettled(specs.map(s => document.fonts.load(s)));
    const timeout = new Promise(resolve => setTimeout(resolve, 1200));
    _posterFontsPromise = Promise.race([loads, timeout]);
  }
  _posterFontsPromise.then(() => cb(), () => cb());
}

function setTrack(ctx, px) {
  try {
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${px}px`;
  } catch (_e) {}
}

export function renderAppleSportsPoster(c, match, themeId = 'royal', logoImg = null, oppLogoImg = null) {
  const m = match || (state.matches || [])[0] || { opponent: 'Opponent XI', ourScore: '', oppScore: '', venue: 'Mahuawan Ground', date: new Date().toISOString().slice(0, 10), result: 'One Team · One Dream · One Domination' };
  const t = POSTER_THEMES[themeId] || POSTER_THEMES.royal;
  c.width = 1080;
  c.height = 1350;
  const ctx = c.getContext('2d');
  const DISPLAY = '"Barlow Condensed", "Oswald", "Outfit", sans-serif';
  const UI = '"Outfit", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  const SANS = '"Plus Jakarta Sans", "Outfit", -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  setTrack(ctx, 0);

  const cleanScore = v => {
    const s = String(v || '').trim();
    return (!s || /^(tbd|tba|-|—)$/i.test(s)) ? '' : s;
  };
  const formatPosterDate = v => {
    const raw = String(v || '').trim();
    if (!raw) return 'MATCHDAY';
    const mm = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (mm) {
      const MON = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
      return `${Number(mm[3])} ${MON[Number(mm[2]) - 1] || ''} ${mm[1]}`;
    }
    return raw.toUpperCase().slice(0, 18);
  };
  const parseRuns = s => {
    const mRun = String(s || '').match(/^(\d+)/);
    return mRun ? Number(mRun[1]) : -1;
  };

  const rdmScoreClean = cleanScore(m.ourScore);
  const oppScoreClean = cleanScore(m.oppScore);
  const hasScores = Boolean(rdmScoreClean || oppScoreClean);
  const resultRaw = String(m.result || '').trim();
  const rdmRuns = parseRuns(rdmScoreClean);
  const oppRuns = parseRuns(oppScoreClean);
  const rdmWon = hasScores && (/\b(rdm|rehan|dominators)\s+won\b/i.test(resultRaw) || (rdmRuns >= 0 && oppRuns >= 0 && rdmRuns > oppRuns && !/lost|opp.*won/i.test(resultRaw)));
  const oppWon = hasScores && !rdmWon && ((/\b(won|beat)\b/i.test(resultRaw) && !/rdm|rehan|dominators/i.test(resultRaw)) || (rdmRuns >= 0 && oppRuns >= 0 && oppRuns > rdmRuns));

  // 1. Deep Multi-Stop Night Stadium Sky Backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, 1350);
  bg.addColorStop(0, t.bg0);
  bg.addColorStop(0.28, t.bg1);
  bg.addColorStop(0.56, t.bg0);
  bg.addColorStop(0.84, t.bg1);
  bg.addColorStop(1, t.bg2);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1350);

  // 2. Subtle Stadium Bowl Canopy Silhouette & Horizon Glow
  ctx.save();
  const horizGlow = ctx.createRadialGradient(540, 995, 40, 540, 995, 620);
  horizGlow.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
  horizGlow.addColorStop(0.45, t.beam);
  horizGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = horizGlow;
  ctx.fillRect(0, 620, 1080, 460);

  ctx.strokeStyle = 'rgba(255,255,255,0.035)';
  ctx.lineWidth = 2;
  for (let r = 0; r < 4; r++) {
    ctx.beginPath();
    ctx.ellipse(540, 1020 + r * 28, 760 - r * 55, 190 - r * 20, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // 3. Subtle Broadcast Diagonal Texture Lines
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.018)';
  ctx.lineWidth = 1;
  for (let x = -500; x < 1600; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 420, 1350);
    ctx.stroke();
  }
  ctx.restore();

  // 4. Dual Team Energy Halves Behind Duel Arena
  const leftClash = ctx.createRadialGradient(268, 735, 30, 268, 735, 520);
  leftClash.addColorStop(0, t.glowA);
  leftClash.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = leftClash;
  ctx.fillRect(0, 340, 680, 820);

  const rightClash = ctx.createRadialGradient(812, 735, 30, 812, 735, 520);
  rightClash.addColorStop(0, t.glowB);
  rightClash.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rightClash;
  ctx.fillRect(400, 340, 680, 820);

  // 5. Dramatic Overhead Floodlight Towers + Soft Anamorphic Flare
  const drawFloodlight = (fx, tx0, tx1) => {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(fx, 0);
    ctx.lineTo(tx1, 1060);
    ctx.lineTo(tx0, 1060);
    ctx.closePath();
    const g = ctx.createLinearGradient(fx, 0, (tx0 + tx1) / 2, 1060);
    g.addColorStop(0, t.beam);
    g.addColorStop(0.5, 'rgba(255,255,255,0.032)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fill();

    const fl = ctx.createRadialGradient(fx, 18, 4, fx, 18, 195);
    fl.addColorStop(0, 'rgba(255,252,240,0.72)');
    fl.addColorStop(0.24, t.beam);
    fl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = fl;
    ctx.fillRect(fx - 195, 0, 390, 240);

    const st = ctx.createLinearGradient(fx - 170, 18, fx + 170, 18);
    st.addColorStop(0, 'rgba(255,255,255,0)');
    st.addColorStop(0.5, 'rgba(255,250,235,0.38)');
    st.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = st;
    ctx.fillRect(fx - 170, 15, 340, 6);
    ctx.restore();
  };
  drawFloodlight(92, -180, 630);
  drawFloodlight(988, 450, 1260);

  // 6. Perspective Floodlit Cricket Turf, Mowing Bands & Pitch Strip
  ctx.save();
  const turfY = 968;
  const turfG = ctx.createLinearGradient(0, turfY, 0, 1350);
  turfG.addColorStop(0, 'rgba(0,0,0,0)');
  turfG.addColorStop(0.24, t.turf);
  turfG.addColorStop(1, t.turfDeep);
  ctx.fillStyle = turfG;
  ctx.fillRect(0, turfY, 1080, 382);

  for (let i = -6; i < 6; i++) {
    if (Math.abs(i) % 2 === 0) continue;
    ctx.fillStyle = 'rgba(255,255,255,0.025)';
    ctx.beginPath();
    ctx.moveTo(540 + i * 56, turfY + 18);
    ctx.lineTo(540 + (i + 1) * 56, turfY + 18);
    ctx.lineTo(540 + (i + 1) * 168, 1350);
    ctx.lineTo(540 + i * 168, 1350);
    ctx.closePath();
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(245, 200, 105, 0.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(540, 1020, 560, 68, 0, Math.PI, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([12, 12]);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(540, 1090, 340, 44, 0, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  const pGrad = ctx.createLinearGradient(0, 994, 0, 1350);
  pGrad.addColorStop(0, 'rgba(245, 200, 105, 0.06)');
  pGrad.addColorStop(0.5, 'rgba(245, 200, 105, 0.14)');
  pGrad.addColorStop(1, 'rgba(245, 200, 105, 0.05)');
  ctx.fillStyle = pGrad;
  ctx.beginPath();
  ctx.moveTo(494, 994);
  ctx.lineTo(586, 994);
  ctx.lineTo(682, 1350);
  ctx.lineTo(398, 1350);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(456, 1058);
  ctx.lineTo(624, 1058);
  ctx.stroke();
  ctx.restore();

  // 7. Subtle Athletic Side Chevrons framing Duel Cards
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.042)';
  ctx.lineWidth = 2.5;
  for (let k = 0; k < 5; k++) {
    const ox = 42 + k * 24;
    ctx.beginPath(); ctx.moveTo(ox, 560); ctx.lineTo(ox + 56, 738); ctx.lineTo(ox, 916); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1080 - ox, 560); ctx.lineTo(1080 - ox - 56, 738); ctx.lineTo(1080 - ox, 916); ctx.stroke();
  }
  ctx.restore();

  // 8. Floating Golden Stadium Spark Bokeh
  ctx.save();
  const sparks = [
    [158,196,3.2,0.58],[236,332,2.2,0.42],[318,154,2.8,0.52],[788,168,3.2,0.58],[886,288,2.4,0.46],
    [938,402,3.0,0.48],[132,438,2.6,0.40],[408,302,1.8,0.50],[682,286,2.0,0.48],[540,492,3.4,0.54],
    [198,956,2.4,0.36],[872,946,2.8,0.40],[342,1034,2.0,0.32],[748,1026,2.2,0.36]
  ];
  sparks.forEach(([sx, sy, sr, sa]) => {
    ctx.fillStyle = `rgba(253, 224, 130, ${sa})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // 9. Outer Metallic Double Broadcast Frame + Corner Accents
  roundRect(ctx, 28, 28, 1024, 1294, 42);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  ctx.stroke();
  roundRect(ctx, 44, 44, 992, 1262, 32);
  const frameG = ctx.createLinearGradient(44, 44, 1036, 1306);
  frameG.addColorStop(0, 'rgba(245, 200, 105, 0.42)');
  frameG.addColorStop(0.5, 'rgba(255, 255, 255, 0.14)');
  frameG.addColorStop(1, 'rgba(245, 200, 105, 0.42)');
  ctx.strokeStyle = frameG;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  const drawCorner = (x, y, dx, dy) => {
    ctx.save();
    ctx.strokeStyle = t.gold;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + dx * 56, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + dy * 56);
    ctx.stroke();
    ctx.restore();
  };
  drawCorner(64, 64, 1, 1);
  drawCorner(1016, 64, -1, 1);
  drawCorner(64, 1286, 1, -1);
  drawCorner(1016, 1286, -1, -1);

  // 10. Top Winged Championship Ribbon
  const badgeLabel = hasScores
    ? 'OFFICIAL MATCH RESULT'
    : (String(m.status || '').toUpperCase().includes('LIVE') ? 'LIVE MATCHDAY' : 'UPCOMING FIXTURE');
  ctx.save();
  ctx.strokeStyle = 'rgba(245, 200, 105, 0.52)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(146, 104); ctx.lineTo(304, 104); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(776, 104); ctx.lineTo(934, 104); ctx.stroke();
  [[304,104],[776,104]].forEach(([dx,dy]) => {
    ctx.fillStyle = t.gold;
    ctx.beginPath(); ctx.moveTo(dx,dy-6); ctx.lineTo(dx+6,dy); ctx.lineTo(dx,dy+6); ctx.lineTo(dx-6,dy); ctx.closePath(); ctx.fill();
  });
  roundRect(ctx, 322, 78, 436, 52, 26);
  const pillG = ctx.createLinearGradient(322, 78, 758, 130);
  pillG.addColorStop(0, t.gold);
  pillG.addColorStop(0.5, t.goldLight);
  pillG.addColorStop(1, t.goldDeep);
  ctx.fillStyle = pillG;
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#110C04';
  setTrack(ctx, 2.5);
  fitCanvasText(ctx, badgeLabel, 392, 17, 13, 800, UI);
  ctx.fillText(badgeLabel, 540, 110);
  setTrack(ctx, 0);
  ctx.restore();

  // 11. Regal Circular Header Crest Medallion (RDM Official Emblem)
  ctx.save();
  const topCy = 250;
  const topGlow = ctx.createRadialGradient(540, topCy, 24, 540, topCy, 178);
  topGlow.addColorStop(0, 'rgba(245, 200, 105, 0.36)');
  topGlow.addColorStop(0.52, t.glowA);
  topGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = topGlow;
  ctx.beginPath(); ctx.arc(540, topCy, 178, 0, Math.PI * 2); ctx.fill();

  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const r1 = 98, r2 = i % 5 === 0 ? 112 : 105;
    ctx.strokeStyle = i % 5 === 0 ? t.gold : 'rgba(245, 200, 105, 0.32)';
    ctx.lineWidth = i % 5 === 0 ? 3 : 1.4;
    ctx.beginPath();
    ctx.moveTo(540 + Math.cos(a) * r1, topCy + Math.sin(a) * r1);
    ctx.lineTo(540 + Math.cos(a) * r2, topCy + Math.sin(a) * r2);
    ctx.stroke();
  }

  const topRingG = ctx.createLinearGradient(454, topCy - 86, 626, topCy + 86);
  topRingG.addColorStop(0, t.goldLight);
  topRingG.addColorStop(0.5, t.gold);
  topRingG.addColorStop(1, t.goldDeep);
  ctx.beginPath(); ctx.arc(540, topCy, 88, 0, Math.PI * 2);
  ctx.strokeStyle = topRingG;
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.beginPath(); ctx.arc(540, topCy, 82, 0, Math.PI * 2);
  ctx.fillStyle = '#090F1E';
  ctx.fill();
  ctx.clip();
  if (logoImg) {
    try { drawCoverImageInCircle(ctx, logoImg, 540, topCy, 82); } catch (_e) {}
  } else {
    ctx.fillStyle = t.gold;
    setTrack(ctx, 2);
    ctx.font = `800 56px ${DISPLAY}`;
    ctx.textAlign = 'center';
    ctx.fillText('RDM', 540, topCy + 19);
    setTrack(ctx, 0);
  }
  ctx.restore();

  // 12. Heroic Metallic Masthead — Full Official Team Name
  ctx.save();
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(0,0,0,0.72)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  const titleG = ctx.createLinearGradient(0, 372, 0, 442);
  titleG.addColorStop(0, '#FFFFFF');
  titleG.addColorStop(0.58, '#F8FAFC');
  titleG.addColorStop(1, '#CBD5E1');
  ctx.fillStyle = titleG;
  setTrack(ctx, 1.8);
  fitCanvasText(ctx, 'REHAN DOMINATORS MAHUAWAN', 944, 68, 40, 800, DISPLAY);
  ctx.fillText('REHAN DOMINATORS MAHUAWAN', 540, 428);
  setTrack(ctx, 0);
  ctx.restore();

  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = t.gold;
  setTrack(ctx, 3.6);
  fitCanvasText(ctx, '◆   GOPALGANJ  ·  BIHAR  ·  EST. 2024   ◆', 880, 18, 13, 700, UI);
  ctx.fillText('◆   GOPALGANJ  ·  BIHAR  ·  EST. 2024   ◆', 540, 466);
  setTrack(ctx, 0);
  ctx.restore();

  const mDiv = ctx.createLinearGradient(220, 488, 860, 488);
  mDiv.addColorStop(0, 'rgba(245,200,105,0)');
  mDiv.addColorStop(0.5, 'rgba(245,200,105,0.48)');
  mDiv.addColorStop(1, 'rgba(245,200,105,0)');
  ctx.strokeStyle = mDiv;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(220, 488); ctx.lineTo(860, 488); ctx.stroke();

  // 13. DRAMATIC SPLIT DUEL SCOREBOARD ARENA WITH CIRCULAR TEAM CRESTS
  const oppName = String(m.opponent || 'Opponent XI').trim();
  const oppInit = oppName.split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase() || 'OP';
  const rdmOv = rdmScoreClean
    ? (m.ourOvers || m.overs ? `${m.ourOvers || m.overs} OVERS` : 'OFFICIAL INNINGS')
    : (m.overs ? `${m.overs} OVERS · HOME` : 'HOME TEAM');
  const oppOv = oppScoreClean
    ? (m.oppOvers || m.overs ? `${m.oppOvers || m.overs} OVERS` : 'OFFICIAL INNINGS')
    : (m.overs ? `${m.overs} OVERS · AWAY` : 'VISITING TEAM');

  const hexToRgba = (color, alpha) => {
    const s = String(color || '').trim();
    if (s.startsWith('rgba(')) return s;
    if (s.startsWith('rgb(')) return s.replace(/^rgb\((.+)\)$/i, (_, inner) => `rgba(${inner}, ${alpha})`);
    const mHex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s);
    if (mHex) {
      const h = mHex[1].length === 3 ? mHex[1].split('').map(ch => ch + ch).join('') : mHex[1];
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    return `rgba(255, 255, 255, ${alpha})`;
  };

  const drawCircularCrest = (cx, cy, r, teamLogoImg, initials, accent, isWinner) => {
    ctx.save();
    const aura = ctx.createRadialGradient(cx, cy, r * 0.45, cx, cy, r * 1.58);
    aura.addColorStop(0, isWinner ? 'rgba(245, 200, 105, 0.42)' : hexToRgba(accent, 0.34));
    aura.addColorStop(0.45, isWinner ? 'rgba(245, 200, 105, 0.22)' : hexToRgba(accent, 0.14));
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.beginPath(); ctx.arc(cx, cy, r * 1.58, 0, Math.PI * 2); ctx.fill();

    ctx.save();
    ctx.strokeStyle = isWinner ? 'rgba(245, 200, 105, 0.55)' : 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 6]);
    ctx.beginPath(); ctx.arc(cx, cy, r + 11, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    const innerR = r - 4;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
    const discG = ctx.createRadialGradient(cx - innerR * 0.28, cy - innerR * 0.28, 6, cx, cy, innerR);
    if (teamLogoImg) {
      discG.addColorStop(0, '#141E35');
      discG.addColorStop(1, '#070C18');
    } else {
      discG.addColorStop(0, accent);
      discG.addColorStop(1, '#0B1222');
    }
    ctx.fillStyle = discG;
    ctx.fill();
    ctx.clip();
    let drewImg = false;
    if (teamLogoImg) {
      try { drewImg = drawCoverImageInCircle(ctx, teamLogoImg, cx, cy, innerR); } catch (_e) { drewImg = false; }
    }
    if (!drewImg) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 10;
      setTrack(ctx, 1.5);
      ctx.font = `800 46px ${DISPLAY}`;
      ctx.fillText(initials, cx, cy + 16);
      setTrack(ctx, 0);
    }
    ctx.restore();

    const crG = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    if (isWinner || drewImg) {
      crG.addColorStop(0, t.goldLight);
      crG.addColorStop(0.5, t.gold);
      crG.addColorStop(1, t.goldDeep);
    } else {
      crG.addColorStop(0, 'rgba(255,255,255,0.88)');
      crG.addColorStop(0.5, accent);
      crG.addColorStop(1, 'rgba(255,255,255,0.34)');
    }
    ctx.beginPath(); ctx.arc(cx, cy, r - 2, 0, Math.PI * 2);
    ctx.strokeStyle = crG;
    ctx.lineWidth = isWinner ? 5.5 : 4.5;
    ctx.stroke();

    ctx.beginPath(); ctx.arc(cx, cy, innerR - 1, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  };

  const drawDuelCard = (x, y, w, h, teamName, initials, scoreVal, oversLabel, accent, isWinner, isHome, teamLogoImg = null) => {
    const cx = x + w / 2;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 14;
    roundRect(ctx, x, y, w, h, 36);
    const cg = ctx.createLinearGradient(x, y, x, y + h);
    cg.addColorStop(0, 'rgba(18, 26, 48, 0.80)');
    cg.addColorStop(0.5, 'rgba(10, 16, 32, 0.84)');
    cg.addColorStop(1, 'rgba(6, 10, 22, 0.90)');
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.save();
    roundRect(ctx, x, y, w, h, 36);
    ctx.clip();
    const bPool = ctx.createRadialGradient(cx, y + h - 20, 10, cx, y + h - 20, 220);
    bPool.addColorStop(0, isWinner ? 'rgba(245, 200, 105, 0.24)' : 'rgba(255, 255, 255, 0.08)');
    bPool.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bPool;
    ctx.fillRect(x, y + h - 240, w, 240);
    ctx.restore();

    roundRect(ctx, x, y, w, h, 36);
    ctx.strokeStyle = isWinner ? t.gold : (isHome ? 'rgba(245, 200, 105, 0.44)' : 'rgba(255, 255, 255, 0.20)');
    ctx.lineWidth = isWinner ? 3.5 : 2;
    ctx.stroke();

    roundRect(ctx, x + 94, y + 0, w - 188, 7, 3.5);
    ctx.fillStyle = isWinner ? t.gold : accent;
    ctx.fill();

    if (isWinner) {
      roundRect(ctx, cx - 76, y + 20, 152, 30, 15);
      const wg = ctx.createLinearGradient(cx - 76, y + 20, cx + 76, y + 50);
      wg.addColorStop(0, t.gold);
      wg.addColorStop(0.5, t.goldLight);
      wg.addColorStop(1, t.goldDeep);
      ctx.fillStyle = wg;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#110C04';
      setTrack(ctx, 2);
      ctx.font = `800 12.5px ${UI}`;
      ctx.fillText('★  WINNER', cx, y + 40);
      setTrack(ctx, 0);
    } else {
      ctx.textAlign = 'center';
      ctx.fillStyle = isHome ? 'rgba(245, 200, 105, 0.86)' : 'rgba(255, 255, 255, 0.56)';
      setTrack(ctx, 2.2);
      ctx.font = `700 12.5px ${UI}`;
      ctx.fillText(isHome ? 'HOME TEAM' : 'OPPONENT', cx, y + 39);
      setTrack(ctx, 0);
    }

    drawCircularCrest(cx, y + 124, 58, teamLogoImg, initials, accent, isWinner);

    const upper = String(teamName).toUpperCase();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    setTrack(ctx, 1);
    ctx.font = `800 34px ${DISPLAY}`;
    const lines = wrapCanvasLines(ctx, upper, w - 44, 2);
    if (lines.length === 1) {
      fitCanvasText(ctx, lines[0], w - 40, 38, 22, 800, DISPLAY);
      ctx.fillText(lines[0], cx, y + 232);
    } else {
      fitCanvasText(ctx, lines[0], w - 40, 31, 19, 800, DISPLAY);
      ctx.fillText(lines[0], cx, y + 219);
      fitCanvasText(ctx, lines[1], w - 40, 29, 18, 800, DISPLAY);
      ctx.fillText(lines[1], cx, y + 249);
    }
    setTrack(ctx, 0);

    const sLine = ctx.createLinearGradient(x + 48, y + 266, x + w - 48, y + 266);
    sLine.addColorStop(0, 'rgba(255,255,255,0)');
    sLine.addColorStop(0.5, isWinner ? 'rgba(245,200,105,0.45)' : 'rgba(255,255,255,0.20)');
    sLine.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = sLine;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x + 48, y + 266); ctx.lineTo(x + w - 48, y + 266); ctx.stroke();

    if (scoreVal) {
      ctx.save();
      ctx.shadowColor = isWinner ? 'rgba(245, 200, 105, 0.36)' : 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 18;
      ctx.fillStyle = isWinner ? t.gold : '#FFFFFF';
      const sTxt = scoreVal.toUpperCase();
      setTrack(ctx, 1.5);
      fitCanvasText(ctx, sTxt, w - 38, 96, 52, 800, DISPLAY);
      ctx.fillText(sTxt, cx, y + 352);
      setTrack(ctx, 0);
      ctx.restore();
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      ctx.font = `700 58px ${DISPLAY}`;
      ctx.fillText('—', cx, y + 344);
    }

    roundRect(ctx, cx - 108, y + 378, 216, 38, 19);
    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    setTrack(ctx, 1.4);
    fitCanvasText(ctx, oversLabel, 192, 14, 11, 700, UI);
    ctx.fillText(oversLabel, cx, y + 402);
    setTrack(ctx, 0);
    ctx.restore();
  };

  drawDuelCard(66, 514, 434, 448, 'Rehan Dominators Mahuawan', 'RDM', rdmScoreClean, rdmOv, t.cardA, rdmWon, true, logoImg);
  drawDuelCard(580, 514, 434, 448, oppName, oppInit, oppScoreClean, oppOv, t.cardB, oppWon, false, oppLogoImg);

  // Center Vertical Energy Clash Beam + Circular VS Medallion
  ctx.save();
  const vLine = ctx.createLinearGradient(540, 498, 540, 976);
  vLine.addColorStop(0, 'rgba(245,200,105,0)');
  vLine.addColorStop(0.5, t.gold);
  vLine.addColorStop(1, 'rgba(245,200,105,0)');
  ctx.strokeStyle = vLine;
  ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(540, 498); ctx.lineTo(540, 976); ctx.stroke();

  const vsGlow = ctx.createRadialGradient(540, 738, 12, 540, 738, 86);
  vsGlow.addColorStop(0, 'rgba(245, 200, 105, 0.56)');
  vsGlow.addColorStop(1, 'rgba(245, 200, 105, 0)');
  ctx.fillStyle = vsGlow;
  ctx.beginPath(); ctx.arc(540, 738, 86, 0, Math.PI * 2); ctx.fill();

  ctx.beginPath(); ctx.arc(540, 738, 52, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(245, 200, 105, 0.34)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath(); ctx.arc(540, 738, 43, 0, Math.PI * 2);
  const vsBg = ctx.createRadialGradient(540, 728, 6, 540, 738, 44);
  vsBg.addColorStop(0, '#1B2542');
  vsBg.addColorStop(1, t.bg0);
  ctx.fillStyle = vsBg;
  ctx.fill();
  ctx.strokeStyle = t.gold;
  ctx.lineWidth = 4.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = t.goldLight;
  setTrack(ctx, 1.5);
  ctx.font = `800 38px ${DISPLAY}`;
  ctx.fillText('VS', 540, 751);
  setTrack(ctx, 0);
  ctx.restore();

  // 14. Beveled Championship Result / Tagline Ribbon
  const potm = String(m.potm || m.mom || m.playerOfMatch || '').trim();
  const resultText = String(resultRaw || 'One Team · One Dream · One Domination').trim();
  const bannerY = potm ? 992 : 1018;
  ctx.save();
  roundRect(ctx, 84, bannerY, 912, 76, 38);
  const rg = ctx.createLinearGradient(84, bannerY, 996, bannerY + 76);
  rg.addColorStop(0, 'rgba(245, 200, 105, 0.28)');
  rg.addColorStop(0.5, 'rgba(245, 200, 105, 0.14)');
  rg.addColorStop(1, 'rgba(245, 200, 105, 0.28)');
  ctx.fillStyle = rg;
  ctx.fill();
  ctx.strokeStyle = t.gold;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(148, bannerY + 3); ctx.lineTo(932, bannerY + 3); ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFF5CC';
  setTrack(ctx, 1.4);
  fitCanvasText(ctx, resultText.toUpperCase(), 856, 36, 20, 800, DISPLAY);
  ctx.fillText(resultText.toUpperCase(), 540, bannerY + 50);
  setTrack(ctx, 0);
  ctx.restore();

  // 15. Player of the Match Spotlight Badge (when set)
  if (potm) {
    ctx.save();
    roundRect(ctx, 202, 1084, 676, 56, 28);
    ctx.fillStyle = 'rgba(10, 15, 30, 0.62)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 200, 105, 0.50)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = t.goldLight;
    setTrack(ctx, 1.2);
    fitCanvasText(ctx, `★  PLAYER OF THE MATCH:  ${potm.toUpperCase()}`, 628, 19, 13, 700, UI);
    ctx.fillText(`★  PLAYER OF THE MATCH:  ${potm.toUpperCase()}`, 540, 1118);
    setTrack(ctx, 0);
    ctx.restore();
  }

  // 16. Clean 3-Column Broadcast Match Info Footer Bar
  const infoY = 1158;
  roundRect(ctx, 68, infoY, 944, 92, 24);
  ctx.fillStyle = 'rgba(8, 12, 24, 0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const cols = [
    ['DATE', formatPosterDate(m.date)],
    ['VENUE', String(m.venue || 'Mahuawan Ground').toUpperCase().slice(0, 24)],
    ['FORMAT', m.overs ? `${m.overs} OVERS` : String(m.format || 'MATCHDAY').toUpperCase()]
  ];
  cols.forEach(([lbl, val], idx) => {
    const colCx = 68 + (944 / 3) * (idx + 0.5);
    if (idx > 0) {
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.beginPath();
      ctx.moveTo(68 + (944 / 3) * idx, infoY + 20);
      ctx.lineTo(68 + (944 / 3) * idx, infoY + 72);
      ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = t.gold;
    setTrack(ctx, 2.4);
    ctx.font = `700 13px ${UI}`;
    ctx.fillText(lbl, colCx, infoY + 33);
    ctx.fillStyle = '#FFFFFF';
    setTrack(ctx, 0.8);
    fitCanvasText(ctx, val, 278, 28, 17, 700, DISPLAY);
    ctx.fillText(val, colCx, infoY + 70);
    setTrack(ctx, 0);
  });

  // 17. Decorated Gold Corner Frame & Dynamic Footer Branding
  ctx.save();
  ctx.strokeStyle = 'rgba(245, 196, 81, 0.52)';
  ctx.lineWidth = 3;
  const cl = 34, cp = 28;
  ctx.beginPath();
  ctx.moveTo(cp, cp + cl); ctx.lineTo(cp, cp); ctx.lineTo(cp + cl, cp);
  ctx.moveTo(1080 - cp - cl, cp); ctx.lineTo(1080 - cp, cp); ctx.lineTo(1080 - cp, cp + cl);
  ctx.moveTo(cp, 1350 - cp - cl); ctx.lineTo(cp, 1350 - cp); ctx.lineTo(cp + cl, 1350 - cp);
  ctx.moveTo(1080 - cp - cl, 1350 - cp); ctx.lineTo(1080 - cp, 1350 - cp); ctx.lineTo(1080 - cp, 1350 - cp - cl);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(253, 230, 138, 0.88)';
  const footerBrand = `SEASON ${SEASON_RANGE}  ·  rehandominatorsmahuawan.github.io  ·  @itsrehandominatorsmahuawan`;
  setTrack(ctx, 0.5);
  fitCanvasText(ctx, footerBrand, 960, 16, 12, 600, SANS);
  ctx.fillText(footerBrand, 540, 1283);
  setTrack(ctx, 0);
  ctx.restore();
}

export function downloadAppleSportsPoster(match, themeId = 'royal', oppLogoSrc = '') {
  const c = document.createElement('canvas');
  const resolvedOpp = oppLogoSrc || match?.oppLogo || match?.opponentLogo || '';
  ensurePosterFonts(() => {
    loadPosterLogo(logo => {
      loadOppLogo(resolvedOpp, oppImg => {
        renderAppleSportsPoster(c, match, themeId, logo, oppImg);
        triggerDownloadDataUrl(c.toDataURL('image/png'), `RDM-Match-Poster-${themeId}-${CUR_YEAR}.png`);
        showToast(`${CUR_YEAR} Match Poster PNG downloaded!`);
      });
    });
  });
}

// ---------- #16 SPOTLIGHT GLOBAL SEARCH ----------
export function openApkSpotlight({ navigateTo, openPlayerDetail }) {
  const adm = isVerifiedAdmin();
  const buildResults = raw => {
    const q = String(raw || '').trim().toLowerCase();
    const items = [];
    const pages = [
      ['home', 'Home', 'Team overview & captaincy', () => navigateTo({ screen: 'public', publicTab: 'home' })],
      ['squad', 'Squad', '17 registered players', () => navigateTo({ screen: 'public', publicTab: 'squad' })],
      ['matches', 'Matches', 'Fixtures, live scores & results', () => navigateTo({ screen: 'public', publicTab: 'matches' })],
      ['gallery', 'Gallery', 'Photos & album highlights', () => navigateTo({ screen: 'public', publicTab: 'gallery' })],
      ['xi', 'Playing XI', 'Starting eleven & substitutes', () => navigateTo({ screen: 'public', publicTab: 'xi' })],
      ['availability', 'Player Availability', 'Matchday squad availability poll', () => navigateTo({ screen: 'subpage', morePage: 'availability' })],
      ['commentary', 'Live Commentary', 'Ball-by-ball live match feed', () => navigateTo({ screen: 'subpage', morePage: 'commentary' })],
      ['calendar', 'Match Calendar', 'Monthly schedule & fixtures', () => navigateTo({ screen: 'subpage', morePage: 'calendar' })],
      ['posters', 'Poster Studio', 'MOTM & champion posters', () => navigateTo({ screen: 'subpage', morePage: 'posters' })],
      ['leaderboards', 'Leaderboards', 'Orange & Purple Cap leaders', () => navigateTo({ screen: 'subpage', morePage: 'leaderboards' })],
      ['points', 'Points Table', 'Auto-calculated standings', () => navigateTo({ screen: 'subpage', morePage: 'points' })],
      ['bestmatch', 'Best Match', 'Standout completed fixture', () => navigateTo({ screen: 'subpage', morePage: 'bestmatch' })],
      ['mvp', 'All-Time MVP', 'Player impact leader rankings', () => navigateTo({ screen: 'subpage', morePage: 'mvp' })],
      ['compare', 'Player Compare', 'Side-by-side stat comparison', () => navigateTo({ screen: 'subpage', morePage: 'compare' })],
      ['records', 'Team Records', 'Team milestones & records', () => navigateTo({ screen: 'subpage', morePage: 'records' })],
      ['breakdowns', 'Ground & Opponent', 'Venue & opponent win percentages', () => navigateTo({ screen: 'subpage', morePage: 'breakdowns' })],
      ['tournaments', 'Tournaments', 'Official season campaigns', () => navigateTo({ screen: 'subpage', morePage: 'tournaments' })],
      ['h2h', 'Head-to-Head', 'Opponent rivalries & win/loss', () => navigateTo({ screen: 'subpage', morePage: 'h2h' })],
      ['honours', 'Honours', '2× MPL trophy cabinet', () => navigateTo({ screen: 'subpage', morePage: 'honours' })],
      ['news', 'News', 'Team desk & announcements', () => navigateTo({ screen: 'subpage', morePage: 'news' })],
      ['updates', 'Updates', 'Releases & changelog', () => navigateTo({ screen: 'subpage', morePage: 'updates' })],
      ['socials', 'Socials', 'Channels & Captain desk', () => navigateTo({ screen: 'subpage', morePage: 'socials' })],
      ['download', 'Get App', 'Android APK & updates', () => navigateTo({ screen: 'subpage', morePage: 'download' })]
    ];
    pages.forEach(([id, title, sub, run]) => {
      if (!q || title.toLowerCase().includes(q) || sub.toLowerCase().includes(q) || id.includes(q)) {
        items.push({ kind: 'Page', title, sub, run });
      }
    });

    const tools = [
      ['calc', 'RRR & Chase Calculator', 'Match Centre tool · required run rate'],
      ['poster', 'Match Result Poster PNG', 'Apple Sports 1080×1350 card'],
      ['challenge', 'Challenge RDM', 'Book a friendly match with Captain']
    ];
    tools.forEach(([tid, title, sub]) => {
      if (!q || title.toLowerCase().includes(q) || sub.toLowerCase().includes(q)) {
        items.push({ kind: 'Tool', title, sub, run: () => openApkToolSheet(tid) });
      }
    });

    (state.players || []).forEach(p => {
      const hay = `${p.id} ${p.name} ${p.role || ''} ${p.nick || ''} ${p.jersey || ''}`.toLowerCase();
      if ((!q && items.length < 18) || (q && hay.includes(q))) {
        items.push({ kind: 'Player', title: p.name, sub: `${p.id}${p.jersey ? ' · #' + p.jersey : ''} · ${p.role || ''}`, run: () => openPlayerDetail(p.id) });
      }
    });

    (state.matches || []).forEach(m => {
      const hay = `${m.opponent || ''} ${m.venue || ''} ${m.date || ''} ${m.result || ''}`.toLowerCase();
      if (q && hay.includes(q)) {
        items.push({ kind: 'Match', title: `RDM vs ${m.opponent || 'Opponent'}`, sub: `${m.date || ''} · ${m.result || m.venue || ''}`, run: () => navigateTo({ screen: 'public', publicTab: 'matches' }) });
      }
    });

    (state.honours || []).forEach(h => {
      if (q && `${h.year} ${h.title} ${h.sub}`.toLowerCase().includes(q)) {
        items.push({ kind: 'Trophy', title: `${h.year} · ${h.title}`, sub: h.sub || '', run: () => navigateTo({ screen: 'subpage', morePage: 'honours' }) });
      }
    });

    (state.news || []).forEach(n => {
      if (q && `${n.title || ''} ${n.text || ''}`.toLowerCase().includes(q)) {
        items.push({ kind: 'News', title: n.title || 'Announcement', sub: (n.text || '').slice(0, 48), run: () => navigateTo({ screen: 'subpage', morePage: 'news' }) });
      }
    });

    return items.slice(0, 22);
  };

  openCustomSheet({
    title: 'Spotlight Search',
    subtitle: 'Search players, matches, records, trophies & tools',
    bodyHtml: `
      <div class="rdmApkSpotWrap">
        <input type="search" id="rdmApkSpotInput" class="rdmApkInput" placeholder="Search RDM app..." autocomplete="off">
        <div id="rdmApkSpotList" class="rdmApkSpotList"></div>
      </div>
    `,
    onReady: (overlay, close) => {
      const inp = overlay.querySelector('#rdmApkSpotInput');
      const listEl = overlay.querySelector('#rdmApkSpotList');
      const paint = val => {
        const shown = buildResults(val);
        listEl.innerHTML = shown.map((it, i) => `
          <button type="button" class="rdmApkSpotRow" data-spot-i="${i}">
            <span class="rdmApkSpotTag">${escHtml(it.kind)}</span>
            <div class="rdmApkSpotCopy"><strong>${escHtml(it.title)}</strong><small>${escHtml(it.sub)}</small></div>
            <span class="rdmApkSpotChev">›</span>
          </button>
        `).join('') || '<div class="emptyState" style="margin:8px 0;">Nothing matched your search.</div>';
        listEl.querySelectorAll('[data-spot-i]').forEach(btn => {
          btn.onclick = () => {
            const it = shown[Number(btn.dataset.spotI)];
            close();
            it?.run?.();
          };
        });
      };
      paint('');
      inp.addEventListener('input', e => paint(e.target.value));
      setTimeout(() => inp.focus(), 60);
    }
  });
}

// ---------- UNIFIED APPLE-STYLE TOOL SHEET ----------
export function openApkToolSheet(toolId) {
  if (ADMIN_ONLY_TOOLS.has(toolId) && !isVerifiedAdmin()) {
    showToast('Admin login required for this tool');
    return;
  }
  const s = getData();
  const titles = {
    calc: 'D/L & Run Rate Calculator',
    poster: 'Match Result Poster',
    challenge: 'Challenge RDM',
    ledger: 'Match Fee & Expense Tracker',
    attendance: 'Practice & Match Attendance',
    kits: 'Jersey & Kit Size Sheet',
    gear: 'Team Gear Inventory',
    fines: "Captain's Fines & Awards",
    scouting: 'Opponent Scouting Notes',
    practice: 'Practice Schedule',
    checklist: 'Matchday Checklist',
    grounds: 'Grounds & Contacts',
    reminder: 'WhatsApp Match Reminder'
  };

  if (toolId === 'calc') {
    const paintHtml = () => {
      const c = uiState.calc;
      const tb = Math.max(6, Math.round(c.overs * 6));
      const bw = Math.max(0, Math.min(tb, c.bowled));
      const left = Math.max(0, tb - bw);
      const need = Math.max(0, c.target - c.runs);
      const crr = bw ? ((c.runs / bw) * 6).toFixed(2) : '0.00';
      const rrr = left ? ((need / left) * 6).toFixed(2) : '—';
      const proj = bw ? Math.round((c.runs / bw) * tb) : c.target;
      return `
        <div class="rdmApkGrid2">
          <label class="rdmApkField">Target Runs<input type="number" class="rdmApkInput" data-tc="target" value="${c.target}"></label>
          <label class="rdmApkField">Total Overs<input type="number" class="rdmApkInput" data-tc="overs" value="${c.overs}"></label>
          <label class="rdmApkField">Current Runs<input type="number" class="rdmApkInput" data-tc="runs" value="${c.runs}"></label>
          <label class="rdmApkField">Balls Bowled<input type="number" class="rdmApkInput" data-tc="bowled" value="${bw}"></label>
        </div>
        <div class="rdmApkStat4">
          <div><span>Runs Needed</span><strong>${need}</strong></div>
          <div><span>Balls Left</span><strong>${left}</strong></div>
          <div><span>Current RR</span><strong>${crr}</strong></div>
          <div><span>Required RR</span><strong>${rrr}</strong></div>
        </div>
        <div class="rdmApkFootNote">Projected Score at Current Pace: <b>${proj}</b></div>
      `;
    };
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `<div id="rdmApkCalcWrap" class="rdmApkStack">${paintHtml()}</div>`,
      onReady: overlay => {
        const wrap = overlay.querySelector('#rdmApkCalcWrap');
        const bind = () => wrap.querySelectorAll('[data-tc]').forEach(inp => {
          inp.oninput = () => {
            uiState.calc[inp.dataset.tc] = Number(inp.value) || 0;
            wrap.innerHTML = paintHtml();
            bind();
          };
        });
        bind();
      }
    });
    return;
  }

  if (toolId === 'poster') {
    const allMatches = state.matches || [];
    const blankScore = v => (!v || /^(tbd|tba)$/i.test(String(v).trim())) ? '' : String(v);
    const fallbackMatch = { opponent: 'Opponent XI', ourScore: '', oppScore: '', ourOvers: '', oppOvers: '', venue: 'Mahuawan Ground', date: new Date().toISOString().slice(0, 10), overs: '10', result: 'One Team · One Dream · One Domination', potm: '', oppLogo: '' };
    const list = allMatches.length ? allMatches : [fallbackMatch];
    let selIdx = 0;
    let selTheme = 'royal';
    let draft = { ...fallbackMatch, ...list[0], ourScore: blankScore(list[0].ourScore), oppScore: blankScore(list[0].oppScore), oppLogo: list[0].oppLogo || list[0].opponentLogo || '' };

    const getOppInitials = name => String(name || 'Opponent XI').trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase() || 'OP';

    const buildBody = () => {
      const hasAnyScore = Boolean(draft.ourScore || draft.oppScore);
      const oppInit = getOppInitials(draft.opponent);
      return `
      <div class="rdmApkStack rdmApkCenter rdmPosterStudio">
        ${list.length > 1 ? `<label class="rdmApkField rdmPosterMatchPick">Select Match
          <select id="rdmApkPosterMatchSel" class="rdmApkInput rdmPosterSelect">
            ${list.map((x, i) => `<option value="${i}" ${i === selIdx ? 'selected' : ''}>vs ${escHtml(x.opponent || 'Opponent XI')} · ${escHtml(x.date || 'TBA')}</option>`).join('')}
          </select>
        </label>` : ''}
        <div class="rdmPosterThemes" role="tablist" aria-label="Poster Theme">
          ${Object.entries(POSTER_THEMES).map(([k, t]) => `<button type="button" class="rdmPosterThemeBtn ${selTheme === k ? 'is-on' : ''}" data-apk-ptheme="${k}"><i style="background:${t.swatch}"></i>${t.label}</button>`).join('')}
        </div>
        <div class="rdmPosterCanvasWrap">
          <canvas id="rdmApkPosterPreviewCanvas" width="1080" height="1350"></canvas>
        </div>
        <details class="rdmPosterEditBox" ${hasAnyScore ? '' : 'open'}>
          <summary>Edit Details (Opponent, Logo, Score, Result)</summary>
          <div class="rdmPosterLogoRow">
            <div class="rdmPosterLogoThumb" id="rdmApkPosterOppThumb">
              ${draft.oppLogo ? `<img src="${escHtml(draft.oppLogo)}" alt="Opponent logo">` : `<span>${escHtml(oppInit)}</span>`}
            </div>
            <div class="rdmPosterLogoMeta">
              <strong>Opponent Logo</strong>
              <small>Optional · circular crest on right side</small>
            </div>
            <div class="rdmPosterLogoBtns">
              <label class="rdmPosterLogoUploadBtn">
                <input type="file" id="rdmApkPosterOppLogoInput" accept="image/*" hidden>
                ${draft.oppLogo ? 'Change' : 'Upload'}
              </label>
              ${draft.oppLogo ? '<button type="button" class="rdmPosterLogoClearBtn" id="rdmApkPosterOppLogoClear">Remove</button>' : ''}
            </div>
          </div>
          <div class="rdmApkGrid2">
            <label class="rdmApkField">Opponent<input type="text" class="rdmApkInput" data-apk-pf="opponent" value="${escHtml(draft.opponent || '')}" placeholder="Opponent XI"></label>
            <label class="rdmApkField">Overs / Format<input type="text" class="rdmApkInput" data-apk-pf="overs" value="${escHtml(draft.overs || '')}" placeholder="10"></label>
            <label class="rdmApkField">RDM Score<input type="text" class="rdmApkInput" data-apk-pf="ourScore" value="${escHtml(draft.ourScore || '')}" placeholder="e.g. 142/4"></label>
            <label class="rdmApkField">Opponent Score<input type="text" class="rdmApkInput" data-apk-pf="oppScore" value="${escHtml(draft.oppScore || '')}" placeholder="e.g. 128/8"></label>
            <label class="rdmApkField">Venue<input type="text" class="rdmApkInput" data-apk-pf="venue" value="${escHtml(draft.venue || '')}" placeholder="Mahuawan Ground"></label>
            <div class="rdmApkField">
              <span>Date</span>
              <button type="button" class="rdmDateTrigger" id="rdmApkPosterDateBtn" aria-expanded="false">
                <span class="rdmDateTrigLeft">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="4"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span id="rdmApkPosterDateText">${escHtml(draft.date || 'Select Date')}</span>
                </span>
                <svg class="rdmDateChev" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
            <div class="rdmIosCalPop" id="rdmApkPosterCalPop" hidden></div>
            <label class="rdmApkField">Result / Headline<input type="text" class="rdmApkInput" data-apk-pf="result" value="${escHtml(draft.result || '')}" placeholder="RDM Won by 14 Runs"></label>
            <label class="rdmApkField">Player of the Match<input type="text" class="rdmApkInput" data-apk-pf="potm" value="${escHtml(draft.potm || draft.mom || '')}" placeholder="Optional"></label>
          </div>
        </details>
        <div class="rdmPosterBtnRow">
          <button type="button" class="btnPrimary btnSm" id="rdmApkDlPosterBtn">Download PNG</button>
          <button type="button" class="btnSecondary btnSm" id="rdmApkSharePosterBtn">Share Poster</button>
        </div>
        <small class="rdmApkMuted">1080×1350 HD Broadcast Poster · Ready for WhatsApp Status &amp; Stories.</small>
      </div>
    `;
    };

    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `<div id="rdmApkPosterHost">${buildBody()}</div>`,
      onReady: overlay => {
        const host = overlay.querySelector('#rdmApkPosterHost');
        const paint = () => {
          const canvas = host.querySelector('#rdmApkPosterPreviewCanvas');
          const paintLive = () => ensurePosterFonts(() => {
            loadPosterLogo(logo => {
              loadOppLogo(draft.oppLogo || '', oppImg => renderAppleSportsPoster(canvas, draft, selTheme, logo, oppImg));
            });
          });
          paintLive();

          const oppFileInp = host.querySelector('#rdmApkPosterOppLogoInput');
          if (oppFileInp) oppFileInp.onchange = () => {
            const f = oppFileInp.files && oppFileInp.files[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = () => {
              if (typeof reader.result === 'string') {
                draft.oppLogo = reader.result;
                host.innerHTML = buildBody();
                paint();
              }
            };
            reader.readAsDataURL(f);
          };
          const oppClearBtn = host.querySelector('#rdmApkPosterOppLogoClear');
          if (oppClearBtn) oppClearBtn.onclick = () => {
            draft.oppLogo = '';
            host.innerHTML = buildBody();
            paint();
          };

          // Premium iOS Calendar Date Selector inside APK Match Poster Studio
          const MONTHS_P = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
          const SHORT_M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
          const pToday = new Date(); pToday.setHours(0, 0, 0, 0);
          const parseIso = v => {
            const mm = String(v || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
            if (mm) return new Date(Number(mm[1]), Number(mm[2]) - 1, Number(mm[3]));
            const d = new Date(v);
            return Number.isNaN(d.getTime()) ? new Date(pToday) : d;
          };
          const toIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
          const fmtChip = d => `${d.getDate()} ${SHORT_M[d.getMonth()]} ${d.getFullYear()}`;
          const sameDayP = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

          let pSel = parseIso(draft.date);
          let pViewY = pSel.getFullYear();
          let pViewM = pSel.getMonth();
          let pCalOpen = false;
          const pDateBtn = host.querySelector('#rdmApkPosterDateBtn');
          const pDateTxt = host.querySelector('#rdmApkPosterDateText');
          const pCalPop = host.querySelector('#rdmApkPosterCalPop');
          if (pDateTxt) pDateTxt.textContent = fmtChip(pSel);

          const applyDate = dt => {
            pSel = dt;
            pViewY = dt.getFullYear();
            pViewM = dt.getMonth();
            draft.date = toIso(dt);
            if (pDateTxt) pDateTxt.textContent = fmtChip(dt);
            pCalOpen = false;
            if (pCalPop) pCalPop.hidden = true;
            if (pDateBtn) { pDateBtn.setAttribute('aria-expanded', 'false'); pDateBtn.classList.remove('is-open'); }
            paintLive();
          };

          const paintPosterCal = () => {
            if (!pCalPop) return;
            const firstDay = new Date(pViewY, pViewM, 1).getDay();
            const daysInM = new Date(pViewY, pViewM + 1, 0).getDate();
            const cells = [];
            for (let i = 0; i < firstDay; i++) cells.push('<span class="rdmCalEmpty"></span>');
            for (let d = 1; d <= daysInM; d++) {
              const dt = new Date(pViewY, pViewM, d);
              cells.push(`<button type="button" class="rdmCalDay${sameDayP(dt, pSel) ? ' is-sel' : ''}${sameDayP(dt, pToday) ? ' is-today' : ''}" data-apkpday="${d}">${d}</button>`);
            }
            pCalPop.innerHTML = `
              <div class="rdmCalHead">
                <button type="button" class="rdmCalNav" data-apkpmov="-1" aria-label="Previous month">‹</button>
                <strong>${MONTHS_P[pViewM]} ${pViewY}</strong>
                <button type="button" class="rdmCalNav" data-apkpmov="1" aria-label="Next month">›</button>
              </div>
              <div class="rdmCalQuick">
                <button type="button" data-apkpq="yesterday">Yesterday</button>
                <button type="button" data-apkpq="today">Today</button>
                <button type="button" data-apkpq="tomorrow">Tomorrow</button>
              </div>
              <div class="rdmCalWeek"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
              <div class="rdmCalGrid">${cells.join('')}</div>
            `;
            pCalPop.querySelectorAll('[data-apkpmov]').forEach(b => b.onclick = () => {
              pViewM += Number(b.dataset.apkpmov);
              if (pViewM < 0) { pViewM = 11; pViewY--; }
              if (pViewM > 11) { pViewM = 0; pViewY++; }
              paintPosterCal();
            });
            pCalPop.querySelectorAll('[data-apkpq]').forEach(b => b.onclick = () => {
              const pick = new Date(pToday);
              if (b.dataset.apkpq === 'yesterday') pick.setDate(pToday.getDate() - 1);
              else if (b.dataset.apkpq === 'tomorrow') pick.setDate(pToday.getDate() + 1);
              applyDate(pick);
            });
            pCalPop.querySelectorAll('[data-apkpday]').forEach(b => b.onclick = () => {
              applyDate(new Date(pViewY, pViewM, Number(b.dataset.apkpday)));
            });
          };

          if (pDateBtn && pCalPop) {
            pDateBtn.onclick = () => {
              pCalOpen = !pCalOpen;
              pCalPop.hidden = !pCalOpen;
              pDateBtn.setAttribute('aria-expanded', pCalOpen ? 'true' : 'false');
              pDateBtn.classList.toggle('is-open', pCalOpen);
              if (pCalOpen) paintPosterCal();
            };
          }

          const sel = host.querySelector('#rdmApkPosterMatchSel');
          if (sel) sel.onchange = () => {
            selIdx = Number(sel.value) || 0;
            const next = list[selIdx] || fallbackMatch;
            draft = { ...fallbackMatch, ...next, ourScore: blankScore(next.ourScore), oppScore: blankScore(next.oppScore), oppLogo: next.oppLogo || next.opponentLogo || '' };
            host.innerHTML = buildBody();
            paint();
          };
          host.querySelectorAll('[data-apk-pf]').forEach(inp => {
            inp.oninput = () => {
              draft[inp.dataset.apkPf] = inp.value;
              if (inp.dataset.apkPf === 'opponent' && !draft.oppLogo) {
                const th = host.querySelector('#rdmApkPosterOppThumb span');
                if (th) th.textContent = getOppInitials(draft.opponent);
              }
              paintLive();
            };
          });
          host.querySelectorAll('[data-apk-ptheme]').forEach(b => {
            b.onclick = () => { selTheme = b.dataset.apkPtheme; host.innerHTML = buildBody(); paint(); };
          });
          host.querySelector('#rdmApkDlPosterBtn').onclick = () => downloadAppleSportsPoster(draft, selTheme, draft.oppLogo);
          host.querySelector('#rdmApkSharePosterBtn').onclick = async () => {
            try {
              const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
              const file = new File([blob], `RDM-Match-Poster-${selTheme}-${CUR_YEAR}.png`, { type: 'image/png' });
              if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({ files: [file], title: 'RDM Match Poster', text: `RDM vs ${draft.opponent || 'Opponent XI'}` });
                return;
              }
            } catch (err) {
              if (err && err.name === 'AbortError') return;
            }
            downloadAppleSportsPoster(draft, selTheme, draft.oppLogo);
          };
        };
        paint();
      }
    });
    return;
  }

  if (toolId === 'challenge') {
    // EXACT requested Unicode message format — NO preview box, NO Copy Text button
    const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const fmtFullDate = d => `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const nextSun = new Date(today);
    nextSun.setDate(today.getDate() + ((7 - today.getDay()) % 7 || 7));

    let selectedDate = new Date(nextSun);
    let viewYear = selectedDate.getFullYear();
    let viewMonth = selectedDate.getMonth();
    let calOpen = false;

    openCustomSheet({
      title: titles[toolId],
      subtitle: 'Send a friendly match challenge to Captain Rehan Akhtar',
      bodyHtml: `
        <div class="rdmApkStack">
          <div class="rdmApkGrid2">
            <label class="rdmApkField">Team Name<input id="rdmApkChTeam" class="rdmApkInput" placeholder="e.g. Royal Strikers XI"></label>
            <div class="rdmApkField">
              <span>Preferred Date</span>
              <button type="button" class="rdmDateTrigger" id="rdmApkChDateBtn" aria-expanded="false">
                <span class="rdmDateTrigLeft">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="4"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span id="rdmApkChDateText">${escHtml(fmtFullDate(selectedDate))}</span>
                </span>
                <svg class="rdmDateChev" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
            <div class="rdmIosCalPop" id="rdmApkChCalPop" hidden></div>
            <label class="rdmApkField">Format / Overs<input id="rdmApkChOv" class="rdmApkInput" placeholder="e.g. T-10 Match"></label>
            <label class="rdmApkField">Venue / Village<input id="rdmApkChVen" class="rdmApkInput" placeholder="e.g. Mahuawan Cricket Ground"></label>
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkChSendBtn">Send on WhatsApp</button>
        </div>
      `,
      onReady: overlay => {
        const dateBtn = overlay.querySelector('#rdmApkChDateBtn');
        const dateText = overlay.querySelector('#rdmApkChDateText');
        const calPop = overlay.querySelector('#rdmApkChCalPop');

        const closeCal = () => {
          calOpen = false;
          calPop.hidden = true;
          dateBtn.setAttribute('aria-expanded', 'false');
          dateBtn.classList.remove('is-open');
        };

        const paintCalendar = () => {
          const firstDay = new Date(viewYear, viewMonth, 1).getDay();
          const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
          const cells = [];
          for (let i = 0; i < firstDay; i++) cells.push('<span class="rdmCalEmpty"></span>');
          for (let d = 1; d <= daysInMonth; d++) {
            const dt = new Date(viewYear, viewMonth, d);
            const isPast = dt < today;
            const isSel = sameDay(dt, selectedDate);
            const isToday = sameDay(dt, today);
            cells.push(`<button type="button" class="rdmCalDay${isSel ? ' is-sel' : ''}${isToday ? ' is-today' : ''}${isPast ? ' is-past' : ''}" data-cday="${d}" ${isPast ? 'disabled' : ''}>${d}</button>`);
          }
          calPop.innerHTML = `
            <div class="rdmCalHead">
              <button type="button" class="rdmCalNav" data-cmov="-1" aria-label="Previous month">‹</button>
              <strong>${MONTHS[viewMonth]} ${viewYear}</strong>
              <button type="button" class="rdmCalNav" data-cmov="1" aria-label="Next month">›</button>
            </div>
            <div class="rdmCalQuick">
              <button type="button" data-cq="tomorrow">Tomorrow</button>
              <button type="button" data-cq="sun">This Sunday</button>
              <button type="button" data-cq="nextsun">Next Sunday</button>
            </div>
            <div class="rdmCalWeek"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
            <div class="rdmCalGrid">${cells.join('')}</div>
          `;
          calPop.querySelectorAll('[data-cmov]').forEach(b => {
            b.onclick = () => {
              viewMonth += Number(b.dataset.cmov);
              if (viewMonth < 0) { viewMonth = 11; viewYear--; }
              if (viewMonth > 11) { viewMonth = 0; viewYear++; }
              paintCalendar();
            };
          });
          calPop.querySelectorAll('[data-cq]').forEach(b => {
            b.onclick = () => {
              const pick = new Date(today);
              if (b.dataset.cq === 'tomorrow') pick.setDate(today.getDate() + 1);
              else if (b.dataset.cq === 'sun') pick.setDate(today.getDate() + ((7 - today.getDay()) % 7 || 7));
              else if (b.dataset.cq === 'nextsun') pick.setDate(today.getDate() + ((7 - today.getDay()) % 7 || 7) + 7);
              selectedDate = pick;
              viewYear = pick.getFullYear();
              viewMonth = pick.getMonth();
              dateText.textContent = fmtFullDate(selectedDate);
              closeCal();
            };
          });
          calPop.querySelectorAll('[data-cday]').forEach(b => {
            b.onclick = () => {
              selectedDate = new Date(viewYear, viewMonth, Number(b.dataset.cday));
              dateText.textContent = fmtFullDate(selectedDate);
              closeCal();
            };
          });
        };

        dateBtn.onclick = () => {
          calOpen = !calOpen;
          calPop.hidden = !calOpen;
          dateBtn.setAttribute('aria-expanded', String(calOpen));
          dateBtn.classList.toggle('is-open', calOpen);
          if (calOpen) paintCalendar();
        };

        overlay.querySelector('#rdmApkChSendBtn').onclick = () => {
          const team = (overlay.querySelector('#rdmApkChTeam').value || '').trim() || 'Royal Strikers XI';
          const date = fmtFullDate(selectedDate);
          const fmt = (overlay.querySelector('#rdmApkChOv').value || '').trim() || 'T-10 Match';
          const ven = (overlay.querySelector('#rdmApkChVen').value || '').trim() || 'Mahuawan Cricket Ground';
          const msg = [
            '━━━━━━━━━━━━━━━━━━━━',
            '🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑪𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 ✨🏏',
            '━━━━━━━━━━━━━━━━━━━━',
            '',
            '🕌 𝑨𝒔𝒔𝒂𝒍𝒂𝒎𝒖 𝑨𝒍𝒂𝒊𝒌𝒖𝒎, 𝘾𝙖𝙥𝙩𝙖𝙞𝙣 𝙍𝙚𝙝𝙖𝙣! 👑',
            '🤝 𝑾𝒆 𝒂𝒓𝒆 𝒑𝒍𝒆𝒂𝒔𝒆𝒅 𝒕𝒐 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 𝒚𝒐𝒖𝒓 𝒕𝒆𝒂𝒎 𝒕𝒐 𝒂 𝒇𝒓𝒊𝒆𝒏𝒅𝒍𝒚 𝒄𝒓𝒊𝒄𝒌𝒆𝒕 𝒃𝒂𝒕𝒕𝒍𝒆!',
            '',
            '┌─── 🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔 ───',
            `│ 🔹 𝑻𝒆𝒂𝒎   : ${toSansBoldItalic(team)}`,
            `│ 📅 𝑫𝒂𝒕𝒆   : ${toSansBoldItalic(date)}`,
            `│ 🏏 𝑭𝒐𝒓𝒎𝒂𝒕 : ${toSansBoldItalic(fmt)}`,
            `│ 📍 𝑽𝒆𝒏𝒖𝒆  : ${toSansBoldItalic(ven)}`,
            '└────────────────────',
            '',
            '📢 𝘾𝙖𝙥𝙩𝙖𝙞𝙣, 𝙬𝙚 𝙖𝙬𝙖𝙞𝙩 𝙮𝙤𝙪𝙧 𝙧𝙚𝙨𝙥𝙤𝙣𝙨𝙚!',
            '✅ 𝑰𝒇 𝒚𝒐𝒖 𝒂𝒄𝒄𝒆𝒑𝒕 𝒕𝒉𝒊𝒔 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆, 𝒑𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒍𝒚:',
            '🔥 𝘾𝙝𝙖𝙡𝙡𝙚𝙣𝙜𝙚 𝘼𝙘𝙘𝙚𝙥𝙩𝙚𝙙! 🔥',
            '',
            '━━━━━━━━━━━━━━━━━━━━',
            '🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒎𝒂𝒚 𝒊𝒕 𝒃𝒆 𝒂 𝒘𝒐𝒏𝒅𝒆𝒓𝒇𝒖𝒍 𝒎𝒂𝒕𝒄𝒉 𝒇𝒊𝒍𝒍𝒆𝒅 𝒘𝒊𝒕𝒉 𝒓𝒆𝒔𝒑𝒆𝒄𝒕, 𝒇𝒂𝒊𝒓 𝒑𝒍𝒂𝒚 & 𝒔𝒑𝒐𝒓𝒕𝒔𝒎𝒂𝒏𝒔𝒉𝒊𝒑.',
            '',
            '🕌 𝑱𝒂𝒛𝒂𝒌𝑨𝒍𝒍𝒂𝒉𝒖 𝑲𝒉𝒂𝒊𝒓𝒂𝒏!',
            '🏏 𝑳𝒆𝒕 𝒕𝒉𝒆 𝒈𝒂𝒎𝒆 𝒃𝒆𝒈𝒊𝒏! 👑',
            '━━━━━━━━━━━━━━━━━━━━'
          ].join('\n');
          openExternalUrl(`https://wa.me/918521254605?text=${encodeURIComponent(msg)}`);
        };
      }
    });
    return;
  }

  if (toolId === 'ledger') {
    const inc = s.ledger.filter(x => x.type === 'IN').reduce((a, b) => a + (+b.amt || 0), 0);
    const out = s.ledger.filter(x => x.type === 'OUT').reduce((a, b) => a + (+b.amt || 0), 0);
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `
        <div class="rdmApkStack">
          <div class="rdmApkStat3">
            <div><span>Collected</span><strong>₹${inc}</strong></div>
            <div><span>Spent</span><strong>₹${out}</strong></div>
            <div><span>Balance</span><strong>₹${inc - out}</strong></div>
          </div>
          <div class="rdmApkList">
            ${s.ledger.map((l, i) => `<div class="rdmApkRow"><div><strong>${escHtml(l.item)}</strong><small>${escHtml(l.date)}</small></div><span class="${l.type === 'IN' ? 'is-pos' : 'is-neg'}">${l.type === 'IN' ? '+' : '-'}₹${l.amt}</span><button type="button" class="btnGhost btnSm" data-ldel="${i}">×</button></div>`).join('')}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddLedgerBtn">+ Add Entry</button>
        </div>
      `,
      onReady: (overlay, close) => {
        overlay.querySelectorAll('[data-ldel]').forEach(b => b.onclick = () => {
          s.ledger.splice(+b.dataset.ldel, 1); saveStore(s); close(); openApkToolSheet('ledger');
        });
        overlay.querySelector('#rdmApkAddLedgerBtn').onclick = () => {
          close();
          openFormSheet({
            title: 'Add Fund / Expense',
            fields: [
              { name: 'item', label: 'Description', type: 'text', required: true },
              { name: 'amt', label: 'Amount (₹)', type: 'number', value: '500', required: true },
              { name: 'type', label: 'Type (IN or OUT)', type: 'text', value: 'IN', required: true }
            ],
            onSubmit: async d => {
              s.ledger.unshift({ date: new Date().toISOString().slice(0, 10), item: d.item || 'Team Fund', type: String(d.type).toUpperCase() === 'OUT' ? 'OUT' : 'IN', amt: +d.amt || 0 });
              saveStore(s);
              openApkToolSheet('ledger');
            }
          });
        };
      }
    });
    return;
  }

  if (toolId === 'attendance') {
    openCustomSheet({
      title: titles[toolId],
      subtitle: 'Tap any player to record +1 session',
      bodyHtml: `
        <div class="rdmApkGrid2">
          ${(state.players || []).map(p => `<button type="button" class="rdmApkTile" data-att="${escHtml(p.id)}"><strong>${escHtml(p.name)}</strong><span>${+s.attendance[p.id] || 0} sessions · +1</span></button>`).join('')}
        </div>
      `,
      onReady: (overlay, close) => {
        overlay.querySelectorAll('[data-att]').forEach(b => b.onclick = () => {
          s.attendance[b.dataset.att] = (+s.attendance[b.dataset.att] || 0) + 1;
          saveStore(s); close(); openApkToolSheet('attendance');
        });
      }
    });
    return;
  }

  if (toolId === 'kits') {
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `
        <div class="rdmApkList">
          ${(state.players || []).map(p => {
            const k = s.kits[p.id] || { size: 'M / L', status: 'Issued' };
            return `<div class="rdmApkRow"><div><strong>${escHtml(p.name)} ${p.jersey ? '#' + escHtml(p.jersey) : ''}</strong><small>Size: ${escHtml(k.size)} · ${escHtml(k.status)}</small></div><button type="button" class="btnSecondary btnSm" data-kedit="${escHtml(p.id)}">Edit</button></div>`;
          }).join('')}
        </div>
      `,
      onReady: (overlay, close) => {
        overlay.querySelectorAll('[data-kedit]').forEach(b => b.onclick = () => {
          const pid = b.dataset.kedit;
          const cur = s.kits[pid] || { size: 'M', status: 'Issued' };
          close();
          openFormSheet({
            title: `Kit · ${pid}`,
            fields: [
              { name: 'size', label: 'Jersey Size (S/M/L/XL)', type: 'text', value: cur.size },
              { name: 'status', label: 'Status (Issued / Pending)', type: 'text', value: cur.status }
            ],
            onSubmit: async d => {
              s.kits[pid] = { size: d.size || 'M', status: d.status || 'Issued' };
              saveStore(s); openApkToolSheet('kits');
            }
          });
        });
      }
    });
    return;
  }

  if (toolId === 'scouting') {
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `
        <div class="rdmApkStack">
          <div class="rdmApkList">
            ${s.scouting.map((x, i) => `<div class="rdmApkRow"><div><strong>${escHtml(x.team)}</strong><small>Danger: ${escHtml(x.danger)} · Plan: ${escHtml(x.plan)}</small></div><button type="button" class="btnGhost btnSm" data-sdel="${i}">×</button></div>`).join('')}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddScoutBtn">+ Add Scouting Note</button>
        </div>
      `,
      onReady: (overlay, close) => {
        overlay.querySelectorAll('[data-sdel]').forEach(b => b.onclick = () => {
          s.scouting.splice(+b.dataset.sdel, 1); saveStore(s); close(); openApkToolSheet('scouting');
        });
        overlay.querySelector('#rdmApkAddScoutBtn').onclick = () => {
          close();
          openFormSheet({
            title: 'Opponent Scouting Note',
            fields: [
              { name: 'team', label: 'Opponent Team', type: 'text', required: true },
              { name: 'danger', label: 'Key Danger Player', type: 'text' },
              { name: 'plan', label: 'Winning Plan', type: 'text' }
            ],
            onSubmit: async d => {
              s.scouting.unshift({ team: d.team || 'Opponent', danger: d.danger || '—', plan: d.plan || '—' });
              saveStore(s); openApkToolSheet('scouting');
            }
          });
        };
      }
    });
    return;
  }

  if (toolId === 'gear') {
    const totalPcs = s.gear.reduce((a, g) => a + (+g.qty || 0), 0);
    const lowCount = s.gear.filter(g => (+g.qty || 0) <= 1 || /low/i.test(g.cond || '')).length;
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `
        <div class="rdmApkStack">
          <div class="rdmApkStat3">
            <div><span>Items</span><strong>${s.gear.length}</strong></div>
            <div><span>Total Qty</span><strong>${totalPcs}</strong></div>
            <div><span>Low Stock</span><strong>${lowCount}</strong></div>
          </div>
          <div class="rdmApkList">
            ${s.gear.map((g, i) => `
              <div class="rdmApkRow">
                <div><strong>${escHtml(g.item)}</strong><small>${escHtml(g.cond || 'Good')}</small></div>
                <div class="rdmQtyStep">
                  <button type="button" class="btnGhost btnSm" data-gdec="${i}" aria-label="Decrease">−</button>
                  <strong>${+g.qty || 0}</strong>
                  <button type="button" class="btnGhost btnSm" data-ginc="${i}" aria-label="Increase">+</button>
                </div>
                <button type="button" class="btnGhost btnSm" data-gdel="${i}" aria-label="Remove">×</button>
              </div>
            `).join('')}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddGearBtn">+ Add Gear Item</button>
        </div>
      `,
      onReady: (overlay, close) => {
        overlay.querySelectorAll('[data-gdec]').forEach(b => b.onclick = () => { const i = +b.dataset.gdec; s.gear[i].qty = Math.max(0, (+s.gear[i].qty || 0) - 1); saveStore(s); close(); openApkToolSheet('gear'); });
        overlay.querySelectorAll('[data-ginc]').forEach(b => b.onclick = () => { const i = +b.dataset.ginc; s.gear[i].qty = (+s.gear[i].qty || 0) + 1; saveStore(s); close(); openApkToolSheet('gear'); });
        overlay.querySelectorAll('[data-gdel]').forEach(b => b.onclick = () => { s.gear.splice(+b.dataset.gdel, 1); saveStore(s); close(); openApkToolSheet('gear'); });
        overlay.querySelector('#rdmApkAddGearBtn').onclick = () => {
          close();
          openFormSheet({
            title: 'Add Team Gear',
            fields: [
              { name: 'item', label: 'Equipment Name', type: 'text', required: true },
              { name: 'qty', label: 'Quantity', type: 'number', value: '1', required: true },
              { name: 'cond', label: 'Condition (Good / Low Stock)', type: 'text', value: 'Good' }
            ],
            onSubmit: async d => {
              s.gear.unshift({ item: d.item || 'Equipment', qty: Math.max(0, +d.qty || 1), cond: d.cond || 'Good' });
              saveStore(s); openApkToolSheet('gear');
            }
          });
        };
      }
    });
    return;
  }

  if (toolId === 'fines') {
    const fineTot = s.fines.filter(x => x.kind !== 'AWARD').reduce((a, b) => a + (+b.amt || 0), 0);
    const awardTot = s.fines.filter(x => x.kind === 'AWARD').reduce((a, b) => a + (+b.amt || 0), 0);
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `
        <div class="rdmApkStack">
          <div class="rdmApkStat3">
            <div><span>Fines</span><strong>₹${fineTot}</strong></div>
            <div><span>Awards</span><strong>₹${awardTot}</strong></div>
            <div><span>Entries</span><strong>${s.fines.length}</strong></div>
          </div>
          <div class="rdmApkList">
            ${s.fines.map((x, i) => `<div class="rdmApkRow"><div><strong>${escHtml(x.player)}</strong><small>${escHtml(x.reason)} · ${escHtml(x.date)}</small></div><span class="${x.kind === 'AWARD' ? 'is-pos' : 'is-neg'}">${x.kind === 'AWARD' ? '★ ' : ''}₹${+x.amt || 0}</span><button type="button" class="btnGhost btnSm" data-fdel="${i}">×</button></div>`).join('')}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddFineBtn">+ Add Fine / Award</button>
        </div>
      `,
      onReady: (overlay, close) => {
        overlay.querySelectorAll('[data-fdel]').forEach(b => b.onclick = () => { s.fines.splice(+b.dataset.fdel, 1); saveStore(s); close(); openApkToolSheet('fines'); });
        overlay.querySelector('#rdmApkAddFineBtn').onclick = () => {
          close();
          openFormSheet({
            title: 'Fine or Award Entry',
            fields: [
              { name: 'player', label: 'Player Name', type: 'text', required: true },
              { name: 'reason', label: 'Reason', type: 'text' },
              { name: 'kind', label: 'Type (FINE or AWARD)', type: 'text', value: 'FINE' },
              { name: 'amt', label: 'Amount (₹)', type: 'number', value: '50', required: true }
            ],
            onSubmit: async d => {
              s.fines.unshift({ date: new Date().toISOString().slice(0, 10), player: d.player || 'Squad', reason: d.reason || 'Matchday note', kind: String(d.kind).toUpperCase() === 'AWARD' ? 'AWARD' : 'FINE', amt: +d.amt || 0 });
              saveStore(s); openApkToolSheet('fines');
            }
          });
        };
      }
    });
    return;
  }

  if (toolId === 'practice') {
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `
        <div class="rdmApkStack">
          <div class="rdmApkList">
            ${s.practice.map((p, i) => {
              const wa = `🏏 RDM Practice Session\n📅 ${p.date} · ${p.time}\n📍 ${p.venue}\n🎯 Focus: ${p.focus}\nAll players report on time!`;
              return `<div class="rdmApkRow"><div><strong>${escHtml(p.date)} · ${escHtml(p.time)}</strong><small>${escHtml(p.venue)} — ${escHtml(p.focus)}</small></div><button type="button" class="btnGhost btnSm" data-pwa="${encodeURIComponent(wa)}">WA</button><button type="button" class="btnGhost btnSm" data-pdel="${i}">×</button></div>`;
            }).join('')}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddPracBtn">+ Add Practice Session</button>
        </div>
      `,
      onReady: (overlay, close) => {
        overlay.querySelectorAll('[data-pwa]').forEach(b => b.onclick = () => openExternalUrl(`https://wa.me/?text=${b.dataset.pwa}`));
        overlay.querySelectorAll('[data-pdel]').forEach(b => b.onclick = () => { s.practice.splice(+b.dataset.pdel, 1); saveStore(s); close(); openApkToolSheet('practice'); });
        overlay.querySelector('#rdmApkAddPracBtn').onclick = () => {
          close();
          openFormSheet({
            title: 'Add Practice Session',
            fields: [
              { name: 'date', label: 'Day / Date', type: 'text', value: 'Sunday', required: true },
              { name: 'time', label: 'Time', type: 'text', value: '6:30 AM', required: true },
              { name: 'venue', label: 'Ground', type: 'text', value: 'Mahuawan Ground' },
              { name: 'focus', label: 'Drill / Focus', type: 'text', value: 'Batting nets & catching' }
            ],
            onSubmit: async d => {
              s.practice.unshift({ date: d.date || 'TBA', time: d.time || '6:30 AM', venue: d.venue || 'Mahuawan Ground', focus: d.focus || 'Match prep' });
              saveStore(s); openApkToolSheet('practice');
            }
          });
        };
      }
    });
    return;
  }

  if (toolId === 'checklist') {
    const done = s.checklist.filter(x => x.done).length;
    const tot = s.checklist.length || 1;
    const pct = Math.round((done / tot) * 100);
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `
        <div class="rdmApkStack">
          <div class="rdmCheckMeta"><strong>${done} of ${s.checklist.length} ready</strong><span>${pct}%</span></div>
          <div class="rdmCheckBar"><span style="width:${pct}%"></span></div>
          <div class="rdmApkList">
            ${s.checklist.map((x, i) => `
              <div class="rdmApkRow rdmCheckRow${x.done ? ' is-done' : ''}">
                <button type="button" class="rdmCheckToggle" data-ctog="${i}">${x.done ? '✓' : ''}</button>
                <div data-ctog="${i}" style="cursor:pointer;flex:1"><strong>${escHtml(x.text)}</strong></div>
                <button type="button" class="btnGhost btnSm" data-cdel="${i}">×</button>
              </div>
            `).join('')}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button type="button" class="btnPrimary btnSm" id="rdmApkAddCheckBtn">+ Add Task</button>
            <button type="button" class="btnSecondary btnSm" id="rdmApkResetCheckBtn">Reset All</button>
          </div>
        </div>
      `,
      onReady: (overlay, close) => {
        overlay.querySelectorAll('[data-ctog]').forEach(el => el.onclick = () => { const i = +el.dataset.ctog; s.checklist[i].done = !s.checklist[i].done; saveStore(s); close(); openApkToolSheet('checklist'); });
        overlay.querySelectorAll('[data-cdel]').forEach(b => b.onclick = () => { s.checklist.splice(+b.dataset.cdel, 1); saveStore(s); close(); openApkToolSheet('checklist'); });
        overlay.querySelector('#rdmApkResetCheckBtn').onclick = () => { s.checklist.forEach(x => { x.done = false; }); saveStore(s); close(); openApkToolSheet('checklist'); };
        overlay.querySelector('#rdmApkAddCheckBtn').onclick = () => {
          close();
          openFormSheet({
            title: 'Add Checklist Task',
            fields: [{ name: 'text', label: 'Task / Gear Check', type: 'text', required: true }],
            onSubmit: async d => { if (d.text) { s.checklist.push({ text: d.text, done: false }); saveStore(s); } openApkToolSheet('checklist'); }
          });
        };
      }
    });
    return;
  }

  if (toolId === 'grounds') {
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `
        <div class="rdmApkStack">
          <div class="rdmApkList">
            ${s.grounds.map((g, i) => `
              <div class="rdmApkRow">
                <div><strong>${escHtml(g.name)}</strong><small>${escHtml(g.pitch)}${g.note ? ' · ' + escHtml(g.note) : ''}</small></div>
                ${g.phone ? `<button type="button" class="btnGhost btnSm" data-gurl="tel:${escHtml(g.phone)}">Call</button>` : `<button type="button" class="btnGhost btnSm" data-gurl="https://maps.google.com/?q=${encodeURIComponent(g.name)}">Map</button>`}
                <button type="button" class="btnGhost btnSm" data-grdel="${i}">×</button>
              </div>
            `).join('')}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddGroundBtn">+ Add Ground / Contact</button>
        </div>
      `,
      onReady: (overlay, close) => {
        overlay.querySelectorAll('[data-gurl]').forEach(b => b.onclick = () => openExternalUrl(b.dataset.gurl));
        overlay.querySelectorAll('[data-grdel]').forEach(b => b.onclick = () => { s.grounds.splice(+b.dataset.grdel, 1); saveStore(s); close(); openApkToolSheet('grounds'); });
        overlay.querySelector('#rdmApkAddGroundBtn').onclick = () => {
          close();
          openFormSheet({
            title: 'Add Ground / Contact',
            fields: [
              { name: 'name', label: 'Ground or Contact Name', type: 'text', required: true },
              { name: 'pitch', label: 'Pitch / Role', type: 'text', value: 'Tennis mat' },
              { name: 'phone', label: 'Phone (optional)', type: 'text' },
              { name: 'note', label: 'Quick Note', type: 'text' }
            ],
            onSubmit: async d => {
              s.grounds.unshift({ name: d.name || 'Ground', pitch: d.pitch || '—', phone: d.phone || '', note: d.note || '' });
              saveStore(s); openApkToolSheet('grounds');
            }
          });
        };
      }
    });
    return;
  }

  if (toolId === 'reminder') {
    const toMathBoldItalic = str => String(str || '').replace(/[A-Za-z]/g, ch => {
      const c = ch.charCodeAt(0);
      return String.fromCodePoint(c >= 97 ? 0x1D482 + (c - 97) : 0x1D468 + (c - 65));
    });
    const mx = (state.matches || [])[0] || { opponent: 'Opponent XI', date: 'Sunday Morning', venue: 'Mahuawan Ground' };
    const opp = mx.opponent || 'Opponent XI';
    const dt = mx.date || 'Sunday Morning';
    const ven = mx.venue || 'Mahuawan Ground';
    const getMsg = () => uiState.remLang === 'HN'
      ? [
        '🏏✨ 𝑹𝑫𝑴 *मैच दिवस सूचना* ✨🏏',
        '',
        '👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏',
        '',
        '🏆 *मैच की जानकारी*',
        `🆚 *विपक्षी टीम :* ${opp}`,
        `📅 *तारीख :* ${dt}`,
        `📍 *मैदान :* ${ven}`,
        '',
        '⏰ *ज़रूरी सूचना*',
        '📢 *_सभी खिलाड़ी टॉस से 30 मिनट पहले मैदान पर पहुँचें।_*',
        '',
        '🤲 _इंशाअल्लाह, मुलाकात मैदान पर होगी!_',
        '',
        '🔥 *एक टीम · एक सपना · एक दबदबा* 👑🏏'
      ].join('\n')
      : uiState.remLang === 'EN'
        ? [
          '🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉𝒅𝒂𝒚 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓 ✨🏏',
          '',
          '👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏',
          '',
          '🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔',
          `🆚 𝑶𝒑𝒑𝒐𝒏𝒆𝒏𝒕 : ${toMathBoldItalic(opp)}`,
          `📅 𝑫𝒂𝒕𝒆 : ${toMathBoldItalic(dt)}`,
          `📍 𝑽𝒆𝒏𝒖𝒆 : ${toMathBoldItalic(ven)}`,
          '',
          '⏰ 𝑰𝒎𝒑𝒐𝒓𝒕𝒂𝒏𝒕 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓',
          '📢 𝑷𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒐𝒓𝒕 30 𝒎𝒊𝒏𝒖𝒕𝒆𝒔 𝒃𝒆𝒇𝒐𝒓𝒆 𝒕𝒐𝒔𝒔.',
          '',
          '🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒔𝒆𝒆 𝒚𝒐𝒖 𝒂𝒍𝒍 𝒐𝒏 𝒎𝒂𝒕𝒄𝒉𝒅𝒂𝒚!',
          '',
          '🔥 𝑶𝒏𝒆 𝑻𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒓𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒊𝒐𝒏 👑🏏'
        ].join('\n')
        : [
          '🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓 ✨🏏',
          '',
          '👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏',
          '',
          '🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔',
          `🆚 𝑶𝒑𝒑𝒐𝒏𝒆𝒏𝒕 : ${toMathBoldItalic(opp)}`,
          `📅 𝑫𝒂𝒕𝒆 : ${toMathBoldItalic(dt)}`,
          `📍 𝑽𝒆𝒏𝒖𝒆 : ${toMathBoldItalic(ven)}`,
          '',
          '⏰ 𝑰𝒎𝒑𝒐𝒓𝒕𝒂𝒏𝒕 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓',
          '⚡ 𝑻𝒐𝒔𝒔 𝒔𝒆 30 𝒎𝒊𝒏𝒖𝒕𝒆 𝒑𝒆𝒉𝒍𝒆 𝒈𝒓𝒐𝒖𝒏𝒅 𝒑𝒂𝒓 𝒛𝒂𝒓𝒐𝒐𝒓 𝒑𝒂𝒉𝒖𝒏𝒄𝒉𝒆𝒏!',
          '',
          "🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒍𝒆𝒕'𝒔 𝒎𝒂𝒌𝒆 𝒊𝒕 𝒂 𝒈𝒓𝒆𝒂𝒕 𝒎𝒂𝒕𝒄𝒉!",
          '',
          '🔥 𝑶𝒏𝒆 𝑻𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒓𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒊𝒐𝒏 👑🏏'
        ].join('\n');
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `
        <div class="rdmApkStack">
          <div class="rdmApkSeg">
            <button type="button" class="${uiState.remLang === 'HI' ? 'is-on' : ''}" data-rl="HI">Hinglish</button>
            <button type="button" class="${uiState.remLang === 'EN' ? 'is-on' : ''}" data-rl="EN">English</button>
            <button type="button" class="${uiState.remLang === 'HN' ? 'is-on' : ''}" data-rl="HN">Hindi</button>
          </div>
          <pre class="rdmApkPre${uiState.remLang === 'HN' ? ' is-hindi' : ''}" id="rdmApkRemPre">${escHtml(getMsg())}</pre>
          <div class="rdmApkBtnRow">
            <button type="button" class="btnPrimary btnSm" id="rdmApkRemWaBtn">Share on WhatsApp</button>
            <button type="button" class="btnSecondary btnSm" id="rdmApkRemCopyBtn">Copy Text</button>
          </div>
        </div>
      `,
      onReady: overlay => {
        overlay.querySelectorAll('[data-rl]').forEach(b => b.onclick = () => {
          uiState.remLang = b.dataset.rl;
          overlay.querySelectorAll('[data-rl]').forEach(x => x.classList.toggle('is-on', x.dataset.rl === uiState.remLang));
          const pre = overlay.querySelector('#rdmApkRemPre');
          pre.textContent = getMsg();
          pre.classList.toggle('is-hindi', uiState.remLang === 'HN');
        });
        overlay.querySelector('#rdmApkRemWaBtn').onclick = () => openExternalUrl(`https://wa.me/?text=${encodeURIComponent(getMsg())}`);
        overlay.querySelector('#rdmApkRemCopyBtn').onclick = () => { navigator.clipboard?.writeText(getMsg()); showToast('Copied for WhatsApp!'); };
      }
    });
  }
}

// ---------- UI SNIPPET RENDERERS ----------
export function renderApkDrawerQuickSection() {
  const icons = {
    calc: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="16" x2="16" y2="16"/></svg>',
    poster: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
    compare: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    challenge: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    alerts: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    maps: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
  };

  const pCount = Array.isArray(state.players) ? state.players.length : 0;
  const mCount = Array.isArray(state.matches) ? state.matches.length : 0;
  const tCount = Array.isArray(state.honours) ? state.honours.length : (Array.isArray(state.achievements) ? state.achievements.length : 0);

  const snapHtml = (pCount > 0 || mCount > 0 || tCount > 0) ? `
    <div class="rdmDrawerSnap" aria-label="Team snapshot">
      <div class="rdmDrawerSnapCell"><strong>${pCount}</strong><span>Players</span></div>
      <div class="rdmDrawerSnapCell"><strong>${mCount}</strong><span>Matches</span></div>
      <div class="rdmDrawerSnapCell"><strong>${tCount}</strong><span>Trophies</span></div>
    </div>
  ` : '';

  const toolRow = (id, lbl, sub, tone) =>
    `<button type="button" class="drawerNavBtn rdmApkDrawerRichBtn is-${tone}" data-apk-tool="${id}"><span class="drawerNavLeft"><span class="rdmDrawerTile" aria-hidden="true">${icons[id] || icons.star}</span><span class="rdmDrawerCopy"><strong>${escHtml(lbl)}</strong><small>${escHtml(sub)}</small></span></span><span class="rdmDrawerRowChev" aria-hidden="true">›</span></button>`;

  const utilRow = (id, lbl, sub, tone) =>
    `<button type="button" class="drawerNavBtn rdmApkDrawerRichBtn is-${tone}" data-apk-drawer-util="${id}"><span class="drawerNavLeft"><span class="rdmDrawerTile" aria-hidden="true">${icons[id] || icons.star}</span><span class="rdmDrawerCopy"><strong>${escHtml(lbl)}</strong><small>${escHtml(sub)}</small></span></span><span class="rdmDrawerRowChev" aria-hidden="true">›</span></button>`;

  return `
    ${snapHtml}
    <div class="drawerGroup rdmApkDrawerGroup">
      <div class="drawerGroupLabel">Matchday Tools</div>
      ${toolRow('calc', 'RRR Calculator', 'Target & required chase rate', 'blue')}
      ${toolRow('poster', 'Match Poster PNG', 'HD 1080×1350 share card', 'violet')}
      ${utilRow('compare', 'Compare Players', 'Side-by-side team stats', 'amber')}
      ${toolRow('challenge', 'Challenge RDM', 'Book a friendly fixture', 'green')}
    </div>
    <div class="drawerGroup rdmApkDrawerGroup">
      <div class="drawerGroupLabel">Useful Shortcuts</div>
      ${utilRow('search', 'Search Team', 'Find players, matches & stats', 'indigo')}
      ${utilRow('alerts', 'Team Alerts', 'Notices & matchday updates', 'rose')}
      ${utilRow('share', 'Share Team Link', 'Send official app & site link', 'teal')}
      ${utilRow('whatsapp', 'WhatsApp Captain', 'Direct match booking chat', 'green')}
      ${utilRow('maps', 'Home Ground Maps', 'Mahuawan, Gopalganj', 'sky')}
    </div>
  `;
}

export function renderApkMatchToolsBar() {
  return `
    <div class="rdmApkToolsBar">
      <span class="rdmApkToolsLbl">Match Utilities</span>
      <div class="rdmApkToolsBtns">
        <button type="button" class="btnSecondary btnSm" data-apk-tool="calc">RRR Calculator</button>
        <button type="button" class="btnSecondary btnSm" data-apk-tool="poster">Match Poster PNG</button>
      </div>
    </div>
  `;
}

export function renderApkAdminOpsCard() {
  if (!isVerifiedAdmin()) return '';
  const s = getData();
  const inc = s.ledger.filter(x => x.type === 'IN').reduce((a, b) => a + (+b.amt || 0), 0);
  const out = s.ledger.filter(x => x.type === 'OUT').reduce((a, b) => a + (+b.amt || 0), 0);
  const bal = inc - out;
  const totalAtt = Object.values(s.attendance || {}).reduce((a, b) => a + (+b || 0), 0);
  const pendingKits = (state.players || []).filter(p => /pend/i.test((s.kits[p.id] || {}).status || '')).length;
  const totalGear = s.gear.reduce((a, g) => a + (+g.qty || 0), 0);
  const fineSum = s.fines.filter(x => x.kind !== 'AWARD').reduce((a, b) => a + (+b.amt || 0), 0);
  const checkDone = s.checklist.filter(x => x.done).length;
  const checkTot = s.checklist.length;
  const balLabel = `${bal < 0 ? '-' : ''}₹${Math.abs(bal)}`;
  const balShort = `${bal < 0 ? '-' : ''}₹${Math.abs(bal) >= 1000 ? (Math.abs(bal) / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : Math.abs(bal)}`;

  return `
    <div class="surfaceCard rdmApkOpsCard">
      <div class="rdmApkOpsHead">
        <div class="rdmOpsHeadMain">
          <div class="rdmOpsCrest" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <div class="rdmOpsHeadText">
            <span class="sectionKicker">Admin Only · 10 Live Tools</span>
            <h3 class="sectionTitle is-sub">Team Operations Desk</h3>
            <small class="rdmOpsHeadSub">Finance, gear, matchday prep &amp; captain controls</small>
          </div>
        </div>
        <div class="rdmOpsStatsStrip">
          <div class="rdmOpsStat is-green"><span>Balance</span><strong>${balShort}</strong></div>
          <div class="rdmOpsStat is-blue"><span>Sessions</span><strong>${totalAtt}</strong></div>
          <div class="rdmOpsStat is-violet"><span>Gear Pcs</span><strong>${totalGear}</strong></div>
          <div class="rdmOpsStat is-amber"><span>Ready</span><strong>${checkDone}/${checkTot}</strong></div>
        </div>
      </div>
      <div class="rdmOpsGroupLabel"><span>Finance &amp; Logistics</span><small>5 tools</small></div>
      <div class="rdmApkOpsGrid">
        <button type="button" data-apk-tool="ledger">
          <span class="rdmOpsIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></span>
          <span class="rdmOpsText"><strong>Fee Ledger</strong><small>Income &amp; match expenses</small></span>
          <span class="rdmOpsBadge">${balLabel}</span>
        </button>
        <button type="button" data-apk-tool="attendance">
          <span class="rdmOpsIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></span>
          <span class="rdmOpsText"><strong>Attendance</strong><small>Practice &amp; matchday count</small></span>
          <span class="rdmOpsBadge">${totalAtt}</span>
        </button>
        <button type="button" data-apk-tool="kits">
          <span class="rdmOpsIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg></span>
          <span class="rdmOpsText"><strong>Kit Sizes</strong><small>Jersey inventory &amp; status</small></span>
          <span class="rdmOpsBadge">${pendingKits ? pendingKits + ' due' : (state.players || []).length}</span>
        </button>
        <button type="button" data-apk-tool="gear">
          <span class="rdmOpsIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></span>
          <span class="rdmOpsText"><strong>Gear Inventory</strong><small>Bats, balls, stumps &amp; tape</small></span>
          <span class="rdmOpsBadge">${totalGear} pcs</span>
        </button>
        <button type="button" data-apk-tool="fines">
          <span class="rdmOpsIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg></span>
          <span class="rdmOpsText"><strong>Fines &amp; Awards</strong><small>Late fines &amp; match bonuses</small></span>
          <span class="rdmOpsBadge">₹${fineSum}</span>
        </button>
      </div>
      <div class="rdmOpsGroupLabel is-match"><span>Matchday &amp; Comms</span><small>5 tools</small></div>
      <div class="rdmApkOpsGrid">
        <button type="button" data-apk-tool="scouting">
          <span class="rdmOpsIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg></span>
          <span class="rdmOpsText"><strong>Scouting Notes</strong><small>Private opponent strategy</small></span>
          <span class="rdmOpsBadge">${s.scouting.length}</span>
        </button>
        <button type="button" data-apk-tool="practice">
          <span class="rdmOpsIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
          <span class="rdmOpsText"><strong>Practice Schedule</strong><small>Nets, drills &amp; WhatsApp alert</small></span>
          <span class="rdmOpsBadge">${s.practice.length}</span>
        </button>
        <button type="button" data-apk-tool="checklist">
          <span class="rdmOpsIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><polyline points="3 6 4 7 6 5"/><polyline points="3 12 4 13 6 11"/><polyline points="3 18 4 19 6 17"/></svg></span>
          <span class="rdmOpsText"><strong>Matchday Checklist</strong><small>Kit, toss &amp; pre-match checks</small></span>
          <span class="rdmOpsBadge">${checkDone}/${checkTot}</span>
        </button>
        <button type="button" data-apk-tool="grounds">
          <span class="rdmOpsIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
          <span class="rdmOpsText"><strong>Grounds &amp; Contacts</strong><small>Venues, pitch notes &amp; maps</small></span>
          <span class="rdmOpsBadge">${s.grounds.length}</span>
        </button>
        <button type="button" data-apk-tool="reminder">
          <span class="rdmOpsIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>
          <span class="rdmOpsText"><strong>WA Reminder</strong><small>Hinglish / English / Hindi</small></span>
          <span class="rdmOpsBadge">Live</span>
        </button>
      </div>
    </div>
  `;
}

export function renderApkChallengeContactCard() {
  return `
    <div class="surfaceCard" style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
      <div>
        <span class="sectionKicker">Friendly Fixtures</span>
        <strong style="display:block;font-size:0.96rem;">Challenge Rehan Dominators</strong>
        <span style="font-size:0.78rem;color:var(--ink-muted);">Send a styled WhatsApp match challenge straight to Captain Rehan.</span>
      </div>
      <button type="button" class="btnPrimary btnSm" data-apk-tool="challenge">Challenge RDM</button>
    </div>
  `;
}

export function renderApkProfileExtras({ player, stat }) {
  if (!player) return '';
  const st = pStat(player.id);
  const vals = st.last5 ? st.last5.split(/[\s,|/]+/).map(x => parseInt(x, 10) || 0).slice(-5) : [];
  const mx = vals.length ? Math.max(...vals, 10) : 10;
  const badges = [];
  if (/captain/i.test(player.role || '') && !/vice/i.test(player.role || '')) badges.push('Skipper');
  if ((stat?.runs || st.runs) >= 50) badges.push('50+ Runs Club');
  if ((stat?.wickets || st.wkts) >= 5) badges.push('5+ Wkts Haul');
  if ((stat?.economy || st.econ) > 0 && (stat?.economy || st.econ) < 6) badges.push('Economy < 6');

  const nameKey = String(player.name || '').toLowerCase();
  const photos = (state.gallery || []).filter(g => String(g.caption || '').toLowerCase().includes(nameKey));

  return `
    ${badges.length ? `<div class="rdmMilestonesStrip" style="margin-top:8px;">${badges.map(b => `<span class="rdmMilestoneTag is-gold">${escHtml(b)}</span>`).join('')}</div>` : ''}
    ${vals.length ? `
      <section class="surfaceCard rdmApkMiniChartCard">
        <span class="sectionKicker">Form Trend</span>
        <div class="rdmApkMiniBars">${vals.map(v => `<div class="rdmApkMiniCol"><div class="rdmApkMiniFill" style="height:${Math.max(12, Math.round((v / mx) * 100))}%"></div><small>${v}</small></div>`).join('')}</div>
      </section>
    ` : ''}
    ${photos.length ? `
      <section class="surfaceCard">
        <span class="sectionKicker">Gallery</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:8px;">Match Photos (${photos.length})</h2>
        <div class="rdmApkPhotoStrip">${photos.slice(0, 6).map(g => `<img src="${escHtml(g.image)}" alt="${escHtml(g.caption || player.name)}" data-apk-zoom="${escHtml(g.image)}">`).join('')}</div>
      </section>
    ` : ''}
  `;
}

export function renderApkSubtleMatchMeta(match) {
  if (!match) return '';
  const meta = match.toss ? `Toss: ${match.toss}` : (match.venue || 'Official Match');
  const fow = match.fow ? ` · FoW: ${match.fow}` : '';
  const shareTxt = [
    '━━━━━━━━━━━━━━━━━━━━',
    '🏏✨ *𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑼𝒑𝒅𝒂𝒕𝒆* ✨🏏',
    '━━━━━━━━━━━━━━━━━━━━',
    '',
    `👑 *RDM* : ${match.ourScore || '—'}`,
    `🆚 *${match.opponent || 'Opponent'}* : ${match.oppScore || '—'}`,
    '',
    `🏆 *${match.result || match.date || 'Official Match'}*`,
    match.venue ? `📍 ${match.venue}` : '',
    '',
    '🌐 rehandominatorsmahuawan.github.io',
    '━━━━━━━━━━━━━━━━━━━━'
  ].filter(Boolean).join('\n');
  const mid = escHtml(match._docId || match.id || '');
  return `
    <div class="rdmApkSubtleMatch">
      <span>${escHtml(meta + fow)}</span>
      <div class="rdmApkSubtleBtns">
        <button type="button" class="btnGhost btnSm" data-apk-share-match="${encodeURIComponent(shareTxt)}">Share</button>
        <button type="button" class="btnGhost btnSm" data-apk-poster-match="${mid}">Poster</button>
      </div>
    </div>
  `;
}

export function editOwnKitSize(player, onDone) {
  if (!player?.id) return;
  const s = getData();
  const cur = s.kits?.[player.id] || { size: 'M / L', status: 'Issued' };
  openFormSheet({
    title: 'My Jersey Size',
    subtitle: 'Attendance and Kit Status are managed by Admin only.',
    fields: [
      { name: 'size', label: 'Jersey Size (S / M / L / XL / XXL)', type: 'text', value: cur.size || 'M / L', required: true }
    ],
    onSubmit: async d => {
      s.kits = s.kits || {};
      s.kits[player.id] = { size: (d.size || cur.size || 'M / L').trim(), status: cur.status || 'Issued' };
      saveStore(s);
      showToast('Jersey size updated');
      onDone?.();
    }
  });
}

export function renderApkPlayerSelfCard(player) {
  if (!player) return '';
  const s = getData();
  const sessions = Number(s.attendance?.[player.id] || 0);
  const kit = s.kits?.[player.id] || { size: 'M / L', status: 'Issued' };
  return `
    <section class="surfaceCard">
      <div class="rdmApkSelfHead">
        <div>
          <span class="sectionKicker">My Team Details</span>
          <h2 class="sectionTitle is-sub">Attendance &amp; Kit Info</h2>
        </div>
        <button type="button" class="btnSecondary btnSm" id="btnPortalEditKitSize">Edit Size</button>
      </div>
      <div class="rdmApkSelfGrid">
        <div class="rdmApkSelfItem"><span>Attendance</span><strong>${sessions} Sessions</strong></div>
        <div class="rdmApkSelfItem"><span>Jersey Size</span><strong>${escHtml(kit.size || 'M / L')}</strong></div>
        <div class="rdmApkSelfItem"><span>Kit Status</span><strong>${escHtml(kit.status || 'Issued')}</strong></div>
      </div>
      <p class="rdmApkSelfNote">Attendance and Kit Status are view-only and updated by Admin in the Admin Portal.</p>
      <button type="button" class="btnSecondary btnSm btnFull" style="margin-top:10px;" data-apk-wallet-pass="${escHtml(player.id)}">Download Wallet ID Pass PNG</button>
    </section>
  `;
}

export function bindApkAppleSuite({ root, navigateTo, openPlayerDetail, closeDrawer }) {
  if (!root) return;
  root.querySelector('#btnOpenSpotlight')?.addEventListener('click', () => openApkSpotlight({ navigateTo, openPlayerDetail }));
  root.querySelectorAll('[data-apk-tool]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeDrawer?.();
      openApkToolSheet(btn.dataset.apkTool);
    });
  });
  root.querySelectorAll('[data-apk-wallet-pass]').forEach(btn => {
    btn.addEventListener('click', () => downloadAppleWalletPlayerCard(btn.dataset.apkWalletPass));
  });
  root.querySelectorAll('[data-apk-share-match]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openExternalUrl(`https://wa.me/?text=${btn.dataset.apkShareMatch}`);
    });
  });
  root.querySelectorAll('[data-apk-poster-match]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = btn.dataset.apkPosterMatch;
      const m = (state.matches || []).find(x => String(x._docId || x.id || '') === id) || (state.matches || [])[0];
      downloadAppleSportsPoster(m);
    });
  });
  root.querySelectorAll('[data-apk-zoom]').forEach(img => {
    img.addEventListener('click', () => openLightbox(img.dataset.apkZoom, img.alt || 'Photo'));
  });
}

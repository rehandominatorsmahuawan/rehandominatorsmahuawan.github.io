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

const STORE_KEY = 'RDM_APPLE_SUITE_V1';
const ADMIN_ONLY_TOOLS = new Set(['ledger', 'attendance', 'kits', 'scouting', 'reminder']);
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
    scouting: [
      { team: 'Mahuawan Lions XI', danger: 'Aggressive powerplay openers', plan: 'Hard length early, yorkers at death' }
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

// ---------- #9 APPLE WALLET DIGITAL PLAYER ID CARD PNG (WITH QR) ----------
export function downloadAppleWalletPlayerCard(playerId) {
  const p = (state.players || []).find(x => x.id === playerId) || (state.players || [])[0];
  if (!p) return;
  const st = pStat(p.id);
  const code = PLAYER_CODES[p.id] || p.id;
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 680;
  const ctx = c.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 1080, 680);
  bg.addColorStop(0, '#09090d');
  bg.addColorStop(0.55, '#141522');
  bg.addColorStop(1, '#0b0d14');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 680);

  const glow = ctx.createRadialGradient(900, 110, 10, 900, 110, 460);
  glow.addColorStop(0, 'rgba(99, 102, 241, 0.28)');
  glow.addColorStop(1, 'rgba(99, 102, 241, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1080, 680);

  roundRect(ctx, 28, 28, 1024, 624, 42);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const lineGrad = ctx.createLinearGradient(80, 0, 1000, 0);
  lineGrad.addColorStop(0, 'rgba(245, 200, 105, 0)');
  lineGrad.addColorStop(0.5, 'rgba(245, 200, 105, 0.72)');
  lineGrad.addColorStop(1, 'rgba(245, 200, 105, 0)');
  ctx.fillStyle = lineGrad;
  ctx.fillRect(140, 29, 800, 3);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
  ctx.font = '600 20px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText('OFFICIAL PLAYER PASS', 72, 86);
  ctx.fillStyle = '#f5c869';
  ctx.textAlign = 'right';
  ctx.font = '700 20px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText('REHAN DOMINATORS MAHUAWAN', 1008, 86);
  ctx.textAlign = 'left';

  ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
  ctx.fillRect(72, 112, 936, 1.5);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(166, 266, 86, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 50px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText(String(p.name || 'Player'), 288, 232);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.74)';
  ctx.font = '500 24px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText(String(p.role || 'Squad Player'), 288, 272);

  const drawChip = (x, y, text, tint, color) => {
    ctx.font = '600 18px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
    const w = ctx.measureText(text).width + 30;
    roundRect(ctx, x, y, w, 38, 19);
    ctx.fillStyle = tint;
    ctx.fill();
    ctx.fillStyle = color;
    ctx.fillText(text, x + 15, y + 25);
    return x + w + 10;
  };
  let cx = 288;
  cx = drawChip(cx, 294, `${p.id} · ${code}`, 'rgba(255,255,255,0.12)', '#f8fafc');
  if (p.jersey) drawChip(cx, 294, `Jersey #${p.jersey}`, 'rgba(245,200,105,0.18)', '#f5c869');

  const statItems = [
    ['MATCHES', st.matches],
    ['RUNS', st.runs],
    ['STRIKE RATE', st.sr || '—'],
    ['WICKETS', st.wkts]
  ];
  statItems.forEach(([lbl, val], i) => {
    const bx = 72 + i * 168;
    const by = 410;
    roundRect(ctx, bx, by, 154, 128, 22);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.56)';
    ctx.font = '600 15px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
    ctx.fillText(lbl, bx + 20, by + 40);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 40px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
    ctx.fillText(String(val), bx + 20, by + 98);
  });

  roundRect(ctx, 780, 296, 228, 256, 28);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  try {
    drawQrOnCanvas(ctx, `${CLUB_INFO.websiteUrl}#player=${encodeURIComponent(p.id)}`, 804, 314, 180, { fg: '#09090d', bg: '#ffffff', quietModules: 1 });
  } catch {}
  ctx.fillStyle = '#334155';
  ctx.textAlign = 'center';
  ctx.font = '700 15px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText('SCAN FOR LIVE STATS', 894, 528);
  ctx.textAlign = 'left';

  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.font = '500 18px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText('Mahuawan · Gopalganj, Bihar · rehandominatorsmahuawan.github.io', 72, 608);

  const finish = () => {
    triggerDownloadDataUrl(c.toDataURL('image/png'), `RDM-Pass-${p.id}.png`);
    showToast(`${p.name} Apple-style ID Card downloaded!`);
  };
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(166, 266, 82, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(img, 84, 184, 164, 164);
    ctx.restore();
    finish();
  };
  img.onerror = finish;
  img.src = resolvePlayerImage(p.image) || CLUB_INFO.logoPath;
}

// ---------- #3 APPLE SPORTS MATCH RESULT POSTER PNG (1080×1350) ----------
export function downloadAppleSportsPoster(match) {
  const m = match || (state.matches || [])[0] || { opponent: 'Opponent XI', ourScore: 'TBD', oppScore: 'TBD', venue: 'Mahuawan Ground', date: new Date().toISOString().slice(0, 10), result: 'Official Match Centre' };
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 1350;
  const ctx = c.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
  bg.addColorStop(0, '#07070b');
  bg.addColorStop(0.5, '#12131c');
  bg.addColorStop(1, '#09090d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1350);

  const aura = ctx.createRadialGradient(540, 260, 20, 540, 260, 540);
  aura.addColorStop(0, 'rgba(99, 102, 241, 0.25)');
  aura.addColorStop(1, 'rgba(99, 102, 241, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, 1080, 900);

  roundRect(ctx, 44, 44, 992, 1262, 48);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  ctx.stroke();

  roundRect(ctx, 370, 104, 340, 44, 22);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5c869';
  ctx.font = '700 20px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText('MATCHDAY SCORECARD', 540, 133);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 44px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText('REHAN DOMINATORS', 540, 396);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.font = '500 26px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText(`${m.venue || 'Mahuawan Ground, Gopalganj'} · ${m.date || ''}`, 540, 442);

  const card = (y, team, score, ov, accent) => {
    roundRect(ctx, 96, y, 888, 214, 34);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    roundRect(ctx, 126, y + 66, 8, 82, 4);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 36px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
    ctx.fillText(team, 158, y + 98);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.56)';
    ctx.font = '500 24px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
    ctx.fillText(ov ? `Overs ${ov}` : 'Official Innings', 158, y + 144);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 84px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
    ctx.fillText(score || '—', 944, y + 136);
  };
  card(520, 'RDM Mahuawan', m.ourScore || 'TBD', m.ourOvers || m.overs || '', '#818cf8');
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.44)';
  ctx.font = '700 26px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText('VS', 540, 790);
  card(836, m.opponent || 'Opponent XI', m.oppScore || 'TBD', m.oppOvers || '', '#38bdf8');

  roundRect(ctx, 140, 1112, 800, 78, 39);
  ctx.fillStyle = 'rgba(245, 200, 105, 0.14)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 200, 105, 0.42)';
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5c869';
  ctx.font = '700 28px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText(String(m.result || 'One Team · One Dream · One Domination').slice(0, 44), 540, 1161);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.46)';
  ctx.font = '500 22px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText('rehandominatorsmahuawan.github.io', 540, 1252);

  const finish = () => {
    triggerDownloadDataUrl(c.toDataURL('image/png'), 'RDM-Match-Poster.png');
    showToast('Apple-style Match Poster PNG downloaded!');
  };
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(540, 260, 74, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(img, 466, 186, 148, 148);
    ctx.restore();
    finish();
  };
  img.onerror = finish;
  img.src = state.brandLogo || CLUB_INFO.logoPath;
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
      ['xi', 'Playing XI', 'Matchday XI & availability', () => navigateTo({ screen: 'public', publicTab: 'xi' })],
      ['records', 'Records', 'Leaderboards & MVP rankings', () => navigateTo({ screen: 'subpage', morePage: 'records' })],
      ['tournaments', 'Tournaments', 'Campaigns & head-to-head', () => navigateTo({ screen: 'subpage', morePage: 'tournaments' })],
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
    scouting: 'Opponent Scouting Notes',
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
    const match = (state.matches || [])[0] || { opponent: 'Opponent XI', ourScore: 'TBD', oppScore: 'TBD', venue: 'Mahuawan Ground', date: new Date().toISOString().slice(0, 10) };
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `
        <div class="rdmApkStack rdmApkCenter">
          <div class="rdmApkPosterMock">
            <span>MATCHDAY SCORECARD</span>
            <strong>RDM ${escHtml(match.ourScore || 'TBD')} vs ${escHtml(match.opponent || 'Opponent')} ${escHtml(match.oppScore || 'TBD')}</strong>
            <small>${escHtml(match.venue || 'Mahuawan Ground')} · ${escHtml(match.date || '')}</small>
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkDlPosterBtn">Download Apple-Style Poster PNG</button>
          <small class="rdmApkMuted">1080×1350 dark obsidian card ready for WhatsApp Status &amp; Stories.</small>
        </div>
      `,
      onReady: overlay => {
        overlay.querySelector('#rdmApkDlPosterBtn').onclick = () => downloadAppleSportsPoster(match);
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
            '🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑪𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 ✨🏏',
            '',
            '🕌 𝑨𝒔𝒔𝒂𝒍𝒂𝒎𝒖 𝑨𝒍𝒂𝒊𝒌𝒖𝒎, 𝘾𝙖𝙥𝙩𝙖𝙞𝙣 𝙍𝙚𝙝𝙖𝙣! 👑',
            '🤝 𝑾𝒆 𝒂𝒓𝒆 𝒑𝒍𝒆𝒂𝒔𝒆𝒅 𝒕𝒐 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 𝒚𝒐𝒖𝒓 𝒕𝒆𝒂𝒎 𝒕𝒐 𝒂 𝒇𝒓𝒊𝒆𝒏𝒅𝒍𝒚 𝒄𝒓𝒊𝒄𝒌𝒆𝒕 𝒃𝒂𝒕𝒕𝒍𝒆!',
            '',
            '🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔',
            `🔹 𝑻𝒆𝒂𝒎 : ${toSansBoldItalic(team)}`,
            `📅 𝑫𝒂𝒕𝒆 : ${toSansBoldItalic(date)}`,
            `🏏 𝑭𝒐𝒓𝒎𝒂𝒕 : ${toSansBoldItalic(fmt)}`,
            `📍 𝑽𝒆𝒏𝒖𝒆 : ${toSansBoldItalic(ven)}`,
            '',
            '📢 𝘾𝙖𝙥𝙩𝙖𝙞𝙣, 𝙬𝙚 𝙖𝙬𝙖𝙞𝙩 𝙮𝙤𝙪𝙧 𝙧𝙚𝙨𝙥𝙤𝙣𝙨𝙚!',
            '✅ 𝑰𝒇 𝒚𝒐𝒖 𝒂𝒄𝒄𝒆𝒑𝒕 𝒕𝒉𝒊𝒔 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆, 𝒑𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒍𝒚:',
            '🔥 𝘾𝙝𝙖𝙡𝙡𝙚𝙣𝙜𝙚 𝘼𝙘𝙘𝙚𝙥𝙩𝙚𝙙! 🔥',
            '',
            '🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒎𝒂𝒚 𝒊𝒕 𝒃𝒆 𝒂 𝒘𝒐𝒏𝒅𝒆𝒓𝒇𝒖𝒍 𝒎𝒂𝒕𝒄𝒉 𝒇𝒊𝒍𝒍𝒆𝒅 𝒘𝒊𝒕𝒉 𝒓𝒆𝒔𝒑𝒆𝒄𝒕, 𝒇𝒂𝒊𝒓 𝒑𝒍𝒂𝒚 & 𝒔𝒑𝒐𝒓𝒕𝒔𝒎𝒂𝒏𝒔𝒉𝒊𝒑.',
            '🕌 𝑱𝒂𝒛𝒂𝒌𝑨𝒍𝒍𝒂𝒉𝒖 𝑲𝒉𝒂𝒊𝒓𝒂𝒏!',
            '🏏 𝑳𝒆𝒕 𝒕𝒉𝒆 𝒈𝒂𝒎𝒆 𝒃𝒆𝒈𝒊𝒏! 👑'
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

  if (toolId === 'reminder') {
    const mx = (state.matches || [])[0] || { opponent: 'Opponent XI', date: 'Sunday Morning', venue: 'Mahuawan Ground' };
    const getMsg = () => uiState.remLang === 'HI'
      ? `🏏 *REHAN DOMINATORS MAHUAWAN*\nMatch Reminder!\n🆚 ${mx.opponent}\n📅 ${mx.date || 'TBD'}\n📍 ${mx.venue || 'Mahuawan Ground'}\n⏰ Toss se 30 min pehle zaroor pahuche!\nOne Team · One Dream · One Domination`
      : `🏏 *REHAN DOMINATORS MAHUAWAN*\nMatchday Reminder!\n🆚 ${mx.opponent}\n📅 ${mx.date || 'TBD'}\n📍 ${mx.venue || 'Mahuawan Ground'}\n⏰ Report 30 minutes before toss.`;
    openCustomSheet({
      title: titles[toolId],
      bodyHtml: `
        <div class="rdmApkStack">
          <div class="rdmApkSeg">
            <button type="button" class="${uiState.remLang === 'HI' ? 'is-on' : ''}" data-rl="HI">Hinglish</button>
            <button type="button" class="${uiState.remLang === 'EN' ? 'is-on' : ''}" data-rl="EN">English</button>
          </div>
          <pre class="rdmApkPre" id="rdmApkRemPre">${escHtml(getMsg())}</pre>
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
          overlay.querySelector('#rdmApkRemPre').textContent = getMsg();
        });
        overlay.querySelector('#rdmApkRemWaBtn').onclick = () => openExternalUrl(`https://wa.me/?text=${encodeURIComponent(getMsg())}`);
        overlay.querySelector('#rdmApkRemCopyBtn').onclick = () => { navigator.clipboard?.writeText(getMsg()); showToast('Copied for WhatsApp!'); };
      }
    });
  }
}

// ---------- UI SNIPPET RENDERERS ----------
export function renderApkDrawerQuickSection() {
  const row = (id, lbl) => `<button type="button" class="drawerNavBtn" data-apk-tool="${id}"><span class="drawerNavLeft"><span>${escHtml(lbl)}</span></span><span aria-hidden="true">›</span></button>`;
  return `
    <div class="drawerGroupLabel" style="margin-top:12px;">Quick Tools</div>
    ${row('calc', 'RRR Calculator')}
    ${row('poster', 'Match Poster PNG')}
    ${row('challenge', 'Challenge RDM')}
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
  return `
    <div class="surfaceCard rdmApkOpsCard">
      <span class="sectionKicker">Admin Only</span>
      <h3 class="sectionTitle is-sub" style="margin-bottom:10px;">Team Operations Desk</h3>
      <div class="rdmApkOpsGrid">
        <button type="button" data-apk-tool="ledger"><strong>Fee Ledger</strong><small>Income &amp; expenses</small></button>
        <button type="button" data-apk-tool="attendance"><strong>Attendance</strong><small>Session counter</small></button>
        <button type="button" data-apk-tool="kits"><strong>Kit Sizes</strong><small>Jersey inventory</small></button>
        <button type="button" data-apk-tool="scouting"><strong>Scouting Notes</strong><small>Opponent plans</small></button>
        <button type="button" data-apk-tool="reminder"><strong>WA Reminder</strong><small>Matchday message</small></button>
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
  const shareTxt = `🏏 RDM Match Update\nRDM ${match.ourScore || 'TBD'} vs ${match.opponent || 'Opponent'} ${match.oppScore || 'TBD'}\n${match.result || match.date || ''}\nrehandominatorsmahuawan.github.io`;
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

import { escHtml } from '../data/roster.js';
import { drawQrOnCanvas } from '../utils/qr.js';

const suiteUi = {
  matchTab: 'commentary',
  commFilter: 'ALL',
  recordsTab: 'leaderboards',
  calYear: new Date().getFullYear(),
  calMonth: new Date().getMonth(),
  calSelected: ''
};

function parseScore(val) {
  const m = String(val || '').trim().match(/(\d+)(?:\s*\/\s*(\d+))?/);
  if (!m) return null;
  return { runs: Number(m[1]) || 0, wkts: m[2] !== undefined ? Number(m[2]) : null };
}

function classifyResult(m) {
  const r = String(m?.result || m?.matchResult || '').toLowerCase();
  const our = parseScore(m?.ourScore);
  const opp = parseScore(m?.oppScore);
  if (/\b(won|win|beat|victory|champion)\b/.test(r) && !/\b(lost|loss)\b/.test(r)) return 'W';
  if (/\b(lost|loss|defeat)\b/.test(r)) return 'L';
  if (/\b(tie|tied|draw|nr|no result|abandoned)\b/.test(r)) return 'T';
  if (our && opp && String(m?.ourScore || '').trim() && String(m?.oppScore || '').trim()) {
    if (our.runs > opp.runs) return 'W';
    if (our.runs < opp.runs) return 'L';
    return 'T';
  }
  return '';
}

function parseMatchDateIso(m) {
  const raw = String(m?.date || m?.matchDate || '').trim();
  if (!raw) return '';
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  const t = Date.parse(raw);
  if (!Number.isFinite(t)) return '';
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function ballCls(tok) {
  const t = String(tok || '').trim().toUpperCase();
  if (t === '4') return 'is-four';
  if (t === '6') return 'is-six';
  if (t.includes('W') && !t.startsWith('WD')) return 'is-wicket';
  if (t.startsWith('WD') || t.startsWith('NB') || t.startsWith('LB') || t.startsWith('B')) return 'is-extra';
  return '';
}

function commText(tok, bowler) {
  const u = String(tok || '').trim().toUpperCase();
  const bw = bowler ? ` by ${bowler}` : '';
  if (u === '6') return ['SIX! Over the boundary!', `Massive hit${bw}`];
  if (u === '4') return ['FOUR! Crisp boundary!', `Raced to the rope${bw}`];
  if (u.includes('W') && !u.startsWith('WD')) return ['WICKET! Breakthrough!', `Batter departs${bw}`];
  if (u.startsWith('WD')) return ['Wide ball', `Extra run${bw}`];
  if (u.startsWith('NB')) return ['No ball', `Extra run & free hit${bw}`];
  if (u === '0' || u === '•' || u === '.') return ['Dot ball', `Tight delivery${bw}`];
  if (/^[123]$/.test(u)) return [`${u} run${u === '1' ? '' : 's'}`, `Rotating strike${bw}`];
  return [`Ball: ${tok || '0'}`, `Match update${bw}`];
}

export function renderApkAvailabilityPollCard({ state }) {
  const matches = state.matches || [];
  const players = state.players || [];
  const avList = state.availability || [];
  const featured =
    matches.find(m => /live|progress|innings/i.test(String(m.status || m.matchStatus || ''))) ||
    matches[0] ||
    null;

  const groups = { in: [], out: [], pending: [] };
  players.forEach(p => {
    const rec = avList.find(a => String(a.playerId || '').toUpperCase() === String(p.id || '').toUpperCase());
    const st = String(rec?.status || '').toUpperCase();
    if (st === 'AVAILABLE' || st === 'IN' || st === 'YES') groups.in.push(p);
    else if (st === 'UNAVAILABLE' || st === 'OUT' || st === 'NO') groups.out.push(p);
    else groups.pending.push(p);
  });
  const total = Math.max(1, players.length);
  const next = matches.find(m => !classifyResult(m)) || featured;
  const opp = next?.opponent || 'Next Match';
  const dt = next?.date || 'Date TBA';
  const pendingStr = groups.pending.map(p => p.name).join(', ');
  const waText = encodeURIComponent(`Assalamu Alaikum Team RDM! Confirm availability for vs ${opp} (${dt}).\nIn: ${groups.in.length} | Out: ${groups.out.length} | Pending: ${groups.pending.length}${pendingStr ? `\nWaiting: ${pendingStr}` : ''}`);

  return `
    <article class="rdmSeparateCard" data-suite-tone="emerald" style="margin-top:12px;">
      <span class="sectionKicker">Matchday Roll Call</span>
      <h3 class="sectionTitle is-sub">Player Availability Poll</h3>
      <p class="rdmSuiteDesc">Real-time squad confirmation synced with Playing XI.</p>
      <div class="suitePollGrid">
        <div class="suitePollBox in"><strong class="num">${groups.in.length}</strong><span>In</span></div>
        <div class="suitePollBox out"><strong class="num">${groups.out.length}</strong><span>Out</span></div>
        <div class="suitePollBox pending"><strong class="num">${groups.pending.length}</strong><span>Pending</span></div>
      </div>
      <div class="suiteProgress">
        <div style="width:${(groups.in.length / total) * 100}%;background:#059669;"></div>
        <div style="width:${(groups.out.length / total) * 100}%;background:#DC2626;"></div>
        <div style="width:${(groups.pending.length / total) * 100}%;background:#D97706;"></div>
      </div>
      <div class="suiteChipWrap">${groups.pending.length ? groups.pending.map(p => `<span class="suiteChip pending">${escHtml(p.name)}</span>`).join('') : '<span class="suiteChip in">All players responded!</span>'}</div>
      <a class="btnPrimary btnSm" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener" style="width:100%;justify-content:center;display:inline-flex;margin-top:8px;">Send WhatsApp Poll Reminder</a>
    </article>
  `;
}

export function renderApkCommentaryCard({ state, parseLiveMatchState }) {
  const matches = state.matches || [];
  const featured =
    matches.find(m => /live|progress|innings/i.test(String(m.status || m.matchStatus || ''))) ||
    matches.find(m => parseLiveMatchState?.(m)) ||
    matches[0] ||
    null;

  let commBody = '';
  if (!featured) {
    commBody = '<p class="sectionSub">No matches added yet.</p>';
  } else {
    const live = parseLiveMatchState?.(featured);
    const entries = [];
    if (live) {
      (live.oh || []).forEach((ov, idx) => {
        const ovNum = ov.o ?? ov.over ?? (idx + 1);
        const balls = Array.isArray(ov.bl || ov.balls) ? (ov.bl || ov.balls) : [];
        balls.forEach((tk, bi) => {
          const [t, s] = commText(tk, ov.b || ov.bowler || '');
          entries.push({ over: `${Math.max(0, Number(ovNum) - 1)}.${bi + 1}`, tok: String(tk), t, s });
        });
      });
      const curOv = Math.floor((live.s?.[live.bat]?.b || 0) / 6);
      (live.co || []).forEach((tk, bi) => {
        const [t, s] = commText(tk, live.bwl || '');
        entries.push({ over: `${curOv}.${bi + 1}`, tok: String(tk), t, s });
      });
      if (!entries.length && Array.isArray(live.rb)) {
        live.rb.forEach((tk, i) => {
          const [t, s] = commText(tk, live.bwl || '');
          entries.push({ over: `#${i + 1}`, tok: String(tk), t, s });
        });
      }
    }
    const list = entries.reverse().filter(e => {
      const u = e.tok.toUpperCase();
      if (suiteUi.commFilter === 'BOUNDARY') return u === '4' || u === '6';
      if (suiteUi.commFilter === 'WICKET') return u.includes('W') && !u.startsWith('WD');
      return true;
    });
    const lastBalls = live ? ((live.rb && live.rb.length ? live.rb : live.co) || []).slice(-10) : [];
    commBody = `
      <div class="suiteSubHead">
        <div>
          <strong>RDM vs ${escHtml(featured.opponent || 'Opponent')}</strong>
          <span>${escHtml(featured.ourScore || '0/0')} vs ${escHtml(featured.oppScore || '0/0')}</span>
        </div>
        <div class="filterRow filterRowAuto" style="margin:0;">
          ${[['ALL', 'All'], ['BOUNDARY', '4s/6s'], ['WICKET', 'Wkts']].map(([k, l]) => `<button type="button" class="segTab ${suiteUi.commFilter === k ? 'active' : ''}" data-suite-comm="${k}">${l}</button>`).join('')}
        </div>
      </div>
      ${lastBalls.length ? `<div class="suiteBalls">${lastBalls.map(b => `<span class="suiteBallPill ${ballCls(b)}">${escHtml(b)}</span>`).join('')}</div>` : ''}
      <div class="suiteCommList">
        ${list.length ? list.slice(0, 32).map(e => `
          <div class="suiteCommRow">
            <span class="suiteCommOver num">${escHtml(e.over)}</span>
            <span class="suiteBallPill ${ballCls(e.tok)}">${escHtml(e.tok)}</span>
            <div class="suiteCommCopy"><strong>${escHtml(e.t)}</strong><span>${escHtml(e.s)}</span></div>
          </div>
        `).join('') : '<p class="sectionSub">Use Live Match Scorer to stream ball-by-ball commentary here.</p>'}
      </div>
    `;
  }
  return `
    <article class="rdmSeparateCard" data-suite-tone="blue">
      <span class="sectionKicker">Live Feed</span>
      <h3 class="sectionTitle is-sub">Ball-by-Ball Commentary</h3>
      <p class="rdmSuiteDesc">Real-time over feed synced directly from live match scoring.</p>
      ${commBody}
    </article>
  `;
}

export function renderApkCalendarCard({ state }) {
  const matches = state.matches || [];
  const y = suiteUi.calYear, mIdx = suiteUi.calMonth;
  const monthName = new Date(y, mIdx, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const firstDow = new Date(y, mIdx, 1).getDay();
  const days = new Date(y, mIdx + 1, 0).getDate();
  const byDate = new Map();
  matches.forEach(mt => {
    const iso = parseMatchDateIso(mt);
    if (!iso) return;
    if (!byDate.has(iso)) byDate.set(iso, []);
    byDate.get(iso).push(mt);
  });
  let cells = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => `<div class="suiteCalHead">${d}</div>`).join('');
  for (let i = 0; i < firstDow; i++) cells += '<div class="suiteCalCell empty"></div>';
  for (let day = 1; day <= days; day++) {
    const iso = `${y}-${String(mIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const list = byDate.get(iso) || [];
    const has = list.length > 0;
    cells += `<button type="button" class="suiteCalCell ${has ? 'has-match' : ''} ${suiteUi.calSelected === iso ? 'selected' : ''}" data-suite-day="${iso}"><span>${day}</span>${has ? '<i class="suiteCalDot"></i>' : ''}</button>`;
  }
  const showList = suiteUi.calSelected ? (byDate.get(suiteUi.calSelected) || []) : matches.filter(x => !classifyResult(x)).slice(0, 3);
  return `
    <article class="rdmSeparateCard" data-suite-tone="teal">
      <span class="sectionKicker">Fixture Calendar</span>
      <h3 class="sectionTitle is-sub">Schedule Calendar</h3>
      <p class="rdmSuiteDesc">Tap highlighted dates to inspect scheduled and completed matches.</p>
      <div class="suiteCalNav">
        <button type="button" class="btnSecondary btnSm" data-suite-cal="-1">‹</button>
        <strong>${escHtml(monthName)}</strong>
        <button type="button" class="btnSecondary btnSm" data-suite-cal="1">›</button>
      </div>
      <div class="suiteCalGrid">${cells}</div>
      <div style="margin-top:10px;">
        ${showList.length ? showList.map(mt => `
          <div class="listRowItem">
            <div><strong style="font-size:0.86rem;">RDM vs ${escHtml(mt.opponent || 'Opponent')}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);">${escHtml(mt.date || 'TBA')}${mt.venue ? ' · ' + escHtml(mt.venue) : ''}</span></div>
            <span class="tagChip">${classifyResult(mt) ? 'Done' : 'Match'}</span>
          </div>
        `).join('') : '<p class="sectionSub">No fixtures on this date.</p>'}
      </div>
    </article>
  `;
}

export function renderApkPostersCard({ state }) {
  const matches = state.matches || [];
  const honours = state.honours || [];
  const motmList = matches.filter(m => String(m.potm || '').trim()).slice(0, 4);
  const champList = honours.slice(0, 4);
  return `
    <article class="rdmSeparateCard" data-suite-tone="violet">
      <span class="sectionKicker">Share Graphics</span>
      <h3 class="sectionTitle is-sub">MOTM &amp; Champion Posters</h3>
      <p class="rdmSuiteDesc">One-tap portrait posters with team crest and QR code.</p>
      <div class="suiteBoardCard">
        <h4>MOTM Posters</h4>
        ${motmList.length ? motmList.map((m, i) => `<div class="listRowItem"><div><strong style="font-size:0.86rem;">${escHtml(m.potm)}</strong><span style="display:block;font-size:0.74rem;color:var(--ink-muted);">vs ${escHtml(m.opponent || 'Opponent')}</span></div><button type="button" class="btnSecondary btnSm" data-suite-motm="${i}">Share</button></div>`).join('') : '<p class="sectionSub">Assign Player of the Match to unlock posters.</p>'}
      </div>
      <div class="suiteBoardCard" style="margin-top:10px;">
        <h4>Champion Posters</h4>
        ${champList.length ? champList.map((h, i) => `<div class="listRowItem"><div><strong style="font-size:0.86rem;">${escHtml(h.title || h.tournament || 'Champion')}</strong><span style="display:block;font-size:0.74rem;color:var(--ink-muted);">${escHtml(h.year || '')}</span></div><button type="button" class="btnSecondary btnSm" data-suite-champ="${i}">Share</button></div>`).join('') : '<p class="sectionSub">Add team honours to unlock posters.</p>'}
      </div>
    </article>
  `;
}

function matchYearFromItem(item) {
  const s = String(item?.season || item?.year || '').trim();
  const sm = s.match(/\b(20\d{2})\b/);
  if (sm) return sm[1];
  const d = String(item?.date || '').trim();
  const dm = d.match(/\b(20\d{2})\b/);
  return dm ? dm[1] : '';
}

export function renderApkLeaderboardsCard({ state, season = 'ALL' }) {
  const players = state.players || [];
  const rawStats = state.stats || [];
  const rawMatches = state.matches || [];
  const selSeason = String(season || 'ALL').trim().toUpperCase();
  const isAll = selSeason === 'ALL' || !selSeason;
  const stats = isAll
    ? rawStats
    : rawStats.filter(s => {
        const y = matchYearFromItem(s);
        return y === selSeason || (!y && String(s.season || '').trim().toUpperCase() === selSeason);
      });
  const matches = isAll
    ? rawMatches
    : rawMatches.filter(m => matchYearFromItem(m) === selSeason);

  const rows = players.map(p => {
    const pIdUp = String(p.id || '').toUpperCase();
    const pNameUp = String(p.name || '').trim().toUpperCase();
    const pStats = stats.filter(x => String(x.playerId || '').toUpperCase() === pIdUp);
    const agg = pStats.reduce((a, s) => {
      const runs = Number(s.runs || 0);
      const balls = Number(s.balls || s.ballsFaced || 0);
      const wkts = Number(s.wickets || 0);
      const sixes = Number(s.sixes || 0);
      const fours = Number(s.fours || 0);
      const econ = Number(s.economy || 0);
      const sr = Number(s.strikeRate || 0);
      a.runs += runs;
      a.balls += balls;
      a.wkts += wkts;
      a.sixes += sixes;
      a.fours += fours;
      if (sr > a.sr) a.sr = sr;
      if (econ > 0) a.econ = a.econ > 0 ? Math.min(a.econ, econ) : econ;
      return a;
    }, { runs: 0, balls: 0, wkts: 0, sixes: 0, fours: 0, sr: 0, econ: 0 });
    const calcSr = agg.balls > 0 ? (agg.runs * 100) / agg.balls : agg.sr;
    const motm = matches.filter(m => {
      const pm = String(m.potm || '').trim().toUpperCase();
      return pm && (pm === pNameUp || pm === pIdUp);
    }).length;
    return { name: p.name, runs: agg.runs, balls: agg.balls, wkts: agg.wkts, sixes: agg.sixes, fours: agg.fours, sr: calcSr, econ: agg.econ, motm };
  });

  const board = (title, items, fmt) => `
    <div class="suiteBoardCard" style="margin-bottom:8px;">
      <h4>${escHtml(title)}</h4>
      ${items.length ? items.map((r, i) => `<div class="suiteLeaderRow"><span>${i + 1}. ${escHtml(r.name)}</span><strong class="num">${escHtml(fmt(r))}</strong></div>`).join('') : '<p class="sectionSub">No stats recorded yet</p>'}
    </div>
  `;

  const scopeLabel = isAll ? 'All Seasons' : `Season ${selSeason}`;
  const srPool = rows.filter(r => (r.balls >= 10 || (r.balls === 0 && r.sr > 0)) && r.sr > 0).sort((a, b) => b.sr - a.sr).slice(0, 5);
  const econPool = rows.filter(r => r.econ > 0).sort((a, b) => a.econ - b.econ).slice(0, 5);

  return `
    <article class="rdmSeparateCard" data-suite-tone="amber">
      <span class="sectionKicker">Caps &amp; Leaders · ${escHtml(scopeLabel)}</span>
      <h3 class="sectionTitle is-sub">Season Leaderboards</h3>
      <p class="rdmSuiteDesc">Auto-updated Orange Cap, Purple Cap, boundaries, POTM, strike rate &amp; economy rankings.</p>
      ${board('Orange Cap · Top Runs', rows.filter(r => r.runs > 0).sort((a, b) => b.runs - a.runs).slice(0, 5), r => `${r.runs} R`)}
      ${board('Purple Cap · Top Wickets', rows.filter(r => r.wkts > 0).sort((a, b) => b.wkts - a.wkts).slice(0, 5), r => `${r.wkts} W`)}
      ${board('Most Sixes', rows.filter(r => r.sixes > 0).sort((a, b) => b.sixes - a.sixes).slice(0, 5), r => `${r.sixes} × 6`)}
      ${board('Most Fours', rows.filter(r => r.fours > 0).sort((a, b) => b.fours - a.fours).slice(0, 5), r => `${r.fours} × 4`)}
      ${board('Most POTM', rows.filter(r => r.motm > 0).sort((a, b) => b.motm - a.motm).slice(0, 5), r => `${r.motm} ★`)}
      ${board('Best Strike Rate', srPool, r => r.sr.toFixed(1))}
      ${board('Best Economy', econPool, r => r.econ.toFixed(2))}
    </article>
  `;
}

export function renderApkPointsTableCard({ state }) {
  const matches = state.matches || [];
  const map = new Map();
  const ensure = name => {
    const k = name.toUpperCase();
    if (!map.has(k)) map.set(k, { name, p: 0, w: 0, l: 0, t: 0, pts: 0 });
    return map.get(k);
  };
  matches.forEach(m => {
    const res = classifyResult(m);
    if (!res) return;
    const rdm = ensure('Rehan Dominators'), opp = ensure(String(m.opponent || 'Opponent').trim());
    rdm.p++; opp.p++;
    if (res === 'W') { rdm.w++; rdm.pts += 2; opp.l++; }
    else if (res === 'L') { rdm.l++; opp.w++; opp.pts += 2; }
    else { rdm.t++; opp.t++; rdm.pts++; opp.pts++; }
  });
  const ptsList = Array.from(map.values()).sort((a, b) => b.pts - a.pts || b.w - a.w);
  const ptsBody = ptsList.length
    ? ptsList.map((r, i) => `<div class="listRowItem"><div><strong style="font-size:0.88rem;">${i + 1}. ${escHtml(r.name)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);" class="num">${r.p}P · ${r.w}W · ${r.l}L · ${r.t}T</span></div><span class="tagChip num">${r.pts} pts</span></div>`).join('')
    : '<p class="sectionSub">Completed matches build the points table automatically.</p>';
  return `
    <article class="rdmSeparateCard" data-suite-tone="emerald">
      <span class="sectionKicker">Standings</span>
      <h3 class="sectionTitle is-sub">Points Table</h3>
      <p class="rdmSuiteDesc">Auto-calculated team standings from completed results.</p>
      ${ptsBody}
    </article>
  `;
}

export function renderApkMatchdaySuite({ state, parseLiveMatchState }) {
  return `<div class="rdmSuiteSeparateStack">${renderApkCommentaryCard({ state, parseLiveMatchState })}${renderApkCalendarCard({ state })}${renderApkPostersCard({ state })}</div>`;
}

export function renderApkAnalyticsSuite({ state }) {
  return `<div class="rdmSuiteSeparateStack">${renderApkLeaderboardsCard({ state })}${renderApkPointsTableCard({ state })}</div>`;
}

async function sharePortraitPoster({ kicker, title, subtitle, highlight, logoPath, fileName, showToast }) {
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 1350;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 1080, 1350);
  g.addColorStop(0, '#090D16');
  g.addColorStop(0.55, '#1B0E17');
  g.addColorStop(1, '#4A0D18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
  ctx.lineWidth = 6;
  ctx.strokeRect(44, 44, 992, 1262);
  await new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => { ctx.drawImage(img, 390, 104, 300, 300); resolve(); };
    img.onerror = resolve;
    img.src = logoPath || 'assets/rdm-logo.png';
  });
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FBBF24';
  ctx.font = '700 30px "Outfit", sans-serif';
  ctx.fillText(String(kicker).toUpperCase(), 540, 470);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 66px "Outfit", sans-serif';
  ctx.fillText(String(title).slice(0, 26), 540, 580);
  ctx.fillStyle = '#FCA5A5';
  ctx.font = '700 34px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(String(subtitle).slice(0, 40), 540, 650);
  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  ctx.fillRect(140, 720, 800, 150);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 36px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(String(highlight).slice(0, 38), 540, 806);
  try {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(468, 1020, 144, 144);
    drawQrOnCanvas(ctx, 'https://rehandominatorsmahuawan.github.io/', 478, 1030, 124, { fg: '#0F172A', bg: '#FFFFFF', quietModules: 2 });
  } catch (_) {}
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('REHAN DOMINATORS MAHUAWAN', 540, 1218);
  const blob = await new Promise(res => { try { c.toBlob(res, 'image/png'); } catch { res(null); } });
  if (blob && typeof File === 'function' && navigator.share && navigator.canShare) {
    try {
      const f = new File([blob], fileName, { type: 'image/png' });
      if (navigator.canShare({ files: [f] })) {
        await navigator.share({ files: [f], title });
        showToast?.('Poster shared!');
        return;
      }
    } catch (e) { if (e?.name === 'AbortError') return; }
  }
  const url = blob ? URL.createObjectURL(blob) : c.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (blob) setTimeout(() => URL.revokeObjectURL(url), 5000);
  showToast?.('Poster saved!');
}

export function bindApkSuiteEvents({ state, logoPath, showToast, rerender }) {
  document.querySelectorAll('[data-suite-mtab]').forEach(b => b.addEventListener('click', () => {
    suiteUi.matchTab = b.dataset.suiteMtab; rerender();
  }));
  document.querySelectorAll('[data-suite-comm]').forEach(b => b.addEventListener('click', () => {
    suiteUi.commFilter = b.dataset.suiteComm; rerender();
  }));
  document.querySelectorAll('[data-suite-rtab]').forEach(b => b.addEventListener('click', () => {
    suiteUi.recordsTab = b.dataset.suiteRtab; rerender();
  }));
  document.querySelectorAll('[data-suite-cal]').forEach(b => b.addEventListener('click', () => {
    suiteUi.calMonth += Number(b.dataset.suiteCal || 0);
    if (suiteUi.calMonth < 0) { suiteUi.calMonth = 11; suiteUi.calYear--; }
    if (suiteUi.calMonth > 11) { suiteUi.calMonth = 0; suiteUi.calYear++; }
    rerender();
  }));
  document.querySelectorAll('[data-suite-day]').forEach(b => b.addEventListener('click', () => {
    const iso = b.dataset.suiteDay;
    suiteUi.calSelected = suiteUi.calSelected === iso ? '' : iso;
    rerender();
  }));
  document.querySelectorAll('[data-suite-motm]').forEach(b => b.addEventListener('click', () => {
    const m = (state.matches || []).filter(x => String(x.potm || '').trim())[Number(b.dataset.suiteMotm)];
    if (m) sharePortraitPoster({ kicker: 'Player of the Match', title: m.potm, subtitle: `RDM vs ${m.opponent || 'Opponent'}`, highlight: m.result || `${m.ourScore || '—'} vs ${m.oppScore || '—'}`, logoPath, fileName: `RDM-MOTM-${String(m.potm).replace(/[^a-zA-Z0-9]+/g, '-')}.png`, showToast });
  }));
  document.querySelectorAll('[data-suite-champ]').forEach(b => b.addEventListener('click', () => {
    const h = (state.honours || [])[Number(b.dataset.suiteChamp)];
    if (h) sharePortraitPoster({ kicker: 'Champions · Official Honour', title: h.title || h.tournament || 'Champions', subtitle: `Season ${h.year || ''}`, highlight: h.detail || 'Trophy Winners', logoPath, fileName: `RDM-Champion-${String(h.year || 'Poster').replace(/[^a-zA-Z0-9]+/g, '-')}.png`, showToast });
  }));
}

function xnum(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

export function parseCricketScore(scoreStr) {
  const s = String(scoreStr || '').trim();
  if (!s) return null;
  const m = s.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);
  if (!m) return null;
  return { runs: Number(m[1]) || 0, wickets: m[2] !== undefined ? Number(m[2]) : null };
}

export function classifyMatchStatus(m) {
  if (!m) return 'UPCOMING';
  const explicit = String(m.matchStatus || m.status || '').trim().toUpperCase();
  if (/\bLIVE\b/.test(explicit)) return 'LIVE';
  if (/CANCEL/.test(explicit)) return 'CANCELLED';
  if (/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(explicit)) return 'COMPLETED';
  if (/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(explicit)) {
    if (m.result && !/CANCEL/i.test(String(m.result))) return 'COMPLETED';
    return 'UPCOMING';
  }
  const blob = [explicit, m.result, m.note].filter(Boolean).join(' ').toUpperCase();
  if (/CANCEL/.test(blob)) return 'CANCELLED';
  if (/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(blob)) return 'COMPLETED';
  if (String(m.ourScore || '').trim() && String(m.oppScore || '').trim()) return 'COMPLETED';
  return 'UPCOMING';
}

export function classifyMatchOutcome(m) {
  if (!m) return null;
  const st = classifyMatchStatus(m);
  if (st === 'CANCELLED' || st === 'UPCOMING' || st === 'LIVE') return null;

  const oppUpper = String(m.opponent || '').trim().toUpperCase();
  const inspectResult = txt => {
    const s = String(txt || '').trim().toUpperCase();
    if (!s) return null;
    if (/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(s)) return 'NO_RESULT';
    if (/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(s)) return 'TIE';
    if (/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(s)) return 'LOSS';
    if (oppUpper && s.includes(oppUpper) && /\b(?:WON|WIN|VICTORY)\b/.test(s) && !/\bRDM\b/.test(s)) return 'LOSS';
    const wonMatch = s.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);
    if (wonMatch) {
      const prefix = wonMatch[1].replace(/[^A-Z0-9 ]+/g, ' ').trim();
      if (!prefix || /\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(prefix)) return 'WIN';
      return 'LOSS';
    }
    return null;
  };

  return (
    inspectResult(m.result) ||
    inspectResult(m.status || m.matchStatus) ||
    inspectResult(String(m.note || '').replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi, ' ')) ||
    (() => {
      const ourP = parseCricketScore(m.ourScore);
      const oppP = parseCricketScore(m.oppScore);
      if (ourP && oppP) {
        if (ourP.runs > oppP.runs) return 'WIN';
        if (ourP.runs < oppP.runs) return 'LOSS';
        return 'TIE';
      }
      return null;
    })()
  );
}

export function parseLast5Form(last5Str) {
  return String(last5Str || '')
    .split(/[\s,|/]+/)
    .map(s => s.trim())
    .filter(Boolean)
    .slice(-5);
}

export function computePlayerMilestones({ stat, potmCount = 0 } = {}) {
  const st = stat || {};
  const list = [];
  const runs = xnum(st.runs);
  const hs = xnum(st.highScore);
  const balls = xnum(st.ballsFaced);
  const fours = xnum(st.fours);
  const sixes = xnum(st.sixes);
  const fifties = xnum(st.fifties);
  const hundreds = xnum(st.hundreds);
  const wickets = xnum(st.wickets);
  const econ = xnum(st.economy);
  const sr = xnum(st.strikeRate) || (balls > 0 ? Math.round((runs / balls) * 1000) / 10 : 0);
  const potm = xnum(potmCount);

  if (hundreds > 0 || hs >= 100) list.push({ label: '100+ Club', tone: 'gold' });
  else if (fifties > 0 || hs >= 50) list.push({ label: `${Math.max(fifties, 1)}× 50+ Knock`, tone: 'gold' });
  if (wickets >= 5) list.push({ label: `${wickets} Wicket Haul`, tone: 'gold' });
  else if (wickets >= 3) list.push({ label: `${wickets} Wickets`, tone: 'accent' });
  if (potm > 0) list.push({ label: `${potm}× POTM Winner`, tone: 'gold' });
  if (sr >= 150 && (runs >= 20 || balls >= 10)) list.push({ label: `SR ${sr} Blaster`, tone: 'accent' });
  if (fours + sixes >= 8) list.push({ label: `Boundary Blitz (${fours}×4 / ${sixes}×6)`, tone: 'neutral' });
  if (econ > 0 && econ <= 6.5 && wickets >= 1) list.push({ label: `Economical (${econ})`, tone: 'accent' });
  if (xnum(st.runOuts) >= 2) list.push({ label: `${xnum(st.runOuts)} Run Outs`, tone: 'neutral' });
  return list;
}

function buildGroupedMatchBreakdown(matches, getKey) {
  const map = new Map();
  (Array.isArray(matches) ? matches : []).forEach(m => {
    const label = String(getKey(m) || '').trim();
    if (!label) return;
    const key = label.toLowerCase();
    const st = classifyMatchStatus(m);
    if (st === 'CANCELLED') return;
    const outcome = classifyMatchOutcome(m);
    const cur = map.get(key) || { name: label, played: 0, won: 0, lost: 0, tied: 0, nr: 0 };
    if (label.length > cur.name.length) cur.name = label;
    if (st === 'COMPLETED' || outcome) {
      cur.played++;
      if (outcome === 'WIN') cur.won++;
      else if (outcome === 'LOSS') cur.lost++;
      else if (outcome === 'TIE') cur.tied++;
      else if (outcome === 'NO_RESULT') cur.nr++;
    }
    map.set(key, cur);
  });
  return Array.from(map.values())
    .filter(r => r.played > 0)
    .map(r => {
      const dec = r.won + r.lost + r.tied;
      const winPct = dec > 0 ? Math.round((r.won / dec) * 1000) / 10 : 0;
      return { ...r, winPct };
    })
    .sort((a, b) => (b.played - a.played) || (b.won - a.won) || a.name.localeCompare(b.name));
}

export function computeOpponentBreakdown(matches) {
  return buildGroupedMatchBreakdown(matches, m => m.opponent || '');
}

export function computeGroundBreakdown(matches) {
  return buildGroupedMatchBreakdown(matches, m => m.venueName || m.venue || '');
}

export function parseLiveMatchState(match) {
  const raw = String(match?.partnerships || '');
  const m = raw.match(/\[\[RDM_LIVE:([\s\S]*?)\]\]/);
  if (!m) return null;
  try {
    const obj = JSON.parse(m[1]);
    return obj && typeof obj === 'object' ? obj : null;
  } catch {
    return null;
  }
}

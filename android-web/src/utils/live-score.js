const LIVE_MARKER_RE = /\[\[RDM_LIVE:([\s\S]*?)\]\]/;

function safeStr(v, fallback = '') {
  return String(v ?? fallback).trim();
}

function safeNum(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export function stripLiveStateMarker(text = '') {
  return String(text || '').replace(LIVE_MARKER_RE, '').trim();
}

export function ballsToOvers(legalBalls = 0) {
  const b = Math.max(0, Math.floor(Number(legalBalls) || 0));
  return `${Math.floor(b / 6)}.${b % 6}`;
}

export function oversToBalls(oversStr = '0') {
  const raw = String(oversStr ?? '').trim();
  if (!raw) return 0;
  const m = raw.match(/^(\d+)(?:\.(\d))?/);
  if (!m) return 0;
  const ov = Number(m[1]) || 0;
  const rem = Math.min(5, Number(m[2]) || 0);
  return ov * 6 + rem;
}

export function parseScoreParts(scoreStr = '', fallbackWickets = 0) {
  const raw = String(scoreStr || '').trim();
  if (!raw) return { runs: 0, wickets: Math.max(0, Math.min(10, Number(fallbackWickets) || 0)) };
  const m = raw.match(/(\d+)\s*(?:\/\s*(\d+))?/);
  if (!m) return { runs: 0, wickets: Math.max(0, Math.min(10, Number(fallbackWickets) || 0)) };
  return {
    runs: Number(m[1]) || 0,
    wickets: m[2] !== undefined ? Math.min(10, Number(m[2]) || 0) : Math.max(0, Math.min(10, Number(fallbackWickets) || 0))
  };
}

function sideKey(side = 'RDM') {
  return String(side || 'RDM').toUpperCase().startsWith('O') ? 'O' : 'R';
}

function otherSideKey(key) {
  return key === 'R' ? 'O' : 'R';
}

function cloneState(st) {
  return JSON.parse(JSON.stringify(st));
}

function emptySideState(scoreStr = '', oversStr = '', wicketsNum = 0, extrasNum = 0) {
  const p = parseScoreParts(scoreStr, wicketsNum);
  const ex = Math.max(0, Math.floor(Number(extrasNum) || 0));
  return {
    r: p.runs,
    w: p.wickets,
    b: oversToBalls(oversStr),
    x: { wd: ex, nb: 0, b: 0, lb: 0, p: 0 }
  };
}

function normalizeBatter(row) {
  if (!row || !row.n) return null;
  return {
    n: safeStr(row.n),
    r: safeNum(row.r),
    b: safeNum(row.b),
    f4: safeNum(row.f4),
    f6: safeNum(row.f6),
    out: safeStr(row.out, 'not out')
  };
}

function normalizeBowler(row) {
  if (!row || !row.n) return null;
  return {
    n: safeStr(row.n),
    b: safeNum(row.b),
    m: safeNum(row.m),
    r: safeNum(row.r),
    w: safeNum(row.w)
  };
}

function normalizePartnershipItem(row) {
  if (!row || typeof row !== 'object') return null;
  return {
    i: safeNum(row.i, 1) === 2 ? 2 : 1,
    k: sideKey(row.k || 'R'),
    w: Math.max(1, safeNum(row.w, 1)),
    b1: safeStr(row.b1, 'Batter 1'),
    b2: safeStr(row.b2, 'Batter 2'),
    r: Math.max(0, safeNum(row.r)),
    b: Math.max(0, safeNum(row.b))
  };
}

function normalizeOverHistoryItem(row) {
  if (!row || typeof row !== 'object') return null;
  return {
    i: safeNum(row.i, 1) === 2 ? 2 : 1,
    k: sideKey(row.k || 'R'),
    o: Math.max(1, safeNum(row.o, 1)),
    b: safeStr(row.b, 'Bowler'),
    r: Math.max(0, safeNum(row.r)),
    w: Math.max(0, safeNum(row.w)),
    m: row.m ? 1 : 0,
    t: Math.max(0, safeNum(row.t)),
    wt: Math.max(0, safeNum(row.wt)),
    c: Array.isArray(row.c) ? row.c.map(String).slice(0, 14) : []
  };
}

export function createInitialLiveState(match = {}, opts = {}) {
  const oversLimit = Math.max(1, Math.min(50, safeNum(opts.oversLimit ?? match.overs, 20) || 20));
  const oppName = safeStr(match.opponent, 'Opponent');
  let bat = safeStr(opts.battingSide);
  const tossWinner = safeStr(opts.tossWinner ?? match.tossWinner).toUpperCase();
  const tossDecision = safeStr(opts.tossDecision ?? match.tossDecision).toUpperCase();
  if (!bat) {
    if (tossWinner === 'RDM' && (tossDecision === 'BOWL' || tossDecision === 'BOWLING')) bat = 'OPP';
    else if ((tossWinner === 'OPPONENT' || tossWinner === 'OPP') && (tossDecision === 'BAT' || tossDecision === 'BATTING')) bat = 'OPP';
    else bat = 'RDM';
  }
  const batKey = sideKey(bat);

  const rSide = emptySideState(match.ourScore, match.ourOvers, match.ourWickets, match.ourExtras);
  const oSide = emptySideState(match.oppScore, match.oppOvers, match.oppWickets, match.oppExtras);
  const inn = safeNum(opts.innings, (rSide.b > 0 && oSide.b > 0) ? 2 : 1) === 2 ? 2 : 1;
  const target = safeNum(opts.target, inn === 2 ? (batKey === 'R' ? oSide.r + 1 : rSide.r + 1) : 0);

  const defaultStriker = safeStr(opts.striker, batKey === 'R' ? 'Rehan Akhtar' : `${oppName} Batter 1`);
  const defaultNonStriker = safeStr(opts.nonStriker, batKey === 'R' ? 'Saif Ali' : `${oppName} Batter 2`);
  const defaultBowler = safeStr(opts.bowler, batKey === 'R' ? `${oppName} Bowler 1` : 'Rehan Akhtar');

  const bt = { R: [], O: [] };
  const bw = { R: [], O: [] };
  if (defaultStriker) bt[batKey].push({ n: defaultStriker, r: 0, b: 0, f4: 0, f6: 0, out: 'not out' });
  if (defaultNonStriker && defaultNonStriker.toLowerCase() !== defaultStriker.toLowerCase()) {
    bt[batKey].push({ n: defaultNonStriker, r: 0, b: 0, f4: 0, f6: 0, out: 'not out' });
  }
  const bowlKey = otherSideKey(batKey);
  if (defaultBowler) bw[bowlKey].push({ n: defaultBowler, b: 0, m: 0, r: 0, w: 0 });

  return {
    v: 2,
    inn,
    bat: batKey === 'R' ? 'RDM' : 'OPP',
    ov: oversLimit,
    tgt: target,
    tw: tossWinner === 'OPPONENT' ? 'OPP' : (tossWinner === 'RDM' || tossWinner === 'OPP' ? tossWinner : ''),
    td: tossDecision.startsWith('BOWL') ? 'BOWL' : tossDecision.startsWith('BAT') ? 'BAT' : '',
    str: defaultStriker,
    nstr: defaultNonStriker,
    bwl: defaultBowler,
    s: { R: rSide, O: oSide },
    pt: { r: 0, b: 0, b1: defaultStriker, b2: defaultNonStriker },
    co: [],
    cor: 0,
    cow: 0,
    rb: [],
    bt,
    bw,
    fw: { R: [], O: [] },
    ph: [],
    oh: [],
    oc: 0,
    ev: safeStr(opts.lastEvent, `Match live · ${batKey === 'R' ? 'RDM' : oppName} batting`),
    ts: Date.now()
  };
}

export function parseLiveMatchState(match = {}) {
  if (!match || typeof match !== 'object') return null;
  const raw = String(match.partnerships || '');
  const m = raw.match(LIVE_MARKER_RE);
  if (!m) return null;
  try {
    const parsed = JSON.parse(m[1]);
    if (!parsed || typeof parsed !== 'object') return null;
    const base = createInitialLiveState(match, {
      innings: parsed.inn,
      battingSide: parsed.bat,
      oversLimit: parsed.ov ?? match.overs,
      target: parsed.tgt,
      tossWinner: parsed.tw,
      tossDecision: parsed.td,
      striker: parsed.str,
      nonStriker: parsed.nstr,
      bowler: parsed.bwl,
      lastEvent: parsed.ev
    });
    const rParsed = parsed.s?.R || {};
    const oParsed = parsed.s?.O || {};
    base.s = {
      R: {
        r: safeNum(rParsed.r, base.s.R.r),
        w: safeNum(rParsed.w, base.s.R.w),
        b: safeNum(rParsed.b, base.s.R.b),
        x: {
          wd: safeNum(rParsed.x?.wd),
          nb: safeNum(rParsed.x?.nb),
          b: safeNum(rParsed.x?.b),
          lb: safeNum(rParsed.x?.lb),
          p: safeNum(rParsed.x?.p)
        }
      },
      O: {
        r: safeNum(oParsed.r, base.s.O.r),
        w: safeNum(oParsed.w, base.s.O.w),
        b: safeNum(oParsed.b, base.s.O.b),
        x: {
          wd: safeNum(oParsed.x?.wd),
          nb: safeNum(oParsed.x?.nb),
          b: safeNum(oParsed.x?.b),
          lb: safeNum(oParsed.x?.lb),
          p: safeNum(oParsed.x?.p)
        }
      }
    };
    base.pt = {
      r: safeNum(parsed.pt?.r),
      b: safeNum(parsed.pt?.b),
      b1: safeStr(parsed.pt?.b1, base.str),
      b2: safeStr(parsed.pt?.b2, base.nstr)
    };
    base.co = Array.isArray(parsed.co) ? parsed.co.map(String).slice(-14) : [];
    base.cor = safeNum(parsed.cor);
    base.cow = safeNum(parsed.cow);
    base.rb = Array.isArray(parsed.rb) ? parsed.rb.map(String).slice(-30) : [];
    base.bt = {
      R: Array.isArray(parsed.bt?.R) ? parsed.bt.R.map(normalizeBatter).filter(Boolean).slice(0, 12) : base.bt.R,
      O: Array.isArray(parsed.bt?.O) ? parsed.bt.O.map(normalizeBatter).filter(Boolean).slice(0, 12) : base.bt.O
    };
    base.bw = {
      R: Array.isArray(parsed.bw?.R) ? parsed.bw.R.map(normalizeBowler).filter(Boolean).slice(0, 10) : base.bw.R,
      O: Array.isArray(parsed.bw?.O) ? parsed.bw.O.map(normalizeBowler).filter(Boolean).slice(0, 10) : base.bw.O
    };
    base.fw = {
      R: Array.isArray(parsed.fw?.R) ? parsed.fw.R.map(String).slice(0, 10) : [],
      O: Array.isArray(parsed.fw?.O) ? parsed.fw.O.map(String).slice(0, 10) : []
    };
    base.ph = Array.isArray(parsed.ph) ? parsed.ph.map(normalizePartnershipItem).filter(Boolean).slice(0, 20) : [];
    base.oh = Array.isArray(parsed.oh) ? parsed.oh.map(normalizeOverHistoryItem).filter(Boolean).slice(0, 100) : [];
    base.oc = parsed.oc ? 1 : 0;
    base.ts = safeNum(parsed.ts, Date.now());
    return base;
  } catch (_) {
    return null;
  }
}

function ensureBatter(state, key, name) {
  const clean = safeStr(name);
  if (!clean) return null;
  const list = state.bt[key];
  let row = list.find(x => x.n.toLowerCase() === clean.toLowerCase());
  if (!row) {
    row = { n: clean, r: 0, b: 0, f4: 0, f6: 0, out: 'not out' };
    if (list.length < 12) list.push(row);
  } else if (row.out === 'retired hurt') {
    row.out = 'not out';
  }
  return row;
}

function ensureBowler(state, bowlKey, name) {
  const clean = safeStr(name);
  if (!clean) return null;
  const list = state.bw[bowlKey];
  let row = list.find(x => x.n.toLowerCase() === clean.toLowerCase());
  if (!row) {
    row = { n: clean, b: 0, m: 0, r: 0, w: 0 };
    if (list.length < 10) list.push(row);
  }
  return row;
}

export function swapLiveStrike(state) {
  const next = cloneState(state);
  const tmp = next.str;
  next.str = next.nstr;
  next.nstr = tmp;
  next.ts = Date.now();
  return next;
}

export function renameOrReplaceLivePlayer(state, role, newName, mode = 'RENAME') {
  const clean = safeStr(newName);
  if (!clean) return cloneState(state);
  const next = cloneState(state);
  const batKey = sideKey(next.bat);
  const bowlKey = otherSideKey(batKey);
  const r = String(role || 'STR').toUpperCase();

  if (r === 'STR' || r === 'NSTR') {
    const oldName = r === 'STR' ? next.str : next.nstr;
    if (mode === 'RENAME' && oldName) {
      const targetRow = next.bt[batKey].find(x => x.n.toLowerCase() === oldName.toLowerCase());
      if (targetRow) targetRow.n = clean;
      if (next.pt?.b1 && next.pt.b1.toLowerCase() === oldName.toLowerCase()) next.pt.b1 = clean;
      if (next.pt?.b2 && next.pt.b2.toLowerCase() === oldName.toLowerCase()) next.pt.b2 = clean;
      (next.ph || []).forEach(p => {
        if (p.k === batKey && p.b1.toLowerCase() === oldName.toLowerCase()) p.b1 = clean;
        if (p.k === batKey && p.b2.toLowerCase() === oldName.toLowerCase()) p.b2 = clean;
      });
    }
    if (r === 'STR') next.str = clean;
    else next.nstr = clean;
    ensureBatter(next, batKey, clean);
    if (mode !== 'RENAME') {
      if (r === 'STR') next.pt.b1 = clean;
      else next.pt.b2 = clean;
    }
  } else if (r === 'BWL') {
    const oldBwl = next.bwl;
    if (mode === 'RENAME' && oldBwl) {
      const bwRow = next.bw[bowlKey].find(x => x.n.toLowerCase() === oldBwl.toLowerCase());
      if (bwRow) bwRow.n = clean;
      (next.oh || []).forEach(o => {
        if (o.k === batKey && o.b.toLowerCase() === oldBwl.toLowerCase()) o.b = clean;
      });
    }
    next.bwl = clean;
    ensureBowler(next, bowlKey, clean);
    next.oc = 0;
  }

  next.ev = `${r === 'BWL' ? 'Bowler' : 'Batter'} updated: ${clean}`;
  next.ts = Date.now();
  return next;
}

export function retireLiveBatter(state, { who = 'STR', nextBatter = '', status = 'retired hurt' } = {}) {
  const next = cloneState(state);
  const batKey = sideKey(next.bat);
  const slot = String(who || 'STR').toUpperCase() === 'NSTR' ? 'NSTR' : 'STR';
  const leavingName = slot === 'STR' ? next.str : next.nstr;
  if (leavingName) {
    const row = next.bt[batKey].find(x => x.n.toLowerCase() === leavingName.toLowerCase());
    if (row) row.out = safeStr(status, 'retired hurt');
  }
  const incoming = safeStr(nextBatter);
  if (incoming) ensureBatter(next, batKey, incoming);
  if (slot === 'STR') {
    next.str = incoming;
    next.pt.b1 = incoming || next.pt.b1;
  } else {
    next.nstr = incoming;
    next.pt.b2 = incoming || next.pt.b2;
  }
  next.ev = `${leavingName || 'Batter'} ${status}${incoming ? ` · ${incoming} in` : ''}`;
  next.ts = Date.now();
  return next;
}

export function setLiveCreasePlayers(state, { striker, nonStriker, bowler, battingSide, oversLimit, target, tossWinner, tossDecision } = {}) {
  const next = cloneState(state);
  if (oversLimit !== undefined) next.ov = Math.max(1, Math.min(50, safeNum(oversLimit, next.ov) || next.ov));
  if (target !== undefined) next.tgt = Math.max(0, safeNum(target, next.tgt));
  if (tossWinner !== undefined) next.tw = safeStr(tossWinner).toUpperCase().startsWith('O') ? 'OPP' : safeStr(tossWinner).toUpperCase() === 'RDM' ? 'RDM' : next.tw;
  if (tossDecision !== undefined) next.td = safeStr(tossDecision).toUpperCase().startsWith('BOWL') ? 'BOWL' : safeStr(tossDecision).toUpperCase().startsWith('BAT') ? 'BAT' : next.td;
  if (battingSide) next.bat = sideKey(battingSide) === 'R' ? 'RDM' : 'OPP';

  const batKey = sideKey(next.bat);
  const bowlKey = otherSideKey(batKey);
  if (striker !== undefined) {
    next.str = safeStr(striker);
    ensureBatter(next, batKey, next.str);
    next.pt.b1 = next.str;
  }
  if (nonStriker !== undefined) {
    next.nstr = safeStr(nonStriker);
    ensureBatter(next, batKey, next.nstr);
    next.pt.b2 = next.nstr;
  }
  if (bowler !== undefined) {
    next.bwl = safeStr(bowler);
    ensureBowler(next, bowlKey, next.bwl);
    next.oc = 0;
  }
  next.ts = Date.now();
  return next;
}

function ballShortCode(runs, extraType, isWicket) {
  const r = Math.max(0, safeNum(runs));
  if (isWicket) {
    if (extraType === 'WD') return r > 0 ? `W+${1 + r}wd` : 'W+wd';
    if (extraType === 'NB') return r > 0 ? `W+${1 + r}nb` : 'W+nb';
    return r > 0 ? `W+${r}` : 'W';
  }
  if (extraType === 'WD') return `${1 + r}wd`;
  if (extraType === 'NB') return `${1 + r}nb`;
  if (extraType === 'B') return `${Math.max(1, r)}b`;
  if (extraType === 'LB') return `${Math.max(1, r)}lb`;
  if (extraType === 'PEN') return `${Math.max(1, r)}pen`;
  return String(r);
}

export function recordLiveBall(state, {
  runs = 0,
  extraType = 'NONE', // 'NONE' | 'WD' | 'NB' | 'B' | 'LB' | 'PEN'
  nbBye = false,
  isWicket = false,
  dismissal = 'b',
  fielder = '',
  outSide = 'STR', // 'STR' | 'NSTR'
  nextBatter = '',
  bowler = '',
  striker = '',
  nonStriker = '',
  commentary = ''
} = {}) {
  const next = cloneState(state);
  const batKey = sideKey(next.bat);
  const bowlKey = otherSideKey(batKey);
  if (striker) next.str = safeStr(striker);
  if (nonStriker) next.nstr = safeStr(nonStriker);
  if (bowler) next.bwl = safeStr(bowler);

  const side = next.s[batKey];
  const strikerRow = ensureBatter(next, batKey, next.str);
  const nonStrikerRow = ensureBatter(next, batKey, next.nstr);
  const bowlerRow = ensureBowler(next, bowlKey, next.bwl);

  const exType = String(extraType || 'NONE').toUpperCase();
  const rawRuns = Math.max(0, Math.min(12, Math.floor(Number(runs) || 0)));
  const isWide = exType === 'WD';
  const isNoBall = exType === 'NB';
  const isBye = exType === 'B';
  const isLegBye = exType === 'LB';
  const isPenalty = exType === 'PEN';
  const isLegal = !isWide && !isNoBall && !isPenalty;

  let totalRunsAdded = rawRuns;
  let batterRunsAdded = 0;
  let batterBallAdded = 0;
  let bowlerRunsAdded = 0;
  let extraPenalty = 0;

  if (isPenalty) {
    const penRuns = Math.max(1, rawRuns || 5);
    totalRunsAdded = penRuns;
    side.x.p = safeNum(side.x.p) + penRuns;
  } else if (isWide) {
    extraPenalty = 1 + rawRuns;
    totalRunsAdded = extraPenalty;
    bowlerRunsAdded = extraPenalty;
    side.x.wd += extraPenalty;
  } else if (isNoBall) {
    extraPenalty = 1;
    totalRunsAdded = 1 + rawRuns;
    batterRunsAdded = nbBye ? 0 : rawRuns;
    batterBallAdded = 1;
    bowlerRunsAdded = 1 + (nbBye ? 0 : rawRuns);
    side.x.nb += 1;
    if (nbBye && rawRuns > 0) side.x.b += rawRuns;
  } else if (isBye) {
    const byeRuns = Math.max(1, rawRuns);
    totalRunsAdded = byeRuns;
    batterBallAdded = 1;
    side.x.b += byeRuns;
  } else if (isLegBye) {
    const lbRuns = Math.max(1, rawRuns);
    totalRunsAdded = lbRuns;
    batterBallAdded = 1;
    side.x.lb += lbRuns;
  } else {
    totalRunsAdded = rawRuns;
    batterRunsAdded = rawRuns;
    batterBallAdded = 1;
    bowlerRunsAdded = rawRuns;
  }

  side.r += totalRunsAdded;
  if (isLegal) side.b += 1;
  next.pt.r += totalRunsAdded;
  if (isLegal) next.pt.b += 1;
  if (!next.pt.b1) next.pt.b1 = next.str;
  if (!next.pt.b2) next.pt.b2 = next.nstr;

  if (strikerRow) {
    strikerRow.r += batterRunsAdded;
    strikerRow.b += batterBallAdded;
    if (batterRunsAdded === 4) strikerRow.f4 += 1;
    if (batterRunsAdded === 6) strikerRow.f6 += 1;
  }

  if (bowlerRow) {
    bowlerRow.r += bowlerRunsAdded;
    if (isLegal) bowlerRow.b += 1;
  }

  const normalizedRun = (isBye || isLegBye) ? Math.max(1, rawRuns) : (isPenalty ? Math.max(1, rawRuns || 5) : rawRuns);
  const code = ballShortCode(normalizedRun, exType, isWicket);
  next.co.push(code);
  next.cor = safeNum(next.cor) + totalRunsAdded;
  if (isWicket) next.cow = safeNum(next.cow) + 1;
  next.oc = 0;

  const ovLabel = ballsToOvers(side.b);
  const strikerName = next.str || 'Batter';
  const nonStrikerName = next.nstr || 'Batter 2';
  const bowlerName = next.bwl || 'Bowler';
  const fielderClean = safeStr(fielder);
  let outBatterName = strikerName;

  if (isWicket) {
    side.w = Math.min(10, side.w + 1);
    const how = safeStr(dismissal, 'b').toLowerCase();
    const isRunOut = /run\s*out/i.test(how);
    const isRetiredOut = /retire/i.test(how);
    const outTargetSlot = (isRunOut && String(outSide || 'STR').toUpperCase() === 'NSTR') ? 'NSTR' : 'STR';
    outBatterName = outTargetSlot === 'NSTR' ? nonStrikerName : strikerName;
    const targetRow = outTargetSlot === 'NSTR' ? nonStrikerRow : strikerRow;

    if (bowlerRow && !isRunOut && !isRetiredOut) {
      bowlerRow.w += 1;
    }
    if (targetRow) {
      if (isRetiredOut) targetRow.out = 'retired out';
      else if (isRunOut) targetRow.out = fielderClean ? `run out (${fielderClean})` : 'run out';
      else if (how === 'c&b' || /c\s*&\s*b/i.test(how)) targetRow.out = `c & b ${bowlerName}`;
      else if (/caught|^c$/i.test(how)) targetRow.out = fielderClean ? `c ${fielderClean} b ${bowlerName}` : `c sub b ${bowlerName}`;
      else if (/lbw/i.test(how)) targetRow.out = `lbw b ${bowlerName}`;
      else if (/stump|^st$/i.test(how)) targetRow.out = fielderClean ? `st ${fielderClean} b ${bowlerName}` : `st b ${bowlerName}`;
      else if (/hit/i.test(how)) targetRow.out = `hit wicket b ${bowlerName}`;
      else targetRow.out = `b ${bowlerName}`;
    }

    next.fw[batKey].push(`${side.r}-${side.w} (${outBatterName}, ${ovLabel} ov)`);
    next.ph = next.ph || [];
    next.ph.push({
      i: next.inn,
      k: batKey,
      w: side.w,
      b1: next.pt.b1 || strikerName,
      b2: next.pt.b2 || nonStrikerName,
      r: next.pt.r,
      b: next.pt.b
    });

    const incoming = safeStr(nextBatter);
    if (outTargetSlot === 'NSTR') {
      next.nstr = incoming;
      if (incoming) ensureBatter(next, batKey, incoming);
    } else {
      next.str = incoming;
      if (incoming) ensureBatter(next, batKey, incoming);
    }

    if (rawRuns % 2 === 1 && next.str && next.nstr) {
      const tmp = next.str;
      next.str = next.nstr;
      next.nstr = tmp;
    }

    next.pt = { r: 0, b: 0, b1: next.str || 'Batter 1', b2: next.nstr || 'Batter 2' };
  } else {
    if (rawRuns % 2 === 1 && next.str && next.nstr) {
      const tmp = next.str;
      next.str = next.nstr;
      next.nstr = tmp;
    }
  }

  const eventLabel = commentary
    ? safeStr(commentary)
    : isWicket
      ? `WICKET! ${outBatterName} out (${ovLabel} ov)`
      : isPenalty
        ? `Penalty +${totalRunsAdded} runs`
        : isWide
          ? `Wide ball${rawRuns > 0 ? ` + ${rawRuns}` : ''} (${extraPenalty} extra${extraPenalty > 1 ? 's' : ''})`
          : isNoBall
            ? `No ball + ${rawRuns} run${rawRuns === 1 ? '' : 's'}`
            : isBye
              ? `${normalizedRun} Bye${normalizedRun > 1 ? 's' : ''}`
              : isLegBye
                ? `${normalizedRun} Leg Bye${normalizedRun > 1 ? 's' : ''}`
                : rawRuns === 6
                  ? `SIX! ${strikerName} hits 6 off ${bowlerName}`
                  : rawRuns === 4
                    ? `FOUR! ${strikerName} hits 4 off ${bowlerName}`
                    : rawRuns === 0
                      ? `Dot ball · ${bowlerName} to ${strikerName}`
                      : `${rawRuns} run${rawRuns === 1 ? '' : 's'} · ${strikerName}`;

  next.rb.push(`${ovLabel}|${code}|${strikerName}|${bowlerName}|${eventLabel.slice(0, 60)}`);
  if (next.rb.length > 30) next.rb = next.rb.slice(-30);
  next.ev = `${ovLabel} · ${eventLabel}`;

  // End-of-over check
  if (isLegal && side.b > 0 && side.b % 6 === 0) {
    const overNum = Math.floor(side.b / 6);
    const recentOver = next.co.slice();
    const maiden = recentOver.length >= 6 && safeNum(next.cor) === 0;
    if (maiden && bowlerRow) bowlerRow.m += 1;

    next.oh = next.oh || [];
    next.oh.push({
      i: next.inn,
      k: batKey,
      o: overNum,
      b: bowlerName,
      r: safeNum(next.cor),
      w: safeNum(next.cow),
      m: maiden ? 1 : 0,
      t: side.r,
      wt: side.w,
      c: recentOver.slice(0, 14)
    });

    if (next.str && next.nstr) {
      const tmp = next.str;
      next.str = next.nstr;
      next.nstr = tmp;
    }
    next.co = [];
    next.cor = 0;
    next.cow = 0;
    next.oc = 1;
  }

  next.ts = Date.now();
  return next;
}

export function switchLiveInnings(state, { striker = '', nonStriker = '', bowler = '' } = {}) {
  const next = cloneState(state);
  const prevBatKey = sideKey(next.bat);
  const prevSide = next.s[prevBatKey];

  // Close unfinished partnership if runs/balls exist
  if ((next.pt.r > 0 || next.pt.b > 0) && (next.str || next.nstr)) {
    next.ph = next.ph || [];
    next.ph.push({
      i: next.inn,
      k: prevBatKey,
      w: prevSide.w + 1,
      b1: next.pt.b1 || next.str || 'Batter 1',
      b2: next.pt.b2 || next.nstr || 'Batter 2',
      r: next.pt.r,
      b: next.pt.b
    });
  }
  // Close partial last over if any balls bowled in current over
  if (next.co.length > 0) {
    next.oh = next.oh || [];
    next.oh.push({
      i: next.inn,
      k: prevBatKey,
      o: Math.floor(prevSide.b / 6) + 1,
      b: next.bwl || 'Bowler',
      r: safeNum(next.cor),
      w: safeNum(next.cow),
      m: 0,
      t: prevSide.r,
      wt: prevSide.w,
      c: next.co.slice(0, 14)
    });
  }

  const newBatKey = otherSideKey(prevBatKey);
  const firstInnRuns = prevSide.r;
  next.inn = 2;
  next.bat = newBatKey === 'R' ? 'RDM' : 'OPP';
  next.tgt = firstInnRuns + 1;
  next.co = [];
  next.cor = 0;
  next.cow = 0;
  next.oc = 0;
  next.str = safeStr(striker);
  next.nstr = safeStr(nonStriker);
  next.bwl = safeStr(bowler);
  next.pt = { r: 0, b: 0, b1: next.str, b2: next.nstr };
  if (next.str) ensureBatter(next, newBatKey, next.str);
  if (next.nstr) ensureBatter(next, newBatKey, next.nstr);
  if (next.bwl) ensureBowler(next, prevBatKey, next.bwl);
  next.ev = `2nd Innings started · Target ${next.tgt}`;
  next.ts = Date.now();
  return next;
}

function totalExtras(ex) {
  return safeNum(ex?.wd) + safeNum(ex?.nb) + safeNum(ex?.b) + safeNum(ex?.lb) + safeNum(ex?.p);
}

function formatBattingText(state, oppName = 'Opponent') {
  const blocks = [];
  const renderSide = (key, title) => {
    const rows = state.bt[key] || [];
    const side = state.s[key];
    const hasActivity = rows.length > 0 || side.r > 0 || side.b > 0;
    if (!hasActivity) return;
    const activeBatKey = sideKey(state.bat);
    const lines = rows.map(b => {
      const sr = b.b > 0 ? ((b.r / b.b) * 100).toFixed(1) : '0.0';
      const star = activeBatKey === key && state.str && b.n.toLowerCase() === state.str.toLowerCase() ? '*' : '';
      return `${b.n}${star} — ${b.r} (${b.b}b, ${b.f4}×4, ${b.f6}×6, SR ${sr}) [${b.out}]`;
    });
    const exTot = totalExtras(side.x);
    const penStr = side.x.p ? `, Pen ${side.x.p}` : '';
    lines.push(`Extras: ${exTot} (Wd ${side.x.wd}, Nb ${side.x.nb}, B ${side.x.b}, Lb ${side.x.lb}${penStr})`);
    blocks.push(`[${title} BATTING]\n${lines.join('\n')}`);
  };
  renderSide('R', 'RDM');
  renderSide('O', oppName.toUpperCase());
  return blocks.join('\n\n').slice(0, 7900);
}

function formatBowlingText(state, oppName = 'Opponent') {
  const blocks = [];
  const renderSide = (key, title) => {
    const rows = state.bw[key] || [];
    if (!rows.length) return;
    const lines = rows.map(bw => {
      const ov = ballsToOvers(bw.b);
      const econ = bw.b > 0 ? (bw.r / (bw.b / 6)).toFixed(2) : '0.00';
      return `${bw.n} — ${ov}-${bw.m}-${bw.r}-${bw.w} (Econ ${econ})`;
    });
    blocks.push(`[${title} BOWLING]\n${lines.join('\n')}`);
  };
  renderSide('O', oppName.toUpperCase());
  renderSide('R', 'RDM');
  return blocks.join('\n\n').slice(0, 7900);
}

function formatFowText(state, oppName = 'Opponent') {
  const blocks = [];
  if (state.fw.R?.length) blocks.push(`[RDM FOW]\n${state.fw.R.join('\n')}`);
  if (state.fw.O?.length) blocks.push(`[${oppName.toUpperCase()} FOW]\n${state.fw.O.join('\n')}`);
  return blocks.join('\n\n').slice(0, 3900);
}

function formatPartnershipsField(state) {
  const readable = [];
  if (state.str || state.nstr) {
    readable.push(`${state.str || 'Batter 1'} & ${state.nstr || 'Batter 2'}: ${state.pt.r} (${state.pt.b} balls)`);
  }
  if (state.ev) readable.push(state.ev);
  const humanText = readable.join('\n');

  const compact = cloneState(state);
  let jsonStr = JSON.stringify(compact);
  while (humanText.length + jsonStr.length + 18 > 3820 && compact.rb.length > 6) {
    compact.rb.shift();
    jsonStr = JSON.stringify(compact);
  }
  if (humanText.length + jsonStr.length + 18 > 3820 && compact.oh?.length > 12) {
    for (let i = 0; i < compact.oh.length - 8; i++) {
      if (compact.oh[i]?.c?.length) compact.oh[i].c = [];
    }
    jsonStr = JSON.stringify(compact);
  }
  if (humanText.length + jsonStr.length + 18 > 3850) {
    compact.rb = compact.rb.slice(-4);
    jsonStr = JSON.stringify(compact);
  }
  return `${humanText ? humanText + '\n' : ''}[[RDM_LIVE:${jsonStr}]]`.slice(0, 3980);
}

export function buildMatchLivePatch(match = {}, state, { complete = false, result = '', margin = '', potm = '' } = {}) {
  const oppName = safeStr(match.opponent, 'Opponent');
  const rSide = state.s.R;
  const oSide = state.s.O;
  const rEx = totalExtras(rSide.x);
  const oEx = totalExtras(oSide.x);

  const patch = {
    overs: state.ov,
    matchStatus: complete ? 'COMPLETED' : 'LIVE',
    status: complete ? 'RESULT' : 'LIVE',
    ourScore: `${rSide.r}/${rSide.w}`,
    ourOvers: ballsToOvers(rSide.b),
    ourWickets: rSide.w,
    ourExtras: rEx,
    oppScore: `${oSide.r}/${oSide.w}`,
    oppOvers: ballsToOvers(oSide.b),
    oppWickets: oSide.w,
    oppExtras: oEx,
    batting: formatBattingText(state, oppName),
    bowling: formatBowlingText(state, oppName),
    fow: formatFowText(state, oppName),
    partnerships: formatPartnershipsField(state),
    updatedMs: Date.now()
  };

  if (state.tw) patch.tossWinner = state.tw === 'OPP' ? 'OPPONENT' : 'RDM';
  if (state.td) patch.tossDecision = state.td === 'BOWL' ? 'BOWLING' : 'BATTING';

  if (complete) {
    let autoRes = safeStr(result);
    let autoMargin = safeStr(margin);
    if (!autoRes) {
      if (rSide.r > oSide.r) {
        autoRes = 'RDM WON';
        if (!autoMargin) {
          autoMargin = sideKey(state.bat) === 'R'
            ? `by ${Math.max(1, 10 - rSide.w)} wicket${10 - rSide.w === 1 ? '' : 's'}`
            : `by ${rSide.r - oSide.r} run${rSide.r - oSide.r === 1 ? '' : 's'}`;
        }
      } else if (oSide.r > rSide.r) {
        autoRes = 'RDM LOST';
        if (!autoMargin) {
          autoMargin = sideKey(state.bat) === 'O'
            ? `by ${Math.max(1, 10 - oSide.w)} wicket${10 - oSide.w === 1 ? '' : 's'}`
            : `by ${oSide.r - rSide.r} run${oSide.r - rSide.r === 1 ? '' : 's'}`;
        }
      } else {
        autoRes = 'TIE';
      }
    }
    patch.result = autoRes;
    if (autoMargin) patch.margin = autoMargin;
    if (potm !== undefined) patch.potm = safeStr(potm);
  }

  return patch;
}

export function computeLiveMatchStrategy(match = {}) {
  const oppName = safeStr(match.opponent, 'Opponent');
  const live = parseLiveMatchState(match);
  const oversLimit = Math.max(1, safeNum(live?.ov ?? match.overs, 20) || 20);
  const maxBalls = oversLimit * 6;

  const rParsed = parseScoreParts(match.ourScore, match.ourWickets);
  const oParsed = parseScoreParts(match.oppScore, match.oppWickets);
  const rSide = live ? live.s.R : { r: rParsed.runs, w: rParsed.wickets, b: oversToBalls(match.ourOvers), x: { wd: safeNum(match.ourExtras), nb: 0, b: 0, lb: 0, p: 0 } };
  const oSide = live ? live.s.O : { r: oParsed.runs, w: oParsed.wickets, b: oversToBalls(match.oppOvers), x: { wd: safeNum(match.oppExtras), nb: 0, b: 0, lb: 0, p: 0 } };

  const batKey = live ? sideKey(live.bat) : (rSide.b > 0 && oSide.b === 0 ? 'R' : oSide.b > 0 && rSide.b === 0 ? 'O' : 'R');
  const activeSide = batKey === 'R' ? rSide : oSide;
  const firstSide = batKey === 'R' ? oSide : rSide;
  const innings = live?.inn || ((rSide.b > 0 && oSide.b > 0) ? 2 : 1);
  const target = live?.tgt || (innings === 2 && firstSide.r > 0 ? firstSide.r + 1 : 0);

  const battingTeam = batKey === 'R' ? 'RDM' : oppName;
  const bowlingTeam = batKey === 'R' ? oppName : 'RDM';

  const crr = activeSide.b > 0 ? (activeSide.r / (activeSide.b / 6)) : 0;
  const ballsRemaining = Math.max(0, maxBalls - activeSide.b);
  const wicketsInHand = Math.max(0, 10 - activeSide.w);

  let runsNeeded = 0;
  let rrr = 0;
  let equation = '';
  let verdict = '';
  let tone = 'neutral';
  let momentumPct = 50;
  let projectedScore = activeSide.b > 0 ? Math.round(crr * oversLimit) : oversLimit * 8;
  projectedScore = Math.max(activeSide.r, projectedScore);

  const progressRatio = maxBalls > 0 ? activeSide.b / maxBalls : 0;
  const phase = progressRatio <= 0.3 ? 'Powerplay' : progressRatio <= 0.75 ? 'Middle Overs' : 'Death Overs';

  if (innings === 2 && target > 0) {
    runsNeeded = Math.max(0, target - activeSide.r);
    rrr = ballsRemaining > 0 ? (runsNeeded / (ballsRemaining / 6)) : (runsNeeded > 0 ? 99.99 : 0);
    if (runsNeeded === 0) {
      equation = `${battingTeam} reached the target of ${target}!`;
      verdict = `${battingTeam} Winning Target Achieved`;
      tone = batKey === 'R' ? 'win' : 'loss';
      momentumPct = batKey === 'R' ? 98 : 2;
    } else if (ballsRemaining === 0 || wicketsInHand === 0) {
      equation = `${bowlingTeam} defend ${target - 1} · Short by ${runsNeeded} run${runsNeeded === 1 ? '' : 's'}`;
      verdict = `${bowlingTeam} Ahead at Close`;
      tone = batKey === 'R' ? 'loss' : 'win';
      momentumPct = batKey === 'R' ? 5 : 95;
    } else {
      equation = `${battingTeam} need ${runsNeeded} run${runsNeeded === 1 ? '' : 's'} from ${ballsRemaining} ball${ballsRemaining === 1 ? '' : 's'} · RRR ${rrr.toFixed(2)}`;
      const rateDiff = (crr || rrr) - rrr;
      const wicketBoost = (wicketsInHand - 5) * 4.5;
      const rawBatWin = Math.max(6, Math.min(94, Math.round(50 + rateDiff * 9 + wicketBoost)));
      momentumPct = batKey === 'R' ? rawBatWin : 100 - rawBatWin;
      if (rrr <= 6.5 && wicketsInHand >= 5) {
        verdict = `${battingTeam} in Control · Easy Chase`;
        tone = batKey === 'R' ? 'win' : 'loss';
      } else if (rateDiff >= 0.75 && wicketsInHand >= 4) {
        verdict = `${battingTeam} Ahead of Required Rate`;
        tone = batKey === 'R' ? 'win' : 'loss';
      } else if (rrr > 12 || wicketsInHand <= 2) {
        verdict = `${bowlingTeam} on Top · Steep Ask (${rrr.toFixed(2)} RPO)`;
        tone = batKey === 'R' ? 'loss' : 'win';
      } else {
        verdict = `Tight Finish · ${rrr.toFixed(2)} RPO Required`;
        tone = 'neutral';
      }
    }
  } else {
    equation = `${battingTeam} ${activeSide.r}/${activeSide.w} (${ballsToOvers(activeSide.b)} / ${oversLimit} ov) · Proj ${projectedScore}`;
    const parRate = 7.5;
    const delta = (crr || 0) - parRate;
    const rawBatAdv = Math.max(15, Math.min(85, Math.round(50 + delta * 5 + (wicketsInHand - 6) * 3)));
    momentumPct = batKey === 'R' ? rawBatAdv : 100 - rawBatAdv;
    if (crr >= 9 && wicketsInHand >= 5) {
      verdict = `${phase} Acceleration · Projected ${projectedScore}`;
      tone = batKey === 'R' ? 'win' : 'loss';
    } else if (activeSide.w >= 5 && progressRatio < 0.6) {
      verdict = `Rebuilding Under Pressure · ${wicketsInHand} wkts left`;
      tone = batKey === 'R' ? 'loss' : 'win';
    } else {
      verdict = `${phase} · Current Rate ${crr.toFixed(2)} RPO`;
      tone = 'neutral';
    }
  }

  const recentTokens = (live?.rb || []).map(line => {
    const parts = String(line).split('|');
    return {
      over: parts[0] || '',
      code: parts[1] || '',
      batter: parts[2] || '',
      bowler: parts[3] || '',
      text: parts[4] || ''
    };
  });
  const countTokenRuns = tok => {
    const c = String(tok || '').toLowerCase();
    const m = c.match(/(\d+)/);
    return m ? Number(m[1]) : 0;
  };
  const last6 = recentTokens.slice(-6);
  const last12 = recentTokens.slice(-12);
  const last6Runs = last6.reduce((sum, x) => sum + countTokenRuns(x.code), 0);
  const last12Runs = last12.reduce((sum, x) => sum + countTokenRuns(x.code), 0);
  const last6Wkts = last6.filter(x => x.code.startsWith('W')).length;

  const strikerRow = live?.bt?.[batKey]?.find(b => b.n.toLowerCase() === (live.str || '').toLowerCase()) || null;
  const nonStrikerRow = live?.bt?.[batKey]?.find(b => b.n.toLowerCase() === (live.nstr || '').toLowerCase()) || null;
  const bowlKey = otherSideKey(batKey);
  const bowlerRow = live?.bw?.[bowlKey]?.find(b => b.n.toLowerCase() === (live.bwl || '').toLowerCase()) || null;

  const overHistory = live?.oh || [];
  const lastCompletedOver = overHistory.length ? overHistory[overHistory.length - 1] : null;
  const overJustCompleted = Boolean(live && live.oc && activeSide.b > 0 && activeSide.b % 6 === 0);

  return {
    hasLiveState: Boolean(live),
    live,
    oversLimit,
    maxBalls,
    innings,
    batKey,
    battingTeam,
    bowlingTeam,
    rSide,
    oSide,
    ourDisplay: `${rSide.r}/${rSide.w} (${ballsToOvers(rSide.b)} ov)`,
    oppDisplay: `${oSide.r}/${oSide.w} (${ballsToOvers(oSide.b)} ov)`,
    crr,
    crrText: crr.toFixed(2),
    rrr,
    rrrText: rrr > 0 ? rrr.toFixed(2) : '—',
    target,
    runsNeeded,
    ballsRemaining,
    wicketsInHand,
    projectedScore,
    phase,
    equation,
    verdict,
    tone,
    rdmMomentumPct: momentumPct,
    oppMomentumPct: 100 - momentumPct,
    thisOver: live?.co || [],
    thisOverRuns: live?.cor || 0,
    overJustCompleted,
    lastCompletedOver,
    overHistory,
    partnershipsHistory: live?.ph || [],
    recentBalls: recentTokens,
    last6Runs,
    last6Wkts,
    last12Runs,
    partnership: live?.pt || { r: 0, b: 0 },
    lastEvent: live?.ev || '',
    strikerRow,
    nonStrikerRow,
    bowlerRow,
    batters: live?.bt || { R: [], O: [] },
    bowlers: live?.bw || { R: [], O: [] },
    fow: live?.fw || { R: [], O: [] }
  };
}

export function buildScorerGraphsSvg(strat, oppName = 'Opponent') {
  const oh = Array.isArray(strat?.overHistory) ? strat.overHistory.slice() : [];
  const live = strat?.live;
  const activeKey = strat?.batKey || 'R';
  const curSide = activeKey === 'R' ? strat.rSide : strat.oSide;

  // Include active in-progress over as virtual bar if any ball bowled in current over
  const bars = oh.map(x => ({ ...x }));
  if (live && live.co?.length) {
    bars.push({
      i: live.inn,
      k: activeKey,
      o: Math.floor(curSide.b / 6) + 1,
      b: live.bwl || 'Bowler',
      r: safeNum(live.cor),
      w: safeNum(live.cow),
      m: 0,
      t: curSide.r,
      wt: curSide.w,
      c: live.co
    });
  }

  const rOvers = bars.filter(x => x.k === 'R').sort((a, b) => a.o - b.o);
  const oOvers = bars.filter(x => x.k === 'O').sort((a, b) => a.o - b.o);
  if (!rOvers.length && !oOvers.length) {
    return '<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';
  }

  // 1. Manhattan Bar Chart (selected active or dual)
  const displayOvers = (oOvers.length && rOvers.length)
    ? (activeKey === 'O' ? oOvers : rOvers)
    : (rOvers.length ? rOvers : oOvers);
  const displayName = displayOvers === rOvers ? 'RDM' : oppName;
  const maxBarRuns = Math.max(12, ...displayOvers.map(x => x.r));
  const w = 520;
  const h = 158;
  const padL = 28;
  const padB = 24;
  const padT = 16;
  const plotW = w - padL - 12;
  const plotH = h - padB - padT;
  const colW = Math.max(12, Math.min(34, plotW / Math.max(1, displayOvers.length)));
  const gap = Math.max(3, Math.min(8, colW * 0.22));
  const barW = Math.max(8, colW - gap);

  const barEls = displayOvers.map((ov, idx) => {
    const x = padL + idx * colW + gap * 0.5;
    const barH = Math.max(2, (ov.r / maxBarRuns) * plotH);
    const y = padT + plotH - barH;
    const fill = ov.w > 0 ? '#dc2626' : (displayOvers === rOvers ? '#1D4ED8' : '#0f766e');
    const wDots = ov.w > 0
      ? `<circle cx="${(x + barW / 2).toFixed(1)}" cy="${Math.max(7, y - 6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(x + barW / 2).toFixed(1)}" y="${Math.max(10, y - 3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${ov.w}</text>`
      : '';
    return `
      <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="3" fill="${fill}" opacity="0.9"></rect>
      <text x="${(x + barW / 2).toFixed(1)}" y="${(padT + plotH + 13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${ov.o}</text>
      ${wDots}
    `;
  }).join('');

  const manhattanSvg = `
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Manhattan · Runs Per Over (${displayName})</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">Red bar = Wicket in over</span>
      </div>
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Runs per over chart">
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${padL}" y1="${padT + plotH}" x2="${w - 8}" y2="${padT + plotH}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${padL - 4}" y="${padT + 8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${maxBarRuns}</text>
        <text x="${padL - 4}" y="${padT + plotH * 0.5 + 3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(maxBarRuns / 2)}</text>
        <text x="${padL - 4}" y="${padT + plotH}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${barEls}
      </svg>
    </div>
  `;

  // 2. Worm Cumulative Run Progression Chart
  const maxOverNum = Math.max(1, ...rOvers.map(x => x.o), ...oOvers.map(x => x.o));
  const maxTotal = Math.max(20, ...rOvers.map(x => x.t), ...oOvers.map(x => x.t));
  const toPts = list => {
    if (!list.length) return '';
    const pts = [[padL, padT + plotH]];
    list.forEach(ov => {
      const px = padL + (ov.o / maxOverNum) * (plotW - 8);
      const py = padT + plotH - (ov.t / maxTotal) * plotH;
      pts.push([px, py]);
    });
    return pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  };
  const rPts = toPts(rOvers);
  const oPts = toPts(oOvers);

  const wormSvg = `
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${rOvers.length ? '<span style="color:#1D4ED8;font-weight:700;">● RDM</span>' : ''}
          ${oOvers.length ? ' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● ' + oppName + '</span>' : ''}
        </span>
      </div>
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${padL}" y1="${padT + plotH}" x2="${w - 8}" y2="${padT + plotH}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${padL - 4}" y="${padT + 8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${maxTotal}</text>
        <text x="${padL - 4}" y="${padT + plotH * 0.5 + 3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(maxTotal / 2)}</text>
        <text x="${padL - 4}" y="${padT + plotH}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${rPts ? `<polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round" points="${rPts}"/>` : ''}
        ${oPts ? `<polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${rPts ? '5 3' : ''}" points="${oPts}"/>` : ''}
      </svg>
    </div>
  `;

  // 3. Over-by-Over Breakdown Table
  const listOvers = [...bars].reverse();
  const overRowsHtml = `
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <strong style="display:block;font-size:0.8rem;margin-bottom:6px;color:var(--brand-text);">Over-by-Over Breakdown</strong>
      <div class="stackList">
        ${listOvers.map(ov => `
          <div class="listRowItem" style="align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="min-width:90px;">
              <strong style="font-size:0.78rem;">${ov.k === 'R' ? 'RDM' : oppName} · Ov ${ov.o}</strong>
              <span style="display:block;font-size:0.7rem;color:var(--ink-muted);">${ov.b || 'Bowler'} · ${ov.r}r, ${ov.w}w</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
              ${(ov.c || []).map(tok => `<span class="ballChip ${tok.startsWith('W') ? 'is-wicket' : tok === '4' ? 'is-four' : tok === '6' ? 'is-six' : /wd|nb|b|lb|pen/i.test(tok) ? 'is-extra' : ''}">${tok}</span>`).join('')}
            </div>
            <strong class="num" style="font-size:0.78rem;">${ov.t}/${ov.wt}</strong>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  return `${manhattanSvg}${wormSvg}${overRowsHtml}`;
}

export function formatShareableScorecardText(match = {}, strat = null) {
  const st = strat || computeLiveMatchStrategy(match);
  const opp = safeStr(match.opponent, 'Opponent');
  const lines = [
    `🏏 *RDM vs ${opp}*`,
    match.date || match.venueName || match.venue ? `📅 ${[match.date, match.venueName || match.venue].filter(Boolean).join(' · ')}` : '',
    ``,
    `*Rehan Dominators Mahuawan:* ${st.ourDisplay}`,
    `*${opp}:* ${st.oppDisplay}`,
    st.equation ? `📊 ${st.equation}` : '',
    match.result ? `🏆 *Result:* ${match.result}${match.margin ? ' ' + match.margin : ''}` : ''
  ];

  const addTopBat = (rows, label) => {
    if (!rows?.length) return;
    const top = [...rows].sort((a, b) => b.r - a.r).slice(0, 3);
    lines.push(`*${label} Top Bat:* ` + top.map(x => `${x.n} ${x.r}(${x.b})`).join(' · '));
  };
  const addTopBowl = (rows, label) => {
    if (!rows?.length) return;
    const top = [...rows].sort((a, b) => (b.w - a.w) || (a.r - b.r)).slice(0, 3);
    lines.push(`*${label} Top Bowl:* ` + top.map(x => `${x.n} ${x.w}/${x.r} (${ballsToOvers(x.b)})`).join(' · '));
  };
  addTopBat(st.batters.R, 'RDM');
  addTopBowl(st.bowlers.O, opp);
  addTopBat(st.batters.O, opp);
  addTopBowl(st.bowlers.R, 'RDM');

  return lines.filter(Boolean).join('\n');
}

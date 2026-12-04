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
    x: { wd: ex, nb: 0, b: 0, lb: 0 }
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

export function createInitialLiveState(match = {}, opts = {}) {
  const oversLimit = Math.max(1, Math.min(50, safeNum(opts.oversLimit ?? match.overs, 20) || 20));
  const oppName = safeStr(match.opponent, 'Opponent');
  let bat = safeStr(opts.battingSide);
  if (!bat) {
    const tw = safeStr(match.tossWinner).toUpperCase();
    const td = safeStr(match.tossDecision).toUpperCase();
    if (tw === 'RDM' && td === 'BOWLING') bat = 'OPP';
    else if (tw === 'OPPONENT' && td === 'BATTING') bat = 'OPP';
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
    v: 1,
    inn,
    bat: batKey === 'R' ? 'RDM' : 'OPP',
    ov: oversLimit,
    tgt: target,
    str: defaultStriker,
    nstr: defaultNonStriker,
    bwl: defaultBowler,
    s: { R: rSide, O: oSide },
    pt: { r: 0, b: 0 },
    co: [],
    rb: [],
    bt,
    bw,
    fw: { R: [], O: [] },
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
          lb: safeNum(rParsed.x?.lb)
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
          lb: safeNum(oParsed.x?.lb)
        }
      }
    };
    base.pt = {
      r: safeNum(parsed.pt?.r),
      b: safeNum(parsed.pt?.b)
    };
    base.co = Array.isArray(parsed.co) ? parsed.co.map(String).slice(-12) : [];
    base.rb = Array.isArray(parsed.rb) ? parsed.rb.map(String).slice(-24) : [];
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

export function setLiveCreasePlayers(state, { striker, nonStriker, bowler, battingSide, oversLimit, target } = {}) {
  const next = cloneState(state);
  if (oversLimit !== undefined) next.ov = Math.max(1, Math.min(50, safeNum(oversLimit, next.ov) || next.ov));
  if (target !== undefined) next.tgt = Math.max(0, safeNum(target, next.tgt));
  if (battingSide) next.bat = sideKey(battingSide) === 'R' ? 'RDM' : 'OPP';

  const batKey = sideKey(next.bat);
  const bowlKey = otherSideKey(batKey);
  if (striker !== undefined) {
    next.str = safeStr(striker);
    ensureBatter(next, batKey, next.str);
  }
  if (nonStriker !== undefined) {
    next.nstr = safeStr(nonStriker);
    ensureBatter(next, batKey, next.nstr);
  }
  if (bowler !== undefined) {
    next.bwl = safeStr(bowler);
    ensureBowler(next, bowlKey, next.bwl);
  }
  next.ts = Date.now();
  return next;
}

function ballShortCode(runs, extraType, isWicket) {
  const r = Math.max(0, safeNum(runs));
  if (isWicket) return r > 0 ? `W+${r}` : 'W';
  if (extraType === 'WD') return `${1 + r}wd`;
  if (extraType === 'NB') return `${1 + r}nb`;
  if (extraType === 'B') return `${Math.max(1, r)}b`;
  if (extraType === 'LB') return `${Math.max(1, r)}lb`;
  return String(r);
}

export function recordLiveBall(state, {
  runs = 0,
  extraType = 'NONE', // 'NONE' | 'WD' | 'NB' | 'B' | 'LB'
  isWicket = false,
  dismissal = 'b',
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
  ensureBatter(next, batKey, next.nstr);
  const bowlerRow = ensureBowler(next, bowlKey, next.bwl);

  const exType = String(extraType || 'NONE').toUpperCase();
  const rawRuns = Math.max(0, Math.min(7, Math.floor(Number(runs) || 0)));
  const isWide = exType === 'WD';
  const isNoBall = exType === 'NB';
  const isBye = exType === 'B';
  const isLegBye = exType === 'LB';
  const isLegal = !isWide && !isNoBall;

  let totalRunsAdded = rawRuns;
  let batterRunsAdded = 0;
  let batterBallAdded = 0;
  let bowlerRunsAdded = 0;
  let extraPenalty = 0;

  if (isWide) {
    extraPenalty = 1 + rawRuns;
    totalRunsAdded = extraPenalty;
    bowlerRunsAdded = extraPenalty;
    side.x.wd += extraPenalty;
  } else if (isNoBall) {
    extraPenalty = 1;
    totalRunsAdded = 1 + rawRuns;
    batterRunsAdded = rawRuns;
    batterBallAdded = 1;
    bowlerRunsAdded = 1 + rawRuns;
    side.x.nb += 1;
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

  const code = ballShortCode(isBye || isLegBye ? Math.max(1, rawRuns) : rawRuns, exType, isWicket);
  next.co.push(code);
  const ovLabel = ballsToOvers(side.b);
  const batterName = next.str || 'Batter';
  const bowlerName = next.bwl || 'Bowler';

  if (isWicket) {
    side.w = Math.min(10, side.w + 1);
    const how = safeStr(dismissal, 'out');
    const isRunOut = /run\s*out/i.test(how);
    if (bowlerRow && !isRunOut) {
      bowlerRow.w += 1;
    }
    if (strikerRow) {
      if (isRunOut) strikerRow.out = 'run out';
      else if (/caught|c\b/i.test(how)) strikerRow.out = `c & b ${bowlerName}`.replace(/^c & b/, `c sub b`);
      else if (/lbw/i.test(how)) strikerRow.out = `lbw b ${bowlerName}`;
      else if (/stump/i.test(how)) strikerRow.out = `st b ${bowlerName}`;
      else strikerRow.out = `b ${bowlerName}`;
    }
    next.fw[batKey].push(`${side.r}-${side.w} (${batterName}, ${ovLabel} ov)`);
    next.pt = { r: 0, b: 0 };
    const incoming = safeStr(nextBatter);
    if (incoming) {
      next.str = incoming;
      ensureBatter(next, batKey, incoming);
    } else {
      next.str = '';
    }
  } else {
    // Rotate strike on odd physical runs
    if (rawRuns % 2 === 1 && next.str && next.nstr) {
      const tmp = next.str;
      next.str = next.nstr;
      next.nstr = tmp;
    }
  }

  const eventLabel = commentary
    ? safeStr(commentary)
    : isWicket
      ? `WICKET! ${batterName} out (${ovLabel} ov)`
      : isWide
        ? `Wide ball (${extraPenalty} extra${extraPenalty > 1 ? 's' : ''})`
        : isNoBall
          ? `No ball + ${rawRuns} run${rawRuns === 1 ? '' : 's'}`
          : rawRuns === 6
            ? `SIX! ${batterName} hits 6 off ${bowlerName}`
            : rawRuns === 4
              ? `FOUR! ${batterName} hits 4 off ${bowlerName}`
              : rawRuns === 0
                ? `Dot ball · ${bowlerName} to ${batterName}`
                : `${rawRuns} run${rawRuns === 1 ? '' : 's'} · ${batterName}`;

  next.rb.push(`${ovLabel}|${code}|${batterName}|${bowlerName}|${eventLabel.slice(0, 60)}`);
  if (next.rb.length > 24) next.rb = next.rb.slice(-24);
  next.ev = `${ovLabel} · ${eventLabel}`;

  // End-of-over check
  if (isLegal && side.b > 0 && side.b % 6 === 0) {
    // Check if maiden over (last 6 legal balls had 0 bowler runs)
    const recentOver = next.co.slice();
    const maiden = recentOver.length >= 6 && recentOver.every(tok => tok === '0' || tok === 'W');
    if (maiden && bowlerRow) bowlerRow.m += 1;
    if (next.str && next.nstr) {
      const tmp = next.str;
      next.str = next.nstr;
      next.nstr = tmp;
    }
    next.co = [];
  }

  next.ts = Date.now();
  return next;
}

export function switchLiveInnings(state, { striker = '', nonStriker = '', bowler = '' } = {}) {
  const next = cloneState(state);
  const prevBatKey = sideKey(next.bat);
  const newBatKey = otherSideKey(prevBatKey);
  const firstInnRuns = next.s[prevBatKey].r;
  next.inn = 2;
  next.bat = newBatKey === 'R' ? 'RDM' : 'OPP';
  next.tgt = firstInnRuns + 1;
  next.co = [];
  next.pt = { r: 0, b: 0 };
  next.str = safeStr(striker);
  next.nstr = safeStr(nonStriker);
  next.bwl = safeStr(bowler);
  if (next.str) ensureBatter(next, newBatKey, next.str);
  if (next.nstr) ensureBatter(next, newBatKey, next.nstr);
  if (next.bwl) ensureBowler(next, prevBatKey, next.bwl);
  next.ev = `2nd Innings started · Target ${next.tgt}`;
  next.ts = Date.now();
  return next;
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
    const exTot = side.x.wd + side.x.nb + side.x.b + side.x.lb;
    lines.push(`Extras: ${exTot} (Wd ${side.x.wd}, Nb ${side.x.nb}, B ${side.x.b}, Lb ${side.x.lb})`);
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
  while (humanText.length + jsonStr.length + 18 > 3800 && compact.rb.length > 4) {
    compact.rb.shift();
    jsonStr = JSON.stringify(compact);
  }
  if (humanText.length + jsonStr.length + 18 > 3850) {
    compact.rb = compact.rb.slice(-6);
    jsonStr = JSON.stringify(compact);
  }
  return `${humanText ? humanText + '\n' : ''}[[RDM_LIVE:${jsonStr}]]`.slice(0, 3980);
}

export function buildMatchLivePatch(match = {}, state, { complete = false, result = '', margin = '', potm = '' } = {}) {
  const oppName = safeStr(match.opponent, 'Opponent');
  const rSide = state.s.R;
  const oSide = state.s.O;
  const rEx = rSide.x.wd + rSide.x.nb + rSide.x.b + rSide.x.lb;
  const oEx = oSide.x.wd + oSide.x.nb + oSide.x.b + oSide.x.lb;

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
  const rSide = live ? live.s.R : { r: rParsed.runs, w: rParsed.wickets, b: oversToBalls(match.ourOvers), x: { wd: safeNum(match.ourExtras), nb: 0, b: 0, lb: 0 } };
  const oSide = live ? live.s.O : { r: oParsed.runs, w: oParsed.wickets, b: oversToBalls(match.oppOvers), x: { wd: safeNum(match.oppExtras), nb: 0, b: 0, lb: 0 } };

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

  // Recent 6 / 12 ball breakdown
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

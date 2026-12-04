/* ==========================================================================
   REHAN DOMINATORS MAHUAWAN · LIVE SCORE ENGINE, STRATEGY & SCORER CONSOLE
   Shares the exact [[RDM_LIVE:...]] wire format with /android-web/src/utils/live-score.js
   so Website & Android APK synchronize ball-by-ball in real time via Firestore.
   ========================================================================== */
(() => {
  'use strict';

  const LIVE_MARKER_RE = /\[\[RDM_LIVE:([\s\S]*?)\]\]/;

  function safeStr(v, fallback = '') {
    return String(v ?? fallback).trim();
  }

  function safeNum(v, fallback = 0) {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  function escHtml(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function formatLabel(v) {
    if (typeof window.mini === 'function') return window.mini(v);
    return escHtml(v);
  }

  function stripLiveStateMarker(text = '') {
    return String(text || '').replace(LIVE_MARKER_RE, '').trim();
  }

  function ballsToOvers(legalBalls = 0) {
    const b = Math.max(0, Math.floor(Number(legalBalls) || 0));
    return `${Math.floor(b / 6)}.${b % 6}`;
  }

  function oversToBalls(oversStr = '0') {
    const raw = String(oversStr ?? '').trim();
    if (!raw) return 0;
    const m = raw.match(/^(\d+)(?:\.(\d))?/);
    if (!m) return 0;
    const ov = Number(m[1]) || 0;
    const rem = Math.min(5, Number(m[2]) || 0);
    return ov * 6 + rem;
  }

  function parseScoreParts(scoreStr = '', fallbackWickets = 0) {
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

  function createInitialLiveState(match = {}, opts = {}) {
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

  function parseLiveMatchState(match = {}) {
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

  function swapLiveStrike(state) {
    const next = cloneState(state);
    const tmp = next.str;
    next.str = next.nstr;
    next.nstr = tmp;
    next.ts = Date.now();
    return next;
  }

  function setLiveCreasePlayers(state, { striker, nonStriker, bowler, battingSide, oversLimit, target } = {}) {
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

  function recordLiveBall(state, {
    runs = 0,
    extraType = 'NONE',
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
        else if (/caught|c\b/i.test(how)) strikerRow.out = `c sub b ${bowlerName}`;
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

    if (isLegal && side.b > 0 && side.b % 6 === 0) {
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

  function switchLiveInnings(state, { striker = '', nonStriker = '', bowler = '' } = {}) {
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

  function buildMatchLivePatch(match = {}, state, { complete = false, result = '', margin = '', potm = '' } = {}) {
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

  function computeLiveMatchStrategy(match = {}) {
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

  function renderBallChipHtml(code = '') {
    const raw = String(code || '').trim();
    const cls = raw.startsWith('W')
      ? 'is-wicket'
      : raw === '4'
        ? 'is-four'
        : raw === '6'
          ? 'is-six'
          : /wd|nb|b|lb/i.test(raw)
            ? 'is-extra'
            : '';
    return `<span class="rdmBallChip ${cls}">${escHtml(raw)}</span>`;
  }

  window.RdmLiveScore = {
    stripLiveStateMarker,
    ballsToOvers,
    oversToBalls,
    parseScoreParts,
    createInitialLiveState,
    parseLiveMatchState,
    swapLiveStrike,
    setLiveCreasePlayers,
    recordLiveBall,
    switchLiveInnings,
    buildMatchLivePatch,
    computeLiveMatchStrategy,
    renderBallChipHtml
  };
  window.rdmStripLiveMarker = stripLiveStateMarker;

  /* ==================== ADMIN HELPER & LIVE SCORECARD MODAL ==================== */

  const liveUndoHistory = new Map();
  let openScorecardState = null;

  function isAdminSession() {
    return typeof rdmAdmin === 'function' ? Boolean(rdmAdmin()) : false;
  }

  function classifyMatch(m) {
    if (typeof window.rdmClassifyMatchStatus === 'function') return window.rdmClassifyMatchStatus(m);
    const s = String(m?.matchStatus || m?.status || '').toUpperCase();
    if (s === 'LIVE' || s === 'IN PROGRESS') return 'LIVE';
    if (s === 'CANCELLED') return 'CANCELLED';
    if (s === 'RESULT' || s === 'COMPLETED' || m?.result) return 'COMPLETED';
    return 'UPCOMING';
  }

  function buildPlayerDatalistOptions(liveState) {
    const names = new Set();
    const players = (typeof D !== 'undefined' && Array.isArray(D.players)) ? D.players : [];
    players.forEach(p => { if (p?.name) names.add(String(p.name).trim()); });
    (liveState?.bt?.R || []).forEach(b => { if (b?.n) names.add(b.n); });
    (liveState?.bt?.O || []).forEach(b => { if (b?.n) names.add(b.n); });
    (liveState?.bw?.R || []).forEach(b => { if (b?.n) names.add(b.n); });
    (liveState?.bw?.O || []).forEach(b => { if (b?.n) names.add(b.n); });
    return [...names].map(n => `<option value="${escHtml(n)}">`).join('');
  }

  function renderScorecardBodyHtml(m, activeTab = 'strategy') {
    const st = classifyMatch(m);
    const isLive = st === 'LIVE';
    const oppName = formatLabel(m.opponent || 'Opponent');
    const strat = computeLiveMatchStrategy(m);
    const rEx = strat.rSide.x.wd + strat.rSide.x.nb + strat.rSide.x.b + strat.rSide.x.lb;
    const oEx = strat.oSide.x.wd + strat.oSide.x.nb + strat.oSide.x.b + strat.oSide.x.lb;
    const cleanPartnerships = stripLiveStateMarker(m.partnerships || '');

    const renderBatTable = (rows, sideLabel, extrasObj, totalEx) => {
      if (!rows || !rows.length) return '';
      return `
        <div class="rdmScorerPanelBox">
          <strong class="rdmScorePanelHeading">${escHtml(sideLabel)} Batting</strong>
          <div class="rdmScorecardTableWrap">
            <table class="rdmScorecardTable">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${rows.map(b => {
                  const sr = b.b > 0 ? ((b.r / b.b) * 100).toFixed(1) : '0.0';
                  const isStr = isLive && strat.live?.str && b.n.toLowerCase() === strat.live.str.toLowerCase();
                  return `<tr><td><strong>${escHtml(b.n)}${isStr ? ' *' : ''}</strong><small>${escHtml(b.out || 'not out')}</small></td><td><strong>${b.r}</strong></td><td>${b.b}</td><td>${b.f4}</td><td>${b.f6}</td><td>${sr}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
          <div class="rdmScoreExtrasLine">Extras: ${totalEx} (Wd ${extrasObj.wd}, Nb ${extrasObj.nb}, B ${extrasObj.b}, Lb ${extrasObj.lb})</div>
        </div>
      `;
    };

    const renderBowlTable = (rows, sideLabel) => {
      if (!rows || !rows.length) return '';
      return `
        <div class="rdmScorerPanelBox">
          <strong class="rdmScorePanelHeading">${escHtml(sideLabel)} Bowling</strong>
          <div class="rdmScorecardTableWrap">
            <table class="rdmScorecardTable">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${rows.map(bw => {
                  const econ = bw.b > 0 ? (bw.r / (bw.b / 6)).toFixed(2) : '0.00';
                  return `<tr><td><strong>${escHtml(bw.n)}</strong></td><td>${ballsToOvers(bw.b)}</td><td>${bw.m}</td><td>${bw.r}</td><td><strong>${bw.w}</strong></td><td>${econ}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    };

    let tabHtml = '';
    if (activeTab === 'strategy') {
      tabHtml = `
        <div class="rdmLiveStrategyBanner ${strat.tone === 'win' ? 'is-win' : strat.tone === 'loss' ? 'is-loss' : ''}">
          <div class="rdmLiveStrategyEquation">${escHtml(strat.equation)}</div>
          <div class="rdmLiveStrategyVerdict">${escHtml(strat.verdict)}</div>
        </div>

        <div class="rdmScorerPanelBox">
          <div class="rdmLiveMomentumLabels">
            <span>RDM ${strat.rdmMomentumPct}%</span>
            <span>Match Momentum · ${escHtml(strat.phase)}</span>
            <span>${oppName} ${strat.oppMomentumPct}%</span>
          </div>
          <div class="rdmLiveMomentumBar">
            <div class="rdmLiveMomentumFillRdm" style="width:${strat.rdmMomentumPct}%;"></div>
            <div class="rdmLiveMomentumFillOpp" style="width:${strat.oppMomentumPct}%;"></div>
          </div>
        </div>

        <div class="rdmLiveMetricsGrid">
          <div class="rdmLiveMetricCell"><strong>${escHtml(strat.crrText)}</strong><span>Current RR</span></div>
          <div class="rdmLiveMetricCell"><strong>${escHtml(strat.rrrText)}</strong><span>Req RR</span></div>
          <div class="rdmLiveMetricCell"><strong>${strat.target > 0 ? strat.target : strat.projectedScore}</strong><span>${strat.target > 0 ? 'Target' : 'Projected'}</span></div>
          <div class="rdmLiveMetricCell"><strong>${strat.partnership.r} (${strat.partnership.b}b)</strong><span>Partnership</span></div>
        </div>

        ${strat.hasLiveState ? `
          <div class="rdmLiveCreaseRow">
            <div class="rdmLiveCreaseCell">
              <span>Striker *</span>
              <strong>${escHtml(strat.live.str || 'TBA')}</strong>
              <small>${strat.strikerRow ? `${strat.strikerRow.r} (${strat.strikerRow.b}b, ${strat.strikerRow.f4}×4, ${strat.strikerRow.f6}×6)` : 'At crease'}</small>
            </div>
            <div class="rdmLiveCreaseCell">
              <span>Non-Striker</span>
              <strong>${escHtml(strat.live.nstr || 'TBA')}</strong>
              <small>${strat.nonStrikerRow ? `${strat.nonStrikerRow.r} (${strat.nonStrikerRow.b}b)` : 'At crease'}</small>
            </div>
            <div class="rdmLiveCreaseCell">
              <span>Bowler</span>
              <strong>${escHtml(strat.live.bwl || 'TBA')}</strong>
              <small>${strat.bowlerRow ? `${ballsToOvers(strat.bowlerRow.b)}-${strat.bowlerRow.m}-${strat.bowlerRow.r}-${strat.bowlerRow.w}` : 'Bowling'}</small>
            </div>
          </div>
          ${strat.thisOver.length ? `
            <div class="rdmLiveOverRow">
              <span class="rdmLiveOverLabel">This Over</span>
              ${strat.thisOver.map(renderBallChipHtml).join('')}
            </div>
          ` : ''}
          <div class="rdmScorerPanelBox rdmLiveFormLine">
            Last 6 Balls: <strong>${strat.last6Runs} runs</strong> (${strat.last6Wkts} wkt${strat.last6Wkts === 1 ? '' : 's'}) · Last 12 Balls: <strong>${strat.last12Runs} runs</strong> · Wickets in hand: <strong>${strat.wicketsInHand}</strong>
          </div>
        ` : ''}

        <div class="rdmScorerPanelBox rdmLiveMetaBox">
          ${m.date ? `<div><strong>Schedule:</strong> ${escHtml([m.date, m.time, m.venueName || m.venue].filter(Boolean).join(' · '))}</div>` : ''}
          ${m.tossWinner && m.tossWinner !== 'NOT DECIDED' ? `<div><strong>Toss:</strong> ${escHtml(m.tossWinner)} opted to ${escHtml(m.tossDecision || 'bat')}</div>` : ''}
          ${m.result ? `<div><strong>Result:</strong> ${formatLabel(`${m.result}${m.margin ? ' · ' + m.margin : ''}`)}</div>` : ''}
          ${m.potm ? `<div><strong>Player of the Match:</strong> ${formatLabel(m.potm)}</div>` : ''}
        </div>
      `;
    } else if (activeTab === 'scorecard') {
      const hasTables = strat.batters.R.length || strat.batters.O.length || strat.bowlers.R.length || strat.bowlers.O.length;
      const fowHtml = (strat.fow.R.length || strat.fow.O.length) ? `
        <div class="rdmScorerPanelBox">
          <strong class="rdmScorePanelHeading">Fall of Wickets</strong>
          ${strat.fow.R.length ? `<div class="rdmScoreMetaRow"><strong>RDM:</strong> ${escHtml(strat.fow.R.join(' · '))}</div>` : ''}
          ${strat.fow.O.length ? `<div class="rdmScoreMetaRow"><strong>${oppName}:</strong> ${escHtml(strat.fow.O.join(' · '))}</div>` : ''}
        </div>
      ` : '';
      const fallbackBlocks = !hasTables ? `
        ${m.batting ? `<div class="rdmScorerPanelBox"><strong class="rdmScorePanelHeading">Batting</strong><pre class="rdmScorePre">${escHtml(m.batting)}</pre></div>` : ''}
        ${m.bowling ? `<div class="rdmScorerPanelBox"><strong class="rdmScorePanelHeading">Bowling</strong><pre class="rdmScorePre">${escHtml(m.bowling)}</pre></div>` : ''}
        ${cleanPartnerships ? `<div class="rdmScorerPanelBox"><strong class="rdmScorePanelHeading">Partnerships</strong><pre class="rdmScorePre">${escHtml(cleanPartnerships)}</pre></div>` : ''}
        ${m.fow ? `<div class="rdmScorerPanelBox"><strong class="rdmScorePanelHeading">Fall of Wickets</strong><pre class="rdmScorePre">${escHtml(m.fow)}</pre></div>` : ''}
      ` : '';
      tabHtml = hasTables
        ? `${renderBatTable(strat.batters.R, 'RDM', strat.rSide.x, rEx)}${renderBowlTable(strat.bowlers.O, m.opponent || 'Opponent')}${renderBatTable(strat.batters.O, m.opponent || 'Opponent', strat.oSide.x, oEx)}${renderBowlTable(strat.bowlers.R, 'RDM')}${fowHtml}`
        : (fallbackBlocks || '<div class="empty">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>');
    } else {
      const reversed = [...strat.recentBalls].reverse();
      tabHtml = reversed.length
        ? `<div class="rdmBallTimelineList">${reversed.map(item => `
            <div class="rdmBallTimelineItem">
              ${renderBallChipHtml(item.code)}
              <div class="rdmBallTimelineCopy">
                <strong>Ov ${escHtml(item.over)} · ${escHtml(item.text || item.code)}</strong>
                <span>${escHtml(item.bowler || '')} to ${escHtml(item.batter || '')}</span>
              </div>
            </div>
          `).join('')}</div>`
        : '<div class="empty">No ball-by-ball events recorded yet.</div>';
    }

    return `
      <div class="rdmLiveScoreHeadline">
        <span>RDM: ${escHtml(strat.ourDisplay)}</span>
        <span>${oppName}: ${escHtml(strat.oppDisplay)}</span>
      </div>
      <div class="rdmLiveTabRow" role="tablist">
        <button type="button" class="rdmLiveTabBtn ${activeTab === 'strategy' ? 'active' : ''}" data-live-sc-tab="strategy">Summary &amp; Strategy</button>
        <button type="button" class="rdmLiveTabBtn ${activeTab === 'scorecard' ? 'active' : ''}" data-live-sc-tab="scorecard">Batting &amp; Bowling</button>
        <button type="button" class="rdmLiveTabBtn ${activeTab === 'balls' ? 'active' : ''}" data-live-sc-tab="balls">Ball-by-Ball</button>
      </div>
      <div class="rdmLiveTabBody">${tabHtml}</div>
      ${isAdminSession() ? `<div class="rdmLiveFooterActions"><button type="button" class="primary" data-modal-open-scorer>Open Live Scorer</button></div>` : ''}
    `;
  }

  window.rdmOpenLiveScorecard = function (docId) {
    const matches = (typeof D !== 'undefined' && Array.isArray(D.matches)) ? D.matches : [];
    const initial = matches.find(x => x._docId === docId);
    if (!initial) {
      window.toast?.('Match not found');
      return;
    }

    document.getElementById('rdmLiveScorecardModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'rdmLiveScorecardModal';
    modal.className = 'modal show rdmUnifiedModal';

    const stateRef = { docId, activeTab: 'strategy' };
    openScorecardState = stateRef;

    const closeModal = () => {
      openScorecardState = null;
      modal.remove();
    };

    const renderBody = () => {
      const m = (D.matches || []).find(x => x._docId === docId);
      if (!m) return;
      const bodyEl = modal.querySelector('#rdmLiveScorecardBody');
      if (!bodyEl) return;
      bodyEl.innerHTML = renderScorecardBodyHtml(m, stateRef.activeTab);
      bodyEl.querySelectorAll('[data-live-sc-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          stateRef.activeTab = btn.dataset.liveScTab || 'strategy';
          renderBody();
        });
      });
      bodyEl.querySelector('[data-modal-open-scorer]')?.addEventListener('click', () => {
        closeModal();
        window.rdmOpenLiveScorer?.(docId);
      });
    };

    stateRef.refresh = renderBody;

    const isLive = classifyMatch(initial) === 'LIVE';
    modal.innerHTML = `
      <div class="dialog rdmUnifiedDialog rdmLiveDialog">
        <button class="close" type="button" aria-label="Close">×</button>
        <span class="rdmLiveModalKicker">${isLive ? '<span class="rdmLiveTag"><span class="rdmLiveDot"></span>LIVE Real-Time Match Centre</span>' : 'Match Scorecard &amp; Strategy'}</span>
        <h2>RDM vs ${formatLabel(initial.opponent || 'Opponent')}</h2>
        <div id="rdmLiveScorecardBody"></div>
      </div>
    `;

    document.body.appendChild(modal);
    modal.querySelector('.close').onclick = closeModal;
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    renderBody();
  };

  window.rdmRefreshOpenLiveModal = function () {
    const modal = document.getElementById('rdmLiveScorecardModal');
    if (modal && modal.isConnected && openScorecardState?.refresh) {
      openScorecardState.refresh();
    }
  };

  /* ==================== ADMIN LIVE SCORER MODAL ==================== */

  async function saveLiveMatchToCloud(docId, payload) {
    const cleanPayload = typeof window.rdmStripDocMeta === 'function' ? window.rdmStripDocMeta(payload) : { ...payload };
    if (typeof window.rdmStamp === 'function') cleanPayload.updatedAt = window.rdmStamp();
    cleanPayload.updatedMs = Number(cleanPayload.updatedMs || Date.now());

    if (docId) {
      const target = (D.matches || []).find(x => x._docId === docId);
      if (target) Object.assign(target, payload);
      try {
        if (typeof rdmDB !== 'undefined' && !String(docId).startsWith('loc_')) {
          await rdmDB.collection('Matches').doc(docId).set(cleanPayload, { merge: true });
        }
      } catch (err) {
        window.rdmSaveCollectionOverride?.('matches', D.matches);
        window.rdmReportWriteError?.(err, 'Live score sync');
      }
      window.rdmRefresh?.();
      window.v6render?.();
      window.refreshAdminSectionManager?.();
      window.rdmRefreshOpenLiveModal?.();
      return docId;
    }

    const tempId = 'loc_' + Date.now();
    const rec = { ...payload, _docId: tempId };
    if (Array.isArray(D.matches)) D.matches.unshift(rec);
    try {
      if (typeof rdmDB !== 'undefined') {
        const ref = await rdmDB.collection('Matches').add(cleanPayload);
        rec._docId = ref.id;
        window.rdmRefresh?.();
        window.v6render?.();
        window.refreshAdminSectionManager?.();
        return ref.id;
      }
    } catch (err) {
      window.rdmSaveCollectionOverride?.('matches', D.matches);
      window.rdmReportWriteError?.(err, 'Live match creation');
    }
    window.rdmRefresh?.();
    window.v6render?.();
    window.refreshAdminSectionManager?.();
    return tempId;
  }

  window.rdmOpenLiveScorer = function (initialDocId = '') {
    if (!isAdminSession()) {
      window.toast?.('Unlock Admin Panel to use Live Scorer');
      return;
    }

    document.getElementById('rdmLiveScorerModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'rdmLiveScorerModal';
    modal.className = 'modal show rdmUnifiedModal';

    let activeDocId = initialDocId || '';
    let wicketMode = false;
    let inningsSwitchMode = false;
    let finishMode = false;
    let busy = false;

    const getMatch = () => (D.matches || []).find(x => x._docId === activeDocId) || null;
    const ensureLiveObj = m => parseLiveMatchState(m) || createInitialLiveState(m);

    const pushUndo = (id, liveState) => {
      if (!id || !liveState) return;
      const arr = liveUndoHistory.get(id) || [];
      arr.push(JSON.stringify(liveState));
      if (arr.length > 30) arr.shift();
      liveUndoHistory.set(id, arr);
    };

    const closeModal = () => modal.remove();

    const renderStartPicker = () => {
      const attachable = (D.matches || []).filter(m => classifyMatch(m) !== 'CANCELLED');
      const players = Array.isArray(D.players) ? D.players : [];
      const firstP = players[0]?.name ? String(players[0].name).trim() : 'Rehan Akhtar';
      const secondP = players[2]?.name ? String(players[2].name).trim() : 'Saif Ali';

      return `
        <div class="rdmScorerPanelBox">
          <strong class="rdmScorePanelHeading">Start New Live Match</strong>
          <form id="rdmLiveQuickStartForm" class="rdmScorerForm">
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>Opponent Team</span><input name="opponent" required placeholder="e.g. Gopalganj XI"></label>
              <label class="proField"><span>Overs</span><input name="overs" type="number" min="1" max="50" value="20" required></label>
            </div>
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>Batting First</span>
                <select name="battingSide">
                  <option value="RDM">RDM Batting</option>
                  <option value="OPP">Opponent Batting</option>
                </select>
              </label>
              <label class="proField"><span>Venue</span><input name="venueName" value="Mahuawan Ground"></label>
            </div>
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>Striker</span><input name="striker" list="rdmWebScorerPlayers" value="${escHtml(firstP)}" required></label>
              <label class="proField"><span>Non-Striker</span><input name="nonStriker" list="rdmWebScorerPlayers" value="${escHtml(secondP)}" required></label>
            </div>
            <label class="proField"><span>Opening Bowler</span><input name="bowler" list="rdmWebScorerPlayers" value="Opponent Bowler 1" required></label>
            <datalist id="rdmWebScorerPlayers">${buildPlayerDatalistOptions(null)}</datalist>
            <button type="submit" class="primary wide">Start Live Scoring</button>
          </form>
        </div>
        ${attachable.length ? `
          <div class="rdmScorerPanelBox">
            <strong class="rdmScorePanelHeading">Or Attach to Existing Match</strong>
            <div class="rdmScorerAttachList">
              ${attachable.slice(0, 10).map(m => `
                <div class="rdmScorerAttachRow">
                  <div>
                    <strong>RDM vs ${formatLabel(m.opponent || 'Opponent')}</strong>
                    <small>${escHtml([m.matchStatus || m.status || 'Match', m.date || 'Date TBA'].filter(Boolean).join(' · '))}</small>
                  </div>
                  <button type="button" class="secondary tinyBtn" data-pick-live-match="${escHtml(m._docId)}">Score</button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `;
    };

    const renderScorerConsole = m => {
      const live = ensureLiveObj(m);
      const strat = computeLiveMatchStrategy(m);
      const oppName = formatLabel(m.opponent || 'Opponent');
      const undoCount = (liveUndoHistory.get(activeDocId) || []).length;
      const dlHtml = buildPlayerDatalistOptions(live);

      return `
        <datalist id="rdmWebScorerPlayers">${dlHtml}</datalist>
        <div class="rdmScorerPanelBox">
          <div class="rdmScorerStatusHead">
            <span class="rdmLiveTag"><span class="rdmLiveDot"></span>Innings ${live.inn} · ${live.bat === 'RDM' ? 'RDM Batting' : `${oppName} Batting`}</span>
            <span class="rdmScorerMaxOv">Max ${live.ov} Ov${live.tgt > 0 ? ` · Target ${live.tgt}` : ''}</span>
          </div>
          <div class="rdmLiveScoreHeadline">
            <span>RDM: ${escHtml(strat.ourDisplay)}</span>
            <span>${oppName}: ${escHtml(strat.oppDisplay)}</span>
          </div>
          <div class="rdmLiveStrategyBanner ${strat.tone === 'win' ? 'is-win' : strat.tone === 'loss' ? 'is-loss' : ''}">
            <div class="rdmLiveStrategyEquation">${escHtml(strat.equation)}</div>
            <div class="rdmLiveStrategyVerdict">CRR ${escHtml(strat.crrText)}${strat.target > 0 ? ` · RRR ${escHtml(strat.rrrText)}` : ''} · P'ship ${live.pt.r} (${live.pt.b}b)</div>
          </div>
          ${live.co.length ? `<div class="rdmLiveOverRow"><span class="rdmLiveOverLabel">This Over</span>${live.co.map(renderBallChipHtml).join('')}</div>` : ''}
        </div>

        <div class="rdmScorerPanelBox">
          <div class="rdmScorerCreaseGrid">
            <label class="proField"><span>Striker *</span><input id="webScrStriker" list="rdmWebScorerPlayers" value="${escHtml(live.str)}"></label>
            <label class="proField"><span>Non-Striker</span><input id="webScrNonStriker" list="rdmWebScorerPlayers" value="${escHtml(live.nstr)}"></label>
          </div>
          <div class="rdmScorerCreaseGrid" style="margin-top:8px;">
            <label class="proField"><span>Current Bowler</span><input id="webScrBowler" list="rdmWebScorerPlayers" value="${escHtml(live.bwl)}"></label>
            <div class="rdmScorerCreaseBtns">
              <button type="button" class="secondary" id="webBtnScrSwapStrike">⇄ Swap Strike</button>
              <button type="button" class="secondary" id="webBtnScrApplyCrease">Apply Names</button>
            </div>
          </div>
        </div>

        <div class="rdmScorerPadGrid">
          <button type="button" class="rdmScorerBtn" data-score-runs="0">0</button>
          <button type="button" class="rdmScorerBtn" data-score-runs="1">1</button>
          <button type="button" class="rdmScorerBtn" data-score-runs="2">2</button>
          <button type="button" class="rdmScorerBtn" data-score-runs="3">3</button>
          <button type="button" class="rdmScorerBtn is-boundary" data-score-runs="4">4</button>
          <button type="button" class="rdmScorerBtn is-six" data-score-runs="6">6</button>
        </div>
        <div class="rdmScorerExtrasGrid">
          <button type="button" class="rdmScorerBtn is-extra" data-score-extra="WD">Wide +1</button>
          <button type="button" class="rdmScorerBtn is-extra" data-score-extra="NB">No Ball +1</button>
          <button type="button" class="rdmScorerBtn is-extra" data-score-extra="B">Bye +1</button>
          <button type="button" class="rdmScorerBtn is-extra" data-score-extra="LB">Leg Bye +1</button>
          <button type="button" class="rdmScorerBtn is-wicket" id="webBtnScrToggleWicket">WICKET</button>
          <button type="button" class="rdmScorerBtn is-extra" id="webBtnScrUndo" ${undoCount ? '' : 'disabled'}>↶ Undo (${undoCount})</button>
        </div>

        ${wicketMode ? `
          <div class="rdmScorerPanelBox is-danger">
            <strong class="rdmScorePanelHeading" style="color:var(--danger);">Record Wicket (${escHtml(live.str || 'Striker')})</strong>
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>Dismissal</span>
                <select id="webScrDismissal">
                  <option value="b">Bowled</option>
                  <option value="c">Caught</option>
                  <option value="lbw">LBW</option>
                  <option value="run out">Run Out</option>
                  <option value="st">Stumped</option>
                </select>
              </label>
              <label class="proField"><span>Next Batter</span><input id="webScrNextBatter" list="rdmWebScorerPlayers" placeholder="Incoming batter"></label>
            </div>
            <div class="rdmLiveFooterActions">
              <button type="button" class="primary dangerBtn" id="webBtnScrConfirmWicket">Confirm Wicket</button>
              <button type="button" class="secondary" id="webBtnScrCancelWicket">Cancel</button>
            </div>
          </div>
        ` : ''}

        ${inningsSwitchMode ? `
          <div class="rdmScorerPanelBox">
            <strong class="rdmScorePanelHeading">Start 2nd Innings (Target ${(live.bat === 'RDM' ? live.s.R.r : live.s.O.r) + 1})</strong>
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>New Striker</span><input id="webScrInnStriker" list="rdmWebScorerPlayers" placeholder="Striker"></label>
              <label class="proField"><span>New Non-Striker</span><input id="webScrInnNonStriker" list="rdmWebScorerPlayers" placeholder="Non-striker"></label>
            </div>
            <label class="proField" style="margin-top:8px;"><span>Opening Bowler</span><input id="webScrInnBowler" list="rdmWebScorerPlayers" placeholder="Bowler"></label>
            <div class="rdmLiveFooterActions">
              <button type="button" class="primary" id="webBtnScrConfirmInnings">Start 2nd Innings</button>
              <button type="button" class="secondary" id="webBtnScrCancelInnings">Cancel</button>
            </div>
          </div>
        ` : ''}

        ${finishMode ? `
          <div class="rdmScorerPanelBox">
            <strong class="rdmScorePanelHeading">Complete Match &amp; Publish Result</strong>
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>Result</span>
                <select id="webScrFinishResult">
                  <option value="">Auto Calculate Winner</option>
                  <option value="RDM WON">RDM WON</option>
                  <option value="RDM LOST">RDM LOST</option>
                  <option value="TIE">TIE</option>
                  <option value="NO RESULT">NO RESULT</option>
                </select>
              </label>
              <label class="proField"><span>Player of the Match</span><input id="webScrFinishPotm" list="rdmWebScorerPlayers" value="${escHtml(m.potm || '')}" placeholder="e.g. Rehan Akhtar"></label>
            </div>
            <div class="rdmLiveFooterActions">
              <button type="button" class="primary" id="webBtnScrConfirmFinish">Save &amp; Finish Match</button>
              <button type="button" class="secondary" id="webBtnScrCancelFinish">Cancel</button>
            </div>
          </div>
        ` : ''}

        <div class="rdmLiveFooterActions is-between">
          <div class="rdmLiveFooterBtnsLeft">
            ${live.inn === 1 ? `<button type="button" class="secondary" id="webBtnScrSwitchInnings">2nd Innings</button>` : ''}
            <button type="button" class="secondary" id="webBtnScrFinishToggle">Finish Match</button>
          </div>
          <button type="button" class="secondary" id="webBtnScrViewPublic">View Scorecard &amp; Strategy</button>
        </div>
      `;
    };

    modal.innerHTML = `
      <div class="dialog rdmUnifiedDialog rdmLiveDialog">
        <button class="close" type="button" aria-label="Close">×</button>
        <span class="rdmLiveModalKicker">Admin Ball-by-Ball Control</span>
        <h2>Live Match Scorer</h2>
        <div id="rdmLiveScorerBody"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector('.close').onclick = closeModal;
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

    const bodyEl = modal.querySelector('#rdmLiveScorerBody');

    const commitLive = async (nextLive, opts = {}) => {
      if (busy || !activeDocId) return;
      const cur = getMatch();
      if (!cur) return;
      busy = true;
      try {
        const patch = buildMatchLivePatch(cur, nextLive, opts);
        await saveLiveMatchToCloud(activeDocId, patch);
        refreshView();
        if (opts.complete) window.toast?.('Match completed & synced live!');
      } finally {
        busy = false;
      }
    };

    const readCreaseInputs = live => ({
      striker: (bodyEl.querySelector('#webScrStriker')?.value ?? live.str).trim(),
      nonStriker: (bodyEl.querySelector('#webScrNonStriker')?.value ?? live.nstr).trim(),
      bowler: (bodyEl.querySelector('#webScrBowler')?.value ?? live.bwl).trim()
    });

    const refreshView = () => {
      const cur = activeDocId ? getMatch() : null;
      bodyEl.innerHTML = cur ? renderScorerConsole(cur) : renderStartPicker();
      bindBody();
    };

    const bindBody = () => {
      const quickForm = bodyEl.querySelector('#rdmLiveQuickStartForm');
      if (quickForm) {
        quickForm.addEventListener('submit', async e => {
          e.preventDefault();
          if (busy) return;
          busy = true;
          try {
            const fd = new FormData(quickForm);
            const opponent = String(fd.get('opponent') || '').trim();
            const overs = Math.max(1, Math.min(50, Number(fd.get('overs')) || 20));
            const battingSide = String(fd.get('battingSide') || 'RDM');
            const venueName = String(fd.get('venueName') || 'Mahuawan Ground').trim();
            const striker = String(fd.get('striker') || '').trim();
            const nonStriker = String(fd.get('nonStriker') || '').trim();
            const bowler = String(fd.get('bowler') || '').trim();
            const baseMatch = {
              opponent,
              overs,
              venueName,
              venue: venueName,
              date: new Date().toISOString().slice(0, 10),
              matchStatus: 'LIVE',
              status: 'LIVE',
              createdMs: Date.now()
            };
            const initState = createInitialLiveState(baseMatch, { battingSide, oversLimit: overs, striker, nonStriker, bowler });
            const patch = { ...baseMatch, ...buildMatchLivePatch(baseMatch, initState) };
            activeDocId = await saveLiveMatchToCloud(null, patch);
            refreshView();
            window.toast?.('Live match started!');
          } finally {
            busy = false;
          }
        });
      }

      bodyEl.querySelectorAll('[data-pick-live-match]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeDocId = btn.dataset.pickLiveMatch;
          refreshView();
        });
      });

      const cur = getMatch();
      if (!cur) return;

      bodyEl.querySelector('#webBtnScrSwapStrike')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        const crease = readCreaseInputs(live);
        const synced = setLiveCreasePlayers(live, crease);
        pushUndo(activeDocId, synced);
        await commitLive(swapLiveStrike(synced));
      });

      bodyEl.querySelector('#webBtnScrApplyCrease')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        const crease = readCreaseInputs(live);
        pushUndo(activeDocId, live);
        await commitLive(setLiveCreasePlayers(live, crease));
        window.toast?.('Crease players updated');
      });

      bodyEl.querySelectorAll('[data-score-runs]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const runs = Number(btn.dataset.scoreRuns) || 0;
          const live = ensureLiveObj(cur);
          const crease = readCreaseInputs(live);
          pushUndo(activeDocId, live);
          const next = recordLiveBall(live, { runs, extraType: 'NONE', ...crease });
          await commitLive(next);
        });
      });

      bodyEl.querySelectorAll('[data-score-extra]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const extraType = btn.dataset.scoreExtra;
          const live = ensureLiveObj(cur);
          const crease = readCreaseInputs(live);
          pushUndo(activeDocId, live);
          const next = recordLiveBall(live, { runs: extraType === 'B' || extraType === 'LB' ? 1 : 0, extraType, ...crease });
          await commitLive(next);
        });
      });

      bodyEl.querySelector('#webBtnScrUndo')?.addEventListener('click', async () => {
        const arr = liveUndoHistory.get(activeDocId) || [];
        const prevJson = arr.pop();
        if (!prevJson) return;
        await commitLive(JSON.parse(prevJson));
        window.toast?.('Last ball undone');
      });

      bodyEl.querySelector('#webBtnScrToggleWicket')?.addEventListener('click', () => {
        wicketMode = !wicketMode;
        inningsSwitchMode = false;
        finishMode = false;
        refreshView();
      });
      bodyEl.querySelector('#webBtnScrCancelWicket')?.addEventListener('click', () => { wicketMode = false; refreshView(); });
      bodyEl.querySelector('#webBtnScrConfirmWicket')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        const crease = readCreaseInputs(live);
        const dismissal = bodyEl.querySelector('#webScrDismissal')?.value || 'b';
        const nextBatter = bodyEl.querySelector('#webScrNextBatter')?.value?.trim() || '';
        pushUndo(activeDocId, live);
        wicketMode = false;
        const next = recordLiveBall(live, { runs: 0, extraType: 'NONE', isWicket: true, dismissal, nextBatter, ...crease });
        await commitLive(next);
      });

      bodyEl.querySelector('#webBtnScrSwitchInnings')?.addEventListener('click', () => {
        inningsSwitchMode = !inningsSwitchMode;
        wicketMode = false;
        finishMode = false;
        refreshView();
      });
      bodyEl.querySelector('#webBtnScrCancelInnings')?.addEventListener('click', () => { inningsSwitchMode = false; refreshView(); });
      bodyEl.querySelector('#webBtnScrConfirmInnings')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        pushUndo(activeDocId, live);
        inningsSwitchMode = false;
        const next = switchLiveInnings(live, {
          striker: bodyEl.querySelector('#webScrInnStriker')?.value?.trim() || '',
          nonStriker: bodyEl.querySelector('#webScrInnNonStriker')?.value?.trim() || '',
          bowler: bodyEl.querySelector('#webScrInnBowler')?.value?.trim() || ''
        });
        await commitLive(next);
        window.toast?.('2nd Innings started');
      });

      bodyEl.querySelector('#webBtnScrFinishToggle')?.addEventListener('click', () => {
        finishMode = !finishMode;
        wicketMode = false;
        inningsSwitchMode = false;
        refreshView();
      });
      bodyEl.querySelector('#webBtnScrCancelFinish')?.addEventListener('click', () => { finishMode = false; refreshView(); });
      bodyEl.querySelector('#webBtnScrConfirmFinish')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        const resVal = bodyEl.querySelector('#webScrFinishResult')?.value || '';
        const potmVal = bodyEl.querySelector('#webScrFinishPotm')?.value?.trim() || '';
        finishMode = false;
        await commitLive(live, { complete: true, result: resVal, potm: potmVal });
        closeModal();
      });

      bodyEl.querySelector('#webBtnScrViewPublic')?.addEventListener('click', () => {
        closeModal();
        window.rdmOpenLiveScorecard?.(activeDocId);
      });
    };

    refreshView();
  };
})();

/* ==========================================================================
   REHAN DOMINATORS MAHUAWAN · LIVE SCORE ENGINE, STRATEGY & SCORER CONSOLE
   Shares the exact [[RDM_LIVE:...]] wire format with /android-web/src/utils/live-score.js
   so Website & Android APK synchronize ball-by-ball in real time via Firestore.
   ========================================================================== */
(() => {
  'use strict';

  const LIVE_MARKER_RE = /\[\[RDM_LIVE:([\s\S]*?)\]\]/;
  const UNDO_STORAGE_PREFIX = 'RDM_SCORER_UNDO_';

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

  function createInitialLiveState(match = {}, opts = {}) {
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

  function swapLiveStrike(state) {
    const next = cloneState(state);
    const tmp = next.str;
    next.str = next.nstr;
    next.nstr = tmp;
    next.ts = Date.now();
    return next;
  }

  function renameOrReplaceLivePlayer(state, role, newName, mode = 'RENAME') {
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

  function retireLiveBatter(state, { who = 'STR', nextBatter = '', status = 'retired hurt' } = {}) {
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

  function setLiveCreasePlayers(state, { striker, nonStriker, bowler, battingSide, oversLimit, target, tossWinner, tossDecision } = {}) {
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

  function recordLiveBall(state, {
    runs = 0,
    extraType = 'NONE',
    nbBye = false,
    isWicket = false,
    dismissal = 'b',
    fielder = '',
    outSide = 'STR',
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

  function switchLiveInnings(state, { striker = '', nonStriker = '', bowler = '' } = {}) {
    const next = cloneState(state);
    const prevBatKey = sideKey(next.bat);
    const prevSide = next.s[prevBatKey];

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

  function buildMatchLivePatch(match = {}, state, { complete = false, result = '', margin = '', potm = '' } = {}) {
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

  function computeLiveMatchStrategy(match = {}) {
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

  function renderBallChipHtml(code = '') {
    const raw = String(code || '').trim();
    const cls = raw.startsWith('W')
      ? 'is-wicket'
      : raw === '4'
        ? 'is-four'
        : raw === '6'
          ? 'is-six'
          : /wd|nb|b|lb|pen/i.test(raw)
            ? 'is-extra'
            : '';
    return `<span class="rdmBallChip ${cls}">${escHtml(raw)}</span>`;
  }

  function buildScorerGraphsSvg(strat, oppName = 'Opponent') {
    const oh = Array.isArray(strat?.overHistory) ? strat.overHistory.slice() : [];
    const live = strat?.live;
    const activeKey = strat?.batKey || 'R';
    const curSide = activeKey === 'R' ? strat.rSide : strat.oSide;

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
      return '<div class="empty">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';
    }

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
      <div class="rdmScorerPanelBox">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
          <strong class="rdmScorePanelHeading" style="margin:0;">Manhattan · Runs Per Over (${escHtml(displayName)})</strong>
          <span style="font-size:0.72rem;color:var(--muted);">Red bar = Wicket in over</span>
        </div>
        <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;color:var(--ink-2);" role="img" aria-label="Runs per over chart">
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="currentColor" stroke-opacity="0.2"/>
          <line x1="${padL}" y1="${padT + plotH}" x2="${w - 8}" y2="${padT + plotH}" stroke="currentColor" stroke-opacity="0.2"/>
          <text x="${padL - 4}" y="${padT + 8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${maxBarRuns}</text>
          <text x="${padL - 4}" y="${padT + plotH * 0.5 + 3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(maxBarRuns / 2)}</text>
          <text x="${padL - 4}" y="${padT + plotH}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
          ${barEls}
        </svg>
      </div>
    `;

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
      <div class="rdmScorerPanelBox">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
          <strong class="rdmScorePanelHeading" style="margin:0;">Run Progression Worm</strong>
          <span style="font-size:0.72rem;color:var(--muted);">
            ${rOvers.length ? '<span style="color:#1D4ED8;font-weight:700;">● RDM</span>' : ''}
            ${oOvers.length ? ' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● ' + escHtml(oppName) + '</span>' : ''}
          </span>
        </div>
        <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;color:var(--ink-2);" role="img" aria-label="Run comparison worm chart">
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

    const listOvers = [...bars].reverse();
    const overRowsHtml = `
      <div class="rdmScorerPanelBox">
        <strong class="rdmScorePanelHeading">Over-by-Over Breakdown</strong>
        <div class="rdmBallTimelineList">
          ${listOvers.map(ov => `
            <div class="rdmBallTimelineItem" style="flex-wrap:wrap;">
              <div style="min-width:95px;">
                <strong style="display:block;font-size:0.78rem;">${ov.k === 'R' ? 'RDM' : escHtml(oppName)} · Ov ${ov.o}</strong>
                <span style="display:block;font-size:0.7rem;color:var(--muted);">${escHtml(ov.b || 'Bowler')} · ${ov.r}r, ${ov.w}w</span>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
                ${(ov.c || []).map(renderBallChipHtml).join('')}
              </div>
              <strong style="font-family:var(--font-mono);font-size:0.78rem;">${ov.t}/${ov.wt}</strong>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    return `${manhattanSvg}${wormSvg}${overRowsHtml}`;
  }

  function formatShareableScorecardText(match = {}, strat = null) {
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

  window.RdmLiveScore = {
    stripLiveStateMarker,
    ballsToOvers,
    oversToBalls,
    parseScoreParts,
    createInitialLiveState,
    parseLiveMatchState,
    swapLiveStrike,
    renameOrReplaceLivePlayer,
    retireLiveBatter,
    setLiveCreasePlayers,
    recordLiveBall,
    switchLiveInnings,
    buildMatchLivePatch,
    computeLiveMatchStrategy,
    buildScorerGraphsSvg,
    formatShareableScorecardText,
    renderBallChipHtml
  };
  window.rdmStripLiveMarker = stripLiveStateMarker;

  /* ==================== PERSISTENT UNDO & SQUAD HELPERS ==================== */

  function loadUndoStack(docId) {
    if (!docId) return [];
    try {
      const raw = localStorage.getItem(`${UNDO_STORAGE_PREFIX}${docId}`);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveUndoStack(docId, stack) {
    if (!docId) return;
    try {
      localStorage.setItem(`${UNDO_STORAGE_PREFIX}${docId}`, JSON.stringify(stack.slice(-120)));
    } catch (_) {
      try {
        localStorage.setItem(`${UNDO_STORAGE_PREFIX}${docId}`, JSON.stringify(stack.slice(-30)));
      } catch (_) {}
    }
  }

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

  function getSquadQuickNames(liveState, excludeSet = new Set()) {
    const out = [];
    const seen = new Set([...excludeSet].map(s => String(s).toLowerCase()));
    const pushName = raw => {
      const clean = String(raw || '').trim();
      if (!clean) return;
      const key = clean.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      out.push(clean);
    };
    const players = (typeof D !== 'undefined' && Array.isArray(D.players)) ? D.players : [];
    players.forEach(p => pushName(p?.name));
    (liveState?.bt?.R || []).forEach(b => pushName(b?.n));
    (liveState?.bt?.O || []).forEach(b => pushName(b?.n));
    (liveState?.bw?.R || []).forEach(b => pushName(b?.n));
    (liveState?.bw?.O || []).forEach(b => pushName(b?.n));
    return out.slice(0, 14);
  }

  async function shareMatchSummaryCard(m, strat) {
    const text = formatShareableScorecardText(m, strat);
    try {
      if (navigator.share) {
        await navigator.share({ title: `RDM vs ${safeStr(m.opponent, 'Opponent')}`, text });
        return;
      }
    } catch (_) {}
    try {
      await navigator.clipboard.writeText(text);
      window.toast?.('Scorecard summary copied to share!');
    } catch (_) {
      window.toast?.('Unable to copy scorecard');
    }
  }

  /* ==================== 4-TAB PUBLIC SCORECARD MODAL ==================== */

  function renderScorecardBodyHtml(m, activeTab = 'strategy', ballFilter = 'ALL') {
    const st = classifyMatch(m);
    const isLive = st === 'LIVE';
    const oppName = formatLabel(m.opponent || 'Opponent');
    const strat = computeLiveMatchStrategy(m);
    const rEx = strat.rSide.x.wd + strat.rSide.x.nb + strat.rSide.x.b + strat.rSide.x.lb + (strat.rSide.x.p || 0);
    const oEx = strat.oSide.x.wd + strat.oSide.x.nb + strat.oSide.x.b + strat.oSide.x.lb + (strat.oSide.x.p || 0);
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
          <div class="rdmScoreExtrasLine">Extras: ${totalEx} (Wd ${extrasObj.wd}, Nb ${extrasObj.nb}, B ${extrasObj.b}, Lb ${extrasObj.lb}${extrasObj.p ? `, Pen ${extrasObj.p}` : ''})</div>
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
      const lastOv = strat.lastCompletedOver;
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
            <div class="rdmLiveOverRow" style="margin-top:8px;">
              <span class="rdmLiveOverLabel">This Over (${strat.thisOverRuns}r)</span>
              ${strat.thisOver.map(renderBallChipHtml).join('')}
            </div>
          ` : ''}
          ${lastOv ? `
            <div class="rdmScorerPanelBox rdmLiveFormLine" style="margin-top:8px;">
              Last Over (Ov ${lastOv.o} · ${escHtml(lastOv.b)}): <strong>${lastOv.r} run${lastOv.r === 1 ? '' : 's'}</strong>, ${lastOv.w} wkt · Score: <strong>${lastOv.t}/${lastOv.wt}</strong>
            </div>
          ` : ''}
          <div class="rdmScorerPanelBox rdmLiveFormLine" style="margin-top:8px;">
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
      const pList = [...(strat.partnershipsHistory || [])];
      if (strat.hasLiveState && (strat.partnership.r > 0 || strat.partnership.b > 0)) {
        pList.push({
          k: strat.batKey,
          w: (strat.batKey === 'R' ? strat.rSide.w : strat.oSide.w) + 1,
          b1: strat.live.str || 'Batter 1',
          b2: strat.live.nstr || 'Batter 2',
          r: strat.partnership.r,
          b: strat.partnership.b,
          active: true
        });
      }
      const pHtml = pList.length ? `
        <div class="rdmScorerPanelBox">
          <strong class="rdmScorePanelHeading">Partnerships Breakdown</strong>
          <div class="rdmBallTimelineList">
            ${pList.map(p => `
              <div class="rdmBallTimelineItem" style="justify-content:space-between;">
                <span style="font-size:0.78rem;"><strong>${p.w}${p.w === 1 ? 'st' : p.w === 2 ? 'nd' : p.w === 3 ? 'rd' : 'th'} wkt</strong> · ${escHtml(p.b1)} &amp; ${escHtml(p.b2)}${p.active ? ' (unbroken)' : ''}</span>
                <strong style="font-family:var(--font-mono);font-size:0.78rem;">${p.r} (${p.b}b)</strong>
              </div>
            `).join('')}
          </div>
        </div>
      ` : '';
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
        ? `${renderBatTable(strat.batters.R, 'RDM', strat.rSide.x, rEx)}${renderBowlTable(strat.bowlers.O, m.opponent || 'Opponent')}${renderBatTable(strat.batters.O, m.opponent || 'Opponent', strat.oSide.x, oEx)}${renderBowlTable(strat.bowlers.R, 'RDM')}${pHtml}${fowHtml}`
        : (fallbackBlocks || '<div class="empty">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>');
    } else if (activeTab === 'graphs') {
      tabHtml = buildScorerGraphsSvg(strat, m.opponent || 'Opponent');
    } else {
      const reversed = [...strat.recentBalls].reverse().filter(item => {
        if (ballFilter === 'BOUNDARY') return item.code === '4' || item.code === '6';
        if (ballFilter === 'WICKET') return item.code.startsWith('W');
        return true;
      });
      const filterBar = `
        <div class="rdmLiveTabRow rdmLiveTabRow3" style="margin-bottom:8px;">
          <button type="button" class="rdmLiveTabBtn ${ballFilter === 'ALL' ? 'active' : ''}" data-ball-filter="ALL">All (${strat.recentBalls.length})</button>
          <button type="button" class="rdmLiveTabBtn ${ballFilter === 'BOUNDARY' ? 'active' : ''}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="rdmLiveTabBtn ${ballFilter === 'WICKET' ? 'active' : ''}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `;
      tabHtml = `${filterBar}${reversed.length
        ? `<div class="rdmBallTimelineList">${reversed.map(item => `
            <div class="rdmBallTimelineItem">
              ${renderBallChipHtml(item.code)}
              <div class="rdmBallTimelineCopy">
                <strong>Ov ${escHtml(item.over)} · ${escHtml(item.text || item.code)}</strong>
                <span>${escHtml(item.bowler || '')} to ${escHtml(item.batter || '')}</span>
              </div>
            </div>
          `).join('')}</div>`
        : '<div class="empty">No matching deliveries recorded yet.</div>'}`;
    }

    return `
      <div class="rdmLiveScoreHeadline">
        <span>RDM: ${escHtml(strat.ourDisplay)}</span>
        <span>${oppName}: ${escHtml(strat.oppDisplay)}</span>
      </div>
      <div class="rdmLiveTabRow rdmLiveTabRow4" role="tablist">
        <button type="button" class="rdmLiveTabBtn ${activeTab === 'strategy' ? 'active' : ''}" data-live-sc-tab="strategy">Summary</button>
        <button type="button" class="rdmLiveTabBtn ${activeTab === 'scorecard' ? 'active' : ''}" data-live-sc-tab="scorecard">Scorecard</button>
        <button type="button" class="rdmLiveTabBtn ${activeTab === 'graphs' ? 'active' : ''}" data-live-sc-tab="graphs">Overs &amp; Graphs</button>
        <button type="button" class="rdmLiveTabBtn ${activeTab === 'balls' ? 'active' : ''}" data-live-sc-tab="balls">Balls</button>
      </div>
      <div class="rdmLiveTabBody">${tabHtml}</div>
      <div class="rdmLiveFooterActions is-between">
        <div class="rdmLiveFooterBtnsLeft">
          <button type="button" class="secondary" data-modal-share-scorecard>Share Scorecard</button>
          ${(classifyMatch(m) === 'COMPLETED' || m.ourScore || m.oppScore) ? `<button type="button" class="secondary" data-modal-match-poster>Result Poster</button>` : ''}
        </div>
        ${isAdminSession() ? `<button type="button" class="primary" data-modal-open-scorer>Open Live Scorer</button>` : ''}
      </div>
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

    const stateRef = { docId, activeTab: 'strategy', ballFilter: 'ALL' };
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
      bodyEl.innerHTML = renderScorecardBodyHtml(m, stateRef.activeTab, stateRef.ballFilter);
      bodyEl.querySelectorAll('[data-live-sc-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          stateRef.activeTab = btn.dataset.liveScTab || 'strategy';
          renderBody();
        });
      });
      bodyEl.querySelectorAll('[data-ball-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          stateRef.ballFilter = btn.dataset.ballFilter || 'ALL';
          renderBody();
        });
      });
      bodyEl.querySelector('[data-modal-share-scorecard]')?.addEventListener('click', () => {
        shareMatchSummaryCard(m, computeLiveMatchStrategy(m));
      });
      bodyEl.querySelector('[data-modal-match-poster]')?.addEventListener('click', () => {
        window.rdmDownloadMatchPoster?.(docId);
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
        <button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
        <span class="rdmLiveModalKicker">${isLive ? '<span class="rdmLiveTag"><span class="rdmLiveDot"></span>LIVE Real-Time Match Centre</span>' : 'Match Scorecard &amp; Analytics'}</span>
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
    const cleanPayload = typeof window.rdmPrepareFirestorePayload === 'function'
      ? window.rdmPrepareFirestorePayload('Matches', { ...payload, updatedMs: Number(payload?.updatedMs || Date.now()) })
      : (() => {
          const c = typeof window.rdmStripDocMeta === 'function' ? window.rdmStripDocMeta(payload) : { ...payload };
          if (typeof window.rdmStamp === 'function') c.updatedAt = window.rdmStamp();
          c.updatedMs = Number(c.updatedMs || Date.now());
          return c;
        })();

    if (docId) {
      const target = (D.matches || []).find(x => x._docId === docId);
      if (target) Object.assign(target, payload);
      try {
        if (typeof rdmDB !== 'undefined' && !String(docId).startsWith('loc_')) {
          await rdmDB.collection('Matches').doc(docId).set(cleanPayload, { merge: true });
          window.rdmClearCollectionOverride?.('matches', true);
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
    let extraMod = 'NONE';
    let nbByeFlag = false;
    let editSlot = '';
    let subPanel = '';
    let busy = false;

    const getMatch = () => (D.matches || []).find(x => x._docId === activeDocId) || null;
    const ensureLiveObj = m => parseLiveMatchState(m) || createInitialLiveState(m);

    const pushUndo = (id, liveState) => {
      if (!id || !liveState) return;
      const arr = loadUndoStack(id);
      arr.push(JSON.stringify(liveState));
      saveUndoStack(id, arr);
    };

    const closeModal = () => modal.remove();

    const renderStartPicker = () => {
      const attachable = (D.matches || []).filter(m => classifyMatch(m) !== 'CANCELLED');
      const players = Array.isArray(D.players) ? D.players : [];
      const firstP = players[0]?.name ? String(players[0].name).trim() : 'Rehan Akhtar';
      const secondP = players[2]?.name ? String(players[2].name).trim() : 'Saif Ali';

      return `
        <div class="rdmScorerPanelBox">
          <strong class="rdmScorePanelHeading">Start New Live Match (Quick Setup)</strong>
          <form id="rdmLiveQuickStartForm" class="rdmScorerForm">
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>Opponent Team</span><input name="opponent" required placeholder="e.g. Gopalganj XI"></label>
              <label class="proField"><span>Overs</span>
                <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:4px;">
                  ${[6, 8, 10, 12, 15, 20].map(o => `<button type="button" class="secondary tinyBtn" data-web-qs-overs="${o}">${o}</button>`).join('')}
                </div>
                <input name="overs" id="webQsOversInput" type="number" min="1" max="50" value="20" required>
              </label>
            </div>
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>Toss Winner</span>
                <select name="tossWinner" id="webQsTossWinner">
                  <option value="RDM">RDM</option>
                  <option value="OPP">Opponent</option>
                </select>
              </label>
              <label class="proField"><span>Elected To</span>
                <select name="tossDecision" id="webQsTossDecision">
                  <option value="BAT">Bat First</option>
                  <option value="BOWL">Bowl First</option>
                </select>
              </label>
            </div>
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>Batting First</span>
                <select name="battingSide" id="webQsBattingSide">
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
            <button type="submit" class="primary wide">Start Match &amp; Open Scorer</button>
          </form>
        </div>
        ${attachable.length ? `
          <div class="rdmScorerPanelBox">
            <strong class="rdmScorePanelHeading">Resume / Score Existing Match</strong>
            <div class="rdmScorerAttachList">
              ${attachable.slice(0, 10).map(m => `
                <div class="rdmScorerAttachRow">
                  <div>
                    <strong>RDM vs ${formatLabel(m.opponent || 'Opponent')}</strong>
                    <small>${escHtml([m.matchStatus || m.status || 'Match', `${m.ourScore || '0/0'} vs ${m.oppScore || '0/0'}`, m.date || 'Date TBA'].filter(Boolean).join(' · '))}</small>
                  </div>
                  <button type="button" class="secondary tinyBtn" data-pick-live-match="${escHtml(m._docId)}">Resume</button>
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
      const undoCount = loadUndoStack(activeDocId).length;
      const dlHtml = buildPlayerDatalistOptions(live);
      const batKey = strat.batKey;
      const bowlKey = batKey === 'R' ? 'O' : 'R';
      const inactiveBatters = (live.bt[batKey] || []).filter(b => b.out === 'retired hurt' || (b.out === 'not out' && b.n !== live.str && b.n !== live.nstr));
      const prevBowlers = (live.bw[bowlKey] || []).map(b => b.n).filter(n => n && n.toLowerCase() !== (live.bwl || '').toLowerCase());
      const outNames = new Set((live.bt[batKey] || []).filter(b => b.out && b.out !== 'not out' && b.out !== 'retired hurt').map(b => b.n));
      const quickChips = getSquadQuickNames(live, outNames);

      const modBanner = extraMod !== 'NONE' ? `
        <div class="rdmKdmModBanner">
          <div>
            <strong>${extraMod === 'WD' ? 'Wide Ball + Runs' : extraMod === 'NB' ? 'No Ball + Runs' : extraMod === 'B' ? 'Bye Runs' : 'Leg Bye Runs'}</strong>
            <span>Tap a run button below (${extraMod === 'WD' ? '0 = 1wd' : extraMod === 'NB' ? '0 = 1nb, 4 = 5nb' : '1–6 runs'})</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            ${extraMod === 'NB' ? `<button type="button" class="secondary tinyBtn" id="webBtnToggleNbBye">${nbByeFlag ? '✓ Bye off NB' : 'Bat off NB'}</button>` : ''}
            <button type="button" class="secondary tinyBtn" id="webBtnClearExtraMod">✕ Normal</button>
          </div>
        </div>
      ` : '';

      const overCompletePrompt = strat.overJustCompleted ? `
        <div class="rdmKdmOverPrompt">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong style="font-size:0.82rem;color:var(--accent-text);">Over Complete! Select Next Bowler</strong>
            <span style="font-size:0.72rem;color:var(--muted);">Strike auto-rotated</span>
          </div>
          ${prevBowlers.length ? `
            <div class="rdmKdmChipRow" style="margin-bottom:6px;">
              ${prevBowlers.slice(0, 6).map(n => `<button type="button" class="secondary tinyBtn" data-web-quick-bowler="${escHtml(n)}">${escHtml(n)}</button>`).join('')}
            </div>
          ` : ''}
          <div style="display:flex;gap:6px;">
            <input id="webInpNextBowlerPrompt" list="rdmWebScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
            <button type="button" class="primary tinyBtn" id="webBtnConfirmNextBowler">Set Bowler</button>
          </div>
        </div>
      ` : '';

      const activeEditTitle = editSlot === 'STR' ? `Edit / Change Striker (${live.str || 'TBA'})`
        : editSlot === 'NSTR' ? `Edit / Change Non-Striker (${live.nstr || 'TBA'})`
        : editSlot === 'BWL' ? `Edit / Change Bowler (${live.bwl || 'TBA'})` : '';

      const editPopoverHtml = editSlot ? `
        <div class="rdmScorerPanelBox" style="border-color:var(--accent);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong class="rdmScorePanelHeading" style="margin:0;">${escHtml(activeEditTitle)}</strong>
            <button type="button" class="secondary tinyBtn" id="webBtnCloseEditSlot">✕</button>
          </div>
          <div style="display:flex;gap:6px;margin-bottom:8px;">
            <input id="webInpEditSlotName" list="rdmWebScorerPlayers" value="${escHtml(editSlot === 'STR' ? live.str : editSlot === 'NSTR' ? live.nstr : live.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
          </div>
          ${quickChips.length ? `
            <div class="rdmKdmChipRow" style="margin-bottom:8px;">
              ${quickChips.slice(0, 8).map(n => `<button type="button" class="secondary tinyBtn" data-web-fill-edit="${escHtml(n)}">${escHtml(n)}</button>`).join('')}
            </div>
          ` : ''}
          <div class="rdmLiveFooterActions" style="margin-top:0;">
            <button type="button" class="primary" id="webBtnEditRename">Rename Current</button>
            <button type="button" class="secondary" id="webBtnEditReplace">Switch Player</button>
          </div>
        </div>
      ` : '';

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
          ${live.co.length ? `<div class="rdmLiveOverRow" style="margin-top:8px;"><span class="rdmLiveOverLabel">This Over (${live.cor || 0}r)</span>${live.co.map(renderBallChipHtml).join('')}</div>` : ''}
        </div>

        ${overCompletePrompt}

        <div class="rdmKdmCreaseStrip">
          <button type="button" class="rdmKdmCreaseTapCell ${editSlot === 'STR' ? 'is-editing' : ''}" data-web-tap-edit="STR">
            <div class="rdmKdmCreaseTop"><span>Striker *</span><small>✎ Tap to edit</small></div>
            <strong>${escHtml(live.str || 'Select Striker')}</strong>
            <div class="rdmKdmCreaseStat">${strat.strikerRow ? `${strat.strikerRow.r} (${strat.strikerRow.b}) · ${strat.strikerRow.f4}×4 ${strat.strikerRow.f6}×6` : '0 (0)'}</div>
          </button>
          <button type="button" class="rdmKdmCreaseTapCell ${editSlot === 'NSTR' ? 'is-editing' : ''}" data-web-tap-edit="NSTR">
            <div class="rdmKdmCreaseTop"><span>Non-Striker</span><small>✎ Tap to edit</small></div>
            <strong>${escHtml(live.nstr || 'Select Non-Striker')}</strong>
            <div class="rdmKdmCreaseStat">${strat.nonStrikerRow ? `${strat.nonStrikerRow.r} (${strat.nonStrikerRow.b}) · ${strat.nonStrikerRow.f4}×4 ${strat.nonStrikerRow.f6}×6` : '0 (0)'}</div>
          </button>
          <button type="button" class="rdmKdmCreaseTapCell ${editSlot === 'BWL' ? 'is-editing' : ''}" data-web-tap-edit="BWL">
            <div class="rdmKdmCreaseTop"><span>Bowler</span><small>✎ Change</small></div>
            <strong>${escHtml(live.bwl || 'Select Bowler')}</strong>
            <div class="rdmKdmCreaseStat">${strat.bowlerRow ? `${ballsToOvers(strat.bowlerRow.b)}-${strat.bowlerRow.m}-${strat.bowlerRow.r}-${strat.bowlerRow.w}` : '0.0-0-0-0'}</div>
          </button>
        </div>

        ${editPopoverHtml}
        ${modBanner}

        <div class="rdmScorerPadGrid">
          <button type="button" class="rdmScorerBtn" data-score-runs="0">${extraMod === 'NONE' ? '0' : '+0'}</button>
          <button type="button" class="rdmScorerBtn" data-score-runs="1">${extraMod === 'NONE' ? '1' : '+1'}</button>
          <button type="button" class="rdmScorerBtn" data-score-runs="2">${extraMod === 'NONE' ? '2' : '+2'}</button>
          <button type="button" class="rdmScorerBtn" data-score-runs="3">${extraMod === 'NONE' ? '3' : '+3'}</button>
          <button type="button" class="rdmScorerBtn is-boundary" data-score-runs="4">${extraMod === 'NONE' ? '4' : '+4'}</button>
          <button type="button" class="rdmScorerBtn is-six" data-score-runs="6">${extraMod === 'NONE' ? '6' : '+6'}</button>
        </div>

        <div class="rdmScorerExtrasGrid">
          <button type="button" class="rdmScorerBtn is-extra ${extraMod === 'WD' ? 'is-activeMod' : ''}" data-web-toggle-extra="WD">Wide</button>
          <button type="button" class="rdmScorerBtn is-extra ${extraMod === 'NB' ? 'is-activeMod' : ''}" data-web-toggle-extra="NB">No Ball</button>
          <button type="button" class="rdmScorerBtn is-extra ${extraMod === 'B' ? 'is-activeMod' : ''}" data-web-toggle-extra="B">Bye</button>
          <button type="button" class="rdmScorerBtn is-extra ${extraMod === 'LB' ? 'is-activeMod' : ''}" data-web-toggle-extra="LB">Leg Bye</button>
          <button type="button" class="rdmScorerBtn is-wicket" id="webBtnScrToggleWicket">WICKET</button>
          <button type="button" class="rdmScorerBtn is-extra" id="webBtnScrUndo" ${undoCount ? '' : 'disabled'}>↶ Undo (${undoCount})</button>
        </div>

        <div class="rdmKdmUtilityRow">
          <button type="button" class="secondary" id="webBtnScrSwapStrike">⇄ Swap</button>
          <button type="button" class="secondary" id="webBtnScrRetireToggle">Retire Hurt</button>
          <button type="button" class="secondary" id="webBtnScrPenaltyToggle">+5 Penalty</button>
          <button type="button" class="secondary" id="webBtnScore5">5 Runs</button>
        </div>

        ${subPanel === 'WICKET' ? `
          <div class="rdmScorerPanelBox is-danger">
            <strong class="rdmScorePanelHeading" style="color:var(--danger);">Record Wicket</strong>
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>Dismissal Type</span>
                <select id="webScrDismissal">
                  <option value="b">Bowled</option>
                  <option value="c">Caught</option>
                  <option value="c&b">Caught &amp; Bowled</option>
                  <option value="lbw">LBW</option>
                  <option value="run out">Run Out</option>
                  <option value="st">Stumped</option>
                  <option value="hit wicket">Hit Wicket</option>
                  <option value="retired out">Retired Out</option>
                </select>
              </label>
              <label class="proField" id="webScrOutWrap" style="display:none;"><span>Who Got Out?</span>
                <select id="webScrOutSide">
                  <option value="STR">Striker (${escHtml(live.str || 'Striker')})</option>
                  <option value="NSTR">Non-Striker (${escHtml(live.nstr || 'Non-Striker')})</option>
                </select>
              </label>
            </div>
            <div class="rdmScorerCreaseGrid" style="margin-top:8px;">
              <label class="proField"><span>Fielder / Keeper (optional)</span><input id="webScrFielder" list="rdmWebScorerPlayers" placeholder="Fielder name"></label>
              <label class="proField"><span>Runs on this ball</span>
                <select id="webScrWicketRuns">
                  <option value="0">0 runs</option>
                  <option value="1">1 run (crossed)</option>
                  <option value="2">2 runs</option>
                  <option value="3">3 runs</option>
                </select>
              </label>
            </div>
            <div style="margin-top:8px;">
              <label class="proField"><span>Next Batter</span><input id="webScrNextBatter" list="rdmWebScorerPlayers" placeholder="Incoming batter"></label>
              ${inactiveBatters.length ? `<div class="rdmKdmChipRow" style="margin-top:4px;">${inactiveBatters.map(b => `<button type="button" class="secondary tinyBtn" data-web-fill-next="${escHtml(b.n)}">${escHtml(b.n)} (resume)</button>`).join('')}</div>` : ''}
            </div>
            <div class="rdmLiveFooterActions">
              <button type="button" class="primary dangerBtn" id="webBtnScrConfirmWicket">Confirm Wicket</button>
              <button type="button" class="secondary" data-web-close-sub>Cancel</button>
            </div>
          </div>
        ` : ''}

        ${subPanel === 'RETIRE' ? `
          <div class="rdmScorerPanelBox">
            <strong class="rdmScorePanelHeading">Retire Hurt (No Wicket Lost)</strong>
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>Retiring Batter</span>
                <select id="webScrRetireWho">
                  <option value="STR">Striker (${escHtml(live.str || 'Striker')})</option>
                  <option value="NSTR">Non-Striker (${escHtml(live.nstr || 'Non-Striker')})</option>
                </select>
              </label>
              <label class="proField"><span>Replacement Batter</span><input id="webScrRetireNext" list="rdmWebScorerPlayers" placeholder="Incoming batter"></label>
            </div>
            <div class="rdmLiveFooterActions">
              <button type="button" class="primary" id="webBtnScrConfirmRetire">Confirm Retire Hurt</button>
              <button type="button" class="secondary" data-web-close-sub>Cancel</button>
            </div>
          </div>
        ` : ''}

        ${subPanel === 'PENALTY' ? `
          <div class="rdmScorerPanelBox">
            <strong class="rdmScorePanelHeading">Award Penalty Runs</strong>
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>Penalty Runs</span><input id="webScrPenaltyRuns" type="number" min="1" max="20" value="5"></label>
              <label class="proField"><span>Reason (optional)</span><input id="webScrPenaltyNote" placeholder="e.g. Helmet hit"></label>
            </div>
            <div class="rdmLiveFooterActions">
              <button type="button" class="primary" id="webBtnScrConfirmPenalty">Add Penalty Runs</button>
              <button type="button" class="secondary" data-web-close-sub>Cancel</button>
            </div>
          </div>
        ` : ''}

        ${subPanel === 'INNINGS' ? `
          <div class="rdmScorerPanelBox">
            <strong class="rdmScorePanelHeading">Start 2nd Innings (Target ${(live.bat === 'RDM' ? live.s.R.r : live.s.O.r) + 1})</strong>
            <div class="rdmScorerCreaseGrid">
              <label class="proField"><span>New Striker</span><input id="webScrInnStriker" list="rdmWebScorerPlayers" placeholder="Striker"></label>
              <label class="proField"><span>New Non-Striker</span><input id="webScrInnNonStriker" list="rdmWebScorerPlayers" placeholder="Non-striker"></label>
            </div>
            <label class="proField" style="margin-top:8px;"><span>Opening Bowler</span><input id="webScrInnBowler" list="rdmWebScorerPlayers" placeholder="Bowler"></label>
            <div class="rdmLiveFooterActions">
              <button type="button" class="primary" id="webBtnScrConfirmInnings">Start 2nd Innings</button>
              <button type="button" class="secondary" data-web-close-sub>Cancel</button>
            </div>
          </div>
        ` : ''}

        ${subPanel === 'FINISH' ? `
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
            ${!(m.statsSynced || (() => { try { return localStorage.getItem(`rdm_stats_synced_${activeDocId}`) === '1'; } catch { return false; } })()) ? `
              <label class="proField" style="flex-direction:row;align-items:center;gap:8px;margin:10px 0 8px;">
                <input type="checkbox" id="webScrFinishAutoSync" checked style="width:18px;height:18px;">
                <span>Auto-Sync Batting &amp; Bowling Stats to PlayerStats</span>
              </label>
            ` : `<p style="margin:8px 0;font-size:0.82rem;color:#047857;font-weight:700;">Career stats already synced for this match.</p>`}
            <div class="rdmLiveFooterActions">
              <button type="button" class="primary" id="webBtnScrConfirmFinish">Save &amp; Finish Match</button>
              <button type="button" class="secondary" id="webBtnScrFinishPoster">Result Poster</button>
              <button type="button" class="secondary" data-web-close-sub>Cancel</button>
            </div>
          </div>
        ` : ''}

        <div class="rdmLiveFooterActions is-between">
          <div class="rdmLiveFooterBtnsLeft">
            ${live.inn === 1 ? `<button type="button" class="secondary" id="webBtnScrSwitchInnings">2nd Innings</button>` : ''}
            <button type="button" class="secondary" id="webBtnScrFinishToggle">Finish Match</button>
            <button type="button" class="secondary" id="webBtnScrShare">Share</button>
          </div>
          <button type="button" class="secondary" id="webBtnScrViewPublic">Full Scorecard &amp; Graphs</button>
        </div>
      `;
    };

    modal.innerHTML = `
      <div class="dialog rdmUnifiedDialog rdmLiveDialog">
        <button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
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

    const refreshView = () => {
      const cur = activeDocId ? getMatch() : null;
      bodyEl.innerHTML = cur ? renderScorerConsole(cur) : renderStartPicker();
      bindBody();
    };

    const bindBody = () => {
      const quickForm = bodyEl.querySelector('#rdmLiveQuickStartForm');
      if (quickForm) {
        bodyEl.querySelectorAll('[data-web-qs-overs]').forEach(btn => {
          btn.addEventListener('click', () => {
            const inp = bodyEl.querySelector('#webQsOversInput');
            if (inp) inp.value = btn.dataset.webQsOvers;
          });
        });
        const syncToss = () => {
          const tw = bodyEl.querySelector('#webQsTossWinner')?.value;
          const td = bodyEl.querySelector('#webQsTossDecision')?.value;
          const bs = bodyEl.querySelector('#webQsBattingSide');
          if (bs && tw && td) {
            bs.value = (tw === 'RDM' && td === 'BAT') || (tw === 'OPP' && td === 'BOWL') ? 'RDM' : 'OPP';
          }
        };
        bodyEl.querySelector('#webQsTossWinner')?.addEventListener('change', syncToss);
        bodyEl.querySelector('#webQsTossDecision')?.addEventListener('change', syncToss);

        quickForm.addEventListener('submit', async e => {
          e.preventDefault();
          if (busy) return;
          busy = true;
          try {
            const fd = new FormData(quickForm);
            const opponent = String(fd.get('opponent') || '').trim();
            const overs = Math.max(1, Math.min(50, Number(fd.get('overs')) || 20));
            const tossWinner = String(fd.get('tossWinner') || 'RDM');
            const tossDecision = String(fd.get('tossDecision') || 'BAT');
            const battingSide = String(fd.get('battingSide') || 'RDM');
            const venueName = String(fd.get('venueName') || 'Mahuawan Ground').trim();
            const striker = String(fd.get('striker') || '').trim();
            const nonStriker = String(fd.get('nonStriker') || '').trim();
            const bowler = String(fd.get('bowler') || '').trim();
            const baseMatch = {
              opponent,
              overs,
              tossWinner: tossWinner === 'OPP' ? 'OPPONENT' : 'RDM',
              tossDecision: tossDecision === 'BOWL' ? 'BOWLING' : 'BATTING',
              venueName,
              venue: venueName,
              date: new Date().toISOString().slice(0, 10),
              matchStatus: 'LIVE',
              status: 'LIVE',
              createdMs: Date.now()
            };
            const initState = createInitialLiveState(baseMatch, {
              battingSide,
              oversLimit: overs,
              tossWinner,
              tossDecision,
              striker,
              nonStriker,
              bowler
            });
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

      bodyEl.querySelectorAll('[data-web-tap-edit]').forEach(btn => {
        btn.addEventListener('click', () => {
          const slot = btn.dataset.webTapEdit;
          editSlot = editSlot === slot ? '' : slot;
          refreshView();
        });
      });
      bodyEl.querySelector('#webBtnCloseEditSlot')?.addEventListener('click', () => { editSlot = ''; refreshView(); });
      bodyEl.querySelectorAll('[data-web-fill-edit]').forEach(btn => {
        btn.addEventListener('click', () => {
          const inp = bodyEl.querySelector('#webInpEditSlotName');
          if (inp) inp.value = btn.dataset.webFillEdit;
        });
      });
      const applyEditSlot = async mode => {
        const nm = bodyEl.querySelector('#webInpEditSlotName')?.value?.trim();
        if (!nm) { window.toast?.('Enter a player name'); return; }
        const live = ensureLiveObj(cur);
        pushUndo(activeDocId, live);
        const next = renameOrReplaceLivePlayer(live, editSlot, nm, mode);
        editSlot = '';
        await commitLive(next);
        window.toast?.(mode === 'RENAME' ? 'Player renamed' : 'Player switched');
      };
      bodyEl.querySelector('#webBtnEditRename')?.addEventListener('click', () => applyEditSlot('RENAME'));
      bodyEl.querySelector('#webBtnEditReplace')?.addEventListener('click', () => applyEditSlot('REPLACE'));

      bodyEl.querySelectorAll('[data-web-quick-bowler]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const live = ensureLiveObj(cur);
          pushUndo(activeDocId, live);
          await commitLive(renameOrReplaceLivePlayer(live, 'BWL', btn.dataset.webQuickBowler, 'REPLACE'));
        });
      });
      bodyEl.querySelector('#webBtnConfirmNextBowler')?.addEventListener('click', async () => {
        const nm = bodyEl.querySelector('#webInpNextBowlerPrompt')?.value?.trim();
        if (!nm) { window.toast?.('Select next bowler'); return; }
        const live = ensureLiveObj(cur);
        pushUndo(activeDocId, live);
        await commitLive(renameOrReplaceLivePlayer(live, 'BWL', nm, 'REPLACE'));
      });

      bodyEl.querySelectorAll('[data-web-toggle-extra]').forEach(btn => {
        btn.addEventListener('click', () => {
          const mod = btn.dataset.webToggleExtra;
          extraMod = extraMod === mod ? 'NONE' : mod;
          if (extraMod !== 'NB') nbByeFlag = false;
          refreshView();
        });
      });
      bodyEl.querySelector('#webBtnClearExtraMod')?.addEventListener('click', () => { extraMod = 'NONE'; nbByeFlag = false; refreshView(); });
      bodyEl.querySelector('#webBtnToggleNbBye')?.addEventListener('click', () => { nbByeFlag = !nbByeFlag; refreshView(); });

      bodyEl.querySelectorAll('[data-score-runs]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const runs = Number(btn.dataset.scoreRuns) || 0;
          if ((extraMod === 'B' || extraMod === 'LB') && runs === 0) {
            window.toast?.('Bye/Leg Bye needs at least 1 run');
            return;
          }
          const live = ensureLiveObj(cur);
          pushUndo(activeDocId, live);
          const next = recordLiveBall(live, { runs, extraType: extraMod, nbBye: nbByeFlag });
          extraMod = 'NONE';
          nbByeFlag = false;
          await commitLive(next);
        });
      });

      bodyEl.querySelector('#webBtnScore5')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        pushUndo(activeDocId, live);
        const next = recordLiveBall(live, { runs: 5, extraType: extraMod, nbBye: nbByeFlag });
        extraMod = 'NONE';
        nbByeFlag = false;
        await commitLive(next);
      });

      bodyEl.querySelector('#webBtnScrSwapStrike')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        pushUndo(activeDocId, live);
        await commitLive(swapLiveStrike(live));
      });

      bodyEl.querySelector('#webBtnScrUndo')?.addEventListener('click', async () => {
        const arr = loadUndoStack(activeDocId);
        const prevJson = arr.pop();
        if (!prevJson) return;
        saveUndoStack(activeDocId, arr);
        await commitLive(JSON.parse(prevJson));
        window.toast?.('Undid last action');
      });

      bodyEl.querySelectorAll('[data-web-close-sub]').forEach(btn => {
        btn.addEventListener('click', () => { subPanel = ''; refreshView(); });
      });

      bodyEl.querySelector('#webBtnScrToggleWicket')?.addEventListener('click', () => {
        subPanel = subPanel === 'WICKET' ? '' : 'WICKET';
        refreshView();
      });
      bodyEl.querySelector('#webScrDismissal')?.addEventListener('change', e => {
        const wrap = bodyEl.querySelector('#webScrOutWrap');
        if (wrap) wrap.style.display = e.target.value === 'run out' ? 'block' : 'none';
      });
      bodyEl.querySelectorAll('[data-web-fill-next]').forEach(btn => {
        btn.addEventListener('click', () => {
          const inp = bodyEl.querySelector('#webScrNextBatter');
          if (inp) inp.value = btn.dataset.webFillNext;
        });
      });
      bodyEl.querySelector('#webBtnScrConfirmWicket')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        const dismissal = bodyEl.querySelector('#webScrDismissal')?.value || 'b';
        const outSide = bodyEl.querySelector('#webScrOutSide')?.value || 'STR';
        const fielder = bodyEl.querySelector('#webScrFielder')?.value?.trim() || '';
        const runs = Number(bodyEl.querySelector('#webScrWicketRuns')?.value) || 0;
        const nextBatter = bodyEl.querySelector('#webScrNextBatter')?.value?.trim() || '';
        pushUndo(activeDocId, live);
        subPanel = '';
        const usedExtra = extraMod;
        extraMod = 'NONE';
        nbByeFlag = false;
        const next = recordLiveBall(live, {
          runs,
          extraType: usedExtra,
          isWicket: true,
          dismissal,
          fielder,
          outSide,
          nextBatter
        });
        await commitLive(next);
      });

      bodyEl.querySelector('#webBtnScrRetireToggle')?.addEventListener('click', () => {
        subPanel = subPanel === 'RETIRE' ? '' : 'RETIRE';
        refreshView();
      });
      bodyEl.querySelector('#webBtnScrConfirmRetire')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        const who = bodyEl.querySelector('#webScrRetireWho')?.value || 'STR';
        const nextBatter = bodyEl.querySelector('#webScrRetireNext')?.value?.trim() || '';
        pushUndo(activeDocId, live);
        subPanel = '';
        await commitLive(retireLiveBatter(live, { who, nextBatter }));
      });

      bodyEl.querySelector('#webBtnScrPenaltyToggle')?.addEventListener('click', () => {
        subPanel = subPanel === 'PENALTY' ? '' : 'PENALTY';
        refreshView();
      });
      bodyEl.querySelector('#webBtnScrConfirmPenalty')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        const runs = Math.max(1, Number(bodyEl.querySelector('#webScrPenaltyRuns')?.value) || 5);
        const note = bodyEl.querySelector('#webScrPenaltyNote')?.value?.trim() || '';
        pushUndo(activeDocId, live);
        subPanel = '';
        await commitLive(recordLiveBall(live, { runs, extraType: 'PEN', commentary: note ? `Penalty +${runs} (${note})` : '' }));
      });

      bodyEl.querySelector('#webBtnScrSwitchInnings')?.addEventListener('click', () => {
        subPanel = subPanel === 'INNINGS' ? '' : 'INNINGS';
        refreshView();
      });
      bodyEl.querySelector('#webBtnScrConfirmInnings')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        pushUndo(activeDocId, live);
        subPanel = '';
        const next = switchLiveInnings(live, {
          striker: bodyEl.querySelector('#webScrInnStriker')?.value?.trim() || '',
          nonStriker: bodyEl.querySelector('#webScrInnNonStriker')?.value?.trim() || '',
          bowler: bodyEl.querySelector('#webScrInnBowler')?.value?.trim() || ''
        });
        await commitLive(next);
        window.toast?.('2nd Innings started');
      });

      bodyEl.querySelector('#webBtnScrFinishToggle')?.addEventListener('click', () => {
        subPanel = subPanel === 'FINISH' ? '' : 'FINISH';
        refreshView();
      });
      bodyEl.querySelector('#webBtnScrFinishPoster')?.addEventListener('click', () => {
        window.rdmDownloadMatchPoster?.(activeDocId);
      });
      bodyEl.querySelector('#webBtnScrConfirmFinish')?.addEventListener('click', async () => {
        const live = ensureLiveObj(cur);
        const resVal = bodyEl.querySelector('#webScrFinishResult')?.value || '';
        const potmVal = bodyEl.querySelector('#webScrFinishPotm')?.value?.trim() || '';
        const autoSyncChecked = Boolean(bodyEl.querySelector('#webScrFinishAutoSync')?.checked);
        let alreadySynced = Boolean(cur.statsSynced);
        try {
          if (!alreadySynced && localStorage.getItem(`rdm_stats_synced_${activeDocId}`) === '1') alreadySynced = true;
        } catch {}
        subPanel = '';
        const patch = buildMatchLivePatch(cur, live, { complete: true, result: resVal, potm: potmVal });
        if (autoSyncChecked && !alreadySynced) {
          patch.statsSynced = true;
          patch.note = cur.note || '';
        }
        await saveLiveMatchToCloud(activeDocId, patch);
        if (autoSyncChecked && !alreadySynced && typeof window.rdmComputeAutoStatsPlan === 'function') {
          const playersList = typeof D !== 'undefined' && Array.isArray(D.players) ? D.players : [];
          const statsList = typeof XD !== 'undefined' && Array.isArray(XD.stats) ? XD.stats : [];
          const plan = window.rdmComputeAutoStatsPlan({ match: cur, liveState: live, players: playersList, stats: statsList });
          for (const u of plan) {
            try {
              const cleanStat = window.rdmPrepareFirestorePayload
                ? window.rdmPrepareFirestorePayload('PlayerStats', u.payload)
                : { ...u.payload, updatedAt: window.rdmStamp?.() || Date.now() };
              if (typeof rdmDB !== 'undefined') {
                await rdmDB.collection('PlayerStats').doc(u.playerId).set(cleanStat, { merge: true });
              }
              const idx = statsList.findIndex(s => s.playerId === u.playerId);
              if (idx >= 0) Object.assign(statsList[idx], u.payload);
              else statsList.push({ ...u.payload, _docId: u.playerId });
            } catch (err) {
              window.rdmReportWriteError?.(err, 'Auto stats sync');
            }
          }
          try { localStorage.setItem(`rdm_stats_synced_${activeDocId}`, '1'); } catch {}
          window.xrender?.();
          window.toast?.(plan.length ? `Match finished · ${plan.length} player stats synced!` : 'Match completed & synced live!');
        } else {
          window.toast?.('Match completed & synced live!');
        }
        closeModal();
      });

      bodyEl.querySelector('#webBtnScrShare')?.addEventListener('click', () => {
        shareMatchSummaryCard(cur, computeLiveMatchStrategy(cur));
      });

      bodyEl.querySelector('#webBtnScrViewPublic')?.addEventListener('click', () => {
        closeModal();
        window.rdmOpenLiveScorecard?.(activeDocId);
      });
    };

    refreshView();
  };

  window.rdmParseLiveMatchState = parseLiveMatchState;
})();

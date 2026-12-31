/* RDM V8.0.0 Full Cricket Portal + Real-Time Sync + Redesigned Admin Command Workspace */
const V6COL = { records: 'TeamRecords', tournaments: 'Tournaments', opponents: 'Opponents' };
let V6 = { records: [], tournaments: [], opponents: [] };
let v6Season = 'ALL';
let v6RecordType = 'MATCH';
let v6CompareA = '';
let v6CompareB = '';
let v6RealtimeActive = false;

const v6doc = d => ({ ...d.data(), _docId: d.id });
const v6Strip = obj => typeof window.rdmStripDocMeta === 'function' ? window.rdmStripDocMeta(obj) : (() => { const c = { ...(obj || {}) }; delete c._docId; delete c._profileUid; return c; })();
const v6Err = (err, label) => typeof window.rdmReportWriteError === 'function' ? window.rdmReportWriteError(err, label) : console.warn(label, err);

function v6HasPending(key) {
  const ov = window.rdmGetOverrides?.();
  return !!(ov?.v6Pending?.[key] && Array.isArray(ov?.v6?.[key]));
}

function v6HydrateLocal() {
  const ov = window.rdmGetOverrides?.();
  if (ov?.v6) {
    ['records', 'tournaments', 'opponents'].forEach(k => {
      if (Array.isArray(ov.v6[k])) V6[k] = ov.v6[k];
    });
  }
}

function v6ClearOverride(key, force = false) {
  window.rdmSetOverrides?.(o => {
    if (!force && o.v6Pending?.[key]) return;
    if (o.v6 && key in o.v6) delete o.v6[key];
    if (o.v6Pending && key in o.v6Pending) delete o.v6Pending[key];
  });
}

function v6SaveOverride(key, arr, pending = true) {
  window.rdmSetOverrides?.(o => {
    o.v6 = o.v6 || {};
    o.v6[key] = arr;
    o.v6Pending = o.v6Pending || {};
    o.v6Pending[key] = pending;
  });
}
window.v6SaveOverride = v6SaveOverride;
window.v6ClearOverride = v6ClearOverride;

function v6MergePending(key, remoteDocs) {
  const ov = window.rdmGetOverrides?.();
  const pendingArr = (ov?.v6Pending?.[key] && Array.isArray(ov?.v6?.[key]))
    ? ov.v6[key].filter(it => it && String(it._docId || '').startsWith('loc_'))
    : [];
  if (!pendingArr.length) {
    v6ClearOverride(key, true);
    return remoteDocs;
  }
  const seen = new Set(remoteDocs.map(d => d._docId));
  return [...pendingArr.filter(p => !seen.has(p._docId)), ...remoteDocs];
}

async function v6load() {
  if (typeof rdmDB === 'undefined') return;
  try {
    const [r, t, o] = await Promise.all(Object.values(V6COL).map(c => rdmDB.collection(c).get()));
    V6.records = v6MergePending('records', r.docs.map(v6doc));
    V6.tournaments = v6MergePending('tournaments', t.docs.map(v6doc));
    V6.opponents = v6MergePending('opponents', o.docs.map(v6doc));
  } catch (e) {
    console.warn('Local fallback for v6', e?.code || e);
    v6HydrateLocal();
  }
  v6render();
}
window.v6load = v6load;

function v6StartRealtimeSync() {
  if (v6RealtimeActive || typeof rdmDB === 'undefined') return;
  v6RealtimeActive = true;
  const watch = (col, key) => {
    try {
      rdmDB.collection(col).onSnapshot(snap => {
        V6[key] = v6MergePending(key, snap.docs.map(v6doc));
        v6render();
        window.rdmHardRenderTournaments?.();
        window.refreshAdminSectionManager?.();
      }, err => console.warn('V6 realtime watch error:', col, err?.code || err));
    } catch (e) {
      console.warn('V6 realtime init skipped:', col, e);
    }
  };
  watch(V6COL.records, 'records');
  watch(V6COL.tournaments, 'tournaments');
  watch(V6COL.opponents, 'opponents');
}

function v6render() {
  v6Home();
  v6Records();
  v6Tournaments();
  v6Search();
  setTimeout(v6EnhanceMatches, 30);
}

function rdmParseClockParts(str) {
  const m = String(str || '').match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);
  if (!m) return null;
  let hh = Number(m[1]);
  const mm = Number(m[2]);
  const ss = Number(m[3] || 0);
  const mer = (m[4] || '').toUpperCase();
  if (mer === 'PM' && hh < 12) hh += 12;
  if (mer === 'AM' && hh === 12) hh = 0;
  return { hh, mm, ss };
}

function rdmParseMatchDateTime(m) {
  if (!m) return null;
  const rawField = m.scheduledAt ?? m.startTime ?? m.dateTime ?? m.date ?? m.matchDate;
  if (rawField && typeof rawField === 'object') {
    if (typeof rawField.toDate === 'function') {
      const d = rawField.toDate();
      return isNaN(d?.getTime?.()) ? null : d;
    }
    if (typeof rawField.seconds === 'number') {
      const d = new Date(rawField.seconds * 1000);
      return isNaN(d.getTime()) ? null : d;
    }
  }
  const rawDate = String(rawField || '').trim();
  if (!rawDate) return null;
  const rawTime = String(m.time ?? m.matchTime ?? '').trim();
  const timeFromTimeField = rdmParseClockParts(rawTime);
  const timeFromDateField = rdmParseClockParts(rawDate);
  const clock = timeFromTimeField || timeFromDateField || { hh: 9, mm: 0, ss: 0 };

  const isoDate = rawDate.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);
  if (isoDate) {
    if (/[T]\d{2}:\d{2}/.test(rawDate) && /(?:Z|[+-]\d{2}:?\d{2})$/i.test(rawDate) && !timeFromTimeField) {
      const exactIso = new Date(rawDate);
      if (!isNaN(exactIso.getTime())) return exactIso;
    }
    return new Date(Number(isoDate[1]), Number(isoDate[2]) - 1, Number(isoDate[3]), clock.hh, clock.mm, clock.ss, 0);
  }

  const dmy = rawDate.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
  if (dmy) {
    return new Date(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1]), clock.hh, clock.mm, clock.ss, 0);
  }

  const combined = rawTime && !/\d{1,2}:\d{2}/.test(rawDate) ? `${rawDate} ${rawTime}` : rawDate;
  const parsed = new Date(combined);
  if (!isNaN(parsed.getTime())) {
    if (timeFromTimeField && !/\d{1,2}:\d{2}/.test(rawDate)) {
      parsed.setHours(timeFromTimeField.hh, timeFromTimeField.mm, timeFromTimeField.ss, 0);
    } else if (!timeFromTimeField && !timeFromDateField) {
      parsed.setHours(9, 0, 0, 0);
    }
    return parsed;
  }
  return null;
}
function rdmPad2(n) { return String(Math.max(0, Math.floor(n))).padStart(2, '0'); }

window.rdmTickHomeCountdown = function () {
  const cd = document.getElementById('homeCountdown');
  const note = document.getElementById('homeCountdownNote');
  if (!cd) return;
  const isLive = cd.dataset.isLive === '1';
  if (isLive) {
    cd.hidden = true;
    if (note) { note.hidden = false; note.textContent = 'LIVE NOW'; }
    return;
  }
  const ts = Number(cd.dataset.targetMs || '0');
  if (!ts) {
    cd.hidden = true;
    if (note) {
      note.hidden = cd.dataset.hasUpcoming !== '1';
      if (cd.dataset.hasUpcoming === '1') note.textContent = 'Schedule Date & Time TBA';
    }
    return;
  }
  const left = ts - Date.now();
  if (left <= 0) {
    cd.hidden = true;
    if (note) { note.hidden = false; note.textContent = 'Match Day / Starting Soon'; }
    return;
  }
  const totalSec = Math.floor(left / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  const dEl = document.getElementById('cdDays');
  const hEl = document.getElementById('cdHours');
  const mEl = document.getElementById('cdMinutes');
  const sEl = document.getElementById('cdSeconds');
  if (dEl) dEl.textContent = rdmPad2(days);
  if (hEl) hEl.textContent = rdmPad2(hours);
  if (mEl) mEl.textContent = rdmPad2(minutes);
  if (sEl) sEl.textContent = rdmPad2(seconds);
  cd.hidden = false;
  if (note) note.hidden = true;
};

function rdmClassifyMatchStatus(m) {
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

function rdmClassifyMatchOutcome(m) {
  if (!m) return null;
  const st = rdmClassifyMatchStatus(m);
  if (st === 'CANCELLED' || st === 'UPCOMING' || st === 'LIVE') return null;

  const oppUpper = String(m.opponent || '').trim().toUpperCase();
  const inspectResult = txt => {
    const s = String(txt || '').trim().toUpperCase();
    if (!s) return null;
    if (/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(s)) return 'NO_RESULT';
    if (/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(s)) return 'TIE';
    if (/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(s)) return 'LOSS';
    if (oppUpper && s.includes(oppUpper) && new RegExp(`\\b(?:WON|WIN|VICTORY)\\b`).test(s) && !/\bRDM\b/.test(s)) return 'LOSS';
    const wonMatch = s.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);
    if (wonMatch) {
      const prefix = wonMatch[1].replace(/[^A-Z0-9 ]+/g, ' ').trim();
      if (!prefix || /\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(prefix)) return 'WIN';
      return 'LOSS';
    }
    return null;
  };

  const fromResult = inspectResult(m.result);
  if (fromResult) return fromResult;

  const fromStatus = inspectResult(m.status || m.matchStatus);
  if (fromStatus) return fromStatus;

  const noteClean = String(m.note || '')
    .replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi, ' ');
  const fromNote = inspectResult(noteClean);
  if (fromNote) return fromNote;

  const ourP = rdmParseCricketScore(m.ourScore);
  const oppP = rdmParseCricketScore(m.oppScore);
  if (ourP && oppP) {
    if (ourP.runs > oppP.runs) return 'WIN';
    if (ourP.runs < oppP.runs) return 'LOSS';
    return 'TIE';
  }
  return null;
}

function rdmComputeMatchSummaryStats(matches) {
  const list = Array.isArray(matches) ? matches : [];
  const counts = { ALL: list.length, UPCOMING: 0, LIVE: 0, COMPLETED: 0, CANCELLED: 0 };
  let wins = 0;
  let losses = 0;
  let ties = 0;
  let noResult = 0;
  let highestScore = null;
  const decidedItems = [];

  list.forEach((m, idx) => {
    const st = rdmClassifyMatchStatus(m);
    if (st === 'LIVE') counts.LIVE++;
    else if (st === 'COMPLETED') counts.COMPLETED++;
    else if (st === 'CANCELLED') counts.CANCELLED++;
    else counts.UPCOMING++;

    const outcome = rdmClassifyMatchOutcome(m);
    if (outcome === 'WIN') wins++;
    else if (outcome === 'LOSS') losses++;
    else if (outcome === 'TIE') ties++;
    else if (outcome === 'NO_RESULT') noResult++;

    if (outcome === 'WIN' || outcome === 'LOSS' || outcome === 'TIE' || outcome === 'NO_RESULT') {
      const parsedDt = rdmParseMatchDateTime(m);
      const ts = parsedDt?.getTime() || Number(m.createdMs || 0) || (list.length - idx);
      const rawDateStr = String(m.date || m.matchDate || '').trim();
      let dateLabel = '';
      if (parsedDt && !isNaN(parsedDt.getTime())) {
        dateLabel = parsedDt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      } else if (rawDateStr) {
        dateLabel = rawDateStr;
      } else if (m.updatedAt && typeof m.updatedAt.toDate === 'function') {
        const ud = m.updatedAt.toDate();
        if (!isNaN(ud?.getTime?.())) dateLabel = ud.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      } else if (Number(m.createdMs || 0) > 0) {
        dateLabel = new Date(Number(m.createdMs)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      }
      const code = outcome === 'WIN' ? 'W' : outcome === 'LOSS' ? 'L' : outcome === 'TIE' ? 'T' : 'NR';
      decidedItems.push({
        code,
        outcome,
        ts,
        date: rawDateStr,
        dateLabel: dateLabel || 'Result logged',
        opponent: String(m.opponent || 'Opponent').trim() || 'Opponent',
        venue: String(m.venueName || m.venue || '').trim(),
        potm: String(m.potm || '').trim(),
        ourScore: String(m.ourScore || '').trim(),
        oppScore: String(m.oppScore || '').trim(),
        result: String(m.result || m.margin || m.note || '').trim()
      });
    }

    if (st === 'COMPLETED' || st === 'LIVE') {
      const parsedOur = rdmParseCricketScore(m.ourScore);
      if (parsedOur && parsedOur.runs >= 0 && String(m.ourScore || '').trim()) {
        if (
          !highestScore ||
          parsedOur.runs > highestScore.runs ||
          (parsedOur.runs === highestScore.runs && (parsedOur.wickets ?? 99) < (highestScore.wickets ?? 99))
        ) {
          highestScore = {
            runs: parsedOur.runs,
            wickets: parsedOur.wickets,
            display: String(m.ourScore).trim(),
            opponent: m.opponent || 'Opponent'
          };
        }
      }
    }
  });

  const played = counts.COMPLETED;
  const decided = wins + losses + ties;
  const denom = decided > 0 ? decided : (played > noResult ? played - noResult : 0);
  const winPctNum = denom > 0 ? Math.round((wins / denom) * 1000) / 10 : null;
  const winPctText = winPctNum === null
    ? '—'
    : (Number.isInteger(winPctNum) ? `${winPctNum}%` : `${winPctNum.toFixed(1)}%`);

  decidedItems.sort((a, b) => b.ts - a.ts);
  let winStreak = 0;
  for (const item of decidedItems) {
    if (item.outcome === 'NO_RESULT') continue;
    if (item.outcome === 'WIN') winStreak++;
    else break;
  }
  const recentForm = decidedItems.slice(0, 5);
  let cumWins = 0;
  let cumDecided = 0;
  const recentTrend = [...decidedItems.slice(0, 8)].reverse().map((item, i) => {
    if (item.outcome === 'WIN') { cumWins++; cumDecided++; }
    else if (item.outcome === 'LOSS' || item.outcome === 'TIE') { cumDecided++; }
    const runningWinPct = cumDecided > 0 ? Math.round((cumWins / cumDecided) * 1000) / 10 : (cumWins > 0 ? 100 : 50);
    return { ...item, index: i + 1, runningWinPct };
  });

  return {
    totalFixtures: counts.ALL,
    played,
    upcoming: counts.UPCOMING,
    live: counts.LIVE,
    cancelled: counts.CANCELLED,
    wins,
    losses,
    ties,
    noResult,
    decided,
    winStreak,
    winPctNum,
    winPctText,
    highestScore,
    recentForm,
    recentTrend
  };
}
window.rdmComputeMatchSummaryStats = rdmComputeMatchSummaryStats;

function rdmPickNextUpcomingMatch(matches) {
  const upcomingPool = (matches || []).filter(x => rdmClassifyMatchStatus(x) === 'UPCOMING');
  if (!upcomingPool.length) return null;
  const now = Date.now();
  const withDates = upcomingPool.map(m => ({ m, ts: rdmParseMatchDateTime(m)?.getTime() ?? null }));
  const futureDated = withDates.filter(x => x.ts && x.ts > now).sort((a, b) => a.ts - b.ts);
  if (futureDated.length) return futureDated[0].m;
  const anyDated = withDates.filter(x => x.ts).sort((a, b) => b.ts - a.ts);
  if (anyDated.length) return anyDated[0].m;
  return upcomingPool[0];
}

window.rdmRenderHomeMatchHub = function () {
  const hub = document.getElementById('homeMatchHub');
  if (!hub) return;
  const matches = Array.isArray(window.D?.matches) ? D.matches : [];
  const liveMatch = matches.find(x => rdmClassifyMatchStatus(x) === 'LIVE');
  const upcoming = liveMatch || rdmPickNextUpcomingMatch(matches);
  const recent = matches.find(x => rdmClassifyMatchStatus(x) === 'COMPLETED');
  const isLive = !!liveMatch;
  const liveStrat = (isLive && upcoming && window.RdmLiveScore) ? window.RdmLiveScore.computeLiveMatchStrategy(upcoming) : null;
  const target = isLive ? null : rdmParseMatchDateTime(upcoming);
  const targetMs = target ? target.getTime() : 0;
  const isAdm = typeof rdmAdmin === 'function' && rdmAdmin();
  const sig = JSON.stringify([
    isLive ? 'LIVE' : 'NEXT',
    isAdm ? '1' : '0',
    upcoming?._docId || '', upcoming?.opponent || '', upcoming?.date || '', upcoming?.time || '', upcoming?.venueName || upcoming?.venue || '',
    upcoming?.ourScore || '', upcoming?.oppScore || '', upcoming?.ourOvers || '', upcoming?.oppOvers || '',
    upcoming?.updatedMs || 0, upcoming?.partnerships || '', targetMs,
    recent?.opponent || '', recent?.ourScore || '', recent?.oppScore || '', recent?.result || recent?.note || recent?.status || ''
  ]);
  if (hub.dataset.hubSig !== sig) {
    hub.dataset.hubSig = sig;
    const upVenue = upcoming?.venueName || upcoming?.venue || '';
    const upMeta = [upcoming?.date, upcoming?.time, upVenue].filter(Boolean).map(mini).join(' · ');
    const upScore = isLive
      ? (liveStrat ? `RDM ${esc(liveStrat.ourDisplay)} · ${mini(upcoming.opponent || 'Opp')} ${esc(liveStrat.oppDisplay)}` : ((upcoming?.ourScore || upcoming?.oppScore) ? `RDM ${esc(upcoming.ourScore || '—')} vs ${esc(upcoming.oppScore || '—')}` : ''))
      : '';
    const recentScore = recent && (recent.ourScore || recent.oppScore) ? `RDM ${esc(recent.ourScore || '—')} · ${mini(recent.opponent || 'Opp')} ${esc(recent.oppScore || '—')}` : '';
    const recentText = recent ? [recentScore, mini(recent.result || recent.note || recent.status || '')].filter(Boolean).join(' — ') : 'Latest scorecard updates will appear here';

    let liveDetailHtml = '';
    if (isLive && liveStrat) {
      const chipFn = window.RdmLiveScore?.renderBallChipHtml || (c => `<span class="rdmBallChip">${esc(c)}</span>`);
      const creaseHtml = liveStrat.hasLiveState
        ? `<div class="rdmHomeCreaseLine"><strong>${esc(liveStrat.live.str || 'Batter')}*</strong> ${liveStrat.strikerRow ? `${liveStrat.strikerRow.r}(${liveStrat.strikerRow.b})` : ''} · ${esc(liveStrat.live.nstr || 'Batter')} ${liveStrat.nonStrikerRow ? `${liveStrat.nonStrikerRow.r}(${liveStrat.nonStrikerRow.b})` : ''} · <strong>${esc(liveStrat.live.bwl || 'Bowler')}</strong></div>`
        : '';
      const overHtml = (liveStrat.thisOver && liveStrat.thisOver.length)
        ? `<div class="rdmLiveOverRow rdmHomeOverRow"><span class="rdmLiveOverLabel">Over</span>${liveStrat.thisOver.map(chipFn).join('')}</div>`
        : '';
      liveDetailHtml = `
        <div class="rdmLiveStrategyBanner rdmHomeLiveBanner ${liveStrat.tone === 'win' ? 'is-win' : liveStrat.tone === 'loss' ? 'is-loss' : ''}">
          <div class="rdmLiveStrategyEquation">${esc(liveStrat.equation)}</div>
          <div class="rdmLiveStrategyVerdict">CRR ${esc(liveStrat.crrText)}${liveStrat.target > 0 ? ` · RRR ${esc(liveStrat.rrrText)}` : ''} · ${esc(liveStrat.verdict)}</div>
        </div>
        ${creaseHtml}
        ${overHtml}
      `;
    }

    const nextActionsHtml = isLive && upcoming
      ? `<div class="rdmHomeLiveActions">
          <button type="button" class="miniMatchLink" onclick="window.rdmOpenLiveScorecard?.('${admEsc(upcoming._docId)}')">Live Scorecard &amp; Strategy ›</button>
          ${isAdm ? `<button type="button" class="miniMatchLink is-scorer" onclick="window.rdmOpenLiveScorer?.('${admEsc(upcoming._docId)}')">Live Scorer</button>` : ''}
        </div>`
      : `<button type="button" class="miniMatchLink" data-go="matches">Open Match Centre ›</button>`;

    hub.innerHTML = `<div class="miniMatch miniMatchNext ${isLive ? 'is-liveHub' : ''}">
      <span>${isLive ? '<span class="rdmLiveTag"><span class="rdmLiveDot"></span>Live Match</span>' : 'Next Match'}</span>
      <b id="homeNextMatch">${upcoming ? 'RDM vs ' + mini(upcoming.opponent || 'Opponent') : 'No upcoming match'}</b>
      ${upcoming ? (upScore ? `<small class="rdmHomeLiveScore">${upScore}</small>${upMeta ? `<small>${upMeta}</small>` : ''}` : (upMeta ? `<small>${upMeta}</small>` : '<small>Date &amp; venue to be confirmed</small>')) : '<small>Check Match Centre for upcoming schedule</small>'}
      ${liveDetailHtml}
      <div class="countdownTimer" id="homeCountdown" data-target-ms="${targetMs || ''}" data-has-upcoming="${upcoming && !isLive ? '1' : '0'}" data-is-live="${isLive ? '1' : '0'}" hidden>
        <div class="cdUnit"><strong id="cdDays">00</strong><span>Days</span></div>
        <span class="cdSep" aria-hidden="true">:</span>
        <div class="cdUnit"><strong id="cdHours">00</strong><span>Hours</span></div>
        <span class="cdSep" aria-hidden="true">:</span>
        <div class="cdUnit"><strong id="cdMinutes">00</strong><span>Minutes</span></div>
        <span class="cdSep" aria-hidden="true">:</span>
        <div class="cdUnit"><strong id="cdSeconds">00</strong><span>Seconds</span></div>
      </div>
      <span class="countdown" id="homeCountdownNote" hidden></span>
      ${nextActionsHtml}
    </div>
    <div class="miniMatch miniMatchRecent">
      <span>Latest Result</span>
      <b class="${recent ? '' : 'mutedTitle'}">${recent ? 'RDM vs ' + mini(recent.opponent || 'Opponent') : 'No result added yet'}</b>
      <small>${recentText}</small>
      <button type="button" class="miniMatchLink" data-go="matches">View Scorecards ›</button>
    </div>`;
  }
  window.rdmTickHomeCountdown();
  const pin = (D.news || []).find(x => x.pinned);
  let b = document.getElementById('noticeBanner');
  if (pin) {
    if (!b) { b = document.createElement('div'); b.id = 'noticeBanner'; b.className = 'noticeBanner'; hub.before(b); }
    const pinSig = JSON.stringify([pin.title || '', pin.text || '']);
    if (b.dataset.pinSig !== pinSig) {
      b.dataset.pinSig = pinSig;
      b.innerHTML = `<div class="noticeBannerMain"><span class="pinTag">Pinned Team Notice</span><b>${mini(pin.title || 'Team Update')}</b><div class="preserveLines">${mini(pin.text || '')}</div></div><button type="button" class="tinyBtn" data-go="news">Open News ›</button>`;
    }
  } else if (b) {
    b.remove();
  }
  rdmRenderHomeHighlights();
};

function rdmParseCricketScore(scoreStr) {
  const s = String(scoreStr || '').trim();
  if (!s) return null;
  const m = s.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);
  if (!m) return null;
  return { runs: Number(m[1]) || 0, wickets: m[2] !== undefined ? Number(m[2]) : null };
}

function rdmComputeBestMatch(matches) {
  const pool = (matches || []).filter(m => {
    const st = rdmClassifyMatchStatus(m);
    if (st === 'CANCELLED') return false;
    return st === 'COMPLETED' || !!(m.result || m.ourScore || m.oppScore || m.potm);
  });
  if (!pool.length) return null;
  const explicitlyFlagged = pool.find(m => m.isBestMatch === true || m.bestMatch === true);
  if (explicitlyFlagged) {
    return {
      match: explicitlyFlagged,
      reason: 'Featured Best Match · Selected by Team Management',
      completedCount: pool.length
    };
  }
  const scored = pool.map((m, idx) => {
    const ourP = rdmParseCricketScore(m.ourScore);
    const oppP = rdmParseCricketScore(m.oppScore);
    const resBlob = [m.result, m.note, m.margin].filter(Boolean).join(' ').toUpperCase();
    const isWin = /\bRDM\s*WON\b|\bWON\b/.test(resBlob) && !/\bLOST\b/.test(resBlob);
    const ourRuns = ourP?.runs || 0;
    const oppRuns = oppP?.runs || 0;
    const totalRuns = ourRuns + oppRuns;
    const diff = (ourP && oppP) ? Math.abs(ourRuns - oppRuns) : null;
    const isClose = diff !== null && diff <= 15;
    const isDominant = isWin && diff !== null && diff >= 40;
    let pts = 0;
    if (isWin) pts += 1000;
    pts += totalRuns;
    if (isClose) pts += 120;
    if (isDominant) pts += 80;
    if (m.potm) pts += 60;
    if (m.batting) pts += 40;
    if (m.bowling) pts += 40;
    let reason = 'Top Logged Match Result';
    if (isWin && isClose) reason = 'Thriller Victory · Narrow Margin Contest';
    else if (isWin && isDominant) reason = 'Commanding RDM Victory';
    else if (isWin && ourRuns > 0) reason = `RDM Victory · ${ourRuns} Runs Scored`;
    else if (m.potm) reason = `Standout Performance · POTM ${mini(m.potm)}`;
    else if (totalRuns > 0) reason = `High-Scoring Match · ${totalRuns} Combined Runs`;
    return { match: m, pts, reason, idx };
  }).sort((a, b) => (b.pts - a.pts) || (a.idx - b.idx));
  const best = scored[0];
  return { match: best.match, reason: best.reason, completedCount: pool.length };
}

function rdmComputePlayerAnalytics(players, statsList, matches, achievements) {
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const list = (players || []).map(p => {
    const agg = (statsList || []).filter(s => s.playerId === p.id).reduce((a, z) => {
      ['matches', 'runs', 'ballsFaced', 'wickets', 'fours', 'sixes', 'fifties', 'hundreds', 'runOuts'].forEach(k => {
        a[k] = xnum(a[k]) + xnum(z[k]);
      });
      a.highScore = Math.max(xnum(a.highScore), xnum(z.highScore));
      a.strikeRate = Math.max(xnum(a.strikeRate), xnum(z.strikeRate));
      const econ = xnum(z.economy);
      if (econ > 0) a.economy = a.economy > 0 ? Math.min(a.economy, econ) : econ;
      if (z.bestBowling) a.bestBowling = z.bestBowling;
      return a;
    }, { matches: 0, runs: 0, ballsFaced: 0, wickets: 0, highScore: 0, fours: 0, sixes: 0, fifties: 0, hundreds: 0, runOuts: 0, strikeRate: 0, economy: 0, bestBowling: '' });

    const pKey = norm(p.name);
    const idKey = norm(p.id);
    const matchPotm = (matches || []).filter(m => {
      const potm = norm(m.potm);
      return potm && ((pKey && potm.includes(pKey)) || (idKey && potm.includes(idKey)));
    }).length;
    const achPotm = (achievements || []).filter(a => {
      if (!/player of the match|potm/i.test(`${a.title || ''} ${a.detail || ''}`)) return false;
      const pn = norm(a.playerName);
      return pn && ((pKey && pn.includes(pKey)) || (idKey && pn.includes(idKey)));
    }).length;
    const potmCount = Math.max(matchPotm, achPotm);
    const mvpPoints =
      agg.runs * 1 +
      agg.fours * 1 +
      agg.sixes * 2 +
      agg.fifties * 15 +
      agg.hundreds * 35 +
      agg.wickets * 22 +
      agg.runOuts * 8 +
      potmCount * 30;
    const hasPerformance =
      agg.matches > 0 || agg.runs > 0 || agg.ballsFaced > 0 || agg.wickets > 0 || agg.highScore > 0 ||
      agg.fours > 0 || agg.sixes > 0 || agg.runOuts > 0 || potmCount > 0;
    return { p, s: agg, potmCount, mvpPoints, hasPerformance };
  });

  const ranked = [...list].sort((a, b) =>
    (b.mvpPoints - a.mvpPoints) ||
    (b.s.runs - a.s.runs) ||
    (b.s.wickets - a.s.wickets) ||
    (b.potmCount - a.potmCount) ||
    (b.s.matches - a.s.matches)
  );
  return { ranked, bestPlayer: ranked[0]?.hasPerformance ? ranked[0] : null };
}

function rdmResolvePotmPlayer(potmText, players) {
  const raw = String(potmText || '').trim();
  if (!raw || !Array.isArray(players) || !players.length) return null;
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const needle = norm(raw);
  if (!needle) return null;
  const exact = players.find(p => norm(p.id) === needle || norm(p.name) === needle);
  if (exact) return exact;
  const matches = players.filter(p => {
    const pk = norm(p.name);
    const ik = norm(p.id);
    return (pk && (needle.includes(pk) || pk.includes(needle))) || (ik && needle.includes(ik));
  });
  matches.sort((a, b) => norm(b.name).length - norm(a.name).length);
  return matches[0] || null;
}

function rdmPotmCornerBadgeHtml(count = 1, title = 'Player of the Match') {
  const showCount = Number(count) > 1;
  return `<span class="rdmPotmPortraitBadge${showCount ? ' has-count' : ''}" title="${esc(title)}" aria-label="${esc(title)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${showCount ? `<span>${esc(String(count))}×</span>` : ''}</span>`;
}

function rdmBestMatchCardHtml(info, compact = false) {
  if (!info || !info.match) {
    return `<article class="spotlightCard">
      <span class="spotlightKicker">Best Match Spotlight</span>
      <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
      <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
      <div class="spotlightActions">
        <button type="button" class="secondary" data-go="matches">Open Match Centre</button>
      </div>
    </article>`;
  }
  const m = info.match;
  const meta = [m.date, m.matchType, m.venueName || m.venue].filter(Boolean).map(mini).join(' · ');
  const verdict = [m.result, m.margin].filter(Boolean).map(mini).join(' · ') || mini(m.note || 'Completed Match');
  const photoFn = typeof window.playerPhotoUrl === 'function' ? window.playerPhotoUrl : (u => u || 'assets/rdm-logo.png?v=38000');
  const potmPlayer = m.potm ? rdmResolvePotmPlayer(m.potm, (typeof D !== 'undefined' ? D.players : []) || []) : null;
  const potmName = potmPlayer ? mini(potmPlayer.name) : mini(m.potm || '');
  const potmPhoto = potmPlayer ? photoFn(potmPlayer.image) : 'assets/rdm-logo.png?v=38000';
  const potmRowHtml = m.potm ? `<div class="spotlightPotmRow${potmPlayer ? ' is-clickable' : ''}"${potmPlayer ? ` role="button" tabindex="0" onclick="openPlayerProfile?.('${esc(potmPlayer.id)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openPlayerProfile?.('${esc(potmPlayer.id)}');}"` : ''}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar" src="${esc(potmPhoto)}" alt="${esc(potmName)} — Player of the Match" onerror="this.onerror=null;this.src='assets/rdm-logo.png?v=38000'">
        ${rdmPotmCornerBadgeHtml(1, `Player of the Match: ${potmName}`)}
      </div>
      <div class="spotlightPotmMeta">
        <span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>Player of the Match</span>
        <strong>${esc(potmName)}</strong>
        ${potmPlayer?.role ? `<small>${esc(mini(potmPlayer.role))}</small>` : ''}
      </div>
    </div>` : '';

  return `<article class="spotlightCard">
    <div class="spotlightHeadRow">
      <div>
        <span class="spotlightKicker">Best Match · ${esc(info.reason)}</span>
        <h3 class="spotlightTitle">RDM vs ${esc(mini(m.opponent || 'Opponent'))}</h3>
      </div>
    </div>
    ${meta ? `<p class="spotlightMeta">${esc(meta)}</p>` : ''}
    ${potmRowHtml}
    ${(m.ourScore || m.oppScore) ? `<div class="spotlightScoreStrip">
      <div class="spotlightScoreCell"><span>RDM Score</span><strong>${esc(m.ourScore || '—')}${m.ourOvers ? ` (${esc(m.ourOvers)} ov)` : ''}</strong></div>
      <div class="spotlightScoreCell"><span>${esc(mini(m.opponent || 'Opponent'))}</span><strong>${esc(m.oppScore || '—')}${m.oppOvers ? ` (${esc(m.oppOvers)} ov)` : ''}</strong></div>
    </div>` : ''}
    <p class="spotlightVerdict">${esc(verdict)}</p>
    <div class="spotlightActions">
      <button type="button" class="secondary" data-go="matches">View Match Centre</button>
      ${m._docId ? `<button type="button" class="tinyBtn" onclick="v6Poster('${esc(m._docId)}')">Match Poster</button>` : ''}
      ${!compact ? `<button type="button" class="tinyBtn" onclick="v6SetRecordType('COMPARE')">Compare Players</button>` : ''}
    </div>
  </article>`;
}

function rdmRenderHomeHighlights() {
  const box = document.getElementById('homePerformanceHighlights');
  if (!box || typeof D === 'undefined') return;
  const bestMatchInfo = rdmComputeBestMatch(D.matches || []);
  const analytics = rdmComputePlayerAnalytics(D.players || [], (typeof XD !== 'undefined' ? XD.stats : []) || [], D.matches || [], (typeof XD !== 'undefined' ? XD.achievements : []) || []);
  const mvp = analytics.bestPlayer;
  const photoFn = typeof window.playerPhotoUrl === 'function' ? window.playerPhotoUrl : (u => u || 'assets/rdm-logo.png?v=38000');

  const mvpPotmBadge = (mvp && mvp.potmCount > 0)
    ? rdmPotmCornerBadgeHtml(mvp.potmCount, `${mvp.potmCount}× Player of the Match`)
    : '';
  const mvpPotmChip = (mvp && mvp.potmCount > 0)
    ? `<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${esc(String(mvp.potmCount))}× Player of the Match</span>`
    : '';

  const mvpHtml = mvp ? `<article class="spotlightCard">
    <span class="spotlightKicker">All-Time Best Performer · MVP</span>
    <div class="mvpHeroRow">
      <div class="rdmPortraitWrap mvpPortraitWrap">
        <img class="mvpAvatar" src="${esc(photoFn(mvp.p.image))}" alt="${esc(mini(mvp.p.name))}" onerror="this.onerror=null;this.src='assets/rdm-logo.png?v=38000'">
        ${mvpPotmBadge}
      </div>
      <div class="mvpIdentity">
        <small>${esc(miniId(mvp.p.id))}${typeof playerCode === 'function' ? ' · ' + esc(playerCode(mvp.p.id)) : ''} · ${esc(String(mvp.mvpPoints))} MVP Pts</small>
        <h3 class="spotlightTitle">${esc(mini(mvp.p.name))}</h3>
        <b>${esc(mini(mvp.p.role))}</b>
        ${mvpPotmChip}
      </div>
    </div>
    <div class="mvpStatsStrip">
      <div class="mvpStatCell"><strong>${mvp.s.matches}</strong><span>Matches</span></div>
      <div class="mvpStatCell"><strong>${mvp.s.runs}</strong><span>Runs</span></div>
      <div class="mvpStatCell"><strong>${mvp.s.wickets}</strong><span>Wickets</span></div>
      <div class="mvpStatCell"><strong>${mvp.potmCount}</strong><span>POTM</span></div>
    </div>
    <div class="spotlightActions">
      <button type="button" class="secondary" onclick="openPlayerProfile?.('${esc(mvp.p.id)}')">View Profile</button>
      <button type="button" class="primary" onclick="window.openPlayerComparison?.('${esc(mvp.p.id)}')">Compare Players</button>
    </div>
  </article>` : `<article class="spotlightCard">
    <span class="spotlightKicker">All-Time Best Performer · MVP</span>
    <h3 class="spotlightTitle">Compare Any Two Players</h3>
    <p class="spotlightMeta">Player impact rankings unlock automatically as match stats and POTM awards are logged. Compare squad members anytime.</p>
    <div class="spotlightActions">
      <button type="button" class="primary" onclick="window.openPlayerComparison?.()">Open Player Comparison</button>
      <button type="button" class="secondary" onclick="v6SetRecordType('MATCH');go('records')">Best Match</button>
    </div>
  </article>`;

  box.innerHTML = rdmBestMatchCardHtml(bestMatchInfo, true) + mvpHtml;
}

window.openPlayerComparison = function (playerAId, playerBId) {
  const pool = (typeof D !== 'undefined' && Array.isArray(D.players)) ? D.players : [];
  if (playerAId && pool.some(p => p.id === playerAId)) v6CompareA = playerAId;
  if (playerBId && pool.some(p => p.id === playerBId) && playerBId !== v6CompareA) v6CompareB = playerBId;
  v6RecordType = 'COMPARE';
  if (typeof go === 'function') go('records');
  v6Records();
  setTimeout(() => {
    document.getElementById('comparePlayersSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
};

function v6Home() { window.rdmRenderHomeMatchHub(); }
function statFor(p) { return XD.stats.find(s => s.playerId === p.id) || {}; }

function v6Search() {
  const box = document.getElementById('players');
  if (!box) return;
  let inp = document.getElementById('playerSearch');
  if (!inp) {
    inp = document.createElement('input');
    inp.id = 'playerSearch';
    inp.className = 'searchPlayer';
    inp.placeholder = 'Search by player name, role, or ID...';
    box.before(inp);
  }
  const clearBtn = document.getElementById('squadSearchClear');
  const roleBox = document.getElementById('squadRoleFilters');
  const statusEl = document.getElementById('squadFilterStatus');
  const emptyEl = document.getElementById('squadEmpty');
  const resetBtn = document.getElementById('squadResetFilters');
  if (window.__rdmSquadFilterBound) {
    window.applySquadFilter?.();
    return;
  }
  window.__rdmSquadFilterBound = true;
  let activeRole = 'ALL';
  const norm = v => String(v || '').toLowerCase().replace(/[-_•·]+/g, ' ').replace(/\s+/g, ' ').trim();
  function applySquadFilter() {
    const cards = [...box.querySelectorAll('.player')];
    const rawQuery = inp.value.trim();
    const tokens = norm(rawQuery).split(' ').filter(Boolean);
    const roleNeedle = norm(activeRole);
    let shown = 0;
    cards.forEach((el, i) => {
      const p = (typeof D !== 'undefined' && Array.isArray(D.players)) ? D.players[i] : null;
      const code = (typeof playerCode === 'function' && p?.id) ? playerCode(p.id) : '';
      const roleBlob = norm([p?.role, el.querySelector('b')?.textContent, el.querySelector('.leadershipBadge')?.textContent].filter(Boolean).join(' '));
      const fullBlob = norm([p?.name, p?.role, p?.detail, p?.nick, p?.id, p?.jersey, code, el.querySelector('h3')?.textContent, el.querySelector('b')?.textContent].filter(Boolean).join(' '));
      const matchesRole = activeRole === 'ALL' || roleBlob.includes(roleNeedle);
      const matchesQuery = !tokens.length || tokens.every(t => fullBlob.includes(t));
      const visible = matchesRole && matchesQuery;
      el.hidden = !visible;
      el.style.display = visible ? '' : 'none';
      if (visible) shown++;
    });
    if (clearBtn) clearBtn.hidden = !rawQuery;
    const roleSelectEl = document.getElementById('squadRoleSelect');
    if (roleSelectEl && roleSelectEl.value !== activeRole) {
      roleSelectEl.value = activeRole;
    }
    if (roleBox) {
      roleBox.querySelectorAll('[data-role]').forEach(btn => {
        const on = btn.dataset.role === activeRole;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', String(on));
      });
    }
    if (statusEl) {
      const total = cards.length;
      if (!total) statusEl.textContent = '';
      else if (!rawQuery && activeRole === 'ALL') statusEl.textContent = `Showing all ${total} players`;
      else statusEl.textContent = `Showing ${shown} of ${total} players`;
    }
    if (emptyEl) emptyEl.hidden = !(cards.length > 0 && shown === 0);
  }
  window.applySquadFilter = applySquadFilter;
  inp.addEventListener('input', applySquadFilter);
  inp.addEventListener('keydown', e => {
    if (e.key === 'Escape' && inp.value) {
      inp.value = '';
      applySquadFilter();
    }
  });
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      inp.value = '';
      applySquadFilter();
      inp.focus();
    });
  }
  const roleSelect = document.getElementById('squadRoleSelect');
  if (roleSelect) {
    roleSelect.addEventListener('change', () => {
      activeRole = roleSelect.value || 'ALL';
      applySquadFilter();
    });
  }
  if (roleBox) {
    roleBox.addEventListener('click', e => {
      const btn = e.target.closest('[data-role]');
      if (!btn) return;
      activeRole = btn.dataset.role || 'ALL';
      applySquadFilter();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      inp.value = '';
      activeRole = 'ALL';
      if (roleSelect) roleSelect.value = 'ALL';
      applySquadFilter();
      inp.focus();
    });
  }
  new MutationObserver(() => applySquadFilter()).observe(box, { childList: true });
  applySquadFilter();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', v6Search, { once: true });
else v6Search();

let v6MatchFilter = 'ALL';
window.v6SetMatchStatusFilter = function (st) {
  v6MatchFilter = st || 'ALL';
  window.rdmEnhanceMatchCentre();
};

function rdmRenderMatchTrendD3(chartWrap, stats) {
  const d3 = window.d3;
  if (!chartWrap || !d3) return;

  const trend = Array.isArray(stats?.recentTrend) ? stats.recentTrend : [];
  const wrapSel = d3.select(chartWrap);
  wrapSel.selectAll('svg.matchTrendSvg').remove();

  const W = 680;
  const H = 168;
  const margin = { top: 20, right: 24, bottom: 32, left: 42 };
  const iw = W - margin.left - margin.right;
  const ih = H - margin.top - margin.bottom;

  const svg = wrapSel.insert('svg', '.matchTrendTooltip')
    .attr('class', 'matchTrendSvg')
    .attr('viewBox', `0 0 ${W} ${H}`)
    .attr('preserveAspectRatio', 'xMidYMid meet')
    .attr('role', 'img')
    .attr('aria-label', trend.length
      ? `D3 win/loss trend chart across last ${trend.length} completed matches`
      : 'Win/loss trend chart awaiting completed matches');

  const defs = svg.append('defs');
  const gradId = 'rdmTrendAreaGrad';
  const grad = defs.append('linearGradient')
    .attr('id', gradId)
    .attr('x1', '0%').attr('y1', '0%')
    .attr('x2', '0%').attr('y2', '100%');
  grad.append('stop').attr('offset', '0%').attr('stop-color', 'var(--win)').attr('stop-opacity', 0.26);
  grad.append('stop').attr('offset', '55%').attr('stop-color', 'var(--accent)').attr('stop-opacity', 0.08);
  grad.append('stop').attr('offset', '100%').attr('stop-color', 'var(--accent)').attr('stop-opacity', 0.0);

  const g = svg.append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  const y = d3.scaleLinear().domain([0, 100]).range([ih, 0]);

  // Horizontal gridlines + 50% break-even baseline
  g.selectAll('line.rdmD3Grid')
    .data([0, 50, 100])
    .join('line')
    .attr('class', d => d === 50 ? 'rdmD3Grid rdmD3Baseline' : 'rdmD3Grid')
    .attr('x1', 0)
    .attr('x2', iw)
    .attr('y1', d => y(d))
    .attr('y2', d => y(d));

  const yAxis = d3.axisLeft(y)
    .tickValues([0, 50, 100])
    .tickFormat(d => `${d}%`)
    .tickSize(0)
    .tickPadding(8);

  const yAxisG = g.append('g')
    .attr('class', 'rdmD3Axis')
    .call(yAxis);
  yAxisG.select('.domain').remove();

  if (!trend.length) {
    const emptySlots = ['M1', 'M2', 'M3', 'M4', 'M5'];
    const ex = d3.scalePoint().domain(emptySlots).range([28, iw - 28]);
    g.selectAll('text.rdmD3XLabel')
      .data(emptySlots)
      .join('text')
      .attr('class', 'rdmD3XLabel')
      .attr('x', d => ex(d))
      .attr('y', ih + 20)
      .attr('text-anchor', 'middle')
      .text(d => d);

    g.append('text')
      .attr('class', 'rdmD3Empty')
      .attr('x', iw / 2)
      .attr('y', y(50) - 10)
      .attr('text-anchor', 'middle')
      .text('No completed matches yet');
    return;
  }

  const xDomain = trend.map((_, i) => i);
  const x = d3.scalePoint()
    .domain(xDomain)
    .range(trend.length === 1 ? [iw / 2, iw / 2] : [30, iw - 30]);

  const stemWidth = Math.min(34, Math.max(18, iw / Math.max(trend.length * 2.2, 6)));
  const stemHeight = d => {
    if (d.code === 'W') return ih * 0.86;
    if (d.code === 'T') return ih * 0.52;
    if (d.code === 'NR') return ih * 0.36;
    return ih * 0.24;
  };
  const toneClass = d => d.code === 'W' ? 'is-win' : d.code === 'L' ? 'is-loss' : d.code === 'T' ? 'is-tie' : 'is-nr';

  // Outcome backdrop bars (color-coded per match)
  g.selectAll('rect.rdmD3Stem')
    .data(trend)
    .join('rect')
    .attr('class', d => `rdmD3Stem ${toneClass(d)}`)
    .attr('x', (_d, i) => x(i) - stemWidth / 2)
    .attr('y', d => ih - stemHeight(d))
    .attr('width', stemWidth)
    .attr('height', d => stemHeight(d))
    .attr('rx', 5);

  // Running Win % area & smooth trajectory line
  if (trend.length > 1) {
    const areaGen = d3.area()
      .x((_d, i) => x(i))
      .y0(ih)
      .y1(d => y(d.runningWinPct))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(trend)
      .attr('class', 'rdmD3Area')
      .attr('fill', `url(#${gradId})`)
      .attr('d', areaGen);

    const lineGen = d3.line()
      .x((_d, i) => x(i))
      .y(d => y(d.runningWinPct))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(trend)
      .attr('class', 'rdmD3Line')
      .attr('d', lineGen);
  }

  // X-axis match labels
  const shortOpp = name => {
    const clean = mini(name || 'Opp');
    return clean.length > 10 ? clean.slice(0, 9) + '…' : clean;
  };

  g.selectAll('text.rdmD3XLabel')
    .data(trend)
    .join('text')
    .attr('class', (_d, i) => `rdmD3XLabel${i === trend.length - 1 ? ' is-latest' : ''}`)
    .attr('x', (_d, i) => x(i))
    .attr('y', ih + 20)
    .attr('text-anchor', 'middle')
    .text((d, i) => `M${i + 1} · ${shortOpp(d.opponent)}`);

  // Subtle vertical crosshair guide line synced with active match hover
  const guideLine = g.append('line')
    .attr('class', 'rdmD3Guide')
    .attr('y1', 0)
    .attr('y2', ih)
    .style('opacity', 0);

  // Interactive tooltip helpers (explicitly shows Opponent, Date, Venue, Score & Win Rate)
  const tipEl = chartWrap.querySelector('.matchTrendTooltip');
  const setHoverIdx = activeIdx => {
    g.selectAll('rect.rdmD3Stem').classed('is-hovered', (_d, idx) => idx === activeIdx);
    g.selectAll('g.rdmD3Node').classed('is-hovered', (_d, idx) => idx === activeIdx);
    if (activeIdx >= 0 && activeIdx < trend.length) {
      const gx = x(activeIdx);
      guideLine.attr('x1', gx).attr('x2', gx).style('opacity', 1);
    } else {
      guideLine.style('opacity', 0);
    }
  };
  const showTip = (d, i) => {
    if (!tipEl) return;
    setHoverIdx(i);
    const oppName = mini(d.opponent || 'Opponent');
    const dateStr = d.dateLabel || d.date || 'Result logged';
    const venueStr = d.venue ? mini(d.venue) : '';
    const scoreStr = (d.ourScore || d.oppScore)
      ? `RDM ${d.ourScore || '—'} vs ${d.oppScore || '—'}`
      : '';
    const outcomeWord = d.code === 'W' ? 'WIN' : d.code === 'L' ? 'LOSS' : d.code === 'T' ? 'TIE' : 'NR';
    const resStr = d.result ? mini(d.result) : (d.code === 'W' ? 'RDM Won' : d.code === 'L' ? 'RDM Lost' : d.code === 'T' ? 'Match Tied' : 'No Result');
    const detailRows = [
      `<div class="matchTrendTipRow"><span>Opponent</span><strong>${esc(oppName)}</strong></div>`,
      `<div class="matchTrendTipRow"><span>Date</span><strong>${esc(dateStr)}</strong></div>`
    ];
    if (venueStr) {
      detailRows.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${esc(venueStr)}</strong></div>`);
    }
    if (scoreStr) {
      detailRows.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${esc(scoreStr)}</strong></div>`);
    }
    const potmHtml = d.potm ? `<span>POTM: <b>${esc(mini(d.potm))}</b></span>` : '';
    tipEl.innerHTML = `<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${toneClass(d)}">${esc(outcomeWord)}</b><span class="matchTrendTipMatchNum">Match ${i + 1} of ${trend.length}</span></div><div class="matchTrendTipDetails">${detailRows.join('')}</div><div class="matchTrendTipMeta">${esc(resStr)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${esc(String(d.runningWinPct))}%</b></span>${potmHtml}</div>`;
    tipEl.hidden = false;
    const px = ((margin.left + x(i)) / W) * 100;
    const py = ((margin.top + y(d.runningWinPct)) / H) * 100;
    const flipBelow = py < 50;
    tipEl.classList.toggle('is-below', flipBelow);
    tipEl.style.left = `${Math.min(82, Math.max(18, px))}%`;
    tipEl.style.top = flipBelow
      ? `${Math.min(84, py + 11)}%`
      : `${Math.max(14, py - 9)}%`;
  };
  const hideTip = () => {
    setHoverIdx(-1);
    if (tipEl) {
      tipEl.hidden = true;
      tipEl.classList.remove('is-below');
    }
  };

  const colStep = trend.length > 1 ? (iw - 60) / (trend.length - 1) : iw;
  const colHitW = trend.length > 1 ? Math.max(44, colStep) : iw;

  // Full-height column hover hit areas so hovering anywhere on a match bar reveals tooltip
  g.selectAll('rect.rdmD3ColHit')
    .data(trend)
    .join('rect')
    .attr('class', 'rdmD3ColHit')
    .attr('x', (_d, i) => x(i) - colHitW / 2)
    .attr('y', 0)
    .attr('width', colHitW)
    .attr('height', ih)
    .on('mouseenter', function (_ev, d) {
      showTip(d, trend.indexOf(d));
    })
    .on('click', function (_ev, d) {
      const i = trend.indexOf(d);
      if (tipEl && !tipEl.hidden && tipEl.dataset.activeIdx === String(i)) {
        hideTip();
        delete tipEl.dataset.activeIdx;
      } else {
        if (tipEl) tipEl.dataset.activeIdx = String(i);
        showTip(d, i);
      }
    });

  // Interactive data nodes
  const nodes = g.selectAll('g.rdmD3Node')
    .data(trend)
    .join('g')
    .attr('class', (d, i) => `rdmD3Node ${toneClass(d)}${i === trend.length - 1 ? ' is-latest' : ''}`)
    .attr('transform', (d, i) => `translate(${x(i)},${y(d.runningWinPct)})`)
    .attr('tabindex', '0')
    .attr('role', 'button')
    .attr('aria-label', (d, i) => `Match ${i + 1}, Opponent ${mini(d.opponent)}, Date ${d.dateLabel || 'logged date'}, Result ${d.code}, running win rate ${d.runningWinPct}%`);

  nodes.append('circle')
    .attr('class', 'rdmD3Hit')
    .attr('r', 16);

  nodes.append('circle')
    .attr('class', 'rdmD3Dot')
    .attr('r', (_d, i) => i === trend.length - 1 ? 7 : 5.5);

  nodes.append('text')
    .attr('class', 'rdmD3NodeCode')
    .attr('y', -11)
    .attr('text-anchor', 'middle')
    .text(d => d.code);

  nodes
    .on('mouseenter focus', function (_ev, d) {
      showTip(d, trend.indexOf(d));
    })
    .on('click', function (_ev, d) {
      const i = trend.indexOf(d);
      if (tipEl && !tipEl.hidden && tipEl.dataset.activeIdx === String(i)) {
        hideTip();
        delete tipEl.dataset.activeIdx;
      } else {
        if (tipEl) tipEl.dataset.activeIdx = String(i);
        showTip(d, i);
      }
    })
    .on('blur', () => {
      if (tipEl) delete tipEl.dataset.activeIdx;
      hideTip();
    });

  svg.on('mouseleave', () => {
    if (tipEl) delete tipEl.dataset.activeIdx;
    hideTip();
  });
}

window.rdmEnhanceMatchCentre = function () {
  const list = document.getElementById('matchList');
  if (!list || typeof D === 'undefined') return;
  const matches = Array.isArray(D.matches) ? D.matches : [];
  const stats = rdmComputeMatchSummaryStats(matches);
  const counts = {
    ALL: stats.totalFixtures,
    UPCOMING: stats.upcoming,
    LIVE: stats.live,
    COMPLETED: stats.played,
    CANCELLED: stats.cancelled
  };

  const spotEl = document.getElementById('bestMatchSpotlight');
  if (spotEl) {
    const bestInfo = rdmComputeBestMatch(matches);
    spotEl.innerHTML = bestInfo ? rdmBestMatchCardHtml(bestInfo, false) : '';
    spotEl.style.marginBottom = bestInfo ? '18px' : '0';
  }

  const sumEl = document.getElementById('matchSummary');
  if (sumEl) {
    const hasD3 = typeof window.d3 !== 'undefined';
    const summarySig = JSON.stringify({
      t: stats.totalFixtures,
      p: stats.played,
      w: stats.wins,
      l: stats.losses,
      ti: stats.ties,
      nr: stats.noResult,
      u: stats.upcoming,
      lv: stats.live,
      c: stats.cancelled,
      ws: stats.winStreak,
      wp: stats.winPctText,
      hs: stats.highestScore ? `${stats.highestScore.display}:${stats.highestScore.opponent}` : '',
      rf: stats.recentTrend.map(x => `${x.code}:${x.opponent}:${x.dateLabel}:${x.venue}:${x.potm}:${x.ourScore}:${x.oppScore}:${x.runningWinPct}`),
      d3: hasD3
    });
    if (sumEl.dataset.summarySig !== summarySig) {
      sumEl.dataset.summarySig = summarySig;
      const winToneClass = stats.winPctNum === null ? '' : (stats.winPctNum >= 50 ? ' is-win' : ' is-loss');
      const liveToneClass = stats.live > 0 ? ' is-live' : '';
      const playedSub = stats.totalFixtures > 0
        ? `${stats.totalFixtures} Total Fixture${stats.totalFixtures === 1 ? '' : 's'}`
        : 'Synced with Firestore';
      const wlParts = [`${stats.losses} Lost`];
      if (stats.ties > 0) wlParts.push(`${stats.ties} Tied`);
      if (stats.noResult > 0) wlParts.push(`${stats.noResult} NR`);
      const winRateSub = stats.decided > 0
        ? `${stats.wins} of ${stats.decided} decided`
        : (stats.played > 0 ? 'No decided results yet' : 'Awaiting results');
      const barWidth = stats.winPctNum === null ? 0 : Math.min(100, Math.max(0, stats.winPctNum));
      const upVal = stats.live > 0 ? `${stats.live} Live` : String(stats.upcoming);
      const upLabel = stats.live > 0 ? 'Live &amp; Upcoming' : 'Upcoming Fixtures';
      const upSub = stats.live > 0
        ? `${stats.upcoming} Scheduled Next`
        : (stats.cancelled > 0 ? `${stats.cancelled} Cancelled` : 'Scheduled Next');
      const hiVal = stats.highestScore ? esc(stats.highestScore.display) : '—';
      const hiSub = stats.highestScore
        ? `vs ${esc(mini(stats.highestScore.opponent || 'Opponent'))}`
        : 'Awaiting scorecards';

      const trendList = stats.recentTrend;
      const tW = trendList.filter(x => x.code === 'W').length;
      const tL = trendList.filter(x => x.code === 'L').length;
      const tT = trendList.filter(x => x.code === 'T').length;
      const trendTitle = trendList.length
        ? `Win / Loss Trend · Last ${trendList.length} Match${trendList.length === 1 ? '' : 'es'}`
        : 'Win / Loss Trend · Recent Matches';
      const trendSummary = trendList.length
        ? `${tW}W · ${tL}L${tT ? ` · ${tT}T` : ''} · Oldest → Latest`
        : 'Synced from Firestore Matches';
      const streakTone = stats.winStreak > 0 ? 'is-hot' : 'is-neutral';
      const streakValue = stats.winStreak > 0
        ? `${stats.winStreak}W`
        : (stats.decided > 0 ? '0' : '—');

      const formRow = `<div class="matchSummaryFormRow">
          <div class="matchTrendHead">
            <div class="matchTrendMeta">
              <span>${esc(trendTitle)}</span>
              <small class="matchSummarySub">${esc(trendSummary)}</small>
            </div>
            <div class="matchTrendAside">
              <div class="matchWinStreakBadge ${streakTone}" title="Current consecutive RDM wins from latest completed matches">
                <span>Win Streak</span>
                <strong>${esc(streakValue)}</strong>
              </div>
              <div class="matchTrendLegend" aria-hidden="true">
                <span class="matchLegendItem is-win"><i></i>Win</span>
                <span class="matchLegendItem is-loss"><i></i>Loss</span>
                <span class="matchLegendItem is-tie"><i></i>Tie</span>
              </div>
            </div>
          </div>
          <div class="matchTrendChartWrap">
            <div class="matchTrendTooltip" hidden></div>
          </div>
        </div>`;

      sumEl.innerHTML = `<div class="matchSummaryItem"><strong>${stats.played}</strong><span>Total Matches Played</span><small class="matchSummarySub">${esc(playedSub)}</small></div>`
        + `<div class="matchSummaryItem${stats.wins > 0 ? ' is-win' : ''}"><strong>${stats.wins}</strong><span>Matches Won</span><small class="matchSummarySub">${esc(wlParts.join(' · '))}</small></div>`
        + `<div class="matchSummaryItem${winToneClass}"><strong>${esc(stats.winPctText)}</strong><span>Win Percentage</span><div class="matchSummaryBar" aria-hidden="true"><i style="width:${barWidth}%"></i></div><small class="matchSummarySub">${esc(winRateSub)}</small></div>`
        + `<div class="matchSummaryItem${liveToneClass}"><strong>${esc(upVal)}</strong><span>${upLabel}</span><small class="matchSummarySub">${esc(upSub)}</small></div>`
        + `<div class="matchSummaryItem"><strong>${hiVal}</strong><span>Highest Team Score</span><small class="matchSummarySub">${hiSub}</small></div>`
        + formRow;

      const chartWrap = sumEl.querySelector('.matchTrendChartWrap');
      if (chartWrap) rdmRenderMatchTrendD3(chartWrap, stats);
    }
  }

  const fBar = document.getElementById('matchStatusFilters');
  if (fBar) {
    if (matches.length) {
      const tabs = [['ALL', 'All', counts.ALL], ['UPCOMING', 'Upcoming', counts.UPCOMING], ['LIVE', 'Live', counts.LIVE], ['COMPLETED', 'Completed', counts.COMPLETED]];
      fBar.innerHTML = tabs.map(([k, lbl, cnt]) => `<button type="button" class="matchFilterBtn ${v6MatchFilter === k ? 'on' : ''}" data-match-filter="${k}" role="tab" aria-selected="${v6MatchFilter === k}">${lbl} (${cnt})</button>`).join('');
    } else {
      fBar.innerHTML = '';
    }
  }
  const cards = [...list.querySelectorAll('.proDataCard, .scoreCard')];
  let shown = 0;
  cards.forEach((el, i) => {
    const m = matches[i];
    if (!m) return;
    const st = rdmClassifyMatchStatus(m);
    const badge = el.querySelector('.proStatus');
    if (badge) badge.setAttribute('data-status', st);
    el.dataset.matchStatus = st;
    const matchVisible = v6MatchFilter === 'ALL' || (v6MatchFilter === 'UPCOMING' && st === 'UPCOMING') || (v6MatchFilter === 'LIVE' && st === 'LIVE') || (v6MatchFilter === 'COMPLETED' && st === 'COMPLETED');
    el.hidden = !matchVisible;
    el.style.display = matchVisible ? '' : 'none';
    if (matchVisible) shown++;

    const isAdm = typeof rdmAdmin === 'function' && rdmAdmin();
    const sig = JSON.stringify([st, isAdm ? '1' : '0', m.ourScore || '', m.oppScore || '', m.ourOvers || '', m.oppOvers || '', m.updatedMs || 0, m.tossWinner || '', m.tossDecision || '', m.potm || '', m.batting || '', m.bowling || '', m.partnerships || '', m.fow || '', m.venueName || m.venue || '']);
    if (el.dataset.rdmMatchSig === sig) return;
    el.dataset.rdmMatchSig = sig;
    el.querySelector('.matchDetails')?.remove();
    el.querySelector('.rdmLiveMatchSummary')?.remove();
    el.querySelector('.rdmLiveCardActions')?.remove();
    el.querySelector('.matchScorecardAccordion')?.remove();
    el.querySelector('.matchVenueMapRow')?.remove();

    const stripMarker = window.rdmStripLiveMarker || (s => String(s || '').replace(/\[\[RDM_LIVE:[\s\S]*?\]\]/, '').trim());
    const cleanPartnerships = stripMarker(m.partnerships || '');
    const strat = window.RdmLiveScore ? window.RdmLiveScore.computeLiveMatchStrategy(m) : null;

    if (badge && st === 'LIVE' && !badge.querySelector('.rdmLiveDot')) {
      badge.innerHTML = `<span class="rdmLiveDot"></span>LIVE`;
    }

    const actionsEl = el.querySelector('.proCardActions');
    if (strat && (st === 'LIVE' || strat.hasLiveState)) {
      const chipFn = window.RdmLiveScore.renderBallChipHtml;
      const creaseHtml = (st === 'LIVE' && strat.hasLiveState) ? `
        <div class="rdmLiveCreaseRow rdmCardCrease">
          <div class="rdmLiveCreaseCell"><span>Striker *</span><strong>${esc(strat.live.str || 'TBA')}</strong><small>${strat.strikerRow ? `${strat.strikerRow.r} (${strat.strikerRow.b}b)` : 'Batting'}</small></div>
          <div class="rdmLiveCreaseCell"><span>Non-Striker</span><strong>${esc(strat.live.nstr || 'TBA')}</strong><small>${strat.nonStrikerRow ? `${strat.nonStrikerRow.r} (${strat.nonStrikerRow.b}b)` : 'Batting'}</small></div>
          <div class="rdmLiveCreaseCell"><span>Bowler</span><strong>${esc(strat.live.bwl || 'TBA')}</strong><small>${strat.bowlerRow ? `${window.RdmLiveScore.ballsToOvers(strat.bowlerRow.b)}-${strat.bowlerRow.m}-${strat.bowlerRow.r}-${strat.bowlerRow.w}` : 'Bowling'}</small></div>
        </div>` : '';
      const overHtml = (st === 'LIVE' && strat.thisOver.length)
        ? `<div class="rdmLiveOverRow"><span class="rdmLiveOverLabel">This Over</span>${strat.thisOver.map(chipFn).join('')}</div>`
        : '';
      const summaryHtml = `<div class="rdmLiveMatchSummary">
        <div class="rdmLiveStrategyBanner ${strat.tone === 'win' ? 'is-win' : strat.tone === 'loss' ? 'is-loss' : ''}">
          <div class="rdmLiveStrategyEquation">${esc(strat.equation)}</div>
          <div class="rdmLiveStrategyVerdict">CRR ${esc(strat.crrText)}${strat.target > 0 ? ` · RRR ${esc(strat.rrrText)}` : ''} · ${esc(strat.verdict)}</div>
        </div>
        ${creaseHtml}
        ${overHtml}
      </div>`;
      if (actionsEl) actionsEl.insertAdjacentHTML('beforebegin', summaryHtml);
      else el.insertAdjacentHTML('beforeend', summaryHtml);
    }

    const showCardBtns = st === 'LIVE' || (strat && strat.hasLiveState) || (st === 'COMPLETED' && (m.batting || m.bowling || m.ourScore || m.oppScore)) || isAdm;
    if (showCardBtns) {
      const btns = [];
      if (st === 'LIVE' || (strat && strat.hasLiveState) || (st === 'COMPLETED' && (m.batting || m.bowling || m.ourScore || m.oppScore))) {
        btns.push(`<button type="button" class="secondary tinyBtn" onclick="window.rdmOpenLiveScorecard?.('${admEsc(m._docId)}')">${st === 'LIVE' ? 'Live Scorecard &amp; Strategy' : 'Full Scorecard &amp; Strategy'}</button>`);
      }
      if (st === 'COMPLETED' || (st !== 'LIVE' && (m.ourScore || m.oppScore))) {
        btns.push(`<button type="button" class="secondary tinyBtn" onclick="window.rdmDownloadMatchPoster?.('${admEsc(m._docId)}')">Result Poster</button>`);
      }
      if (isAdm && (st === 'LIVE' || st === 'UPCOMING')) {
        btns.push(`<button type="button" class="primary tinyBtn" onclick="window.rdmOpenLiveScorer?.('${admEsc(m._docId)}')">Live Scorer</button>`);
      }
      if (btns.length) {
        const barHtml = `<div class="rdmLiveCardActions">${btns.join('')}</div>`;
        if (actionsEl) actionsEl.insertAdjacentHTML('beforebegin', barHtml);
        else el.insertAdjacentHTML('beforeend', barHtml);
      }
    }

    const blocks = [];
    if (m.tossWinner && m.tossWinner !== 'NOT DECIDED' && !el.classList.contains('proDataCard')) blocks.push(`<div class="matchScorecardBlock"><b>Toss</b>${mini(m.tossWinner)}${m.tossDecision ? ' · ' + mini(m.tossDecision) : ''}</div>`);
    if (m.potm && !el.classList.contains('proDataCard')) blocks.push(`<div class="matchScorecardBlock"><b>Player of the Match</b>${mini(m.potm)}</div>`);
    if (m.batting) blocks.push(`<div class="matchScorecardBlock preserveLines"><b>Batting Scorecard</b>${mini(m.batting)}</div>`);
    if (m.bowling) blocks.push(`<div class="matchScorecardBlock preserveLines"><b>Bowling Scorecard</b>${mini(m.bowling)}</div>`);
    if (cleanPartnerships) blocks.push(`<div class="matchScorecardBlock preserveLines"><b>Partnerships</b>${mini(cleanPartnerships)}</div>`);
    if (m.fow) blocks.push(`<div class="matchScorecardBlock preserveLines"><b>Fall of Wickets</b>${mini(m.fow)}</div>`);

    if (blocks.length) {
      const html = `<details class="matchScorecardAccordion"><summary>Full Scorecard &amp; Match Details</summary><div class="matchScorecardBody">${blocks.join('')}</div></details>`;
      if (actionsEl) actionsEl.insertAdjacentHTML('beforebegin', html);
      else el.insertAdjacentHTML('beforeend', html);
    }
    const venueText = m.venueName || m.venue || '';
    if (venueText && !el.querySelector('.proMapCardBlock')) {
      const mapRow = `<div class="matchVenueMapRow"><a class="tinyBtn mapBtn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueText)}">View Venue on Map</a></div>`;
      if (actionsEl) actionsEl.insertAdjacentHTML('beforebegin', mapRow);
      else el.insertAdjacentHTML('beforeend', mapRow);
    }
  });
  const emptyEl = document.getElementById('matchFilterEmpty');
  if (emptyEl) emptyEl.hidden = !(matches.length > 0 && shown === 0);
};
function v6EnhanceMatches() { window.rdmEnhanceMatchCentre(); }

async function v6EditMatch(id) {
  if (!rdmAdmin()) return;
  if (typeof window.v6EditMatch === 'function' && window.v6EditMatch !== v6EditMatch) {
    return window.v6EditMatch(id);
  }
  const m = D.matches.find(x => x._docId === id);
  if (!m || typeof window.rdmUnifiedModal !== 'function') return toast?.('Scorecard form loading');
  return window.rdmUnifiedModal('Edit Match Details', [
    { name: 'tossWinner', label: 'Toss Winner', value: m.tossWinner || '' },
    { name: 'tossDecision', label: 'Toss Decision', value: m.tossDecision || '' },
    { name: 'potm', label: 'Player of the Match', value: m.potm || '' },
    { name: 'batting', label: 'Batting Scorecard', type: 'textarea', value: m.batting || '', rows: 4, full: true },
    { name: 'bowling', label: 'Bowling Scorecard', type: 'textarea', value: m.bowling || '', rows: 4, full: true },
    { name: 'partnerships', label: 'Partnerships', type: 'textarea', value: (window.rdmStripLiveMarker ? window.rdmStripLiveMarker(m.partnerships || '') : (m.partnerships || '')), rows: 2, full: true },
    { name: 'fow', label: 'Fall of Wickets', type: 'textarea', value: m.fow || '', rows: 2, full: true }
  ], async d => {
    const liveMatchToken = String(m.partnerships || '').match(/\[\[RDM_LIVE:[\s\S]*?\]\]/)?.[0] || '';
    if (liveMatchToken && !/\[\[RDM_LIVE:[\s\S]*?\]\]/.test(String(d.partnerships || ''))) {
      const txt = String(d.partnerships || '').trim();
      d.partnerships = `${txt ? txt + '\n' : ''}${liveMatchToken}`.slice(0, 3980);
    }
    Object.assign(m, d);
    try {
      const clean = window.rdmPrepareFirestorePayload ? window.rdmPrepareFirestorePayload('Matches', d) : v6Strip({ ...d, updatedAt: rdmStamp() });
      if (id && !String(id).startsWith('loc_')) await rdmDB.collection('Matches').doc(id).set(clean, { merge: true });
      else { const ref = await rdmDB.collection('Matches').add(window.rdmPrepareFirestorePayload ? window.rdmPrepareFirestorePayload('Matches', { ...d, opponent: m.opponent || 'Opponent', createdMs: m.createdMs || Date.now() }) : { ...clean, opponent: m.opponent || 'Opponent', createdMs: m.createdMs || Date.now() }); m._docId = ref.id; }
    } catch (err) { v6Err(err, 'Match details sync'); }
    await rdmLoadAll();
    setTimeout(v6render, 100);
    toast?.('Match scorecard updated');
  });
}

function v6Poster(id) {
  const m = D.matches.find(x => x._docId === id);
  if (!m) return;
  document.getElementById('v6PosterModal')?.remove();
  const box = document.createElement('div');
  box.id = 'v6PosterModal';
  box.className = 'modal show rdmUnifiedModal';
  box.innerHTML = `<div class="dialog rdmUnifiedDialog matchPosterDialog"><button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button><div class="matchPosterCard"><span class="sectionKicker">Rehan Dominators Mahuawan</span><h2>RDM vs ${esc(m.opponent || 'Opponent')}</h2><p class="posterMeta">${esc(m.date || '')} · ${esc(m.venue || '')}</p>${m.ourScore || m.oppScore ? `<div class="posterScore">${esc(m.ourScore || '—')}${m.oppScore ? ' — ' + esc(m.oppScore) : ''}</div>` : ''}<p>${esc(m.note || 'Upcoming Match')}</p><small>One Team · One Dream · One Domination</small></div></div>`;
  document.body.appendChild(box);
  box.querySelector('.close').onclick = () => box.remove();
  box.addEventListener('click', e => { if (e.target === box) box.remove(); });
}

async function v6AddOpponent(id) {
  if (!rdmAdmin()) return;
  if (typeof window.v6AddOpponent === 'function' && window.v6AddOpponent !== v6AddOpponent) {
    return window.v6AddOpponent(id);
  }
  const x = V6.opponents.find(z => z._docId === id) || {};
  if (typeof window.rdmUnifiedModal !== 'function') return toast?.('Opponent form loading');
  return window.rdmUnifiedModal(id ? 'Edit Opponent' : 'Add Opponent', [
    { name: 'name', label: 'Opponent Team Name', value: x.name || '', required: true, full: true },
    { name: 'played', label: 'Matches Played', type: 'number', value: x.played ?? 0 },
    { name: 'won', label: 'RDM Wins', type: 'number', value: x.won ?? 0 },
    { name: 'lost', label: 'RDM Losses', type: 'number', value: x.lost ?? 0 }
  ], async f => {
    const d = { name: String(f.name || '').trim(), played: xnum(f.played), won: xnum(f.won), lost: xnum(f.lost), createdMs: x.createdMs || Date.now() };
    if (!d.name) { toast?.('Opponent name required'); throw Error('VALIDATION'); }
    const rec = { ...x, ...d, _docId: id || 'loc_' + Date.now() };
    if (id) Object.assign(x, rec);
    else V6.opponents.unshift(rec);
    let synced = true;
    try {
      const clean = window.rdmPrepareFirestorePayload ? window.rdmPrepareFirestorePayload(V6COL.opponents, d) : { ...v6Strip(d), updatedAt: rdmStamp() };
      if (id && !String(id).startsWith('loc_')) {
        await rdmDB.collection(V6COL.opponents).doc(id).set(clean, { merge: true });
      } else {
        const ref = await rdmDB.collection(V6COL.opponents).add(clean);
        rec._docId = ref.id;
      }
      if (!V6.opponents.some(it => String(it?._docId || '').startsWith('loc_'))) v6ClearOverride('opponents', true);
    } catch (err) {
      synced = false;
      v6SaveOverride('opponents', V6.opponents, true);
      v6Err(err, 'Opponent sync');
    }
    v6render();
    window.refreshAdminSectionManager?.();
    if (synced) toast?.('Opponent saved & synced');
  });
}

async function v6Delete(c, id) {
  if (!rdmAdmin()) return;
  const run = async () => {
    if (id && !String(id).startsWith('loc_')) {
      try {
        await rdmDB.collection(c).doc(id).delete();
      } catch (err) {
        v6Err(err, 'Delete ' + c);
      }
    }
    const map = { TeamRecords: 'records', Tournaments: 'tournaments', Opponents: 'opponents' };
    const k = map[c];
    if (k) {
      V6[k] = V6[k].filter(x => x._docId !== id);
    }
    v6render();
    window.rdmHardRenderTournaments?.();
    window.refreshAdminSectionManager?.();
    toast('Deleted');
  };
  if (typeof window.rdmConfirmModal === 'function') return window.rdmConfirmModal('Delete Item', 'This action cannot be undone.', run);
  return run();
}

window.v6AddOpponent = v6AddOpponent;
window.v6Delete = v6Delete;
window.v6EditMatch = v6EditMatch;
window.v6Poster = v6Poster;
window.v6load = v6load;
window.v6render = v6render;

document.addEventListener('click', e => {
  if (e.target?.id === 'addRecord') window.v6AddRecord?.();
  if (e.target?.id === 'addTournament') window.v6AddTournament?.();
  if (e.target?.id === 'addOpponent') window.v6AddOpponent?.();
  const mf = e.target.closest?.('[data-match-filter]');
  if (mf) { window.v6SetMatchStatusFilter(mf.dataset.matchFilter); return; }
  if (e.target?.id === 'matchResetFilterBtn') { window.v6SetMatchStatusFilter('ALL'); return; }
});

const bt = document.getElementById('backToTop');
window.addEventListener('scroll', () => bt?.classList.toggle('show', scrollY > 500));
bt?.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

setTimeout(() => {
  v6load();
  v6StartRealtimeSync();
  window.rdmRenderHomeMatchHub?.();
  const ml = document.getElementById('matchList');
  if (ml && !window.__rdmMatchListObs) {
    window.__rdmMatchListObs = true;
    new MutationObserver(() => queueMicrotask(() => window.rdmEnhanceMatchCentre())).observe(ml, { childList: true });
  }
  window.rdmEnhanceMatchCentre();
}, 400);

if (!window.__rdmCountdownTimerStarted) {
  window.__rdmCountdownTimerStarted = true;
  setInterval(() => window.rdmTickHomeCountdown?.(), 1000);
}

function v6Decorate() {
  document.querySelectorAll('#players .player').forEach((el, i) => {
    const p = D.players[i];
    if (!p) return;
    const n = (p.name || '').toUpperCase();
    if ((n === 'REHAN AKHTAR' || n === 'SAIF ALI') && !el.querySelector('.captainBadge') && !el.querySelector('.leadershipBadge')) {
      const h = el.querySelector('h3') || el.querySelector('b');
      h?.insertAdjacentHTML('beforeend', ` <span class="captainBadge">${n === 'REHAN AKHTAR' ? 'Captain' : 'Vice-Captain'}</span>`);
    }
  });
  window.rdmEnhanceMatchCentre();
}
setInterval(v6Decorate, 1400);

/* Admin Section Manager Modal */
let _rdmCurrentAdminManager = null;
function admEsc(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function buildAdminManagerHtml(type) {
  const listWrap = (rows, empty) => `<div class="adminManagerList">${rows.length ? rows.join('') : `<div class="empty">${empty}</div>`}</div>`;
  const searchBox = (ph) => `<div class="adminManagerSearch"><input id="adminManagerSearchInput" type="search" value="${admEsc(window._admMgrFilter || '')}" placeholder="${admEsc(ph)}" oninput="rdmFilterAdminManager(this.value)"></div>`;
  if (type === 'matches') {
    const arr = (typeof D !== 'undefined' && Array.isArray(D.matches)) ? D.matches : [];
    return {
      title: 'Manage Matches & Scorecards',
      sub: 'Add, edit scorecards, match posters, toss, FOW, or delete fixtures',
      top: `<div class="adminManagerTopBtns"><button type="button" class="primary" onclick="window.rdmOpenLiveScorer?.()">Live Scorer</button><button type="button" class="secondary" onclick="rdmProAddMatch()">+ Upcoming Match</button><button type="button" class="secondary" onclick="addScorecard()">+ Scorecard / Result</button></div>`,
      body: listWrap(arr.map((m, i) => `<div class="adminManagerRow"><div class="adminManagerMeta"><strong>RDM vs ${mini(m.opponent || 'Opponent')}</strong><small>${admEsc([m.matchStatus || m.status || 'MATCH', m.date, m.venueName || m.venue].filter(Boolean).join(' · '))}${m.ourScore || m.oppScore ? ` · ${admEsc(m.ourScore || '—')} vs ${admEsc(m.oppScore || '—')}` : ''}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="window.rdmOpenLiveScorer?.('${admEsc(m._docId)}')">Live Scorer</button><button type="button" class="tinyBtn" onclick="rdmProAddMatch('${admEsc(m._docId)}')">Edit</button><button type="button" class="tinyBtn" onclick="addScorecard('${admEsc(m._docId)}')">Scorecard</button><button type="button" class="tinyBtn" onclick="v6EditMatch('${admEsc(m._docId)}')">Batting/Bowling</button><button type="button" class="tinyBtn" onclick="v6Poster('${admEsc(m._docId)}')">Poster</button><button type="button" class="tinyBtn deleteBtn" onclick="removeItem('matches',${i})">Delete</button></div></div>`), 'No matches added yet')
    };
  }
  if (type === 'news') {
    const arr = (typeof D !== 'undefined' && Array.isArray(D.news)) ? [...D.news].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.createdMs || 0) - (a.createdMs || 0)) : [];
    return {
      title: 'Manage News & Announcements',
      sub: 'Create, edit, pin to Home notice banner, or remove announcements',
      top: `<div class="adminManagerTopBtns"><button type="button" class="primary" onclick="addNewsModal()">+ Add News</button></div>`,
      body: listWrap(arr.map(n => `<div class="adminManagerRow"><div class="adminManagerMeta"><strong>${n.pinned ? '[Pinned] ' : ''}${mini(n.title || 'Announcement')}</strong><small>${admEsc(String(n.text || '').slice(0, 110))}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="editNews('${admEsc(n._docId)}')">Edit</button><button type="button" class="tinyBtn" onclick="togglePin('${admEsc(n._docId)}',${!n.pinned})">${n.pinned ? 'Unpin' : 'Pin to Home'}</button><button type="button" class="tinyBtn deleteBtn" onclick="xdelete('News','${admEsc(n._docId)}')">Delete</button></div></div>`), 'No news added yet')
    };
  }
  if (type === 'updates') {
    const arr = (typeof RDM_UPDATES !== 'undefined' && Array.isArray(RDM_UPDATES)) ? RDM_UPDATES : [];
    return {
      title: 'Manage Official Updates',
      sub: 'Publish dispatches, pin important notices to Home, edit or remove',
      top: `<div class="adminManagerTopBtns"><button type="button" class="primary" onclick="addUpdate()">+ Add Update</button></div>`,
      body: listWrap(arr.map(u => `<div class="adminManagerRow"><div class="adminManagerMeta"><strong>${u.pinned ? '[Pinned] ' : ''}${mini(u.title || 'Update')}</strong><small>${admEsc([u.category || 'WEBSITE', u.date].filter(Boolean).join(' · '))}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="editUpdate('${admEsc(u._docId)}')">Edit</button><button type="button" class="tinyBtn" onclick="pinUpdate('${admEsc(u._docId)}',${!u.pinned})">${u.pinned ? 'Unpin' : 'Pin to Home'}</button><button type="button" class="tinyBtn deleteBtn" onclick="deleteUpdate('${admEsc(u._docId)}')">Delete</button></div></div>`), 'No updates yet')
    };
  }
  if (type === 'stats') {
    const players = ((typeof D !== 'undefined' && Array.isArray(D.players)) ? [...D.players] : []).sort((a, b) => {
      const na = parseInt(String(a.id || '').replace(/\D+/g, ''), 10) || 9999;
      const nb = parseInt(String(b.id || '').replace(/\D+/g, ''), 10) || 9999;
      return na - nb;
    });
    const stats = (typeof XD !== 'undefined' && Array.isArray(XD.stats)) ? XD.stats : [];
    return {
      title: 'Player Stats & Ranking',
      sub: 'Update individual career stats for every squad member',
      top: searchBox('Filter player stats by name or RDM ID...'),
      body: listWrap(players.map(p => {
        const s = stats.find(z => z.playerId === p.id) || {};
        return `<div class="adminManagerRow" data-search="${admEsc((p.name + ' ' + p.id + ' ' + p.role).toLowerCase())}"><div class="adminManagerMeta"><strong>${mini(p.name)}</strong><small>${admEsc(p.id)} · Matches: ${Number(s.matches || 0)} · Runs: ${Number(s.runs || 0)} · Wickets: ${Number(s.wickets || 0)}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="editStats('${admEsc(p.id)}')">Edit Stats</button><button type="button" class="tinyBtn" onclick="adminOpenPlayerProfile('${admEsc(p.id)}')">Profile</button></div></div>`;
      }), 'No players found')
    };
  }
  if (type === 'achievements') {
    const arr = (typeof XD !== 'undefined' && Array.isArray(XD.achievements)) ? XD.achievements : [];
    return {
      title: 'Manage Awards & Achievements',
      sub: 'Add POTM awards, tournament trophies, and player milestones',
      top: `<div class="adminManagerTopBtns"><button type="button" class="primary" onclick="addAchievement()">+ Add Achievement</button></div>`,
      body: listWrap(arr.map(a => `<div class="adminManagerRow"><div class="adminManagerMeta"><strong>${mini(a.title || 'Award')}</strong><small>${admEsc([a.playerName || 'TEAM', a.detail].filter(Boolean).join(' · '))}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="v6EditAchievement('${admEsc(a._docId)}')">Edit</button><button type="button" class="tinyBtn deleteBtn" onclick="xdelete('Achievements','${admEsc(a._docId)}')">Delete</button></div></div>`), 'No achievements yet')
    };
  }
  if (type === 'records') {
    const arr = (typeof V6 !== 'undefined' && Array.isArray(V6.records)) ? V6.records : [];
    return {
      title: 'Manage Team Records',
      sub: 'Curate Player, Team, and Partnership records',
      top: `<div class="adminManagerTopBtns"><button type="button" class="primary" onclick="v63AddPlayerRecord()">+ Player Record</button><button type="button" class="secondary" onclick="v63AddTeamRecord()">+ Team Record</button><button type="button" class="secondary" onclick="v63AddPartnershipRecord()">+ Partnership</button></div>`,
      body: listWrap(arr.map(r => {
        const fn = v63Type(r) === 'PARTNERSHIP' ? 'v63AddPartnershipRecord' : (v63Type(r) === 'PLAYER' ? 'v63AddPlayerRecord' : 'v63AddTeamRecord');
        return `<div class="adminManagerRow"><div class="adminManagerMeta"><strong>${mini(r.title || 'Record')}</strong><small>${admEsc([v63Type(r), r.value, r.player, r.season].filter(Boolean).join(' · '))}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="${fn}('${admEsc(r._docId)}')">Edit</button><button type="button" class="tinyBtn deleteBtn" onclick="v6Delete('${V6COL.records}','${admEsc(r._docId)}')">Delete</button></div></div>`;
      }), 'No manual records yet')
    };
  }
  if (type === 'tournaments') {
    const arr = (typeof V6 !== 'undefined' && Array.isArray(V6.tournaments)) ? V6.tournaments : [];
    return {
      title: 'Manage Tournaments & Fixtures',
      sub: 'Add, update standings, dates, venue maps, or delete tournaments',
      top: `<div class="adminManagerTopBtns"><button type="button" class="primary" onclick="v6AddTournament()">+ Add Tournament</button></div>`,
      body: listWrap(arr.map(t => `<div class="adminManagerRow"><div class="adminManagerMeta"><strong>${mini(t.name || 'Tournament')}</strong><small>${admEsc([t.season, t.status, t.position].filter(Boolean).join(' · '))}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="v6AddTournament('${admEsc(t._docId)}')">Edit</button><button type="button" class="tinyBtn deleteBtn" onclick="v6Delete('${V6COL.tournaments}','${admEsc(t._docId)}')">Delete</button></div></div>`), 'No tournaments yet')
    };
  }
  if (type === 'opponents') {
    const arr = (typeof V6 !== 'undefined' && Array.isArray(V6.opponents)) ? V6.opponents : [];
    return {
      title: 'Manage Opponents & Head-to-Head',
      sub: 'Track played, won, and lost records against regional rivals',
      top: `<div class="adminManagerTopBtns"><button type="button" class="primary" onclick="v6AddOpponent()">+ Add Opponent</button></div>`,
      body: listWrap(arr.map(o => `<div class="adminManagerRow"><div class="adminManagerMeta"><strong>${mini(o.name || 'Opponent')}</strong><small>${o.played || 0} Played · ${o.won || 0} Won · ${o.lost || 0} Lost</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="v6AddOpponent('${admEsc(o._docId)}')">Edit</button><button type="button" class="tinyBtn deleteBtn" onclick="v6Delete('${V6COL.opponents}','${admEsc(o._docId)}')">Delete</button></div></div>`), 'No opponents yet')
    };
  }
  if (type === 'lineup') {
    const arr = (typeof XD !== 'undefined' && Array.isArray(XD.lineups)) ? XD.lineups : [];
    return {
      title: 'Manage Playing XI & Substitutes',
      sub: 'Publish starting 11, swap players with substitutes, or remove lineups',
      top: `<div class="adminManagerTopBtns"><button type="button" class="primary" onclick="addLineup()">+ Publish Playing XI</button></div>`,
      body: listWrap(arr.map(l => `<div class="adminManagerRow"><div class="adminManagerMeta"><strong>${mini(l.title || 'Playing XI')}</strong><small>${admEsc([l.match, (l.players || []).length + ' XI', (l.subs || []).length + ' Subs'].filter(Boolean).join(' · '))}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="rdmSwapLineupPlayer('${admEsc(l._docId)}')">Swap XI / Sub</button><button type="button" class="tinyBtn deleteBtn" onclick="xdelete('PlayingXI','${admEsc(l._docId)}')">Delete</button></div></div>`), 'No Playing XI published yet')
    };
  }
  if (type === 'availability') {
    const players = (typeof D !== 'undefined' && Array.isArray(D.players)) ? D.players : [];
    const av = (typeof XD !== 'undefined' && Array.isArray(XD.availability)) ? XD.availability : [];
    return {
      title: 'Manage Player Availability',
      sub: 'Update matchday availability for each squad player',
      top: searchBox('Filter availability by player name or RDM ID...'),
      body: listWrap(players.map(p => {
        const a = av.find(z => z.playerId === p.id);
        const st = a?.status || 'NOT SET';
        return `<div class="adminManagerRow" data-search="${admEsc((p.name + ' ' + p.id + ' ' + p.role).toLowerCase())}"><div class="adminManagerMeta"><strong>${mini(p.name)}</strong><small>${admEsc(p.id)} · Status: ${admEsc(st)}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="setAvailability('${admEsc(p.id)}')">Change Status</button></div></div>`;
      }), 'No players found')
    };
  }
  if (type === 'honours') {
    const arr = (typeof D !== 'undefined' && Array.isArray(D.honours)) ? D.honours : [];
    return {
      title: 'Manage Team Honours & Trophies',
      sub: 'Add, edit, upload trophy photo, or remove team silverware',
      top: `<div class="adminManagerTopBtns"><button type="button" class="primary" onclick="openEdit('honour')">+ Add Honour</button></div>`,
      body: listWrap(arr.map((h, i) => `<div class="adminManagerRow"><div class="adminManagerMeta"><strong>${admEsc(h.year)} · ${mini(h.title || 'Honour')}</strong><small>${admEsc(h.sub || '')}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="editHonour(${i})">Edit</button><button type="button" class="tinyBtn deleteBtn" onclick="removeItem('honours',${i})">Delete</button></div></div>`), 'No honours added yet')
    };
  }
  if (type === 'gallery') {
    const arr = (typeof D !== 'undefined' && Array.isArray(D.gallery)) ? D.gallery : [];
    return {
      title: 'Manage Team Gallery',
      sub: 'Upload new photos, edit captions/images, change albums, or delete items',
      top: `<div class="adminManagerTopBtns"><button type="button" class="primary" onclick="openEdit('gallery')">+ Add Gallery Photo</button></div>`,
      body: listWrap(arr.map(g => `<div class="adminManagerRow"><div class="adminManagerMeta"><strong>${mini(g.caption || 'RDM Memory')}</strong><small>${admEsc(mini(g.album || 'Memories'))}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="editGallery('${admEsc(g._docId)}')">Edit</button><button type="button" class="tinyBtn" onclick="moveGalleryPhoto?.('${admEsc(g._docId)}','${admEsc((g.album || 'MEMORIES').toUpperCase())}')">Move</button><button type="button" class="tinyBtn deleteBtn" onclick="xdelete('Gallery','${admEsc(g._docId)}')">Delete</button></div></div>`), 'No gallery photos yet')
    };
  }
  if (type === 'socials') {
    const arr = (typeof D !== 'undefined' && Array.isArray(D.socials)) ? D.socials : [];
    return {
      title: 'Manage Official Social Links',
      sub: 'Add, edit, or delete team social media channels',
      top: `<div class="adminManagerTopBtns"><button type="button" class="primary" onclick="openEdit('social')">+ Add Social Link</button></div>`,
      body: listWrap(arr.map((s, i) => `<div class="adminManagerRow"><div class="adminManagerMeta"><strong>${mini(s.displayName || s.name || 'Social')}</strong><small>${admEsc(s.url || 'Link not set')}</small></div><div class="adminManagerBtns"><button type="button" class="tinyBtn" onclick="editSocial(${i})">Edit</button><button type="button" class="tinyBtn deleteBtn" onclick="removeItem('socials',${i})">Delete</button></div></div>`), 'No social links yet')
    };
  }
  return null;
}

window.rdmFilterAdminManager = function (query) {
  window._admMgrFilter = String(query || '');
  const qNorm = window._admMgrFilter.trim().toLowerCase();
  const list = document.querySelector('#rdmAdminManagerModal .adminManagerList');
  if (!list) return;
  let shown = 0;
  list.querySelectorAll('.adminManagerRow').forEach(row => {
    const hay = row.dataset.search || row.textContent.toLowerCase();
    const match = !qNorm || hay.includes(qNorm);
    row.hidden = !match;
    row.style.display = match ? '' : 'none';
    if (match) shown++;
  });
  let emptyEl = list.querySelector('.adminManagerFilterEmpty');
  if (qNorm && shown === 0) {
    if (!emptyEl) {
      emptyEl = document.createElement('div');
      emptyEl.className = 'empty adminManagerFilterEmpty';
      emptyEl.textContent = 'No matching players';
      list.appendChild(emptyEl);
    }
  } else if (emptyEl) {
    emptyEl.remove();
  }
};

window.openAdminSectionManager = function (type) {
  if (!rdmAdmin()) return toast?.('Admin only');
  if (_rdmCurrentAdminManager !== type) window._admMgrFilter = '';
  const spec = buildAdminManagerHtml(type);
  if (!spec) return;
  _rdmCurrentAdminManager = type;
  let m = document.getElementById('rdmAdminManagerModal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'rdmAdminManagerModal';
    m.className = 'modal show rdmFsModal rdmUnifiedModal';
    document.body.appendChild(m);
  }
  m.className = 'modal show rdmFsModal rdmUnifiedModal';
  m.innerHTML = `<div class="dialog publicDialog rdmAdminManagerDialog" role="dialog" aria-modal="true"><header class="rdmFsNavBar"><button class="close rdmFsBackBtn" type="button" aria-label="Back"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg></button><strong class="rdmFsNavTitle">${admEsc(spec.title)}</strong><span class="rdmFsNavSpacer" aria-hidden="true"></span></header><div class="rdmFsBody"><div class="adminManagerHead"><span class="sectionKicker">Command Console</span><p>${spec.sub}</p></div>${spec.top}${spec.body}</div></div>`;
  const close = () => { _rdmCurrentAdminManager = null; window._admMgrFilter = ''; m.remove(); };
  m.querySelector('.close').onclick = close;
  m.onclick = e => { if (e.target === m) close(); };
  if (window._admMgrFilter) window.rdmFilterAdminManager(window._admMgrFilter);
};

window.refreshAdminSectionManager = function () {
  if (!_rdmCurrentAdminManager) return;
  const modal = document.getElementById('rdmAdminManagerModal');
  if (!modal?.classList.contains('show')) { _rdmCurrentAdminManager = null; return; }
  const searchInp = modal.querySelector('#adminManagerSearchInput');
  if (searchInp && document.activeElement === searchInp) {
    const spec = buildAdminManagerHtml(_rdmCurrentAdminManager);
    const list = modal.querySelector('.adminManagerList');
    if (spec && list) {
      const tmp = document.createElement('div');
      tmp.innerHTML = spec.body;
      const nextList = tmp.querySelector('.adminManagerList');
      if (nextList) list.innerHTML = nextList.innerHTML;
      window.rdmFilterAdminManager(searchInp.value);
    }
    return;
  }
  window.openAdminSectionManager(_rdmCurrentAdminManager);
};

window.refreshAdminWorkspaceKpis = function () {
  const a = document.getElementById('adminBody');
  if (!a || a.dataset.v61Ready !== '1' || !rdmAdmin()) return;
  const nPlayers = Array.isArray(window.D?.players) ? D.players.length : 17;
  const nMatches = Array.isArray(window.D?.matches) ? D.matches.length : 0;
  const nTourn = Array.isArray(V6?.tournaments) ? V6.tournaments.length : 0;
  const nNews = Array.isArray(window.D?.news) ? D.news.length : 0;
  const nUpdates = Array.isArray(window.RDM_UPDATES) ? RDM_UPDATES.length : 0;
  const nGallery = Array.isArray(window.D?.gallery) ? D.gallery.length : 0;
  const setKpi = (key, val) => {
    const el = a.querySelector(`[data-kpi="${key}"]`);
    if (el) el.textContent = String(val);
  };
  setKpi('players', nPlayers);
  setKpi('matches', nMatches);
  setKpi('tournaments', nTourn);
  setKpi('dispatches', nNews + nUpdates);
  setKpi('gallery', nGallery);
  const sideBtn = document.getElementById('adminSideNavSquadBtn');
  if (sideBtn) sideBtn.textContent = `Squad Profiles (${nPlayers})`;
  const authSlot = document.getElementById('adminSessionAuthSlot');
  if (authSlot) {
    authSlot.innerHTML = `<a class="secondary" href="./">Public Website</a>`;
  }
};

/* Redesigned Sidebar + Main Workspace Admin Console */
function v61Admin(force = false) {
  if (!rdmAdmin()) return;
  const a = document.getElementById('adminBody');
  if (!a) return;
  if (!force && a.dataset.v61Ready === '1') {
    window.refreshAdminWorkspaceKpis?.();
    return;
  }
  a.dataset.v61Ready = '1';

  const nPlayers = Array.isArray(window.D?.players) ? D.players.length : 17;
  const nMatches = Array.isArray(window.D?.matches) ? D.matches.length : 0;
  const nTourn = Array.isArray(V6?.tournaments) ? V6.tournaments.length : 0;
  const nNews = Array.isArray(window.D?.news) ? D.news.length : 0;
  const nUpdates = Array.isArray(window.RDM_UPDATES) ? RDM_UPDATES.length : 0;
  const nGallery = Array.isArray(window.D?.gallery) ? D.gallery.length : 0;
  const publicSiteBtnHtml = `<a class="secondary" href="./">Public Website</a>`;

  const jump = id => `document.getElementById('${id}')?.scrollIntoView({behavior:'smooth',block:'start'})`;

  a.innerHTML = `<div class="adminShell">
    <aside class="adminSidebar" aria-label="Admin workspace navigation">
      <div class="adminSideBrand">
        <span class="sectionKicker">Control Plane</span>
        <strong>RDM Command</strong>
        <small>Live Web &amp; APK Sync</small>
      </div>
      <nav class="adminSideNav">
        <button type="button" onclick="${jump('adminKpiOverview')}">Overview &amp; KPIs</button>
        <button type="button" onclick="${jump('adminModulesGrid')}">Operations Console</button>
        <button type="button" id="adminSideNavSquadBtn" onclick="${jump('adminPlayerManager')}">Squad Profiles (${nPlayers})</button>
        <button type="button" onclick="${jump('adminAccessLinksBox')}">Portals &amp; Keys</button>
        <button type="button" onclick="document.querySelector('.brandAdminBox')?.scrollIntoView({behavior:'smooth',block:'start'})">Team Branding</button>
        <button type="button" onclick="${jump('adminFirebaseEmailCard')}">Auth Email SDK</button>
      </nav>
      <div class="adminSideFooter">
        <a class="secondary" href="./portals.html" target="_blank" rel="noopener">Portals Hub</a>
        <button type="button" class="primary" id="adminInstallAppBtn" data-rdm-install-btn>Install Admin App</button>
      </div>
    </aside>

    <div class="adminWorkspaceMain" id="adminWorkspaceMain">
      <div class="adminSessionBar">
        <div>
          <span class="sectionKicker">Authenticated Admin Session</span>
          <strong>RDM Official Command Workspace</strong>
          <span>Changes published here persist to Firestore and update Website &amp; Android APK live.</span>
        </div>
        <div class="adminSessionActions">
          <div id="adminSessionAuthSlot">${publicSiteBtnHtml}</div>
          <button type="button" class="secondary dangerBtn" onclick="rdmLockAdmin()">Lock Admin</button>
        </div>
      </div>

      <div class="adminKpiGrid" id="adminKpiOverview" aria-label="Team overview counts">
        <div class="adminKpiCard"><span>Squad</span><strong data-kpi="players">${nPlayers}</strong><small>Registered Players</small></div>
        <div class="adminKpiCard"><span>Fixtures</span><strong data-kpi="matches">${nMatches}</strong><small>Matches &amp; Results</small></div>
        <div class="adminKpiCard"><span>Competitions</span><strong data-kpi="tournaments">${nTourn}</strong><small>Tournaments</small></div>
        <div class="adminKpiCard"><span>Dispatches</span><strong data-kpi="dispatches">${nNews + nUpdates}</strong><small>News &amp; Updates</small></div>
        <div class="adminKpiCard"><span>Archive</span><strong data-kpi="gallery">${nGallery}</strong><small>Gallery Photos</small></div>
      </div>

      <div class="adminCategoryGrid" id="adminModulesGrid">
        <section class="adminModuleCard" data-admin-tone="blue">
          <div class="adminModuleHead">
            <span class="sectionKicker">01 · Match Scoring</span>
            <h3>Live Scoring &amp; Fixtures</h3>
          </div>
          <div class="adminModuleActions">
            <button type="button" class="primary" onclick="window.rdmOpenLiveScorer?.()"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5 14.5 14.5"/><path d="M14.5 9.5 9.5 14.5"/></svg><span>Live Match Scorer</span></button>
            <button type="button" class="primary" data-add="match">+ Upcoming Match</button>
            <button type="button" class="primary is-soft" onclick="addScorecard()">+ Scorecard / Result</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('matches')">Manage Matches</button>
          </div>
        </section>

        <section class="adminModuleCard" data-admin-tone="teal">
          <div class="adminModuleHead">
            <span class="sectionKicker">02 · Matchday XI</span>
            <h3>Playing XI &amp; Availability</h3>
          </div>
          <div class="adminModuleActions">
            <button type="button" class="primary" onclick="addLineup()">+ Publish Playing XI</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('lineup')">Manage XI &amp; Swap</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('availability')">Player Availability</button>
          </div>
        </section>

        <section class="adminModuleCard" data-admin-tone="indigo">
          <div class="adminModuleHead">
            <span class="sectionKicker">03 · Team Roster</span>
            <h3>Squad &amp; Player Profiles</h3>
          </div>
          <div class="adminModuleActions">
            <button type="button" class="primary" data-add="player">+ Add Player</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('stats')">Edit Player Stats</button>
          </div>
        </section>

        <section class="adminModuleCard" data-admin-tone="amber">
          <div class="adminModuleHead">
            <span class="sectionKicker">04 · Recognition</span>
            <h3>Awards &amp; POTM</h3>
          </div>
          <div class="adminModuleActions">
            <button type="button" class="primary" onclick="addAchievement()">+ Award / POTM</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('achievements')">Manage Awards</button>
          </div>
        </section>

        <section class="adminModuleCard" data-admin-tone="violet">
          <div class="adminModuleHead">
            <span class="sectionKicker">05 · Team Almanac</span>
            <h3>Records &amp; Partnerships</h3>
          </div>
          <div class="adminModuleActions">
            <button type="button" class="primary" onclick="v63AddPlayerRecord()">+ Player Record</button>
            <button type="button" class="primary" onclick="v63AddTeamRecord()">+ Team Record</button>
            <button type="button" class="primary is-soft" onclick="v63AddPartnershipRecord()">+ Partnership</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('records')">Manage Records</button>
          </div>
        </section>

        <section class="adminModuleCard" data-admin-tone="emerald">
          <div class="adminModuleHead">
            <span class="sectionKicker">06 · Competitions</span>
            <h3>Tournaments</h3>
          </div>
          <div class="adminModuleActions">
            <button type="button" class="primary" onclick="v6AddTournament()">+ Tournament</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('tournaments')">Manage Tournaments</button>
          </div>
        </section>

        <section class="adminModuleCard" data-admin-tone="sky">
          <div class="adminModuleHead">
            <span class="sectionKicker">07 · Rivalries</span>
            <h3>Opponent Head-to-Head</h3>
          </div>
          <div class="adminModuleActions">
            <button type="button" class="primary" onclick="v6AddOpponent()">+ Opponent H2H</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('opponents')">Manage Opponents</button>
          </div>
        </section>

        <section class="adminModuleCard" data-admin-tone="rose">
          <div class="adminModuleHead">
            <span class="sectionKicker">08 · Announcements</span>
            <h3>News &amp; Official Updates</h3>
          </div>
          <div class="adminModuleActions">
            <button type="button" class="primary" data-add="news">+ Add Team News</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('news')">Manage &amp; Pin News</button>
            <button type="button" class="primary is-soft manageUpdatesBtn" onclick="openAdminSectionManager('updates')">Manage Updates</button>
          </div>
        </section>

        <section class="adminModuleCard" data-admin-tone="pink">
          <div class="adminModuleHead">
            <span class="sectionKicker">09 · Photo Archive</span>
            <h3>Team Gallery</h3>
          </div>
          <div class="adminModuleActions">
            <button type="button" class="primary" data-add="gallery">+ Gallery Photo</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('gallery')">Manage Gallery</button>
          </div>
        </section>

        <section class="adminModuleCard" data-admin-tone="gold">
          <div class="adminModuleHead">
            <span class="sectionKicker">10 · Silverware</span>
            <h3>Honours &amp; Trophies</h3>
          </div>
          <div class="adminModuleActions">
            <button type="button" class="primary" data-add="honour">+ Add Honour</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('honours')">Manage Honours</button>
          </div>
        </section>

        <section class="adminModuleCard" data-admin-tone="cyan">
          <div class="adminModuleHead">
            <span class="sectionKicker">11 · Connect</span>
            <h3>Social Channels</h3>
          </div>
          <div class="adminModuleActions">
            <button type="button" class="primary" data-add="social">+ Add Social</button>
            <button type="button" class="primary is-soft" onclick="openAdminSectionManager('socials')">Manage Socials</button>
          </div>
        </section>
      </div>
    </div>
  </div>`;

  if (typeof bindAdds === 'function') bindAdds();
  window.rdmInjectPlayerManager?.();
  window.rdmInjectBrandAdmin?.();
  window.rdmInjectEmailToolCard?.();
  window.rdmSyncInstallButtons?.();
}

const v61OldRenderAdmin = window.renderAdmin;
window.renderAdmin = function (force = false) {
  const a = document.getElementById('adminBody');
  const unlocked = !!rdmAdmin();
  if (!force && unlocked && a?.dataset.v61Ready === '1') {
    window.refreshAdminWorkspaceKpis?.();
    window.rdmInjectPlayerManager?.();
    window.rdmInjectBrandAdmin?.();
    window.rdmInjectEmailToolCard?.();
    return;
  }
  if (a) delete a.dataset.v61Ready;
  if (v61OldRenderAdmin) v61OldRenderAdmin();
  if (unlocked) setTimeout(() => v61Admin(true), 0);
};
if (typeof rdmAuth !== 'undefined' && rdmAuth?.onAuthStateChanged) {
  rdmAuth.onAuthStateChanged(() => window.refreshAdminWorkspaceKpis?.());
}
setInterval(() => {
  window.rdmRenderHomeMatchHub?.();
  window.rdmEnhanceMatchCentre?.();
  if (rdmAdmin() && document.body.classList.contains('admin') && document.getElementById('admin')?.classList.contains('active')) {
    v61Admin(false);
  }
}, 1500);

/* V6.2 Structured Modals + V6.3 Separated Records */
function v62Modal(title, fields, values, onSave) {
  if (!rdmAdmin()) return toast?.('Admin only');
  let m = document.getElementById('v62Modal');
  if (m) m.remove();
  m = document.createElement('div');
  m.id = 'v62Modal';
  m.className = 'modal show';
  const html = fields.map(f => {
    const val = esc(values[f.k] ?? '');
    if (f.type === 'textarea') return `<label class="${f.full ? 'full' : ''}">${f.label}<textarea data-k="${f.k}" placeholder="${esc(f.ph || '')}">${val}</textarea></label>`;
    if (f.type === 'select') return `<label class="${f.full ? 'full' : ''}">${f.label}<select data-k="${f.k}">${f.options.map(o => `<option value="${esc(o)}" ${String(values[f.k] || '') === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
    return `<label class="${f.full ? 'full' : ''}">${f.label}<input data-k="${f.k}" type="${f.type || 'text'}" value="${val}" placeholder="${esc(f.ph || '')}"></label>`;
  }).join('');
  m.innerHTML = `<form class="dialog rdmUnifiedDialog"><button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button><h2>${title}</h2><div class="v62Grid">${html}</div><button class="primary wide" type="submit">Save &amp; Sync</button></form>`;
  document.body.appendChild(m);
  m.querySelector('.close').onclick = () => m.remove();
  m.addEventListener('click', e => { if (e.target === m) m.remove(); });
  m.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const d = {};
    m.querySelectorAll('[data-k]').forEach(x => d[x.dataset.k] = x.value.trim());
    try { await onSave(d); m.remove(); }
    catch (err) { console.error(err); toast('Save failed'); }
  };
}

async function v6AddRecord(id) {
  if (!rdmAdmin()) return;
  const x = V6.records.find(z => z._docId === id) || {};
  v62Modal(id ? 'Edit Team Record' : 'Add Team Record', [
    { k: 'category', label: 'Category', type: 'select', options: ['TEAM', 'BATTING', 'BOWLING', 'PARTNERSHIP', 'FIELDING', 'OTHER'] },
    { k: 'season', label: 'Season / Year', ph: String(new Date().getFullYear()) },
    { k: 'title', label: 'Record Name', ph: 'Highest Team Score', full: true },
    { k: 'value', label: 'Record Value', ph: '185/6' },
    { k: 'player', label: 'Player / Holder', ph: 'Rehan Akhtar' },
    { k: 'opponent', label: 'vs Opponent', ph: 'Team name' },
    { k: 'date', label: 'Date', type: 'date' },
    { k: 'note', label: 'Note', type: 'textarea', full: true, ph: 'Optional details' }
  ], x, async d => {
    if (!d.title || !d.value) { toast('Record name & value required'); throw Error('required'); }
    d.season = String(d.season || new Date().getFullYear()).trim();
    d.createdMs = x.createdMs || Date.now();
    const rec = { ...x, ...d, _docId: id || 'loc_' + Date.now() };
    if (id) Object.assign(x, rec);
    else V6.records.unshift(rec);
    let synced = true;
    try {
      const clean = window.rdmPrepareFirestorePayload ? window.rdmPrepareFirestorePayload(V6COL.records, d) : { ...v6Strip(d), updatedAt: rdmStamp() };
      if (id && !String(id).startsWith('loc_')) {
        await rdmDB.collection(V6COL.records).doc(id).set(clean, { merge: true });
      } else {
        const ref = await rdmDB.collection(V6COL.records).add(clean);
        rec._docId = ref.id;
      }
      if (!V6.records.some(it => String(it?._docId || '').startsWith('loc_'))) v6ClearOverride('records', true);
    } catch (err) {
      synced = false;
      v6SaveOverride('records', V6.records, true);
      v6Err(err, 'Record sync');
    }
    v6render();
    window.refreshAdminSectionManager?.();
    if (synced) toast('Record saved & synced');
  });
}

function v6Tournaments() {
  const t = document.getElementById('tournamentList');
  if (t) {
    t.innerHTML = V6.tournaments.length
      ? [...V6.tournaments].sort((a, b) => String(b.season || '').localeCompare(String(a.season || ''))).map(x => `<article class="tournamentCard">
          <h3>${mini(x.name)}</h3>
          <div class="v62Meta"><span class="seasonTag">${mini(x.season || '')}</span>${x.status ? `<span class="v62Chip">${mini(x.status)}</span>` : ''}${x.position ? `<span class="v62Chip">${mini(x.position)}</span>` : ''}</div>
          ${x.venue ? `<p>Venue · ${mini(x.venue)}</p>` : ''}${x.dates ? `<p>Dates · ${mini(x.dates)}</p>` : ''}${x.organizer ? `<p>Organizer · ${mini(x.organizer)}</p>` : ''}
          <p>${x.teams ? mini(x.teams) + ' Teams · ' : ''}${x.matches ? mini(x.matches) + ' Matches · ' : ''}${x.wins ? mini(x.wins) + ' Wins · ' : ''}${x.losses ? mini(x.losses) + ' Losses' : ''}</p>
          ${x.fixtures ? `<p class="v62Note">${mini(x.fixtures)}</p>` : ''}
          ${rdmAdmin() ? `<div class="v62Actions"><button class="tinyBtn" onclick="v6AddTournament('${x._docId}')">Edit</button><button class="tinyBtn deleteBtn" onclick="v6Delete('${V6COL.tournaments}','${x._docId}')">Delete</button></div>` : ''}
        </article>`).join('')
      : '<div class="empty">No tournament added yet</div>';
  }
  const o = document.getElementById('opponentList');
  if (o) {
    o.innerHTML = V6.opponents.length
      ? V6.opponents.map(x => `<article class="card">
          <h3>${mini(x.name)}</h3>
          <p>Head-to-Head · ${x.played || 0} Played · ${x.won || 0} Won · ${x.lost || 0} Lost</p>
          ${rdmAdmin() ? `<div class="v62Actions"><button class="tinyBtn" onclick="v6AddOpponent('${x._docId}')">Edit</button><button class="tinyBtn deleteBtn" onclick="v6Delete('${V6COL.opponents}','${x._docId}')">Delete</button></div>` : ''}
        </article>`).join('')
      : '<div class="empty">No opponent added yet</div>';
  }
}

async function v6AddTournament(id) {
  if (!rdmAdmin()) return;
  const x = V6.tournaments.find(z => z._docId === id) || {};
  v62Modal(id ? 'Edit Tournament' : 'Add Tournament', [
    { k: 'name', label: 'Tournament Name', ph: 'Mahuawan Premier League 3', full: true },
    { k: 'season', label: 'Season / Year', ph: String(new Date().getFullYear()) },
    { k: 'status', label: 'Status', type: 'select', options: ['UPCOMING', 'ONGOING', 'COMPLETED'] },
    { k: 'position', label: 'RDM Position', ph: 'Winner / Runner-Up / Group Stage' },
    { k: 'venue', label: 'Venue', ph: 'Ground / Village' },
    { k: 'dates', label: 'Dates', ph: '10 Jan – 15 Jan 2027' },
    { k: 'organizer', label: 'Organizer', ph: 'Organizer name' },
    { k: 'teams', label: 'Total Teams', type: 'number' },
    { k: 'matches', label: 'RDM Matches', type: 'number' },
    { k: 'wins', label: 'RDM Wins', type: 'number' },
    { k: 'losses', label: 'RDM Losses', type: 'number' },
    { k: 'fixtures', label: 'Fixtures / Points / Notes', type: 'textarea', full: true, ph: 'Match 1: RDM vs Team A' }
  ], x, async d => {
    if (!d.name || !d.season) { toast('Name & season required'); throw Error('required'); }
    d.createdMs = x.createdMs || Date.now();
    const rec = { ...x, ...d, _docId: id || 'loc_' + Date.now() };
    if (id) Object.assign(x, rec);
    else V6.tournaments.unshift(rec);
    let synced = true;
    try {
      const clean = window.rdmPrepareFirestorePayload ? window.rdmPrepareFirestorePayload(V6COL.tournaments, d) : { ...v6Strip(d), updatedAt: rdmStamp() };
      if (id && !String(id).startsWith('loc_')) {
        await rdmDB.collection(V6COL.tournaments).doc(id).set(clean, { merge: true });
      } else {
        const ref = await rdmDB.collection(V6COL.tournaments).add(clean);
        rec._docId = ref.id;
      }
      if (!V6.tournaments.some(it => String(it?._docId || '').startsWith('loc_'))) v6ClearOverride('tournaments', true);
    } catch (err) {
      synced = false;
      v6SaveOverride('tournaments', V6.tournaments, true);
      v6Err(err, 'Tournament sync');
    }
    v6render();
    window.rdmHardRenderTournaments?.();
    window.refreshAdminSectionManager?.();
    if (synced) toast('Tournament saved & synced');
  });
}
window.v6AddRecord = v6AddRecord;
window.v6EditRecord = v6AddRecord;
window.v6AddTournament = v6AddTournament;

function v63Type(x) {
  if (x.recordType) return x.recordType;
  const c = String(x.category || '').toUpperCase();
  if (c === 'PARTNERSHIP') return 'PARTNERSHIP';
  if (['BATTING', 'BOWLING', 'FIELDING', 'PLAYER'].includes(c)) return 'PLAYER';
  return 'TEAM';
}
function v63Date(d) {
  if (!d) return '';
  const a = String(d).split('-');
  if (a.length !== 3) return d;
  const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${Number(a[2])} ${m[Number(a[1]) - 1] || a[1]} ${a[0]}`;
}
function v63Card(x, editFn) {
  return `<article class="recordCard">
    <div class="v62Meta"><span class="seasonTag">${mini(x.season || 'ALL TIME')}</span>${x.category ? `<span class="v62Chip">${mini(x.category)}</span>` : ''}</div>
    <h3>${mini(x.title || 'Record')}</h3>
    <div class="recordValue">${mini(x.value || '—')}</div>
    ${x.player ? `<p>Player · ${mini(x.player)}</p>` : ''}
    ${x.player2 ? `<p>Partner · ${mini(x.player2)}</p>` : ''}
    ${x.wicket ? `<p>Stand · ${mini(x.wicket)}</p>` : ''}
    ${x.opponent ? `<p>Opponent · ${mini(x.opponent)}</p>` : ''}
    ${x.date ? `<p>Date · ${mini(v63Date(x.date))}</p>` : ''}
    ${x.note ? `<p class="v62Note">${mini(x.note)}</p>` : ''}
    ${rdmAdmin() ? `<div class="v62Actions"><button class="tinyBtn" onclick="${editFn}('${x._docId}')">Edit</button><button class="tinyBtn deleteBtn" onclick="v6Delete('${V6COL.records}','${x._docId}')">Delete</button></div>` : ''}
  </article>`;
}
function v63List(id, arr, editFn, empty) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = arr.length ? arr.map(x => v63Card(x, editFn)).join('') : `<div class="empty">${empty}</div>`;
}
function v6SetSeason(season) { v6Season = season || 'ALL'; v6Records(); }
window.v6SetSeason = v6SetSeason;

function v6Records() {
  if (v6RecordType === 'BEST') v6RecordType = 'MATCH';
  const tabs = [
    ['MATCH', 'Best Match'],
    ['MVP', 'MVP Player'],
    ['COMPARE', 'Compare'],
    ['LEADERBOARD', 'Leaderboard'],
    ['PLAYER', 'Player Records'],
    ['TEAM', 'Team Records'],
    ['PARTNERSHIP', 'Partnerships'],
    ['BREAKDOWN', 'Ground & Opp']
  ];
  const rf = document.getElementById('recordTypeFilters');
  if (rf) rf.innerHTML = tabs.map(([k, lbl]) => `<button type="button" class="tinyBtn recordTypeBtn ${v6RecordType === k ? 'on' : ''}" role="tab" aria-selected="${v6RecordType === k ? 'true' : 'false'}" onclick="v6SetRecordType('${k}')">${lbl}</button>`).join('');
  const baseYears = ['2027', '2026', '2025', '2024'];
  const matchYears = (D.matches || []).map(m => {
    const dt = String(m.date || m.matchDate || '').match(/\b(20\d{2})\b/);
    return dt ? dt[1] : '';
  });
  const seasons = [...new Set([
    ...baseYears,
    ...XD.stats.map(s => s.season),
    ...V6.records.map(r => r.season),
    ...V6.tournaments.map(t => t.season),
    ...matchYears
  ].map(s => String(s || '').trim()).filter(Boolean))].sort((a, b) => b.localeCompare(a));

  const renderSeasonSelect = (id, target) => {
    if (!target) return;
    target.innerHTML = `<select id="${id}" class="seasonSelect seasonSelectSolo" aria-label="Filter by year">
      <option value="ALL" ${v6Season === 'ALL' ? 'selected' : ''}>All Seasons</option>
      ${seasons.map(y => `<option value="${esc(y)}" ${String(v6Season) === y ? 'selected' : ''}>${esc(y)}</option>`).join('')}
    </select>`;
    target.querySelector('select')?.addEventListener('change', e => v6SetSeason(e.target.value));
  };
  renderSeasonSelect('seasonSelect', document.getElementById('seasonFilters'));
  renderSeasonSelect('squadSeasonSelect', document.getElementById('squadSeasonFilters'));
  const stats = v6Season === 'ALL' ? XD.stats : XD.stats.filter(s => String(s.season || '') === String(v6Season));
  const analytics = rdmComputePlayerAnalytics(D.players || [], stats, D.matches || [], XD.achievements || []);
  const allMatchAnalytics = rdmComputePlayerAnalytics(D.players || [], XD.stats || [], D.matches || [], XD.achievements || []);
  const ranked = analytics.ranked;
  const best = (k, low = false) => [...ranked].filter(x => x.s[k] > 0).sort((a, b) => low ? a.s[k] - b.s[k] : b.s[k] - a.s[k])[0];
  const potm = [...ranked].filter(x => x.potmCount > 0).sort((a, b) => b.potmCount - a.potmCount)[0];
  const photoFn = typeof window.playerPhotoUrl === 'function' ? window.playerPhotoUrl : (u => u || 'assets/rdm-logo.png?v=38000');

  // Best Match + All-Match Best Player (MVP) Section
  const bestMatchRecEl = document.getElementById('bestMatchRecordShowcase');
  if (bestMatchRecEl) {
    const bm = rdmComputeBestMatch(D.matches || []);
    bestMatchRecEl.innerHTML = `<div class="sectionHead subHead"><div><span>Standout Contest</span><h2>Best Match Across All Fixtures</h2></div></div>${rdmBestMatchCardHtml(bm, false)}`;
  }

  const bestMvpEl = document.getElementById('bestPlayerMvpShowcase');
  if (bestMvpEl) {
    const activeSet = v6Season === 'ALL' ? allMatchAnalytics : analytics;
    const mvp = activeSet.bestPlayer;
    const performers = activeSet.ranked.filter(r => r.hasPerformance);
    const scopeLabel = v6Season === 'ALL' ? 'All Matches Combined' : `Season ${mini(v6Season)}`;
    bestMvpEl.innerHTML = `
      <div class="sectionHead subHead" style="margin-top:22px;">
        <div>
          <span>All-Match Impact Rating · ${esc(scopeLabel)}</span>
          <h2>Best Player Across All Matches</h2>
        </div>
        <button type="button" class="secondary" onclick="v6SetRecordType('COMPARE')">Compare Players</button>
      </div>
      ${mvp ? `<article class="spotlightCard" style="margin-bottom:16px;">
        <div class="spotlightHeadRow">
          <div class="mvpHeroRow">
            <img class="mvpAvatar" src="${esc(photoFn(mvp.p.image))}" alt="${esc(mini(mvp.p.name))}" onerror="this.onerror=null;this.src='assets/rdm-logo.png?v=38000'">
            <div class="mvpIdentity">
              <small>#1 Overall Performer · ${esc(miniId(mvp.p.id))}${typeof playerCode === 'function' ? ' · ' + esc(playerCode(mvp.p.id)) : ''}</small>
              <h3 class="spotlightTitle">${esc(mini(mvp.p.name))}</h3>
              <b>${esc(mini(mvp.p.role))} · ${mvp.mvpPoints} Impact Points</b>
            </div>
          </div>
          <div class="spotlightActions">
            <button type="button" class="secondary" onclick="openPlayerProfile?.('${esc(mvp.p.id)}')">Open Profile</button>
            <button type="button" class="primary" onclick="window.openPlayerComparison?.('${esc(mvp.p.id)}')">Compare</button>
          </div>
        </div>
        <div class="mvpStatsStrip">
          <div class="mvpStatCell"><strong>${mvp.s.matches}</strong><span>Matches</span></div>
          <div class="mvpStatCell"><strong>${mvp.s.runs}</strong><span>Runs</span></div>
          <div class="mvpStatCell"><strong>${mvp.s.highScore}</strong><span>High Score</span></div>
          <div class="mvpStatCell"><strong>${mvp.s.fours}/${mvp.s.sixes}</strong><span>4s / 6s</span></div>
          <div class="mvpStatCell"><strong>${mvp.s.wickets}</strong><span>Wickets</span></div>
          <div class="mvpStatCell"><strong>${mvp.potmCount}</strong><span>POTM</span></div>
        </div>
      </article>` : `<div class="empty">No match performance stats or POTM awards logged yet for ${esc(scopeLabel)}.</div>`}
      ${performers.length ? `<div class="sectionHead subHead" style="margin-top:16px;"><div><span>Top Performers Ranking</span><h2>Best Performers Across All Matches</h2></div></div><div class="mvpRankedList">${performers.map((r, idx) => `
        <article class="mvpRankRow" onclick="openPlayerProfile?.('${esc(r.p.id)}')">
          <div class="mvpRankPos">#${idx + 1}</div>
          <img class="mvpRankAvatar" src="${esc(photoFn(r.p.image))}" alt="${esc(mini(r.p.name))}" onerror="this.onerror=null;this.src='assets/rdm-logo.png?v=38000'">
          <div class="mvpRankMeta">
            <strong>${esc(mini(r.p.name))}</strong>
            <span>${r.s.matches} Mat · ${r.s.runs} Runs · ${r.s.wickets} Wkts · ${r.potmCount} POTM</span>
          </div>
          <div class="mvpRankPts"><strong>${r.mvpPoints}</strong><small>Impact Pts</small></div>
        </article>`).join('')}</div>` : ''}
    `;
  }

  // Dedicated Ground & Opponent Breakdown Section (one thing per section!)
  const bdEl = document.getElementById('matchBreakdownShowcase');
  if (bdEl) {
    const bd = typeof window.rdmComputeMatchBreakdowns === 'function' ? window.rdmComputeMatchBreakdowns(D.matches || []) : { byOpponent: [], byGround: [] };
    const oppRows = bd.byOpponent || [];
    const gndRows = bd.byGround || [];
    const renderTable = (title, kicker, rows) => `
      <div class="rdmBreakdownCard">
        <span class="rdmBreakdownKicker">${esc(kicker)}</span>
        <h3>${esc(title)}</h3>
        ${rows.length ? `<div class="statsTableScroll"><table class="rdmBreakdownTable"><thead><tr><th>Name</th><th class="num">P</th><th class="num">W</th><th class="num">L</th><th class="num">Win%</th></tr></thead><tbody>${rows.map(r => `<tr><td><strong>${esc(mini(r.name))}</strong></td><td class="num">${r.played}</td><td class="num">${r.won}</td><td class="num">${r.lost}</td><td class="num"><strong>${r.winPct}%</strong></td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">No completed matches logged yet for this breakdown.</div>'}
      </div>`;
    bdEl.innerHTML = `<div class="sectionHead subHead"><div><span>Opposition &amp; Venue Analytics</span><h2>Opponent &amp; Ground Breakdown</h2></div></div><div class="rdmBreakdownGrid">${renderTable('Opponent Breakdown', 'Head-to-Head Summary', oppRows)}${renderTable('Ground Breakdown', 'Venue Form Summary', gndRows)}</div>`;
  }

  // Interactive Player Comparison Studio
  const cmpEl = document.getElementById('comparePlayersSection');
  if (cmpEl) {
    const pool = D.players || [];
    if (!pool.some(p => p.id === v6CompareA)) v6CompareA = (allMatchAnalytics.bestPlayer?.p.id) || pool[0]?.id || 'RDM001';
    if (!pool.some(p => p.id === v6CompareB) || v6CompareB === v6CompareA) {
      const alt = allMatchAnalytics.ranked.find(r => r.p.id !== v6CompareA)?.p.id || pool.find(p => p.id !== v6CompareA)?.id || v6CompareA;
      v6CompareB = alt;
    }
    const entryA = allMatchAnalytics.ranked.find(r => r.p.id === v6CompareA) || allMatchAnalytics.ranked[0];
    const entryB = allMatchAnalytics.ranked.find(r => r.p.id === v6CompareB) || allMatchAnalytics.ranked[1] || allMatchAnalytics.ranked[0];
    const metrics = [
      ['Impact Score', entryA?.mvpPoints || 0, entryB?.mvpPoints || 0, false],
      ['Matches Played', entryA?.s.matches || 0, entryB?.s.matches || 0, false],
      ['Total Runs', entryA?.s.runs || 0, entryB?.s.runs || 0, false],
      ['Balls Faced', entryA?.s.ballsFaced || 0, entryB?.s.ballsFaced || 0, false],
      ['Highest Score', entryA?.s.highScore || 0, entryB?.s.highScore || 0, false],
      ['Strike Rate', entryA?.s.strikeRate || 0, entryB?.s.strikeRate || 0, false],
      ['Fours (4s)', entryA?.s.fours || 0, entryB?.s.fours || 0, false],
      ['Sixes (6s)', entryA?.s.sixes || 0, entryB?.s.sixes || 0, false],
      ['50s / 100s', (entryA?.s.fifties || 0) + (entryA?.s.hundreds || 0), (entryB?.s.fifties || 0) + (entryB?.s.hundreds || 0), false],
      ['Wickets Taken', entryA?.s.wickets || 0, entryB?.s.wickets || 0, false],
      ['Economy Rate', entryA?.s.economy || 0, entryB?.s.economy || 0, true],
      ['Run Outs', entryA?.s.runOuts || 0, entryB?.s.runOuts || 0, false],
      ['POTM Awards', entryA?.potmCount || 0, entryB?.potmCount || 0, false]
    ];
    let leadsA = 0, leadsB = 0;
    const rowsHtml = metrics.map(([label, rawA, rawB, lowerBetter]) => {
      const a = Number(rawA || 0);
      const b = Number(rawB || 0);
      let winA = false, winB = false;
      if (lowerBetter) {
        if (a > 0 && b > 0) { if (a < b) winA = true; else if (b < a) winB = true; }
        else if (a > 0) winA = true;
        else if (b > 0) winB = true;
      } else {
        if (a > b) winA = true;
        else if (b > a) winB = true;
      }
      if (winA) leadsA++;
      if (winB) leadsB++;
      const maxVal = Math.max(a, b, 1);
      const wA = lowerBetter ? (a > 0 ? Math.max(15, Math.round((Math.min(a, maxVal) / maxVal) * 100)) : 0) : Math.round((a / maxVal) * 100);
      const wB = lowerBetter ? (b > 0 ? Math.max(15, Math.round((Math.min(b, maxVal) / maxVal) * 100)) : 0) : Math.round((b / maxVal) * 100);
      const dispA = (lowerBetter || label === 'Strike Rate') ? (a > 0 ? a : '—') : a;
      const dispB = (lowerBetter || label === 'Strike Rate') ? (b > 0 ? b : '—') : b;
      return `<div class="compareMetricRow">
        <div class="compareMetricValues">
          <span class="compareValA ${winA ? 'is-lead' : ''}">${dispA}</span>
          <span class="compareMetricLabel">${label}</span>
          <span class="compareValB ${winB ? 'is-lead' : ''}">${dispB}</span>
        </div>
        <div class="compareDualBar">
          <div class="compareBarLeft"><i class="${winA ? 'is-lead' : ''}" style="width:${wA}%"></i></div>
          <div class="compareBarRight"><i class="${winB ? 'is-lead' : ''}" style="width:${wB}%"></i></div>
        </div>
      </div>`;
    }).join('');

    const anyCompareData = (entryA?.hasPerformance || entryB?.hasPerformance);
    const verdict = !anyCompareData
      ? 'No match statistics recorded yet for either selected player. Comparison updates live as match stats are logged.'
      : leadsA > leadsB
        ? `<strong>${esc(mini(entryA.p.name))}</strong> leads in <strong>${leadsA} of ${metrics.length}</strong> career categories (${entryA.mvpPoints} vs ${entryB.mvpPoints} Impact Points).`
        : leadsB > leadsA
          ? `<strong>${esc(mini(entryB.p.name))}</strong> leads in <strong>${leadsB} of ${metrics.length}</strong> career categories (${entryB.mvpPoints} vs ${entryA.mvpPoints} Impact Points).`
          : `Both players are level across <strong>${metrics.length}</strong> key categories (${entryA.mvpPoints} vs ${entryB.mvpPoints} Impact Points).`;

    cmpEl.innerHTML = `<div class="sectionHead subHead"><div><span>Head-to-Head Analytics</span><h2>Player Comparison</h2></div></div>
      <div class="compareStudioCard">
        <div class="compareSelectorGrid">
          <label class="compareSelectField">
            <span>Select Player A</span>
            <select id="compareSelectA">${pool.map(p => `<option value="${esc(p.id)}" ${p.id === entryA?.p.id ? 'selected' : ''}>${esc(mini(p.name))} (${esc(mini(p.role))})</option>`).join('')}</select>
          </label>
          <button type="button" class="secondary" id="compareSwapBtn">Swap</button>
          <label class="compareSelectField">
            <span>Select Player B</span>
            <select id="compareSelectB">${pool.map(p => `<option value="${esc(p.id)}" ${p.id === entryB?.p.id ? 'selected' : ''}>${esc(mini(p.name))} (${esc(mini(p.role))})</option>`).join('')}</select>
          </label>
        </div>
        ${entryA && entryB ? `<div class="comparePlayersHeader">
          <div class="comparePlayerSide">
            <img src="${esc(photoFn(entryA.p.image))}" alt="${esc(mini(entryA.p.name))}" onerror="this.onerror=null;this.src='assets/rdm-logo.png?v=38000'">
            <strong>${esc(mini(entryA.p.name))}</strong>
            <small>${esc(mini(entryA.p.role))}${entryA.p.jersey ? ' · #' + esc(entryA.p.jersey) : ''}</small>
            <button type="button" class="tinyBtn" onclick="openPlayerProfile?.('${esc(entryA.p.id)}')">View Profile</button>
          </div>
          <div class="compareVsTag">VS</div>
          <div class="comparePlayerSide">
            <img src="${esc(photoFn(entryB.p.image))}" alt="${esc(mini(entryB.p.name))}" onerror="this.onerror=null;this.src='assets/rdm-logo.png?v=38000'">
            <strong>${esc(mini(entryB.p.name))}</strong>
            <small>${esc(mini(entryB.p.role))}${entryB.p.jersey ? ' · #' + esc(entryB.p.jersey) : ''}</small>
            <button type="button" class="tinyBtn" onclick="openPlayerProfile?.('${esc(entryB.p.id)}')">View Profile</button>
          </div>
        </div>` : ''}
        <div class="compareMetricRows">${rowsHtml}</div>
        <div class="compareVerdictBox">${verdict}</div>
      </div>`;

    document.getElementById('compareSelectA')?.addEventListener('change', e => {
      v6CompareA = e.target.value;
      v6Records();
    });
    document.getElementById('compareSelectB')?.addEventListener('change', e => {
      v6CompareB = e.target.value;
      v6Records();
    });
    document.getElementById('compareSwapBtn')?.addEventListener('click', () => {
      const tmp = v6CompareA;
      v6CompareA = v6CompareB;
      v6CompareB = tmp;
      v6Records();
    });
  }

  const lb = document.getElementById('leaderboard');
  if (lb) {
    const scopeTxt = v6Season === 'ALL' ? 'All Seasons' : `Season ${v6Season}`;
    const board = (title, kicker, items, fmt, emptyMsg = 'No stats recorded yet') => `
      <div class="leaderCard">
        <span>${kicker} · ${title}</span>
        ${items.length
          ? items.map((r, i) => `<div class="leaderRankLine"><b>${i + 1}. ${mini(r.p.name)}</b><strong>${esc(fmt(r))}</strong></div>`).join('')
          : `<b class="leaderEmptyText">${emptyMsg}</b>`}
      </div>`;
    const topBy = (k, low = false) => [...ranked].filter(x => Number(x.s[k] || 0) > 0).sort((a, b) => low ? a.s[k] - b.s[k] : b.s[k] - a.s[k]).slice(0, 5);
    const topPotm = [...ranked].filter(x => x.potmCount > 0).sort((a, b) => b.potmCount - a.potmCount).slice(0, 5);
    lb.innerHTML = `<div class="leaderGrid">
      ${board('Top Run Scorer', 'Orange Cap', topBy('runs'), r => `${r.s.runs} R`)}
      ${board('Top Wicket Taker', 'Purple Cap', topBy('wickets'), r => `${r.s.wickets} W`)}
      ${board('Most Sixes', 'Power Hitters', topBy('sixes'), r => `${r.s.sixes} × 6`)}
      ${board('Most Fours', 'Boundary Kings', topBy('fours'), r => `${r.s.fours} × 4`)}
      ${board('Most POTM', 'Match Winners', topPotm, r => `${r.potmCount} ★`, 'No POTM awards yet')}
      ${board('Best Strike Rate', 'Batting Tempo', topBy('strikeRate'), r => Number(r.s.strikeRate).toFixed(1))}
      ${board('Best Economy', 'Bowling Control', topBy('economy', true), r => Number(r.s.economy).toFixed(2))}
    </div>`;
  }
  const tblWrap = document.getElementById('squadLeaderboardTableWrap');
  if (tblWrap) {
    const rows = [...ranked];
    const hasAnyStats = rows.some(r => r.hasPerformance);
    const scopeTxt = v6Season === 'ALL' ? 'All Seasons' : `Season ${v6Season}`;
    tblWrap.innerHTML = `<div class="squadLeaderboardTitleRow"><h3>Squad Career Statistics · ${esc(scopeTxt)}</h3><span>${hasAnyStats ? 'Swipe horizontally for all columns · Tap any player row for profile' : 'Stats update automatically when player figures are logged'}</span></div><div class="statsTableScroll"><table class="statsLeaderboardTable"><thead><tr><th>#</th><th>Player</th><th>Mat</th><th>Runs</th><th>Balls</th><th>HS</th><th>SR</th><th>4s/6s</th><th>Wkts</th><th>Econ</th><th>MVP</th></tr></thead><tbody>${rows.map((r, idx) => `<tr onclick="openPlayerProfile?.('${esc(r.p.id)}')" title="View ${esc(mini(r.p.name))} profile"><td class="statsRankNum">${idx + 1}</td><td class="statsPlayerCell">${mini(r.p.name)}<small>${mini(r.p.role)}</small></td><td>${r.s.matches}</td><td class="statsHighlightVal">${r.s.runs}</td><td>${r.s.ballsFaced || 0}</td><td>${r.s.highScore}</td><td>${r.s.strikeRate || '—'}</td><td>${r.s.fours}/${r.s.sixes}</td><td class="statsHighlightVal">${r.s.wickets}</td><td>${r.s.economy || '—'}</td><td class="statsHighlightVal">${r.mvpPoints}</td></tr>`).join('')}</tbody></table></div>`;
  }
  const autoDefs = [['Highest Individual Score', 'highScore', ' Runs'], ['Most Runs', 'runs', ' Runs'], ['Most Wickets', 'wickets', ' Wickets'], ['Most Sixes', 'sixes', ' Sixes'], ['Most Fours', 'fours', ' Fours'], ['Most 50s', 'fifties', ''], ['Most 100s', 'hundreds', ''], ['Most Run Outs', 'runOuts', ''], ['Best Strike Rate', 'strikeRate', ''], ['Best Economy', 'economy', '', true]];
  const pr = document.getElementById('playerRecordList');
  if (pr) pr.innerHTML = autoDefs.map(([title, k, suf, low]) => { const x = best(k, !!low); return `<article class="recordCard"><span class="v62Chip">Auto Stats</span><h3>${mini(title)}</h3><div class="recordValue">${x ? mini(String(x.s[k]) + suf) : '—'}</div><p>${x ? mini(x.p.name) : 'No stats recorded yet'}</p></article>`; }).join('');
  const all = (v6Season === 'ALL' ? V6.records : V6.records.filter(x => String(x.season || '') === String(v6Season))).sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0));
  v63List('teamRecordList', all.filter(x => v63Type(x) === 'TEAM'), 'v63AddTeamRecord', 'No team records added yet');
  v63List('partnershipRecordList', all.filter(x => v63Type(x) === 'PARTNERSHIP'), 'v63AddPartnershipRecord', 'No partnership records added yet');
  const map = { MATCH: 'bestMatchSection', MVP: 'bestMvpSection', COMPARE: 'comparePlayersSection', PLAYER: 'playerRecordSection', TEAM: 'teamRecordSection', PARTNERSHIP: 'partnershipRecordSection', LEADERBOARD: 'leaderboardSection', BREAKDOWN: 'breakdownSection', SQUADSTATS: 'squadStatsSection' };
  Object.values(map).forEach(id => { const el = document.getElementById(id); if (el) el.hidden = false; });
}

function v6SetRecordType(t) {
  v6RecordType = (t === 'BEST') ? 'MATCH' : t;
  const pageMap = {
    TOURNAMENT: 'tournaments',
    H2H: 'h2h',
    MATCH: 'bestmatch',
    MVP: 'mvp',
    COMPARE: 'compare',
    PLAYER: 'playerrecords',
    TEAM: 'teamrecords',
    PARTNERSHIP: 'partnerships',
    LEADERBOARD: 'records',
    SQUADSTATS: 'squadstats',
    BREAKDOWN: 'h2h'
  };
  const targetPage = pageMap[v6RecordType];
  if (targetPage && typeof window.go === 'function') {
    window.go(targetPage);
    return;
  }
  if (targetPage) {
    document.querySelector(`[data-page="${targetPage}"]`)?.click();
    return;
  }
  v6Records();
}
window.v6SetRecordType = v6SetRecordType;

async function v63Save(id, x, d, type) {
  if (!rdmAdmin()) return toast?.('Admin only');
  if (!d.title || !d.value) { toast('Record name & value required'); throw Error('required'); }
  d.recordType = type;
  d.createdMs = x.createdMs || Date.now();
  const rec = { ...x, ...d, _docId: id || 'loc_' + Date.now() };
  if (id) Object.assign(x, rec);
  else V6.records.unshift(rec);
  let synced = true;
  try {
    const clean = window.rdmPrepareFirestorePayload ? window.rdmPrepareFirestorePayload(V6COL.records, { ...d, createdMs: rec.createdMs }) : v6Strip({ ...d, createdMs: rec.createdMs, updatedAt: rdmStamp() });
    if (id && !String(id).startsWith('loc_')) {
      await rdmDB.collection(V6COL.records).doc(id).set(clean, { merge: true });
    } else {
      const ref = await rdmDB.collection(V6COL.records).add(clean);
      rec._docId = ref.id;
    }
    v6ClearOverride('records', true);
  } catch (err) {
    synced = false;
    v6SaveOverride('records', V6.records, true);
    v6Err(err, 'Record sync');
  }
  v6render();
  window.refreshAdminSectionManager?.();
  if (synced) toast('Record saved & synced');
}

function v63AddPlayerRecord(id) {
  if (!rdmAdmin()) return;
  const x = V6.records.find(z => z._docId === id) || {};
  v62Modal(id ? 'Edit Player Record' : 'Add Player Record', [
    { k: 'category', label: 'Type', type: 'select', options: ['BATTING', 'BOWLING', 'FIELDING', 'ALL-ROUNDER', 'OTHER'] },
    { k: 'season', label: 'Season / Year', ph: String(new Date().getFullYear()) },
    { k: 'player', label: 'Player', ph: 'Rehan Akhtar' },
    { k: 'title', label: 'Record Name', ph: 'Highest Individual Score', full: true },
    { k: 'value', label: 'Record Value', ph: '85 Runs' },
    { k: 'opponent', label: 'vs Opponent', ph: 'Team name' },
    { k: 'date', label: 'Date', type: 'date' },
    { k: 'note', label: 'Note', type: 'textarea', full: true }
  ], x, d => v63Save(id, x, d, 'PLAYER'));
}

function v63AddTeamRecord(id) {
  if (!rdmAdmin()) return;
  const x = V6.records.find(z => z._docId === id) || {};
  v62Modal(id ? 'Edit Team Record' : 'Add Team Record', [
    { k: 'category', label: 'Type', type: 'select', options: ['TEAM', 'CHASE', 'WIN', 'STREAK', 'OTHER'] },
    { k: 'season', label: 'Season / Year', ph: String(new Date().getFullYear()) },
    { k: 'title', label: 'Record Name', ph: 'Highest Team Score', full: true },
    { k: 'value', label: 'Record Value', ph: '185/6' },
    { k: 'opponent', label: 'vs Opponent', ph: 'Team name' },
    { k: 'date', label: 'Date', type: 'date' },
    { k: 'note', label: 'Note', type: 'textarea', full: true }
  ], x, d => v63Save(id, x, d, 'TEAM'));
}

function v63AddPartnershipRecord(id) {
  if (!rdmAdmin()) return;
  const x = V6.records.find(z => z._docId === id) || {};
  v62Modal(id ? 'Edit Partnership' : 'Add Partnership Record', [
    { k: 'season', label: 'Season / Year', ph: String(new Date().getFullYear()) },
    { k: 'player', label: 'Player 1', ph: 'Rehan Akhtar' },
    { k: 'player2', label: 'Player 2', ph: 'Saif Ali' },
    { k: 'wicket', label: 'Wicket', ph: '1st Wicket' },
    { k: 'title', label: 'Record Name', ph: 'Highest Partnership', full: true },
    { k: 'value', label: 'Runs', ph: '120 Runs' },
    { k: 'opponent', label: 'vs Opponent', ph: 'Team name' },
    { k: 'date', label: 'Date', type: 'date' },
    { k: 'note', label: 'Note', type: 'textarea', full: true }
  ], x, d => { d.category = 'PARTNERSHIP'; return v63Save(id, x, d, 'PARTNERSHIP'); });
}

window.v63AddPlayerRecord = v63AddPlayerRecord;
window.v63AddTeamRecord = v63AddTeamRecord;
window.v63AddPartnershipRecord = v63AddPartnershipRecord;

(function rdmPublicHashRouter() {
  function syncFromHash() {
    if ((window.__rdmUrlKeyRole || 'public') !== 'public') return;
    const h = String(location.hash || '').replace(/^#/, '').trim().toLowerCase();
    if (h.startsWith('player=')) return;
    if (!h) {
      if (typeof go === 'function') go('home', { updateHash: false });
      return;
    }
    if (typeof VALID_PUBLIC_PAGES !== 'undefined' && VALID_PUBLIC_PAGES.has(h) && typeof go === 'function') {
      go(h, { updateHash: false });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', syncFromHash, { once: true });
  else syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
})();

window.rdmParseLast5Form = function (last5Str) {
  return String(last5Str || '')
    .split(/[\s,|/]+/)
    .map(s => s.trim())
    .filter(Boolean)
    .slice(-5);
};

window.rdmComputePlayerMilestones = function ({ stat, potmCount = 0 } = {}) {
  const n = v => Number(v || 0) || 0;
  const st = stat || {};
  const list = [];
  const runs = n(st.runs);
  const hs = n(st.highScore);
  const balls = n(st.ballsFaced);
  const fours = n(st.fours);
  const sixes = n(st.sixes);
  const fifties = n(st.fifties);
  const hundreds = n(st.hundreds);
  const wickets = n(st.wickets);
  const econ = n(st.economy);
  const sr = n(st.strikeRate) || (balls > 0 ? Math.round((runs / balls) * 1000) / 10 : 0);
  const potm = n(potmCount);
  if (hundreds > 0 || hs >= 100) list.push({ label: '100+ Club', tone: 'gold' });
  else if (fifties > 0 || hs >= 50) list.push({ label: `${Math.max(fifties, 1)}× 50+ Knock`, tone: 'gold' });
  if (wickets >= 5) list.push({ label: `${wickets} Wicket Haul`, tone: 'gold' });
  else if (wickets >= 3) list.push({ label: `${wickets} Wickets`, tone: 'accent' });
  if (potm > 0) list.push({ label: `${potm}× POTM Winner`, tone: 'gold' });
  if (sr >= 150 && (runs >= 20 || balls >= 10)) list.push({ label: `SR ${sr} Blaster`, tone: 'accent' });
  if (fours + sixes >= 8) list.push({ label: `Boundary Blitz (${fours}×4 / ${sixes}×6)`, tone: 'neutral' });
  if (econ > 0 && econ <= 6.5 && wickets >= 1) list.push({ label: `Economical (${econ})`, tone: 'accent' });
  if (n(st.runOuts) >= 2) list.push({ label: `${n(st.runOuts)} Run Outs`, tone: 'neutral' });
  return list;
};

window.rdmComputeMatchBreakdowns = function (matches) {
  const group = getKey => {
    const map = new Map();
    (Array.isArray(matches) ? matches : []).forEach(m => {
      const label = String(getKey(m) || '').trim();
      if (!label) return;
      const key = label.toLowerCase();
      const st = rdmClassifyMatchStatus(m);
      if (st === 'CANCELLED') return;
      const outcome = rdmClassifyMatchOutcome(m);
      const cur = map.get(key) || { name: label, played: 0, won: 0, lost: 0, tied: 0, nr: 0, runsFor: 0, runsAgainst: 0 };
      if (label.length > cur.name.length) cur.name = label;
      if (st === 'COMPLETED' || outcome) {
        cur.played++;
        if (outcome === 'WIN') cur.won++;
        else if (outcome === 'LOSS') cur.lost++;
        else if (outcome === 'TIE') cur.tied++;
        else if (outcome === 'NO_RESULT') cur.nr++;
      }
      const ourP = typeof rdmParseCricketScore === 'function' ? rdmParseCricketScore(m.ourScore) : null;
      const oppP = typeof rdmParseCricketScore === 'function' ? rdmParseCricketScore(m.oppScore) : null;
      if (ourP) cur.runsFor += ourP.runs;
      if (oppP) cur.runsAgainst += oppP.runs;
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
  };
  return {
    opponents: group(m => m.opponent || ''),
    grounds: group(m => m.venueName || m.venue || '')
  };
};

window.rdmComputeAutoStatsPlan = function ({ match = {}, liveState = null, stats = [], players = [] } = {}) {
  const n = v => Number(v || 0) || 0;
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const findPlayer = rawName => {
    const k = norm(rawName);
    if (!k) return null;
    return (players || []).find(p => norm(p.id) === k || norm(p.name) === k)
      || (players || []).find(p => k.includes(norm(p.name)) || norm(p.name).includes(k))
      || null;
  };
  const perPlayer = new Map();
  const ensure = player => {
    if (!player) return null;
    if (!perPlayer.has(player.id)) {
      const prev = (stats || []).find(s => s.playerId === player.id) || {};
      perPlayer.set(player.id, { player, prev, matchRuns: 0, matchBalls: 0, matchFours: 0, matchSixes: 0, matchWkts: 0, matchBowlBalls: 0, matchBowlRuns: 0, batted: false, bowled: false });
    }
    return perPlayer.get(player.id);
  };
  (Array.isArray(liveState?.bt?.R) ? liveState.bt.R : []).forEach(row => {
    const entry = ensure(findPlayer(row?.n));
    if (!entry) return;
    entry.batted = true;
    entry.matchRuns += n(row.r);
    entry.matchBalls += n(row.b);
    entry.matchFours += n(row.f4);
    entry.matchSixes += n(row.f6);
  });
  (Array.isArray(liveState?.bw?.R) ? liveState.bw.R : []).forEach(row => {
    const entry = ensure(findPlayer(row?.n));
    if (!entry) return;
    entry.bowled = true;
    entry.matchWkts += n(row.w);
    entry.matchBowlBalls += n(row.b);
    entry.matchBowlRuns += n(row.r);
  });
  const parseBestBowl = str => {
    const m = String(str || '').match(/(\d+)\s*[\/\-]\s*(\d+)/);
    return m ? { w: Number(m[1]) || 0, r: Number(m[2]) || 0 } : null;
  };
  const updates = [];
  perPlayer.forEach(entry => {
    if (!entry.batted && !entry.bowled) return;
    const prev = entry.prev || {};
    const nextMatches = n(prev.matches) + 1;
    const nextRuns = n(prev.runs) + entry.matchRuns;
    const nextBalls = n(prev.ballsFaced) + entry.matchBalls;
    const nextFours = n(prev.fours) + entry.matchFours;
    const nextSixes = n(prev.sixes) + entry.matchSixes;
    const nextWkts = n(prev.wickets) + entry.matchWkts;
    const nextFifties = n(prev.fifties) + (entry.matchRuns >= 50 && entry.matchRuns < 100 ? 1 : 0);
    const nextHundreds = n(prev.hundreds) + (entry.matchRuns >= 100 ? 1 : 0);
    const nextHighScore = Math.max(n(prev.highScore), entry.matchRuns);
    const nextSr = nextBalls > 0 ? Math.round((nextRuns / nextBalls) * 1000) / 10 : n(prev.strikeRate);
    let bestBowling = String(prev.bestBowling || '').trim();
    if (entry.bowled) {
      const curBest = parseBestBowl(bestBowling);
      if (!curBest || entry.matchWkts > curBest.w || (entry.matchWkts === curBest.w && entry.matchBowlRuns < curBest.r)) {
        bestBowling = `${entry.matchWkts}/${entry.matchBowlRuns}`;
      }
    }
    let nextEcon = n(prev.economy);
    if (entry.bowled && entry.matchBowlBalls > 0) {
      const mEcon = Math.round((entry.matchBowlRuns / (entry.matchBowlBalls / 6)) * 100) / 100;
      nextEcon = nextEcon > 0 ? Math.round(((nextEcon + mEcon) / 2) * 100) / 100 : mEcon;
    }
    const prevForm = window.rdmParseLast5Form(prev.last5);
    const latestToken = entry.batted
      ? (entry.matchWkts > 0 ? `${entry.matchRuns}r/${entry.matchWkts}w` : String(entry.matchRuns))
      : `${entry.matchWkts}/${entry.matchBowlRuns}`;
    const nextForm = [...prevForm, latestToken].slice(-5).join(', ');
    updates.push({
      playerId: entry.player.id,
      playerName: entry.player.name,
      summary: `${entry.batted ? `${entry.matchRuns}(${entry.matchBalls})` : ''}${entry.batted && entry.bowled ? ' · ' : ''}${entry.bowled ? `${entry.matchWkts}/${entry.matchBowlRuns}` : ''}`,
      payload: {
        playerId: entry.player.id,
        matches: nextMatches,
        runs: nextRuns,
        ballsFaced: nextBalls,
        highScore: nextHighScore,
        fours: nextFours,
        sixes: nextSixes,
        fifties: nextFifties,
        hundreds: nextHundreds,
        wickets: nextWkts,
        runOuts: n(prev.runOuts),
        strikeRate: nextSr,
        economy: nextEcon,
        bestBowling,
        last5: nextForm,
        season: String(prev.season || match.season || new Date().getFullYear()),
        updatedMs: Date.now()
      }
    });
  });
  return updates;
};

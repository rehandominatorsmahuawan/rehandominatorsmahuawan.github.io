/* RDM Matchday Suite — Live Commentary Timeline, Season Leaderboards, Head-to-Head,
   Tournament Points Table & Schedule Calendar, Availability Poll with Reminders,
   and Shareable MOTM / Tournament Champion Posters (100% live Firebase data). */
(function () {
  'use strict';

  const SUITE_STATE = {
    matchTab: 'commentary', // 'commentary' | 'poll' | 'calendar' | 'posters'
    commFilter: 'ALL', // 'ALL' | 'BOUNDARY' | 'WICKET'
    recordsTab: 'leaderboards', // 'leaderboards' | 'h2h' | 'points'
    calYear: new Date().getFullYear(),
    calMonth: new Date().getMonth(),
    calSelected: ''
  };

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function dataRef() { return window.D || {}; }
  function players() { return Array.isArray(dataRef().players) ? dataRef().players : []; }
  function matches() { return Array.isArray(dataRef().matches) ? dataRef().matches : []; }
  function honours() { return Array.isArray(dataRef().honours) ? dataRef().honours : []; }
  function availabilityList() { return Array.isArray(dataRef().availability) ? dataRef().availability : []; }
  function statsList() {
    if (Array.isArray(dataRef().stats)) return dataRef().stats;
    if (Array.isArray(window.stats)) return window.stats;
    return [];
  }
  function tournamentsList() {
    try {
      if (typeof V6 !== 'undefined' && Array.isArray(V6.tournaments)) return V6.tournaments;
    } catch (_) {}
    return Array.isArray(dataRef().tournaments) ? dataRef().tournaments : [];
  }

  function parseScore(val) {
    const m = String(val || '').trim().match(/(\d+)(?:\s*\/\s*(\d+))?/);
    if (!m) return null;
    return { runs: Number(m[1]) || 0, wkts: m[2] !== undefined ? Number(m[2]) : null };
  }

  function classifyResult(m) {
    const r = String(m.result || m.matchResult || '').toLowerCase();
    const our = parseScore(m.ourScore);
    const opp = parseScore(m.oppScore);
    if (/\b(won|win|beat|victory|champion)\b/.test(r) && !/\b(lost|loss)\b/.test(r)) return 'W';
    if (/\b(lost|loss|defeat)\b/.test(r)) return 'L';
    if (/\b(tie|tied|draw|nr|no result|abandoned)\b/.test(r)) return 'T';
    if (our && opp && String(m.ourScore || '').trim() && String(m.oppScore || '').trim()) {
      if (our.runs > opp.runs) return 'W';
      if (our.runs < opp.runs) return 'L';
      return 'T';
    }
    return '';
  }

  function parseMatchDateIso(m) {
    const raw = String(m.date || m.matchDate || '').trim();
    if (!raw) return '';
    if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
    const t = Date.parse(raw);
    if (!Number.isFinite(t)) return '';
    const d = new Date(t);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function pickFeaturedMatch() {
    const list = matches();
    if (!list.length) return null;
    const live = list.find(m => /live|progress|innings/i.test(String(m.status || m.matchStatus || '')));
    if (live) return live;
    const withState = list.find(m => window.rdmParseLiveMatchState?.(m));
    if (withState) return withState;
    return list[0];
  }

  function ballClass(token) {
    const t = String(token || '').trim().toUpperCase();
    if (t === '4') return 'is-four';
    if (t === '6') return 'is-six';
    if (t.includes('W') && !t.startsWith('WD')) return 'is-wicket';
    if (t.startsWith('WD') || t.startsWith('NB') || t.startsWith('LB') || t.startsWith('B')) return 'is-extra';
    return '';
  }

  function commentaryLine(token, bowler) {
    const raw = String(token || '').trim();
    const u = raw.toUpperCase();
    const bw = bowler ? ` by ${bowler}` : '';
    if (u === '6') return { title: 'SIX! Dispatched over the ropes!', sub: `Huge strike${bw}` };
    if (u === '4') return { title: 'FOUR! Raced to the boundary!', sub: `Crisp timing${bw}` };
    if (u.includes('W') && !u.startsWith('WD')) return { title: 'WICKET! Big breakthrough!', sub: `Striker departs${bw}` };
    if (u.startsWith('WD')) return { title: 'Wide delivery', sub: `Extra run conceded${bw}` };
    if (u.startsWith('NB')) return { title: 'No ball called', sub: `Extra run & free hit pressure${bw}` };
    if (u === '0' || u === '•' || u === '.') return { title: 'Dot ball — building pressure', sub: `Tight line${bw}` };
    if (/^[123]$/.test(u)) return { title: `${u} run${u === '1' ? '' : 's'} taken`, sub: `Keeping the scoreboard ticking${bw}` };
    return { title: `Delivery: ${raw || '0'}`, sub: `Live match update${bw}` };
  }

  function buildCommentaryEntries(match) {
    const state = window.rdmParseLiveMatchState?.(match);
    if (!state) return { lastBalls: [], entries: [], state: null };
    const entries = [];
    const oh = Array.isArray(state.oh) ? state.oh : [];
    oh.forEach((ov, idx) => {
      const ovNum = ov.o ?? ov.over ?? (idx + 1);
      const bowler = ov.b || ov.bowler || '';
      const balls = Array.isArray(ov.bl || ov.balls) ? (ov.bl || ov.balls) : [];
      balls.forEach((tk, bi) => {
        entries.push({
          over: `${Math.max(0, Number(ovNum) - 1)}.${bi + 1}`,
          token: String(tk),
          ...commentaryLine(tk, bowler)
        });
      });
    });
    const curBalls = Array.isArray(state.co) ? state.co : [];
    const curOvNum = Math.floor((state.s?.[state.bat]?.b || 0) / 6);
    curBalls.forEach((tk, bi) => {
      entries.push({
        over: `${curOvNum}.${bi + 1}`,
        token: String(tk),
        ...commentaryLine(tk, state.bwl || '')
      });
    });
    if (!entries.length && Array.isArray(state.rb) && state.rb.length) {
      state.rb.forEach((tk, i) => {
        entries.push({
          over: `#${i + 1}`,
          token: String(tk),
          ...commentaryLine(tk, state.bwl || '')
        });
      });
    }
    const lastBalls = (state.rb && state.rb.length ? state.rb : curBalls).slice(-12);
    return { lastBalls, entries: entries.reverse(), state };
  }

  function renderCommentaryPane() {
    const m = pickFeaturedMatch();
    if (!m) return '<p class="muted">No matches recorded yet.</p>';
    const { lastBalls, entries, state } = buildCommentaryEntries(m);
    const filtered = entries.filter(e => {
      const u = e.token.toUpperCase();
      if (SUITE_STATE.commFilter === 'BOUNDARY') return u === '4' || u === '6';
      if (SUITE_STATE.commFilter === 'WICKET') return u.includes('W') && !u.startsWith('WD');
      return true;
    });
    const batSide = state?.bat === 'O' ? 'O' : 'R';
    const side = state?.s?.[batSide];
    const rr = side && side.b > 0 ? ((side.r * 6) / side.b).toFixed(2) : '0.00';
    const fow = (state?.fw?.[batSide] || []).filter(Boolean);
    return `
      <div>
        <div class="rdmSuiteHead" style="margin-bottom:8px;">
          <div>
            <strong>RDM vs ${esc(m.opponent || 'Opponent')}</strong>
            <p>${esc(m.ourScore || '0/0')} vs ${esc(m.oppScore || '0/0')}${m.result ? ' · ' + esc(m.result) : ''}${state ? ' · CRR ' + rr : ''}</p>
          </div>
          <div class="rdmSuiteTabs" style="margin:0;">
            ${[['ALL', 'All Balls'], ['BOUNDARY', '4s & 6s'], ['WICKET', 'Wickets']].map(([k, l]) => `<button type="button" class="rdmSuiteTab ${SUITE_STATE.commFilter === k ? 'active' : ''}" data-rdm-comm-filter="${k}">${l}</button>`).join('')}
          </div>
        </div>
        ${lastBalls.length ? `<div class="rdmLastBalls"><span style="font-size:0.74rem;font-weight:700;color:var(--muted);margin-right:4px;">Recent Balls:</span>${lastBalls.map(b => `<span class="rdmBallPill ${ballClass(b)}">${esc(b)}</span>`).join('')}</div>` : ''}
        ${fow.length ? `<p style="font-size:0.78rem;color:var(--muted);margin:0 0 10px;"><strong>Fall of Wickets:</strong> ${esc(fow.join(' · '))}</p>` : ''}
        <div class="rdmCommList">
          ${filtered.length ? filtered.slice(0, 40).map(e => `
            <div class="rdmCommRow">
              <span class="rdmCommOver">${esc(e.over)}</span>
              <span class="rdmBallPill ${ballClass(e.token)}">${esc(e.token)}</span>
              <div class="rdmCommText">
                <strong>${esc(e.title)}</strong>
                <span>${esc(e.sub)}</span>
              </div>
            </div>
          `).join('') : '<p class="muted" style="margin:8px 0;">Start ball-by-ball scoring in the Live Scorer to populate live commentary here.</p>'}
        </div>
      </div>
    `;
  }

  function renderAvailabilityPollPane() {
    const squad = players();
    const avList = availabilityList();
    const getStatus = p => {
      const rec = avList.find(a => String(a.playerId || a._docId || '').toUpperCase() === String(p.id || '').toUpperCase());
      const st = String(rec?.status || '').toUpperCase();
      if (st === 'AVAILABLE' || st === 'IN' || st === 'YES') return 'in';
      if (st === 'UNAVAILABLE' || st === 'OUT' || st === 'NO') return 'out';
      return 'pending';
    };
    const grouped = { in: [], out: [], pending: [] };
    squad.forEach(p => grouped[getStatus(p)].push(p));
    const total = Math.max(1, squad.length);
    const nextMatch = matches().find(m => !classifyResult(m)) || pickFeaturedMatch();
    const opp = nextMatch?.opponent || 'Next Match';
    const dt = nextMatch?.date || 'Date TBA';
    const pendingNames = grouped.pending.map(p => p.name).join(', ');
    const reminderMsg = encodeURIComponent(
      `Assalamu Alaikum Team RDM! Please confirm your availability for our match vs ${opp} (${dt}).\n` +
      `Available: ${grouped.in.length} | Unavailable: ${grouped.out.length} | Pending: ${grouped.pending.length}` +
      (pendingNames ? `\nWaiting on: ${pendingNames}` : '') +
      `\nUpdate here: https://rehandominatorsmahuawan.github.io/portals.html`
    );

    return `
      <div>
        <div class="rdmPollBars">
          <div class="rdmPollStat in"><strong>${grouped.in.length}</strong><span>Available</span></div>
          <div class="rdmPollStat out"><strong>${grouped.out.length}</strong><span>Unavailable</span></div>
          <div class="rdmPollStat pending"><strong>${grouped.pending.length}</strong><span>Pending</span></div>
        </div>
        <div class="rdmPollProgress" aria-label="Availability progress">
          <div style="width:${(grouped.in.length / total) * 100}%;background:#059669;"></div>
          <div style="width:${(grouped.out.length / total) * 100}%;background:#DC2626;"></div>
          <div style="width:${(grouped.pending.length / total) * 100}%;background:#D97706;"></div>
        </div>
        <div style="font-size:0.78rem;font-weight:700;color:var(--muted);margin-bottom:6px;">Available (${grouped.in.length})</div>
        <div class="rdmPollChips">${grouped.in.length ? grouped.in.map(p => `<span class="rdmPollChip in">${esc(p.name)}</span>`).join('') : '<span class="muted">No confirmations yet</span>'}</div>
        <div style="font-size:0.78rem;font-weight:700;color:var(--muted);margin-bottom:6px;">Waiting for Reply (${grouped.pending.length})</div>
        <div class="rdmPollChips">${grouped.pending.length ? grouped.pending.map(p => `<span class="rdmPollChip pending">${esc(p.name)}</span>`).join('') : '<span class="muted">Everyone has responded!</span>'}</div>
        ${grouped.out.length ? `<div style="font-size:0.78rem;font-weight:700;color:var(--muted);margin-bottom:6px;">Unavailable (${grouped.out.length})</div><div class="rdmPollChips">${grouped.out.map(p => `<span class="rdmPollChip out">${esc(p.name)}</span>`).join('')}</div>` : ''}
        <div class="rdmPosterActions">
          <a class="primary" href="https://wa.me/?text=${reminderMsg}" target="_blank" rel="noopener">Send WhatsApp Poll Reminder</a>
          <button type="button" class="secondary" data-rdm-browser-remind="${esc(opp)}|${grouped.pending.length}">Notify Reminder</button>
          <a class="secondary" href="portals.html">Mark My Status</a>
        </div>
      </div>
    `;
  }

  function renderCalendarPane() {
    const y = SUITE_STATE.calYear;
    const mIdx = SUITE_STATE.calMonth;
    const monthName = new Date(y, mIdx, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    const firstDow = new Date(y, mIdx, 1).getDay();
    const daysInMonth = new Date(y, mIdx + 1, 0).getDate();
    const todayIso = new Date().toISOString().slice(0, 10);

    const byDate = new Map();
    matches().forEach(mt => {
      const iso = parseMatchDateIso(mt);
      if (!iso) return;
      if (!byDate.has(iso)) byDate.set(iso, []);
      byDate.get(iso).push(mt);
    });

    let cells = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => `<div class="rdmCalDayHead">${d}</div>`).join('');
    for (let i = 0; i < firstDow; i++) cells += `<div class="rdmCalCell is-empty"></div>`;
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${y}-${String(mIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const list = byDate.get(iso) || [];
      const has = list.length > 0;
      const sel = SUITE_STATE.calSelected === iso;
      let dotCls = 'upcoming';
      if (has) {
        if (list.some(x => /live/i.test(String(x.status || x.matchStatus || '')))) dotCls = 'live';
        else if (list.some(x => classifyResult(x))) dotCls = 'done';
      }
      cells += `<button type="button" class="rdmCalCell ${iso === todayIso ? 'is-today' : ''} ${has ? 'has-match' : ''} ${sel ? 'is-selected' : ''}" data-rdm-cal-day="${iso}"><span>${day}</span>${has ? `<span class="rdmCalDot ${dotCls}"></span>` : ''}</button>`;
    }

    const selMatches = SUITE_STATE.calSelected ? (byDate.get(SUITE_STATE.calSelected) || []) : [];
    const upcomingList = matches().filter(x => !classifyResult(x)).slice(0, 4);
    const listToShow = SUITE_STATE.calSelected ? selMatches : upcomingList;

    return `
      <div>
        <div class="rdmCalNav">
          <button type="button" class="tinyBtn" data-rdm-cal-nav="-1">‹ Prev</button>
          <strong>${esc(monthName)}</strong>
          <button type="button" class="tinyBtn" data-rdm-cal-nav="1">Next ›</button>
        </div>
        <div class="rdmCalGrid">${cells}</div>
        <div style="margin-top:14px;">
          <div style="font-size:0.78rem;font-weight:700;color:var(--muted);margin-bottom:8px;">${SUITE_STATE.calSelected ? 'Fixtures on ' + esc(SUITE_STATE.calSelected) : 'Upcoming & Recent Fixtures'}</div>
          ${listToShow.length ? listToShow.map(mt => `
            <div class="rdmActivityItem" style="margin-bottom:6px;">
              <div class="rdmActivityMeta">
                <strong>RDM vs ${esc(mt.opponent || 'Opponent')}</strong>
                <span>${esc(mt.date || 'Date TBA')}${mt.venue ? ' · ' + esc(mt.venue) : ''}${mt.result ? ' · ' + esc(mt.result) : ''}</span>
              </div>
              <span class="rdmActivityTag">${esc(classifyResult(mt) ? 'Done' : 'Fixture')}</span>
            </div>
          `).join('') : '<p class="muted" style="margin:0;">No fixtures scheduled on this date.</p>'}
        </div>
      </div>
    `;
  }

  function renderPostersPane() {
    const motmMatches = matches().filter(m => String(m.potm || '').trim()).slice(0, 4);
    const champHonours = honours().slice(0, 4);
    return `
      <div class="rdmLeaderGrid">
        <div class="rdmLeaderCard">
          <h4>Man of the Match Posters</h4>
          ${motmMatches.length ? motmMatches.map((m, i) => `
            <div class="rdmLeaderRow">
              <div style="min-width:0;">
                <strong style="display:block;">${esc(m.potm)}</strong>
                <span style="font-size:0.75rem;color:var(--muted);">vs ${esc(m.opponent || 'Opponent')}</span>
              </div>
              <button type="button" class="tinyBtn" data-rdm-motm-poster="${i}">Share</button>
            </div>
          `).join('') : '<p class="muted" style="font-size:0.82rem;margin:0;">Assign a Player of the Match in any match to unlock instant MOTM posters.</p>'}
        </div>
        <div class="rdmLeaderCard">
          <h4>Tournament Champion Posters</h4>
          ${champHonours.length ? champHonours.map((h, i) => `
            <div class="rdmLeaderRow">
              <div style="min-width:0;">
                <strong style="display:block;">${esc(h.title || h.tournament || 'Championship')}</strong>
                <span style="font-size:0.75rem;color:var(--muted);">${esc(h.year || '')}${h.detail ? ' · ' + esc(h.detail) : ''}</span>
              </div>
              <button type="button" class="tinyBtn" data-rdm-champ-poster="${i}">Share</button>
            </div>
          `).join('') : '<p class="muted" style="font-size:0.82rem;margin:0;">Add team honours or trophies to generate instant Champion posters.</p>'}
        </div>
      </div>
    `;
  }

  function renderLeaderboardsPane() {
    const squad = players();
    const stList = statsList();
    const allM = matches();
    const rows = squad.map(p => {
      const s = stList.find(x => String(x.playerId || x._docId || '').toUpperCase() === String(p.id || '').toUpperCase()) || {};
      const runs = Number(s.runs || 0);
      const balls = Number(s.balls || s.ballsFaced || 0);
      const wkts = Number(s.wickets || 0);
      const sixes = Number(s.sixes || 0);
      const runsConc = Number(s.runsConceded || 0);
      const overs = Number(s.overs || 0);
      const sr = balls > 0 ? (runs * 100) / balls : 0;
      const econ = overs > 0 ? runsConc / overs : 0;
      const pUp = String(p.name || '').trim().toUpperCase();
      const motm = allM.filter(m => String(m.potm || '').trim().toUpperCase() === pUp || String(m.potm || '').trim().toUpperCase() === String(p.id || '').toUpperCase()).length;
      return { name: p.name, runs, wkts, sixes, sr, econ, motm };
    });

    const board = (title, items, fmt) => `
      <div class="rdmLeaderCard">
        <h4>${esc(title)}</h4>
        ${items.length ? items.map((r, i) => `<div class="rdmLeaderRow"><span>${i + 1}. ${esc(r.name)}</span><strong>${esc(fmt(r))}</strong></div>`).join('') : '<p class="muted" style="font-size:0.82rem;margin:0;">Stats updating soon</p>'}
      </div>
    `;

    return `
      <div class="rdmLeaderGrid">
        ${board('Orange Cap · Top Runs', rows.filter(r => r.runs > 0).sort((a, b) => b.runs - a.runs).slice(0, 5), r => `${r.runs} R`)}
        ${board('Purple Cap · Top Wickets', rows.filter(r => r.wkts > 0).sort((a, b) => b.wkts - a.wkts).slice(0, 5), r => `${r.wkts} W`)}
        ${board('Power Hitters · Most Sixes', rows.filter(r => r.sixes > 0).sort((a, b) => b.sixes - a.sixes).slice(0, 5), r => `${r.sixes} × 6`)}
        ${board('MOTM Leaders', rows.filter(r => r.motm > 0).sort((a, b) => b.motm - a.motm).slice(0, 5), r => `${r.motm} ★`)}
        ${board('Best Strike Rate', rows.filter(r => r.sr > 0).sort((a, b) => b.sr - a.sr).slice(0, 5), r => r.sr.toFixed(1))}
        ${board('Best Economy', rows.filter(r => r.econ > 0).sort((a, b) => a.econ - b.econ).slice(0, 5), r => r.econ.toFixed(2))}
      </div>
    `;
  }

  function renderHeadToHeadPane() {
    const map = new Map();
    matches().forEach(m => {
      const opp = String(m.opponent || '').trim();
      if (!opp) return;
      const key = opp.toUpperCase();
      if (!map.has(key)) map.set(key, { opp, p: 0, w: 0, l: 0, t: 0, high: 0, form: [] });
      const rec = map.get(key);
      const res = classifyResult(m);
      const our = parseScore(m.ourScore);
      rec.p++;
      if (res === 'W') rec.w++;
      else if (res === 'L') rec.l++;
      else if (res === 'T') rec.t++;
      if (our && our.runs > rec.high) rec.high = our.runs;
      if (res && rec.form.length < 5) rec.form.push(res);
    });
    const rows = Array.from(map.values()).sort((a, b) => b.p - a.p);
    if (!rows.length) return '<p class="muted">No opponent records yet.</p>';
    return `
      <div class="rdmTableWrap">
        <table class="rdmDataTable">
          <thead>
            <tr>
              <th>Opponent</th>
              <th class="num">P</th>
              <th class="num">W</th>
              <th class="num">L</th>
              <th class="num">Win %</th>
              <th class="num">High</th>
              <th>Form</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => {
              const dec = r.w + r.l + r.t;
              const pct = dec > 0 ? Math.round((r.w / dec) * 100) : 0;
              return `<tr>
                <td><strong>${esc(r.opp)}</strong></td>
                <td class="num">${r.p}</td>
                <td class="num">${r.w}</td>
                <td class="num">${r.l}</td>
                <td class="num">${pct}%</td>
                <td class="num">${r.high || '—'}</td>
                <td><span class="rdmFormStrip">${r.form.map(f => `<span class="rdmFormDot ${f.toLowerCase()}">${f}</span>`).join('') || '—'}</span></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderPointsTablePane() {
    const allM = matches();
    const map = new Map();
    const ensure = name => {
      const k = name.toUpperCase();
      if (!map.has(k)) map.set(k, { name, p: 0, w: 0, l: 0, t: 0, pts: 0, rf: 0, ra: 0 });
      return map.get(k);
    };
    allM.forEach(m => {
      const res = classifyResult(m);
      if (!res) return;
      const opp = String(m.opponent || 'Opponent').trim();
      const rdm = ensure('Rehan Dominators');
      const rival = ensure(opp);
      const our = parseScore(m.ourScore);
      const their = parseScore(m.oppScore);
      rdm.p++; rival.p++;
      if (our) { rdm.rf += our.runs; rival.ra += our.runs; }
      if (their) { rdm.ra += their.runs; rival.rf += their.runs; }
      if (res === 'W') { rdm.w++; rdm.pts += 2; rival.l++; }
      else if (res === 'L') { rdm.l++; rival.w++; rival.pts += 2; }
      else { rdm.t++; rival.t++; rdm.pts += 1; rival.pts += 1; }
    });
    const rows = Array.from(map.values()).sort((a, b) => b.pts - a.pts || (b.rf - b.ra) - (a.rf - a.ra));
    if (!rows.length) return '<p class="muted">Completed match results will automatically build the points table here.</p>';
    return `
      <div class="rdmTableWrap">
        <table class="rdmDataTable">
          <thead>
            <tr>
              <th>#</th>
              <th>Team</th>
              <th class="num">P</th>
              <th class="num">W</th>
              <th class="num">L</th>
              <th class="num">T</th>
              <th class="num">Diff</th>
              <th class="num">PTS</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((r, i) => {
              const diff = r.rf - r.ra;
              return `<tr>
                <td>${i + 1}</td>
                <td><strong>${esc(r.name)}</strong></td>
                <td class="num">${r.p}</td>
                <td class="num">${r.w}</td>
                <td class="num">${r.l}</td>
                <td class="num">${r.t}</td>
                <td class="num">${diff >= 0 ? '+' : ''}${diff}</td>
                <td class="num"><strong>${r.pts}</strong></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  async function shareCanvasPoster({ kicker, title, subtitle, highlight, footer, fileName }) {
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 1350;
    const ctx = c.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
    bg.addColorStop(0, '#090D16');
    bg.addColorStop(0.55, '#1B0E17');
    bg.addColorStop(1, '#4A0D18');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1350);

    // Subtle gold frame
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
    ctx.lineWidth = 6;
    ctx.strokeRect(44, 44, 992, 1262);

    // Crest
    await new Promise(resolve => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        ctx.drawImage(img, 390, 104, 300, 300);
        resolve();
      };
      img.onerror = resolve;
      img.src = 'assets/rdm-logo.png?v=38000';
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FBBF24';
    ctx.font = '700 30px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(String(kicker || '').toUpperCase(), 540, 470);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 66px "Outfit", "Plus Jakarta Sans", sans-serif';
    const words = String(title || '').split(' ');
    let line = '', y = 570;
    words.forEach(w => {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > 860 && line) {
        ctx.fillText(line, 540, y);
        line = w;
        y += 78;
      } else {
        line = test;
      }
    });
    if (line) ctx.fillText(line, 540, y);

    ctx.fillStyle = '#FCA5A5';
    ctx.font = '700 34px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(String(subtitle || ''), 540, y + 76);

    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect(140, y + 128, 800, 150);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.strokeRect(140, y + 128, 800, 150);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 36px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(String(highlight || ''), 540, y + 216);

    // QR
    try {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(468, 1020, 144, 144);
      window.rdmQr?.drawQrOnCanvas?.(ctx, 'https://rehandominatorsmahuawan.github.io/', 478, 1030, 124, { fg: '#0F172A', bg: '#FFFFFF', quietModules: 2 });
    } catch (_) {}

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(String(footer || 'REHAN DOMINATORS MAHUAWAN'), 540, 1218);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Mahuawan, Gopalganj, Bihar · One Team · One Dream', 540, 1258);

    const blob = await new Promise(res => { try { c.toBlob(res, 'image/png'); } catch { res(null); } });
    if (blob && typeof File === 'function' && navigator.share && navigator.canShare) {
      try {
        const f = new File([blob], fileName, { type: 'image/png' });
        if (navigator.canShare({ files: [f] })) {
          await navigator.share({ files: [f], title, text: `${title} — Rehan Dominators Mahuawan` });
          window.toast?.('Poster ready to share');
          return;
        }
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    const url = blob ? URL.createObjectURL(blob) : c.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (blob) setTimeout(() => URL.revokeObjectURL(url), 5000);
    window.toast?.('Poster downloaded');
  }

  function renderMatchSuite() {
    const sec = document.getElementById('matches');
    if (!sec) return;
    let host = document.getElementById('rdmMatchdaySuite');
    if (!host) {
      host = document.createElement('section');
      host.id = 'rdmMatchdaySuite';
      host.className = 'rdmSuiteSection';
      sec.appendChild(host);
    }
    const body =
      SUITE_STATE.matchTab === 'commentary' ? renderCommentaryPane() :
      SUITE_STATE.matchTab === 'poll' ? renderAvailabilityPollPane() :
      SUITE_STATE.matchTab === 'calendar' ? renderCalendarPane() :
      renderPostersPane();

    host.innerHTML = `
      <div class="rdmSuiteHead">
        <div>
          <span class="rdmSuiteKicker">Matchday Hub</span>
          <h3>Live Commentary, Poll, Calendar &amp; Posters</h3>
          <p>Real-time team updates synced straight from live match scoring and squad records.</p>
        </div>
      </div>
      <div class="rdmSuiteTabs" role="tablist">
        ${[
          ['commentary', 'Ball-by-Ball Commentary'],
          ['poll', 'Availability Poll'],
          ['calendar', 'Schedule Calendar'],
          ['posters', 'MOTM & Champion Posters']
        ].map(([k, l]) => `<button type="button" class="rdmSuiteTab ${SUITE_STATE.matchTab === k ? 'active' : ''}" data-rdm-match-tab="${k}">${l}</button>`).join('')}
      </div>
      <div>${body}</div>
    `;
  }

  function renderRecordsSuite() {
    const sec = document.getElementById('records');
    if (!sec) return;
    let host = document.getElementById('rdmRecordsSuite');
    if (!host) {
      host = document.createElement('section');
      host.id = 'rdmRecordsSuite';
      host.className = 'rdmSuiteSection';
      sec.appendChild(host);
    }
    const body =
      SUITE_STATE.recordsTab === 'leaderboards' ? renderLeaderboardsPane() :
      SUITE_STATE.recordsTab === 'h2h' ? renderHeadToHeadPane() :
      renderPointsTablePane();

    host.innerHTML = `
      <div class="rdmSuiteHead">
        <div>
          <span class="rdmSuiteKicker">Season Analytics</span>
          <h3>Leaderboards, Head-to-Head &amp; Points Table</h3>
          <p>Live orange/purple caps, opponent rivalries, and auto-calculated standings.</p>
        </div>
      </div>
      <div class="rdmSuiteTabs" role="tablist">
        ${[
          ['leaderboards', 'Season Leaderboards'],
          ['h2h', 'Head-to-Head'],
          ['points', 'Points Table']
        ].map(([k, l]) => `<button type="button" class="rdmSuiteTab ${SUITE_STATE.recordsTab === k ? 'active' : ''}" data-rdm-rec-tab="${k}">${l}</button>`).join('')}
      </div>
      <div>${body}</div>
    `;
  }

  function renderAll() {
    renderMatchSuite();
    renderRecordsSuite();
  }

  document.addEventListener('click', e => {
    const mTab = e.target.closest('[data-rdm-match-tab]');
    if (mTab) { SUITE_STATE.matchTab = mTab.dataset.rdmMatchTab; renderMatchSuite(); return; }

    const cFlt = e.target.closest('[data-rdm-comm-filter]');
    if (cFlt) { SUITE_STATE.commFilter = cFlt.dataset.rdmCommFilter; renderMatchSuite(); return; }

    const rTab = e.target.closest('[data-rdm-rec-tab]');
    if (rTab) { SUITE_STATE.recordsTab = rTab.dataset.rdmRecTab; renderRecordsSuite(); return; }

    const calNav = e.target.closest('[data-rdm-cal-nav]');
    if (calNav) {
      SUITE_STATE.calMonth += Number(calNav.dataset.rdmCalNav || 0);
      if (SUITE_STATE.calMonth < 0) { SUITE_STATE.calMonth = 11; SUITE_STATE.calYear--; }
      if (SUITE_STATE.calMonth > 11) { SUITE_STATE.calMonth = 0; SUITE_STATE.calYear++; }
      renderMatchSuite();
      return;
    }

    const calDay = e.target.closest('[data-rdm-cal-day]');
    if (calDay) {
      const iso = calDay.dataset.rdmCalDay;
      SUITE_STATE.calSelected = SUITE_STATE.calSelected === iso ? '' : iso;
      renderMatchSuite();
      return;
    }

    const remindBtn = e.target.closest('[data-rdm-browser-remind]');
    if (remindBtn) {
      const [opp, cnt] = String(remindBtn.dataset.rdmBrowserRemind || '').split('|');
      const msg = `${cnt} player(s) still pending availability for vs ${opp}.`;
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('RDM Availability Reminder', { body: msg, icon: 'pwa-192x192.png' });
      } else if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(res => {
          if (res === 'granted') new Notification('RDM Availability Reminder', { body: msg, icon: 'pwa-192x192.png' });
          else window.toast?.(msg);
        });
      } else {
        window.toast?.(msg);
      }
      return;
    }

    const motmBtn = e.target.closest('[data-rdm-motm-poster]');
    if (motmBtn) {
      const list = matches().filter(m => String(m.potm || '').trim());
      const m = list[Number(motmBtn.dataset.rdmMotmPoster)];
      if (m) {
        shareCanvasPoster({
          kicker: 'Player of the Match',
          title: m.potm,
          subtitle: `RDM vs ${m.opponent || 'Opponent'}`,
          highlight: m.result || `${m.ourScore || '—'} vs ${m.oppScore || '—'}`,
          footer: 'REHAN DOMINATORS MAHUAWAN · MOTM',
          fileName: `RDM-MOTM-${String(m.potm).replace(/[^a-zA-Z0-9]+/g, '-')}.png`
        });
      }
      return;
    }

    const champBtn = e.target.closest('[data-rdm-champ-poster]');
    if (champBtn) {
      const h = honours()[Number(champBtn.dataset.rdmChampPoster)];
      if (h) {
        shareCanvasPoster({
          kicker: 'Champions · Official Honour',
          title: h.title || h.tournament || 'Championship Victory',
          subtitle: `Season ${h.year || new Date().getFullYear()}`,
          highlight: h.detail || 'Trophy Winners — Mahuawan',
          footer: 'REHAN DOMINATORS MAHUAWAN · CHAMPIONS',
          fileName: `RDM-Champion-${String(h.year || 'Poster').replace(/[^a-zA-Z0-9]+/g, '-')}.png`
        });
      }
    }
  });

  window.rdmRenderMatchdaySuite = renderAll;
  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    [600, 1800, 3500].forEach(t => setTimeout(renderAll, t));
  });
  const oldRender = window.render;
  if (typeof oldRender === 'function') {
    window.render = function () {
      const r = oldRender.apply(this, arguments);
      queueMicrotask(renderAll);
      return r;
    };
  }
})();

/* ==========================================================================
   RDM PRO BROADCAST & EDITORIAL REDESIGN (rdm-pro-redesign.js)
   Flagship cricket team experience: live Team Intelligence & Form Radar,
   Squad Composition Breakdown, Batting/Bowling/Impact Leader Spotlights,
   Museum Trophy Pedestals, Editorial Lookbook, Era Timeline, Command Strip,
   pointer-tracking glass lighting, and smooth scroll choreography.
   ========================================================================== */
(function () {
  'use strict';

  const isPortalView = () => {
    const p = (document.documentElement.dataset.rdmPortal || '').toLowerCase();
    return p === 'admin' || p === 'player';
  };

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const num = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };

  const getStore = () => (typeof D !== 'undefined' && D ? D : null);

  function htmlToEl(markup) {
    const t = document.createElement('template');
    t.innerHTML = markup.trim();
    return t.content.firstChild;
  }

  function showToast(msg) {
    if (typeof window.toast === 'function') window.toast(msg);
  }

  function computeData() {
    const store = getStore();
    const players = Array.isArray(store?.players) ? store.players : [];
    const stats = Array.isArray(store?.stats) ? store.stats : [];
    const matches = Array.isArray(store?.matches) ? store.matches : [];
    const honours = Array.isArray(store?.honours) ? store.honours : [];

    const byId = new Map();
    players.forEach((p) => {
      byId.set(p.id, {
        player: p,
        matches: 0,
        runs: 0,
        wickets: 0,
        highScore: 0,
        bestBowling: '',
        fours: 0,
        sixes: 0
      });
    });

    stats.forEach((s) => {
      const entry = byId.get(s.playerId);
      if (!entry) return;
      entry.matches += num(s.matches);
      entry.runs += num(s.runs);
      entry.wickets += num(s.wickets);
      entry.highScore = Math.max(entry.highScore, num(s.highScore));
      entry.fours += num(s.fours);
      entry.sixes += num(s.sixes);
      if (s.bestBowling) entry.bestBowling = String(s.bestBowling);
    });

    const aggList = Array.from(byId.values());

    const roles = { BATSMAN: 0, 'ALL-ROUNDER': 0, BOWLER: 0, 'WICKET-KEEPER': 0 };
    players.forEach((p) => {
      const r = String(p.role || '').toUpperCase();
      if (r.includes('KEEP') || r.includes('WK')) roles['WICKET-KEEPER']++;
      else if (r.includes('ALL')) roles['ALL-ROUNDER']++;
      else if (r.includes('BOWL')) roles.BOWLER++;
      else roles.BATSMAN++;
    });

    const completed = matches.filter((m) => {
      const st = String(m.matchStatus || m.status || '').toUpperCase();
      if (/CANCEL/.test(st)) return false;
      return /COMPLET|DONE|FINISH/.test(st) || !!(m.result || m.ourScore || m.oppScore);
    });

    let wins = 0;
    let losses = 0;
    let ties = 0;
    const recentForm = [];
    completed.forEach((m) => {
      const blob = [m.result, m.margin, m.note].filter(Boolean).join(' ').toUpperCase();
      let code = 'D';
      if (/\bRDM\s*WON\b|\bWON\b/.test(blob) && !/\bLOST\b/.test(blob)) { wins++; code = 'W'; }
      else if (/\bLOST\b|\bDEFEAT/.test(blob)) { losses++; code = 'L'; }
      else if (/\bTIE|DRAW|NO RESULT/.test(blob)) { ties++; code = 'T'; }
      if (recentForm.length < 6) {
        recentForm.push({ code, opp: m.opponent || 'Opponent', date: m.date || '' });
      }
    });

    const decided = wins + losses;
    const winRate = decided > 0 ? Math.round((wins / decided) * 100) : 0;

    const byRuns = [...aggList].sort((a, b) => (b.runs - a.runs) || (b.highScore - a.highScore) || (b.matches - a.matches));
    const byWkts = [...aggList].sort((a, b) => (b.wickets - a.wickets) || (b.matches - a.matches));
    const byImpact = [...aggList].sort((a, b) => {
      const sa = a.runs + a.wickets * 22 + a.matches * 5;
      const sb = b.runs + b.wickets * 22 + b.matches * 5;
      return (sb - sa) || (b.matches - a.matches);
    });

    const totalRuns = aggList.reduce((sum, x) => sum + x.runs, 0);
    const totalWkts = aggList.reduce((sum, x) => sum + x.wickets, 0);
    const totalBoundaries = aggList.reduce((sum, x) => sum + x.fours + x.sixes, 0);

    return {
      players,
      honours,
      matches,
      completedCount: completed.length,
      wins,
      losses,
      ties,
      winRate,
      recentForm,
      roles,
      totalRuns,
      totalWkts,
      totalBoundaries,
      topBatter: byRuns[0] || null,
      topBowler: byWkts[0] || null,
      topImpact: byImpact[0] || null
    };
  }

  function formatAvatar(p) {
    return esc(p?.photo || p?.image || 'assets/rdm-logo.png?v=38001');
  }

  function buildSpotlightCard(label, statValue, statUnit, entry, toneClass) {
    const p = entry?.player;
    if (!p) {
      return `<article class="rdmProSpotlightCard ${toneClass} rdmGlowTrack" role="button" tabindex="0" data-go="squad">
        <div class="rdmProSpotTop">
          <span class="rdmProSpotLabel">${esc(label)}</span>
          <span class="rdmProSpotId">Squad</span>
        </div>
        <div class="rdmProSpotBody">
          <img class="rdmProSpotAvatar" src="assets/rdm-logo.png?v=38001" alt="RDM Emblem" referrerPolicy="no-referrer">
          <div class="rdmProSpotMeta">
            <strong>View Squad</strong>
            <span>Tap to inspect player profiles</span>
          </div>
        </div>
        <div class="rdmProSpotFoot">
          <b>${esc(statValue)}</b>
          <small>${esc(statUnit)}</small>
        </div>
      </article>`;
    }
    const sub = [p.role || 'Player', entry.matches > 0 ? `${entry.matches} Matches` : 'Active Squad'].join(' · ');
    return `<article class="rdmProSpotlightCard ${toneClass} rdmGlowTrack" role="button" tabindex="0" data-open-player="${esc(p.id)}">
      <div class="rdmProSpotTop">
        <span class="rdmProSpotLabel">${esc(label)}</span>
        <span class="rdmProSpotId">${esc(p.id || '')}</span>
      </div>
      <div class="rdmProSpotBody">
        <img class="rdmProSpotAvatar" src="${formatAvatar(p)}" alt="${esc(p.name || 'Player')}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='assets/rdm-logo.png?v=38001'">
        <div class="rdmProSpotMeta">
          <strong>${esc(p.name || 'Player')}</strong>
          <span>${esc(sub)}</span>
        </div>
      </div>
      <div class="rdmProSpotFoot">
        <b>${esc(statValue)}</b>
        <small>${esc(statUnit)}</small>
      </div>
    </article>`;
  }

  function buildIntelSectionMarkup(data) {
    const squadTotal = Math.max(1, data.players.length || 17);
    const r = data.roles;
    const roleRows = [
      { key: 'BATSMAN', label: 'Batsmen', count: r.BATSMAN, cls: 'is-bat' },
      { key: 'ALL-ROUNDER', label: 'All-Rounders', count: r['ALL-ROUNDER'], cls: 'is-all' },
      { key: 'BOWLER', label: 'Bowlers', count: r.BOWLER, cls: 'is-bowl' },
      { key: 'WICKET-KEEPER', label: 'Keepers', count: r['WICKET-KEEPER'], cls: 'is-wk' }
    ];

    const circ = 2 * Math.PI * 38;
    const dashOffset = circ * (1 - (data.completedCount > 0 ? data.winRate / 100 : 0));
    const displayRate = data.completedCount > 0 ? `${data.winRate}%` : '—';
    const recordSummary = data.completedCount > 0
      ? `${data.wins}W · ${data.losses}L${data.ties ? ` · ${data.ties}T` : ''}`
      : `${data.matches.length} Scheduled`;

    const formMarkup = data.recentForm.length
      ? data.recentForm.map((f) => `<span class="rdmFormChip is-${f.code}" title="vs ${esc(f.opp)}${f.date ? ' · ' + esc(f.date) : ''}">${esc(f.code)}</span>`).join('')
      : `<span class="rdmFormEmpty">Results appear automatically after completed matches</span>`;

    const batVal = data.topBatter && data.topBatter.runs > 0 ? String(data.topBatter.runs) : '—';
    const batUnit = data.topBatter && data.topBatter.highScore > 0 ? `Runs · HS ${data.topBatter.highScore}` : 'Runs · Career Tally';
    const bowlVal = data.topBowler && data.topBowler.wickets > 0 ? String(data.topBowler.wickets) : '—';
    const bowlUnit = data.topBowler && data.topBowler.bestBowling ? `Wkts · Best ${data.topBowler.bestBowling}` : 'Wickets · Career Tally';
    const impMatches = data.topImpact && data.topImpact.matches > 0 ? String(data.topImpact.matches) : String(data.players.length || 17);
    const impUnit = data.topImpact && data.topImpact.matches > 0
      ? `Matches · ${data.topImpact.runs}R / ${data.topImpact.wickets}W`
      : 'Squad Depth · Est. 2024';

    return `
      <div class="homeDeskHeader">
        <div>
          <span class="sectionKicker">Team Intelligence</span>
          <h2>Season Form, Role Depth &amp; Leaders</h2>
        </div>
        <button type="button" class="tinyBtn" data-go="records">Full Records ›</button>
      </div>

      <div class="rdmProIntelGrid">
        <article class="rdmProFormCard rdmGlowTrack">
          <div class="rdmProFormHead">
            <span class="rdmProCardKicker" style="display:inline-flex;align-items:center;gap:8px;"><span aria-hidden="true" style="width:26px;height:26px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(135deg,#2563EB,#4F46E5);box-shadow:0 5px 12px -4px rgba(37,99,235,0.52);flex-shrink:0;"><svg viewBox="0 0 24 24" width="14" height="14" fill="none"><rect x="3.5" y="12" width="4.2" height="8.5" rx="1.4" fill="currentColor" fill-opacity="0.78"/><rect x="9.9" y="5" width="4.2" height="15.5" rx="1.4" fill="currentColor"/><rect x="16.3" y="9" width="4.2" height="11.5" rx="1.4" fill="currentColor" fill-opacity="0.88"/></svg></span><span>Match Record</span></span>
            <span class="rdmProCardMeta">${esc(recordSummary)}</span>
          </div>
          <div class="rdmProFormMain">
            <div class="rdmWinRingWrap" aria-label="Win rate ${esc(displayRate)}">
              <svg class="rdmWinRing" viewBox="0 0 92 92" width="92" height="92">
                <circle class="rdmWinRingTrack" cx="46" cy="46" r="38" fill="none" stroke-width="7"/>
                <circle class="rdmWinRingFill" cx="46" cy="46" r="38" fill="none" stroke-width="7" stroke-linecap="round"
                  stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}" transform="rotate(-90 46 46)"/>
              </svg>
              <div class="rdmWinRingLabel">
                <strong>${esc(displayRate)}</strong>
                <span>Win Rate</span>
              </div>
            </div>
            <div class="rdmProFormStats">
              <div><span>Logged Runs</span><strong>${data.totalRuns > 0 ? data.totalRuns : '—'}</strong></div>
              <div><span>Total Wickets</span><strong>${data.totalWkts > 0 ? data.totalWkts : '—'}</strong></div>
              <div><span>Boundaries</span><strong>${data.totalBoundaries > 0 ? data.totalBoundaries : '—'}</strong></div>
              <div><span>Matches</span><strong>${data.completedCount > 0 ? data.completedCount : data.matches.length}</strong></div>
            </div>
          </div>
          <div class="rdmProFormBar">
            <span class="rdmProFormLabel">Recent Form</span>
            <div class="rdmFormChipRow">${formMarkup}</div>
          </div>
        </article>

        <article class="rdmProRolesCard rdmGlowTrack">
          <div class="rdmProFormHead">
            <span class="rdmProCardKicker" style="display:inline-flex;align-items:center;gap:8px;"><span aria-hidden="true" style="width:26px;height:26px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(135deg,#7C3AED,#DB2777);box-shadow:0 5px 12px -4px rgba(124,58,237,0.52);flex-shrink:0;"><svg viewBox="0 0 24 24" width="14" height="14" fill="none"><path d="M12 2.5 4.5 5.8v5.6c0 4.6 3.2 8.7 7.5 10 4.3-1.3 7.5-5.4 7.5-10V5.8L12 2.5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><path d="m8.8 12 2.1 2.2 4.3-4.6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>Squad Balance</span></span>
            <span class="rdmProCardMeta">${data.players.length || 17} Registered Players</span>
          </div>
          <div class="rdmRoleStack" aria-hidden="true">
            ${roleRows.map((x) => {
              const pct = data.players.length ? Math.max(x.count > 0 ? 6 : 0, (x.count / squadTotal) * 100) : 25;
              return `<span class="rdmRoleSeg ${x.cls}" style="width:${pct.toFixed(1)}%"></span>`;
            }).join('')}
          </div>
          <div class="rdmRoleLegend">
            ${roleRows.map((x) => `
              <button type="button" class="rdmRoleItem" data-filter-role="${x.key}">
                <span class="rdmRoleDot ${x.cls}" aria-hidden="true"></span>
                <span class="rdmRoleName">${x.label}</span>
                <strong>${data.players.length ? x.count : '—'}</strong>
              </button>
            `).join('')}
          </div>
          <button type="button" class="miniMatchLink" data-go="lineup">Open Matchday Playing XI ›</button>
        </article>
      </div>

      <div class="rdmProSpotlightRow">
        ${(() => {
          const cards = [];
          const seen = new Set();
          const candidates = [
            { label: 'Batting Leader', val: batVal, unit: batUnit, entry: data.topBatter, cls: 'is-bat', hasStat: (data.topBatter?.runs || 0) > 0 },
            { label: 'Bowling Leader', val: bowlVal, unit: bowlUnit, entry: data.topBowler, cls: 'is-bowl', hasStat: (data.topBowler?.wickets || 0) > 0 },
            { label: 'Core Impact', val: impMatches, unit: impUnit, entry: data.topImpact, cls: 'is-impact', hasStat: (data.topImpact?.matches || 0) > 0 }
          ];
          const anyStats = candidates.some((c) => c.hasStat);
          candidates.forEach((c) => {
            const pid = c.entry?.player?.id || '';
            if (!anyStats) {
              if (c.cls !== 'is-impact') return;
              cards.push(buildSpotlightCard('Team Captain · Lead', impMatches, 'Squad Depth · Est. 2024', c.entry, c.cls));
              return;
            }
            if (pid && seen.has(pid) && !c.hasStat) return;
            if (pid) seen.add(pid);
            cards.push(buildSpotlightCard(c.label, c.val, c.unit, c.entry, c.cls));
          });
          return cards.join('');
        })()}
      </div>
    `;
  }

  function buildTrophyStageMarkup(data) {
    const trophies = [
      { year: '2024', title: 'Mahuawan Premier League', sub: 'Championship Winners', img: 'assets/trophy-2024.png' },
      { year: '2025', title: 'Back-to-Back MPL Title', sub: 'Defending Champions', img: 'assets/trophy-2025.png' },
      { year: '2026', title: 'Season Honours Campaign', sub: 'Active Title Pursuit', img: 'assets/trophy-2026.png' }
    ];

    data.honours.slice(0, 3).forEach((h, i) => {
      if (!trophies[i]) return;
      if (h.year) trophies[i].year = String(h.year);
      if (h.title) trophies[i].title = String(h.title);
      if (h.sub || h.detail) trophies[i].sub = String(h.sub || h.detail);
    });

    return `
      <div class="homeDeskHeader rdmTrophyHead">
        <div>
          <span class="sectionKicker">Silverware</span>
          <h2>Trophy Cabinet</h2>
        </div>
      </div>
      <div class="rdmTrophyShelfWrap">
        <div class="rdmTrophyPedestalGrid">
          ${trophies.map((t, idx) => {
            const isWin = /win|champ/i.test(String(t.title || ''));
            return `
            <article class="rdmTrophyPedestal ${idx === 1 ? 'is-featured' : ''} ${isWin ? 'is-winner' : 'is-runner'}" role="button" tabindex="0" data-go="honours">
              <span class="rdmTrophyYear">${esc(t.year)}</span>
              <div class="rdmTrophyImgStage">
                <img src="${esc(t.img)}" alt="${esc(t.year + ' ' + t.title)}" loading="lazy" decoding="async" referrerPolicy="no-referrer" onerror="this.style.opacity='0.2'">
              </div>
              <div class="rdmTrophyCopy">
                <strong>${esc(t.title)}</strong>
                <span>${esc(t.sub)}</span>
              </div>
            </article>`;
          }).join('')}
        </div>
        <div class="rdmTrophyShelfBar" aria-hidden="true"></div>
      </div>
      <div class="rdmCardBottomAction">
        <button type="button" class="tinyBtn" data-go="honours">All Honours ›</button>
      </div>
    `;
  }

  function buildEraTimeline() {
    const curYear = new Date().getFullYear();
    const curYy = String(curYear).slice(-2);
    const activeNode = curYear > 2026 ? `
        <div class="rdmEraNode">
          <span class="rdmEraYear">2026</span>
          <strong>Silver Finalist Era</strong>
          <small>Reached championship final &amp; launched digital pro platform with silent-sync APK.</small>
        </div>
        <div class="rdmEraNode is-active">
          <span class="rdmEraYear">${curYear}</span>
          <strong>Season 2024–${curYy} Live</strong>
          <small>Active campaign, live analytics, upgraded posters, tools &amp; full team hub.</small>
        </div>
    ` : `
        <div class="rdmEraNode is-active">
          <span class="rdmEraYear">2026</span>
          <strong>Digital Pro Platform</strong>
          <small>Live match scoring, career analytics, player portals &amp; silent-sync Android APK.</small>
        </div>
    `;
    return `
      <div class="rdmEraTimeline" aria-label="Team journey timeline">
        <div class="rdmEraNode">
          <span class="rdmEraYear">2024</span>
          <strong>Foundation Era</strong>
          <small>Rehan Dominators Mahuawan formed in Gopalganj, Bihar &amp; captured first MPL title.</small>
        </div>
        <div class="rdmEraNode">
          <span class="rdmEraYear">2025</span>
          <strong>Back-to-Back Reign</strong>
          <small>Core 17-man squad defended the Mahuawan Premier League championship crown.</small>
        </div>
        ${activeNode}
      </div>
    `;
  }

  function mountSections() {
    const home = document.getElementById('home');
    if (!home) return;

    if (!document.getElementById('rdmProProgress')) {
      document.body.appendChild(htmlToEl('<div id="rdmProProgress" class="rdmProProgress" aria-hidden="true"></div>'));
    }

    document.getElementById('rdmProCommandStripWrap')?.remove();
    document.getElementById('rdmProLookbookSection')?.remove();

    const data = computeData();

    const sections = home.querySelectorAll(':scope > .homeSectionBlock');
    const matchdesk = sections[1] || sections[0];
    let intel = document.getElementById('rdmProIntelSection');
    if (!intel && matchdesk) {
      intel = document.createElement('section');
      intel.id = 'rdmProIntelSection';
      intel.className = 'homeSectionBlock rdmProIntelSection rdmReveal';
      intel.setAttribute('aria-label', 'Team Intelligence and Leaders');
      matchdesk.insertAdjacentElement('afterend', intel);
    }
    if (intel) intel.innerHTML = buildIntelSectionMarkup(data);

    const chronicle = home.querySelector('.clubChronicleBand');
    if (chronicle && !chronicle.querySelector('.rdmEraTimeline')) {
      const copy = chronicle.querySelector('.clubChronicleCopy');
      if (copy) copy.insertAdjacentHTML('beforeend', buildEraTimeline());
    }

    let trophySec = document.getElementById('rdmProTrophySection');
    if (!trophySec && chronicle) {
      trophySec = document.createElement('section');
      trophySec.id = 'rdmProTrophySection';
      trophySec.className = 'homeSectionBlock rdmProTrophySection rdmReveal';
      trophySec.setAttribute('aria-label', 'Trophy Cabinet');
      chronicle.insertAdjacentElement('beforebegin', trophySec);
    }
    if (trophySec) trophySec.innerHTML = buildTrophyStageMarkup(data);

    const hero = home.querySelector('.clubHero');
    if (hero) hero.classList.add('rdmGlowTrack');
    home.querySelectorAll('.leadCard').forEach((c) => c.classList.add('rdmGlowTrack'));
    document.querySelectorAll('.metricItem, .playerCard, .matchCard, .honourCard').forEach((c) => c.classList.add('rdmGlowTrack'));

    setupScrollReveals();
  }

  function refreshLiveBlocks() {
    if (isPortalView()) return;
    const data = computeData();
    const intel = document.getElementById('rdmProIntelSection');
    if (intel) intel.innerHTML = buildIntelSectionMarkup(data);
    const trophySec = document.getElementById('rdmProTrophySection');
    if (trophySec) trophySec.innerHTML = buildTrophyStageMarkup(data);
  }

  function handleActionClick(e) {
    const roleBtn = e.target.closest('[data-filter-role]');
    if (roleBtn) {
      const role = roleBtn.getAttribute('data-filter-role');
      if (typeof window.go === 'function') window.go('squad');
      setTimeout(() => {
        const targetBtn = document.querySelector(`.squadRoleBtn[data-role="${role}"]`);
        if (targetBtn) targetBtn.click();
      }, 60);
      return;
    }

    const playerCard = e.target.closest('[data-open-player]');
    if (playerCard) {
      const pid = playerCard.getAttribute('data-open-player');
      if (pid && typeof window.openPlayerProfile === 'function') {
        window.openPlayerProfile(pid);
      } else if (typeof window.go === 'function') {
        window.go('squad');
      }
      return;
    }

    const hrefCard = e.target.closest('[data-href]');
    if (hrefCard) {
      window.location.href = hrefCard.getAttribute('data-href');
      return;
    }

    const cmdBtn = e.target.closest('[data-rdm-cmd]');
    if (cmdBtn) {
      const cmd = cmdBtn.getAttribute('data-rdm-cmd');
      if (cmd === 'compare') {
        if (typeof window.openPlayerComparison === 'function') window.openPlayerComparison();
        else if (typeof window.go === 'function') window.go('squad');
      } else if (cmd === 'search') {
        if (typeof window.rdmOpenSpotlight === 'function') window.rdmOpenSpotlight();
        else document.getElementById('rdmHeaderSearchBtn')?.click();
      } else if (cmd === 'theme') {
        if (typeof window.rdmOpenThemeSheet === 'function') window.rdmOpenThemeSheet();
        else document.getElementById('topWebsiteThemeBtn')?.click();
      } else if (cmd === 'share') {
        const shareData = {
          title: 'Rehan Dominators Mahuawan',
          text: 'Official Rehan Dominators Mahuawan cricket team hub — squad, live scores, stats & honours.',
          url: window.location.origin + window.location.pathname
        };
        if (navigator.share) {
          navigator.share(shareData).catch(() => {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareData.url)
            .then(() => showToast('Team link copied to clipboard'))
            .catch(() => showToast('Link ready: ' + shareData.url));
        } else {
          showToast(shareData.url);
        }
      }
    }
  }

  function setupPointerLighting() {
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    let raf = 0;
    document.addEventListener('pointermove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const card = e.target.closest && e.target.closest('.rdmGlowTrack');
        if (!card) return;
        const r = card.getBoundingClientRect();
        const x = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
        const y = ((e.clientY - r.top) / Math.max(1, r.height)) * 100;
        card.style.setProperty('--mx', x.toFixed(1) + '%');
        card.style.setProperty('--my', y.toFixed(1) + '%');
      });
    }, { passive: true });
  }

  function setupScrollProgress() {
    const update = () => {
      const el = document.getElementById('rdmProProgress');
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${pct.toFixed(4)})`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  let revealObs = null;
  function setupScrollReveals() {
    const nodes = document.querySelectorAll('.rdmReveal:not(.is-in)');
    if (!nodes.length) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver !== 'function') {
      nodes.forEach((n) => n.classList.add('is-in'));
      return;
    }
    if (!revealObs) {
      revealObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    }
    nodes.forEach((n) => {
      const r = n.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.96) n.classList.add('is-in');
      else revealObs.observe(n);
    });
  }

  function init() {
    if (isPortalView()) return;
    mountSections();
    setupPointerLighting();
    setupScrollProgress();

    document.addEventListener('click', handleActionClick);
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest && e.target.closest('[data-open-player], [data-href], .rdmTrophyPedestal[data-go], .rdmLookbookCard[data-go], .rdmProSpotlightCard[data-go]');
      if (!card) return;
      e.preventDefault();
      card.click();
    });

    [900, 2200, 4500].forEach((ms) => setTimeout(refreshLiveBlocks, ms));
    window.addEventListener('rdm:data-updated', refreshLiveBlocks);

    const perfTarget = document.getElementById('homePerformanceHighlights');
    if (perfTarget && typeof MutationObserver === 'function') {
      let t = 0;
      new MutationObserver(() => {
        clearTimeout(t);
        t = setTimeout(refreshLiveBlocks, 180);
      }).observe(perfTarget, { childList: true });
    }

    window.rdmProRedesignRefresh = refreshLiveBlocks;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

import { sendSystemNotification } from './native-bridge.js';

const BASELINE_KEY = 'rdm-notify-baseline-v1';
const HISTORY_KEY = 'rdm-alerts-history-v1';
const PROMPT_SEEN_KEY = 'rdm-perm-prompted-v1';
const MAX_ALERTS = 40;

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function writeJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (_) {}
}

export function shouldAutoPromptPermissions() {
  try {
    return localStorage.getItem(PROMPT_SEEN_KEY) !== '1';
  } catch (_) {
    return false;
  }
}

export function markPermissionPromptSeen() {
  try {
    localStorage.setItem(PROMPT_SEEN_KEY, '1');
  } catch (_) {}
}

export function getAlertsHistory() {
  const list = readJson(HISTORY_KEY, []);
  return Array.isArray(list) ? list : [];
}

export function getUnreadAlertCount() {
  return getAlertsHistory().filter(a => !a.read).length;
}

export function markAllAlertsRead() {
  const next = getAlertsHistory().map(a => ({ ...a, read: true }));
  writeJson(HISTORY_KEY, next);
  window.dispatchEvent(new CustomEvent('rdm-alerts-updated'));
}

export function clearAlertsHistory() {
  writeJson(HISTORY_KEY, []);
  window.dispatchEvent(new CustomEvent('rdm-alerts-updated'));
}

function pushAlerts(items) {
  if (!items.length) return;
  const existing = getAlertsHistory();
  const merged = [...items, ...existing].slice(0, MAX_ALERTS);
  writeJson(HISTORY_KEY, merged);
  window.dispatchEvent(new CustomEvent('rdm-alerts-updated'));
}

function buildSnapshotMap(state) {
  const map = {};

  (state.matches || []).forEach(m => {
    const id = String(m._docId || m.id || '');
    if (!id) return;
    const status = String(m.matchStatus || m.status || m.result || '').trim();
    const score = [m.ourScore, m.oppScore].filter(Boolean).join(' vs ');
    map[`match:${id}`] = {
      sig: `${m.opponent || ''}|${status}|${score}|${m.date || ''}|${m.potm || ''}|${m.updatedMs || m.createdMs || ''}`,
      title: `Match Alert · vs ${m.opponent || 'Opponent'}`,
      body: m.result || score || `${m.date || 'Schedule updated'}${m.venueName ? ' · ' + m.venueName : ''}`,
      tag: 'matches',
      target: { screen: 'public', publicTab: 'matches' }
    };
  });

  (state.news || []).forEach(n => {
    const id = String(n._docId || n.id || n.title || '');
    if (!id) return;
    map[`news:${id}`] = {
      sig: `${n.title || ''}|${n.text || ''}|${n.pinned ? '1' : '0'}|${n.updatedMs || n.createdMs || ''}`,
      title: `Team News · ${n.title || 'New Notice'}`,
      body: n.text || 'Tap to read the latest team announcement.',
      tag: 'news',
      target: { screen: 'subpage', morePage: 'news' }
    };
  });

  (state.updates || []).forEach(u => {
    const id = String(u._docId || u.id || u.title || '');
    if (!id) return;
    map[`update:${id}`] = {
      sig: `${u.category || ''}|${u.title || ''}|${u.text || ''}|${u.date || ''}|${u.updatedMs || u.createdMs || ''}`,
      title: `${u.category || 'Official Update'} · ${u.title || 'RDM Notice'}`,
      body: u.text || 'Official club notice posted.',
      tag: 'updates',
      target: { screen: 'subpage', morePage: 'updates' }
    };
  });

  (state.honours || []).forEach(h => {
    const id = String(h._docId || h.id || h.title || '');
    if (!id) return;
    map[`honour:${id}`] = {
      sig: `${h.year || ''}|${h.title || ''}|${h.sub || ''}`,
      title: `Team Honour · ${h.title || 'Achievement'}`,
      body: `${h.year ? h.year + ' · ' : ''}${h.sub || 'New team honour added.'}`,
      tag: 'honours',
      target: { screen: 'subpage', morePage: 'honours' }
    };
  });

  (state.lineups || []).forEach(l => {
    const id = String(l._docId || l.id || l.title || '');
    if (!id) return;
    map[`xi:${id}`] = {
      sig: `${l.title || ''}|${l.match || ''}|${(l.players || []).join(',')}|${(l.subs || []).join(',')}`,
      title: `Playing XI · ${l.title || 'Lineup Announced'}`,
      body: l.match ? `Match: ${l.match}` : 'Official matchday squad announced.',
      tag: 'xi',
      target: { screen: 'subpage', morePage: 'xi' }
    };
  });

  (state.tournaments || []).forEach(t => {
    const id = String(t._docId || t.id || t.name || '');
    if (!id) return;
    map[`tourn:${id}`] = {
      sig: `${t.name || ''}|${t.status || ''}|${t.position || ''}|${t.wins || 0}-${t.losses || 0}`,
      title: `Tournament · ${t.name || 'Competition Update'}`,
      body: `${t.status || ''} ${t.position ? '· ' + t.position : ''}`.trim() || 'Tournament standing updated.',
      tag: 'tournaments',
      target: { screen: 'subpage', morePage: 'tournaments' }
    };
  });

  (state.gallery || []).forEach(g => {
    const id = String(g._docId || g.id || '');
    if (!id) return;
    map[`gallery:${id}`] = {
      sig: `${g.album || ''}|${g.caption || ''}`,
      title: 'Team Gallery · New Photo',
      body: g.caption || 'New photo added to the RDM gallery.',
      tag: 'gallery',
      target: { screen: 'public', publicTab: 'gallery' }
    };
  });

  (state.records || []).forEach(r => {
    const id = String(r._docId || r.id || '');
    if (!id) return;
    map[`record:${id}`] = {
      sig: `${r.title || ''}|${r.value || ''}|${r.player || ''}`,
      title: `Team Record · ${r.title || 'New Milestone'}`,
      body: `${r.value || ''}${r.player ? ' · ' + r.player : ''}`.trim() || 'Team record updated.',
      tag: 'records',
      target: { screen: 'subpage', morePage: 'records' }
    };
  });

  (state.players || []).forEach(p => {
    const id = String(p.id || p._docId || '');
    if (!id) return;
    map[`player:${id}`] = {
      sig: `${p.name || ''}|${p.role || ''}|${p.jersey || ''}`,
      title: `Squad Update · ${p.name || 'Player'}`,
      body: `${p.role || 'Squad member'}${p.jersey ? ' · Jersey #' + p.jersey : ''}`,
      tag: 'squad',
      target: { screen: 'playerDetail', detailPlayerId: p.id }
    };
  });

  return map;
}

export async function syncRealtimeNotifications(state) {
  if (!state || (!state.players?.length && !state.matches?.length && !state.news?.length)) return;

  const currentMap = buildSnapshotMap(state);
  const stored = readJson(BASELINE_KEY, null);

  if (!stored || !stored.initialized) {
    const nextSignatures = {};
    Object.keys(currentMap).forEach(k => { nextSignatures[k] = currentMap[k].sig; });
    writeJson(BASELINE_KEY, { initialized: true, signatures: nextSignatures, updatedAt: Date.now() });
    return;
  }

  const prevSigs = stored.signatures || {};
  const newAlerts = [];
  const now = Date.now();

  Object.entries(currentMap).forEach(([key, entry]) => {
    const prev = prevSigs[key];
    if (prev !== entry.sig) {
      const isCreate = prev === undefined;
      if (isCreate || !key.startsWith('player:')) {
        newAlerts.push({
          id: `${key}:${now}`,
          title: entry.title,
          body: entry.body,
          tag: entry.tag,
          target: entry.target,
          timeMs: now,
          read: false
        });
      }
    }
  });

  const nextSignatures = {};
  Object.keys(currentMap).forEach(k => { nextSignatures[k] = currentMap[k].sig; });
  writeJson(BASELINE_KEY, { initialized: true, signatures: nextSignatures, updatedAt: now });

  if (newAlerts.length) {
    pushAlerts(newAlerts);
    const dispatchList = newAlerts.slice(0, 3);
    for (let i = 0; i < dispatchList.length; i++) {
      const item = dispatchList[i];
      await sendSystemNotification({
        title: item.title,
        body: item.body,
        tag: item.tag,
        id: Math.floor((now % 100000) + i)
      });
    }
  }
}

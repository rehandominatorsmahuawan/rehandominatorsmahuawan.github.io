/* RDM V8.0.0 cloud backend: Real-time Firestore sync + Player Portal Password Gate + Admin/Public renders */
const RCOL = {
  players: 'TeamPlayers',
  matches: 'Matches',
  news: 'News',
  honours: 'Honours',
  gallery: 'Gallery',
  socials: 'Socials'
};
const DEFAULT_SOCIAL_URLS = {
  YOUTUBE: 'https://www.youtube.com/@rehan_dominators_mahuawan',
  TELEGRAM: 'https://t.me/rehandominatorsmahuawan',
  WHATSAPP: 'https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j'
};

let rdmRemoteReady = false;
let rdmLoading = false;
let rdmCropTarget = null;
let rdmTeamDocsCache = [];
let rdmProfileDocsCache = [];
let rdmRealtimeActive = false;
let rdmRealtimeTimer = null;

const RDM_BEST_MARKER_RE = /\s*\[\[RDM_BEST\]\]\s*/g;
const RDM_STATS_SYNCED_MARKER_RE = /\s*\[\[RDM_STATS_SYNCED\]\]\s*/g;
const RDM_ALLOWED_FIELDS = {
  TeamPlayers: ['id', 'name', 'role', 'detail', 'jersey', 'image', 'order', 'active', 'nick', 'bio', 'socials', 'pass', 'createdMs', 'updatedMs', 'updatedAt'],
  PlayerProfiles: ['playerId', 'name', 'role', 'detail', 'jersey', 'nick', 'bio', 'image', 'socials', 'updatedMs', 'updatedAt'],
  Matches: [
    'opponent', 'matchType', 'date', 'time', 'matchDate', 'matchTime',
    'dateTime', 'scheduledAt', 'startTime', 'overs', 'matchStatus', 'status',
    'tossWinner', 'tossDecision', 'venueName', 'venue', 'area', 'district',
    'state', 'latitude', 'longitude', 'venueType', 'pitchType', 'official',
    'tournament', 'note', 'ourScore', 'oppScore', 'ourOvers', 'oppOvers',
    'result', 'margin', 'potm', 'ourWickets', 'oppWickets', 'ourExtras',
    'oppExtras', 'batting', 'bowling', 'partnerships', 'fow',
    'createdMs', 'updatedMs', 'updatedAt'
  ],
  News: ['title', 'text', 'pinned', 'createdMs', 'updatedMs', 'updatedAt'],
  Updates: ['category', 'title', 'text', 'date', 'url', 'pinned', 'createdMs', 'updatedMs', 'updatedAt', 'done', 'doneAt'],
  Honours: ['year', 'title', 'sub', 'image', 'order', 'createdMs', 'updatedAt'],
  Gallery: ['image', 'caption', 'album', 'createdMs', 'updatedAt'],
  Socials: ['name', 'displayName', 'url', 'icon', 'image', 'order', 'createdMs', 'updatedAt'],
  PlayerStats: [
    'playerId', 'matches', 'runs', 'wickets', 'highScore', 'bestBowling',
    'fours', 'sixes', 'fifties', 'hundreds', 'runOuts', 'strikeRate',
    'economy', 'ballsFaced', 'last5', 'season', 'updatedMs', 'updatedAt'
  ],
  Achievements: ['title', 'playerName', 'detail', 'season', 'createdMs', 'updatedAt'],
  Availability: ['playerId', 'status', 'updatedAt'],
  PlayingXI: ['title', 'match', 'players', 'subs', 'createdMs', 'updatedAt'],
  TeamRecords: [
    'recordType', 'category', 'season', 'title', 'value', 'player', 'player2',
    'wicket', 'opponent', 'date', 'note', 'createdMs', 'updatedAt'
  ],
  Tournaments: [
    'name', 'season', 'status', 'position', 'startDate', 'endDate', 'dates',
    'organizer', 'teams', 'matches', 'wins', 'losses', 'draws',
    'venueName', 'venue', 'area', 'district', 'state', 'latitude', 'longitude',
    'fixtures', 'createdMs', 'updatedAt'
  ],
  Opponents: ['name', 'played', 'won', 'lost', 'createdMs', 'updatedAt'],
  BrandSettings: [
    'logo', 'favicon', 'appIcon', 'socialPreview', 'brandVersion',
    'appVersion', 'appVersionCode', 'updateNotes', 'forceUpdate',
    'apkDownloadUrl', 'apkReleasesUrl', 'updatedMs', 'updatedAt'
  ]
};

function rdmCleanBestMarker(note) {
  return String(note ?? '').replace(RDM_BEST_MARKER_RE, ' ').replace(RDM_STATS_SYNCED_MARKER_RE, ' ').replace(/[ \t]+\n/g, '\n').trim();
}
function rdmDocData(d) {
  const raw = d.data() || {};
  const out = { ...raw, _docId: d.id };
  if (typeof out.note === 'string' && (/\[\[RDM_BEST\]\]/.test(out.note) || /\[\[RDM_STATS_SYNCED\]\]/.test(out.note))) {
    if (/\[\[RDM_BEST\]\]/.test(out.note)) {
      out.isBestMatch = true;
      out.bestMatch = true;
    }
    if (/\[\[RDM_STATS_SYNCED\]\]/.test(out.note)) {
      out.statsSynced = true;
    }
    out.note = rdmCleanBestMarker(out.note);
  }
  return out;
}
window.rdmCleanBestMarker = rdmCleanBestMarker;

const rdmStamp = () => firebase.firestore.FieldValue.serverTimestamp();
const rdmAdmin = () => session?.mode === 'admin' && window.__rdmUrlKeyRole === 'admin' && (typeof window.rdmIsAdminUnlocked !== 'function' || window.rdmIsAdminUnlocked());
const rdmPlayerUnlockedNow = id => typeof window.rdmIsPlayerUnlocked === 'function' ? window.rdmIsPlayerUnlocked(id) : true;
const rdmPlayer = () => {
  if (session?.mode !== 'player' || window.__rdmUrlKeyRole !== 'player') return null;
  return D.players.find(p => p.id === session.playerId) || null;
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const safeUrl = u => /^https?:\/\//i.test(String(u || '')) ? String(u) : '';
const rdmStaticPlayerImage = u => /^(?:\.?\/)?assets\/(?:rehan\.png|players\/)/i.test(String(u || ''));

function rdmStripDocMeta(obj) {
  const clean = {};
  if (!obj || typeof obj !== 'object') return clean;
  for (const [k, v] of Object.entries(obj)) {
    if (k === '_docId' || k === '_profileUid' || k === '_col' || k === '_pending') continue;
    if (v === undefined || v === null) continue;
    if (typeof v === 'number' && !Number.isFinite(v)) continue;
    clean[k] = v;
  }
  return clean;
}
window.rdmStripDocMeta = rdmStripDocMeta;

function rdmPrepareFirestorePayload(collection, rawObj, { includeTimestamp = true } = {}) {
  const base = rdmStripDocMeta(rawObj);
  if (collection === 'Matches') {
    const wantsBest = base.isBestMatch === true || base.bestMatch === true || String(base.isBestMatch || '').toUpperCase() === 'YES';
    const wantsStatsSynced = base.statsSynced === true || (typeof base.note === 'string' && /\[\[RDM_STATS_SYNCED\]\]/.test(base.note));
    const hasFlag = 'isBestMatch' in base || 'bestMatch' in base || 'statsSynced' in base;
    if (hasFlag || (typeof base.note === 'string' && (/\[\[RDM_BEST\]\]/.test(base.note) || /\[\[RDM_STATS_SYNCED\]\]/.test(base.note)))) {
      let cleaned = rdmCleanBestMarker(base.note || '');
      if (wantsBest) cleaned = `${cleaned}${cleaned ? ' ' : ''}[[RDM_BEST]]`;
      if (wantsStatsSynced) cleaned = `${cleaned}${cleaned ? ' ' : ''}[[RDM_STATS_SYNCED]]`;
      base.note = cleaned.slice(0, 4000);
    }
    delete base.isBestMatch;
    delete base.bestMatch;
    delete base.statsSynced;
    if (typeof base.opponent === 'string') base.opponent = base.opponent.slice(0, 160);
    if (typeof base.note === 'string') base.note = base.note.slice(0, 4000);
    if (typeof base.batting === 'string') base.batting = base.batting.slice(0, 8000);
    if (typeof base.bowling === 'string') base.bowling = base.bowling.slice(0, 8000);
    if (typeof base.partnerships === 'string') base.partnerships = base.partnerships.slice(0, 4000);
    if (typeof base.fow === 'string') base.fow = base.fow.slice(0, 4000);
  }
  if (collection === 'Availability') {
    const st = String(base.status || 'AVAILABLE').toUpperCase();
    base.status = ['AVAILABLE', 'UNAVAILABLE', 'NOT SET'].includes(st) ? st : 'AVAILABLE';
  }
  if (collection === 'PlayerProfiles' && Array.isArray(base.socials)) {
    base.socials = base.socials.slice(0, 3);
  }
  if (collection === 'PlayingXI') {
    if (Array.isArray(base.players)) base.players = base.players.slice(0, 15);
    if (Array.isArray(base.subs)) base.subs = base.subs.slice(0, 15);
  }
  const allowed = RDM_ALLOWED_FIELDS[collection];
  const out = {};
  if (Array.isArray(allowed)) {
    for (const k of allowed) {
      if (k in base && base[k] !== undefined && base[k] !== null) {
        out[k] = base[k];
      }
    }
  } else {
    Object.assign(out, base);
  }
  if (includeTimestamp && !('updatedAt' in out)) {
    out.updatedAt = rdmStamp();
  }
  return out;
}
window.rdmPrepareFirestorePayload = rdmPrepareFirestorePayload;

function rdmReportWriteError(err, label = 'Cloud sync') {
  console.warn(label + ' error:', err?.code || err?.message || err);
  const code = String(err?.code || '');
  if (code === 'permission-denied') {
    try {
      window.rdmHandleFirestoreError?.(err, window.RDM_OPERATION_TYPE?.WRITE || 'write', label);
    } catch (_) {}
    toast?.('Saved on this device. Sign in with Firebase Admin email (Cloud Sync) to publish live to all devices.');
  } else {
    toast?.('Saved locally on this device. Will sync to cloud when online.');
  }
}
window.rdmReportWriteError = rdmReportWriteError;

function rdmHasOpenModalOrTyping() {
  if (document.querySelector('#editor.show, #cropModal.show, #rdmUnifiedForm, #rdmProForm, #updateEditor, #v62Modal, #profileEditModal, #ownSocialManager, #rdmConfirmModal, #rdmAdminManagerModal.show, #adminPlayerProfileModal.show, #squadEditModal.show, #galleryMoveModal.show, #profileDownloadModal.show, #playerShareModal.show, #v6PosterModal.show, #rdmLiveScorecardModal.show, #rdmLiveScorerModal.show')) {
    return true;
  }
  const ae = document.activeElement;
  return !!(ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT'));
}

function rdmRefresh() {
  window.rdmCleanStaticPlayerImages?.();
  render();
  if (session?.mode === 'player') renderProfile();
  window.renderAdmin?.();
  window.rdmRenderOfflineQueueBar?.();
}

function rdmScheduleRefresh() {
  clearTimeout(rdmRealtimeTimer);
  rdmRealtimeTimer = setTimeout(() => {
    if (rdmHasOpenModalOrTyping()) {
      rdmScheduleRefresh();
      return;
    }
    rdmRefresh();
  }, 60);
}
window.rdmScheduleRefresh = rdmScheduleRefresh;

async function rdmCompressFile(file, max = 1000, quality = 0.72) {
  if (!file) return '';
  const url = await new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
  const im = await new Promise((res, rej) => {
    const x = new Image();
    x.onload = () => res(x);
    x.onerror = rej;
    x.src = url;
  });
  const scale = Math.min(1, max / Math.max(im.width, im.height));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(im.width * scale));
  c.height = Math.max(1, Math.round(im.height * scale));
  c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  let out = c.toDataURL('image/jpeg', quality);
  if (out.length > 720000) out = c.toDataURL('image/jpeg', 0.55);
  if (out.length > 900000) throw new Error('IMAGE_TOO_LARGE');
  return out;
}

const RDM_LOCAL_OVERRIDES_KEY = 'RDM_LOCAL_OVERRIDES_V1';
function rdmGetOverrides() {
  try {
    const o = JSON.parse(localStorage.getItem(RDM_LOCAL_OVERRIDES_KEY) || '{}');
    return o && typeof o === 'object' ? o : {};
  } catch {
    return {};
  }
}
function rdmSetOverrides(fn) {
  const o = rdmGetOverrides();
  fn(o);
  try {
    localStorage.setItem(RDM_LOCAL_OVERRIDES_KEY, JSON.stringify(o));
  } catch (e) {
    console.warn('Local cache save skipped', e);
  }
}
window.rdmGetOverrides = rdmGetOverrides;
window.rdmSetOverrides = rdmSetOverrides;
function rdmSaveCollectionOverride(key, arr) {
  rdmSetOverrides(o => {
    o.collections = o.collections || {};
    o.collections[key] = arr;
    o.collectionsPending = o.collectionsPending || {};
    o.collectionsPending[key] = true;
  });
  if (typeof save === 'function') save();
}
window.rdmSaveCollectionOverride = rdmSaveCollectionOverride;

function rdmClearCollectionOverride(key, force = false) {
  rdmSetOverrides(o => {
    if (!force && o.collectionsPending?.[key]) return;
    if (o.collections && key in o.collections) delete o.collections[key];
    if (o.collectionsPending && key in o.collectionsPending) delete o.collectionsPending[key];
  });
}
window.rdmClearCollectionOverride = rdmClearCollectionOverride;

function rdmHasPendingCollection(key) {
  const o = rdmGetOverrides();
  return !!(o.collectionsPending?.[key] && Array.isArray(o.collections?.[key]));
}

function rdmProfileTime(pr) {
  if (typeof pr?.updatedMs === 'number') return pr.updatedMs;
  if (typeof pr?.updatedAt?.toMillis === 'function') return pr.updatedAt.toMillis();
  if (typeof pr?.updatedAt?.seconds === 'number') return pr.updatedAt.seconds * 1000;
  return 0;
}

function rdmApplyProfileRecord(p, pr) {
  if (!p || !pr) return;
  const prMs = rdmProfileTime(pr);
  const teamMs = Number(p.updatedMs || 0);
  const teamNewer = teamMs > 0 && prMs > 0 && teamMs > prMs;
  if (!teamNewer) {
    if ('name' in pr && pr.name) p.name = String(pr.name);
    if ('role' in pr && pr.role) p.role = String(pr.role);
    if ('detail' in pr && pr.detail !== undefined && pr.detail !== null && String(pr.detail).trim()) p.detail = String(pr.detail);
    if ('jersey' in pr && pr.jersey !== undefined && pr.jersey !== null) p.jersey = String(pr.jersey);
  }
  if ('nick' in pr && pr.nick !== undefined && pr.nick !== null) {
    p.nick = String(pr.nick);
    p._nickCustom = true;
  }
  if ('bio' in pr && pr.bio !== undefined && pr.bio !== null) {
    p.bio = String(pr.bio);
    p._bioCustom = true;
  }
  if ('image' in pr && pr.image !== undefined && pr.image !== null && (!teamNewer || !p.image)) {
    p.image = rdmStaticPlayerImage(pr.image) ? '' : String(pr.image);
    p._imageCustom = true;
  }
  if (Array.isArray(pr.socials)) p.socials = pr.socials.slice(0, 3);
  if (pr._docId || pr.id) p._profileUid = pr._docId || pr.id;
}

function rdmApplyOverridesToData() {
  const o = rdmGetOverrides();
  if (o.collections) {
    ['matches', 'news', 'honours', 'gallery', 'socials'].forEach(k => {
      if (Array.isArray(o.collections[k])) D[k] = o.collections[k];
    });
  }
  if (Array.isArray(o.extraPlayers)) {
    o.extraPlayers.forEach(ep => {
      if (ep && ep.id && ep.active !== false) {
        const idx = D.players.findIndex(p => p.id === ep.id);
        if (idx >= 0) D.players[idx] = { ...D.players[idx], ...ep };
        else D.players.push({ ...ep });
      }
    });
  }
  if (Array.isArray(o.removedPlayerIds) && o.removedPlayerIds.length) {
    const removed = new Set(o.removedPlayerIds);
    D.players = D.players.filter(p => !removed.has(p.id));
  }
  if (o.playerProfiles && typeof o.playerProfiles === 'object') {
    Object.values(o.playerProfiles).forEach(pr => {
      const p = D.players.find(x => x.id === (pr?.playerId || pr?.id));
      if (p) rdmApplyProfileRecord(p, pr);
    });
  }
}

function rdmMergePlayersAndProfiles(teamDocs, profileDocs) {
  const o = rdmGetOverrides();
  const removedSet = new Set(Array.isArray(o.removedPlayerIds) ? o.removedPlayerIds : []);
  if (Array.isArray(teamDocs) && teamDocs.length > 0) {
    const mapped = teamDocs
      .filter(p => p.active !== false && !removedSet.has(p.id || p._docId))
      .sort((a, b) => (a.order || 999) - (b.order || 999))
      .map(p => {
        const pid = p.id || p._docId;
        if ('pass' in p) {
          try { window.rdmHydrateCloudEditPin?.(pid, p.pass); } catch (_) {}
        }
        return {
          id: pid,
          name: p.name || '',
          role: p.role || '',
          detail: p.detail || '',
          image: rdmStaticPlayerImage(p.image) ? '' : (p.image || ''),
          jersey: p.jersey || '',
          nick: p.nick || '',
          bio: p.bio || '',
          socials: Array.isArray(p.socials) ? p.socials : [],
          order: p.order || 999,
          active: p.active !== false,
          updatedMs: Number(p.updatedMs || 0),
          _docId: p._docId
        };
      });
    D.players = mapped;
  }
  if (Array.isArray(o.extraPlayers)) {
    o.extraPlayers.forEach(ep => {
      if (!ep || !ep.id || ep.active === false || removedSet.has(ep.id)) return;
      const idx = D.players.findIndex(p => p.id === ep.id);
      if (idx >= 0) D.players[idx] = { ...D.players[idx], ...ep };
      else D.players.push({ ...ep });
    });
  }
  if (typeof rdmRepairRoster2026 === 'function') rdmRepairRoster2026(true);
  if (removedSet.size) {
    D.players = D.players.filter(p => !removedSet.has(p.id));
  }

  const sortedProfiles = [...(profileDocs || [])].sort((a, b) => {
    const dt = rdmProfileTime(a) - rdmProfileTime(b);
    if (dt !== 0) return dt;
    const uid = rdmAuth?.currentUser?.uid || '';
    return ((a._docId || a.id) === uid ? 1 : 0) - ((b._docId || b.id) === uid ? 1 : 0);
  });

  const remoteLatestById = {};
  sortedProfiles.forEach(pr => {
    const p = D.players.find(x => x.id === pr.playerId);
    if (!p) return;
    rdmApplyProfileRecord(p, pr);
    const t = rdmProfileTime(pr);
    if (t >= (remoteLatestById[p.id] || 0)) remoteLatestById[p.id] = t;
  });

  const localProfiles = o?.playerProfiles || {};
  Object.entries(localProfiles).forEach(([pid, localPr]) => {
    const p = D.players.find(x => x.id === (localPr?.playerId || pid));
    if (!p || !localPr) return;
    const localMs = Number(localPr.updatedMs || 0);
    const remoteMs = Number(remoteLatestById[p.id] || 0);
    // Only apply local override if it is genuinely newer than Firestore; never let stale _pending block APK edits
    if (localPr._pending && localMs > remoteMs) {
      rdmApplyProfileRecord(p, localPr);
    } else if (!localPr._pending && localMs > remoteMs) {
      rdmApplyProfileRecord(p, localPr);
    }
  });

  D.players.forEach(p => {
    const d = (typeof playerDefaults !== 'undefined' && playerDefaults[p.id]) || null;
    if (d) {
      if (!p._nickCustom && !p.nick) p.nick = d.nick;
      if (!p._bioCustom && !p.bio) p.bio = d.bio;
    }
  });
  window.rdmCleanStaticPlayerImages?.();
}

async function rdmSeedIfNeeded() {
  if (!rdmAdmin()) return;
  try {
    if ((await rdmDB.collection(RCOL.players).limit(1).get()).empty) {
      const b = rdmDB.batch();
      D.players.forEach((p, i) => b.set(rdmDB.collection(RCOL.players).doc(p.id), {
        id: p.id, name: p.name, role: p.role, detail: p.detail,
        image: p.image || '', jersey: p.jersey || '', order: i + 1, active: true, updatedAt: rdmStamp()
      }));
      await b.commit();
    }
    if ((await rdmDB.collection(RCOL.honours).limit(1).get()).empty) {
      const b = rdmDB.batch();
      D.honours.forEach((h, i) => b.set(rdmDB.collection(RCOL.honours).doc('h' + String(i + 1).padStart(2, '0')), {
        ...h, order: i + 1, updatedAt: rdmStamp()
      }));
      await b.commit();
    }
    if ((await rdmDB.collection(RCOL.socials).limit(1).get()).empty) {
      const defs = [
        { id: 'instagram', name: 'INSTAGRAM', url: '', icon: 'IG', displayName: 'RDM INSTAGRAM', order: 1 },
        { id: 'facebook', name: 'FACEBOOK', url: '', icon: 'f', displayName: 'RDM FACEBOOK', order: 2 },
        { id: 'youtube', name: 'YOUTUBE', url: DEFAULT_SOCIAL_URLS.YOUTUBE, icon: '▶', displayName: 'RDM YOUTUBE', order: 3 },
        { id: 'telegram', name: 'TELEGRAM', url: DEFAULT_SOCIAL_URLS.TELEGRAM, icon: '✈', displayName: 'RDM TELEGRAM', order: 4 },
        { id: 'whatsapp', name: 'WHATSAPP', url: DEFAULT_SOCIAL_URLS.WHATSAPP, icon: '◉', displayName: 'RDM WHATSAPP', order: 5 }
      ];
      const b = rdmDB.batch();
      defs.forEach(x => {
        const { id, ...z } = x;
        b.set(rdmDB.collection(RCOL.socials).doc(id), { ...z, image: '', updatedAt: rdmStamp() });
      });
      await b.commit();
    }
  } catch (_) {}
}

let rdmFlushingOverrides = false;
async function rdmFlushPendingOverrides() {
  if (rdmFlushingOverrides || typeof rdmDB === 'undefined') return;
  const o = rdmGetOverrides();
  const hasAnyPending =
    Object.values(o.collectionsPending || {}).some(Boolean) ||
    Object.values(o.xdPending || {}).some(Boolean) ||
    Object.values(o.v6Pending || {}).some(Boolean) ||
    Boolean(o.updatesPending) ||
    Object.values(o.playerProfiles || {}).some(p => p && p._pending);
  if (!hasAnyPending) return;

  rdmFlushingOverrides = true;
  try {
    const pushList = async (colName, items, onDone) => {
      if (!Array.isArray(items)) return onDone();
      let ok = true;
      for (const item of items) {
        if (!item || typeof item !== 'object') continue;
        // Only push unsynced local-only records (loc_*) so we never overwrite newer APK edits on existing remote docs
        if (item._docId && !String(item._docId).startsWith('loc_')) continue;
        try {
          const payload = rdmPrepareFirestorePayload(colName, item);
          const ref = await rdmDB.collection(colName).add(payload);
          item._docId = ref.id;
        } catch (err) {
          console.warn('Pending flush skipped:', colName, err?.code || err);
          ok = false;
        }
      }
      if (ok) onDone();
    };

    const colMap = { matches: 'Matches', news: 'News', honours: 'Honours', gallery: 'Gallery', socials: 'Socials' };
    for (const [key, col] of Object.entries(colMap)) {
      if (o.collectionsPending?.[key]) {
        await pushList(col, o.collections?.[key], () => rdmClearCollectionOverride(key, true));
      }
    }

    const xdMap = { stats: 'PlayerStats', achievements: 'Achievements', availability: 'Availability', lineups: 'PlayingXI' };
    for (const [key, col] of Object.entries(xdMap)) {
      if (o.xdPending?.[key]) {
        if (key === 'availability' || key === 'stats') {
          let ok = true;
          for (const item of (o.xd?.[key] || [])) {
            const docId = item?.playerId || item?._docId;
            if (!docId || String(docId).startsWith('loc_')) continue;
            try {
              await rdmDB.collection(col).doc(String(docId)).set(rdmPrepareFirestorePayload(col, item), { merge: true });
            } catch (_) { ok = false; }
          }
          if (ok) window.xClearOverride?.(key, true);
        } else {
          await pushList(col, o.xd?.[key], () => window.xClearOverride?.(key, true));
        }
      }
    }

    const v6Map = { records: 'TeamRecords', tournaments: 'Tournaments', opponents: 'Opponents' };
    for (const [key, col] of Object.entries(v6Map)) {
      if (o.v6Pending?.[key]) {
        await pushList(col, o.v6?.[key], () => window.v6ClearOverride?.(key, true));
      }
    }

    if (o.updatesPending) {
      await pushList('Updates', o.updates, () => rdmSetOverrides(x => { delete x.updates; delete x.updatesPending; }));
    }

    for (const [pid, pr] of Object.entries(o.playerProfiles || {})) {
      if (!pr?._pending) continue;
      try {
        const uid = pr._docId || ('profile_' + pid);
        await rdmDB.collection('PlayerProfiles').doc(uid).set(rdmPrepareFirestorePayload('PlayerProfiles', pr), { merge: true });
        rdmSetOverrides(x => {
          if (x.playerProfiles?.[pid]) x.playerProfiles[pid]._pending = false;
        });
      } catch (_) {}
    }

    // Also clear any leftover stale pending flags on collections that had zero loc_* items so live Firestore sync resumes immediately
    rdmSetOverrides(x => {
      if (x.collectionsPending) {
        Object.keys(x.collectionsPending).forEach(k => {
          const arr = x.collections?.[k];
          if (!Array.isArray(arr) || !arr.some(it => String(it?._docId || '').startsWith('loc_'))) {
            delete x.collectionsPending[k];
            if (x.collections) delete x.collections[k];
          }
        });
      }
      if (x.xdPending) {
        Object.keys(x.xdPending).forEach(k => {
          if (k === 'stats' || k === 'availability') {
            delete x.xdPending[k];
            if (x.xd) delete x.xd[k];
          } else {
            const arr = x.xd?.[k];
            if (!Array.isArray(arr) || !arr.some(it => String(it?._docId || '').startsWith('loc_'))) {
              delete x.xdPending[k];
              if (x.xd) delete x.xd[k];
            }
          }
        });
      }
      if (x.v6Pending) {
        Object.keys(x.v6Pending).forEach(k => {
          const arr = x.v6?.[k];
          if (!Array.isArray(arr) || !arr.some(it => String(it?._docId || '').startsWith('loc_'))) {
            delete x.v6Pending[k];
            if (x.v6) delete x.v6[k];
          }
        });
      }
      if (x.updatesPending && (!Array.isArray(x.updates) || !x.updates.some(it => String(it?._docId || '').startsWith('loc_')))) {
        delete x.updatesPending;
        delete x.updates;
      }
    });
  } finally {
    rdmFlushingOverrides = false;
    window.rdmRenderOfflineQueueBar?.();
  }
}
window.rdmFlushPendingOverrides = rdmFlushPendingOverrides;

window.rdmSavePlayerCloudPinHash = async function (playerId, encodedToken) {
  const pid = String(playerId || '').trim().toUpperCase();
  if (!pid) return false;
  const payload = { id: pid, pass: String(encodedToken || ''), updatedMs: Date.now() };
  try {
    await rdmDB.collection(RCOL.players).doc(pid).set(rdmPrepareFirestorePayload(RCOL.players, payload), { merge: true });
    rdmSetOverrides(o => {
      if (o.cloudPins && pid in o.cloudPins) delete o.cloudPins[pid];
    });
    window.rdmRenderOfflineQueueBar?.();
    return true;
  } catch (err) {
    rdmSetOverrides(o => {
      o.cloudPins = o.cloudPins || {};
      o.cloudPins[pid] = { token: String(encodedToken || ''), updatedMs: Date.now() };
    });
    window.rdmRenderOfflineQueueBar?.();
    return false;
  }
};

window.rdmGetPendingSyncCount = function () {
  const o = rdmGetOverrides();
  let count = 0;
  Object.values(o.collectionsPending || {}).forEach(v => { if (v) count++; });
  Object.values(o.xdPending || {}).forEach(v => { if (v) count++; });
  Object.values(o.v6Pending || {}).forEach(v => { if (v) count++; });
  if (o.updatesPending) count++;
  Object.values(o.playerProfiles || {}).forEach(p => { if (p && p._pending) count++; });
  count += Object.keys(o.cloudPins || {}).length;
  return count;
};

window.rdmSyncNow = async function () {
  const o = rdmGetOverrides();
  if (o.cloudPins && typeof rdmDB !== 'undefined') {
    for (const [pid, rec] of Object.entries(o.cloudPins)) {
      try {
        await rdmDB.collection(RCOL.players).doc(pid).set(rdmPrepareFirestorePayload(RCOL.players, {
          id: pid, pass: String(rec?.token || ''), updatedMs: Date.now()
        }), { merge: true });
        rdmSetOverrides(x => { if (x.cloudPins) delete x.cloudPins[pid]; });
      } catch (_) {}
    }
  }
  await rdmFlushPendingOverrides();
  await rdmLoadAll();
  window.xload?.();
  window.v6load?.();
  window.loadUpdates?.();
  window.rdmRenderOfflineQueueBar?.();
  toast?.('Sync check complete');
};

window.rdmRenderOfflineQueueBar = function () {
  const pending = window.rdmGetPendingSyncCount?.() || 0;
  const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
  let bar = document.getElementById('rdmOfflineQueueBar');
  if (!offline && pending <= 0) {
    if (bar) bar.remove();
    return;
  }
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'rdmOfflineQueueBar';
    bar.className = 'rdmOfflineQueueBar';
    const host = document.querySelector('#page, main, body');
    if (host) host.prepend(bar);
  }
  bar.classList.toggle('is-offline', offline);
  const label = offline
    ? (pending > 0 ? `Offline Mode · ${pending} pending change${pending === 1 ? '' : 's'} saved locally` : 'Offline Mode · Showing cached team records')
    : `Pending Cloud Sync (${pending})`;
  const actionBtn = offline
    ? `<button type="button" class="secondary" onclick="window.rdmRetryConnection?.()">Retry</button>`
    : (pending > 0 ? `<button type="button" class="secondary" onclick="window.rdmSyncNow?.()">Sync Now</button>` : '');
  bar.innerHTML = `<span>${esc(label)}</span>${actionBtn}`;
};

window.rdmRetryConnection = async function () {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    toast?.('Still offline — check mobile data or Wi-Fi and try again');
    return;
  }
  await window.rdmSyncNow?.();
};

function rdmMergePendingDocs(key, remoteDocs) {
  const o = rdmGetOverrides();
  const pendingArr = (o?.collectionsPending?.[key] && Array.isArray(o?.collections?.[key]))
    ? o.collections[key].filter(it => it && String(it._docId || '').startsWith('loc_'))
    : [];
  if (!pendingArr.length) {
    rdmClearCollectionOverride(key, true);
    return remoteDocs;
  }
  const seen = new Set(remoteDocs.map(d => d._docId));
  return [...pendingArr.filter(p => !seen.has(p._docId)), ...remoteDocs];
}

async function rdmLoadAll() {
  if (rdmLoading || typeof rdmDB === 'undefined') return;
  rdmLoading = true;
  try {
    await rdmFlushPendingOverrides().catch(() => {});
    const [ps, ms, ns, hs, gs, ss, profiles] = await Promise.all([
      rdmDB.collection(RCOL.players).get(),
      rdmDB.collection(RCOL.matches).get(),
      rdmDB.collection(RCOL.news).get(),
      rdmDB.collection(RCOL.honours).get(),
      rdmDB.collection(RCOL.gallery).get(),
      rdmDB.collection(RCOL.socials).get(),
      rdmDB.collection('PlayerProfiles').get()
    ]);

    rdmTeamDocsCache = ps.docs.map(rdmDocData);
    rdmProfileDocsCache = profiles.docs.map(rdmDocData);
    rdmMergePlayersAndProfiles(rdmTeamDocsCache, rdmProfileDocsCache);

    D.matches = rdmMergePendingDocs('matches', ms.docs.map(rdmDocData)).sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0));
    window.rdmRefreshOpenLiveModal?.();

    D.news = rdmMergePendingDocs('news', ns.docs.map(rdmDocData)).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.createdMs || 0) - (a.createdMs || 0));

    D.honours = !hs.empty
      ? rdmMergePendingDocs('honours', hs.docs.map(rdmDocData)).sort((a, b) => (a.order || 999) - (b.order || 999))
      : rdmMergePendingDocs('honours', D.honours || []);

    D.gallery = rdmMergePendingDocs('gallery', gs.docs.map(rdmDocData)).sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0));

    D.socials = !ss.empty
      ? rdmMergePendingDocs('socials', ss.docs.map(rdmDocData)).sort((a, b) => (a.order || 999) - (b.order || 999))
      : rdmMergePendingDocs('socials', D.socials || []);

    if (typeof save === 'function') save();
    rdmRemoteReady = true;
    rdmScheduleRefresh();
  } catch (e) {
    console.warn('Firestore initial fetch fallback to local cache', e?.code || e);
    rdmApplyOverridesToData();
    rdmScheduleRefresh();
  } finally {
    rdmLoading = false;
  }
}

function rdmStartRealtimeSync() {
  if (rdmRealtimeActive || typeof rdmDB === 'undefined') return;
  rdmRealtimeActive = true;

  const watch = (col, handler) => {
    try {
      rdmDB.collection(col).onSnapshot(snap => {
        handler(snap.docs.map(rdmDocData), snap);
        rdmRemoteReady = true;
        if (typeof save === 'function') save();
        rdmScheduleRefresh();
        window.refreshAdminSectionManager?.();
      }, err => {
        console.warn('Realtime watch error:', col, err?.code || err);
      });
    } catch (e) {
      console.warn('Realtime init skipped:', col, e);
    }
  };

  watch(RCOL.players, docs => {
    rdmTeamDocsCache = docs;
    rdmMergePlayersAndProfiles(rdmTeamDocsCache, rdmProfileDocsCache);
  });
  watch('PlayerProfiles', docs => {
    rdmProfileDocsCache = docs;
    rdmMergePlayersAndProfiles(rdmTeamDocsCache, rdmProfileDocsCache);
  });
  watch(RCOL.matches, docs => {
    D.matches = rdmMergePendingDocs('matches', docs).sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0));
    window.rdmRefreshOpenLiveModal?.();
  });
  watch(RCOL.news, docs => {
    D.news = rdmMergePendingDocs('news', docs).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.createdMs || 0) - (a.createdMs || 0));
  });
  watch(RCOL.honours, docs => {
    if (docs.length) D.honours = rdmMergePendingDocs('honours', docs).sort((a, b) => (a.order || 999) - (b.order || 999));
  });
  watch(RCOL.gallery, docs => {
    D.gallery = rdmMergePendingDocs('gallery', docs).sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0));
  });
  watch(RCOL.socials, docs => {
    if (docs.length) D.socials = rdmMergePendingDocs('socials', docs).sort((a, b) => (a.order || 999) - (b.order || 999));
  });
}

async function rdmSyncRoster2026() {
  if (!rdmAdmin() || typeof rdmRoster2026 === 'undefined') return;
  try {
    const existing = await rdmDB.collection(RCOL.players).get();
    const existingIds = new Set(existing.docs.map(d => d.id));
    const b = rdmDB.batch();
    let writes = 0;
    Object.values(rdmRoster2026).forEach(c => {
      if (existingIds.has(c.id)) return;
      b.set(rdmDB.collection(RCOL.players).doc(c.id), {
        id: c.id, name: c.name, role: c.role, detail: c.detail,
        jersey: c.jersey || '', order: c.order, active: true, updatedAt: rdmStamp()
      });
      writes++;
    });
    if (writes > 0) await b.commit();
  } catch (e) {
    console.warn('Roster seed check skipped', e);
  }
}

window.rdmBackendAuthReady = async (user, account) => {
  if (account?.role === 'admin') {
    try {
      await rdmSeedIfNeeded();
      await rdmSyncRoster2026();
    } catch (e) {
      console.warn('ROSTER SYNC', e);
    }
  }
  await rdmLoadAll();
};

rdmLoadAll();
setTimeout(rdmStartRealtimeSync, 150);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    rdmLoadAll();
    window.xload?.();
    window.v6load?.();
    window.loadUpdates?.();
  }
});
window.addEventListener('online', () => {
  window.rdmSyncNow?.().catch(() => {});
});
window.addEventListener('offline', () => {
  window.rdmRenderOfflineQueueBar?.();
});
document.addEventListener('DOMContentLoaded', () => {
  window.rdmRenderOfflineQueueBar?.();
});

async function rdmProfileUid(playerId) {
  const local = D.players.find(p => p.id === playerId);
  if (local?._profileUid) return local._profileUid;
  try {
    const existing = await rdmDB.collection('PlayerProfiles').where('playerId', '==', playerId).limit(1).get();
    if (!existing.empty) return existing.docs[0].id;
  } catch {}
  return 'profile_' + playerId;
}

async function rdmProfileWrite(p, extra = {}) {
  const isPlayerSelf = session?.mode === 'player' && session?.playerId === p.id && rdmPlayerUnlockedNow(p.id);
  if (!rdmAdmin() && !isPlayerSelf) throw new Error('NOT_ALLOWED');
  const nowMs = Date.now();
  const uid = await rdmProfileUid(p.id);
  const localSnap = {
    playerId: p.id,
    jersey: p.jersey || '',
    nick: p.nick || '',
    bio: p.bio || '',
    socials: Array.isArray(p.socials) ? p.socials.slice(0, 3) : [],
    updatedMs: nowMs,
    _docId: uid,
    ...extra
  };
  if ('nick' in localSnap) p._nickCustom = true;
  if ('bio' in localSnap) p._bioCustom = true;
  if ('image' in localSnap) p._imageCustom = true;
  p._profileUid = uid;

  // Persist immediately in local overrides & in-memory cache so snapshots / visibilitychange never revert edits
  rdmSetOverrides(o => {
    o.playerProfiles = o.playerProfiles || {};
    o.playerProfiles[p.id] = { ...(o.playerProfiles[p.id] || {}), ...localSnap, _pending: true };
  });
  const cacheIdx = rdmProfileDocsCache.findIndex(x => (x._docId || x.id) === uid || x.playerId === p.id);
  if (cacheIdx >= 0) rdmProfileDocsCache[cacheIdx] = { ...rdmProfileDocsCache[cacheIdx], ...localSnap };
  else rdmProfileDocsCache.push({ ...localSnap });
  if (typeof save === 'function') save();

  const remotePayload = rdmPrepareFirestorePayload('PlayerProfiles', localSnap);

  try {
    await rdmDB.collection('PlayerProfiles').doc(uid).set(remotePayload, { merge: true });
    if ('jersey' in remotePayload || 'image' in extra || 'name' in extra || 'role' in extra || 'detail' in extra) {
      const teamPatch = rdmPrepareFirestorePayload(RCOL.players, {
        id: p.id,
        jersey: remotePayload.jersey,
        updatedMs: nowMs,
        ...('image' in extra ? { image: extra.image } : {}),
        ...('name' in extra ? { name: extra.name } : {}),
        ...('role' in extra ? { role: extra.role } : {}),
        ...('detail' in extra ? { detail: extra.detail } : {})
      });
      try {
        await rdmDB.collection(RCOL.players).doc(p.id).set(teamPatch, { merge: true });
      } catch (_) {}
    }
    rdmSetOverrides(o => {
      if (o.playerProfiles?.[p.id]?.updatedMs === nowMs) {
        o.playerProfiles[p.id]._pending = false;
      }
    });
    return true;
  } catch (err) {
    rdmReportWriteError(err, 'Profile sync');
    return false;
  }
}

function socialObj(x, i) {
  return typeof x === 'string' ? { name: 'Social ' + (i + 1), url: x } : (x || {});
}
const RDM_FALLBACK_LOGO = 'assets/rdm-logo.png?v=38000';
function playerPhotoUrl(img) {
  const s = String(img || '').trim();
  if (!s || /^data:image\/svg\+xml/i.test(s) || /(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(s)) {
    return RDM_FALLBACK_LOGO;
  }
  return s;
}
window.playerPhotoUrl = playerPhotoUrl;

function profileHtml(p, editable = false) {
  const socials = (p.socials || []).map(socialObj).filter(s => s.url || s.name);
  const code = typeof playerCode === 'function' ? playerCode(p.id) : p.id;
  const st = (typeof XD !== 'undefined' && Array.isArray(XD.stats)) ? (XD.stats.find(z => z.playerId === p.id) || {}) : {};
  const nStat = v => Number(v || 0) || 0;
  const hasPublicStats = nStat(st.matches) > 0 || nStat(st.runs) > 0 || nStat(st.ballsFaced) > 0 || nStat(st.wickets) > 0 || nStat(st.highScore) > 0;
  const sh = socials.length
    ? `<div class="profileSocialList">${socials.map((s, i) => {
        const href = safeUrl(s.url);
        return `<div class="profileSocialRow">
          <div class="profileSocialMeta">
            <strong>${esc(mini(s.name || ('Social ' + (i + 1))))}</strong>
            ${href ? `<small>${esc(href.replace(/^https?:\/\/(www\.)?/i, '').slice(0, 48))}</small>` : ''}
          </div>
          ${href ? `<a class="tinyBtn profileSocialOpenBtn" href="${esc(href)}" target="_blank" rel="noopener">Open</a>` : ''}
        </div>`;
      }).join('')}</div>`
    : '<p class="mutedMini">No social links added yet</p>';

  const qrUrl = `https://rehandominatorsmahuawan.github.io/#player=${encodeURIComponent(p.id)}`;
  const qrSvg = typeof window.rdmQr?.renderQrSvg === 'function' ? window.rdmQr.renderQrSvg(qrUrl, 78) : '';
  const normKey = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const pKey = normKey(p.name), idKey = normKey(p.id);
  const potmCount = Math.max(
    (D.matches || []).filter(m => { const pm = normKey(m.potm); return pm && ((pKey && pm.includes(pKey)) || (idKey && pm.includes(idKey))); }).length,
    ((typeof XD !== 'undefined' ? XD.achievements : []) || []).filter(a => /player of the match|potm/i.test(`${a.title || ''} ${a.detail || ''}`) && ((pKey && normKey(a.playerName).includes(pKey)) || (idKey && normKey(a.playerName).includes(idKey)))).length
  );
  const formArr = typeof window.rdmParseLast5Form === 'function' ? window.rdmParseLast5Form(st.last5 || '') : [];
  const milestones = typeof window.rdmComputePlayerMilestones === 'function' ? window.rdmComputePlayerMilestones({ stat: st, potmCount }) : [];
  const milestonesHtml = milestones.length
    ? `<div class="rdmMilestonesStrip">${milestones.map(m => `<span class="rdmMilestoneTag${m.tier === 'gold' ? ' is-gold' : ''}">${esc(m.label)}</span>`).join('')}</div>`
    : '';
  const formHtml = formArr.length
    ? `<div class="rdmFormRow"><span class="mutedMini" style="margin-right:4px;">Form:</span>${formArr.map(f => `<span class="rdmFormBadge${Number(f) >= 30 ? ' is-peak' : ''}">${esc(f)}</span>`).join('')}</div>`
    : '';

  return `<article class="profileCard publicProfileCard">
    <div class="profileHeroBanner">
      <div class="profileAvatarFrame">
        <img class="profileAvatar" src="${esc(playerPhotoUrl(p.image))}" alt="${esc(mini(p.name))}" onerror="this.onerror=null;this.src='${RDM_FALLBACK_LOGO}'">
      </div>
      <div class="profileIdentityHead">
        <div class="profileTagLine">
          <span class="simplePlayerId">${esc(miniId(p.id))} · ${esc(code)}</span>
          ${p.jersey ? `<span class="jerseyTag">Jersey #${esc(p.jersey)}</span>` : ''}
        </div>
        <h2>${esc(mini(p.name))}</h2>
        ${p.nick ? `<p class="profileNick">"${esc(mini(p.nick))}"</p>` : ''}
        <div class="profileOfficial"><b>${esc(mini(p.role))}</b>${p.detail ? `<span>${esc(mini(p.detail))}</span>` : ''}</div>
        ${milestonesHtml}
      </div>
    </div>
    <div class="profileBioBlock">
      <span>Player Bio</span>
      <p class="profileBio">${p.bio ? esc(mini(p.bio)) : '<em class="mutedMini">No bio written yet — add a short player note.</em>'}</p>
    </div>
    ${!editable ? `<div class="profileStatsBlock">
      <span>Verified Career Stats</span>
      ${hasPublicStats ? `<div class="profileStatsSummaryGrid">
        <b>${nStat(st.matches)}<small>Matches</small></b>
        <b>${nStat(st.runs)}<small>Runs</small></b>
        <b>${nStat(st.ballsFaced)}<small>Balls</small></b>
        <b>${nStat(st.highScore)}<small>High Score</small></b>
      </div><div class="profileStatsSummaryGrid is-bowling">
        <b>${nStat(st.strikeRate)}<small>Strike Rate</small></b>
        <b>${nStat(st.wickets)}<small>Wickets</small></b>
        <b>${nStat(st.economy)}<small>Economy</small></b>
      </div>${formHtml}` : '<p class="mutedMini">No match statistics recorded yet</p>'}
    </div>` : ''}
    ${qrSvg ? `<div class="rdmQrProfileBox">
      <div>
        <span style="display:block;font-size:0.74rem;font-weight:700;color:var(--accent-text);margin-bottom:4px;">QR PROFILE IDENTITY</span>
        <strong style="display:block;font-size:0.9rem;color:var(--ink);">Scan to view live stats</strong>
        <small class="mutedMini">Direct link · ${esc(miniId(p.id))} · ${esc(code)}</small>
      </div>
      <div class="rdmQrSvgHolder">${qrSvg}</div>
    </div>` : ''}
    <div class="profileSocialsBlock">
      <div class="profileBlockHead">
        <span>Official Socials (${socials.length}/3)</span>
        ${editable ? `<button type="button" class="tinyBtn" onclick="openOwnSocialManager()">Manage Socials</button>` : ''}
      </div>
      ${sh}
    </div>
    ${editable ? `<div class="profileEditorActionGroup">
      <div class="profileEditHub">
        <button type="button" class="primary profileEditMain" onclick="openFullProfileEdit()"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg><span>Edit Profile Details</span></button>
        <button type="button" class="secondary" onclick="chooseDP()"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg><span>Change Photo</span></button>
        <button type="button" class="secondary" onclick="resetOwnPhoto()">Use RDM Logo</button>
        <button type="button" class="secondary profileDownloadMain" onclick="openProfileDownload()"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg><span>Download Card</span></button>
        <button type="button" class="secondary" id="playerInstallAppBtn" data-rdm-install-btn>Install My App</button>
      </div>
    </div>` : `<div class="publicProfileFooterActions" style="margin-top:4px;">
      <button type="button" class="primary" onclick="window.rdmDownloadPlayerCardById?.('${esc(p.id)}')">Download Player Card</button>
      <button type="button" class="secondary shareProfileBtn" data-share-player="${esc(p.id)}">Share Player Profile</button>
      <button type="button" class="secondary" onclick="document.getElementById('publicProfileModal')?.classList.remove('show');window.openPlayerComparison?.('${esc(p.id)}')">Compare Player</button>
    </div>`}
  </article>`;
}

function renderPlayerPasswordGate(p) {
  const code = typeof playerCode === 'function' ? playerCode(p.id) : p.id;
  return `<div class="playerLockGateWrap">
    <article class="playerLockCard">
      <div class="playerLockHeader">
        <img class="playerLockAvatar" src="${esc(playerPhotoUrl(p.image))}" alt="${esc(mini(p.name))}" onerror="this.onerror=null;this.src='${RDM_FALLBACK_LOGO}'">
        <div>
          <span class="sectionKicker">Protected Player Portal</span>
          <h2>${esc(mini(p.name))}</h2>
          <p>${esc(miniId(p.id))} · ${esc(code)}${p.jersey ? ' · #' + esc(p.jersey) : ''} · ${esc(mini(p.role))}</p>
        </div>
      </div>
      <p class="playerLockDesc">Enter your personal player password to edit your profile photo, bio, jersey number, social links, and matchday availability. Changes sync live to both Website and Android APK.</p>
      <form id="rdmPlayerUnlockForm" class="playerLockForm">
        <label class="playerLockField">
          <span>Player Password</span>
          <div class="playerPwInputRow">
            <input id="rdmPlayerPwInput" type="password" required autocomplete="current-password" placeholder="Enter your password">
            <button type="button" class="secondary" id="rdmPlayerPwToggle">Show</button>
          </div>
        </label>
        <p id="rdmPlayerLockError" class="playerLockError" hidden></p>
        <div class="playerLockActions">
          <button type="submit" class="primary" id="rdmPlayerUnlockBtn">Unlock Profile</button>
          <a class="secondary" href="./">Public Website</a>
          <a class="secondary" href="./portals.html">All Portals</a>
        </div>
      </form>
    </article>
  </div>`;
}

function renderAdminPasswordGate() {
  return `<div class="playerLockGateWrap">
    <article class="playerLockCard adminLockCard">
      <div class="playerLockHeader">
        <img class="playerLockAvatar" src="${RDM_FALLBACK_LOGO}" alt="RDM Official Logo">
        <div>
          <span class="sectionKicker">Protected Management Access</span>
          <h2>Admin Command Workspace</h2>
          <p>Rehan Dominators Mahuawan · Full Team &amp; Squad Control</p>
        </div>
      </div>
      <p class="playerLockDesc">Enter the Admin Password to unlock fixtures, scorecards, squad profiles, tournaments, honours, gallery, branding, and private access links. Opening Admin Panel from the Portals Hub always requires password verification.</p>
      <form id="rdmAdminUnlockForm" class="playerLockForm">
        <label class="playerLockField">
          <span>Admin Password</span>
          <div class="playerPwInputRow">
            <input id="rdmAdminPwInput" type="password" required autocomplete="current-password" placeholder="Enter admin password">
            <button type="button" class="secondary" id="rdmAdminPwToggle">Show</button>
          </div>
        </label>
        <p id="rdmAdminLockError" class="playerLockError" hidden></p>
        <div class="playerLockActions">
          <button type="submit" class="primary" id="rdmAdminUnlockBtn">Unlock Admin Panel</button>
          <a class="secondary" href="./">Public Website</a>
          <a class="secondary" href="./portals.html">Portals Directory</a>
        </div>
      </form>
    </article>
  </div>`;
}
window.renderAdminPasswordGate = renderAdminPasswordGate;

const _baseAdminRenderForGate = window.renderAdmin;
window.renderAdmin = function () {
  const body = q('#adminBody');
  if (!body) return;
  if (window.__rdmUrlKeyRole === 'admin' && typeof window.rdmIsAdminUnlocked === 'function' && !window.rdmIsAdminUnlocked()) {
    delete body.dataset.v61Ready;
    body.innerHTML = renderAdminPasswordGate();
    const form = document.getElementById('rdmAdminUnlockForm');
    const pwInput = document.getElementById('rdmAdminPwInput');
    const toggleBtn = document.getElementById('rdmAdminPwToggle');
    const errEl = document.getElementById('rdmAdminLockError');
    const submitBtn = document.getElementById('rdmAdminUnlockBtn');
    toggleBtn?.addEventListener('click', () => {
      if (!pwInput) return;
      const show = pwInput.type === 'password';
      pwInput.type = show ? 'text' : 'password';
      toggleBtn.textContent = show ? 'Hide' : 'Show';
    });
    form?.addEventListener('submit', async e => {
      e.preventDefault();
      const val = pwInput?.value || '';
      if (submitBtn) submitBtn.disabled = true;
      if (errEl) errEl.hidden = true;
      const ok = await window.rdmVerifyAdminPassword?.(val);
      if (ok) {
        toast?.('Admin Panel unlocked');
      } else {
        if (errEl) {
          errEl.textContent = 'Incorrect Admin Password. Please try again.';
          errEl.hidden = false;
        }
        if (submitBtn) submitBtn.disabled = false;
        pwInput?.focus();
      }
    });
    return;
  }
  _baseAdminRenderForGate?.();
};

render = function () {
  q('#players').innerHTML = D.players.map(p => {
    const n = (p.name || '').toUpperCase();
    const lead = n === 'REHAN AKHTAR' ? 'Captain' : n === 'SAIF ALI' ? 'Vice-Captain' : n === 'SOAIB AKHTAR' ? 'Wicket-Keeper' : '';
    const expanded = !!window.__rdmExpandedStats?.has(p.id);
    return `<article class="player clickablePlayer ${expanded ? 'is-stats-open' : ''}" data-player-id="${esc(p.id)}" onclick="openPlayerProfile('${esc(p.id)}')">
      <div class="playerHeadWrap">
        <div class="photo"><img src="${esc(playerPhotoUrl(p.image))}" alt="${esc(mini(p.name))}" onerror="this.onerror=null;this.src='${RDM_FALLBACK_LOGO}'"></div>
        <div class="pbody">
          ${lead ? `<div class="leadershipBadge ${lead === 'Vice-Captain' ? 'vice' : lead === 'Wicket-Keeper' ? 'keeper' : ''}">${esc(mini(lead))}</div>` : ''}
          <span class="simplePlayerId">${esc(miniId(p.id))}${p.jersey ? ' · #' + esc(p.jersey) : ''}</span>
          <h3>${esc(mini(p.name))}</h3>
          <b>${esc(mini(p.role))}</b>
          <p>${esc(mini(p.detail))}</p>
          ${p.nick ? `<p class="squadNick">Nickname · ${esc(mini(p.nick))}</p>` : ''}
        </div>
      </div>
      <div class="squadCardActions">
        <button type="button" class="tinyBtn squadStatsToggleBtn ${expanded ? 'active' : ''}" data-toggle-stats="${esc(p.id)}" aria-expanded="${expanded}" aria-controls="squad-stats-${esc(p.id)}">
          <span>${expanded ? 'Hide Stats' : 'View Stats'}</span>
        </button>
        <button type="button" class="tinyBtn squadShareBtn" data-share-player="${esc(p.id)}" aria-label="Share ${esc(mini(p.name))} profile">
          <span>Share</span>
        </button>
        ${rdmAdmin() ? `<button type="button" class="tinyBtn squadEditFab" onclick="event.stopPropagation();openSquadEditMenu('${esc(p.id)}')">Edit</button>` : ''}
      </div>
      ${squadStatsHtml(p, expanded)}
    </article>`;
  }).join('');

  q('#honourList').innerHTML = D.honours.map((h, i) => {
    const yr = String(h.year || '').trim();
    const isWin = /win|champ/i.test(String(h.title || ''));
    const safeImg = esc(h.image || RDM_FALLBACK_LOGO);
    const custom = String(h.story || h.detail || h.note || '').trim();
    const status = (yr === '2024' && isWin) ? 'Champion' : (yr === '2025' && isWin) ? '2× Champion' : (yr === '2026' && !isWin) ? 'Finalist' : (isWin ? 'Champion' : 'Honour');
    const story = custom || (
      (yr === '2024' && isWin) ? 'Inaugural MPL title triumph in Gopalganj that launched Rehan Dominators Mahuawan’s winning legacy.' :
      (yr === '2025' && isWin) ? 'Back-to-back championship defence powered by RDM’s united 17-player squad in Mahuawan Premier League Season 2.' :
      (yr === '2026' && !isWin) ? 'Reached the championship final and secured Runner-Up honours to extend RDM’s silverware streak.' :
      'Official team silverware earned by Rehan Dominators Mahuawan in competitive tournament play.'
    );
    const chips = (yr === '2024' && isWin) ? ['MPL Season 1', 'First Title'] :
      (yr === '2025' && isWin) ? ['MPL Season 2', 'Title Defended'] :
      (yr === '2026' && !isWin) ? ['2026 Campaign', 'Silver Medal'] :
      [yr || 'Official', isWin ? 'Title Winner' : 'Podium Finish'];
    return `<article class="honour ${isWin ? 'is-winner' : 'is-runner'} ${i === 1 ? 'is-featured' : ''}">
      <div class="trophy" onclick="zoom('${safeImg}')"><img src="${safeImg}" alt="${esc(mini((yr ? yr + ' ' : '') + h.title))}"></div>
      <div class="honourMeta">
        <div class="honourBadgeRow">
          <span class="honourYearPill">${esc(yr)}</span>
          <span class="honourStatusTag">${esc(status)}</span>
        </div>
        <h3>${esc(mini(h.title))}</h3>
        <p class="honourSub">${esc(mini(h.sub))}</p>
        <p class="honourStory">${esc(story)}</p>
        <div class="honourChipRow">${chips.map(c => `<span class="honourMetaChip">${esc(c)}</span>`).join('')}</div>
        ${rdmAdmin() ? `<div class="honourAdminActions"><button type="button" class="tinyBtn" onclick="editHonour(${i})">Edit</button><button type="button" class="tinyBtn deleteBtn" onclick="removeItem('honours',${i})">Delete</button></div>` : ''}
      </div>
    </article>`;
  }).join('');

  q('#matchList').innerHTML = D.matches.length
    ? D.matches.map((m, i) => `<article class="card"><h3>${esc(mini(m.opponent))}</h3><p>${esc(mini(m.date))} · ${esc(mini(m.venue))}</p><p>${esc(mini(m.note))}</p>${rdmAdmin() ? `<button class="tinyBtn deleteBtn" onclick="removeItem('matches',${i})">Delete</button>` : ''}</article>`).join('')
    : '<div class="empty">No match added yet</div>';

  q('#newsList').innerHTML = D.news.length
    ? D.news.map((n, i) => `<article class="card"><h3>${esc(mini(n.title))}</h3><p>${esc(mini(n.text))}</p>${rdmAdmin() ? `<button class="tinyBtn deleteBtn" onclick="removeItem('news',${i})">Delete</button>` : ''}</article>`).join('')
    : '<div class="empty">No announcement yet</div>';

  q('#galleryList').innerHTML = D.gallery.length
    ? D.gallery.map((g, i) => `<figure><img src="${esc(g.image)}" onclick="zoom(this.src)"><figcaption>${esc(mini(g.caption || 'RDM Memory'))}</figcaption>${rdmAdmin() ? `<button class="tinyBtn deleteBtn" onclick="removeItem('gallery',${i})">Delete</button>` : ''}</figure>`).join('')
    : '<div class="empty">No gallery photo added yet</div>';

  q('#socialList').innerHTML = D.socials.map((o, i) => {
    o = Array.isArray(o) ? { name: o[0], url: o[1], icon: '' } : o;
    const svg = window.rdmSocialSvg?.(o.name) || '';
    const globeSvg = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
    const media = svg || ((o.image && !/CRICKET_YOUR_TAGLINE_HERE|logo\.jpg/i.test(o.image))
      ? `<img src="${esc(o.image)}" alt="${esc(o.name)}">`
      : globeSvg);
    const titleText = String(o.displayName || o.name || '').trim();
    const rawName = String(o.name || '').trim();
    const showPlatform = Boolean(rawName && titleText && rawName.toLowerCase() !== titleText.toLowerCase());
    const open = o.url
      ? `<a class="primary socialAction" href="${esc(safeUrl(o.url))}" target="_blank" rel="noopener">Open</a>`
      : `<button class="secondary socialAction" disabled>Pending</button>`;
    return `<article class="socialCard">
      <div class="socialIcon">${media}</div>
      <div class="socialCardMeta">
        <h3>${esc(mini(titleText || 'Channel'))}</h3>
        ${showPlatform ? `<p class="socialPlatform">${esc(mini(rawName))}</p>` : ''}
      </div>
      <div class="socialActions">${open}${rdmAdmin() ? `<button class="tinyBtn socialAction" onclick="editSocial(${i})">Edit</button><button class="tinyBtn socialAction danger" onclick="removeItem('socials',${i})">Delete</button>` : ''}</div>
    </article>`;
  }).join('');

  const mp = q('#metricPlayersCount');
  if (mp && Array.isArray(D.players)) mp.textContent = D.players.length;
  const mh = q('#metricHonoursCount');
  if (mh && Array.isArray(D.honours)) mh.textContent = D.honours.length;
  updateAuthUI();
};

renderProfile = function () {
  const p = rdmPlayer();
  const body = q('#profileBody');
  if (!p || !body) return;

  if (!rdmPlayerUnlockedNow(p.id)) {
    body.innerHTML = renderPlayerPasswordGate(p);
    const form = document.getElementById('rdmPlayerUnlockForm');
    const pwInput = document.getElementById('rdmPlayerPwInput');
    const toggleBtn = document.getElementById('rdmPlayerPwToggle');
    const errEl = document.getElementById('rdmPlayerLockError');
    const submitBtn = document.getElementById('rdmPlayerUnlockBtn');

    toggleBtn?.addEventListener('click', () => {
      if (!pwInput) return;
      const show = pwInput.type === 'password';
      pwInput.type = show ? 'text' : 'password';
      toggleBtn.textContent = show ? 'Hide' : 'Show';
    });

    form?.addEventListener('submit', async e => {
      e.preventDefault();
      const val = pwInput?.value || '';
      if (submitBtn) submitBtn.disabled = true;
      if (errEl) errEl.hidden = true;
      const ok = await window.rdmVerifyPlayerPassword?.(p.id, val);
      if (ok) {
        toast?.('Profile unlocked · Live Sync Active');
        renderProfile();
      } else {
        if (errEl) {
          errEl.textContent = 'Incorrect password for ' + mini(p.name) + '. Please try again.';
          errEl.hidden = false;
        }
        if (submitBtn) submitBtn.disabled = false;
        pwInput?.focus();
      }
    });
    return;
  }

  const av = (typeof XD !== 'undefined' && Array.isArray(XD.availability)) ? XD.availability.find(z => z.playerId === p.id) : null;
  const st = (typeof XD !== 'undefined' && Array.isArray(XD.stats)) ? (XD.stats.find(z => z.playerId === p.id) || {}) : {};
  const status = (av?.status || 'NOT SET').toUpperCase();
  const n = v => Number(v || 0) || 0;
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const pKey = norm(p.name), idKey = norm(p.id);
  const potmCount = Math.max(
    (D.matches || []).filter(m => { const pm = norm(m.potm); return pm && ((pKey && pm.includes(pKey)) || (idKey && pm.includes(idKey))); }).length,
    ((typeof XD !== 'undefined' ? XD.achievements : []) || []).filter(a => /player of the match|potm/i.test(`${a.title || ''} ${a.detail || ''}`) && ((pKey && norm(a.playerName).includes(pKey)) || (idKey && norm(a.playerName).includes(idKey)))).length
  );
  const mvpPts = n(st.runs) + n(st.fours) + n(st.sixes) * 2 + n(st.fifties) * 15 + n(st.hundreds) * 35 + n(st.wickets) * 22 + n(st.runOuts) * 8 + potmCount * 30;
  const hasPending = !!rdmGetOverrides()?.playerProfiles?.[p.id]?._pending;
  const pinSet = Boolean(window.rdmHasPlayerEditPin?.(p.id));
  const pinOpen = Boolean(window.rdmIsPlayerEditPinUnlocked?.(p.id));
  const extras = `<div class="playerPortalExtras">
    <section class="playerPortalCard playerPinCard">
      <div class="playerPinHead">
        <div>
          <span class="sectionKicker">Edit Security Lock</span>
          <h3>4-Digit Profile Edit PIN</h3>
          <p class="mutedMini">${pinSet ? (pinOpen ? 'Editing unlocked for this session — lock anytime.' : 'Locked — 4-digit PIN required before any profile edit.') : 'Add an extra 4-digit PIN alongside your Player Password before any edits.'}</p>
        </div>
        <span class="pinStatusBadge ${pinSet ? (pinOpen ? 'is-unlocked' : 'is-locked') : 'is-off'}">${pinSet ? (pinOpen ? 'PIN Unlocked' : 'PIN Locked') : 'PIN Off'}</span>
      </div>
      <div class="playerPinActions">
        ${pinSet ? `
          <button type="button" class="primary" onclick="window.rdmTogglePlayerEditPinLock?.('${esc(p.id)}')">${pinOpen ? 'Lock Editing' : 'Unlock Editing'}</button>
          <button type="button" class="secondary" onclick="window.rdmOpenPlayerPinManageModal?.('${esc(p.id)}','change')">Change PIN</button>
          <button type="button" class="secondary danger" onclick="window.rdmOpenPlayerPinManageModal?.('${esc(p.id)}','remove')">Remove PIN</button>
        ` : `
          <button type="button" class="primary" onclick="window.rdmOpenPlayerPinManageModal?.('${esc(p.id)}','setup')">Set 4-Digit Edit PIN</button>
        `}
      </div>
    </section>
    <section class="playerPortalCard">
      <div class="playerPortalAvailRow">
        <div>
          <span class="sectionKicker">Matchday Status</span>
          <h3>My Match Availability</h3>
          <b class="availBadge ${status === 'AVAILABLE' ? 'available' : status === 'UNAVAILABLE' ? 'unavailable' : ''}">${esc(mini(status))}</b>
        </div>
        <div class="playerAvailSegmented" role="group" aria-label="Set matchday availability">
          <button type="button" class="${status === 'AVAILABLE' ? 'primary active' : 'secondary'}" onclick="rdmSetPlayerAvailability('${esc(p.id)}','AVAILABLE')">Available</button>
          <button type="button" class="${status === 'UNAVAILABLE' ? 'primary active' : 'secondary'}" onclick="rdmSetPlayerAvailability('${esc(p.id)}','UNAVAILABLE')">Unavailable</button>
        </div>
      </div>
    </section>
    <section class="playerPortalCard">
      <div class="sectionHead subHead" style="margin-top:0;">
        <div><span>Performance</span><h3>My Career Statistics</h3></div>
        <button type="button" class="secondary" onclick="window.openPlayerComparison?.('${esc(p.id)}')">Compare Stats</button>
      </div>
      <div class="playerPortalStatsGrid">
        <b>${n(st.matches)}<small>Matches</small></b>
        <b>${n(st.runs)}<small>Runs</small></b>
        <b>${n(st.ballsFaced)}<small>Balls Faced</small></b>
        <b>${n(st.highScore)}<small>High Score</small></b>
        <b>${n(st.wickets)}<small>Wickets</small></b>
        <b>${mvpPts}<small>MVP Points</small></b>
        <b>${n(st.fours)} / ${n(st.sixes)}<small>4s / 6s</small></b>
        <b>${n(st.fifties)} / ${n(st.hundreds)}<small>50s / 100s</small></b>
        <b>${n(st.strikeRate)}<small>Strike Rate</small></b>
        <b>${esc(st.bestBowling || '—')}<small>Best Bowling</small></b>
        <b>${n(st.economy)}<small>Economy</small></b>
        <b>${n(st.runOuts)}<small>Run Outs</small></b>
      </div>
      ${st.last5 || st.season ? `<p class="squadStatLines">${st.last5 ? `Last 5 Form: ${esc(st.last5)} · ` : ''}Season: ${esc(st.season || '2027')}${potmCount ? ` · ${potmCount} POTM` : ''}</p>` : ''}
    </section>
  </div>`;
  body.innerHTML = `<div class="playerSyncStatusBanner">
    <span>${hasPending ? 'Saved Locally · Waiting for Cloud Sync Permissions' : 'Cloud Sync Connected · Changes update Website & Android APK'}</span>
    <div class="playerSyncStatusBtns">
      <button type="button" class="secondary" onclick="rdmLockPlayer('${esc(p.id)}')">Lock Profile</button>
    </div>
  </div>` + profileHtml(p, true) + extras;
  window.rdmSyncInstallButtons?.();
};

function rdmBuildFourDigitPinControl(id, { label = '4-Digit Edit PIN', allowReveal = true } = {}) {
  return `
    <label class="playerLockField">
      <span>${esc(label)}</span>
      <div class="playerPwInputRow">
        <div class="pinSlotsWrap" data-pin-wrap="${esc(id)}">
          <div class="pinDotsTrack" aria-hidden="true">
            <div class="pinDigitBox is-active" data-pin-slot="0"></div>
            <div class="pinDigitBox" data-pin-slot="1"></div>
            <div class="pinDigitBox" data-pin-slot="2"></div>
            <div class="pinDigitBox" data-pin-slot="3"></div>
          </div>
          <input id="${esc(id)}" class="pinSlotsOverlayInput" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" aria-label="${esc(label)}" required>
        </div>
        ${allowReveal ? `<button type="button" class="secondary" data-pin-reveal="${esc(id)}" style="min-width:74px;">Show</button>` : ''}
      </div>
    </label>
  `;
}

function rdmWireFourDigitPinControl(rootEl, id, onValueChange) {
  const input = rootEl.querySelector(`#${id}`);
  const wrap = rootEl.querySelector(`[data-pin-wrap="${id}"]`);
  const revealBtn = rootEl.querySelector(`[data-pin-reveal="${id}"]`);
  const boxes = Array.from(wrap?.querySelectorAll('[data-pin-slot]') || []);
  let revealed = false;

  const syncVisual = () => {
    const val = window.rdmNormalizePinInput?.(input?.value || '') || String(input?.value || '').replace(/\D+/g, '').slice(0, 4);
    if (input && input.value !== val) input.value = val;
    boxes.forEach((box, idx) => {
      const ch = val[idx] || '';
      box.textContent = ch ? (revealed ? ch : '•') : '';
      box.classList.toggle('is-filled', Boolean(ch));
      box.classList.toggle('is-active', idx === Math.min(val.length, 3));
    });
  };

  input?.addEventListener('input', () => {
    syncVisual();
    if (typeof onValueChange === 'function') onValueChange(input.value);
  });
  input?.addEventListener('focus', () => { wrap?.classList.add('is-focused'); syncVisual(); });
  input?.addEventListener('blur', () => { wrap?.classList.remove('is-focused'); });
  revealBtn?.addEventListener('click', () => {
    revealed = !revealed;
    if (input) input.type = revealed ? 'text' : 'password';
    revealBtn.textContent = revealed ? 'Hide' : 'Show';
    syncVisual();
    input?.focus();
  });
  syncVisual();
  return { input, syncVisual };
}

window.rdmOpenPlayerPinVerifyModal = function (playerId, onUnlocked) {
  const p = D.players.find(x => x.id === playerId) || rdmPlayer();
  if (!p) return;
  document.getElementById('rdmWebPinVerifyModal')?.remove();
  const m = document.createElement('div');
  m.id = 'rdmWebPinVerifyModal';
  m.className = 'modal show profileEditOverlay';
  m.innerHTML = `<div class="dialog rdmUnifiedDialog playerLockCard" role="dialog" aria-modal="true" aria-label="Enter 4-Digit Edit PIN">
    <button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
    <span class="sectionKicker">Edit Security PIN</span>
    <h2>${esc(mini(p.name))}</h2>
    <p class="playerLockDesc">Enter your 4-digit Edit PIN to unlock profile modifications for this session.</p>
    <div class="pinSecurityShieldRow">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
      <span>Editing stays unlocked for 15 minutes and locks automatically on sign-out.</span>
    </div>
    <form id="rdmWebPinVerifyForm" class="playerLockForm">
      ${rdmBuildFourDigitPinControl('rdmWebPinVerifyInput', { label: '4-Digit Profile Edit PIN', allowReveal: true })}
      <p id="rdmWebPinVerifyErr" class="playerLockError" hidden></p>
      <div class="playerLockActions">
        <button type="submit" class="primary" id="rdmWebPinVerifySubmit">Unlock Editing</button>
        <button type="button" class="secondary" data-cancel-pin-verify>Cancel</button>
      </div>
      <button type="button" class="pinForgotLinkBtn" id="rdmWebPinForgotBtn">Forgot PIN? Reset with Player Password</button>
    </form>
  </div>`;
  document.body.appendChild(m);
  let timer = null;
  const close = () => { clearInterval(timer); m.remove(); };
  m.querySelector('.close').onclick = close;
  m.querySelector('[data-cancel-pin-verify]').onclick = close;
  m.addEventListener('click', e => { if (e.target === m) close(); });

  const form = document.getElementById('rdmWebPinVerifyForm');
  const errEl = document.getElementById('rdmWebPinVerifyErr');
  const submitBtn = document.getElementById('rdmWebPinVerifySubmit');
  const { input: inp, syncVisual } = rdmWireFourDigitPinControl(m, 'rdmWebPinVerifyInput', () => {
    if ((window.rdmGetEditPinLockoutSeconds?.(p.id) || 0) <= 0) errEl.hidden = true;
  });

  const syncLock = () => {
    const sec = window.rdmGetEditPinLockoutSeconds?.(p.id) || 0;
    if (sec > 0) {
      errEl.textContent = `Too many wrong attempts. Try again in ${sec}s or reset PIN with your Password.`;
      errEl.hidden = false;
      submitBtn.disabled = true;
    } else if (submitBtn.disabled && !timer) {
      submitBtn.disabled = false;
    }
    return sec;
  };
  if (syncLock() > 0) {
    timer = setInterval(() => {
      if (!m.isConnected) return clearInterval(timer);
      if (syncLock() <= 0) { clearInterval(timer); timer = null; errEl.hidden = true; submitBtn.disabled = false; }
    }, 1000);
  }
  document.getElementById('rdmWebPinForgotBtn')?.addEventListener('click', () => {
    close();
    window.rdmOpenPlayerPinManageModal(p.id, 'reset');
  });
  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const cleaned = window.rdmNormalizePinInput?.(inp?.value || '') || '';
    if (inp) inp.value = cleaned;
    syncVisual();
    if (!/^\d{4}$/.test(cleaned)) {
      errEl.textContent = 'Enter your 4-digit numeric PIN.';
      errEl.hidden = false;
      inp?.focus();
      return;
    }
    submitBtn.disabled = true;
    const res = await window.rdmVerifyPlayerEditPin?.(p.id, cleaned);
    if (res?.ok) {
      close();
      renderProfile();
      toast?.('Editing unlocked');
      if (typeof onUnlocked === 'function') onUnlocked();
      return;
    }
    if (res?.code === 'LOCKED_OUT') {
      clearInterval(timer);
      syncLock();
      timer = setInterval(() => {
        if (!m.isConnected) return clearInterval(timer);
        if (syncLock() <= 0) { clearInterval(timer); timer = null; errEl.hidden = true; submitBtn.disabled = false; }
      }, 1000);
    } else {
      errEl.textContent = `Incorrect PIN. ${res?.attemptsLeft ?? 0} attempt${res?.attemptsLeft === 1 ? '' : 's'} remaining.`;
      errEl.hidden = false;
      submitBtn.disabled = false;
      if (inp) inp.value = '';
      syncVisual();
      inp?.focus();
    }
  });
  setTimeout(() => inp?.focus(), 40);
};

window.rdmOpenPlayerPinManageModal = function (playerId, mode = 'setup') {
  const p = D.players.find(x => x.id === playerId) || rdmPlayer();
  if (!p) return;
  document.getElementById('rdmWebPinManageModal')?.remove();
  const isRemove = mode === 'remove';
  const titles = { setup: 'Set 4-Digit Edit PIN', change: 'Change 4-Digit Edit PIN', reset: 'Reset Forgotten Edit PIN', remove: 'Remove 4-Digit Edit PIN' };
  const m = document.createElement('div');
  m.id = 'rdmWebPinManageModal';
  m.className = 'modal show profileEditOverlay';
  m.innerHTML = `<div class="dialog rdmUnifiedDialog playerLockCard" role="dialog" aria-modal="true" aria-label="${esc(titles[mode] || 'Edit PIN Security')}">
    <button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
    <span class="sectionKicker">Security Settings</span>
    <h2>${esc(titles[mode] || '4-Digit Edit PIN')}</h2>
    <p class="playerLockDesc">${isRemove ? 'Verify your Player Password to turn off the 4-digit Edit PIN lock.' : `${esc(mini(p.name))} · Verify your Player Password to save a 4-digit numeric PIN for profile edits.`}</p>
    <div class="pinSecurityShieldRow">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
      <span>Only salted SHA-256 PIN hashes are stored — your plain PIN is never saved or transmitted.</span>
    </div>
    <form id="rdmWebPinManageForm" class="playerLockForm">
      <label class="playerLockField">
        <span>Player Password (Required)</span>
        <div class="playerPwInputRow">
          <input id="rdmWebPinManagePw" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
          <button type="button" class="secondary" id="rdmWebPinManagePwToggle" style="min-width:74px;">Show</button>
        </div>
      </label>
      ${isRemove ? '' : `
        ${rdmBuildFourDigitPinControl('rdmWebPinNew', { label: mode === 'setup' ? 'New 4-Digit Edit PIN' : 'New 4-Digit PIN', allowReveal: true })}
        ${rdmBuildFourDigitPinControl('rdmWebPinConf', { label: 'Confirm 4-Digit PIN', allowReveal: false })}
        <label class="remember">
          <input type="checkbox" id="rdmWebPinCloudSync" checked>
          <span>Sync encrypted PIN hash across my devices (Cloud Sync)</span>
        </label>
      `}
      <p id="rdmWebPinManageErr" class="playerLockError" hidden></p>
      <div class="playerLockActions">
        <button type="submit" class="primary ${isRemove ? 'danger' : ''}" id="rdmWebPinManageSubmit">${isRemove ? 'Remove PIN' : 'Save 4-Digit PIN'}</button>
        <button type="button" class="secondary" data-cancel-pin-manage>Cancel</button>
      </div>
    </form>
  </div>`;
  document.body.appendChild(m);
  const close = () => m.remove();
  m.querySelector('.close').onclick = close;
  m.querySelector('[data-cancel-pin-manage]').onclick = close;
  m.addEventListener('click', e => { if (e.target === m) close(); });

  const pwEl = document.getElementById('rdmWebPinManagePw');
  const pwToggle = document.getElementById('rdmWebPinManagePwToggle');
  const errEl = document.getElementById('rdmWebPinManageErr');
  const submitBtn = document.getElementById('rdmWebPinManageSubmit');
  const cloudSyncCheck = document.getElementById('rdmWebPinCloudSync');

  pwToggle?.addEventListener('click', () => {
    if (!pwEl) return;
    const show = pwEl.type === 'password';
    pwEl.type = show ? 'text' : 'password';
    pwToggle.textContent = show ? 'Hide' : 'Show';
  });

  const pinNewCtrl = !isRemove ? rdmWireFourDigitPinControl(m, 'rdmWebPinNew', () => { errEl.hidden = true; }) : null;
  const pinConfCtrl = !isRemove ? rdmWireFourDigitPinControl(m, 'rdmWebPinConf', () => { errEl.hidden = true; }) : null;
  const newEl = pinNewCtrl?.input;
  const confEl = pinConfCtrl?.input;

  document.getElementById('rdmWebPinManageForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    errEl.hidden = true;
    const pw = pwEl?.value || '';
    let cleanPin = '';
    if (!isRemove) {
      cleanPin = window.rdmNormalizePinInput?.(newEl?.value || '') || '';
      const confPin = window.rdmNormalizePinInput?.(confEl?.value || '') || '';
      if (!/^\d{4}$/.test(cleanPin)) {
        errEl.textContent = 'Enter a valid 4-digit numeric PIN.';
        errEl.hidden = false;
        newEl?.focus();
        return;
      }
      if (cleanPin !== confPin) {
        errEl.textContent = 'PIN confirmation does not match.';
        errEl.hidden = false;
        confEl?.focus();
        return;
      }
    }
    submitBtn.disabled = true;
    const pwOk = await window.rdmVerifyPlayerPasswordOnly?.(p.id, pw);
    if (!pwOk) {
      errEl.textContent = 'Incorrect Player Password.';
      errEl.hidden = false;
      submitBtn.disabled = false;
      pwEl?.focus();
      return;
    }
    if (isRemove) {
      window.rdmRemovePlayerEditPin?.(p.id);
      if (typeof window.rdmSavePlayerCloudPinHash === 'function') {
        await window.rdmSavePlayerCloudPinHash(p.id, '').catch(() => {});
      }
      close();
      renderProfile();
      toast?.('Edit PIN lock removed');
    } else {
      const savedToken = await window.rdmSetPlayerEditPin?.(p.id, cleanPin, {
        cloudSync: Boolean(cloudSyncCheck?.checked)
      });
      if (cloudSyncCheck?.checked && typeof savedToken === 'string' && typeof window.rdmSavePlayerCloudPinHash === 'function') {
        await window.rdmSavePlayerCloudPinHash(p.id, savedToken).catch(() => {});
      }
      close();
      renderProfile();
      toast?.(mode === 'setup' ? '4-digit Edit PIN enabled' : '4-digit Edit PIN updated');
    }
  });
  setTimeout(() => pwEl?.focus(), 40);
};

window.rdmTogglePlayerEditPinLock = function (playerId) {
  if (window.rdmIsPlayerEditPinUnlocked?.(playerId)) {
    window.rdmLockPlayerEditPin?.(playerId);
    renderProfile();
    toast?.('Editing locked with 4-digit PIN');
  } else {
    window.rdmOpenPlayerPinVerifyModal(playerId);
  }
};

window.rdmRequirePlayerEditPin = function (playerId, onUnlocked) {
  if (!window.rdmNeedsPlayerEditPin?.(playerId)) return true;
  window.rdmOpenPlayerPinVerifyModal(playerId, onUnlocked);
  return false;
};

window.rdmSetPlayerAvailability = async function (id, nextStatus) {
  const canSelf = window.__rdmUrlKeyRole === 'player' && session?.mode === 'player' && session.playerId === id && rdmPlayerUnlockedNow(id);
  if (!rdmAdmin() && !canSelf) return toast?.('Unlock profile first');
  if (!rdmAdmin() && !window.rdmRequirePlayerEditPin(id, () => window.rdmSetPlayerAvailability(id, nextStatus))) return;
  const status = String(nextStatus || 'AVAILABLE').toUpperCase();
  if (!['AVAILABLE', 'UNAVAILABLE'].includes(status)) return;
  const payload = { playerId: id, status };
  const rec = { ...payload, _docId: id };
  if (typeof XD !== 'undefined' && Array.isArray(XD.availability)) {
    const idx = XD.availability.findIndex(z => z.playerId === id);
    if (idx >= 0) XD.availability[idx] = rec;
    else XD.availability.push(rec);
  }
  let synced = true;
  try {
    await rdmDB.collection('Availability').doc(id).set(rdmPrepareFirestorePayload('Availability', payload), { merge: true });
    window.xClearOverride?.('availability', true);
  } catch (err) {
    synced = false;
    window.xSaveOverride?.('availability', XD?.availability || [rec], true);
    rdmReportWriteError(err, 'Availability sync');
  }
  window.xrender?.();
  if (session?.mode === 'player') window.renderProfile?.();
  window.refreshAdminSectionManager?.();
  if (synced) toast?.('Availability set to ' + mini(status));
};

window.openPlayerProfile = id => {
  const p = D.players.find(x => x.id === id);
  if (!p) return;
  let m = q('#publicProfileModal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'publicProfileModal';
    m.className = 'modal rdmFsModal';
    m.innerHTML = '<div class="dialog publicDialog"><header class="rdmFsNavBar"><button class="close rdmFsBackBtn" type="button" aria-label="Back"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg></button><strong class="rdmFsNavTitle">Player Profile</strong><span class="rdmFsNavSpacer" aria-hidden="true"></span></header><div class="rdmFsBody" id="publicProfileBody"></div></div>';
    document.body.appendChild(m);
    m.querySelector('.close').onclick = () => m.classList.remove('show');
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('show'); });
  }
  const navTitle = m.querySelector('.rdmFsNavTitle');
  if (navTitle) navTitle.textContent = p.name || 'Player Profile';
  q('#publicProfileBody').innerHTML = profileHtml(p, false);
  const dlg = m.querySelector('.publicDialog');
  if (dlg) dlg.scrollTop = 0;
  m.classList.add('show');
};

function rdmOpenSimpleModal(title, fields, onSave) {
  if (typeof window.rdmUnifiedModal === 'function') return window.rdmUnifiedModal(title, fields, onSave);
  return null;
}
function closeProfileEditMenu() { document.getElementById('profileEditModal')?.remove(); }
function profileEditRows() {
  return `<div class="profileEditMenu show profileEditMenuModal">
    <button class="profileEditRow" type="button" onclick="runProfileEditAction('all')"><span>All</span><b>Edit Jersey, Nickname &amp; Bio</b><i>›</i></button>
    <button class="profileEditRow" type="button" onclick="runProfileEditAction('photo')"><span>Photo</span><b>Change Profile Photo</b><i>›</i></button>
    <button class="profileEditRow" type="button" onclick="runProfileEditAction('resetPhoto')"><span>Reset</span><b>Use RDM Logo as Photo</b><i>›</i></button>
    <button class="profileEditRow" type="button" onclick="runProfileEditAction('jersey')"><span>#</span><b>Jersey Number</b><i>›</i></button>
    <button class="profileEditRow" type="button" onclick="runProfileEditAction('nick')"><span>Tag</span><b>Nickname</b><i>›</i></button>
    <button class="profileEditRow" type="button" onclick="runProfileEditAction('bio')"><span>Bio</span><b>Player Bio</b><i>›</i></button>
    <button class="profileEditRow" type="button" onclick="runProfileEditAction('socials')"><span>Links</span><b>Official Socials</b><i>›</i></button>
  </div>`;
}
window.openProfileEditMenu = function () {
  const p = rdmPlayer();
  if (!p || !rdmPlayerUnlockedNow(p.id)) return toast?.('Unlock profile first');
  if (!rdmAdmin() && !window.rdmRequirePlayerEditPin(p.id, () => window.openProfileEditMenu())) return;
  closeProfileEditMenu();
  const m = document.createElement('div');
  m.id = 'profileEditModal';
  m.className = 'modal show profileEditOverlay';
  m.innerHTML = `<div class="dialog rdmUnifiedDialog profileEditDialog"><button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button><h2>Edit Profile</h2>${profileEditRows()}</div>`;
  document.body.appendChild(m);
  const c = m.querySelector('.close');
  if (c) c.onclick = () => closeProfileEditMenu();
  m.addEventListener('click', e => { if (e.target === m) closeProfileEditMenu(); });
  const dlg = m.querySelector('.profileEditDialog');
  requestAnimationFrame(() => { if (dlg) dlg.scrollTop = 0; });
};
window.runProfileEditAction = function (action) {
  closeProfileEditMenu();
  setTimeout(() => {
    if (action === 'all') return window.openFullProfileEdit();
    if (action === 'photo') return window.chooseDP?.();
    if (action === 'resetPhoto') return window.resetOwnPhoto?.();
    if (action === 'socials') return window.openOwnSocialManager?.();
    return window.selfEdit?.(action);
  }, 40);
};
window.openFullProfileEdit = async function () {
  const p = rdmPlayer();
  if (!p || !rdmPlayerUnlockedNow(p.id)) return toast?.('Unlock profile first');
  if (!rdmAdmin() && !window.rdmRequirePlayerEditPin(p.id, () => window.openFullProfileEdit())) return;
  return rdmOpenSimpleModal('Edit Profile Details', [
    { name: 'jersey', label: 'Jersey Number', value: p.jersey || '', placeholder: 'e.g. 08' },
    { name: 'nick', label: 'Nickname', value: p.nick || '', placeholder: 'Your nickname' },
    { name: 'bio', label: 'Bio', type: 'textarea', value: p.bio || '', rows: 5, placeholder: 'Short bio & playing style' }
  ], async d => {
    p.jersey = String(d.jersey || '').trim();
    p.nick = String(d.nick || '').trim();
    p.bio = String(d.bio || '').trim();
    const synced = await rdmProfileWrite(p);
    rdmRefresh();
    if (synced) toast('Profile saved & synced');
  });
};
window.resetOwnPhoto = async function () {
  const p = rdmPlayer();
  if (!p || !rdmPlayerUnlockedNow(p.id)) return;
  if (!rdmAdmin() && !window.rdmRequirePlayerEditPin(p.id, () => window.resetOwnPhoto())) return;
  p.image = '';
  const synced = await rdmProfileWrite(p, { image: '' });
  rdmRefresh();
  if (synced) toast('Photo reset to RDM logo');
};
window.selfEdit = async k => {
  const p = rdmPlayer();
  if (!p || !rdmPlayerUnlockedNow(p.id)) return;
  if (!rdmAdmin() && !window.rdmRequirePlayerEditPin(p.id, () => window.selfEdit(k))) return;
  const config = {
    jersey: { title: 'Edit Jersey Number', field: { name: 'value', label: 'Jersey Number', value: p.jersey || '' } },
    nick: { title: 'Edit Nickname', field: { name: 'value', label: 'Nickname', value: p.nick || '' } },
    bio: { title: 'Edit Bio', field: { name: 'value', label: 'Bio', type: 'textarea', value: p.bio || '', rows: 5 } }
  }[k];
  if (!config) return;
  return rdmOpenSimpleModal(config.title, [config.field], async d => {
    p[k] = String(d.value || '').trim();
    const synced = await rdmProfileWrite(p);
    rdmRefresh();
    if (synced) toast('Profile saved & synced');
  });
};
window.openOwnSocialManager = function () {
  const p = rdmPlayer();
  if (!p || !rdmPlayerUnlockedNow(p.id)) return;
  if (!rdmAdmin() && !window.rdmRequirePlayerEditPin(p.id, () => window.openOwnSocialManager())) return;
  document.getElementById('ownSocialManager')?.remove();
  const socials = (p.socials || []).map(socialObj);
  const m = document.createElement('div');
  m.id = 'ownSocialManager';
  m.className = 'modal show profileEditOverlay';
  m.innerHTML = `<div class="dialog rdmUnifiedDialog socialManagerDialog"><button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button><h2>Social Links</h2><div class="socialManagerList">${socials.length ? socials.map((s, i) => `<div class="socialManagerRow"><div class="socialManagerInfo"><b>${esc(mini(s.name || ('Social ' + (i + 1))))}</b>${s.url ? `<small>${esc(String(s.url).replace(/^https?:\/\/(www\.)?/i, '').slice(0, 44))}</small>` : ''}</div><div><button type="button" class="tinyBtn" data-edit="${i}">Edit</button><button type="button" class="tinyBtn danger" data-delete="${i}">Delete</button></div></div>`).join('') : '<p class="mutedMini">No social links added yet</p>'}</div>${socials.length < 3 ? '<button type="button" class="primary wide socialManagerAdd">+ Add Social Link</button>' : ''}</div>`;
  document.body.appendChild(m);
  const close = () => m.remove();
  m.querySelector('.close').onclick = close;
  m.onclick = e => { if (e.target === m) close(); };
  m.querySelector('.socialManagerAdd')?.addEventListener('click', () => { close(); window.addOwnSocial?.(); });
  m.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const i = +b.dataset.edit; close(); window.editOwnSocial?.(i); });
  m.querySelectorAll('[data-delete]').forEach(b => b.onclick = async () => { const i = +b.dataset.delete; close(); await window.deleteOwnSocial?.(i); });
};
window.addOwnSocial = async () => {
  const p = rdmPlayer();
  if (!p || !rdmPlayerUnlockedNow(p.id)) return;
  if (!rdmAdmin() && !window.rdmRequirePlayerEditPin(p.id, () => window.addOwnSocial())) return;
  if ((p.socials || []).length >= 3) return toast('Maximum 3 socials allowed');
  return rdmOpenSimpleModal('Add Social Link', [
    { name: 'name', label: 'Platform Name', placeholder: 'Instagram', required: true },
    { name: 'url', label: 'Profile URL', placeholder: 'https://...', required: true }
  ], async d => {
    if (!safeUrl(d.url)) { toast('Valid https:// link required'); throw new Error('VALIDATION'); }
    p.socials = [...(p.socials || []), { name: String(d.name).trim() || ('Social ' + ((p.socials || []).length + 1)), url: String(d.url).trim() }].slice(0, 3);
    const synced = await rdmProfileWrite(p);
    rdmRefresh();
    if (synced) toast('Social link added & synced');
  });
};
window.editOwnSocial = async i => {
  const p = rdmPlayer(), s = socialObj(p?.socials?.[i], i);
  if (!p || !s || !rdmPlayerUnlockedNow(p.id)) return;
  if (!rdmAdmin() && !window.rdmRequirePlayerEditPin(p.id, () => window.editOwnSocial(i))) return;
  return rdmOpenSimpleModal('Edit Social Link', [
    { name: 'name', label: 'Platform Name', value: s.name || '' },
    { name: 'url', label: 'Profile URL', value: s.url || '', placeholder: 'https://...', required: true }
  ], async d => {
    if (!safeUrl(d.url)) { toast('Valid https:// link required'); throw new Error('VALIDATION'); }
    p.socials[i] = { name: String(d.name || '').trim() || ('Social ' + (i + 1)), url: String(d.url).trim() };
    const synced = await rdmProfileWrite(p);
    rdmRefresh();
    if (synced) toast('Social link updated & synced');
  });
};
window.deleteOwnSocial = async i => {
  const p = rdmPlayer();
  if (!p || !rdmPlayerUnlockedNow(p.id)) return;
  if (!rdmAdmin() && !window.rdmRequirePlayerEditPin(p.id, () => window.deleteOwnSocial(i))) return;
  p.socials.splice(i, 1);
  const synced = await rdmProfileWrite(p);
  rdmRefresh();
  if (synced) toast('Social link deleted');
};

function rdmOpenDpPicker(targetId) {
  const p = D.players.find(x => x.id === targetId);
  if (!p) return toast?.('Player not found');
  rdmCropTarget = p.id;
  const prev = document.getElementById('rdmTempDpInput');
  if (prev) prev.remove();
  const inp = document.createElement('input');
  inp.id = 'rdmTempDpInput';
  inp.type = 'file';
  inp.accept = 'image/*';
  inp.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;pointer-events:none;';
  document.body.appendChild(inp);
  const cleanup = () => { setTimeout(() => { try { inp.remove(); } catch (_e) {} }, 1200); };
  inp.onchange = () => {
    const f = inp.files && inp.files[0];
    if (!f) { cleanup(); return; }
    const reader = new FileReader();
    reader.onerror = () => { toast?.('Could not read photo file'); cleanup(); };
    reader.onload = () => {
      const im = new Image();
      im.onerror = () => { toast?.('Invalid image file'); cleanup(); };
      im.onload = () => {
        const cm = q('#cropModal');
        if (typeof window.rdmOpenCropForImage === 'function') {
          window.rdmOpenCropForImage(im);
        } else {
          crop = { img: im, scale: 1, x: 0, y: 0, drag: false, lx: 0, ly: 0 };
          const z = q('#cropZoom');
          if (z) z.value = 1;
          if (cm) { cm.style.zIndex = '2400'; cm.classList.add('show'); }
          if (typeof drawCrop === 'function') drawCrop();
        }
        if (cm) {
          cm.style.zIndex = '2400';
          cm.classList.add('show');
          const closeBtn = cm.querySelector('.close');
          if (closeBtn) {
            closeBtn.onclick = () => {
              cm.classList.remove('show');
              rdmCropTarget = null;
            };
          }
        }
        cleanup();
      };
      im.src = reader.result;
    };
    reader.readAsDataURL(f);
  };
  inp.click();
}

window.chooseDP = () => {
  const p = rdmPlayer();
  if (!p || !rdmPlayerUnlockedNow(p.id)) return toast?.('Unlock profile first');
  if (!rdmAdmin() && !window.rdmRequirePlayerEditPin(p.id, () => window.chooseDP())) return;
  rdmOpenDpPicker(p.id);
};
window.adminChooseDP = id => {
  if (!rdmAdmin()) return toast?.('Admin only');
  rdmOpenDpPicker(id);
};
window.adminResetDP = async id => {
  if (!rdmAdmin()) return;
  const p = D.players.find(x => x.id === id);
  if (!p) return;
  p.image = '';
  await rdmProfileWrite(p, { image: '' });
  rdmRefresh();
  if (document.getElementById('adminPlayerProfileModal')?.classList.contains('show')) window.adminOpenPlayerProfile(id);
  toast('Photo reset to RDM logo');
};
q('#cropSave').onclick = async () => {
  const saveBtn = q('#cropSave');
  if (rdmCropTarget) {
    const isSelf = rdmPlayer()?.id === rdmCropTarget && rdmPlayerUnlockedNow(rdmCropTarget);
    if (!rdmAdmin() && !isSelf) return toast?.('Not allowed');
  } else if (!rdmPlayer() || !rdmPlayerUnlockedNow(rdmPlayer().id)) {
    return toast?.('Not allowed');
  }
  const p = D.players.find(x => x.id === (rdmCropTarget || rdmPlayer()?.id));
  if (!p || !crop.img) return toast?.('Please choose a photo first');
  const prevTxt = saveBtn ? saveBtn.textContent : 'Save Photo';
  if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = 'Saving...'; }
  const src = q('#cropCanvas'), out = document.createElement('canvas');
  out.width = 400;
  out.height = 400;
  const octx = out.getContext('2d');
  octx.fillStyle = '#FFFFFF';
  octx.fillRect(0, 0, 400, 400);
  octx.save();
  octx.beginPath();
  octx.arc(200, 200, 199, 0, Math.PI * 2);
  octx.clip();
  octx.drawImage(src, 0, 0, 400, 400);
  octx.restore();
  p.image = out.toDataURL('image/jpeg', 0.82);
  try {
    const synced = await rdmProfileWrite(p, { image: p.image });
    q('#cropModal')?.classList.remove('show');
    const editedId = p.id;
    rdmCropTarget = null;
    rdmRefresh();
    window.refreshAdminSectionManager?.();
    if (document.getElementById('adminPlayerProfileModal')?.classList.contains('show')) window.adminOpenPlayerProfile?.(editedId);
    if (document.getElementById('publicProfileModal')?.classList.contains('show')) window.openPlayerProfile?.(editedId);
    if (synced) toast('Photo saved & synced');
  } catch (e) {
    console.error(e);
    toast('Photo save failed');
  } finally {
    if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = prevTxt; }
  }
};

window.removeItem = async (k, i) => {
  if (!rdmAdmin()) return toast('Admin only');
  const item = D[k]?.[i], col = RCOL[k];
  if (!item || !col) return;
  const run = async () => {
    let failed = false;
    if (item._docId && !String(item._docId).startsWith('loc_')) {
      try {
        await rdmDB.collection(col).doc(item._docId).delete();
      } catch (err) {
        failed = true;
        rdmReportWriteError(err, 'Delete ' + col);
      }
    }
    D[k].splice(i, 1);
    if (failed) rdmSaveCollectionOverride(k, D[k]);
    rdmRefresh();
    window.refreshAdminSectionManager?.();
    toast('Deleted');
  };
  if (typeof window.rdmConfirmModal === 'function') {
    return window.rdmConfirmModal('Delete Item', 'This action cannot be undone.', run);
  }
  return run();
};

window.editPlayer = id => {
  if (!rdmAdmin()) return;
  if (typeof window.adminEditPlayerProfile === 'function') return window.adminEditPlayerProfile(id);
  openEdit('editPlayer', D.players.find(x => x.id === id));
};
window.editSocial = i => { if (rdmAdmin()) openEdit('editSocial', D.socials[i]); };
window.editHonour = i => {
  if (!rdmAdmin()) return;
  const h = typeof i === 'number' ? D.honours?.[i] : D.honours?.find(x => x._docId === i);
  if (h) openEdit('editHonour', h);
};
window.editGallery = id => {
  if (!rdmAdmin()) return;
  const g = D.gallery?.find(x => x._docId === id);
  if (g) openEdit('editGallery', g);
};
window.addNewsModal = () => {
  if (!rdmAdmin()) return toast('Admin only');
  openEdit('news');
};

openEdit = function (mode, obj = null) {
  if (!rdmAdmin()) return toast('Admin only');
  editMode = mode;
  editObj = obj;
  let h = '', f = '';
  const fi = (lbl = 'Image') => `<label>${lbl}<input id="efile" type="file" accept="image/*"></label>`;
  if (mode === 'match') { h = 'Add Match'; f = '<label>Opponent<input id="e1" required></label><label>Date / Time<input id="e2"></label><label>Venue<input id="e3"></label><label>Detail / Result / POTM<textarea id="e4"></textarea></label>'; }
  if (mode === 'news') { h = 'Add Team News'; f = '<label>Title<input id="e1" required placeholder="Matchday announcement title"></label><label>Announcement<textarea id="e2" rows="5" required placeholder="Write team news or notice..."></textarea></label><label class="rdmCheckField"><input id="epin" type="checkbox"><span>Pin this news banner on Home</span></label>'; }
  if (mode === 'player') { h = 'Add Squad Player'; f = '<label>Player Name<input id="e1" required placeholder="Full name"></label><label>Playing Role<input id="e2" required placeholder="Batsman / All-Rounder / Bowler"></label><label>Playing Style & Detail<textarea id="e3" rows="3" placeholder="Right-handed · Middle Order"></textarea></label><label>Jersey Number<input id="e4" placeholder="Optional e.g. 18"></label><label>Nickname<input id="e5" placeholder="Optional nickname"></label><label>Bio<textarea id="e6" rows="3" placeholder="Short player intro"></textarea></label>' + fi('Player Photo (optional)'); }
  if (mode === 'honour') { h = 'Add Honour / Trophy'; f = '<label>Year<input id="e1" required placeholder="2026"></label><label>Result / Title<input id="e2" required placeholder="Winner / Runner-Up"></label><label>Tournament Name<input id="e3" required placeholder="Tournament name"></label>' + fi('Trophy Photo (optional)'); }
  if (mode === 'editHonour') { h = 'Edit Honour / Trophy'; f = `<label>Year<input id="e1" required value="${esc(obj?.year || '')}"></label><label>Result / Title<input id="e2" required value="${esc(obj?.title || '')}"></label><label>Tournament Name<input id="e3" required value="${esc(obj?.sub || '')}"></label>` + fi('Replace Trophy Photo (optional)'); }
  if (mode === 'gallery') { h = 'Add Gallery Photo'; f = fi('Select Photo *') + '<label>Caption<input id="e1" placeholder="Match memory or title"></label><label>Album<select id="e2"><option value="TEAM PHOTOS">Team Photos</option><option value="MEMORIES" selected>Memories</option><option value="UPDATES">Updates</option></select></label>'; }
  if (mode === 'editGallery') {
    const alb = String(obj?.album || 'MEMORIES').toUpperCase();
    h = 'Edit Gallery Photo';
    f = `<label>Caption<input id="e1" value="${esc(obj?.caption || '')}"></label><label>Album<select id="e2"><option value="TEAM PHOTOS" ${alb === 'TEAM PHOTOS' ? 'selected' : ''}>Team Photos</option><option value="MEMORIES" ${alb === 'MEMORIES' ? 'selected' : ''}>Memories</option><option value="UPDATES" ${alb === 'UPDATES' ? 'selected' : ''}>Updates</option></select></label>` + fi('Replace Photo (optional)');
  }
  if (mode === 'social') { h = 'Add Social'; f = '<label>Platform<input id="e1" required placeholder="Instagram"></label><label>Display Name<input id="e4" placeholder="RDM Instagram"></label><label>Link<input id="e2" placeholder="https://..."></label><label>Icon<input id="e3" placeholder="IG"></label>' + fi('Custom Icon (optional)'); }
  if (mode === 'editSocial') { h = 'Edit Social'; f = `<label>Platform<input id="e1" required value="${esc(obj.name || '')}"></label><label>Display Name<input id="e4" value="${esc(obj.displayName || obj.name || '')}"></label><label>Link<input id="e2" value="${esc(obj.url || '')}"></label><label>Icon<input id="e3" value="${esc(obj.icon || '')}"></label>${fi('Replace Icon (optional)')}`; }
  if (mode === 'editPlayer') { h = 'Edit Player'; f = `<label>Name<input id="e1" required value="${esc(obj.name)}"></label><label>Role<input id="e2" required value="${esc(obj.role)}"></label><label>Playing Detail<textarea id="e3" rows="3">${esc(obj.detail)}</textarea></label><label>Jersey<input id="e4" value="${esc(obj.jersey || '')}"></label><label>Nickname<input id="e5" value="${esc(obj.nick || '')}"></label><label>Bio<textarea id="e6" rows="4">${esc(obj.bio || '')}</textarea></label>${fi('Replace Photo (optional)')}`; }
  q('#editTitle').textContent = h;
  q('#editFields').innerHTML = f;
  q('#editor').classList.add('show');
};

q('#editForm').onsubmit = async e => {
  e.preventDefault();
  if (!rdmAdmin()) return toast('Admin only');
  const v = id => q('#' + id)?.value?.trim() || '', file = q('#efile')?.files?.[0];
  try {
    let img = '';
    if (file) img = await rdmCompressFile(file);
    const now = Date.now();
    if (editMode === 'match') {
      const payload = { opponent: v('e1'), date: v('e2'), venue: v('e3'), note: v('e4'), createdMs: now };
      const rec = { ...payload, _docId: 'loc_' + now };
      try {
        const ref = await rdmDB.collection(RCOL.matches).add(rdmPrepareFirestorePayload(RCOL.matches, payload));
        rec._docId = ref.id;
        rdmClearCollectionOverride('matches', true);
      } catch (err) {
        rdmSaveCollectionOverride('matches', [rec, ...(D.matches || [])]);
        rdmReportWriteError(err, 'Add Match');
      }
      D.matches.unshift(rec);
    }
    if (editMode === 'news') {
      const pinned = !!q('#epin')?.checked;
      if (pinned) D.news.forEach(n => { n.pinned = false; });
      const payload = { title: v('e1'), text: v('e2'), pinned, createdMs: now };
      const rec = { ...payload, _docId: 'loc_' + now };
      try {
        if (pinned) {
          const prevPins = await rdmDB.collection(RCOL.news).where('pinned', '==', true).get();
          const b = rdmDB.batch();
          prevPins.docs.forEach(d => b.set(d.ref, rdmPrepareFirestorePayload(RCOL.news, { pinned: false }), { merge: true }));
          if (!prevPins.empty) await b.commit();
        }
        const ref = await rdmDB.collection(RCOL.news).add(rdmPrepareFirestorePayload(RCOL.news, payload));
        rec._docId = ref.id;
        rdmClearCollectionOverride('news', true);
      } catch (err) {
        rdmSaveCollectionOverride('news', [rec, ...(D.news || [])]);
        rdmReportWriteError(err, 'Add News');
      }
      D.news.unshift(rec);
    }
    if (editMode === 'player') {
      const existingNums = D.players.map(p => +String(p.id).replace(/\D/g, '')).filter(Number.isFinite);
      const docNums = (rdmTeamDocsCache || []).map(p => +String(p.id || p._docId || '').replace(/\D/g, '')).filter(Number.isFinite);
      const nextNum = Math.max(17, ...existingNums, ...docNums) + 1;
      const id = 'RDM' + String(nextNum).padStart(3, '0');
      const payload = {
        id, name: v('e1'), role: v('e2'), detail: v('e3'),
        image: img || '', jersey: v('e4'), nick: v('e5'), bio: v('e6'),
        socials: [], order: Math.max(D.players.length + 1, nextNum), active: true, updatedMs: now
      };
      if (!payload.name) return toast('Player name required');
      const np = { ...payload, _docId: id };
      D.players.push(np);
      try {
        await rdmDB.collection(RCOL.players).doc(id).set(rdmPrepareFirestorePayload(RCOL.players, { ...payload, createdMs: now }));
        rdmSetOverrides(o => {
          if (Array.isArray(o.extraPlayers)) o.extraPlayers = o.extraPlayers.filter(ep => ep.id !== id);
          if (Array.isArray(o.removedPlayerIds)) o.removedPlayerIds = o.removedPlayerIds.filter(x => x !== id);
        });
      } catch (err) {
        rdmSetOverrides(o => {
          o.extraPlayers = (o.extraPlayers || []).filter(ep => ep.id !== id);
          o.extraPlayers.push(np);
          o.removedPlayerIds = (o.removedPlayerIds || []).filter(x => x !== id);
        });
        rdmReportWriteError(err, 'Add Player');
      }
      await rdmProfileWrite(np, { name: np.name, role: np.role, detail: np.detail, ...(img ? { image: img } : {}) });
    }
    if (editMode === 'honour') {
      const payload = { year: v('e1'), title: v('e2'), sub: v('e3'), image: img || RDM_FALLBACK_LOGO, order: D.honours.length + 1, createdMs: now };
      const rec = { ...payload, _docId: 'loc_' + now };
      try {
        const ref = await rdmDB.collection(RCOL.honours).add(rdmPrepareFirestorePayload(RCOL.honours, payload));
        rec._docId = ref.id;
        rdmClearCollectionOverride('honours', true);
      } catch (err) {
        rdmSaveCollectionOverride('honours', [rec, ...(D.honours || [])]);
        rdmReportWriteError(err, 'Add Honour');
      }
      D.honours.unshift(rec);
    }
    if (editMode === 'editHonour' && editObj) {
      editObj.year = v('e1');
      editObj.title = v('e2');
      editObj.sub = v('e3');
      if (img) editObj.image = img;
      const patch = rdmPrepareFirestorePayload(RCOL.honours, { year: editObj.year, title: editObj.title, sub: editObj.sub, ...(img ? { image: img } : {}) });
      try {
        if (editObj._docId && !String(editObj._docId).startsWith('loc_')) {
          await rdmDB.collection(RCOL.honours).doc(editObj._docId).set(patch, { merge: true });
        } else {
          const ref = await rdmDB.collection(RCOL.honours).add(rdmPrepareFirestorePayload(RCOL.honours, { ...patch, image: editObj.image || RDM_FALLBACK_LOGO, order: editObj.order || 1, createdMs: editObj.createdMs || now }));
          editObj._docId = ref.id;
        }
        rdmClearCollectionOverride('honours', true);
      } catch (err) {
        rdmSaveCollectionOverride('honours', D.honours);
        rdmReportWriteError(err, 'Edit Honour');
      }
    }
    if (editMode === 'gallery') {
      if (!img) return toast('Select an image');
      const payload = { image: img, caption: v('e1') || 'RDM Memory', album: v('e2') || 'MEMORIES', createdMs: now };
      const rec = { ...payload, _docId: 'loc_' + now };
      try {
        const ref = await rdmDB.collection(RCOL.gallery).add(rdmPrepareFirestorePayload(RCOL.gallery, payload));
        rec._docId = ref.id;
        rdmClearCollectionOverride('gallery', true);
      } catch (err) {
        rdmSaveCollectionOverride('gallery', [rec, ...(D.gallery || [])]);
        rdmReportWriteError(err, 'Add Gallery');
      }
      D.gallery.unshift(rec);
    }
    if (editMode === 'editGallery' && editObj) {
      editObj.caption = v('e1') || 'RDM Memory';
      editObj.album = v('e2') || 'MEMORIES';
      if (img) editObj.image = img;
      const patch = rdmPrepareFirestorePayload(RCOL.gallery, { caption: editObj.caption, album: editObj.album, ...(img ? { image: img } : {}) });
      try {
        if (editObj._docId && !String(editObj._docId).startsWith('loc_')) {
          await rdmDB.collection(RCOL.gallery).doc(editObj._docId).set(patch, { merge: true });
        } else {
          const ref = await rdmDB.collection(RCOL.gallery).add(rdmPrepareFirestorePayload(RCOL.gallery, { ...patch, image: editObj.image, createdMs: editObj.createdMs || now }));
          editObj._docId = ref.id;
        }
        rdmClearCollectionOverride('gallery', true);
      } catch (err) {
        rdmSaveCollectionOverride('gallery', D.gallery);
        rdmReportWriteError(err, 'Edit Gallery');
      }
    }
    if (editMode === 'social') {
      const payload = { name: v('e1').toUpperCase(), displayName: v('e4') || v('e1'), url: v('e2'), icon: v('e3') || '', image: img || '', order: D.socials.length + 1, createdMs: now };
      const rec = { ...payload, _docId: 'loc_' + now };
      try {
        const ref = await rdmDB.collection(RCOL.socials).add(rdmPrepareFirestorePayload(RCOL.socials, payload));
        rec._docId = ref.id;
        rdmClearCollectionOverride('socials', true);
      } catch (err) {
        rdmSaveCollectionOverride('socials', [...(D.socials || []), rec]);
        rdmReportWriteError(err, 'Add Social');
      }
      D.socials.push(rec);
    }
    if (editMode === 'editSocial') {
      editObj.name = v('e1').toUpperCase();
      editObj.displayName = v('e4') || v('e1');
      editObj.url = v('e2');
      editObj.icon = v('e3') || editObj.icon || '';
      if (img) editObj.image = img;
      const patch = rdmPrepareFirestorePayload(RCOL.socials, {
        name: editObj.name, displayName: editObj.displayName, url: editObj.url, icon: editObj.icon,
        ...(img ? { image: img } : {})
      });
      if (editObj._docId && !String(editObj._docId).startsWith('loc_')) {
        try {
          await rdmDB.collection(RCOL.socials).doc(editObj._docId).set(patch, { merge: true });
          rdmClearCollectionOverride('socials', true);
        } catch (err) { rdmSaveCollectionOverride('socials', D.socials); rdmReportWriteError(err, 'Edit Social'); }
      } else {
        try {
          const ref = await rdmDB.collection(RCOL.socials).add(rdmPrepareFirestorePayload(RCOL.socials, {
            ...patch, order: editObj.order || D.socials.length, createdMs: editObj.createdMs || now
          }));
          editObj._docId = ref.id;
          rdmClearCollectionOverride('socials', true);
        } catch (err) { rdmSaveCollectionOverride('socials', D.socials); rdmReportWriteError(err, 'Edit Social'); }
      }
    }
    if (editMode === 'editPlayer') {
      const p = editObj;
      p.name = v('e1');
      p.role = v('e2');
      p.detail = v('e3');
      p.jersey = v('e4');
      p.nick = v('e5');
      p.bio = v('e6');
      if (img) p.image = img;
      try {
        await rdmDB.collection(RCOL.players).doc(p.id).set(rdmPrepareFirestorePayload(RCOL.players, {
          name: p.name, role: p.role, detail: p.detail, jersey: p.jersey,
          ...(img ? { image: img } : {}), updatedMs: now
        }), { merge: true });
      } catch (err) { rdmReportWriteError(err, 'Edit Player'); }
      await rdmProfileWrite(p, { name: p.name, role: p.role, detail: p.detail, ...(img ? { image: img } : {}) });
    }
    q('#editor').classList.remove('show');
    rdmRefresh();
    window.renderGalleryAlbums?.();
    window.refreshAdminSectionManager?.();
    toast('Saved & synced live');
  } catch (err) {
    console.error(err);
    toast(err.message === 'IMAGE_TOO_LARGE' ? 'Image too large' : 'Save failed');
  }
};
rdmRefresh();

function rdmCanvasRoundRect(ctx, x, y, w, h, r, fill, stroke, lineWidth = 1.5) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
}
async function rdmLoadImage(src, tempUrls = null) {
  const clean = String(src || '').trim();
  if (!clean) throw new Error('empty image');

  const loadEl = resolvedSrc => new Promise((resolve, reject) => {
    const im = new Image();
    if (!resolvedSrc.startsWith('data:') && !resolvedSrc.startsWith('blob:')) {
      im.crossOrigin = 'anonymous';
    }
    const timer = setTimeout(() => reject(new Error('image timeout')), 6500);
    im.onload = () => { clearTimeout(timer); resolve(im); };
    im.onerror = () => { clearTimeout(timer); reject(new Error('image failed')); };
    im.src = resolvedSrc;
  });

  if (/^https?:\/\//i.test(clean) && typeof fetch === 'function') {
    const ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const ft = ac ? setTimeout(() => { try { ac.abort(); } catch {} }, 6000) : null;
    try {
      const resp = await fetch(clean, { mode: 'cors', credentials: 'omit', cache: 'no-store', signal: ac?.signal });
      if (resp.ok) {
        const b = await resp.blob();
        const objUrl = URL.createObjectURL(b);
        if (Array.isArray(tempUrls)) tempUrls.push(objUrl);
        return await loadEl(objUrl);
      }
    } catch {} finally {
      if (ft) clearTimeout(ft);
    }
  }
  return await loadEl(clean);
}
function rdmExportMini(v) {
  return typeof mini === 'function' ? mini(String(v ?? '')) : String(v ?? '');
}
function rdmWrapCardLines(ctx2d, rawText, maxW, font) {
  ctx2d.font = font;
  const paragraphs = String(rawText || '').replace(/\r/g, '').split('\n');
  const out = [];
  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      if (out.length && out[out.length - 1] !== '') out.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let line = '';
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx2d.measureText(test).width <= maxW) {
        line = test;
      } else {
        if (line) out.push(line);
        if (ctx2d.measureText(word).width <= maxW) {
          line = word;
        } else {
          let chunk = '';
          for (const ch of word) {
            if (ctx2d.measureText(chunk + ch).width <= maxW) chunk += ch;
            else { if (chunk) out.push(chunk); chunk = ch; }
          }
          line = chunk;
        }
      }
    }
    if (line) out.push(line);
  }
  while (out.length && out[out.length - 1] === '') out.pop();
  return out;
}
window.rdmDownloadPlayerCardById = async function (playerId, format = 'png') {
  const p = (typeof D !== 'undefined' && Array.isArray(D.players))
    ? D.players.find(x => x.id === playerId)
    : null;
  if (!p) return toast?.('Player record not found');

  try {
    if (document.fonts?.ready) {
      await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 400))]);
    }
  } catch {}

  const st = (typeof XD !== 'undefined' && Array.isArray(XD.stats)) ? (XD.stats.find(z => z.playerId === p.id) || null) : null;
  const av = (typeof XD !== 'undefined' && Array.isArray(XD.availability)) ? XD.availability.find(z => z.playerId === p.id) : null;
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const pKey = norm(p.name), idKey = norm(p.id);
  const potmCount = Math.max(
    ((typeof D !== 'undefined' ? D.matches : []) || []).filter(m => { const pm = norm(m.potm); return pm && ((pKey && pm.includes(pKey)) || (idKey && pm.includes(idKey))); }).length,
    ((typeof XD !== 'undefined' ? XD.achievements : []) || []).filter(a => /player of the match|potm/i.test(`${a.title || ''} ${a.detail || ''}`) && ((pKey && norm(a.playerName).includes(pKey)) || (idKey && norm(a.playerName).includes(idKey)))).length
  );

  const W = 1080;
  const mCanvas = document.createElement('canvas');
  const mctx = mCanvas.getContext('2d');

  const code = typeof playerCode === 'function' ? playerCode(p.id) : p.id;
  const fullName = rdmExportMini(p.name || 'RDM Player');
  const roleLabel = rdmExportMini(p.role || 'Squad Member');
  const detailText = rdmExportMini(p.detail || '');
  const nickText = rdmExportMini(p.nick || '');
  const statusText = rdmExportMini((av?.status || 'Squad Member').toUpperCase());
  const bioText = rdmExportMini(p.bio || '');
  const socials = (Array.isArray(p.socials) ? p.socials : []).map(socialObj).filter(s => s && (s.url || s.name));

  const nameLines = rdmWrapCardLines(mctx, fullName, 840, '700 48px "Outfit", "Plus Jakarta Sans", sans-serif');
  const detailLines = detailText ? rdmWrapCardLines(mctx, detailText, 820, '500 22px "Plus Jakarta Sans", sans-serif') : [];
  const bioLines = bioText ? rdmWrapCardLines(mctx, bioText, 856, '500 22px "Plus Jakarta Sans", sans-serif') : [];

  const nameBlockH = Math.max(1, nameLines.length) * 56;
  const detailBlockH = detailLines.length ? (detailLines.length * 32 + 12) : 0;
  const nickBlockH = nickText ? 34 : 0;
  const potmPillH = potmCount > 0 ? 44 : 0;
  const heroH = 440 + nameBlockH + detailBlockH + nickBlockH + potmPillH;
  const metaStripH = 114;
  const statsSectionH = 386;
  const bioCardH = bioLines.length ? (96 + bioLines.length * 32) : 120;
  const socialsRows = socials.length ? Math.ceil(socials.length / 2) : 0;
  const socialsSectionH = socialsRows ? (88 + socialsRows * 80) : 0;
  const footerH = 148;
  const gap = 24;

  let totalCardH = 24 + heroH + gap + metaStripH + gap + statsSectionH + gap + bioCardH;
  if (socialsSectionH) totalCardH += gap + socialsSectionH;
  totalCardH += gap + footerH;

  const H = Math.max(1520, totalCardH + 88);
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const tempObjectUrls = [];

  try {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#E9EAF0');
    bg.addColorStop(0.45, '#F5F5F7');
    bg.addColorStop(1, '#E6E7ED');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W / 2, 160, 40, W / 2, 160, 560);
    glow.addColorStop(0, 'rgba(200, 30, 37, 0.10)');
    glow.addColorStop(1, 'rgba(200, 30, 37, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, 720);

    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
    ctx.shadowBlur = 42;
    ctx.shadowOffsetY = 16;
    rdmCanvasRoundRect(ctx, 44, 44, W - 88, H - 88, 44, '#FFFFFF', null);
    ctx.restore();
    rdmCanvasRoundRect(ctx, 44, 44, W - 88, H - 88, 44, null, '#DCDCE3', 2);

    const heroX = 68, heroY = 68, heroW = W - 136;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(heroX + 34, heroY);
    ctx.arcTo(heroX + heroW, heroY, heroX + heroW, heroY + heroH, 34);
    ctx.arcTo(heroX + heroW, heroY + heroH, heroX, heroY + heroH, 34);
    ctx.arcTo(heroX, heroY + heroH, heroX, heroY, 34);
    ctx.arcTo(heroX, heroY, heroX + heroW, heroY, 34);
    ctx.closePath();
    ctx.clip();

    const heroGrad = ctx.createLinearGradient(heroX, heroY, heroX + heroW, heroY + heroH);
    heroGrad.addColorStop(0, '#101217');
    heroGrad.addColorStop(0.55, '#1D0A10');
    heroGrad.addColorStop(1, '#2D0D16');
    ctx.fillStyle = heroGrad;
    ctx.fillRect(heroX, heroY, heroW, heroH);

    const portraitGlow = ctx.createRadialGradient(W / 2, heroY + 250, 20, W / 2, heroY + 250, 340);
    portraitGlow.addColorStop(0, 'rgba(225, 29, 72, 0.28)');
    portraitGlow.addColorStop(1, 'rgba(225, 29, 72, 0)');
    ctx.fillStyle = portraitGlow;
    ctx.fillRect(heroX, heroY, heroW, heroH);

    let logo = null;
    try { logo = await rdmLoadImage(RDM_FALLBACK_LOGO, tempObjectUrls); } catch {}
    if (logo) {
      ctx.save();
      ctx.drawImage(logo, heroX + 30, heroY + 26, 60, 60);
      ctx.restore();
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.arc(heroX + 60, heroY + 56, 28, 0, Math.PI * 2);
      ctx.fillStyle = '#C81E25';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 18px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('RDM', heroX + 60, heroY + 62);
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(heroX + 60, heroY + 56, 28, 0, Math.PI * 2);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 24px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Rehan Dominators Mahuawan', heroX + 102, heroY + 52);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Official Cricket Team · Mahuawan, Gopalganj, Bihar', heroX + 102, heroY + 75);

    const badgeText = `${code} · ${p.id}`;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    const badgeW = Math.max(150, ctx.measureText(badgeText).width + 36);
    rdmCanvasRoundRect(ctx, heroX + heroW - badgeW - 30, heroY + 34, badgeW, 40, 20, 'rgba(255,255,255,0.10)', 'rgba(255,255,255,0.22)', 1.5);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText(badgeText, heroX + heroW - badgeW / 2 - 30, heroY + 60);

    let avatar = null;
    try { avatar = await rdmLoadImage(playerPhotoUrl(p.image), tempObjectUrls); }
    catch { avatar = logo; }

    const avatarY = heroY + 236, avatarR = 118;
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, avatarY, avatarR, 0, Math.PI * 2);
    ctx.fillStyle = '#18181B';
    ctx.fill();
    ctx.clip();
    if (avatar) {
      const sc = Math.max((avatarR * 2) / avatar.width, (avatarR * 2) / avatar.height);
      ctx.drawImage(avatar, W / 2 - (avatar.width * sc) / 2, avatarY - (avatar.height * sc) / 2, avatar.width * sc, avatar.height * sc);
    } else {
      const initials = fullName.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'RD';
      ctx.fillStyle = '#E11D48';
      ctx.fillRect(W / 2 - avatarR, avatarY - avatarR, avatarR * 2, avatarR * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 72px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(initials, W / 2, avatarY + 24);
    }
    ctx.restore();
    ctx.strokeStyle = '#E11D48';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(W / 2, avatarY, avatarR + 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(W / 2, avatarY, avatarR + 13, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    const rolePillW = Math.min(heroW - 80, Math.max(200, ctx.measureText(roleLabel).width + 48));
    rdmCanvasRoundRect(ctx, W / 2 - rolePillW / 2, heroY + 372, rolePillW, 38, 19, 'rgba(225, 29, 72, 0.24)', 'rgba(253, 164, 175, 0.45)', 1.5);
    ctx.fillStyle = '#FECDD3';
    ctx.textAlign = 'center';
    ctx.fillText(roleLabel, W / 2, heroY + 397);

    let hy = heroY + 462;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 48px "Outfit", "Plus Jakarta Sans", sans-serif';
    for (const line of nameLines) {
      ctx.fillText(line, W / 2, hy);
      hy += 56;
    }
    if (potmCount > 0) {
      const potmLabel = `★ ${potmCount}× Player of the Match`;
      ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
      const pw = Math.max(210, ctx.measureText(potmLabel).width + 40);
      rdmCanvasRoundRect(ctx, W / 2 - pw / 2, hy - 22, pw, 36, 18, 'rgba(245, 158, 11, 0.22)', 'rgba(251, 191, 36, 0.5)', 1.5);
      ctx.fillStyle = '#FDE68A';
      ctx.fillText(potmLabel, W / 2, hy + 2);
      hy += 44;
    }
    if (nickText) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Nickname: "${nickText}"`, W / 2, hy);
      hy += 34;
    }
    if (detailLines.length) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
      ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
      for (const line of detailLines) {
        ctx.fillText(line, W / 2, hy + 6);
        hy += 32;
      }
    }
    ctx.restore();
    rdmCanvasRoundRect(ctx, heroX, heroY, heroW, heroH, 34, null, 'rgba(255,255,255,0.12)', 1.5);

    let curY = heroY + heroH + gap;
    const metaItems = [
      ['PLAYER CODE', code],
      ['SQUAD ID', p.id || '—'],
      ['JERSEY NO', p.jersey ? `#${p.jersey}` : '—'],
      ['MATCH STATUS', statusText]
    ];
    const cellW4 = (heroW - 36) / 4;
    metaItems.forEach(([k, val], i) => {
      const cx = heroX + i * (cellW4 + 12);
      rdmCanvasRoundRect(ctx, cx, curY, cellW4, metaStripH, 22, '#F5F5F7', '#E4E4EA', 1.5);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#C81E25';
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(k, cx + cellW4 / 2, curY + 38);
      ctx.fillStyle = '#0F172A';
      ctx.font = val.length > 10 ? '700 20px "Outfit", sans-serif' : '700 24px "JetBrains Mono", monospace';
      ctx.fillText(val, cx + cellW4 / 2, curY + 78, cellW4 - 20);
    });

    curY += metaStripH + gap;
    rdmCanvasRoundRect(ctx, heroX, curY, heroW, statsSectionH, 28, '#F5F5F7', '#E4E4EA', 1.5);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#C81E25';
    ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('PERFORMANCE RECORD', heroX + 28, curY + 38);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 26px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Verified Career Statistics', heroX + 28, curY + 70);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#64748B';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText(st ? 'OFFICIAL MATCH STATS' : 'SEASON LOG READY', heroX + heroW - 28, curY + 56);

    const primaryStats = [
      ['MATCHES', String(Number(st?.matches || 0))],
      ['RUNS SCORED', String(Number(st?.runs || 0))],
      ['HIGH SCORE', String(Number(st?.highScore || 0))],
      ['WICKETS', String(Number(st?.wickets || 0))]
    ];
    const statCardW = (heroW - 56 - 36) / 4;
    const statRowY = curY + 94;
    primaryStats.forEach(([label, val], i) => {
      const sx = heroX + 28 + i * (statCardW + 12);
      rdmCanvasRoundRect(ctx, sx, statRowY, statCardW, 118, 20, '#FFFFFF', '#E4E4EA', 1.5);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 42px "Outfit", sans-serif';
      ctx.fillText(val, sx + statCardW / 2, statRowY + 62);
      ctx.fillStyle = '#64748B';
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(label, sx + statCardW / 2, statRowY + 94);
    });

    const secondaryStats = [
      ['BALLS FACED', String(Number(st?.ballsFaced || 0))],
      ['4s / 6s', `${Number(st?.fours || 0)} / ${Number(st?.sixes || 0)}`],
      ['50s / 100s', `${Number(st?.fifties || 0)} / ${Number(st?.hundreds || 0)}`],
      ['STRIKE RATE', String(Number(st?.strikeRate || 0))],
      ['ECONOMY', String(Number(st?.economy || 0))],
      ['BEST BOWLING', String(st?.bestBowling || '—')],
      ['RUN OUTS', String(Number(st?.runOuts || 0))],
      ['POTM AWARDS', String(potmCount)]
    ];
    const subCellW = (heroW - 56 - 36) / 4;
    const subRowY = statRowY + 134;
    secondaryStats.forEach(([label, val], idx) => {
      const col = idx % 4, row = Math.floor(idx / 4);
      const bx = heroX + 28 + col * (subCellW + 12), by = subRowY + row * 68;
      rdmCanvasRoundRect(ctx, bx, by, subCellW, 58, 16, '#FFFFFF', '#E4E4EA', 1.2);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#64748B';
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(label, bx + 12, by + 34);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillText(val, bx + subCellW - 12, by + 35);
    });

    curY += statsSectionH + gap;
    rdmCanvasRoundRect(ctx, heroX, curY, heroW, bioCardH, 28, '#F5F5F7', '#E4E4EA', 1.5);
    rdmCanvasRoundRect(ctx, heroX + 24, curY + 26, 6, bioCardH - 52, 3, '#C81E25', null);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#C81E25';
    ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ABOUT PLAYER', heroX + 44, curY + 42);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 22px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Player Biography & Squad Profile', heroX + 44, curY + 70);
    if (bioLines.length) {
      ctx.fillStyle = '#334155';
      ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
      let by = curY + 104;
      for (const line of bioLines) {
        if (line) ctx.fillText(line, heroX + 44, by);
        by += 32;
      }
    } else {
      ctx.fillStyle = '#475569';
      ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Official squad member of Rehan Dominators Mahuawan (${roleLabel}).`, heroX + 44, curY + 102);
    }

    curY += bioCardH + gap;
    if (socialsSectionH) {
      rdmCanvasRoundRect(ctx, heroX, curY, heroW, socialsSectionH, 28, '#F5F5F7', '#E4E4EA', 1.5);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#C81E25';
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('OFFICIAL CONNECTIONS', heroX + 28, curY + 38);
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 22px "Outfit", sans-serif';
      ctx.fillText('Verified Social Profiles', heroX + 28, curY + 66);

      const socW = (heroW - 56 - 14) / 2;
      socials.forEach((s, idx) => {
        const col = idx % 2, row = Math.floor(idx / 2);
        const sx = heroX + 28 + col * (socW + 14), sy = curY + 84 + row * 74;
        const sName = rdmExportMini(s.name || `Social ${idx + 1}`);
        const sUrl = String(s.url || '').replace(/^https?:\/\//i, '').replace(/\/$/, '');
        rdmCanvasRoundRect(ctx, sx, sy, socW, 64, 18, '#FFFFFF', '#E4E4EA', 1.2);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(sName, sx + 18, sy + 27, socW - 36);
        ctx.fillStyle = '#64748B';
        ctx.font = '500 14px "JetBrains Mono", monospace';
        ctx.fillText(sUrl || 'Verified RDM Link', sx + 18, sy + 49, socW - 36);
      });
      curY += socialsSectionH + gap;
    }

    ctx.strokeStyle = '#E4E4EA';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(heroX, curY + 4);
    ctx.lineTo(heroX + heroW, curY + 4);
    ctx.stroke();

    const qrUrl = `https://rehandominatorsmahuawan.github.io/#player=${encodeURIComponent(p.id || '')}`;
    const qrBoxSize = 104;
    const qrBoxX = heroX + heroW - qrBoxSize - 10;
    const qrBoxY = curY + 18;
    try {
      rdmCanvasRoundRect(ctx, qrBoxX - 6, qrBoxY - 6, qrBoxSize + 12, qrBoxSize + 12, 14, '#FFFFFF', '#D4D4DD', 1.5);
      window.rdmQr?.drawQrOnCanvas?.(ctx, qrUrl, qrBoxX, qrBoxY, qrBoxSize, { fg: '#0F172A', bg: '#FFFFFF', quietModules: 2 });
    } catch (_) {}

    ctx.textAlign = 'left';
    ctx.fillStyle = '#B45309';
    ctx.font = '700 19px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ONE TEAM · ONE DREAM · ONE DOMINATION', heroX + 8, curY + 44);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.fillText('REHAN DOMINATORS MAHUWAN · EST. 2024', heroX + 8, curY + 74);
    ctx.fillStyle = '#64748B';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Scan QR on right for Live Stats & Official Squad Profile', heroX + 8, curY + 102);

    const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const ext = format === 'jpg' ? 'jpg' : 'png';
    const fileName = `${String(p.id || 'RDM')}-${String(p.name || 'PLAYER').replace(/\s+/g, '-')}-RDM-CARD.${ext}`;
    let blob = null;
    try {
      blob = await new Promise(resolve => {
        try { c.toBlob(resolve, mime, format === 'jpg' ? 0.95 : 1); } catch { resolve(null); }
      });
    } catch {}

    if (blob && typeof navigator !== 'undefined' && typeof File !== 'undefined' && typeof navigator.share === 'function' && /android|iphone|ipad/i.test(navigator.userAgent || '')) {
      const isStandalone = window.matchMedia?.('(display-mode: standalone)')?.matches || navigator.standalone === true;
      if (isStandalone && typeof navigator.canShare === 'function') {
        try {
          const shareFile = new File([blob], fileName, { type: mime });
          if (navigator.canShare({ files: [shareFile] })) {
            await navigator.share({ files: [shareFile], title: fileName, text: 'Official RDM Player Identity Card' });
            toast?.('Choose Photos / Gallery to save card');
            return;
          }
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
    }

    let outUrl = '';
    if (blob) {
      outUrl = URL.createObjectURL(blob);
      tempObjectUrls.push(outUrl);
    } else {
      outUrl = c.toDataURL(mime, format === 'jpg' ? 0.95 : 1);
    }
    const a = document.createElement('a');
    a.href = outUrl;
    a.download = fileName;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast?.(`Player Card ${ext.toUpperCase()} downloaded`);
  } finally {
    setTimeout(() => {
      tempObjectUrls.forEach(u => { try { URL.revokeObjectURL(u); } catch {} });
    }, 10000);
  }
};

window.rdmDownloadMatchPoster = async function (matchDocId) {
  const m = (typeof D !== 'undefined' && Array.isArray(D.matches))
    ? D.matches.find((x, idx) => String(x._docId || idx) === String(matchDocId))
    : null;
  if (!m) return toast?.('Match record not found');
  const liveState = window.RdmLiveScore?.parseLiveMatchState?.(m) || null;
  const W = 1080, H = 1350;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const tempObjectUrls = [];

  try {
    try {
      if (document.fonts?.ready) {
        await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 400))]);
      }
    } catch {}

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0F1117');
    bg.addColorStop(0.5, '#190B11');
    bg.addColorStop(1, '#0F1117');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    rdmCanvasRoundRect(ctx, 38, 38, W - 76, H - 76, 36, '#FFFFFF', '#E2E4EB', 2);

    const heroX = 64, heroY = 64, heroW = W - 128, heroH = 420;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(heroX + 28, heroY);
    ctx.arcTo(heroX + heroW, heroY, heroX + heroW, heroY + heroH, 28);
    ctx.arcTo(heroX + heroW, heroY + heroH, heroX, heroY + heroH, 28);
    ctx.arcTo(heroX, heroY + heroH, heroX, heroY, 28);
    ctx.arcTo(heroX, heroY, heroX + heroW, heroY, 28);
    ctx.closePath();
    ctx.clip();
    const hGrad = ctx.createLinearGradient(heroX, heroY, heroX + heroW, heroY + heroH);
    hGrad.addColorStop(0, '#101218');
    hGrad.addColorStop(0.6, '#230A13');
    hGrad.addColorStop(1, '#3D0F1C');
    ctx.fillStyle = hGrad;
    ctx.fillRect(heroX, heroY, heroW, heroH);

    let logo = null;
    try { logo = await rdmLoadImage(RDM_FALLBACK_LOGO, tempObjectUrls); } catch {}
    if (logo) {
      ctx.save();
      ctx.drawImage(logo, heroX + 30, heroY + 26, 56, 56);
      ctx.restore();
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('REHAN DOMINATORS MAHUAWAN', heroX + 98, heroY + 50);
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('OFFICIAL MATCH RESULT POSTER · GOPALGANJ, BIHAR', heroX + 98, heroY + 72);

    const badgeTxt = rdmExportMini(m.tournament || m.matchType || 'OFFICIAL MATCH').slice(0, 30);
    ctx.font = '700 14px "JetBrains Mono", monospace';
    const bw = Math.min(340, Math.max(150, ctx.measureText(badgeTxt).width + 32));
    rdmCanvasRoundRect(ctx, heroX + heroW - bw - 26, heroY + 34, bw, 36, 18, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.25)', 1.2);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText(badgeTxt, heroX + heroW - bw / 2 - 26, heroY + 57);

    const dateVenue = [rdmExportMini(m.date || m.matchDate || ''), rdmExportMini(m.venueName || m.venue || 'Mahuawan Ground')].filter(Boolean).join(' · ');
    ctx.fillStyle = '#FCA5A5';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(dateVenue.slice(0, 68), W / 2, heroY + 128);

    const oppName = rdmExportMini(m.opponent || 'Opponent XI').slice(0, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 34px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`RDM  vs  ${oppName}`, W / 2, heroY + 178);

    const scW = (heroW - 76) / 2;
    const scY = heroY + 206;
    rdmCanvasRoundRect(ctx, heroX + 26, scY, scW, 128, 20, 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.18)', 1.2);
    rdmCanvasRoundRect(ctx, heroX + 50 + scW, scY, scW, 128, 20, 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.18)', 1.2);

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('REHAN DOMINATORS', heroX + 26 + scW / 2, scY + 34);
    ctx.fillText(oppName.toUpperCase(), heroX + 50 + scW + scW / 2, scY + 34);

    const ourScoreStr = String(m.ourScore || (liveState ? `${liveState.s?.R?.r ?? 0}/${liveState.s?.R?.w ?? 0}` : '—'));
    const oppScoreStr = String(m.oppScore || (liveState ? `${liveState.s?.O?.r ?? 0}/${liveState.s?.O?.w ?? 0}` : '—'));
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 44px "JetBrains Mono", monospace';
    ctx.fillText(ourScoreStr, heroX + 26 + scW / 2, scY + 86);
    ctx.fillText(oppScoreStr, heroX + 50 + scW + scW / 2, scY + 86);

    const ourOv = m.ourOvers ? `${m.ourOvers} Ov` : (m.overs ? `${m.overs} Ov` : '');
    const oppOv = m.oppOvers ? `${m.oppOvers} Ov` : (m.overs ? `${m.overs} Ov` : '');
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    if (ourOv) ctx.fillText(ourOv, heroX + 26 + scW / 2, scY + 112);
    if (oppOv) ctx.fillText(oppOv, heroX + 50 + scW + scW / 2, scY + 112);

    const resText = rdmExportMini([m.result, m.margin].filter(Boolean).join(' · ') || m.matchStatus || 'Match Result');
    const won = /won|win|victory|champion/i.test(String(m.result || ''));
    rdmCanvasRoundRect(ctx, heroX + 26, heroY + 352, heroW - 52, 48, 14, won ? 'rgba(16, 185, 129, 0.24)' : 'rgba(225, 29, 72, 0.28)', won ? 'rgba(52, 211, 153, 0.55)' : 'rgba(251, 113, 133, 0.5)', 1.5);
    ctx.fillStyle = won ? '#A7F3D0' : '#FECDD3';
    ctx.font = '700 20px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(resText.slice(0, 56), W / 2, heroY + 383);
    ctx.restore();

    let curY = heroY + heroH + 28;
    const colW = (heroW - 22) / 2;
    const perfH = 440;
    rdmCanvasRoundRect(ctx, heroX, curY, colW, perfH, 24, '#F6F7FA', '#E4E6EE', 1.5);
    rdmCanvasRoundRect(ctx, heroX + colW + 22, curY, colW, perfH, 24, '#F6F7FA', '#E4E6EE', 1.5);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#C81E25';
    ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('RDM TOP BATTERS', heroX + 24, curY + 38);
    ctx.fillText('RDM TOP BOWLERS', heroX + colW + 46, curY + 38);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 22px "Outfit", sans-serif';
    ctx.fillText('Batting Leaders', heroX + 24, curY + 68);
    ctx.fillText('Bowling Leaders', heroX + colW + 46, curY + 68);

    const batList = [...(liveState?.bt?.R || [])]
      .filter(x => x && x.n)
      .sort((a, b) => (Number(b.r || 0) - Number(a.r || 0)) || (Number(a.b || 0) - Number(b.b || 0)))
      .slice(0, 3);
    const bowlList = [...(liveState?.bw?.R || [])]
      .filter(x => x && x.n)
      .sort((a, b) => (Number(b.w || 0) - Number(a.w || 0)) || (Number(a.r || 0) - Number(b.r || 0)))
      .slice(0, 3);

    for (let i = 0; i < 3; i++) {
      const ry = curY + 94 + i * 106;
      const bat = batList[i];
      rdmCanvasRoundRect(ctx, heroX + 20, ry, colW - 40, 92, 16, '#FFFFFF', '#E4E6EE', 1.2);
      if (bat) {
        ctx.textAlign = 'left';
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(rdmExportMini(bat.n).slice(0, 20), heroX + 36, ry + 36);
        ctx.fillStyle = '#64748B';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText(`${Number(bat.f4 || 0)}×4 · ${Number(bat.f6 || 0)}×6`, heroX + 36, ry + 66);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#C81E25';
        ctx.font = '800 24px "JetBrains Mono", monospace';
        ctx.fillText(`${Number(bat.r || 0)}(${Number(bat.b || 0)})`, heroX + colW - 36, ry + 54);
      } else if (i === 0) {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#64748B';
        ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(m.batting ? String(m.batting).slice(0, 28) : 'Scorecard summary recorded', heroX + colW / 2, ry + 52);
      }

      const bwl = bowlList[i];
      const bx = heroX + colW + 42;
      rdmCanvasRoundRect(ctx, bx, ry, colW - 40, 92, 16, '#FFFFFF', '#E4E6EE', 1.2);
      if (bwl) {
        const ov = `${Math.floor(Number(bwl.b || 0) / 6)}.${Number(bwl.b || 0) % 6}`;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(rdmExportMini(bwl.n).slice(0, 20), bx + 16, ry + 36);
        ctx.fillStyle = '#64748B';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText(`${ov} Overs · ${Number(bwl.m || 0)}M`, bx + 16, ry + 66);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#0F172A';
        ctx.font = '800 24px "JetBrains Mono", monospace';
        ctx.fillText(`${Number(bwl.w || 0)}/${Number(bwl.r || 0)}`, bx + colW - 56, ry + 54);
      } else if (i === 0) {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#64748B';
        ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(m.bowling ? String(m.bowling).slice(0, 28) : 'Bowling summary recorded', bx + (colW - 40) / 2, ry + 52);
      }
    }

    curY += perfH + 26;
    rdmCanvasRoundRect(ctx, heroX, curY, heroW, 110, 22, '#FFFBEB', '#FCD34D', 1.5);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#B45309';
    ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('PLAYER OF THE MATCH', heroX + 26, curY + 38);
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 30px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(m.potm ? `★ ${rdmExportMini(m.potm)}` : 'Team Effort · Rehan Dominators Mahuawan', heroX + 26, curY + 80);

    curY += 132;
    ctx.strokeStyle = '#E4E6EE';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(heroX, curY);
    ctx.lineTo(heroX + heroW, curY);
    ctx.stroke();

    const qrSize = 114, qrX = heroX + heroW - qrSize - 6, qrY = curY + 18;
    try {
      rdmCanvasRoundRect(ctx, qrX - 6, qrY - 6, qrSize + 12, qrSize + 12, 12, '#FFFFFF', '#D4D4DD', 1.5);
      window.rdmQr?.drawQrOnCanvas?.(ctx, 'https://rehandominatorsmahuawan.github.io/#matches', qrX, qrY, qrSize, { fg: '#0F172A', bg: '#FFFFFF', quietModules: 2 });
    } catch {}

    ctx.textAlign = 'left';
    ctx.fillStyle = '#C81E25';
    ctx.font = '700 20px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ONE TEAM · ONE DREAM · ONE DOMINATION', heroX + 8, curY + 48);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.fillText('REHAN DOMINATORS MAHUWAN · MATCH POSTER', heroX + 8, curY + 80);
    ctx.fillStyle = '#64748B';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Scan QR for complete ball-by-ball scorecard & league tables', heroX + 8, curY + 108);

    const fileName = `RDM-vs-${String(m.opponent || 'Match').replace(/[^a-zA-Z0-9]+/g, '-')}-Poster.png`;
    const blob = await new Promise(res => { try { c.toBlob(res, 'image/png'); } catch { res(null); } });
    if (blob && typeof File === 'function' && typeof navigator !== 'undefined' && typeof navigator.share === 'function' && typeof navigator.canShare === 'function') {
      try {
        const shareFile = new File([blob], fileName, { type: 'image/png' });
        if (navigator.canShare({ files: [shareFile] })) {
          await navigator.share({
            files: [shareFile],
            title: `RDM vs ${String(m.opponent || 'Match')}`,
            text: `Rehan Dominators Mahuawan — Official Match Result Poster`
          });
          toast?.('Match result poster ready to share');
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    const outUrl = blob ? URL.createObjectURL(blob) : c.toDataURL('image/png');
    if (blob) tempObjectUrls.push(outUrl);
    const a = document.createElement('a');
    a.href = outUrl;
    a.download = fileName;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast?.('Match result poster downloaded');
  } finally {
    setTimeout(() => tempObjectUrls.forEach(u => { try { URL.revokeObjectURL(u); } catch {} }), 10000);
  }
};

async function rdmDrawProfileImage(format = 'png') {
  const p = rdmPlayer();
  if (!p) return;
  return window.rdmDownloadPlayerCardById(p.id, format);
}

window.openProfileDownload = function () {
  document.getElementById('profileDownloadModal')?.remove();
  const m = document.createElement('div');
  m.id = 'profileDownloadModal';
  m.className = 'modal show profileDownloadOverlay';
  m.innerHTML = `<div class="dialog rdmUnifiedDialog profileDownloadDialog">
    <button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
    <h2>Download Profile Card</h2>
    <p class="profileDownloadNote">Apple Collector Edition · Complete Career Stats, Bio &amp; Profile</p>
    <div class="profileDownloadChoices">
      <button type="button" class="primary" data-format="png">PNG · Best Quality</button>
      <button type="button" class="secondary" data-format="jpg">JPG · Smaller File</button>
    </div>
  </div>`;
  document.body.appendChild(m);
  const close = () => m.remove();
  m.querySelector('.close').onclick = close;
  m.addEventListener('click', e => { if (e.target === m) close(); });
  m.querySelectorAll('[data-format]').forEach(b => b.onclick = async () => {
    const f = b.dataset.format;
    b.disabled = true;
    try { await rdmDrawProfileImage(f); close(); }
    catch (e) { console.error(e); toast?.('Download failed'); b.disabled = false; }
  });
};

window.toggleProfileEditMenu = function (force) {
  if (force === false) closeProfileEditMenu();
  else window.openProfileEditMenu?.();
};

/* Squad inline career stats + share + admin quick edit */
if (!window.__rdmExpandedStats) window.__rdmExpandedStats = new Set();
function squadStatsHtml(p, expanded = false) {
  const s = (typeof XD !== 'undefined' && XD.stats || []).find(z => z.playerId === p.id) || {};
  const n = v => Number(v || 0) || 0;
  return `<div class="squadStats squadStatsPanel" id="squad-stats-${esc(p.id)}" ${expanded ? '' : 'hidden'}>
    <div class="squadStatsGroup">
      <div class="squadStatsGroupTitle">Batting Statistics</div>
      <div class="squadStatsGrid">
        <b>${n(s.matches)}<small>Matches</small></b>
        <b>${n(s.runs)}<small>Runs</small></b>
        <b>${n(s.highScore)}<small>High Score</small></b>
        <b>${n(s.ballsFaced)}<small>Balls</small></b>
        <b>${n(s.strikeRate)}<small>Strike Rate</small></b>
        <b>${n(s.fours)} / ${n(s.sixes)}<small>4s / 6s</small></b>
        <b>${n(s.fifties)} / ${n(s.hundreds)}<small>50s / 100s</small></b>
        <b>${n(s.runOuts)}<small>Run Outs</small></b>
      </div>
    </div>
    <div class="squadStatsGroup">
      <div class="squadStatsGroupTitle">Bowling Statistics</div>
      <div class="squadStatsGrid squadStatsGridBowling">
        <b>${n(s.wickets)}<small>Wickets</small></b>
        <b>${esc(s.bestBowling || '—')}<small>Best</small></b>
        <b>${n(s.economy)}<small>Economy</small></b>
      </div>
    </div>
    <div class="squadStatLines">
      <p>Last 5: ${esc(s.last5 || '—')} · Season: ${esc(s.season || '2027')}</p>
    </div>
  </div>`;
}
function squadCardActionsHtml(p, expanded = false) {
  const label = mini(p?.name || 'Player');
  return `<div class="squadCardActions">
    <button type="button" class="tinyBtn squadStatsToggleBtn ${expanded ? 'active' : ''}" data-toggle-stats="${esc(p.id)}" aria-expanded="${expanded}" aria-controls="squad-stats-${esc(p.id)}">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
      <span>${expanded ? 'Hide Stats' : 'View Stats'}</span>
    </button>
    <button type="button" class="tinyBtn squadShareBtn" data-share-player="${esc(p.id)}" aria-label="Share ${esc(label)} profile">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
      <span>Share</span>
    </button>
    ${rdmAdmin() ? `<button type="button" class="tinyBtn squadEditFab" aria-label="Edit ${esc(p.name)}" title="Edit" onclick="event.stopPropagation();openSquadEditMenu('${esc(p.id)}')">Edit</button>` : ''}
  </div>`;
}
function renderSquadFullProfiles() {
  const box = q('#players');
  if (!box) return;
  box.innerHTML = D.players.map(p => {
    const n = (p.name || '').toUpperCase();
    const lead = n === 'REHAN AKHTAR' ? 'CAPTAIN' : n === 'SAIF ALI' ? 'VICE-CAPTAIN' : n === 'SOAIB AKHTAR' ? 'WICKET-KEEPER' : '';
    const socials = (p.socials || []).map(socialObj).filter(s => s.url || s.name);
    const expanded = !!window.__rdmExpandedStats?.has(p.id);
    return `<article class="player squadFullProfile ${expanded ? 'is-stats-open' : ''}" data-player-id="${esc(p.id)}">
      <div class="playerHeadWrap">
        <div class="photo" onclick="openPlayerProfile('${esc(p.id)}')"><img src="${esc(playerPhotoUrl(p.image))}" alt="${esc(mini(p.name))}" onerror="this.onerror=null;this.src='${RDM_FALLBACK_LOGO}'"></div>
        <div class="pbody">
          ${lead ? `<div class="leadershipBadge ${lead === 'VICE-CAPTAIN' ? 'vice' : lead === 'WICKET-KEEPER' ? 'keeper' : ''}">${esc(mini(lead))}</div>` : ''}
          <div class="squadIdentity"><span>${esc(miniId(p.id))}</span><span>${p.jersey ? '#' + esc(p.jersey) : '—'}</span></div>
          <h3 onclick="openPlayerProfile('${esc(p.id)}')">${esc(mini(p.name))}</h3>
          <b>${esc(mini(p.role))}</b>
          <p>${esc(mini(p.detail))}</p>
          ${p.nick ? `<p class="squadNick">Nickname · ${esc(mini(p.nick))}</p>` : ''}
        </div>
      </div>
      ${p.bio ? `<div class="profileBio">${esc(mini(p.bio))}</div>` : ''}
      ${socials.length ? `<div class="squadSocials">${socials.map((s, i) => `<a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener">${esc(mini(s.name || ('Social ' + (i + 1))))}</a>`).join('')}</div>` : ''}
      ${squadCardActionsHtml(p, expanded)}
      ${squadStatsHtml(p, expanded)}
    </article>`;
  }).join('');
}

window.toggleSquadPlayerStats = function (id, btn) {
  const card = btn?.closest('.player') || document.querySelector(`#players .player[data-player-id="${CSS.escape(id)}"]`);
  const panel = document.getElementById(`squad-stats-${id}`) || card?.querySelector('.squadStatsPanel');
  if (!card || !panel) return;
  const open = panel.hidden;
  panel.hidden = !open;
  card.classList.toggle('is-stats-open', open);
  if (open) window.__rdmExpandedStats.add(id);
  else window.__rdmExpandedStats.delete(id);
  const toggleBtn = card.querySelector('[data-toggle-stats]');
  if (toggleBtn) {
    toggleBtn.classList.toggle('active', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    const span = toggleBtn.querySelector('span');
    if (span) span.textContent = open ? 'Hide Stats' : 'View Stats';
  }
};
if (!window.__rdmStatsToggleDelegated) {
  window.__rdmStatsToggleDelegated = true;
  document.addEventListener('click', e => {
    const btn = e.target.closest?.('[data-toggle-stats]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    window.toggleSquadPlayerStats?.(btn.dataset.toggleStats, btn);
  });
}

window.openPlayerShareModal = function (id) {
  const p = (D.players || []).find(x => x.id === id);
  if (!p) return;
  document.getElementById('playerShareModal')?.remove();
  const name = mini(p.name || 'Player');
  const role = mini(p.role || 'Squad Player');
  const avatar = playerPhotoUrl(p.image);
  const shareUrl = `${location.origin}${location.pathname}#player=${encodeURIComponent(p.id)}`;
  const shareText = `${name} (${role}) — Rehan Dominators Mahuawan Official Squad`;
  const waHref = `https://wa.me/?text=${encodeURIComponent(shareText + '\n' + shareUrl)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
  const fbHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
  const tgHref = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
  const hasNative = typeof navigator.share === 'function';
  const m = document.createElement('div');
  m.id = 'playerShareModal';
  m.className = 'modal show rdmUnifiedModal';
  m.innerHTML = `<div class="dialog rdmUnifiedDialog playerShareDialog" role="dialog" aria-modal="true" aria-labelledby="shareModalTitle">
    <button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
    <div class="sharePlayerPreview">
      <img src="${esc(avatar)}" alt="${esc(name)}" referrerPolicy="no-referrer">
      <div>
        <span class="shareKicker">Share Player Profile</span>
        <h2 id="shareModalTitle">${esc(name)}</h2>
        <p>${esc(role)} · ${esc(miniId(p.id))}${p.jersey ? ' · #' + esc(p.jersey) : ''}</p>
      </div>
    </div>
    <div class="shareChannelGrid">
      <a class="shareChannelBtn wa" href="${esc(waHref)}" target="_blank" rel="noopener noreferrer">${window.rdmSocialSvg?.('WHATSAPP') || ''}<span>WhatsApp</span></a>
      <a class="shareChannelBtn x" href="${esc(xHref)}" target="_blank" rel="noopener noreferrer"><span>X / Twitter</span></a>
      <a class="shareChannelBtn fb" href="${esc(fbHref)}" target="_blank" rel="noopener noreferrer">${window.rdmSocialSvg?.('FACEBOOK') || ''}<span>Facebook</span></a>
      <a class="shareChannelBtn tg" href="${esc(tgHref)}" target="_blank" rel="noopener noreferrer">${window.rdmSocialSvg?.('TELEGRAM') || ''}<span>Telegram</span></a>
    </div>
    <div class="shareUrlBox">
      <input type="text" readonly value="${esc(shareUrl)}" aria-label="Shareable player profile URL">
      <button type="button" class="primary" id="shareCopyBtn">Copy Link</button>
    </div>
    ${hasNative ? '<button type="button" class="secondary wide shareNativeBtn" id="shareNativeBtn">Share via Device</button>' : ''}
  </div>`;
  document.body.appendChild(m);
  const close = () => { document.removeEventListener('keydown', onKey); m.remove(); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  m.querySelector('.close').onclick = close;
  m.addEventListener('click', e => { if (e.target === m) close(); });
  const urlInput = m.querySelector('.shareUrlBox input');
  urlInput.addEventListener('focus', () => urlInput.select());
  const copyBtn = m.querySelector('#shareCopyBtn');
  copyBtn.addEventListener('click', async () => {
    let copied = false;
    try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(shareUrl); copied = true; } } catch {}
    if (!copied) { try { urlInput.focus(); urlInput.select(); copied = document.execCommand('copy'); } catch {} }
    if (copied) {
      copyBtn.textContent = 'Copied!';
      toast?.('Profile link copied');
      setTimeout(() => { if (copyBtn.isConnected) copyBtn.textContent = 'Copy Link'; }, 1800);
    } else {
      urlInput.focus();
      urlInput.select();
      toast?.('Select and copy the link');
    }
  });
  m.querySelector('#shareNativeBtn')?.addEventListener('click', async () => {
    try { await navigator.share({ title: `${name} · RDM`, text: shareText, url: shareUrl }); }
    catch (err) { if (err && err.name === 'AbortError') return; copyBtn.click(); }
  });
};
if (!window.__rdmShareDelegated) {
  window.__rdmShareDelegated = true;
  document.addEventListener('click', e => {
    const btn = e.target.closest?.('[data-share-player]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    window.openPlayerShareModal?.(btn.dataset.sharePlayer);
  });
}

window.openSquadEditMenu = function (id) {
  if (!rdmAdmin()) return;
  document.getElementById('squadEditModal')?.remove();
  const p = D.players.find(x => x.id === id);
  if (!p) return;
  const m = document.createElement('div');
  m.id = 'squadEditModal';
  m.className = 'modal show';
  m.innerHTML = `<div class="dialog rdmUnifiedDialog squadEditDialog">
    <button class="close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
    <h2>Edit ${esc(mini(p.name))}</h2>
    <div class="squadEditChoices">
      <button class="squadEditChoice" type="button"><span><b>Change Player Photo</b><small>Upload &amp; crop circular portrait</small></span></button>
      <button class="squadEditChoice" type="button"><span><b>Player Details</b><small>Name · Role · Jersey · Bio</small></span></button>
      <button class="squadEditChoice" type="button"><span><b>Player Stats</b><small>Matches · Runs · Wickets · Career</small></span></button>
    </div>
  </div>`;
  document.body.appendChild(m);
  const choices = m.querySelectorAll('.squadEditChoice');
  choices[0].onclick = () => { m.remove(); window.adminChooseDP?.(id); };
  choices[1].onclick = () => { m.remove(); window.editPlayer?.(id); };
  choices[2].onclick = () => { m.remove(); window.editStats?.(id); };
  m.querySelector('.close').onclick = () => m.remove();
  m.onclick = e => { if (e.target === m) m.remove(); };
};
function syncHomeCaptaincyPortraits() {
  if (!Array.isArray(D?.players)) return;
  const setPortrait = (imgId, nameId, matchFn, fallbackLabel) => {
    const img = document.getElementById(imgId);
    const player = D.players.find(matchFn);
    if (img) {
      const nextSrc = playerPhotoUrl(player?.image);
      img.hidden = false;
      img.removeAttribute('hidden');
      img.onerror = function () {
        this.onerror = null;
        this.src = RDM_FALLBACK_LOGO;
      };
      if (img.getAttribute('src') !== nextSrc) img.src = nextSrc;
      img.alt = mini(player?.name || fallbackLabel);
    }
    const nameEl = document.getElementById(nameId);
    if (nameEl && player?.name) nameEl.textContent = mini(player.name);
  };
  setPortrait('homeCaptainImage', 'homeCaptainName', p => p.id === 'RDM001' || (p.name || '').toUpperCase() === 'REHAN AKHTAR', 'Captain Rehan Akhtar');
  setPortrait('homeViceImage', 'homeViceName', p => p.id === 'RDM003' || (p.name || '').toUpperCase() === 'SAIF ALI', 'Vice-Captain Saif Ali');
}

const renderBeforeSquadFull = render;
render = function () {
  renderBeforeSquadFull();
  renderSquadFullProfiles();
  syncHomeCaptaincyPortraits();
};

window.adminRemovePlayer = function (id) {
  if (!rdmAdmin()) return toast('Admin only');
  const p = D.players.find(x => x.id === id);
  if (!p) return;
  const run = async () => {
    let synced = true;
    try {
      await rdmDB.collection(RCOL.players).doc(id).set(rdmPrepareFirestorePayload(RCOL.players, { id, active: false, updatedMs: Date.now() }), { merge: true });
      rdmSetOverrides(o => {
        if (Array.isArray(o.removedPlayerIds)) o.removedPlayerIds = o.removedPlayerIds.filter(x => x !== id);
        if (Array.isArray(o.extraPlayers)) o.extraPlayers = o.extraPlayers.filter(ep => ep.id !== id);
      });
    } catch (err) {
      synced = false;
      rdmSetOverrides(o => {
        o.removedPlayerIds = [...new Set([...(o.removedPlayerIds || []), id])];
        if (Array.isArray(o.extraPlayers)) o.extraPlayers = o.extraPlayers.filter(ep => ep.id !== id);
      });
      rdmReportWriteError(err, 'Remove player');
    }
    D.players = D.players.filter(x => x.id !== id);
    document.getElementById('adminPlayerProfileModal')?.classList.remove('show');
    rdmRefresh();
    window.refreshAdminSectionManager?.();
    if (synced) toast(`${mini(p.name)} removed from active squad`);
  };
  if (typeof window.rdmConfirmModal === 'function') {
    return window.rdmConfirmModal('Remove Player', `Remove ${mini(p.name)} (${id}) from the active squad roster?`, run);
  }
  return run();
};

window.adminOpenPlayerProfile = function (id) {
  if (!rdmAdmin()) return toast('Admin only');
  const p = D.players.find(x => x.id === id);
  if (!p) return;
  let m = document.getElementById('adminPlayerProfileModal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'adminPlayerProfileModal';
    m.className = 'modal rdmFsModal';
    m.innerHTML = '<div class="dialog publicDialog adminPlayerDialog"><header class="rdmFsNavBar"><button class="close rdmFsBackBtn" type="button" aria-label="Back"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg></button><strong class="rdmFsNavTitle">Player Profile</strong><span class="rdmFsNavSpacer" aria-hidden="true"></span></header><div class="rdmFsBody" id="adminPlayerProfileBody"></div></div>';
    document.body.appendChild(m);
    m.querySelector('.close').onclick = () => m.classList.remove('show');
    m.onclick = e => { if (e.target === m) m.classList.remove('show'); };
  }
  const navTitle = m.querySelector('.rdmFsNavTitle');
  if (navTitle) navTitle.textContent = p.name || 'Player Profile';
  const st = (typeof XD !== 'undefined' && Array.isArray(XD.stats)) ? (XD.stats.find(z => z.playerId === id) || {}) : {};
  const av = (typeof XD !== 'undefined' && Array.isArray(XD.availability)) ? XD.availability.find(z => z.playerId === id) : null;
  const avStatus = (av?.status || 'NOT SET').toUpperCase();
  const n = v => Number(v || 0) || 0;
  const statsStrip = `<div class="adminPlayerQuickStrip">
    <div><span>Matches</span><strong>${n(st.matches)}</strong></div>
    <div><span>Runs</span><strong>${n(st.runs)}</strong></div>
    <div><span>Wickets</span><strong>${n(st.wickets)}</strong></div>
    <div><span>Best</span><strong>${esc(st.bestBowling || '—')}</strong></div>
    <div><span>Availability</span><strong class="${avStatus === 'AVAILABLE' ? 'is-ok' : avStatus === 'UNAVAILABLE' ? 'is-off' : ''}">${esc(mini(avStatus))}</strong></div>
  </div>`;

  document.getElementById('adminPlayerProfileBody').innerHTML = profileHtml(p, false) + statsStrip + `<div class="adminPlayerActions">
    <button type="button" class="primary" onclick="adminEditPlayerProfile('${esc(p.id)}')">Edit Complete Profile</button>
    <button type="button" class="secondary" onclick="editStats('${esc(p.id)}')">Edit Stats</button>
    <button type="button" class="secondary" onclick="setAvailability('${esc(p.id)}')">Availability</button>
    <button type="button" class="secondary" onclick="adminChooseDP('${esc(p.id)}')">Change Photo</button>
    <button type="button" class="secondary" onclick="adminResetDP('${esc(p.id)}')">Use RDM Logo</button>
    <button type="button" class="tinyBtn danger" onclick="adminRemovePlayer('${esc(p.id)}')">Remove Player</button>
  </div>`;
  const dlg = m.querySelector('.publicDialog');
  if (dlg) dlg.scrollTop = 0;
  m.classList.add('show');
};

window.adminEditPlayerProfile = function (id) {
  if (!rdmAdmin()) return;
  const p = D.players.find(x => x.id === id);
  if (!p) return;
  const s0 = socialObj(p.socials?.[0], 0);
  const s1 = socialObj(p.socials?.[1], 1);
  const s2 = socialObj(p.socials?.[2], 2);
  rdmOpenSimpleModal('Edit Complete Player Profile', [
    { name: 'name', label: 'Player Name', value: p.name || '', required: true },
    { name: 'role', label: 'Playing Role', value: p.role || '', required: true, placeholder: 'BATSMAN / ALL-ROUNDER' },
    { name: 'jersey', label: 'Jersey Number', value: p.jersey || '', placeholder: 'e.g. 08' },
    { name: 'nick', label: 'Nickname', value: p.nick || '', placeholder: 'Player nickname' },
    { name: 'detail', label: 'Playing Style & Detail', type: 'textarea', value: p.detail || '', rows: 2, full: true },
    { name: 'bio', label: 'Player Bio', type: 'textarea', value: p.bio || '', rows: 4, full: true },
    { name: 'social1Name', label: 'Social 1 Platform', value: s0.name || '', placeholder: 'Instagram' },
    { name: 'social1Url', label: 'Social 1 Link', value: s0.url || '', placeholder: 'https://...' },
    { name: 'social2Name', label: 'Social 2 Platform', value: s1.name || '', placeholder: 'YouTube' },
    { name: 'social2Url', label: 'Social 2 Link', value: s1.url || '', placeholder: 'https://...' },
    { name: 'social3Name', label: 'Social 3 Platform', value: s2.name || '', placeholder: 'Facebook' },
    { name: 'social3Url', label: 'Social 3 Link', value: s2.url || '', placeholder: 'https://...' }
  ], async d => {
    const name = String(d.name || '').trim();
    const role = String(d.role || '').trim();
    if (!name || !role) { toast('Player name & role required'); throw Error('VALIDATION'); }
    const rawSlots = [
      { name: String(d.social1Name || '').trim(), url: String(d.social1Url || '').trim() },
      { name: String(d.social2Name || '').trim(), url: String(d.social2Url || '').trim() },
      { name: String(d.social3Name || '').trim(), url: String(d.social3Url || '').trim() }
    ];
    const nextSocials = [];
    for (let i = 0; i < rawSlots.length; i++) {
      const slot = rawSlots[i];
      if (!slot.url) continue;
      if (!safeUrl(slot.url)) { toast(`Valid https:// link required for Social ${i + 1}`); throw Error('VALIDATION'); }
      nextSocials.push({ name: slot.name || ('Social ' + (nextSocials.length + 1)), url: slot.url });
    }
    const next = {
      ...p,
      name,
      role,
      detail: String(d.detail || '').trim(),
      jersey: String(d.jersey || '').trim(),
      nick: String(d.nick || '').trim(),
      bio: String(d.bio || '').trim(),
      socials: nextSocials
    };
    Object.assign(p, {
      name: next.name,
      role: next.role,
      detail: next.detail,
      jersey: next.jersey,
      nick: next.nick,
      bio: next.bio,
      socials: next.socials
    });
    const now = Date.now();
    try {
      await rdmDB.collection(RCOL.players).doc(p.id).set(rdmPrepareFirestorePayload(RCOL.players, {
        id: p.id, name: p.name, role: p.role, detail: p.detail, jersey: p.jersey, updatedMs: now
      }), { merge: true });
    } catch (err) {
      rdmReportWriteError(err, 'TeamPlayer save');
    }
    const synced = await rdmProfileWrite(next, { name: p.name, role: p.role, detail: p.detail });
    rdmRefresh();
    if (document.getElementById('adminPlayerProfileModal')?.classList.contains('show')) {
      window.adminOpenPlayerProfile(id);
    }
    if (synced) toast('Player profile saved & synced');
  });
};

(() => {
  try {
    const reqCardId = new URLSearchParams(location.search).get('downloadCard')?.trim();
    if (!reqCardId || window.__rdmDownloadCardBootstrapped) return;
    window.__rdmDownloadCardBootstrapped = true;

    const triggerCardDownload = () => {
      const target = (typeof D !== 'undefined' && Array.isArray(D.players))
        ? D.players.find(p => p.id.toUpperCase() === reqCardId.toUpperCase())
        : null;
      if (!target) return false;
      if (typeof window.openPlayerProfile === 'function') {
        window.openPlayerProfile(target.id);
      }
      setTimeout(() => {
        window.rdmDownloadPlayerCardById?.(target.id, 'png');
      }, 280);
      return true;
    };

    const waitAndRun = (attempt = 0) => {
      if (triggerCardDownload()) return;
      if (attempt < 24) setTimeout(() => waitAndRun(attempt + 1), 350);
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => setTimeout(() => waitAndRun(0), 500), { once: true });
    } else {
      setTimeout(() => waitAndRun(0), 500);
    }
  } catch {}
})();

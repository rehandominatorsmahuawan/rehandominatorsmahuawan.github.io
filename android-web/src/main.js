import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/outfit/500.css';
import '@fontsource/outfit/600.css';
import '@fontsource/outfit/700.css';
import '@fontsource/outfit/800.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/oswald/600.css';
import '@fontsource/oswald/700.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/bricolage-grotesque/600.css';
import '@fontsource/bricolage-grotesque/700.css';
import '@fontsource/bricolage-grotesque/800.css';
import { initApkDeskDecor } from './ui/desk-decor.js';
const CUR_YEAR = new Date().getFullYear();
const CUR_YY = String(CUR_YEAR).slice(-2);
const SEASON_RANGE = `2024–${CUR_YY}`;
import {
  APP_BUILD_INFO,
  CLUB_INFO,
  PLAYER_CODES,
  escHtml,
  formatTextCase,
  resolvePlayerImage,
  safeExternalUrl
} from './data/roster.js';
import { THEMES, getThemeInfo, migrateThemeId } from './data/themes.js';
import { ADMIN_CONSOLE_ENABLED, PORTAL_ENABLED, resolvePortalKey } from 'virtual:rdm-portal';
import { bindApkSuiteEvents, renderApkAnalyticsSuite, renderApkAvailabilityPollCard, renderApkCalendarCard, renderApkCommentaryCard, renderApkLeaderboardsCard, renderApkPointsTableCard, renderApkPostersCard } from './ui/matchday-suite.js';
import {
  bindApkAppleSuite,
  downloadAppleWalletPlayerCard,
  editOwnKitSize,
  renderApkAdminOpsCard,
  renderApkChallengeContactCard,
  renderApkDrawerQuickSection,
  renderApkMatchToolsBar,
  renderApkPlayerSelfCard,
  renderApkProfileExtras,
  renderApkSubtleMatchMeta
} from './ui/apple-suite.js';
import {
  adminDeleteDoc,
  adminRemovePlayer,
  adminSaveBrandSettings,
  adminSaveLiveMatch,
  adminSetPinned,
  adminUpdatePlayer,
  adminUpsertDoc,
  canEditPlayerPortal,
  checkRemoteAppVersion,
  compressImageFile,
  connectAdminCloudSync,
  evaluateAvailableUpdate,
  flushPendingSyncQueue,
  getPendingSyncCount,
  getVerifiedPlayer,
  getVerifiedPlayerId,
  isFirebaseCloudAdmin,
  isFirebaseCloudPlayer,
  isPermissionDeniedError,
  isVerifiedAdmin,
  isVerifiedPlayer,
  loadClubData,
  loginAdminWithPassword,
  loginPlayerWithFirebase,
  loginPlayerWithPassword,
  loginWithEmailPassword,
  logoutAccount,
  logoutPlayerAccount,
  runAutomaticAppUpdates,
  savePlayerAvailability,
  savePlayerCloudPinHash,
  savePlayerPortalProfile,
  sendResetPasswordEmail,
  state,
  subscribeAuthChanges,
  subscribeClubDataRealtime,
  verifyPlayerCurrentPassword
} from './services/firebase-service.js';
import {
  hasPlayerEditPin,
  isCloudSyncPinEnabled,
  isPlayerEditPinUnlocked,
  lockPlayerEditPin,
  needsPlayerEditPin,
  unlockEditPinWithBiometrics
} from './services/player-pin.js';
import {
  canInstallNativeApk,
  canInstallWebPwa,
  canUseBiometricUnlock,
  downloadAndInstallNativeApk,
  downloadApkFile,
  exitNativeApp,
  getAllAppPermissions,
  hideNativeSplash,
  initNativeShell,
  isNativeAndroid,
  isNativePlatform,
  onApkDownloadProgress,
  openApkInstallPermissionSettings,
  openAppNotificationSettings,
  openExternalUrl,
  promptBiometricUnlock,
  requestAllAppPermissions,
  subscribeAppResume,
  syncNativeNotificationBaseline,
  syncStatusBarTheme,
  triggerWebPwaInstall
} from './services/native-bridge.js';
import {
  clearAlertsHistory,
  getAlertsHistory,
  getUnreadAlertCount,
  markAllAlertsRead,
  markPermissionPromptSeen,
  shouldAutoPromptPermissions,
  syncRealtimeNotifications
} from './services/notifications.js';
import { promptApkUpdateIfOutdated } from './services/version-check.js';
import {
  closeTopOverlay,
  downloadMatchPosterCard,
  downloadPlayerProfileCard,
  hasOpenOverlay,
  openAppUpdateSheet,
  openAvatarCropper,
  openConfirmSheet,
  openCustomSheet,
  openFormSheet,
  openLightbox,
  openManagePlayerPinSheet,
  openPermissionsSheet,
  openPlayerPinPromptSheet,
  openThemeSheet,
  showToast
} from './ui/components.js';
import {
  enhanceSelects,
  initPremiumSelectSystem,
  setPremiumSelectAvatarResolver
} from './ui/premium-select.js';
import {
  classifyMatchStatus,
  computeAutoStatsSyncPlan,
  computeBestMatch,
  computeGroundBreakdown,
  computeMatchSummaryStats,
  computeOpponentBreakdown,
  computePlayerAnalytics,
  computePlayerMilestones,
  parseLast5Form,
  portraitPhotoInfo,
  potmCornerBadgeHtml,
  potmInlineTagHtml,
  renderMatchTrendD3,
  resolvePotmPlayer
} from './utils/analytics.js';
import { renderQrSvg } from './utils/qr.js';
import {
  ballsToOvers,
  buildMatchLivePatch,
  buildScorerGraphsSvg,
  computeLiveMatchStrategy,
  createInitialLiveState,
  formatShareableScorecardText,
  parseLiveMatchState,
  recordLiveBall,
  renameOrReplaceLivePlayer,
  retireLiveBatter,
  setLiveCreasePlayers,
  stripLiveStateMarker,
  swapLiveStrike,
  switchLiveInnings
} from './utils/live-score.js';

// Shared THEMES loaded from ./data/themes.js

const ui = {
  screen: 'public', // 'public' | 'playerDetail' | 'subpage' | 'admin' | 'playerPortal' | 'portalAuth' | 'playerAuth'
  portalMode: 'public', // 'public' | 'admin' | 'player'
  portalPlayerId: null,
  publicTab: 'home', // 'home' | 'squad' | 'matches' | 'records' | 'gallery'
  matchesView: 'fixtures', // 'fixtures' | 'xi' | 'tournaments' | 'points' | 'h2h' | 'bestmatch' | 'commentary' | 'calendar' | 'availability'
  recordsView: 'leaderboards', // 'leaderboards' | 'squadstats' | 'mvp' | 'compare' | 'playerrecords' | 'teamrecords' | 'partnerships'
  matchesSubTab: 'fixtures', // legacy alias
  matchesStatusFilter: 'ALL', // 'ALL' | 'UPCOMING' | 'LIVE' | 'COMPLETED'
  recordsSeason: 'ALL', // 'ALL' | '2027' | '2026' | ...
  galleryAlbum: 'ALL',
  squadQuery: '',
  squadFilter: 'ALL',
  detailPlayerId: null,
  morePage: 'honours',
  adminTab: 'overview', // 'overview' | 'squad' | 'matches' | 'content'
  playerAuthTab: 'password', // 'password' | 'firebase'
  playerAuthSelectedId: 'RDM001',
  drawerOpen: false,
  theme: loadInitialTheme(),
  loginError: '',
  loginBusy: false,
  playerLoginError: '',
  playerLoginBusy: false,
  biometricAvailable: false,
  lastBackPressAt: 0
};

// Single-step history stack synced with phone browser history & Capacitor hardware back
const navStack = [];

function snapshotRoute() {
  return {
    screen: ui.screen,
    publicTab: ui.publicTab,
    matchesSubTab: ui.matchesSubTab,
    detailPlayerId: ui.detailPlayerId,
    morePage: ui.morePage,
    adminTab: ui.adminTab,
    playerAuthSelectedId: ui.playerAuthSelectedId
  };
}

function sameRoute(a, b) {
  return a && b &&
    a.screen === b.screen &&
    a.publicTab === b.publicTab &&
    a.matchesSubTab === b.matchesSubTab &&
    a.detailPlayerId === b.detailPlayerId &&
    a.morePage === b.morePage &&
    a.adminTab === b.adminTab &&
    a.playerAuthSelectedId === b.playerAuthSelectedId;
}

function buildRouteHash(r) {
  if (r.screen === 'playerDetail' && r.detailPlayerId) return `#player-${r.detailPlayerId}`;
  if (r.screen === 'subpage') return `#section-${r.morePage}`;
  if (r.screen === 'playerPortal' && ui.portalPlayerId) return `#portal-${ui.portalPlayerId}`;
  if (r.screen === 'playerAuth') return '#player-login';
  if (r.screen === 'portalAuth') return '#portal-verify';
  if (r.screen === 'admin') return `#admin-${r.adminTab}`;
  return `#${r.publicTab || 'home'}`;
}

function applyRouteSnapshot(r) {
  let nextScreen = r.screen;
  let nextPublicTab = r.publicTab || 'home';
  let nextMorePage = r.morePage || 'news';
  if (nextScreen === 'public' && nextPublicTab === 'more') {
    nextPublicTab = 'xi';
  }
  if (nextScreen === 'subpage' && nextMorePage === 'xi') {
    nextScreen = 'public';
    nextPublicTab = 'xi';
  }
  ui.screen = nextScreen;
  ui.publicTab = nextPublicTab;
  ui.matchesSubTab = r.matchesSubTab || 'fixtures';
  ui.detailPlayerId = r.detailPlayerId || null;
  ui.morePage = nextMorePage;
  ui.adminTab = r.adminTab || 'overview';
  if (r.playerAuthSelectedId) ui.playerAuthSelectedId = r.playerAuthSelectedId;
  ui.drawerOpen = false;
  renderApp();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function navigateTo(patch, { push = true, replace = false } = {}) {
  if (patch.publicTab === 'more') {
    patch = { ...patch, publicTab: 'xi' };
  }
  if (patch.screen === 'subpage' && patch.morePage === 'xi') {
    patch = { screen: 'public', publicTab: 'xi' };
  }
  if (patch.screen === 'admin') {
    if (!ADMIN_CONSOLE_ENABLED) {
      patch = { screen: 'public', publicTab: 'home' };
    } else if (!isVerifiedAdmin()) {
      patch = { ...patch, screen: 'portalAuth' };
    }
  }
  if (patch.screen === 'playerPortal') {
    const requestedId = patch.portalPlayerId || ui.portalPlayerId || getVerifiedPlayerId();
    if (!PORTAL_ENABLED) {
      patch = { screen: 'public', publicTab: 'home' };
    } else if (!requestedId || !isVerifiedPlayer(requestedId)) {
      patch = {
        screen: 'playerAuth',
        playerAuthSelectedId: requestedId || ui.playerAuthSelectedId || 'RDM001'
      };
    } else {
      ui.portalMode = 'player';
      ui.portalPlayerId = requestedId;
    }
  }
  if (patch.screen === 'playerAuth' && !PORTAL_ENABLED) {
    patch = { screen: 'public', publicTab: 'home' };
  }
  if (patch.screen === 'portalAuth' && !ADMIN_CONSOLE_ENABLED) {
    patch = { screen: 'public', publicTab: 'home' };
  }

  const next = { ...snapshotRoute(), ...patch };
  const top = navStack[navStack.length - 1];
  const makeHomeRoute = () => ({ ...next, screen: 'public', publicTab: 'home', detailPlayerId: null });

  if (!sameRoute(top, next)) {
    if (next.screen === 'public') {
      const nextTab = next.publicTab || 'home';
      if (nextTab === 'home') {
        // Returning to Home resets the tab stack cleanly (standard app nav)
        const wasSinglePushedTab = Boolean(window.history.state?.rdmPushed && window.history.state?.rdmIdx === 1);
        navStack.length = 0;
        navStack.push(next);
        try {
          if (wasSinglePushedTab) {
            window.history.back();
          } else {
            window.history.replaceState({ rdmIdx: 0, rdmPushed: false }, '', buildRouteHash(next));
          }
        } catch (_) {}
      } else {
        // Non-Home top-level tab: always sit directly above Home (never pile up tabs)
        const wasHomeOnly = navStack.length === 1 && top?.screen === 'public' && (top?.publicTab || 'home') === 'home';
        navStack.length = 0;
        navStack.push(makeHomeRoute(), next);
        try {
          if (wasHomeOnly && !replace && push) {
            window.history.pushState({ rdmIdx: 1, rdmPushed: true }, '', buildRouteHash(next));
          } else {
            window.history.replaceState({ rdmIdx: 1, rdmPushed: Boolean(window.history.state?.rdmPushed) }, '', buildRouteHash(next));
          }
        } catch (_) {}
      }
    } else if (next.screen === 'admin' && top?.screen === 'admin') {
      // Switching admin sub-tabs replaces in place instead of stacking
      navStack[navStack.length - 1] = next;
      try {
        window.history.replaceState({ rdmIdx: navStack.length - 1 }, '', buildRouteHash(next));
      } catch (_) {}
    } else if (replace && navStack.length > 0) {
      navStack[navStack.length - 1] = next;
      try {
        window.history.replaceState({ rdmIdx: navStack.length - 1 }, '', buildRouteHash(next));
      } catch (_) {}
    } else if (next.screen === 'subpage' && top?.screen === 'subpage') {
      // Switching between drawer subpages replaces in place so Back returns straight to main tab
      navStack[navStack.length - 1] = next;
      try {
        window.history.replaceState({ rdmIdx: navStack.length - 1 }, '', buildRouteHash(next));
      } catch (_) {}
    } else if (push || navStack.length === 0) {
      navStack.push(next);
      if (navStack.length > 4) navStack.splice(1, navStack.length - 4);
      try {
        window.history.pushState({ rdmIdx: navStack.length - 1 }, '', buildRouteHash(next));
      } catch (_) {}
    }
  }
  applyRouteSnapshot(next);
}

function setDrawerOpen(open) {
  ui.drawerOpen = !!open;
  const overlay = document.getElementById('drawerOverlay');
  if (overlay) {
    const panel = overlay.querySelector('.drawerPanel');
    if (panel) panel.style.transform = '';
    overlay.classList.remove('dragging');
    overlay.classList.toggle('open', ui.drawerOpen);
    overlay.setAttribute('aria-hidden', ui.drawerOpen ? 'false' : 'true');
  } else {
    renderApp();
  }
}

function stepBackOne() {
  if (hasOpenOverlay()) {
    closeTopOverlay();
    return true;
  }
  if (ui.drawerOpen) {
    setDrawerOpen(false);
    return true;
  }
  if (navStack.length > 1) {
    navStack.pop();
    const prev = navStack[navStack.length - 1];
    try {
      window.history.replaceState({ rdmIdx: navStack.length - 1 }, '', buildRouteHash(prev));
    } catch (_) {}
    applyRouteSnapshot(prev);
    return true;
  }
  // Safety net: if somehow on a non-Home screen with only 1 entry, step back to Home first
  const cur = navStack[0] || snapshotRoute();
  if (cur.screen !== 'public' || (cur.publicTab || 'home') !== 'home') {
    const homeRoute = { ...cur, screen: 'public', publicTab: 'home', detailPlayerId: null };
    navStack.length = 0;
    navStack.push(homeRoute);
    try {
      window.history.replaceState({ rdmIdx: 0 }, '', buildRouteHash(homeRoute));
    } catch (_) {}
    applyRouteSnapshot(homeRoute);
    return true;
  }
  return false;
}

function loadInitialTheme() {
  try {
    const raw = localStorage.getItem('rdm-app-theme') || 'light';
    const next = migrateThemeId(raw);
    if (next !== raw) localStorage.setItem('rdm-app-theme', next);
    return next;
  } catch {
    return 'light';
  }
}

function getThemeLabel(id) {
  const mode = migrateThemeId(id);
  if (mode === 'auto') return 'Auto';
  return mode === 'dark' ? 'Dark' : 'Light';
}

function themeIconSvg(id) {
  const mode = migrateThemeId(id);
  if (mode === 'dark') {
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
  if (mode === 'auto') {
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18V3z" fill="currentColor" stroke="none"/></svg>';
  }
  return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-15.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-15.66 6.34 1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
}

function cycleAppTheme() {
  const order = ['light', 'dark', 'auto'];
  const cur = migrateThemeId(ui.theme);
  const next = order[(order.indexOf(cur) + 1) % order.length];
  applyTheme(next);
  const info = getThemeInfo(next);
  showToast(`Theme: ${next === 'auto' ? `Auto (${info.dark ? 'Dark' : 'Light'})` : getThemeLabel(next)}`);
}

try {
  const _themeMq = window.matchMedia('(prefers-color-scheme: dark)');
  const _onThemeMq = () => { if (migrateThemeId(ui.theme) === 'auto') applyTheme('auto'); };
  if (_themeMq.addEventListener) _themeMq.addEventListener('change', _onThemeMq);
  else if (_themeMq.addListener) _themeMq.addListener(_onThemeMq);
} catch (_) {}

function applyTheme(nextTheme) {
  const valid = migrateThemeId(nextTheme);
  const info = getThemeInfo(valid);
  ui.theme = valid;
  document.documentElement.setAttribute('data-theme', valid);
  document.documentElement.dataset.rdmThemeMode = valid;
  document.documentElement.dataset.rdmTheme = info.dark ? 'dark' : 'light';
  document.documentElement.classList.toggle('dark', Boolean(info.dark));
  try { localStorage.setItem('rdm-app-theme', valid); } catch (_) {}
  syncStatusBarTheme(valid);
  renderApp();
}

function currentLogo() {
  return state.brandLogo || CLUB_INFO.logoPath;
}

function currentApkUrl() {
  return safeExternalUrl(state.apkDownloadUrl) || CLUB_INFO.apkDownloadUrl;
}

function currentReleasesUrl() {
  return safeExternalUrl(state.apkReleasesUrl) || CLUB_INFO.apkReleasesUrl;
}

function currentAppVersion() {
  return String(state.nativeVersionName || state.appVersion || APP_BUILD_INFO.versionName || CLUB_INFO.appVersion || '1.3.1').replace(/^v/i, '');
}

function avatarAttrs(imgUrl) {
  const resolved = resolvePlayerImage(imgUrl, currentLogo());
  const isCrest = resolved === currentLogo() || resolved === CLUB_INFO.logoPath;
  return { src: resolved, cls: isCrest ? 'avatarCircle is-crest' : 'avatarCircle is-photo' };
}

function tabIcon(name) {
  const icons = {
    home: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M3 10.6 12 3l9 7.6v8.9a2 2 0 0 1-2 2h-4.5v-6.2a1.5 1.5 0 0 0-1.5-1.5h-2a1.5 1.5 0 0 0-1.5 1.5v6.2H5a2 2 0 0 1-2-2v-8.9Z" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    squad: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="9" cy="8" r="3.5" fill="currentColor"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0 1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1Z" fill="currentColor"/><circle cx="16.6" cy="9" r="2.6" fill="currentColor" fill-opacity="0.72"/><path d="M15.6 13.7a4.6 4.6 0 0 1 5.9 4.4v.9a1 1 0 0 1-1 1h-4.8a6.8 6.8 0 0 0-.1-6.3Z" fill="currentColor" fill-opacity="0.72"/></svg>',
    matches: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3" y="5" width="18" height="16" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><path d="M3 9.5h18" stroke="currentColor" stroke-width="1.9"/><rect x="7" y="2.5" width="2.2" height="4" rx="1.1" fill="currentColor"/><rect x="14.8" y="2.5" width="2.2" height="4" rx="1.1" fill="currentColor"/><circle cx="9" cy="14" r="1.4" fill="currentColor"/><circle cx="15" cy="14" r="1.4" fill="currentColor"/><circle cx="12" cy="17.2" r="1.4" fill="currentColor"/></svg>',
    gallery: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><circle cx="8.5" cy="9.2" r="1.8" fill="currentColor"/><path d="M4.5 18.5 9.8 13a1.2 1.2 0 0 1 1.7 0l2.2 2.2 1.9-1.9a1.2 1.2 0 0 1 1.7 0l2.8 3.2v1.3a1.2 1.2 0 0 1-1.2 1.2H5.7a1.2 1.2 0 0 1-1.2-1.2v-.3Z" fill="currentColor"/></svg>',
    records: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3.5" y="12" width="4.2" height="8.5" rx="1.4" fill="currentColor" fill-opacity="0.78"/><rect x="9.9" y="5" width="4.2" height="15.5" rx="1.4" fill="currentColor"/><rect x="16.3" y="9" width="4.2" height="11.5" rx="1.4" fill="currentColor" fill-opacity="0.88"/></svg>',
    xi: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="4" y="4" width="16" height="17" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><rect x="8.5" y="2.2" width="7" height="3.6" rx="1.2" fill="currentColor"/><path d="m8.2 13 2.6 2.6 5.2-5.4" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  return icons[name] || '';
}

function drawerIcon(name) {
  const icons = {
    home: tabIcon('home'),
    squad: tabIcon('squad'),
    matches: tabIcon('matches'),
    gallery: tabIcon('gallery'),
    xi: tabIcon('xi'),
    records: tabIcon('records'),
    squadstats: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="14" x2="21" y2="14"/><line x1="9" y1="9" x2="9" y2="20"/></svg>',
    playerrecords: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    teamrecords: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    partnerships: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0M10.5 19a5.5 5.5 0 0 1 11 0"/></svg>',
    tournaments: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="12" cy="9" r="6" fill="currentColor"/><path d="M8.4 13.7 7 21.2a.8.8 0 0 0 1.2.8L12 19.7l3.8 2.3a.8.8 0 0 0 1.2-.8l-1.4-7.5a7.2 7.2 0 0 1-7.2 0Z" fill="currentColor" fill-opacity="0.72"/><circle cx="12" cy="9" r="2.3" fill="rgba(255,255,255,0.42)"/></svg>',
    honours: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M7 3h10v2h3a1 1 0 0 1 1 1v2a4 4 0 0 1-3.3 3.94A5.5 5.5 0 0 1 13 15.9V18h3a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2h3v-2.1a5.5 5.5 0 0 1-4.7-3.96A4 4 0 0 1 3 8V6a1 1 0 0 1 1-1h3V3Zm0 4H5v1a2 2 0 0 0 1.4 1.9A5.6 5.6 0 0 1 7 7Zm10 0a5.6 5.6 0 0 1 .6 2.9A2 2 0 0 0 19 8V7h-2Z" fill="currentColor"/></svg>',
    news: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M4 21h15a2.5 2.5 0 0 0 2.5-2.5V5.5A2 2 0 0 0 19.5 3.5H8A2 2 0 0 0 6 5.5v13a2.5 2.5 0 0 1-2.5 2.5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.8"/><rect x="9.5" y="7" width="8.5" height="3.2" rx="1" fill="currentColor"/><path d="M9.5 13h8.5M9.5 16.5h5.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    updates: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M12 2.4 14.3 8.2 20 10.5l-5.7 2.3L12 18.6l-2.3-5.8L4 10.5l5.7-2.3L12 2.4Z" fill="currentColor"/><path d="M18.6 15.2 19.5 17.6 22 18.5l-2.5.9-.9 2.4-.9-2.4-2.5-.9 2.5-.9.9-2.4Z" fill="currentColor" fill-opacity="0.72"/></svg>',
    socials: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l1.9-5.4A8.5 8.5 0 1 1 21 11.5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="8.8" cy="11.5" r="1.2" fill="currentColor"/><circle cx="12.2" cy="11.5" r="1.2" fill="currentColor"/><circle cx="15.6" cy="11.5" r="1.2" fill="currentColor"/></svg>',
    about: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9"/><path d="M12 11v5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="7.6" r="1.3" fill="currentColor"/></svg>',
    alerts: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M12 3a6 6 0 0 0-6 6v4l-2 2.5h16L18 13V9a6 6 0 0 0-6-6Z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.6 18.8a2.5 2.5 0 0 0 4.8 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    download: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="6" y="2.5" width="12" height="19" rx="2.8" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><path d="M12 7v6.5m0 0-2.6-2.5m2.6 2.5 2.6-2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="17.8" r="1.2" fill="currentColor"/></svg>',
    calc: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="4" y="2.5" width="16" height="19" rx="3" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9"/><rect x="7.5" y="5.8" width="9" height="3.2" rx="1" fill="currentColor"/><circle cx="9" cy="13" r="1.15" fill="currentColor"/><circle cx="12" cy="13" r="1.15" fill="currentColor"/><circle cx="15" cy="13" r="1.15" fill="currentColor"/><circle cx="9" cy="17" r="1.15" fill="currentColor"/><circle cx="12" cy="17" r="1.15" fill="currentColor"/><circle cx="15" cy="17" r="1.15" fill="currentColor"/></svg>',
    poster: tabIcon('gallery'),
    posters: tabIcon('gallery'),
    commentary: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    leaderboards: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    points: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    h2h: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    availability: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    bestmatch: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    mvp: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    compare: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>',
    breakdowns: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    challenge: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M13 2 3.5 13.5h7L9.8 22l10.7-12h-7L13 2Z" fill="currentColor"/></svg>'
  };
  return icons[name] || '';
}

/* ==================== RENDERERS ==================== */

function renderTopBar({ title = 'RDM Official', showBack = false, showPublicNav = true, rightActionHtml = '' }) {
  const navItems = [
    ['home', 'Home'],
    ['squad', 'Squad'],
    ['matches', 'Matches'],
    ['records', 'Records'],
    ['gallery', 'Gallery']
  ];

  const leftControl = showBack
    ? `<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`
    : `<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`;

  const unreadCount = getUnreadAlertCount();
  const alertBtnHtml = `<button type="button" class="topAlertBtn" id="btnOpenAlerts" aria-label="Alerts &amp; Permissions"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${unreadCount > 0 ? '<span class="topAlertDot" aria-hidden="true"></span>' : ''}</button>`;
  const themeBtnHtml = `<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Theme: ${escHtml(getThemeLabel(ui.theme))} (tap to switch)" title="Theme: ${escHtml(getThemeLabel(ui.theme))}">${themeIconSvg(ui.theme)}</button>`;
  const searchBtnHtml = `<button type="button" class="topThemeBtn" id="btnOpenSpotlight" aria-label="Search RDM"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>`;
  const defaultRight = rightActionHtml ? `${alertBtnHtml}${searchBtnHtml}${rightActionHtml}` : `${alertBtnHtml}${themeBtnHtml}${searchBtnHtml}`;

  return `
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${leftControl}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${escHtml(currentLogo())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
            <span class="topBrandText">${escHtml(title)}</span>
          </button>
        </div>
        ${showPublicNav ? `
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${navItems.map(([id, label]) => `
              <button type="button" class="topNavLink ${ui.screen === 'public' && ui.publicTab === id ? 'active' : ''}" data-public-tab="${id}">${label}</button>
            `).join('')}
          </nav>
        ` : '<div></div>'}
        ${defaultRight ? `<div class="topBarActions">${defaultRight}</div>` : ''}
      </div>
    </header>
  `;
}

function renderSideDrawer() {
  const drawerGroups = [
    {
      label: 'Team Menu',
      items: [
        ['honours', 'Honours'],
        ['posters', 'Poster Studio'],
        ['news', 'Team News'],
        ['updates', 'Official Updates'],
        ['socials', 'Channels & Contact'],
        ['download', 'Get App']
      ]
    }
  ];

  const activePlayer = PORTAL_ENABLED ? getVerifiedPlayer() : null;
  const playerPortalBtn = PORTAL_ENABLED
    ? `<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${activePlayer ? `My Portal · ${escHtml(formatTextCase(activePlayer.name))}` : 'Player Login'}</button>`
    : '';
  const adminPortalBtn = ADMIN_CONSOLE_ENABLED
    ? `<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${isVerifiedAdmin() ? 'Open Admin Console' : 'Admin Panel'}</button>`
    : '';

  return `
    <div class="drawerOverlay ${ui.drawerOpen ? 'open' : ''}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${ui.drawerOpen ? 'false' : 'true'}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${escHtml(currentLogo())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
            <div>
              <strong>RDM Official</strong>
              <span>Cricket Team · Mahuawan, Bihar</span>
            </div>
          </div>
        </div>

        <div class="drawerBody">
          ${drawerGroups.map(g => `
            <div class="drawerGroup">
              <div class="drawerGroupLabel">${escHtml(g.label)}</div>
              ${g.items.map(([id, label]) => `
                <button type="button" class="drawerNavBtn ${ui.screen === 'subpage' && ui.morePage === id ? 'active' : ''}" data-open-subpage="${id}">
                  <span class="drawerNavLeft">
                    <span class="drawerNavIcon" aria-hidden="true">${drawerIcon(id)}</span>
                    <span>${label}</span>
                  </span>
                  <span aria-hidden="true">›</span>
                </button>
              `).join('')}
            </div>
          `).join('')}
          ${renderApkDrawerQuickSection()}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${escHtml(getThemeLabel(ui.theme))}</button>
          ${playerPortalBtn}
          ${adminPortalBtn}
        </div>
      </aside>
    </div>
  `;
}

function renderWebFooter() {
  return `
    <footer class="webFooter webFooterMinimal" aria-label="Rehan Dominators Mahuawan Footer">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${escHtml(currentLogo())}" alt="Rehan Dominators Mahuawan Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
          <div>
            <strong>Rehan Dominators Mahuawan</strong>
            <span>© 2024–${CUR_YEAR} · Season ${SEASON_RANGE} · Mahuawan, Gopalganj, Bihar</span>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function renderPortalSingleFooter(mode = 'player') {
  const isAdm = mode === 'admin';
  return `
    <footer class="portalSingleFooter webFooterMinimal" aria-label="${isAdm ? 'Admin Console Footer' : 'Player Profile Footer'}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${escHtml(currentLogo())}" alt="Rehan Dominators Mahuawan Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
          <div>
            <strong>Rehan Dominators Mahuawan</strong>
            <span>© 2024–${CUR_YEAR} · Season ${SEASON_RANGE} · Mahuawan, Gopalganj, Bihar</span>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function renderPublicBottomNav() {
  const tabs = [
    ['home', 'Home'],
    ['squad', 'Squad'],
    ['matches', 'Matches'],
    ['records', 'Records'],
    ['gallery', 'Gallery']
  ];
  return `
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${tabs.map(([id, label]) => `
          <button type="button" class="navTabBtn ${ui.screen === 'public' && ui.publicTab === id ? 'active' : ''}" data-public-tab="${id}" aria-current="${ui.screen === 'public' && ui.publicTab === id ? 'page' : 'false'}">
            <span class="navIconPill">${tabIcon(id)}</span>
            <span>${label}</span>
          </button>
        `).join('')}
      </div>
    </nav>
  `;
}

function renderBestMatchCardHtml(info, { compact = false } = {}) {
  if (!info || !info.match) {
    return `
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;
  }

  const m = info.match;
  const meta = [m.date, m.matchType, m.venueName || m.venue].filter(Boolean).map(formatTextCase).join(' · ');
  const verdict = [m.result, m.margin].filter(Boolean).map(formatTextCase).join(' · ') || formatTextCase(m.note || 'Completed Match');
  const potmPlayer = m.potm ? resolvePotmPlayer(m.potm, state.players) : null;
  const potmName = potmPlayer ? formatTextCase(potmPlayer.name) : formatTextCase(m.potm || '');
  const potmPhoto = portraitPhotoInfo(potmPlayer?.image || '', currentLogo());

  const potmRowHtml = m.potm ? `
    <div class="spotlightPotmRow${potmPlayer ? ' is-clickable' : ''}"${potmPlayer ? ` role="button" tabindex="0" data-open-player="${escHtml(potmPlayer.id)}"` : ''}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${potmPhoto.isCrest ? 'is-crest' : 'is-photo'}" src="${escHtml(potmPhoto.src)}" alt="${escHtml(potmName)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
        ${potmCornerBadgeHtml(1, `Player of the Match: ${potmName}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${potmInlineTagHtml('Player of the Match')}
        <strong>${escHtml(potmName)}</strong>
        ${potmPlayer?.role ? `<small>${escHtml(formatTextCase(potmPlayer.role))}</small>` : ''}
      </div>
    </div>
  ` : '';

  return `
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${escHtml(info.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${escHtml(formatTextCase(m.opponent || 'Opponent'))}</h3>
        </div>
      </div>
      ${meta ? `<p class="spotlightMeta num">${escHtml(meta)}</p>` : ''}
      ${potmRowHtml}
      ${(m.ourScore || m.oppScore) ? `
        <div class="spotlightScoreStrip">
          <div class="spotlightScoreCell">
            <span>RDM Score</span>
            <strong class="num">${escHtml(m.ourScore || '—')}${m.ourOvers ? ` (${escHtml(m.ourOvers)} ov)` : ''}</strong>
          </div>
          <div class="spotlightScoreCell">
            <span>${escHtml(formatTextCase(m.opponent || 'Opponent'))}</span>
            <strong class="num">${escHtml(m.oppScore || '—')}${m.oppOvers ? ` (${escHtml(m.oppOvers)} ov)` : ''}</strong>
          </div>
        </div>
      ` : ''}
      <p class="spotlightVerdict">${escHtml(verdict)}</p>
      <div class="spotlightActions">
        <button type="button" class="btnSecondary btnSm" data-public-tab="matches">View Match Centre</button>
        ${!compact ? `<button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>` : ''}
      </div>
    </article>
  `;
}

function renderHomeHighlightsSection() {
  const bestMatchInfo = computeBestMatch(state.matches);
  const analytics = computePlayerAnalytics(state.players, state.stats, state.matches, state.achievements);
  const mvp = analytics.bestPlayer;

  let mvpHtml = '';
  if (mvp) {
    const mvpAv = portraitPhotoInfo(mvp.p.image, currentLogo());
    const mvpBadge = mvp.potmCount > 0
      ? potmCornerBadgeHtml(mvp.potmCount, `${mvp.potmCount}× Player of the Match`)
      : '';
    const mvpChip = mvp.potmCount > 0
      ? potmInlineTagHtml(`${mvp.potmCount}× Player of the Match`)
      : '';
    const code = PLAYER_CODES[mvp.p.id] || mvp.p.id;
    mvpHtml = `
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${escHtml(mvp.p.id)}">
            <img class="mvpAvatar avatarCircle ${mvpAv.isCrest ? 'is-crest' : 'is-photo'}" src="${escHtml(mvpAv.src)}" alt="${escHtml(mvp.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
            ${mvpBadge}
          </div>
          <div class="mvpIdentity">
            <small class="num">${escHtml(mvp.p.id)} · ${escHtml(code)} · ${escHtml(String(mvp.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${escHtml(formatTextCase(mvp.p.name))}</h3>
            <b>${escHtml(formatTextCase(mvp.p.role))}</b>
            ${mvpChip}
          </div>
        </div>
        <div class="mvpStatsStrip">
          <div class="mvpStatCell"><strong class="num">${mvp.s.matches}</strong><span>Matches</span></div>
          <div class="mvpStatCell"><strong class="num">${mvp.s.runs}</strong><span>Runs</span></div>
          <div class="mvpStatCell"><strong class="num">${mvp.s.wickets}</strong><span>Wickets</span></div>
          <div class="mvpStatCell"><strong class="num">${mvp.potmCount}</strong><span>POTM</span></div>
        </div>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-open-player="${escHtml(mvp.p.id)}">View Profile</button>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${escHtml(mvp.p.id)}">Compare Players</button>
        </div>
      </article>
    `;
  } else {
    mvpHtml = `
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <h3 class="spotlightTitle">Compare Any Two Players</h3>
        <p class="spotlightMeta">Player impact rankings unlock automatically as match stats and POTM awards are logged. Compare squad members anytime.</p>
        <div class="spotlightActions">
          <button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>
          <button type="button" class="btnSecondary btnSm" data-open-subpage="records">Team Records</button>
        </div>
      </article>
    `;
  }

  return `
    <section aria-label="Best Match and Best Player highlights">
      <div class="sectionHeader" style="margin-bottom:12px;">
        <div>
          <span class="sectionKicker">Match &amp; Squad Spotlight</span>
          <h2 class="sectionTitle">Best Match &amp; MVP Highlights</h2>
        </div>
      </div>
      <div id="homePerformanceHighlights" class="homeHighlightsGrid">
        ${renderBestMatchCardHtml(bestMatchInfo, { compact: true })}
        ${mvpHtml}
      </div>
    </section>
  `;
}

function renderHomeTab() {
  const liveMatch = state.matches.find(m => classifyMatchStatus(m) === 'LIVE');
  const upcoming = liveMatch || state.matches.find(m => classifyMatchStatus(m) === 'UPCOMING');
  const recent = state.matches.find(m => classifyMatchStatus(m) === 'COMPLETED');
  const heroFixture = liveMatch || upcoming || recent;
  const pinnedUpdate = state.updates.find(u => u.pinned) || state.updates[0];
  const latestNews = state.news.find(n => n.pinned) || state.news[0];
  const featuredItem = pinnedUpdate || latestNews;

  const captain = state.players.find(p => p.id === 'RDM001') || state.players[0];
  const vice = state.players.find(p => p.id === 'RDM003');
  const keeper = state.players.find(p => p.id === 'RDM006');
  const leaders = [captain, vice, keeper].filter(Boolean);

  const heroTicketHtml = heroFixture ? `
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${liveMatch ? 'Live Matchday' : upcoming ? 'Next Fixture' : 'Latest Result'}</span>
        <span class="heroTicketMeta num">${escHtml(heroFixture.date || 'Scheduled')}${heroFixture.time ? ' · ' + escHtml(heroFixture.time) : ''}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${escHtml(formatTextCase(heroFixture.opponent || 'Opponent'))}</div>
      <div class="heroTicketBottom">
        <span>${escHtml(formatTextCase(heroFixture.venueName || heroFixture.venue || CLUB_INFO.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  ` : `
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season ${SEASON_RANGE}</span>
        <span class="heroTicketMeta num">${state.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${escHtml(formatTextCase(CLUB_INFO.motto))}</div>
      <div class="heroTicketBottom">
        <span>${escHtml(CLUB_INFO.locationLabel)}</span>
        <span class="heroTicketAction">Team Records ›</span>
      </div>
    </button>
  `;

  return `
    ${state.loadError ? `<div class="infoBanner"><span>${escHtml(state.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>` : ''}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${escHtml(CLUB_INFO.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroCrestBadge">
              <img src="${escHtml(currentLogo())}" alt="RDM Official Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
            </div>
            <div class="heroBannerCopy">
              <span class="heroEyebrow">Official Cricket Team · Est. ${escHtml(CLUB_INFO.founded)}</span>
              <h1 class="heroDisplayTitle">${escHtml(formatTextCase(CLUB_INFO.orgName))}</h1>
              <p>${escHtml(CLUB_INFO.locationLabel)} · Limited Overs &amp; T20</p>
            </div>
          </div>
          <div class="heroBannerBottom">
            <div class="heroToolbarActions">
              <button type="button" class="heroPrimaryBtn" data-public-tab="squad">Explore Squad</button>
              <button type="button" class="heroGhostBtn" data-public-tab="matches">Match Centre</button>
            </div>
          </div>
        </div>
        ${heroTicketHtml}
      </div>
    </section>

    <section class="kpiStripGrid" aria-label="Team overview metrics">
      <button type="button" class="kpiCardBtn is-featured" data-public-tab="squad">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${tabIcon('squad')}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${state.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${drawerIcon('honours')}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${state.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${tabIcon('matches')}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${state.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${tabIcon('gallery')}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${state.gallery.length}</strong>
          <span class="kpiLabel">Gallery Photos</span>
        </div>
      </button>
    </section>

    <div class="homeSplitGrid">
      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:10px;">
            <div>
              <span class="sectionKicker">${liveMatch ? '<span class="liveTagInline"><span class="liveStreamDot"></span>Live Match</span>' : 'Match Centre'}</span>
              <h2 class="sectionTitle">${liveMatch ? 'Live Match &amp; Strategy' : upcoming ? 'Upcoming Fixture' : recent ? 'Recent Match' : 'Match Schedule'}</h2>
            </div>
          </div>
          ${(upcoming || recent)
            ? renderMatchSummaryBlock(upcoming || recent)
            : '<p class="sectionSub" style="margin-top:4px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
        </div>
        <div class="apkCardBottomAction">
          <button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>
        </div>
      </article>

      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:10px;">
            <div>
              <span class="sectionKicker">Official Dispatch</span>
              <h2 class="sectionTitle">${featuredItem ? escHtml(formatTextCase(featuredItem.title || 'Team Update')) : 'Team Announcements'}</h2>
            </div>
          </div>
          ${featuredItem ? `
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${escHtml(formatTextCase(featuredItem.text || ''))}</p>
            ${featuredItem.date ? `<p class="sectionSub num" style="margin-top:8px;">Published ${escHtml(featuredItem.date)}</p>` : ''}
          ` : '<p class="sectionSub" style="margin-top:4px;">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        <div class="apkCardBottomAction">
          ${(pinnedUpdate?.url && safeExternalUrl(pinnedUpdate.url)) ? `<button type="button" class="btnSecondary btnSm" data-ext-url="${escHtml(safeExternalUrl(pinnedUpdate.url))}">Open Link</button>` : ''}
          <button type="button" class="btnGhost btnSm" data-open-subpage="updates">All Updates ›</button>
        </div>
      </article>
    </div>

    <section>
      <div class="sectionHeader" style="margin-bottom:12px;">
        <div>
          <span class="sectionKicker">Team Leadership</span>
          <h2 class="sectionTitle">Leading the Dominators</h2>
        </div>
      </div>
      <div class="leaderRow">
        ${leaders.map(p => {
          const av = avatarAttrs(p.image);
          const code = PLAYER_CODES[p.id] || p.id;
          return `
            <button type="button" class="leaderCard" data-open-player="${escHtml(p.id)}">
              <div class="leaderCardTop">
                <img class="${av.cls}" src="${escHtml(av.src)}" alt="${escHtml(p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
                <span class="metaCode">${escHtml(p.jersey ? '#' + p.jersey : code)}</span>
              </div>
              <div class="leaderCardBody">
                <div class="leaderCardMeta">${escHtml(formatTextCase(p.role))}</div>
                <div class="leaderCardTitle">${escHtml(formatTextCase(p.name))}</div>
                ${p.detail ? `<div class="leaderCardSub">${escHtml(formatTextCase(p.detail))}</div>` : ''}
              </div>
            </button>
          `;
        }).join('')}
      </div>
      <div class="apkCardBottomAction">
        <button type="button" class="btnGhost btnSm" data-public-tab="squad">Full Squad ›</button>
      </div>
    </section>

    ${renderHomeHighlightsSection()}
    ${renderApkProShowcaseSections()}
  `;
}

function renderApkProShowcaseSections() {
  try {
    const players = Array.isArray(state.players) ? state.players : [];
    const matches = Array.isArray(state.matches) ? state.matches : [];
    const honours = Array.isArray(state.honours) ? state.honours : [];
    const analyticsResult = computePlayerAnalytics(players, state.stats || [], matches, state.achievements || []);
    const analyticsList = Array.isArray(analyticsResult?.ranked) ? analyticsResult.ranked : [];
    const matchStats = computeMatchSummaryStats(matches) || {};

    const roles = { BATSMAN: 0, ALLROUNDER: 0, BOWLER: 0, LEADERS: 0 };
    players.forEach(p => {
      const r = String(p?.role || '').toUpperCase();
      if (r.includes('CAPTAIN') || r.includes('KEEPER') || r.includes('WK')) roles.LEADERS++;
      if (r.includes('ALL-ROUNDER') || r.includes('ALL ROUNDER')) roles.ALLROUNDER++;
      else if (r.includes('BOWLER')) roles.BOWLER++;
      else if (r.includes('BATSMAN') || r.includes('BATTER')) roles.BATSMAN++;
    });
    const totalSquad = Math.max(1, players.length || 17);

    const played = Number(matchStats.played || 0);
    const wins = Number(matchStats.wins || 0);
    const losses = Number(matchStats.losses || 0);
    const winPctNum = typeof matchStats.winPctNum === 'number' && Number.isFinite(matchStats.winPctNum)
      ? matchStats.winPctNum
      : 0;
    const winPctDisplay = played > 0 && typeof matchStats.winPctText === 'string' && matchStats.winPctText !== '—'
      ? matchStats.winPctText
      : '—';
    const recentForm = Array.isArray(matchStats.recentForm) ? matchStats.recentForm.slice(0, 5) : [];

    const circ = 2 * Math.PI * 30;
    const ringRatio = played > 0 ? Math.max(0, Math.min(1, winPctNum / 100)) : 0.72;
    const dashOffset = circ * (1 - ringRatio);

    const getRuns = item => Number(item?.s?.runs || 0);
    const getHs = item => Number(item?.s?.highScore || 0);
    const getWkts = item => Number(item?.s?.wickets || 0);
    const getMatches = item => Number(item?.s?.matches || 0);
    const getMvp = item => Number(item?.mvpPoints || 0);

    const sortedRuns = [...analyticsList].sort((a, b) => (getRuns(b) - getRuns(a)) || (getHs(b) - getHs(a)) || (getMvp(b) - getMvp(a)));
    const sortedWkts = [...analyticsList].sort((a, b) => (getWkts(b) - getWkts(a)) || (getMatches(b) - getMatches(a)) || (getMvp(b) - getMvp(a)));
    const topBat = sortedRuns[0] || null;
    const topBowl = sortedWkts.find(x => x?.p?.id !== topBat?.p?.id && getWkts(x) > 0) || sortedWkts[0] || null;
    const topMvp = analyticsResult?.bestPlayer || analyticsList[0] || null;

    const totalRuns = analyticsList.reduce((sum, x) => sum + getRuns(x), 0);
    const totalWkts = analyticsList.reduce((sum, x) => sum + getWkts(x), 0);

    const trophies = [
      { year: '2024', title: 'MPL Champions', img: 'assets/trophy-2024.png' },
      { year: '2025', title: 'Defending Winners', img: 'assets/trophy-2025.png' },
      { year: '2026', title: 'Season Honours', img: 'assets/trophy-2026.png' }
    ];
    honours.slice(0, 3).forEach((h, i) => {
      if (!trophies[i] || !h) return;
      if (h.year) trophies[i].year = String(h.year);
      if (h.title) trophies[i].title = String(h.title);
    });

    const spotCard = (label, val, unit, subMeta, item, cls) => {
      if (!item?.p) return '';
      const av = avatarAttrs(item.p.image);
      return `
        <button type="button" class="apkSpotCard ${cls}" data-open-player="${escHtml(item.p.id)}">
          <div class="apkSpotTop">
            <span class="apkSpotLabel">${escHtml(label)}</span>
            <span class="apkSpotCode num">${escHtml(item.p.id || '')}</span>
          </div>
          <div class="apkSpotRow">
            <img class="apkSpotAvatar ${av.cls}" src="${escHtml(av.src)}" alt="${escHtml(item.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
            <div class="apkSpotMeta">
              <strong>${escHtml(formatTextCase(item.p.name))}</strong>
              <span>${escHtml(subMeta)}</span>
            </div>
            <div class="apkSpotStat">
              <b class="num">${escHtml(val)}</b>
              <small>${escHtml(unit)}</small>
            </div>
          </div>
        </button>
      `;
    };

    const batSub = topBat
      ? `${formatTextCase(topBat.p?.role || 'Batter')}${getHs(topBat) > 0 ? ` · HS ${getHs(topBat)}` : ''}`
      : 'Batter';
    const bowlSub = topBowl
      ? `${formatTextCase(topBowl.p?.role || 'Bowler')}${topBowl.s?.bestBowling ? ` · Best ${topBowl.s.bestBowling}` : ''}`
      : 'Bowler';
    const mvpSub = topMvp
      ? `${formatTextCase(topMvp.p?.role || 'All-Rounder')}${topMvp.potmCount > 0 ? ` · ${topMvp.potmCount}× POTM` : ''}`
      : 'Core Impact';

    return `
      <section class="apkProSection" aria-label="Quick Matchday Access">
        <div class="apkQuickGrid">
          <button type="button" class="apkQuickTile" data-public-tab="matches">
            <span class="apkQuickIcon" aria-hidden="true">${tabIcon('matches')}</span>
            <span class="apkQuickKicker">Center</span>
            <strong>Matches</strong>
            <small class="num">${matches.length} Logged</small>
          </button>
          <button type="button" class="apkQuickTile" data-open-subpage="xi">
            <span class="apkQuickIcon" aria-hidden="true">${tabIcon('xi')}</span>
            <span class="apkQuickKicker">Lineup</span>
            <strong>Playing XI</strong>
            <small>Matchday Squad</small>
          </button>
          <button type="button" class="apkQuickTile" data-public-tab="records">
            <span class="apkQuickIcon" aria-hidden="true">${drawerIcon('records')}</span>
            <span class="apkQuickKicker">Leaders</span>
            <strong>Records</strong>
            <small>Season Leaders</small>
          </button>
          <button type="button" class="apkQuickTile" data-open-subpage="honours">
            <span class="apkQuickIcon" aria-hidden="true">${drawerIcon('honours')}</span>
            <span class="apkQuickKicker">Legacy</span>
            <strong>Honours</strong>
            <small class="num">${Math.max(3, honours.length)} Trophies</small>
          </button>
        </div>
      </section>

      <section class="apkProSection">
        <div class="sectionHeader" style="margin-bottom:12px;">
          <div>
            <span class="sectionKicker">Team Intelligence</span>
            <h2 class="sectionTitle">Form, Balance &amp; Leaders</h2>
          </div>
        </div>

        <article class="apkIntelCard">
          <div class="apkIntelTop">
            <div class="apkRingWrap">
              <svg viewBox="0 0 74 74" width="74" height="74" aria-hidden="true">
                <circle class="apkRingTrack" cx="37" cy="37" r="30" fill="none" stroke-width="6"/>
                <circle class="apkRingFill" cx="37" cy="37" r="30" fill="none" stroke-width="6" stroke-linecap="round"
                  stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}" transform="rotate(-90 37 37)"/>
              </svg>
              <div class="apkRingCenter">
                <strong class="num">${escHtml(winPctDisplay)}</strong>
                <span>Win Rate</span>
              </div>
            </div>
            <div class="apkIntelNums">
              <div><span>Runs</span><strong class="num">${totalRuns > 0 ? totalRuns : '—'}</strong></div>
              <div><span>Wickets</span><strong class="num">${totalWkts > 0 ? totalWkts : '—'}</strong></div>
              <div><span>Played</span><strong class="num">${played > 0 ? played : matches.length}</strong></div>
              <div><span>Record</span><strong class="num">${played > 0 ? `${wins}W-${losses}L` : 'Ready'}</strong></div>
            </div>
          </div>
          <div class="apkFormStrip">
            <span class="apkFormLbl">Recent Form</span>
            <div class="apkFormChips">
              ${recentForm.length
                ? recentForm.map(f => `<span class="apkFormChip is-${escHtml(f.code)}" title="${escHtml(f.opponent || 'Match')}">${escHtml(f.code)}</span>`).join('')
                : '<span class="apkFormMuted">Updates after match results</span>'}
            </div>
          </div>
        </article>

        <article class="apkRolesCard">
          <div class="apkRoleHead">
            <strong>Squad Composition</strong>
            <span class="num">${players.length} Players</span>
          </div>
          <div class="apkRoleBar" aria-hidden="true">
            <span class="is-bat" style="width:${Math.max(10, (roles.BATSMAN / totalSquad) * 100).toFixed(1)}%"></span>
            <span class="is-all" style="width:${Math.max(10, (roles.ALLROUNDER / totalSquad) * 100).toFixed(1)}%"></span>
            <span class="is-lead" style="width:${Math.max(10, (roles.LEADERS / totalSquad) * 100).toFixed(1)}%"></span>
          </div>
          <div class="apkRoleBtns">
            <button type="button" class="apkRoleBtn" data-apk-role="BATSMAN"><i class="is-bat"></i><span>Batters</span><strong class="num">${roles.BATSMAN}</strong></button>
            <button type="button" class="apkRoleBtn" data-apk-role="ALLROUNDER"><i class="is-all"></i><span>All-Round</span><strong class="num">${roles.ALLROUNDER}</strong></button>
            <button type="button" class="apkRoleBtn" data-apk-role="LEADERS"><i class="is-lead"></i><span>Leaders</span><strong class="num">${roles.LEADERS}</strong></button>
          </div>
        </article>

        <div class="apkSpotStack">
          ${(() => {
            const hasBat = getRuns(topBat) > 0;
            const hasBowl = getWkts(topBowl) > 0;
            const hasMvp = getMvp(topMvp) > 0;
            if (!hasBat && !hasBowl && !hasMvp) {
              return spotCard('Team Captain · Lead', `${players.length}`, 'Squad', batSub, topBat, 'is-bat');
            }
            const out = [];
            out.push(spotCard('Batting Leader', hasBat ? String(getRuns(topBat)) : '—', 'Runs', batSub, topBat, 'is-bat'));
            if (hasBowl || topBowl?.p?.id !== topBat?.p?.id) {
              out.push(spotCard('Bowling Leader', hasBowl ? String(getWkts(topBowl)) : '—', 'Wkts', bowlSub, topBowl, 'is-bowl'));
            }
            if (topMvp && topMvp.p?.id !== topBat?.p?.id && topMvp.p?.id !== topBowl?.p?.id && hasMvp) {
              out.push(spotCard('Core Impact', String(getMvp(topMvp)), 'MVP', mvpSub, topMvp, 'is-mvp'));
            }
            return out.join('');
          })()}
        </div>
        <div class="apkCardBottomAction">
          <button type="button" class="btnGhost btnSm" data-public-tab="records">Records ›</button>
        </div>
      </section>

      <section class="apkProSection apkTrophySectionBg">
        <div class="apkSecBgBody">
          <div class="sectionHeader apkTrophyHead" style="margin-bottom:10px;">
            <div>
              <span class="sectionKicker">Silverware</span>
              <h2 class="sectionTitle">Trophy Cabinet</h2>
            </div>
          </div>
          <div class="apkTrophyShelfWrap">
            <div class="apkTrophyRow">
              ${trophies.map((t, i) => `
                <button type="button" class="apkTrophyCard ${i === 1 ? 'is-featured' : ''}" data-open-subpage="honours">
                  <span class="apkTrophyYear num">${escHtml(t.year)}</span>
                  <div class="apkTrophyStage">
                    <img src="${escHtml(t.img)}" alt="${escHtml(t.year + ' ' + t.title)}" loading="lazy" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
                  </div>
                  <strong class="apkTrophyLabel">${escHtml(formatTextCase(t.title))}</strong>
                </button>
              `).join('')}
            </div>
            <div class="apkTrophyShelfBar" aria-hidden="true"></div>
          </div>
          <div class="apkCardBottomAction is-trophy">
            <button type="button" class="btnGhost btnSm" data-open-subpage="honours">All Honours ›</button>
          </div>
        </div>
      </section>

      <section class="apkProSection apkEraSectionBg">
        <img class="apkSecBgImg" src="src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg" alt="" aria-hidden="true" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.display='none'">
        <span class="apkSecBgScrim is-tunnel" aria-hidden="true"></span>
        <div class="apkSecBgBody">
          <div class="sectionHeader" style="margin-bottom:8px;">
            <div>
              <span class="sectionKicker">Team Journey</span>
              <h2 class="sectionTitle">2024 – ${CUR_YEAR} Era</h2>
            </div>
          </div>
          <div class="apkEraRow">
            <div class="apkEraCard"><span class="num">2024</span><strong>First Title</strong><small>Founded &amp; MPL win</small></div>
            <div class="apkEraCard"><span class="num">2025</span><strong>Defended</strong><small>Back-to-back crown</small></div>
            ${CUR_YEAR > 2026 ? `<div class="apkEraCard"><span class="num">2026</span><strong>Finalist</strong><small>Pro hub &amp; APK</small></div>` : ''}
            <div class="apkEraCard is-active"><span class="num">${CUR_YEAR}</span><strong>Live Hub</strong><small>Season ${SEASON_RANGE}</small></div>
          </div>
        </div>
      </section>

      <section class="apkProSection apkPosterSectionCompact">
        <button type="button" class="apkPosterBanner" data-apk-tool="poster">
          <img src="src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg" alt="Matchday Poster Studio" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.opacity='0'">
          <span class="apkPosterScrim" aria-hidden="true"></span>
          <span class="apkPosterContent">
            <span class="apkPosterCopy">
              <small>POSTER STUDIO</small>
              <strong>Matchday Poster Studio</strong>
              <span>HD 1080×1350 result &amp; fixture posters</span>
            </span>
            <span class="apkPosterCta">Create ›</span>
          </span>
        </button>
      </section>

      ${renderApkPublicHomeExtras()}
    `;
  } catch (err) {
    console.warn('renderApkProShowcaseSections skipped:', err);
    return '';
  }
}

function renderApkPublicHomeExtras() {
  const gallery = (state.gallery || []).slice(0, 4);
  const feedItems = [
    ...(state.news || []).slice(0, 3).map(x => ({ kind: 'News', page: 'news', title: x.title || x.headline || 'Team News', text: x.text || x.body || '', date: x.date || '' })),
    ...(state.updates || []).slice(0, 2).map(x => ({ kind: 'Update', page: 'updates', title: x.title || 'Official Update', text: x.text || '', date: x.date || '' }))
  ].slice(0, 4);

  return `
    <section class="surfaceCard rdmApkPubCard is-toolkit">
      <div class="rdmApkPubHead">
        <div>
          <span class="sectionKicker">Interactive Utilities</span>
          <h3 class="sectionTitle is-sub">Fan &amp; Matchday Toolkit</h3>
        </div>
        <button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>
      </div>
      <div class="rdmApkPubToolGrid">
        <button type="button" class="rdmApkPubToolBtn is-blue" data-apk-tool="calc">
          <span class="rdmPubToolIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8.01" y2="11"/><line x1="12" y1="11" x2="12.01" y2="11"/><line x1="16" y1="11" x2="16.01" y2="11"/><line x1="8" y1="15" x2="8.01" y2="15"/><line x1="12" y1="15" x2="12.01" y2="15"/><line x1="16" y1="15" x2="16.01" y2="15"/></svg></span>
          <strong>RRR Calculator</strong>
          <small>Target &amp; chase rate</small>
        </button>
        <button type="button" class="rdmApkPubToolBtn is-violet" data-apk-tool="poster">
          <span class="rdmPubToolIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg></span>
          <strong>Match Poster</strong>
          <small>HD 1080×1350 card</small>
        </button>
        <button type="button" class="rdmApkPubToolBtn is-green" data-apk-tool="challenge">
          <span class="rdmPubToolIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>
          <strong>Challenge RDM</strong>
          <small>Book friendly match</small>
        </button>
        <button type="button" class="rdmApkPubToolBtn is-amber" data-compare-players="">
          <span class="rdmPubToolIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>
          <strong>Compare</strong>
          <small>Side-by-side stats</small>
        </button>
      </div>
    </section>

    <section class="surfaceCard rdmApkPubCard is-ground">
      <div class="rdmApkPubHead">
        <div>
          <span class="sectionKicker">Matchday Guide</span>
          <h3 class="sectionTitle is-sub">Home Ground &amp; Playing Info</h3>
        </div>
      </div>
      <div class="rdmApkGroundGrid">
        <div class="rdmApkGroundCell"><span>Ground</span><strong>Mahuawan, Gopalganj</strong></div>
        <div class="rdmApkGroundCell"><span>Reporting</span><strong>30 Min Pre-Toss</strong></div>
        <div class="rdmApkGroundCell"><span>Formats</span><strong>T10 · T12 · T20</strong></div>
        <div class="rdmApkGroundCell"><span>Colours</span><strong>Crimson &amp; Slate</strong></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 14px;">
        <button type="button" class="btnPrimary btnSm" data-apk-tool="challenge">Challenge Captain</button>
        <button type="button" class="btnSecondary btnSm" data-ext-url="https://maps.google.com/?q=Mahuawan+Gopalganj+Bihar">Open Maps</button>
      </div>
    </section>

    ${gallery.length ? `
      <section class="surfaceCard rdmApkPubCard is-gallery">
        <div class="rdmApkPubHead">
          <div>
            <span class="sectionKicker">Media Archive</span>
            <h3 class="sectionTitle is-sub">Recent Gallery Highlights</h3>
          </div>
          <button type="button" class="btnGhost btnSm" data-public-tab="gallery">Gallery ›</button>
        </div>
        <div class="rdmApkPubGalGrid">
          ${gallery.map(g => {
            const src = g.url || g.image || g.src || '';
            if (!src) return '';
            return `<button type="button" class="rdmApkPubGalTile" data-public-tab="gallery"><img src="${escHtml(src)}" alt="${escHtml(g.caption || 'RDM Memory')}" loading="lazy" referrerpolicy="no-referrer"><span>${escHtml(g.caption || g.album || 'RDM Moment')}</span></button>`;
          }).join('')}
        </div>
      </section>
    ` : ''}

    ${feedItems.length ? `
      <section class="surfaceCard rdmApkPubCard is-feed">
        <div class="rdmApkPubHead">
          <div>
            <span class="sectionKicker">Team Desk</span>
            <h3 class="sectionTitle is-sub">Latest Dispatches &amp; Updates</h3>
          </div>
          <button type="button" class="btnGhost btnSm" data-open-subpage="news">All News ›</button>
        </div>
        <div class="rdmApkPubFeedList">
          ${feedItems.map(item => `
            <button type="button" class="rdmApkPubFeedRow" data-open-subpage="${escHtml(item.page)}">
              <div><strong>${escHtml(item.title)}</strong><small>${escHtml(item.kind)}${item.text ? ' · ' + escHtml(String(item.text).slice(0, 64)) : ''}</small></div>
              ${item.date ? `<time>${escHtml(item.date)}</time>` : ''}
            </button>
          `).join('')}
        </div>
      </section>
    ` : ''}
  `;
}

function renderBallChipHtml(tok) {
  const raw = String(tok || '').trim();
  const up = raw.toUpperCase();
  let cls = 'ballChip num';
  if (up.startsWith('W')) cls += ' is-wicket';
  else if (up === '6' || up.includes('+6')) cls += ' is-six';
  else if (up === '4' || up.includes('+4')) cls += ' is-four';
  else if (/(WD|NB|LB|B)$/i.test(raw)) cls += ' is-extra';
  return `<span class="${cls}">${escHtml(raw)}</span>`;
}

function renderMatchSummaryBlock(m) {
  const st = classifyMatchStatus(m);
  const isLive = st === 'LIVE';
  const status = formatTextCase(m.matchStatus || m.status || 'Match');
  const meta = [m.date, m.time, m.venueName || m.venue].filter(Boolean).map(formatTextCase).join(' · ');
  const potmPlayer = m.potm ? resolvePotmPlayer(m.potm, state.players) : null;
  const potmName = potmPlayer ? formatTextCase(potmPlayer.name) : formatTextCase(m.potm || '');
  const potmPhoto = potmPlayer ? portraitPhotoInfo(potmPlayer.image, currentLogo()) : null;
  const strat = (isLive || m.ourScore || m.oppScore || m.batting || m.bowling || m.partnerships)
    ? computeLiveMatchStrategy(m)
    : null;
  const showScorecardBtn = Boolean(m._docId && (isLive || strat?.hasLiveState || m.ourScore || m.oppScore || m.batting || m.bowling));
  const showScorerBtn = Boolean(isVerifiedAdmin() && m._docId && (isLive || st === 'UPCOMING'));
  const showPosterBtn = Boolean(m._docId && (st === 'COMPLETED' || (!isLive && (m.ourScore || m.oppScore))));

  const liveDetailsHtml = (strat && (isLive || strat.hasLiveState)) ? `
    <div class="liveStrategyBanner ${strat.tone === 'win' ? 'is-win' : strat.tone === 'loss' ? 'is-loss' : ''}">
      <div class="liveStrategyEquation">${escHtml(strat.equation)}</div>
      <div class="liveStrategyVerdict">CRR ${escHtml(strat.crrText)}${strat.target > 0 ? ` · RRR ${escHtml(strat.rrrText)}` : ` · ${escHtml(strat.phase)}`} · ${escHtml(strat.verdict)}</div>
    </div>
    ${isLive ? `
      <div class="liveCreaseRow">
        <div class="liveCreaseCell">
          <span>Striker *</span>
          <strong>${escHtml(strat.live?.str || strat.strikerRow?.n || 'TBA')}</strong>
          <small>${strat.strikerRow ? `${strat.strikerRow.r} (${strat.strikerRow.b})` : '—'}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Non-Striker</span>
          <strong>${escHtml(strat.live?.nstr || strat.nonStrikerRow?.n || 'TBA')}</strong>
          <small>${strat.nonStrikerRow ? `${strat.nonStrikerRow.r} (${strat.nonStrikerRow.b})` : '—'}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${escHtml(strat.live?.bwl || strat.bowlerRow?.n || 'TBA')}</strong>
          <small>${strat.bowlerRow ? `${ballsToOvers(strat.bowlerRow.b)}-${strat.bowlerRow.m}-${strat.bowlerRow.r}-${strat.bowlerRow.w}` : '—'}</small>
        </div>
      </div>
      ${strat.thisOver.length ? `
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${strat.thisOver.map(renderBallChipHtml).join('')}
        </div>
      ` : ''}
    ` : ''}
  ` : '';

  return `
    <div>
      <div class="matchCardHead">
        <strong>RDM vs ${escHtml(formatTextCase(m.opponent || 'Opponent'))}</strong>
        ${isLive
          ? `<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>`
          : `<span class="matchStatusText">${escHtml(status)}</span>`}
      </div>
      ${meta ? `<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${escHtml(meta)}</div>` : ''}
      ${(m.ourScore || m.oppScore || isLive) ? `
        <div class="matchScoreRow num">
          <span>RDM: ${escHtml(m.ourScore || '0/0')}${m.ourOvers ? ` (${escHtml(m.ourOvers)})` : ''}</span>
          <span>${escHtml(formatTextCase(m.opponent || 'Opp'))}: ${escHtml(m.oppScore || '0/0')}${m.oppOvers ? ` (${escHtml(m.oppOvers)})` : ''}</span>
        </div>
      ` : ''}
      ${liveDetailsHtml}
      ${(m.result || m.note) ? `<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${escHtml(formatTextCase(m.result ? `${m.result}${m.margin ? ' · ' + m.margin : ''}` : m.note))}</p>` : ''}
      ${m.potm ? (potmPlayer ? `
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${escHtml(potmPlayer.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${potmPhoto.isCrest ? 'is-crest' : 'is-photo'}" src="${escHtml(potmPhoto.src)}" alt="${escHtml(potmName)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
            ${potmCornerBadgeHtml(1, `Player of the Match: ${potmName}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${potmInlineTagHtml('Player of the Match')}
            <strong>${escHtml(potmName)}</strong>
          </div>
        </div>
      ` : `<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${escHtml(potmName)}</p>`) : ''}
      ${(showScorecardBtn || showScorerBtn || showPosterBtn) ? `
        <div class="liveActionBar">
          ${showScorecardBtn ? `<button type="button" class="${isLive ? 'btnPrimary' : 'btnSecondary'} btnSm" data-open-live-scorecard="${escHtml(m._docId)}">${isLive ? 'Live Scorecard &amp; Strategy' : 'Full Scorecard'}</button>` : ''}
          ${showPosterBtn ? `<button type="button" class="btnSecondary btnSm" data-match-poster="${escHtml(m._docId)}">Result Poster</button>` : ''}
          ${showScorerBtn ? `<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${escHtml(m._docId)}">Live Scorer</button>` : ''}
        </div>
      ` : ''}
    </div>
  `;
}

function renderApkPageBanner({ kicker, title, sub = '', img, actionHtml = '', tone = 'default', titleTag = 'h2' }) {
  const safeTag = titleTag === 'h1' ? 'h1' : 'h2';
  return `
    <div class="apkPageBanner ${tone !== 'default' ? `is-${escHtml(tone)}` : ''}">
      <img class="apkPageBannerImg" src="${escHtml(img)}" alt="" aria-hidden="true" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.display='none'">
      <span class="apkPageBannerScrim" aria-hidden="true"></span>
      <div class="apkPageBannerBody">
        <div class="apkPageBannerCopy">
          <span class="sectionKicker">${escHtml(kicker)}</span>
          <${safeTag} class="sectionTitle">${escHtml(title)}</${safeTag}>
          ${sub ? `<p class="sectionSub">${sub}</p>` : ''}
        </div>
        ${actionHtml ? `<div class="apkPageBannerAction">${actionHtml}</div>` : ''}
      </div>
    </div>
  `;
}

function renderSquadTab() {
  const query = ui.squadQuery.trim().toLowerCase();
  const filtered = state.players.filter(p => {
    const roleUpper = String(p.role || '').toUpperCase();
    const filterPass =
      ui.squadFilter === 'ALL' ||
      (ui.squadFilter === 'LEADERS' && (roleUpper.includes('CAPTAIN') || roleUpper.includes('KEEPER'))) ||
      (ui.squadFilter === 'ALLROUNDER' && roleUpper.includes('ALL-ROUNDER')) ||
      (ui.squadFilter === 'BATSMAN' && roleUpper.includes('BATSMAN') && !roleUpper.includes('ALL-ROUNDER'));
    if (!filterPass) return false;
    if (!query) return true;
    const hay = `${p.name} ${p.role} ${p.detail} ${p.id} ${PLAYER_CODES[p.id] || ''} ${p.jersey || ''}`.toLowerCase();
    return hay.includes(query);
  });

  return `
    ${renderApkPageBanner({
      kicker: 'Official Roster',
      title: 'RDM Squad',
      sub: `<span class="num">${state.players.length}</span> registered players`,
      img: 'src/assets/images/rdm_locker_jersey_banner_1798127649227.jpg',
      actionHtml: '<button type="button" class="btnSecondary btnSm" data-compare-players="">Compare</button>',
      tone: 'crimson'
    })}

    <div class="searchBoxWrap">
      <svg class="searchBoxIcon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${escHtml(ui.squadQuery)}">
    </div>

    <div class="apkHubSelectWrap has-icon">
      ${apkSelectIconHtml('squad', ui.squadFilter)}
      <select id="apkSquadRoleSelect" class="apkHubSelect" data-apk-squad-select="1" data-no-premium="1" aria-label="Filter squad by role">
        ${[
          ['ALL', 'All Roles'],
          ['LEADERS', 'Leaders'],
          ['ALLROUNDER', 'All-Rounder'],
          ['BATSMAN', 'Batsmen']
        ].map(([k, label]) => `<option value="${k}"${ui.squadFilter === k ? ' selected' : ''}>${label}</option>`).join('')}
      </select>
    </div>

    ${filtered.length ? `
      <div class="squadGrid">
        ${filtered.map(p => {
          const code = PLAYER_CODES[p.id] || p.id;
          const av = avatarAttrs(p.image);
          return `
            <button type="button" class="playerCard" data-open-player="${escHtml(p.id)}">
              <img class="playerCardAvatar ${av.cls}" src="${escHtml(av.src)}" alt="${escHtml(p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${escHtml(code)}${p.jersey ? ' · #' + escHtml(p.jersey) : ''}</span>
                <h3>${escHtml(formatTextCase(p.name))}</h3>
                <div class="playerCardRole">${escHtml(formatTextCase(p.role))}</div>
                ${p.detail ? `<div class="playerCardDetail">${escHtml(formatTextCase(p.detail))}</div>` : ''}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `;
        }).join('')}
      </div>
    ` : '<div class="emptyState">No players match your current filter.</div>'}
  `;
}

function renderMatchSummaryStripHtml(stats) {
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
  const upLabel = stats.live > 0 ? 'Live & Upcoming' : 'Upcoming Fixtures';
  const upSub = stats.live > 0
    ? `${stats.upcoming} Scheduled Next`
    : (stats.cancelled > 0 ? `${stats.cancelled} Cancelled` : 'Scheduled Next');
  const hiVal = stats.highestScore ? stats.highestScore.display : '—';
  const hiSub = stats.highestScore
    ? `vs ${formatTextCase(stats.highestScore.opponent || 'Opponent')}`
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

  return `
    <div id="matchSummary" class="matchSummaryStrip">
      <div class="matchSummaryItem">
        <strong class="num">${stats.played}</strong>
        <span>Total Matches Played</span>
        <small class="matchSummarySub">${escHtml(playedSub)}</small>
      </div>
      <div class="matchSummaryItem${stats.wins > 0 ? ' is-win' : ''}">
        <strong class="num">${stats.wins}</strong>
        <span>Matches Won</span>
        <small class="matchSummarySub">${escHtml(wlParts.join(' · '))}</small>
      </div>
      <div class="matchSummaryItem${winToneClass}">
        <strong class="num">${escHtml(stats.winPctText)}</strong>
        <span>Win Percentage</span>
        <div class="matchSummaryBar" aria-hidden="true"><i style="width:${barWidth}%"></i></div>
        <small class="matchSummarySub">${escHtml(winRateSub)}</small>
      </div>
      <div class="matchSummaryItem${liveToneClass}">
        <strong class="num">${escHtml(upVal)}</strong>
        <span>${upLabel}</span>
        <small class="matchSummarySub">${escHtml(upSub)}</small>
      </div>
      <div class="matchSummaryItem">
        <strong class="num">${escHtml(hiVal)}</strong>
        <span>Highest Team Score</span>
        <small class="matchSummarySub">${escHtml(hiSub)}</small>
      </div>
      <div class="matchSummaryFormRow">
        <div class="matchTrendHead">
          <div class="matchTrendMeta">
            <span>${escHtml(trendTitle)}</span>
            <small class="matchSummarySub">${escHtml(trendSummary)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${streakTone}" title="Current consecutive RDM wins from latest completed matches">
              <span>Win Streak</span>
              <strong class="num">${escHtml(streakValue)}</strong>
            </div>
            <div class="matchTrendLegend" aria-hidden="true">
              <span class="matchLegendItem is-win"><i></i>Win</span>
              <span class="matchLegendItem is-loss"><i></i>Loss</span>
              <span class="matchLegendItem is-tie"><i></i>Tie</span>
            </div>
          </div>
        </div>
        <div id="androidMatchTrendWrap" class="matchTrendChartWrap">
          <div class="matchTrendTooltip" hidden></div>
        </div>
      </div>
    </div>
  `;
}

const APK_SELECT_ICONS = {
  calendar: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></svg>',
  users: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  flame: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  star: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  mic: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></svg>',
  table: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>',
  image: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
  award: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  heart: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>'
};

function apkSelectIconHtml(group, value) {
  const v = String(value || '').toUpperCase();
  const map = {
    squad: {
      ALL: ['users', '#2563EB', 'rgba(37, 99, 235, 0.14)', 'rgba(37, 99, 235, 0.28)'],
      LEADERS: ['award', '#D97706', 'rgba(217, 119, 6, 0.14)', 'rgba(217, 119, 6, 0.28)'],
      ALLROUNDER: ['flame', '#7C3AED', 'rgba(124, 58, 237, 0.14)', 'rgba(124, 58, 237, 0.28)'],
      BATSMAN: ['star', '#059669', 'rgba(5, 150, 105, 0.14)', 'rgba(5, 150, 105, 0.28)']
    },
    matches: {
      FIXTURES: ['calendar', '#2563EB', 'rgba(37, 99, 235, 0.14)', 'rgba(37, 99, 235, 0.28)'],
      XI: ['users', '#059669', 'rgba(5, 150, 105, 0.14)', 'rgba(5, 150, 105, 0.28)'],
      TOURNAMENTS: ['trophy', '#D97706', 'rgba(217, 119, 6, 0.14)', 'rgba(217, 119, 6, 0.28)'],
      POINTS: ['table', '#4F46E5', 'rgba(79, 70, 229, 0.14)', 'rgba(79, 70, 229, 0.28)'],
      H2H: ['shield', '#E11D48', 'rgba(225, 29, 72, 0.14)', 'rgba(225, 29, 72, 0.28)'],
      BESTMATCH: ['star', '#EA580C', 'rgba(234, 88, 12, 0.14)', 'rgba(234, 88, 12, 0.28)'],
      COMMENTARY: ['mic', '#DC2626', 'rgba(220, 38, 38, 0.14)', 'rgba(220, 38, 38, 0.28)'],
      CALENDAR: ['calendar', '#0891B2', 'rgba(8, 145, 178, 0.14)', 'rgba(8, 145, 178, 0.28)'],
      AVAILABILITY: ['users', '#7C3AED', 'rgba(124, 58, 237, 0.14)', 'rgba(124, 58, 237, 0.28)']
    },
    records: {
      LEADERBOARDS: ['chart', '#2563EB', 'rgba(37, 99, 235, 0.14)', 'rgba(37, 99, 235, 0.28)'],
      SQUADSTATS: ['table', '#7C3AED', 'rgba(124, 58, 237, 0.14)', 'rgba(124, 58, 237, 0.28)'],
      MVP: ['award', '#D97706', 'rgba(217, 119, 6, 0.14)', 'rgba(217, 119, 6, 0.28)'],
      COMPARE: ['users', '#059669', 'rgba(5, 150, 105, 0.14)', 'rgba(5, 150, 105, 0.28)'],
      PLAYERRECORDS: ['star', '#E11D48', 'rgba(225, 29, 72, 0.14)', 'rgba(225, 29, 72, 0.28)'],
      TEAMRECORDS: ['trophy', '#4F46E5', 'rgba(79, 70, 229, 0.14)', 'rgba(79, 70, 229, 0.28)'],
      PARTNERSHIPS: ['flame', '#EA580C', 'rgba(234, 88, 12, 0.14)', 'rgba(234, 88, 12, 0.28)']
    },
    gallery: {
      ALL: ['image', '#E11D48', 'rgba(225, 29, 72, 0.14)', 'rgba(225, 29, 72, 0.28)'],
      'TEAM PHOTOS': ['users', '#2563EB', 'rgba(37, 99, 235, 0.14)', 'rgba(37, 99, 235, 0.28)'],
      MEMORIES: ['heart', '#7C3AED', 'rgba(124, 58, 237, 0.14)', 'rgba(124, 58, 237, 0.28)'],
      UPDATES: ['star', '#059669', 'rgba(5, 150, 105, 0.14)', 'rgba(5, 150, 105, 0.28)']
    },
    season: {
      ALL: ['calendar', '#0891B2', 'rgba(8, 145, 178, 0.14)', 'rgba(8, 145, 178, 0.28)']
    }
  };
  const bucket = map[group] || {};
  const [iconName, fg, bg, ring] = bucket[v] || bucket.ALL || ['chart', '#2563EB', 'rgba(37, 99, 235, 0.14)', 'rgba(37, 99, 235, 0.28)'];
  return `<span class="apkHubSelectIcon" style="--apk-ico-fg:${fg};--apk-ico-bg:${bg};--apk-ico-ring:${ring}" aria-hidden="true">${APK_SELECT_ICONS[iconName] || APK_SELECT_ICONS.chart}</span>`;
}

function renderMatchesHubSelectHtml() {
  const opts = [
    ['fixtures', 'Fixtures & Results'],
    ['xi', 'Playing XI'],
    ['tournaments', 'Tournaments'],
    ['points', 'Points Table'],
    ['h2h', 'Head-to-Head & Grounds'],
    ['bestmatch', 'Best Match'],
    ['commentary', 'Live Commentary'],
    ['calendar', 'Match Calendar'],
    ['availability', 'Player Availability']
  ];
  const cur = opts.some(x => x[0] === ui.matchesView) ? ui.matchesView : 'fixtures';
  return `
    <div class="apkHubSelectWrap has-icon">
      ${apkSelectIconHtml('matches', cur)}
      <select class="apkHubSelect" id="apkMatchesHubSelect" data-apk-matches-view="1" data-no-premium="1" aria-label="Switch Matches view">
        ${opts.map(([v, lbl]) => `<option value="${v}"${cur === v ? ' selected' : ''}>${lbl}</option>`).join('')}
      </select>
    </div>
  `;
}

function renderMatchesTab() {
  const view = ui.matchesView || 'fixtures';
  let body = '';

  if (view === 'fixtures') {
    const matchStats = computeMatchSummaryStats(state.matches);
    const statusTabs = [
      ['ALL', 'All', matchStats.totalFixtures],
      ['UPCOMING', 'Upcoming', matchStats.upcoming],
      ['LIVE', 'Live', matchStats.live],
      ['COMPLETED', 'Completed', matchStats.played]
    ];
    const filteredMatches = state.matches.filter(m => {
      const st = classifyMatchStatus(m);
      return ui.matchesStatusFilter === 'ALL' || st === ui.matchesStatusFilter;
    });
    body = `
      ${renderMatchSummaryStripHtml(matchStats)}
      ${state.matches.length ? `
        <div class="filterRow filterRowFull">
          ${statusTabs.map(([k, label, cnt]) => `<button type="button" class="segTab ${ui.matchesStatusFilter === k ? 'active' : ''}" data-matches-status-filter="${k}">${label} (${cnt})</button>`).join('')}
        </div>
      ` : ''}
      ${filteredMatches.length
        ? `<div class="stackList">${filteredMatches.map(m => `<article class="surfaceCard">${renderMatchSummaryBlock(m)}${renderApkSubtleMatchMeta(m)}</article>`).join('')}</div>`
        : `<div class="emptyState">${state.matches.length ? 'No matches in this category.' : 'No fixtures or match results added yet.'}</div>`}
    `;
  } else {
    body = renderApkHubContent(view);
  }

  return `
    ${renderApkPageBanner({
      kicker: 'Schedule & Results',
      title: 'Matches Centre',
      sub: `${state.matches.length} official fixtures, tournaments &amp; rivalries`,
      img: 'src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg',
      tone: 'pitch'
    })}
    ${renderMatchesHubSelectHtml()}
    ${body}
  `;
}

function renderPlayingXiList() {
  const xiHtml = !state.lineups.length
    ? '<div class="emptyState">No Playing XI published yet.</div>'
    : `<div class="stackList">${state.lineups.map(l => `
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${escHtml(formatTextCase(l.title || 'Playing XI'))}</h3>
      ${l.match ? `<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${escHtml(formatTextCase(l.match))}</p>` : ''}
      <div class="xiGrid num">
        ${(l.players || []).map((id, i) => {
          const pl = state.players.find(p => p.id === id);
          const label = `${i + 1}. ${formatTextCase(pl?.name || id)}`;
          return pl
            ? `<button type="button" class="xiPlayerBtn" data-open-player="${escHtml(id)}">${escHtml(label)}</button>`
            : `<div style="padding:6px 8px;">${escHtml(label)}</div>`;
        }).join('')}
      </div>
      ${(l.subs || []).length ? `
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${l.subs.map(id => escHtml(formatTextCase(state.players.find(p => p.id === id)?.name || id))).join(' · ')}
        </p>
      ` : ''}
    </article>
  `).join('')}</div>`;
  return xiHtml;
}

function renderRecordsAndTournamentsList() {
  const tournHtml = state.tournaments.length
    ? `<div class="stackList">${state.tournaments.map(t => `
        <div class="listRowItem">
          <div>
            <strong style="font-size:0.9rem;">${escHtml(formatTextCase(t.name || 'Tournament'))}</strong>
            <span style="display:block;font-size:0.76rem;color:var(--ink-muted);" class="num">${[t.season, t.position, t.venueName || t.venue].filter(Boolean).map(formatTextCase).join(' · ')}</span>
          </div>
          <span class="tagChip">${escHtml(formatTextCase(t.status || 'Tournament'))}</span>
        </div>
      `).join('')}</div>`
    : '<p class="sectionSub">No tournaments recorded yet.</p>';

  const recHtml = state.records.length
    ? `<div class="stackList">${state.records.map(r => `
        <div class="listRowItem">
          <div>
            <strong style="font-size:0.9rem;">${escHtml(formatTextCase(r.title || 'Record'))}</strong>
            <span style="display:block;font-size:0.76rem;color:var(--ink-muted);">${escHtml(formatTextCase(r.season || 'Team Record'))}${r.player ? ' · ' + escHtml(formatTextCase(r.player)) : ''}</span>
          </div>
          <span class="tagChip num">${escHtml(formatTextCase(r.value || '—'))}</span>
        </div>
      `).join('')}</div>`
    : '<p class="sectionSub">No team records logged yet.</p>';

  const oppHtml = state.opponents.length
    ? `<div class="stackList">${state.opponents.map(o => `
        <div class="listRowItem">
          <div>
            <strong style="font-size:0.9rem;">RDM vs ${escHtml(formatTextCase(o.name || 'Opponent'))}</strong>
            <span style="display:block;font-size:0.76rem;color:var(--ink-muted);" class="num">${Number(o.played || 0)} Played · ${Number(o.won || 0)} Won · ${Number(o.lost || 0)} Lost</span>
          </div>
          <span class="tagChip num">${Number(o.played || 0) ? Math.round((Number(o.won || 0) / Number(o.played || 1)) * 100) : 0}%</span>
        </div>
      `).join('')}</div>`
    : '<p class="sectionSub">No head-to-head rivalries recorded yet.</p>';

  return `
    <div class="rdmSuiteSeparateStack">
      <article class="rdmSeparateCard" data-suite-tone="indigo">
        <span class="sectionKicker">Competitions</span>
        <h3 class="sectionTitle is-sub">Tournaments</h3>
        <p class="rdmSuiteDesc">Official tournaments &amp; season finishes.</p>
        ${tournHtml}
      </article>
      <article class="rdmSeparateCard" data-suite-tone="blue">
        <span class="sectionKicker">Milestones</span>
        <h3 class="sectionTitle is-sub">Team Records</h3>
        <p class="rdmSuiteDesc">All-time highs, best performances &amp; landmarks.</p>
        ${recHtml}
      </article>
      <article class="rdmSeparateCard" data-suite-tone="teal">
        <span class="sectionKicker">Rivalries</span>
        <h3 class="sectionTitle is-sub">Head-to-Head</h3>
        <p class="rdmSuiteDesc">Historical win/loss record against every opponent.</p>
        ${oppHtml}
      </article>
    </div>
    ${renderApkAnalyticsSuite({ state })}
  `;
}

function getHonourMeta(h) {
  const yr = String(h?.year || '').trim();
  const title = String(h?.title || '');
  const isWin = /win|champ/i.test(title);
  const custom = String(h?.story || h?.detail || h?.note || '').trim();
  if (yr === '2024' && isWin) {
    return { status: 'Champion', story: custom || 'Inaugural MPL title triumph in Gopalganj that launched Rehan Dominators Mahuawan’s winning legacy.', chips: ['MPL Season 1', 'First Title'] };
  }
  if (yr === '2025' && isWin) {
    return { status: '2× Champion', story: custom || 'Back-to-back championship defence powered by RDM’s united 17-player squad in Mahuawan Premier League.', chips: ['MPL Season 2', 'Title Defended'] };
  }
  if (yr === '2026' && !isWin) {
    return { status: 'Finalist', story: custom || 'Reached the championship final and secured Runner-Up honours to extend RDM’s silverware streak.', chips: ['2026 Campaign', 'Silver Medal'] };
  }
  return { status: isWin ? 'Champion' : 'Honour', story: custom || 'Official team silverware earned by Rehan Dominators Mahuawan in competitive tournament play.', chips: [yr || 'Official', isWin ? 'Title Winner' : 'Podium Finish'] };
}

function renderHonoursList() {
  return `
    <div class="honoursGrid">
      ${state.honours.map((h, idx) => {
        const imgSrc = h.image || currentLogo();
        const isCrestImg = !h.image || imgSrc === currentLogo() || imgSrc === CLUB_INFO.logoPath || /rdm-logo/i.test(imgSrc);
        const isWin = /win|champ/i.test(String(h.title || ''));
        const meta = getHonourMeta(h);
        return `
        <article class="honourCard ${isWin ? 'is-winner' : 'is-runner'} ${idx === 1 ? 'is-featured' : ''}">
          <button type="button" class="honourMediaBtn" data-zoom-src="${escHtml(imgSrc)}" data-zoom-cap="${escHtml(`${h.year} · ${h.title} — ${h.sub}`)}">
            <img class="${isCrestImg ? 'is-crest' : ''}" src="${escHtml(imgSrc)}" alt="${escHtml(h.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}';this.classList.add('is-crest')">
          </button>
          <div class="honourCardBody">
            <div class="honourBadgeRow">
              <span class="honourYearBadge num">${escHtml(h.year)}</span>
              <span class="honourStatusTag">${escHtml(meta.status)}</span>
            </div>
            <h3 class="honourCardTitle">${escHtml(formatTextCase(h.title))}</h3>
            <p class="honourCardSub">${escHtml(formatTextCase(h.sub))}</p>
            <p class="honourCardStory">${escHtml(meta.story)}</p>
            <div class="honourChipRow">${meta.chips.map(c => `<span class="honourMetaChip">${escHtml(c)}</span>`).join('')}</div>
          </div>
        </article>`;
      }).join('')}
    </div>
  `;
}

function renderGalleryTab() {
  const albums = ['ALL', 'TEAM PHOTOS', 'MEMORIES', 'UPDATES'];
  const items = state.gallery.filter(g => {
    const alb = String(g.album || 'MEMORIES').toUpperCase();
    return ui.galleryAlbum === 'ALL' ? !['MATCHES', 'TROPHIES'].includes(alb) : alb === ui.galleryAlbum;
  });

  return `
    ${renderApkPageBanner({
      kicker: 'Team Memories',
      title: 'Team Gallery',
      sub: `${state.gallery.length} team photos &amp; moments`,
      img: 'src/assets/images/club_victory_gallery_scene_1796305990889.jpg',
      tone: 'gold'
    })}

    <div class="apkHubSelectWrap has-icon">
      ${apkSelectIconHtml('gallery', ui.galleryAlbum)}
      <select id="apkGalleryAlbumSelect" class="apkHubSelect" data-apk-gallery-select="1" data-no-premium="1" aria-label="Filter gallery album">
        ${albums.map(alb => `<option value="${alb}"${ui.galleryAlbum === alb ? ' selected' : ''}>${escHtml(alb === 'ALL' ? 'All Photos' : formatTextCase(alb))}</option>`).join('')}
      </select>
    </div>

    ${items.length ? `
      <div class="galleryGrid">
        ${items.map((g, idx) => `
          <button type="button" class="galleryTile" data-zoom-gallery="${idx}">
            <img src="${escHtml(g.image)}" alt="${escHtml(g.caption || 'RDM Memory')}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${escHtml(formatTextCase(g.album || 'Memories'))}</strong>
              <span>${escHtml(formatTextCase(g.caption || 'RDM Memory'))}</span>
            </div>
          </button>
        `).join('')}
      </div>
    ` : '<div class="emptyState">No photos added in this album yet.</div>'}

    <button type="button" class="trophyJumpCard" data-open-subpage="honours">
      <div class="trophyJumpLeft">
        <span class="moreQuickIcon" aria-hidden="true">${drawerIcon('honours')}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${state.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `;
}

function renderOfficialChannelsHtml() {
  const chIcon = name => {
    const k = String(name || '').toLowerCase();
    if (k.includes('whatsapp')) {
      return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>';
    }
    if (k.includes('youtube')) {
      return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>';
    }
    if (k.includes('telegram')) {
      return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>';
    }
    if (k.includes('instagram')) {
      return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>';
    }
    if (k.includes('facebook')) {
      return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
  };

  const captainUrl = safeExternalUrl(CLUB_INFO.captainContactUrl);
  const seenUrls = new Set();
  const rows = [];
  if (captainUrl) {
    seenUrls.add(captainUrl.toLowerCase());
    rows.push({
      iconKey: 'whatsapp',
      label: 'WhatsApp Captain · Rehan Akhtar',
      sub: `Direct Team Desk · ${CLUB_INFO.captainPhoneDisplay}`,
      actionLabel: 'Message',
      url: captainUrl
    });
  }
  state.socials.forEach(s => {
    const url = safeExternalUrl(s.url);
    if (!url || seenUrls.has(url.toLowerCase())) return;
    seenUrls.add(url.toLowerCase());
    const title = formatTextCase(s.displayName || s.name || 'Official Channel');
    const platform = formatTextCase(s.name || '');
    const sub = platform && platform.toLowerCase() !== title.toLowerCase()
      ? `Official ${platform}`
      : 'Official RDM Channel';
    rows.push({
      iconKey: `${s.name || ''} ${title}`,
      label: title,
      sub,
      actionLabel: 'Open',
      url
    });
  });

  return `
    <div class="socialChannelList">
      ${rows.map(r => `
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${chIcon(r.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${escHtml(r.label)}</strong>
              ${r.sub ? `<span>${escHtml(r.sub)}</span>` : ''}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${escHtml(r.url)}"><span>${escHtml(r.actionLabel)}</span></button>
        </article>
      `).join('')}
    </div>
  `;
}

function collectApkSeasons() {
  const set = new Set();
  for (let y = Math.max(CUR_YEAR, 2027); y >= 2024; y -= 1) set.add(String(y));
  const pushYear = val => {
    const m = String(val || '').match(/\b(20\d{2})\b/);
    if (m) set.add(m[1]);
  };
  (state.stats || []).forEach(s => pushYear(s?.season || s?.year));
  (state.matches || []).forEach(m => pushYear(m?.season || m?.year || m?.date));
  (state.tournaments || []).forEach(t => pushYear(t?.season || t?.year));
  (state.records || []).forEach(r => pushYear(r?.season || r?.year));
  return Array.from(set).sort((a, b) => Number(b) - Number(a));
}

function apkItemMatchesSeason(item, season) {
  const sel = String(season || 'ALL').trim().toUpperCase();
  if (!sel || sel === 'ALL') return true;
  const raw = String(item?.season || item?.year || '').trim();
  const sm = raw.match(/\b(20\d{2})\b/);
  if (sm) return sm[1] === sel;
  const dm = String(item?.date || '').match(/\b(20\d{2})\b/);
  if (dm) return dm[1] === sel;
  return raw.toUpperCase() === sel;
}

function renderApkSeasonSelectHtml(id, selectedSeason, showIcon = false) {
  const seasons = collectApkSeasons();
  const current = String(selectedSeason || 'ALL').toUpperCase();
  return `
    <div class="apkHubSelectWrap${showIcon ? ' has-icon' : ''}">
      ${showIcon ? apkSelectIconHtml('season', current) : ''}
      <select class="apkHubSelect" id="${escHtml(id)}" data-apk-season-select="1" data-no-premium="1" aria-label="Filter by year">
        <option value="ALL"${current === 'ALL' ? ' selected' : ''}>All Seasons</option>
        ${seasons.map(y => `<option value="${escHtml(y)}"${current === y ? ' selected' : ''}>${escHtml(y)}</option>`).join('')}
      </select>
    </div>
  `;
}

function renderRecordsHubSelectHtml() {
  const opts = [
    ['leaderboards', 'Season Leaderboards'],
    ['squadstats', 'Squad Career Stats'],
    ['mvp', 'All-Time MVP'],
    ['compare', 'Player Compare'],
    ['playerrecords', 'Player Records'],
    ['teamrecords', 'Team Records'],
    ['partnerships', 'Partnerships']
  ];
  const cur = opts.some(x => x[0] === ui.recordsView) ? ui.recordsView : 'leaderboards';
  return `
    <div class="apkHubSelectWrap has-icon">
      ${apkSelectIconHtml('records', cur)}
      <select class="apkHubSelect" id="apkRecordsHubSelect" data-apk-records-view="1" data-no-premium="1" aria-label="Switch Records view">
        ${opts.map(([v, lbl]) => `<option value="${v}"${cur === v ? ' selected' : ''}>${lbl}</option>`).join('')}
      </select>
    </div>
  `;
}

function renderApkHubContent(view) {
  const recType = r => String(r?.recordType || r?.category || '').trim().toUpperCase();
  const renderRecordList = (list, emptyText) => list.length
    ? `<div class="stackList">${list.map(r => `
        <article class="surfaceCard">
          <span class="sectionKicker">${escHtml(formatTextCase(r.season || r.category || 'Record'))}</span>
          <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${escHtml(formatTextCase(r.title || 'Record'))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${escHtml(formatTextCase(r.value || ''))}${r.player ? ' · ' + escHtml(formatTextCase(r.player)) : ''}${r.player2 ? ' &amp; ' + escHtml(formatTextCase(r.player2)) : ''}</p>
        </article>
      `).join('')}</div>`
    : `<div class="emptyState">${escHtml(emptyText)}</div>`;

  if (view === 'xi') return renderPlayingXiList();
  if (view === 'availability') return renderApkAvailabilityPollCard({ state });
  if (view === 'commentary') return renderApkCommentaryCard({ state, parseLiveMatchState });
  if (view === 'calendar') return renderApkCalendarCard({ state });
  if (view === 'points') return renderApkPointsTableCard({ state });
  if (view === 'tournaments') {
    const tournHtml = state.tournaments.length
      ? `<div class="stackList">${state.tournaments.map(t => `
          <div class="listRowItem">
            <div>
              <strong style="font-size:0.9rem;">${escHtml(formatTextCase(t.name || 'Tournament'))}</strong>
              <span style="display:block;font-size:0.76rem;color:var(--ink-muted);" class="num">${[t.season, t.position, t.venueName || t.venue].filter(Boolean).map(formatTextCase).join(' · ')}</span>
            </div>
            <span class="tagChip">${escHtml(formatTextCase(t.status || 'Tournament'))}</span>
          </div>
        `).join('')}</div>`
      : '<p class="sectionSub">No tournaments recorded yet.</p>';
    return `<article class="rdmSeparateCard" data-suite-tone="indigo"><span class="sectionKicker">Competitions</span><h3 class="sectionTitle is-sub">Tournaments</h3><p class="rdmSuiteDesc">Official tournaments &amp; season finishes.</p>${tournHtml}</article>`;
  }
  if (view === 'h2h') {
    const oppHtml = state.opponents.length
      ? `<div class="stackList">${state.opponents.map(o => `
          <div class="listRowItem">
            <div>
              <strong style="font-size:0.9rem;">RDM vs ${escHtml(formatTextCase(o.name || 'Opponent'))}</strong>
              <span style="display:block;font-size:0.76rem;color:var(--ink-muted);" class="num">${Number(o.played || 0)} Played · ${Number(o.won || 0)} Won · ${Number(o.lost || 0)} Lost</span>
            </div>
            <span class="tagChip num">${Number(o.played || 0) ? Math.round((Number(o.won || 0) / Number(o.played || 1)) * 100) : 0}%</span>
          </div>
        `).join('')}</div>`
      : '<p class="sectionSub">No manual head-to-head rivalries recorded yet.</p>';
    const oppRows = computeOpponentBreakdown(state.matches);
    const groundRows = computeGroundBreakdown(state.matches);
    const renderBreakdownCard = (title, kicker, rows) => `
      <div class="surfaceCard">
        <span class="sectionKicker">${escHtml(kicker)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">${escHtml(title)}</h3>
        ${rows.length ? `<div class="rdmBreakdownTableWrap"><table class="rdmBreakdownTable num"><thead><tr><th>Name</th><th class="num">P</th><th class="num">W</th><th class="num">L</th><th class="num">Win%</th></tr></thead><tbody>${rows.map(r => `<tr><td><strong>${escHtml(formatTextCase(r.name))}</strong></td><td class="num">${r.played}</td><td class="num">${r.won}</td><td class="num">${r.lost}</td><td class="num"><strong>${r.winPct}%</strong></td></tr>`).join('')}</tbody></table></div>` : '<p class="sectionSub" style="margin:0;">No completed matches recorded yet.</p>'}
      </div>
    `;
    return `<article class="rdmSeparateCard" data-suite-tone="teal"><span class="sectionKicker">Rivalries</span><h3 class="sectionTitle is-sub">Head-to-Head Records</h3><p class="rdmSuiteDesc">Manual rivalries plus auto-calculated opponent and ground breakdowns.</p>${oppHtml}</article><div class="rdmBreakdownGrid">${renderBreakdownCard('Opponent Breakdown', 'Auto Matchup Summary', oppRows)}${renderBreakdownCard('Ground Breakdown', 'Auto Venue Summary', groundRows)}</div>`;
  }
  if (view === 'bestmatch') {
    const bm = computeBestMatch(state.matches);
    return bm ? `<article class="rdmSeparateCard" data-suite-tone="amber"><span class="sectionKicker">Standout Contest</span><h3 class="sectionTitle is-sub">RDM vs ${escHtml(formatTextCase(bm.match?.opponent || 'Opponent'))}</h3><p class="rdmSuiteDesc">${escHtml(formatTextCase(bm.reason || 'Top completed team performance'))}</p></article>` : `<article class="rdmSeparateCard" data-suite-tone="amber"><span class="sectionKicker">Standout Contest</span><h3 class="sectionTitle is-sub">Best Match Spotlight</h3><p class="rdmSuiteDesc">No completed match logged yet.</p></article>`;
  }
  if (view === 'squadstats') {
    return renderApkSquadStatsTableHtml(ui.recordsSeason);
  }
  if (view === 'mvp') {
    const analytics = computePlayerAnalytics(state.players, state.stats, state.matches, state.achievements);
    const mvp = analytics.bestPlayer;
    return `<article class="rdmSeparateCard" data-suite-tone="violet"><span class="sectionKicker">Impact Leader</span><h3 class="sectionTitle is-sub">All-Time MVP</h3>${mvp ? `<p class="rdmSuiteDesc"><strong>${escHtml(formatTextCase(mvp.p.name))}</strong> · ${mvp.mvpPoints} MVP Pts (${mvp.s.runs} Runs, ${mvp.s.wickets} Wkts, ${mvp.potmCount} POTM)</p>` : '<p class="rdmSuiteDesc">Impact rankings unlock automatically as match stats and POTM awards are logged.</p>'}</article>`;
  }
  if (view === 'compare') {
    const analytics = computePlayerAnalytics(state.players, state.stats, state.matches, state.achievements);
    const mvp = analytics.bestPlayer;
    return `<article class="rdmSeparateCard" data-suite-tone="indigo"><span class="sectionKicker">Side-by-Side</span><h3 class="sectionTitle is-sub">Player Compare</h3><p class="rdmSuiteDesc">Compare batting, bowling, POTM, and impact numbers of any two squad members.</p><div class="apkCardBottomAction"><button type="button" class="btnPrimary btnSm btnFull" data-compare-players="${escHtml(mvp?.p?.id || '')}">Compare Two Players</button></div></article>`;
  }
  if (view === 'playerrecords') {
    const analytics = computePlayerAnalytics(state.players, state.stats, state.matches, state.achievements);
    const pool = analytics.ranked || [];
    const pickMax = fn => {
      const top = [...pool].filter(r => fn(r) > 0).sort((a, b) => fn(b) - fn(a))[0];
      return top ? { name: formatTextCase(top.p.name), val: fn(top) } : null;
    };
    const autoItems = [
      ['Most Runs', pickMax(r => r.s.runs), v => `${v} Runs`],
      ['Highest Score', pickMax(r => r.s.highScore), v => `${v}*`],
      ['Most Wickets', pickMax(r => r.s.wickets), v => `${v} Wkts`],
      ['Most Sixes', pickMax(r => r.s.sixes), v => `${v} × 6`],
      ['Most Fours', pickMax(r => r.s.fours), v => `${v} × 4`],
      ['Most 50s', pickMax(r => r.s.fifties), v => `${v} × 50`],
      ['Most 100s', pickMax(r => r.s.hundreds), v => `${v} × 100`],
      ['Most POTM', pickMax(r => r.potmCount), v => `${v} Awards`]
    ];
    const manualPlayerRecs = (state.records || []).filter(r => recType(r) === 'PLAYER');
    return `<div class="surfaceCard"><span class="sectionKicker">Auto Milestones</span><h3 class="sectionTitle is-sub" style="margin-bottom:10px;">Individual Player Records</h3><div class="stackList">${autoItems.map(([label, hit, fmt]) => `<div class="listRowItem"><div><strong style="font-size:0.88rem;">${escHtml(label)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);">${hit ? escHtml(hit.name) : 'Awaiting match stats'}</span></div><span class="tagChip num">${hit ? escHtml(fmt(hit.val)) : '—'}</span></div>`).join('')}</div></div>` + (manualPlayerRecs.length ? renderRecordList(manualPlayerRecs, '') : '');
  }
  if (view === 'teamrecords') {
    return renderRecordList((state.records || []).filter(r => { const t = recType(r); return t !== 'PLAYER' && t !== 'PARTNERSHIP'; }), 'No team records recorded yet.');
  }
  if (view === 'partnerships') {
    return renderRecordList((state.records || []).filter(r => recType(r) === 'PARTNERSHIP'), 'No partnership records recorded yet.');
  }
  return '';
}

function renderApkSquadStatsTableHtml(season) {
  const isAll = !season || String(season).toUpperCase() === 'ALL';
  const filteredStats = isAll ? (state.stats || []) : (state.stats || []).filter(s => apkItemMatchesSeason(s, season));
  const filteredMatches = isAll ? (state.matches || []) : (state.matches || []).filter(m => apkItemMatchesSeason(m, season));
  const analytics = computePlayerAnalytics(state.players, filteredStats, filteredMatches, isAll ? state.achievements : []);
  const rows = analytics.ranked || [];
  const scopeLabel = isAll ? 'All Seasons' : `${season}`;
  return `
    <article class="rdmSeparateCard" data-suite-tone="indigo">
      <div class="apkSquadStatsHead">
        <div>
          <span class="sectionKicker">${escHtml(scopeLabel)} · ${rows.length} Players</span>
          <h3 class="sectionTitle is-sub">Squad Career Statistics</h3>
          <p class="rdmSuiteDesc">Full player-by-player career ledger. Swipe horizontally to see every column.</p>
        </div>
      </div>
      <div class="apkSquadStatsScroll">
        <table class="apkSquadStatsTable num">
          <thead>
            <tr>
              <th>#</th>
              <th>Player</th>
              <th>Mat</th>
              <th>Runs</th>
              <th>Balls</th>
              <th>HS</th>
              <th>SR</th>
              <th>4s/6s</th>
              <th>Wkts</th>
              <th>Econ</th>
              <th>MVP</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((r, i) => {
              const s = r.s || {};
              const srVal = s.ballsFaced > 0 ? ((s.runs * 100) / s.ballsFaced) : (s.strikeRate || 0);
              return `
                <tr data-open-player="${escHtml(r.p.id)}" role="button" tabindex="0">
                  <td>${i + 1}</td>
                  <td>
                    <strong class="apkStatsPlayerName">${escHtml(formatTextCase(r.p.name))}</strong>
                    <span class="apkStatsPlayerRole">${escHtml(formatTextCase(r.p.role || 'Player'))}</span>
                  </td>
                  <td>${Number(s.matches || 0)}</td>
                  <td class="is-accent"><strong>${Number(s.runs || 0)}</strong></td>
                  <td>${Number(s.ballsFaced || 0)}</td>
                  <td>${Number(s.highScore || 0)}</td>
                  <td>${srVal > 0 ? srVal.toFixed(1) : '—'}</td>
                  <td>${Number(s.fours || 0)}/${Number(s.sixes || 0)}</td>
                  <td>${Number(s.wickets || 0)}</td>
                  <td>${Number(s.economy || 0) > 0 ? Number(s.economy).toFixed(2) : '—'}</td>
                  <td><strong>${Number(r.mvpPoints || 0)}</strong></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </article>
  `;
}

function renderRecordsTab() {
  const view = ui.recordsView || 'leaderboards';
  const hasSeason = view === 'leaderboards' || view === 'squadstats';
  const seasonSelectId = view === 'squadstats' ? 'apkSquadSeasonSelect' : 'apkRecordsSeasonSelect';
  const controlsHtml = hasSeason
    ? `<div class="apkDualSelectRow">${renderRecordsHubSelectHtml()}${renderApkSeasonSelectHtml(seasonSelectId, ui.recordsSeason)}</div>`
    : renderRecordsHubSelectHtml();
  const body = view === 'leaderboards'
    ? renderApkLeaderboardsCard({ state, season: ui.recordsSeason })
    : renderApkHubContent(view);
  return `
    ${renderApkPageBanner({
      kicker: 'Team Almanac',
      title: 'Stats & Records',
      sub: 'Leaderboards, career table, MVP, compare &amp; team records.',
      img: 'src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg',
      tone: 'gold'
    })}
    ${controlsHtml}
    ${body}
  `;
}

function renderPlayingXiTab() {
  return `
    ${renderApkPageBanner({
      kicker: 'Matchday Selection',
      title: 'Playing XI',
      sub: 'Official matchday squad &amp; starting eleven lineups.',
      img: 'src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg',
      actionHtml: '<button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>',
      tone: 'pitch'
    })}
    ${renderPlayingXiList()}
  `;
}

/* ==================== FULL-SCREEN PLAYER PROFILE PAGE ==================== */

function renderPlayerDetailPage() {
  const player = state.players.find(p => p.id === ui.detailPlayerId);
  if (!player) {
    return `
      ${renderTopBar({ title: 'Player Profile', showBack: true, showPublicNav: true })}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${renderWebFooter()}
    `;
  }

  const av = avatarAttrs(player.image);
  const stat = state.stats.find(s => s.playerId === player.id);
  const availability = state.availability.find(a => a.playerId === player.id);
  const code = PLAYER_CODES[player.id] || player.id;
  const socials = (Array.isArray(player.socials) ? player.socials : []).filter(s => safeExternalUrl(s?.url || s));

  const hasStats = stat && (
    Number(stat.matches) > 0 ||
    Number(stat.runs) > 0 ||
    Number(stat.ballsFaced) > 0 ||
    Number(stat.wickets) > 0 ||
    Number(stat.highScore) > 0
  );
  const pNameUp = String(player.name || '').trim().toUpperCase();
  const potmCount = state.matches.filter(m => {
    const pm = String(m?.potm || '').trim().toUpperCase();
    return pm && (pm === player.id.toUpperCase() || (pNameUp && pm === pNameUp));
  }).length;
  const milestones = computePlayerMilestones({ stat, potmCount });
  const last5 = parseLast5Form(stat?.last5);
  const qrUrl = `${CLUB_INFO.websiteUrl}#player=${encodeURIComponent(player.id || '')}`;

  return `
    ${renderTopBar({ title: formatTextCase(player.name), showBack: true, showPublicNav: true })}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true">
          <img class="profileBackdropImg" src="src/assets/images/rdm_locker_jersey_banner_1798127649227.jpg" alt="" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.display='none'">
        </div>
        <img class="fullProfileAvatar ${av.cls}" src="${escHtml(av.src)}" alt="${escHtml(player.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${escHtml(code)} · ${escHtml(player.id)}${player.jersey ? ' · #' + escHtml(player.jersey) : ''}</span>
          <h1 class="fullProfileName">${escHtml(formatTextCase(player.name))}</h1>
          <div class="fullProfileRole">${escHtml(formatTextCase(player.role))}</div>
          ${player.detail ? `<p class="fullProfileMeta richText" style="margin:6px auto 0;">${escHtml(formatTextCase(player.detail))}</p>` : ''}
          ${player.nick ? `<p class="sectionSub" style="margin-top:6px;">Nickname: ${escHtml(formatTextCase(player.nick))}</p>` : ''}
          ${availability?.status ? `<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${escHtml(formatTextCase(availability.status))}</p>` : ''}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download ID Card PNG</button>
          ${PORTAL_ENABLED ? `<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${escHtml(player.id)}">${isVerifiedPlayer(player.id) ? 'Edit My Profile' : 'Player Login'}</button>` : ''}
        </div>
      </section>

      ${player.bio ? `
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${escHtml(formatTextCase(player.bio))}</p>
        </section>
      ` : ''}

      <section class="surfaceCard">
        <span class="sectionKicker">Performance</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Verified Career Statistics</h2>
        ${hasStats ? `
          <div class="statGrid4">
            <div class="statCell"><strong class="num">${Number(stat.matches || 0)}</strong><span>Matches</span></div>
            <div class="statCell"><strong class="num">${Number(stat.runs || 0)}</strong><span>Runs</span></div>
            <div class="statCell"><strong class="num">${Number(stat.highScore || 0)}</strong><span>High Score</span></div>
            <div class="statCell"><strong class="num">${Number(stat.wickets || 0)}</strong><span>Wickets</span></div>
          </div>
          <div class="statSubRow num">
            <span>Balls: ${Number(stat.ballsFaced || 0)}</span>
            <span>4s/6s: ${Number(stat.fours || 0)}/${Number(stat.sixes || 0)}</span>
            <span>50s/100s: ${Number(stat.fifties || 0)}/${Number(stat.hundreds || 0)}</span>
            <span>SR: ${Number(stat.strikeRate || 0)}</span>
            <span>Econ: ${Number(stat.economy || 0)}</span>
            <span>Best: ${escHtml(stat.bestBowling || '—')}</span>
          </div>
        ` : '<p class="sectionSub">No verified career statistics recorded for this player yet.</p>'}
        ${milestones.length ? `
          <div class="rdmMilestonesStrip">
            ${milestones.map(m => `<span class="rdmMilestoneTag${m.tone === 'gold' ? ' is-gold' : m.tone === 'accent' ? ' is-brand' : ''}">${escHtml(m.label)}</span>`).join('')}
          </div>
        ` : ''}
        ${last5.length ? `
          <div class="rdmFormRow num">
            <span class="rdmFormLabel" style="font-size:0.75rem;color:var(--ink-muted);font-weight:700;">Recent Form</span>
            ${last5.map(v => `<span class="rdmFormBadge">${escHtml(v)}</span>`).join('')}
          </div>
        ` : ''}
      </section>

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${renderQrSvg(qrUrl, 76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${escHtml(formatTextCase(player.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open verified RDM profile card (${escHtml(code)} · ${escHtml(player.id)})</span>
          </div>
        </div>
      </section>

      ${socials.length ? `
        <section class="surfaceCard">
          <span class="sectionKicker">Connect</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Official Social Links</h2>
          <div class="linkRowWrap">
            ${socials.map((s, idx) => {
              const url = safeExternalUrl(typeof s === 'string' ? s : s.url);
              const label = typeof s === 'string' ? `Social ${idx + 1}` : (s.name || `Social ${idx + 1}`);
              return `<button type="button" class="linkActionBtn" data-ext-url="${escHtml(url)}">${escHtml(formatTextCase(label))}</button>`;
            }).join('')}
          </div>
        </section>
      ` : ''}
      ${renderApkProfileExtras({ player, stat })}
    </div>
    ${renderWebFooter()}
  `;
}

/* ==================== FULL-SCREEN SUBPAGES (MORE / DRAWER) ==================== */

function renderTeamSubpage() {
  const titles = {
    availability: 'Player Availability',
    commentary: 'Live Commentary',
    calendar: 'Match Calendar',
    posters: 'Poster Studio',
    squadstats: 'Squad Career Stats',
    points: 'Points Table',
    bestmatch: 'Best Match',
    mvp: 'All-Time MVP',
    compare: 'Player Compare',
    playerrecords: 'Player Records',
    teamrecords: 'Team Records',
    partnerships: 'Partnerships',
    h2h: 'Head-to-Head & Grounds',
    news: 'Team News',
    updates: 'Official Updates',
    records: 'Team Records',
    tournaments: 'Tournaments',
    xi: 'Playing XI',
    honours: 'Honours',
    socials: 'Channels & Contact',
    about: 'About RDM',
    download: 'Get App'
  };
  const pageTitle = titles[ui.morePage] || 'Team Info';
  let body = '';

  const recType = r => String(r?.recordType || r?.category || '').trim().toUpperCase();
  const renderRecordList = (list, emptyText) => list.length
    ? `<div class="stackList">${list.map(r => `
        <article class="surfaceCard">
          <span class="sectionKicker">${escHtml(formatTextCase(r.season || r.category || 'Record'))}</span>
          <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${escHtml(formatTextCase(r.title || 'Record'))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${escHtml(formatTextCase(r.value || ''))}${r.player ? ' · ' + escHtml(formatTextCase(r.player)) : ''}${r.player2 ? ' &amp; ' + escHtml(formatTextCase(r.player2)) : ''}</p>
        </article>
      `).join('')}</div>`
    : `<div class="emptyState">${escHtml(emptyText)}</div>`;

  if (ui.morePage === 'availability') {
    body = renderApkAvailabilityPollCard({ state });
  } else if (ui.morePage === 'commentary') {
    body = renderApkCommentaryCard({ state, parseLiveMatchState });
  } else if (ui.morePage === 'calendar') {
    body = renderApkCalendarCard({ state });
  } else if (ui.morePage === 'posters') {
    body = renderApkPostersCard({ state });
  } else if (ui.morePage === 'squadstats') {
    body = renderApkSeasonSelectHtml('apkSquadSeasonSelect', ui.recordsSeason, true) + renderApkSquadStatsTableHtml(ui.recordsSeason);
  } else if (ui.morePage === 'points') {
    body = renderApkPointsTableCard({ state });
  } else if (ui.morePage === 'bestmatch') {
    const bm = computeBestMatch(state.matches);
    body = bm ? `
      <article class="rdmSeparateCard" data-suite-tone="amber">
        <span class="sectionKicker">Standout Contest</span>
        <h3 class="sectionTitle is-sub">RDM vs ${escHtml(formatTextCase(bm.match?.opponent || 'Opponent'))}</h3>
        <p class="rdmSuiteDesc">${escHtml(formatTextCase(bm.reason || 'Top completed team performance'))}</p>
        ${(bm.match?.ourScore || bm.match?.oppScore || bm.match?.result) ? `<p class="rdmSuiteDesc" style="margin-top:6px;font-weight:700;color:var(--ink-primary);">${[bm.match?.ourScore ? `RDM ${bm.match.ourScore}` : '', bm.match?.oppScore ? `${formatTextCase(bm.match?.opponent || 'Opp')} ${bm.match.oppScore}` : '', bm.match?.result ? formatTextCase(bm.match.result) : ''].filter(Boolean).map(escHtml).join(' · ')}</p>` : ''}
      </article>
    ` : `
      <article class="rdmSeparateCard" data-suite-tone="amber">
        <span class="sectionKicker">Standout Contest</span>
        <h3 class="sectionTitle is-sub">Best Match Spotlight</h3>
        <p class="rdmSuiteDesc">No completed match logged yet. Once scorecards are added, the standout contest highlights here automatically.</p>
      </article>
    `;
  } else if (ui.morePage === 'mvp') {
    const analytics = computePlayerAnalytics(state.players, state.stats, state.matches, state.achievements);
    const mvp = analytics.bestPlayer;
    body = `
      <article class="rdmSeparateCard" data-suite-tone="violet">
        <span class="sectionKicker">Impact Leader</span>
        <h3 class="sectionTitle is-sub">All-Time MVP</h3>
        ${mvp
          ? `<p class="rdmSuiteDesc"><strong>${escHtml(formatTextCase(mvp.p.name))}</strong> · ${mvp.mvpPoints} MVP Pts (${mvp.s.runs} Runs, ${mvp.s.wickets} Wkts, ${mvp.potmCount} POTM)</p>`
          : '<p class="rdmSuiteDesc">Impact rankings unlock automatically as match stats and POTM awards are logged.</p>'}
      </article>
    `;
  } else if (ui.morePage === 'compare') {
    const analytics = computePlayerAnalytics(state.players, state.stats, state.matches, state.achievements);
    const mvp = analytics.bestPlayer;
    body = `
      <article class="rdmSeparateCard" data-suite-tone="indigo">
        <span class="sectionKicker">Side-by-Side</span>
        <h3 class="sectionTitle is-sub">Player Compare</h3>
        <p class="rdmSuiteDesc">Compare batting, bowling, POTM, and impact numbers of any two squad members.</p>
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm btnFull" data-compare-players="${escHtml(mvp?.p?.id || '')}">Compare Two Players</button>
        </div>
      </article>
    `;
  } else if (ui.morePage === 'playerrecords') {
    const analytics = computePlayerAnalytics(state.players, state.stats, state.matches, state.achievements);
    const pool = analytics.ranked || [];
    const pickMax = fn => {
      const top = [...pool].filter(r => fn(r) > 0).sort((a, b) => fn(b) - fn(a))[0];
      return top ? { name: formatTextCase(top.p.name), val: fn(top) } : null;
    };
    const autoItems = [
      ['Most Runs', pickMax(r => r.s.runs), v => `${v} Runs`],
      ['Highest Score', pickMax(r => r.s.highScore), v => `${v}*`],
      ['Most Wickets', pickMax(r => r.s.wickets), v => `${v} Wkts`],
      ['Most Sixes', pickMax(r => r.s.sixes), v => `${v} × 6`],
      ['Most Fours', pickMax(r => r.s.fours), v => `${v} × 4`],
      ['Most 50s', pickMax(r => r.s.fifties), v => `${v} × 50`],
      ['Most 100s', pickMax(r => r.s.hundreds), v => `${v} × 100`],
      ['Most POTM', pickMax(r => r.potmCount), v => `${v} Awards`]
    ];
    const autoHtml = `
      <div class="surfaceCard">
        <span class="sectionKicker">Auto Milestones</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:10px;">Individual Player Records</h3>
        <div class="stackList">
          ${autoItems.map(([label, hit, fmt]) => `
            <div class="listRowItem">
              <div><strong style="font-size:0.88rem;">${escHtml(label)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);">${hit ? escHtml(hit.name) : 'Awaiting match stats'}</span></div>
              <span class="tagChip num">${hit ? escHtml(fmt(hit.val)) : '—'}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    const manualPlayerRecs = (state.records || []).filter(r => recType(r) === 'PLAYER');
    body = autoHtml + (manualPlayerRecs.length ? renderRecordList(manualPlayerRecs, '') : '');
  } else if (ui.morePage === 'teamrecords' || ui.morePage === 'records') {
    const teamRecs = (state.records || []).filter(r => {
      const t = recType(r);
      return t !== 'PLAYER' && t !== 'PARTNERSHIP';
    });
    body = renderRecordList(teamRecs, 'No team records recorded yet.');
  } else if (ui.morePage === 'partnerships') {
    const partRecs = (state.records || []).filter(r => recType(r) === 'PARTNERSHIP');
    body = renderRecordList(partRecs, 'No partnership records recorded yet.');
  } else if (ui.morePage === 'h2h' || ui.morePage === 'breakdowns') {
    const oppHtml = state.opponents.length
      ? `<div class="stackList">${state.opponents.map(o => `
          <div class="listRowItem">
            <div>
              <strong style="font-size:0.9rem;">RDM vs ${escHtml(formatTextCase(o.name || 'Opponent'))}</strong>
              <span style="display:block;font-size:0.76rem;color:var(--ink-muted);" class="num">${Number(o.played || 0)} Played · ${Number(o.won || 0)} Won · ${Number(o.lost || 0)} Lost</span>
            </div>
            <span class="tagChip num">${Number(o.played || 0) ? Math.round((Number(o.won || 0) / Number(o.played || 1)) * 100) : 0}%</span>
          </div>
        `).join('')}</div>`
      : '<p class="sectionSub">No manual head-to-head rivalries recorded yet.</p>';
    const oppRows = computeOpponentBreakdown(state.matches);
    const groundRows = computeGroundBreakdown(state.matches);
    const renderBreakdownCard = (title, kicker, rows) => `
      <div class="surfaceCard">
        <span class="sectionKicker">${escHtml(kicker)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">${escHtml(title)}</h3>
        ${rows.length ? `
          <div class="rdmBreakdownTableWrap">
            <table class="rdmBreakdownTable num">
              <thead><tr><th>Name</th><th class="num">P</th><th class="num">W</th><th class="num">L</th><th class="num">Win%</th></tr></thead>
              <tbody>
                ${rows.map(r => `<tr><td><strong>${escHtml(formatTextCase(r.name))}</strong></td><td class="num">${r.played}</td><td class="num">${r.won}</td><td class="num">${r.lost}</td><td class="num"><strong>${r.winPct}%</strong></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        ` : '<p class="sectionSub" style="margin:0;">No completed matches recorded yet.</p>'}
      </div>
    `;
    body = `
      <article class="rdmSeparateCard" data-suite-tone="teal">
        <span class="sectionKicker">Rivalries</span>
        <h3 class="sectionTitle is-sub">Head-to-Head Records</h3>
        <p class="rdmSuiteDesc">Manual rivalries plus auto-calculated opponent and ground breakdowns.</p>
        ${oppHtml}
      </article>
      <div class="rdmBreakdownGrid">
        ${renderBreakdownCard('Opponent Breakdown', 'Auto Matchup Summary', oppRows)}
        ${renderBreakdownCard('Ground Breakdown', 'Auto Venue Summary', groundRows)}
      </div>
    `;
  } else if (ui.morePage === 'news') {
    body = state.news.length
      ? `<div class="stackList">${state.news.map(n => `
          <article class="surfaceCard">
            <span class="sectionKicker">${n.pinned ? 'Pinned Announcement' : 'Team News'}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${escHtml(formatTextCase(n.title || 'Announcement'))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${escHtml(formatTextCase(n.text || ''))}</p>
          </article>
        `).join('')}</div>`
      : '<div class="emptyState">No team news announcements posted yet.</div>';
  } else if (ui.morePage === 'updates') {
    body = state.updates.length
      ? `<div class="stackList">${state.updates.map(u => `
          <article class="surfaceCard">
            <span class="sectionKicker">${escHtml(formatTextCase(u.category || 'Official Update'))}${u.date ? ' · ' + escHtml(u.date) : ''}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${escHtml(formatTextCase(u.title || 'Update'))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${escHtml(formatTextCase(u.text || ''))}</p>
            ${(u.url && safeExternalUrl(u.url)) ? `<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${escHtml(safeExternalUrl(u.url))}">Open Link</button></div>` : ''}
          </article>
        `).join('')}</div>`
      : '<div class="emptyState">No official updates published yet.</div>';
  } else if (ui.morePage === 'xi') {
    body = renderPlayingXiList();
  } else if (ui.morePage === 'tournaments') {
    const tournHtml = state.tournaments.length
      ? `<div class="stackList">${state.tournaments.map(t => `
          <div class="listRowItem">
            <div>
              <strong style="font-size:0.9rem;">${escHtml(formatTextCase(t.name || 'Tournament'))}</strong>
              <span style="display:block;font-size:0.76rem;color:var(--ink-muted);" class="num">${[t.season, t.position, t.venueName || t.venue].filter(Boolean).map(formatTextCase).join(' · ')}</span>
            </div>
            <span class="tagChip">${escHtml(formatTextCase(t.status || 'Tournament'))}</span>
          </div>
        `).join('')}</div>`
      : '<p class="sectionSub">No tournaments recorded yet.</p>';
    body = `
      <article class="rdmSeparateCard" data-suite-tone="indigo">
        <span class="sectionKicker">Competitions</span>
        <h3 class="sectionTitle is-sub">Tournaments</h3>
        <p class="rdmSuiteDesc">Official tournaments &amp; season finishes.</p>
        ${tournHtml}
      </article>
    `;
  } else if (ui.morePage === 'honours') {
    body = renderHonoursList();
  } else if (ui.morePage === 'socials') {
    body = renderOfficialChannelsHtml() + renderApkChallengeContactCard();
  } else if (ui.morePage === 'about') {
    body = `
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${escHtml(currentLogo())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:76px;height:76px;aspect-ratio:1/1;border-radius:0;background:transparent;border:0;object-fit:contain;padding:0;overflow:visible;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${escHtml(CLUB_INFO.founded)} · ${escHtml(CLUB_INFO.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${escHtml(formatTextCase(CLUB_INFO.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${escHtml(CLUB_INFO.motto)}</p>
          </div>
        </div>
        <div class="aboutFactsGrid">
          <div class="aboutFactCell"><span>Founded</span><strong>2024</strong></div>
          <div class="aboutFactCell"><span>Home Turf</span><strong>Mahuawan Ground</strong></div>
          <div class="aboutFactCell"><span>Honours</span><strong>2× MPL Champions</strong></div>
          <div class="aboutFactCell"><span>Command</span><strong>Rehan Akhtar &amp; Saif Ali</strong></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;color:var(--ink-secondary);font-size:0.92rem;line-height:1.68;">
          <p class="richText" style="margin:0;">Founded in 2024 in Mahuawan (Gopalganj, Bihar), Rehan Dominators Mahuawan (RDM) turns raw grassroots talent into a disciplined, fearless competitive cricket unit built on brotherhood and preparation.</p>
          <p class="richText" style="margin:0;">Led on the field by Captain Rehan Akhtar (#08), Vice-Captain Saif Ali, and Wicketkeeper-Batsman Soaib Akhtar, our 17-player roster proved its pedigree by lifting the Mahuawan Premier League (MPL) Championship Trophy back-to-back in 2024 and 2025.</p>
        </div>
      </div>
    `;
  } else {
    const showWebInstall = canInstallWebPwa();
    const upd = evaluateAvailableUpdate();
    const otaLabel = upd.otaBuild ? ` · OTA #${upd.otaBuild}` : '';
    body = `
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${escHtml(upd.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${isNativePlatform()
            ? `You are running the native RDM Official Android App (v${escHtml(upd.currentVersion)}${escHtml(otaLabel)}). Updates apply silently in the background or install right inside the app without uninstalling.`
            : 'Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data.'}
        </p>
        ${upd.hasUpdate ? `<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${escHtml(upd.latestVersion)} ready — ${escHtml(upd.notes)}</span></div>` : ''}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${isNativePlatform() ? `Installed: v${escHtml(upd.currentVersion)} (Code ${Number(upd.currentCode) || APP_BUILD_INFO.versionCode})${escHtml(otaLabel)}` : `Web Version: v${escHtml(upd.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${escHtml(upd.latestVersion)} (Code ${Number(upd.latestCode) || APP_BUILD_INFO.versionCode})</span>
        </div>
        <div class="equalBtnGrid">
          ${isNativeAndroid()
            ? (upd.hasUpdate ? `<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${escHtml(upd.latestVersion)})</button>` : '')
            : `<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${escHtml(upd.latestVersion)})</button>`}
          <button type="button" class="${(isNativeAndroid() && !upd.hasUpdate) ? 'btnPrimary' : 'btnSecondary'} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${showWebInstall ? `<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>` : ''}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `;
  }

  const subpageMeta = {
    availability: { kicker: 'Matchday Poll', sub: 'Confirm your squad availability for the next game', img: 'src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg', tone: 'pitch' },
    commentary: { kicker: 'Ball-by-Ball', sub: 'Live over updates &amp; key match moments', img: 'src/assets/images/hero_cricket_stadium_action_1796305990277.jpg', tone: 'default' },
    calendar: { kicker: 'Season Schedule', sub: 'Monthly fixture grid &amp; upcoming match dates', img: 'src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg', tone: 'default' },
    posters: { kicker: 'Share Cards', sub: 'Instant matchday, MOTM &amp; champion graphics', img: 'src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg', tone: 'gold' },
    squadstats: { kicker: 'Full Ledger', sub: 'Player-by-player career &amp; season statistics', img: 'src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg', tone: 'gold' },
    points: { kicker: 'Standings', sub: 'Auto-calculated tournament points &amp; net run rate', img: 'src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg', tone: 'pitch' },
    bestmatch: { kicker: 'Standout Fixture', sub: 'Top completed contest across all seasons', img: 'src/assets/images/hero_cricket_stadium_action_1796305990277.jpg', tone: 'gold' },
    mvp: { kicker: 'Impact Leader', sub: 'All-time most valuable player rankings', img: 'src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg', tone: 'gold' },
    compare: { kicker: 'Side-by-Side', sub: 'Compare batting, bowling &amp; POTM stats', img: 'src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg', tone: 'default' },
    playerrecords: { kicker: 'Individual Marks', sub: 'Auto player milestones &amp; individual records', img: 'src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg', tone: 'gold' },
    teamrecords: { kicker: 'Team Almanac', sub: 'Official team milestones &amp; records', img: 'src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg', tone: 'gold' },
    partnerships: { kicker: 'Stands', sub: 'Best batting partnerships in RDM history', img: 'src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg', tone: 'pitch' },
    h2h: { kicker: 'Rivalries &amp; Grounds', sub: 'Head-to-head rivalries, opponent &amp; ground form', img: 'src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg', tone: 'crimson' },
    news: { kicker: 'Team Desk', sub: 'Announcements, fixtures &amp; match notices', img: 'src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg', tone: 'crimson' },
    updates: { kicker: 'Official Dispatch', sub: 'Latest website &amp; APK releases', img: 'src/assets/images/hero_cricket_stadium_action_1796305990277.jpg', tone: 'default' },
    records: { kicker: 'Team Almanac', sub: 'Team milestones &amp; records', img: 'src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg', tone: 'gold' },
    tournaments: { kicker: 'Competitions', sub: 'Official season campaigns &amp; finishes', img: 'src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg', tone: 'default' },
    xi: { kicker: 'Matchday Selection', sub: 'Starting eleven &amp; substitutes', img: 'src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg', tone: 'pitch' },
    honours: { kicker: 'Silverware Archive', sub: 'Trophy cabinet &amp; titles won', img: 'src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg', tone: 'gold' },
    socials: { kicker: 'Connect', sub: 'Captain desk &amp; official channels', img: 'src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg', tone: 'crimson' },
    about: { kicker: `Est. ${CLUB_INFO.founded}`, sub: 'Our journey, home turf &amp; leadership', img: 'src/assets/images/portals_club_pavilion_1796305991604.jpg', tone: 'default' },
    download: { kicker: 'Android APK &amp; PWA', sub: 'In-app OTA updates &amp; offline access', img: 'src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg', tone: 'gold' }
  }[ui.morePage] || { kicker: 'Rehan Dominators Mahuawan', sub: '', img: 'src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg', tone: 'default' };

  return `
    ${renderTopBar({ title: pageTitle, showBack: true, showPublicNav: true })}
    <div class="tabContent fullPageContent">
      ${renderApkPageBanner({
        kicker: subpageMeta.kicker,
        title: pageTitle,
        sub: subpageMeta.sub,
        img: subpageMeta.img,
        tone: subpageMeta.tone,
        titleTag: 'h1'
      })}
      ${body}
    </div>
    ${renderWebFooter()}
  `;
}

/* ==================== ADMIN CONSOLE AUTH (WEBSITE, PWA & ANDROID APK) ==================== */

function renderAdminPortalAuthScreen() {
  if (!ADMIN_CONSOLE_ENABLED) return renderPublicScreen();
  return `
    ${renderTopBar({
      title: 'RDM Admin Panel',
      showBack: true,
      showPublicNav: false,
      rightActionHtml: `<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>`
    })}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${escHtml(currentLogo())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${ui.loginError ? `<div class="errorBanner" style="margin-bottom:12px;">${escHtml(ui.loginError)}</div>` : ''}
        <form id="rdmPortalAuthForm" class="formStack">
          <label class="fieldBlock">
            <span>Admin Password</span>
            <div class="passwordWrap">
              <input id="loginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter admin password" required>
              <button type="button" class="togglePwBtn" id="btnTogglePw">Show</button>
            </div>
          </label>
          <button type="submit" class="btnPrimary btnFull" id="btnLoginSubmit" ${ui.loginBusy ? 'disabled' : ''}>
            ${ui.loginBusy ? 'Unlocking Admin Panel…' : 'Open Admin Panel'}
          </button>
        </form>
      </div>
    </div>
  `;
}

function renderPlayerAuthScreen() {
  if (!PORTAL_ENABLED) return renderPublicScreen();
  const playersList = state.players.length ? state.players : [];
  const selectedPlayer =
    playersList.find(p => p.id === ui.playerAuthSelectedId) ||
    playersList[0] ||
    null;
  const selectedId = selectedPlayer?.id || ui.playerAuthSelectedId || 'RDM001';
  const av = avatarAttrs(selectedPlayer?.image);
  const code = PLAYER_CODES[selectedId] || selectedId;
  const isPasswordTab = ui.playerAuthTab !== 'firebase';

  return `
    ${renderTopBar({
      title: 'Player Profile Login',
      showBack: true,
      showPublicNav: false,
      rightActionHtml: `<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>`
    })}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${av.cls}" src="${escHtml(av.src)}" alt="${escHtml(selectedPlayer?.name || 'RDM Crest')}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${escHtml(code)} · ${escHtml(selectedId)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${selectedPlayer ? escHtml(formatTextCase(selectedPlayer.name)) : 'Player Profile Login'}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${selectedPlayer ? escHtml(formatTextCase(selectedPlayer.role)) : 'Sign in to manage your RDM player profile'}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${isPasswordTab ? 'active' : ''}" data-player-auth-tab="password" role="tab" aria-selected="${isPasswordTab ? 'true' : 'false'}">Player Password</button>
          <button type="button" class="segTab ${!isPasswordTab ? 'active' : ''}" data-player-auth-tab="firebase" role="tab" aria-selected="${!isPasswordTab ? 'true' : 'false'}">Firebase Account</button>
        </div>

        ${ui.playerLoginError ? `<div class="errorBanner" style="margin-bottom:12px;">${escHtml(ui.playerLoginError)}</div>` : ''}

        ${isPasswordTab ? `
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${playersList.map(p => {
                  const pCode = PLAYER_CODES[p.id] || p.id;
                  return `<option value="${escHtml(p.id)}" ${p.id === selectedId ? 'selected' : ''}>${escHtml(formatTextCase(p.name))} · ${escHtml(p.id)} (${escHtml(pCode)})</option>`;
                }).join('')}
              </select>
            </label>
            <label class="fieldBlock">
              <span>Player Password</span>
              <div class="passwordWrap">
                <input id="playerLoginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
                <button type="button" class="togglePwBtn" id="btnTogglePlayerPw">Show</button>
              </div>
            </label>
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerLoginSubmit" ${ui.playerLoginBusy ? 'disabled' : ''}>
              ${ui.playerLoginBusy ? 'Unlocking Player Portal…' : 'Open My Player Profile'}
            </button>
          </form>
        ` : `
          <form id="rdmPlayerFirebaseForm" class="formStack">
            <label class="fieldBlock">
              <span>Assigned Email</span>
              <input id="playerFbEmail" name="email" type="email" autocomplete="username" placeholder="player@rdm-official.in" required>
            </label>
            <label class="fieldBlock">
              <span>Account Password</span>
              <div class="passwordWrap">
                <input id="playerFbPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter Firebase account password" required>
                <button type="button" class="togglePwBtn" id="btnTogglePlayerFbPw">Show</button>
              </div>
            </label>
            <button type="button" class="textLinkBtn" id="btnPlayerForgotPw">Forgot Password?</button>
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerFbSubmit" ${ui.playerLoginBusy ? 'disabled' : ''}>
              ${ui.playerLoginBusy ? 'Signing In…' : 'Sign In & Open Portal'}
            </button>
          </form>
        `}
      </div>
    </div>
  `;
}

function renderPlayerPortalScreen() {
  const targetId = ui.portalPlayerId || getVerifiedPlayerId();
  if (!PORTAL_ENABLED) return renderPublicScreen();
  if (!targetId || !isVerifiedPlayer(targetId)) {
    return renderPlayerAuthScreen();
  }
  const player = state.players.find(p => p.id === targetId);
  if (!player) {
    return `
      ${renderTopBar({
        title: 'Player Portal',
        showBack: true,
        showPublicNav: false,
        rightActionHtml: `<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>`
      })}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;
  }

  const av = avatarAttrs(player.image);
  const stat = state.stats.find(s => s.playerId === player.id);
  const availability = state.availability.find(a => a.playerId === player.id)?.status || 'NOT SET';
  const code = PLAYER_CODES[player.id] || player.id;
  const socials = (Array.isArray(player.socials) ? player.socials : []).map((s, idx) => (
    typeof s === 'string'
      ? { name: `Social ${idx + 1}`, url: s }
      : { name: s?.name || `Social ${idx + 1}`, url: s?.url || '' }
  )).filter(s => safeExternalUrl(s.url));
  const firebaseSynced = isFirebaseCloudPlayer(player.id) || isFirebaseCloudAdmin();

  const pinConfigured = hasPlayerEditPin(player.id);
  const pinUnlocked = isPlayerEditPinUnlocked(player.id);
  const hasStats = stat && (
    Number(stat.matches) > 0 ||
    Number(stat.runs) > 0 ||
    Number(stat.ballsFaced) > 0 ||
    Number(stat.wickets) > 0 ||
    Number(stat.highScore) > 0
  );
  const pNameUp = String(player.name || '').trim().toUpperCase();
  const potmCount = state.matches.filter(m => {
    const pm = String(m?.potm || '').trim().toUpperCase();
    return pm && (pm === player.id.toUpperCase() || (pNameUp && pm === pNameUp));
  }).length;
  const milestones = computePlayerMilestones({ stat, potmCount });
  const last5 = parseLast5Form(stat?.last5);
  const portalQrUrl = `${CLUB_INFO.websiteUrl}#player=${encodeURIComponent(player.id || '')}`;

  return `
    ${renderTopBar({
      title: `${formatTextCase(player.name)} · Portal`,
      showBack: true,
      showPublicNav: false,
      rightActionHtml: `<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>`
    })}
    <div class="tabContent fullPageContent">

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${av.cls}" src="${escHtml(av.src)}" alt="${escHtml(player.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${escHtml(code)} · ${escHtml(player.id)}${player.jersey ? ' · #' + escHtml(player.jersey) : ''}</span>
          <h1 class="fullProfileName">${escHtml(formatTextCase(player.name))}</h1>
          <div class="fullProfileRole">${escHtml(formatTextCase(player.role))}</div>
          ${player.detail ? `<p class="fullProfileMeta richText" style="margin:6px auto 0;">${escHtml(formatTextCase(player.detail))}</p>` : ''}
          ${player.nick ? `<p class="sectionSub" style="margin-top:6px;">Nickname: ${escHtml(formatTextCase(player.nick))}</p>` : ''}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnPortalPhoto"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg><span>Change Photo</span></button>
          <button type="button" class="btnSecondary btnSm" id="btnPortalResetPhoto">Use RDM Logo</button>
          <button type="button" class="btnSecondary btnSm" id="btnDownloadPortalCard"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg><span>Download Card</span></button>
        </div>
      </section>

      <section class="surfaceCard">
        <div class="pinSecurityHead">
          <div>
            <span class="sectionKicker">Edit Security Lock</span>
            <h2 class="sectionTitle is-sub">4-Digit Profile Edit PIN</h2>
            <p class="sectionSub">${pinConfigured ? (pinUnlocked ? 'Editing unlocked for this session — lock anytime.' : 'Locked — 4-digit PIN required before any profile edit.') : 'Add an extra 4-digit numeric PIN alongside your Player Password.'}</p>
          </div>
          <span class="pinBadge ${pinConfigured ? (pinUnlocked ? 'is-unlocked' : 'is-locked') : 'is-off'}">${pinConfigured ? (pinUnlocked ? 'PIN Unlocked' : 'PIN Locked') : 'PIN Off'}</span>
        </div>
        <div class="equalBtnGrid pinSecurityActions">
          ${pinConfigured ? `
            <button type="button" class="btnPrimary btnSm" id="btnPortalTogglePinLock">${pinUnlocked ? 'Lock Editing' : 'Unlock Editing'}</button>
            <button type="button" class="btnSecondary btnSm" id="btnPortalChangePin">Change PIN</button>
            <button type="button" class="btnDanger btnSm" id="btnPortalRemovePin">Remove PIN</button>
          ` : `
            <button type="button" class="btnPrimary btnSm" id="btnPortalSetupPin">Set 4-Digit Edit PIN</button>
          `}
        </div>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">Match Status</span>
            <h2 class="sectionTitle is-sub">My Match Availability</h2>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${escHtml(formatTextCase(availability))}</p>
          </div>
          <div class="equalBtnGrid availEqualGrid">
            <button type="button" class="btnPrimary btnSm" id="btnPortalAvailYes">Available</button>
            <button type="button" class="btnSecondary btnSm" id="btnPortalAvailNo">Unavailable</button>
          </div>
        </div>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <span class="sectionKicker">My Profile Control</span>
            <h2 class="sectionTitle is-sub">Personal Info &amp; Bio</h2>
          </div>
        </div>
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${player.jersey ? '#' + escHtml(player.jersey) : 'Not set'} · <strong>Nickname:</strong> ${player.nick ? escHtml(formatTextCase(player.nick)) : 'Not set'}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${player.bio ? escHtml(formatTextCase(player.bio)) : 'No bio added yet.'}</p>
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" id="btnPortalEditProfile">Edit Info</button>
        </div>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <span class="sectionKicker">My Socials (Max 3)</span>
            <h2 class="sectionTitle is-sub">Official Social Links</h2>
          </div>
        </div>
        ${socials.length ? socials.map((s, idx) => `
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${escHtml(formatTextCase(s.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${escHtml(s.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${escHtml(safeExternalUrl(s.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${idx}">Remove</button>
            </div>
          </div>
        `).join('') : '<p class="sectionSub">No social links added yet.</p>'}
        ${socials.length < 3 ? `<div class="apkCardBottomAction"><button type="button" class="btnPrimary btnSm" id="btnPortalAddSocial">+ Add Social</button></div>` : ''}
      </section>

      <section class="surfaceCard">
        <span class="sectionKicker">Verified Performance</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Career Statistics</h2>
        ${hasStats ? `
          <div class="statGrid4">
            <div class="statCell"><strong class="num">${Number(stat.matches || 0)}</strong><span>Matches</span></div>
            <div class="statCell"><strong class="num">${Number(stat.runs || 0)}</strong><span>Runs</span></div>
            <div class="statCell"><strong class="num">${Number(stat.highScore || 0)}</strong><span>High Score</span></div>
            <div class="statCell"><strong class="num">${Number(stat.wickets || 0)}</strong><span>Wickets</span></div>
          </div>
          <div class="statSubRow num">
            <span>Balls: ${Number(stat.ballsFaced || 0)}</span>
            <span>4s/6s: ${Number(stat.fours || 0)}/${Number(stat.sixes || 0)}</span>
            <span>50s/100s: ${Number(stat.fifties || 0)}/${Number(stat.hundreds || 0)}</span>
            <span>SR: ${Number(stat.strikeRate || 0)}</span>
            <span>Econ: ${Number(stat.economy || 0)}</span>
            <span>Best: ${escHtml(stat.bestBowling || '—')}</span>
          </div>
        ` : '<p class="sectionSub">Career statistics are updated by team management after official matches.</p>'}
        ${milestones.length ? `
          <div class="rdmMilestonesStrip">
            ${milestones.map(m => `<span class="rdmMilestoneTag${m.tone === 'gold' ? ' is-gold' : m.tone === 'accent' ? ' is-brand' : ''}">${escHtml(m.label)}</span>`).join('')}
          </div>
        ` : ''}
        ${last5.length ? `
          <div class="rdmFormRow num">
            <span class="rdmFormLabel" style="font-size:0.75rem;color:var(--ink-muted);font-weight:700;">Recent Form</span>
            ${last5.map(v => `<span class="rdmFormBadge">${escHtml(v)}</span>`).join('')}
          </div>
        ` : ''}
      </section>

      ${renderApkPlayerSelfCard(player)}

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${renderQrSvg(portalQrUrl, 76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${escHtml(formatTextCase(player.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open your public RDM profile card (${escHtml(code)} · ${escHtml(player.id)})</span>
          </div>
        </div>
      </section>
    </div>
    ${renderPortalSingleFooter('player')}
  `;
}

function renderAdminDashboard() {
  if (!ADMIN_CONSOLE_ENABLED) return renderPublicScreen();
  if (!isVerifiedAdmin()) return renderAdminPortalAuthScreen();

  let tabBody = '';
  if (ui.adminTab === 'overview') {
    tabBody = `
      ${renderApkPageBanner({
        kicker: 'Command Centre',
        title: 'Admin Console',
        sub: `Live sync · v${escHtml(currentAppVersion())}`,
        img: 'src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg',
        tone: 'gold'
      })}
      <div class="kpiStripGrid">
        <div class="factBox"><strong class="num">${state.players.length}</strong><span>Squad Players</span></div>
        <div class="factBox"><strong class="num">${state.matches.length}</strong><span>Matches</span></div>
        <div class="factBox"><strong class="num">${state.news.length + state.updates.length}</strong><span>News &amp; Updates</span></div>
        <div class="factBox"><strong class="num">${state.gallery.length}</strong><span>Gallery Photos</span></div>
      </div>

      ${renderApkAdminOpsCard()}
      <div class="apkAdminSplitGrid">
        <div class="surfaceCard apkAdminCatCard" data-admin-tone="gold">
          <div class="apkAdminCatHead"><span class="sectionKicker">Matchday</span><h3 class="sectionTitle is-sub">Scoring, Matches &amp; Playing XI</h3></div>
          <div class="adminActionGrid">
            <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5c2 2 2 5 0 7"/><path d="M15.5 8.5c-2 2-2 5 0 7"/></svg><span>Live Scorer</span></button>
            <button type="button" class="btnPrimary btnSm" data-admin-action="addMatch">+ Match / Result</button>
            <button type="button" class="btnPrimary btnSm is-soft" data-admin-action="addLineup">+ Playing XI</button>
          </div>
        </div>
        <div class="surfaceCard apkAdminCatCard" data-admin-tone="gold">
          <div class="apkAdminCatHead"><span class="sectionKicker">Team Roster</span><h3 class="sectionTitle is-sub">Squad Profiles</h3></div>
          <div class="adminActionGrid">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
            <button type="button" class="btnPrimary btnSm is-soft" data-admin-action="addSocial">+ Social Link</button>
          </div>
        </div>
        <div class="surfaceCard apkAdminCatCard" data-admin-tone="gold">
          <div class="apkAdminCatHead"><span class="sectionKicker">Almanac &amp; Silverware</span><h3 class="sectionTitle is-sub">Records, Tournaments &amp; Honours</h3></div>
          <div class="adminActionGrid">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addRecord">+ Team Record</button>
            <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
            <button type="button" class="btnPrimary btnSm is-soft" data-admin-action="addHonour">+ Team Honour</button>
          </div>
        </div>
        <div class="surfaceCard apkAdminCatCard" data-admin-tone="gold">
          <div class="apkAdminCatHead"><span class="sectionKicker">Media &amp; Dispatch</span><h3 class="sectionTitle is-sub">News, Updates &amp; Gallery</h3></div>
          <div class="adminActionGrid">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addNews">+ Team News</button>
            <button type="button" class="btnPrimary btnSm is-soft" data-admin-action="addUpdate">+ Official Update</button>
            <button type="button" class="btnPrimary btnSm is-soft" data-admin-action="addGallery">+ Gallery Photo</button>
          </div>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">APK Admin v${escHtml(currentAppVersion())} · ${isFirebaseCloudAdmin() ? 'Firebase Auth Active' : 'Live Sync Enabled'}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">Every change published here saves directly to Firebase and updates Website, PWA, and all installed Android APKs in real time.</p>
          </div>
          <div class="equalBtnGrid" style="width:100%;">
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
            ${!isFirebaseCloudAdmin() ? '<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>' : ''}
          </div>
        </div>
      </div>

      ${(() => {
        const items = [];
        const add = (tag, title, detail, ms) => {
          if (!title) return;
          items.push({ tag, title: String(title), detail: String(detail || ''), ts: Number(ms || 0) });
        };
        (state.matches || []).forEach(x => add('Match', `vs ${x.opponent || 'Opponent'}`, x.result || x.date || x.status || '', x.updatedMs || x.createdMs || 0));
        (state.news || []).forEach(x => add('News', x.title || 'Team News', x.date || '', x.updatedMs || x.createdMs || 0));
        (state.updates || []).forEach(x => add('Update', x.title || String(x.text || '').slice(0, 48) || 'Official Update', x.date || '', x.updatedMs || x.createdMs || 0));
        (state.gallery || []).forEach(x => add('Gallery', x.title || x.caption || 'Gallery Photo', x.date || '', x.updatedMs || x.createdMs || 0));
        (state.players || []).forEach(x => { if (x.updatedMs) add('Squad', x.name || 'Player', x.role || '', x.updatedMs); });
        items.sort((a, b) => b.ts - a.ts);
        const top = items.slice(0, 6);
        const when = ts => {
          if (!ts) return 'Recent';
          const mins = Math.floor((Date.now() - ts) / 60000);
          if (mins < 1) return 'Just now';
          if (mins < 60) return `${mins}m ago`;
          const hrs = Math.floor(mins / 60);
          if (hrs < 24) return `${hrs}h ago`;
          const days = Math.floor(hrs / 24);
          if (days < 30) return `${days}d ago`;
          try { return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }); } catch (_) { return 'Recent'; }
        };
        return `
          <div class="surfaceCard">
            <span class="sectionKicker">Audit Trail</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">Recent Team Activity</h3>
            ${top.length ? top.map(it => `
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(it.title)}</strong>
                  <span style="font-size:0.75rem;color:var(--muted);">${escHtml(it.detail ? it.detail + ' · ' : '')}${escHtml(when(it.ts))}</span>
                </div>
                <span class="tagChip">${escHtml(it.tag)}</span>
              </div>
            `).join('') : '<p class="sectionSub">No recent activity yet.</p>'}
          </div>
        `;
      })()}
    `;
  } else if (ui.adminTab === 'squad') {
    tabBody = `
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle is-sub">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
        </div>
        <div>
          ${state.players.map(p => {
            const av = state.availability.find(a => a.playerId === p.id)?.status || 'NOT SET';
            return `
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${escHtml(formatTextCase(p.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${escHtml(p.id)} · ${escHtml(formatTextCase(av))}</span>
                </div>
                <div class="rowActions">
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-player="${escHtml(p.id)}">Edit</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-stats="${escHtml(p.id)}">Stats</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-avail="${escHtml(p.id)}">Avail</button>
                  <button type="button" class="btnDanger btnSm" data-admin-remove-player="${escHtml(p.id)}">Remove</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
      </div>
    `;
  } else if (ui.adminTab === 'matches') {
    tabBody = `
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Matches (${state.matches.length})</h3>
        </div>
        ${state.matches.length ? state.matches.map(m => `
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">RDM vs ${escHtml(formatTextCase(m.opponent || 'Opponent'))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${escHtml(formatTextCase(m.matchStatus || m.status || 'Match'))} · ${escHtml(m.date || 'Date TBA')}${m.ourScore || m.oppScore ? ` · ${escHtml(m.ourScore || '0/0')} vs ${escHtml(m.oppScore || '0/0')}` : ''}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnPrimary btnSm" data-open-live-scorer="${escHtml(m._docId)}">Scorer</button>
              <button type="button" class="btnSecondary btnSm" data-admin-edit-match="${escHtml(m._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Matches:${escHtml(m._docId)}">Delete</button>
            </div>
          </div>
        `).join('') : '<p class="sectionSub">No matches yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer">Live Scorer</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addMatch">+ Match</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Playing XI (${state.lineups.length})</h3>
        </div>
        ${state.lineups.length ? state.lineups.map(l => `
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${escHtml(formatTextCase(l.title || 'Playing XI'))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${escHtml(formatTextCase(l.match || ''))}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-lineup="${escHtml(l._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="PlayingXI:${escHtml(l._docId)}">Delete</button>
            </div>
          </div>
        `).join('') : '<p class="sectionSub">No lineups yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addLineup">+ Lineup</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Tournaments &amp; Records (${state.tournaments.length + state.records.length})</h3>
        </div>
        ${[
          ...state.tournaments.map(t => ({ _col: 'Tournaments', _docId: t._docId, title: t.name || 'Tournament', sub: [t.season, t.status, t.position].filter(Boolean).join(' · ') })),
          ...state.records.map(r => ({ _col: 'TeamRecords', _docId: r._docId, title: r.title || 'Record', sub: [r.value, r.player, r.season].filter(Boolean).join(' · ') }))
        ].map(item => `
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${escHtml(formatTextCase(item.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${escHtml(item._col)}${item.sub ? ' · ' + escHtml(formatTextCase(item.sub)) : ''}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-item="${escHtml(item._col)}:${escHtml(item._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${escHtml(item._col)}:${escHtml(item._docId)}">Delete</button>
            </div>
          </div>
        `).join('') || '<p class="sectionSub">No tournaments or records added yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Record</button>
        </div>
      </div>
    `;
  } else {
    tabBody = `
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">News &amp; Official Updates</h3>
        </div>
        ${[...state.news.map(x => ({ ...x, _col: 'News' })), ...state.updates.map(x => ({ ...x, _col: 'Updates' }))].map(item => `
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${item.pinned ? '[Pinned] ' : ''}${escHtml(formatTextCase(item.title || 'Item'))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${escHtml(item._col)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-post="${escHtml(item._col)}:${escHtml(item._docId)}">Edit</button>
              <button type="button" class="btnSecondary btnSm" data-admin-pin="${escHtml(item._col)}:${escHtml(item._docId)}:${item.pinned ? '0' : '1'}">${item.pinned ? 'Unpin' : 'Pin'}</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${escHtml(item._col)}:${escHtml(item._docId)}">Delete</button>
            </div>
          </div>
        `).join('') || '<p class="sectionSub">No news or updates yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addNews">+ News</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addUpdate">+ Update</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Team Honours (${state.honours.length})</h3>
        </div>
        ${state.honours.length ? state.honours.map(h => {
          const imgSrc = h.image || currentLogo();
          const isCrestImg = !h.image || imgSrc === currentLogo() || imgSrc === CLUB_INFO.logoPath || /rdm-logo/i.test(imgSrc);
          return `
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${escHtml(imgSrc)}" alt="${escHtml(h.title || 'Honour')}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:${isCrestImg ? '0' : '50%'};object-fit:${isCrestImg ? 'contain' : 'cover'};background:${isCrestImg ? 'transparent' : 'var(--bg-subtle)'};border:${isCrestImg ? '0' : '1.5px solid var(--border-strong)'};padding:0;overflow:${isCrestImg ? 'visible' : 'hidden'};flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${escHtml(h.year || '')} · ${escHtml(formatTextCase(h.title || 'Honour'))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${escHtml(formatTextCase(h.sub || ''))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-honour="${escHtml(h._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Honours:${escHtml(h._docId)}">Delete</button>
            </div>
          </div>`;
        }).join('') : '<p class="sectionSub">No honours yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Gallery Photos (${state.gallery.length})</h3>
        </div>
        ${state.gallery.length ? state.gallery.map(g => `
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${escHtml(g.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${escHtml(formatTextCase(g.caption || 'Memory'))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${escHtml(formatTextCase(g.album || 'MEMORIES'))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-gallery="${escHtml(g._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Gallery:${escHtml(g._docId)}">Delete</button>
            </div>
          </div>
        `).join('') : '<p class="sectionSub">No gallery photos yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addGallery">+ Photo</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Social Channels</h3>
        </div>
        ${state.socials.map(s => `
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${escHtml(formatTextCase(s.displayName || s.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${escHtml(s.url || 'No link set')}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-social="${escHtml(s._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Socials:${escHtml(s._docId)}">Delete</button>
            </div>
          </div>
        `).join('')}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addSocial">+ Social</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <h3 class="sectionTitle is-sub">App &amp; APK Update Settings</h3>
            <p class="sectionSub">Latest APK: v${escHtml(currentAppVersion())} (Code ${escHtml(String(state.appVersionCode || APP_BUILD_INFO.versionCode))})</p>
          </div>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
      </div>
    `;
  }

  return `
    ${renderTopBar({
      title: 'Admin Console',
      showBack: true,
      showPublicNav: false,
      rightActionHtml: `<button type="button" class="topActionBtn" id="btnLogout">Logout</button>`
    })}

    <div class="tabContent fullPageContent">
      <div class="filterRow adminTabsRow">
        ${[
          ['overview', 'Overview'],
          ['squad', 'Squad & Stats'],
          ['matches', 'Matches & XI'],
          ['content', 'Content & Media']
        ].map(([k, label]) => `<button type="button" class="segTab ${ui.adminTab === k ? 'active' : ''}" data-admin-tab="${k}">${label}</button>`).join('')}
      </div>
      ${tabBody}
    </div>
    ${renderPortalSingleFooter('admin')}
  `;
}

function renderPublicScreen() {
  let content = '';
  if (ui.publicTab === 'home') content = renderHomeTab();
  else if (ui.publicTab === 'squad') content = renderSquadTab();
  else if (ui.publicTab === 'matches') content = renderMatchesTab();
  else if (ui.publicTab === 'records') content = renderRecordsTab();
  else if (ui.publicTab === 'gallery') content = renderGalleryTab();
  else content = renderPlayingXiTab();

  return `
    ${renderTopBar({ title: 'RDM Official', showBack: false, showPublicNav: true })}
    <div class="tabContent">${content}</div>
    ${renderWebFooter()}
    ${renderPublicBottomNav()}
  `;
}

/* ==================== RENDER & EVENT BINDINGS ==================== */

function buildOfflineSyncBannerElement() {
  const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
  const pending = getPendingSyncCount();
  if (!offline && pending <= 0) return null;

  const bar = document.createElement('div');
  bar.className = `offlineSyncBar${offline ? ' is-offline' : ''}`;
  const label = offline
    ? (pending > 0 ? `Offline Mode · ${pending} pending change${pending === 1 ? '' : 's'} queued` : 'Offline Mode · Using cached team records')
    : `Pending Cloud Sync (${pending})`;
  const actionBtn = offline
    ? `<button type="button" class="btnSecondary btnSm" id="btnApkOfflineRetry">Retry</button>`
    : (pending > 0 ? `<button type="button" class="btnSecondary btnSm" id="btnApkOfflineSyncNow">Sync Now</button>` : '');
  bar.innerHTML = `<span>${escHtml(label)}</span>${actionBtn}`;
  const retryBtn = bar.querySelector('#btnApkOfflineRetry');
  retryBtn?.addEventListener('click', async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      showToast('Still offline — check internet and retry');
      return;
    }
    retryBtn.disabled = true;
    retryBtn.textContent = 'Checking…';
    const res = await flushPendingSyncQueue();
    showToast(res.remaining === 0 ? 'Back online — data synced' : `${res.remaining} update${res.remaining === 1 ? '' : 's'} still queued`);
    renderApp();
  });
  const syncBtn = bar.querySelector('#btnApkOfflineSyncNow');
  syncBtn?.addEventListener('click', async () => {
    syncBtn.disabled = true;
    syncBtn.textContent = 'Syncing…';
    const res = await flushPendingSyncQueue();
    if (res.remaining === 0) {
      showToast(res.synced > 0 ? `Synced ${res.synced} queued update${res.synced === 1 ? '' : 's'}` : 'All data up to date');
    } else {
      showToast(`${res.remaining} update${res.remaining === 1 ? '' : 's'} still waiting`);
    }
    renderApp();
  });
  return bar;
}

function renderApp() {
  const root = document.getElementById('appViewport');
  if (!root) return;

  let html = '';
  if (ui.screen === 'playerDetail') html = renderPlayerDetailPage();
  else if (ui.screen === 'subpage') html = renderTeamSubpage();
  else if (ui.screen === 'playerPortal') html = renderPlayerPortalScreen();
  else if (ui.screen === 'playerAuth') html = renderPlayerAuthScreen();
  else if (ui.screen === 'portalAuth') html = renderAdminPortalAuthScreen();
  else if (ui.screen === 'admin') html = renderAdminDashboard();
  else html = renderPublicScreen();

  root.innerHTML = html + renderSideDrawer();
  const contentHost = root.querySelector('.tabContent');
  if (contentHost) {
    const syncBanner = buildOfflineSyncBannerElement();
    if (syncBanner) contentHost.prepend(syncBanner);
  }
  bindScreenEvents();
  bindApkAppleSuite({
    root,
    navigateTo,
    openPlayerDetail: id => navigateTo({ screen: 'playerDetail', detailPlayerId: id }),
    closeDrawer: () => setDrawerOpen(false)
  });
  enhanceSelects(root);
  if (ui.screen === 'public' && ui.publicTab === 'matches' && ui.matchesSubTab === 'fixtures') {
    const trendWrap = document.getElementById('androidMatchTrendWrap');
    if (trendWrap) {
      renderMatchTrendD3(trendWrap, computeMatchSummaryStats(state.matches));
    }
  }
}

function bindScreenEvents() {
  const q = id => document.getElementById(id);

  q('btnStepBack')?.addEventListener('click', () => {
    if (!stepBackOne()) navigateTo({ screen: 'public', publicTab: 'home' });
  });

  q('btnOpenDrawer')?.addEventListener('click', () => {
    setDrawerOpen(true);
  });

  const drawerOverlay = q('drawerOverlay');
  const drawerPanel = q('drawerPanel');
  drawerOverlay?.addEventListener('click', e => {
    if (e.target.id === 'drawerOverlay') setDrawerOpen(false);
  });

  if (drawerOverlay && drawerPanel) {
    let startX = 0;
    let deltaX = 0;
    let tracking = false;
    drawerPanel.addEventListener('touchstart', e => {
      if (!ui.drawerOpen || e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      deltaX = 0;
      tracking = true;
      drawerOverlay.classList.add('dragging');
    }, { passive: true });
    drawerPanel.addEventListener('touchmove', e => {
      if (!tracking || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      deltaX = Math.min(0, dx);
      drawerPanel.style.transform = `translateX(${deltaX}px)`;
    }, { passive: true });
    const finishSwipe = () => {
      if (!tracking) return;
      tracking = false;
      drawerOverlay.classList.remove('dragging');
      drawerPanel.style.transform = '';
      if (deltaX <= -68) setDrawerOpen(false);
    };
    drawerPanel.addEventListener('touchend', finishSwipe, { passive: true });
    drawerPanel.addEventListener('touchcancel', finishSwipe, { passive: true });
  }

  const openAlertsSheet = async () => {
    const perms = await getAllAppPermissions();
    openPermissionsSheet({
      perms,
      alerts: getAlertsHistory(),
      isNative: isNativeAndroid(),
      onAllowAll: async () => {
        markPermissionPromptSeen();
        const updated = await requestAllAppPermissions();
        await syncNativeNotificationBaseline();
        return updated;
      },
      onOpenAppSettings: () => openAppNotificationSettings(),
      onOpenInstallSettings: () => openApkInstallPermissionSettings(),
      onMarkAllRead: () => {
        markAllAlertsRead();
        refreshAlertButtonDot();
      },
      onClearAlerts: () => {
        clearAlertsHistory();
        refreshAlertButtonDot();
      },
      onOpenAlertTarget: target => navigateTo(target)
    });
  };

  q('btnOpenAlerts')?.addEventListener('click', () => {
    openAlertsSheet();
  });

  q('btnPickTheme')?.addEventListener('click', () => {
    cycleAppTheme();
  });
  document.querySelectorAll('[data-pick-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
      cycleAppTheme();
    });
  });
  q('btnDrawerTheme')?.addEventListener('click', () => {
    cycleAppTheme();
  });
  document.querySelectorAll('[data-apk-drawer-util]').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.apkDrawerUtil;
      setDrawerOpen(false);
      if (act === 'compare') {
        openPlayerComparisonSheet('');
      } else if (act === 'search') {
        q('btnOpenSpotlight')?.click();
      } else if (act === 'alerts') {
        openAlertsSheet();
      } else if (act === 'whatsapp') {
        const msg = 'Hello Captain! Contacting Rehan Dominators Mahuawan (RDM) for match info.';
        openExternalUrl(`https://wa.me/918521254605?text=${encodeURIComponent(msg)}`);
      } else if (act === 'maps') {
        openExternalUrl('https://www.google.com/maps/search/?api=1&query=Mahuawan+Gopalganj+Bihar');
      } else if (act === 'share') {
        const shareUrl = 'https://ais-pre-yirxdcilhepzr5k6i6vzvs-464038283299.asia-southeast1.run.app/';
        if (navigator.share) {
          navigator.share({ title: 'Rehan Dominators Mahuawan (RDM)', text: 'Official cricket team app & website for RDM Mahuawan', url: shareUrl }).catch(() => {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(() => showToast('Team link copied')).catch(() => showToast('Share link unavailable'));
        } else {
          showToast('Share link unavailable');
        }
      }
    });
  });
  document.querySelectorAll('[data-quick-theme]').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.quickTheme));
  });

  q('btnBrandHome')?.addEventListener('click', () => {
    navigateTo({ screen: 'public', publicTab: 'home' });
  });

  q('btnPortalPublicView')?.addEventListener('click', () => {
    navigateTo({ screen: 'public', publicTab: 'home' });
  });
  document.querySelectorAll('[data-portal-public]').forEach(btn => {
    btn.addEventListener('click', () => {
      navigateTo({ screen: 'public', publicTab: 'home' });
    });
  });

  const openPlayerPortalFlow = (preferredPlayerId = null) => {
    setDrawerOpen(false);
    const activePlayerId = getVerifiedPlayerId();
    if (preferredPlayerId) {
      if (isVerifiedPlayer(preferredPlayerId)) {
        ui.portalMode = 'player';
        ui.portalPlayerId = preferredPlayerId;
        navigateTo({ screen: 'playerPortal' });
        return;
      }
      ui.playerLoginError = '';
      ui.playerAuthSelectedId = preferredPlayerId;
      navigateTo({ screen: 'playerAuth', playerAuthSelectedId: preferredPlayerId });
      return;
    }
    if (activePlayerId && isVerifiedPlayer(activePlayerId)) {
      ui.portalMode = 'player';
      ui.portalPlayerId = activePlayerId;
      navigateTo({ screen: 'playerPortal' });
      return;
    }
    ui.playerLoginError = '';
    ui.playerAuthSelectedId = ui.playerAuthSelectedId || state.players[0]?.id || 'RDM001';
    navigateTo({ screen: 'playerAuth', playerAuthSelectedId: ui.playerAuthSelectedId });
  };

  q('btnOpenPlayerPortal')?.addEventListener('click', () => openPlayerPortalFlow());
  q('btnFooterPlayerPortal')?.addEventListener('click', () => openPlayerPortalFlow());
  q('btnDetailPlayerPortal')?.addEventListener('click', () => {
    const pid = q('btnDetailPlayerPortal')?.dataset.detailLoginPlayer || ui.detailPlayerId;
    openPlayerPortalFlow(pid);
  });

  const openAdminConsoleFromApp = () => {
    setDrawerOpen(false);
    navigateTo({ screen: isVerifiedAdmin() ? 'admin' : 'portalAuth', adminTab: 'overview' });
  };
  q('btnOpenAdminPortal')?.addEventListener('click', openAdminConsoleFromApp);
  q('btnFooterAdminPortal')?.addEventListener('click', openAdminConsoleFromApp);

  q('btnDownloadLatestApk')?.addEventListener('click', () => {
    const upd = evaluateAvailableUpdate();
    if (isNativeAndroid()) {
      openNativeUpdateFlow(upd);
      return;
    }
    downloadApkFile(upd.apkUrl || currentApkUrl());
    showToast(`Downloading RDM Official APK v${upd.latestVersion}...`);
  });

  q('btnCheckAppUpdate')?.addEventListener('click', async () => {
    showToast('Checking for latest update...');
    const res = await runAutomaticAppUpdates();
    renderApp();
    if (res?.otaResult?.updated) {
      showToast(`App updated silently to OTA v${res.otaResult.otaVersion || ''}`);
      return;
    }
    await maybeShowAppUpdatePopup(true);
  });

  q('btnRetrySync')?.addEventListener('click', async () => {
    await loadClubData();
    renderApp();
  });
  q('btnInstallWebApp')?.addEventListener('click', async () => {
    const installed = await triggerWebPwaInstall();
    if (installed) {
      renderApp();
      showToast('App installed');
    }
  });

  const handlePlayerLogoutConfirm = () => {
    openConfirmSheet({
      title: 'Confirm Player Sign Out',
      message: 'Lock and sign out of your Player Profile on this device?',
      confirmLabel: 'Sign Out',
      danger: true,
      onConfirm: async () => {
        await logoutPlayerAccount();
        ui.drawerOpen = false;
        ui.portalMode = 'public';
        ui.portalPlayerId = null;
        if (ui.screen === 'playerPortal') {
          navigateTo({ screen: 'playerAuth' }, { replace: true });
        } else {
          renderApp();
        }
        showToast('Player profile locked');
      }
    });
  };
  q('btnPlayerLogout')?.addEventListener('click', handlePlayerLogoutConfirm);

  q('btnLogout')?.addEventListener('click', () => {
    openConfirmSheet({
      title: 'Confirm Sign Out',
      message: 'Sign out of Admin Cloud Sync on this device?',
      confirmLabel: 'Sign Out',
      danger: true,
      onConfirm: async () => {
        const wasAdminMode = ui.portalMode === 'admin';
        await logoutAccount();
        ui.drawerOpen = false;
        ui.portalMode = 'public';
        ui.portalPlayerId = null;
        if (wasAdminMode) navigateTo({ screen: 'portalAuth' }, { replace: true });
        else if (ui.screen === 'admin') navigateTo({ screen: 'public', publicTab: 'home' }, { replace: true });
        else renderApp();
        showToast('Signed out');
      }
    });
  });

  q('btnTogglePw')?.addEventListener('click', () => {
    const pw = q('loginPassword');
    const btn = q('btnTogglePw');
    if (!pw || !btn) return;
    const hidden = pw.type === 'password';
    pw.type = hidden ? 'text' : 'password';
    btn.textContent = hidden ? 'Hide' : 'Show';
  });

  q('rdmPortalAuthForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const password = q('loginPassword')?.value || '';
    ui.loginBusy = true;
    ui.loginError = '';
    renderApp();

    try {
      const res = await loginAdminWithPassword(password);
      ui.loginBusy = false;
      showToast(res.cloudSynced ? 'Admin Panel unlocked (Cloud Sync Live)' : 'Admin Panel unlocked');
      navigateTo({ screen: 'admin', adminTab: 'overview' }, { replace: true });
    } catch (err) {
      ui.loginBusy = false;
      const code = String(err?.code || err?.message || '');
      if (code === 'INVALID_ADMIN_PASSWORD' || code === 'PASSWORD_REQUIRED') {
        ui.loginError = 'Incorrect Admin password. Please enter the correct password.';
      } else {
        ui.loginError = 'Unable to unlock Admin Panel. Please try again.';
      }
      renderApp();
    }
  });

  document.querySelectorAll('[data-player-auth-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.playerAuthTab = btn.dataset.playerAuthTab === 'firebase' ? 'firebase' : 'password';
      ui.playerLoginError = '';
      renderApp();
    });
  });

  q('playerLoginSelect')?.addEventListener('change', e => {
    const nextId = String(e.target.value || 'RDM001').toUpperCase();
    ui.playerAuthSelectedId = nextId;
    ui.playerLoginError = '';
    const p = state.players.find(x => x.id === nextId);
    if (p) {
      const av = avatarAttrs(p.image);
      const avatarEl = q('playerLoginAvatar');
      if (avatarEl) {
        avatarEl.src = av.src;
        avatarEl.className = av.cls;
        avatarEl.alt = p.name;
      }
      const metaEl = q('playerLoginMeta');
      if (metaEl) metaEl.textContent = `${PLAYER_CODES[p.id] || p.id} · ${p.id}`;
      const titleEl = q('playerLoginTitle');
      if (titleEl) titleEl.textContent = formatTextCase(p.name);
      const roleEl = q('playerLoginRole');
      if (roleEl) roleEl.textContent = formatTextCase(p.role);
    }
  });

  q('btnTogglePlayerPw')?.addEventListener('click', () => {
    const pw = q('playerLoginPassword');
    const btn = q('btnTogglePlayerPw');
    if (!pw || !btn) return;
    const hidden = pw.type === 'password';
    pw.type = hidden ? 'text' : 'password';
    btn.textContent = hidden ? 'Hide' : 'Show';
  });

  q('btnTogglePlayerFbPw')?.addEventListener('click', () => {
    const pw = q('playerFbPassword');
    const btn = q('btnTogglePlayerFbPw');
    if (!pw || !btn) return;
    const hidden = pw.type === 'password';
    pw.type = hidden ? 'text' : 'password';
    btn.textContent = hidden ? 'Hide' : 'Show';
  });

  q('btnPlayerForgotPw')?.addEventListener('click', () => {
    const prefill = q('playerFbEmail')?.value?.trim() || '';
    openFormSheet({
      title: 'Reset Player Password',
      subtitle: 'Enter your assigned Firebase email to receive a password reset link.',
      fields: [{ name: 'email', label: 'Assigned Email', type: 'email', value: prefill, required: true }],
      submitLabel: 'Send Reset Link',
      onSubmit: async d => {
        await sendResetPasswordEmail(d.email);
        showToast('Password reset email sent');
      }
    });
  });

  q('rdmPlayerPasswordForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const playerId = q('playerLoginSelect')?.value || ui.playerAuthSelectedId || 'RDM001';
    const password = q('playerLoginPassword')?.value || '';
    ui.playerAuthSelectedId = playerId;
    ui.playerLoginBusy = true;
    ui.playerLoginError = '';
    renderApp();

    try {
      const res = await loginPlayerWithPassword(playerId, password);
      ui.playerLoginBusy = false;
      ui.portalMode = 'player';
      ui.portalPlayerId = res.playerId;
      const p = state.players.find(x => x.id === res.playerId);
      showToast(`${formatTextCase(p?.name || res.playerId)} profile unlocked`);
      navigateTo({ screen: 'playerPortal' }, { replace: true });
    } catch (err) {
      ui.playerLoginBusy = false;
      const code = String(err?.code || err?.message || '');
      if (code === 'INVALID_PLAYER_PASSWORD' || code === 'PASSWORD_REQUIRED') {
        const p = state.players.find(x => x.id === playerId);
        ui.playerLoginError = `Incorrect password for ${formatTextCase(p?.name || playerId)}. Please try again.`;
      } else {
        ui.playerLoginError = 'Unable to unlock player profile. Please try again.';
      }
      renderApp();
    }
  });

  q('rdmPlayerFirebaseForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const email = q('playerFbEmail')?.value?.trim() || '';
    const password = q('playerFbPassword')?.value || '';
    ui.playerLoginBusy = true;
    ui.playerLoginError = '';
    renderApp();

    try {
      const res = await loginPlayerWithFirebase(email, password);
      ui.playerLoginBusy = false;
      ui.portalMode = 'player';
      ui.portalPlayerId = res.playerId;
      const p = state.players.find(x => x.id === res.playerId);
      showToast(`Signed in as ${formatTextCase(p?.name || res.playerId)}`);
      navigateTo({ screen: 'playerPortal' }, { replace: true });
    } catch (err) {
      ui.playerLoginBusy = false;
      const msg = String(err?.message || err?.code || '');
      if (/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(msg)) {
        ui.playerLoginError = 'Invalid email or password. Please check your credentials.';
      } else {
        ui.playerLoginError = msg || 'Unable to sign in with Firebase account.';
      }
      renderApp();
    }
  });

  bindPlayerPortalEvents();

  document.querySelectorAll('[data-public-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      navigateTo({ screen: 'public', publicTab: btn.dataset.publicTab });
    });
  });

  document.querySelectorAll('[data-open-subpage]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.openSubpage;
      const matchViews = { xi: 'xi', lineup: 'xi', tournaments: 'tournaments', points: 'points', h2h: 'h2h', breakdowns: 'h2h', bestmatch: 'bestmatch', commentary: 'commentary', calendar: 'calendar', availability: 'availability' };
      const recordViews = { leaderboards: 'leaderboards', squadstats: 'squadstats', mvp: 'mvp', compare: 'compare', playerrecords: 'playerrecords', teamrecords: 'teamrecords', records: 'teamrecords', partnerships: 'partnerships' };
      if (target === 'alerts') {
        setDrawerOpen(false);
        openAlertsSheet();
        return;
      }
      if (matchViews[target]) {
        ui.matchesView = matchViews[target];
        navigateTo({ screen: 'public', publicTab: 'matches' });
        return;
      }
      if (recordViews[target]) {
        ui.recordsView = recordViews[target];
        navigateTo({ screen: 'public', publicTab: 'records' });
        return;
      }
      navigateTo({ screen: 'subpage', morePage: target });
    });
  });

  document.querySelectorAll('[data-apk-matches-view]').forEach(sel => {
    sel.addEventListener('change', () => {
      ui.matchesView = String(sel.value || 'fixtures');
      renderApp();
    });
  });

  document.querySelectorAll('[data-apk-records-view]').forEach(sel => {
    sel.addEventListener('change', () => {
      ui.recordsView = String(sel.value || 'leaderboards');
      renderApp();
    });
  });

  document.querySelectorAll('[data-apk-season-select]').forEach(sel => {
    sel.addEventListener('change', () => {
      ui.recordsSeason = String(sel.value || 'ALL').toUpperCase();
      renderApp();
    });
  });

  document.querySelectorAll('[data-open-player]').forEach(el => {
    el.addEventListener('click', () => {
      if (el.dataset.openPlayer) {
        navigateTo({ screen: 'playerDetail', detailPlayerId: el.dataset.openPlayer });
      }
    });
    if (el.tagName !== 'BUTTON') {
      el.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ' ') && el.dataset.openPlayer) {
          e.preventDefault();
          navigateTo({ screen: 'playerDetail', detailPlayerId: el.dataset.openPlayer });
        }
      });
    }
  });

  document.querySelectorAll('[data-compare-players]').forEach(btn => {
    btn.addEventListener('click', () => {
      openPlayerComparisonSheet(btn.dataset.comparePlayers || '');
    });
  });

  document.querySelectorAll('[data-open-live-scorecard]').forEach(btn => {
    btn.addEventListener('click', () => {
      openLiveScorecardSheet(btn.dataset.openLiveScorecard);
    });
  });

  document.querySelectorAll('[data-open-live-scorer]').forEach(btn => {
    btn.addEventListener('click', () => {
      openLiveScorerSheet(btn.dataset.openLiveScorer || '');
    });
  });

  document.querySelectorAll('[data-match-poster]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const m = state.matches.find(x => x._docId === btn.dataset.matchPoster);
      if (!m) return;
      try {
        await downloadMatchPosterCard({
          match: m,
          liveState: parseLiveMatchState(m),
          brandLogo: currentLogo()
        });
      } catch (_) {
        showToast('Unable to export match poster');
      }
    });
  });

  bindApkSuiteEvents({ state, logoPath: currentLogo(), showToast, rerender: renderApp });

  q('btnDownloadDetailCard')?.addEventListener('click', () => {
    const p = state.players.find(x => x.id === ui.detailPlayerId);
    if (!p) return;
    try {
      downloadAppleWalletPlayerCard(p.id);
    } catch (_) {
      showToast('Unable to export profile card');
    }
  });

  const searchEl = q('squadSearchInput');
  if (searchEl) {
    searchEl.addEventListener('input', e => {
      const pos = e.target.selectionStart;
      ui.squadQuery = e.target.value;
      renderApp();
      const restored = document.getElementById('squadSearchInput');
      if (restored) {
        restored.focus();
        try { restored.setSelectionRange(pos, pos); } catch (_) {}
      }
    });
  }
  document.querySelectorAll('[data-squad-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.squadFilter = btn.dataset.squadFilter;
      renderApp();
    });
  });
  document.querySelectorAll('[data-apk-squad-select]').forEach(sel => {
    sel.addEventListener('change', () => {
      ui.squadFilter = sel.value || 'ALL';
      renderApp();
    });
  });
  document.querySelectorAll('[data-apk-role]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.squadFilter = btn.dataset.apkRole || 'ALL';
      ui.publicTab = 'squad';
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-matches-sub]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.matchesSubTab = btn.dataset.matchesSub;
      renderApp();
    });
  });
  document.querySelectorAll('[data-matches-status-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.matchesStatusFilter = btn.dataset.matchesStatusFilter || 'ALL';
      renderApp();
    });
  });
  document.querySelectorAll('[data-gallery-album]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.galleryAlbum = btn.dataset.galleryAlbum;
      renderApp();
    });
  });
  document.querySelectorAll('[data-apk-gallery-select]').forEach(sel => {
    sel.addEventListener('change', () => {
      ui.galleryAlbum = sel.value || 'ALL';
      renderApp();
    });
  });
  document.querySelectorAll('[data-zoom-gallery]').forEach(btn => {
    btn.addEventListener('click', () => {
      const albumsItems = state.gallery.filter(g => {
        const alb = String(g.album || 'MEMORIES').toUpperCase();
        return ui.galleryAlbum === 'ALL' ? !['MATCHES', 'TROPHIES'].includes(alb) : alb === ui.galleryAlbum;
      });
      const item = albumsItems[Number(btn.dataset.zoomGallery)];
      if (item?.image) openLightbox(item.image, formatTextCase(item.caption || 'RDM Gallery'));
    });
  });
  document.querySelectorAll('[data-zoom-src]').forEach(img => {
    img.addEventListener('click', () => openLightbox(img.dataset.zoomSrc, img.dataset.zoomCap || ''));
  });
  document.querySelectorAll('[data-ext-url]').forEach(btn => {
    btn.addEventListener('click', () => openExternalUrl(btn.dataset.extUrl));
  });

  bindAdminDashboardEvents();
}

function openPlayerPortalAuthPrompt(player) {
  openFormSheet({
    title: `Connect Sync · ${formatTextCase(player.name)}`,
    subtitle: 'Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.',
    fields: [
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Password', type: 'password', required: true }
    ],
    submitLabel: 'Connect Sync',
    onSubmit: async d => {
      const res = await loginWithEmailPassword(d.email, d.password);
      if (res.role !== 'admin' && res.playerId !== player.id) {
        await logoutPlayerAccount();
        throw new Error(`This account belongs to ${res.playerId || 'another user'}, not ${player.id}`);
      }
      renderApp();
      showToast('Cloud sync connected');
    }
  });
}

function bindPlayerPortalEvents() {
  const targetId = ui.portalPlayerId || getVerifiedPlayerId();
  if (!PORTAL_ENABLED || ui.screen !== 'playerPortal' || !targetId) return;
  if (!isVerifiedPlayer(targetId)) return;
  const player = state.players.find(p => p.id === targetId);
  if (!player) return;

  const q = id => document.getElementById(id);
  const ensureCloudSync = () => {
    if (canEditPlayerPortal(player.id)) return true;
    openPlayerPortalAuthPrompt(player);
    return false;
  };
  const openPinManage = mode => {
    openManagePlayerPinSheet({
      player,
      mode,
      cloudSyncDefault: isCloudSyncPinEnabled(player.id),
      verifyPassword: verifyPlayerCurrentPassword,
      onSavePinCloud: savePlayerCloudPinHash,
      onChanged: () => renderApp()
    });
  };
  const requireEditPin = actionFn => {
    if (!needsPlayerEditPin(player.id)) return actionFn();
    openPlayerPinPromptSheet({
      player,
      biometricAvailable: ui.biometricAvailable,
      onBiometricUnlock: async () => {
        await promptBiometricUnlock({
          title: 'Unlock Profile Editing',
          subtitle: `${formatTextCase(player.name)} · Verify Biometrics`
        });
        unlockEditPinWithBiometrics(player.id);
        renderApp();
        return true;
      },
      onUnlocked: () => {
        renderApp();
        actionFn();
      },
      onOpenPasswordReset: () => openPinManage('reset')
    });
  };

  q('btnPlayerPortalVerify')?.addEventListener('click', () => openPlayerPortalAuthPrompt(player));
  q('btnPortalSetupPin')?.addEventListener('click', () => openPinManage('setup'));
  q('btnPortalChangePin')?.addEventListener('click', () => openPinManage('change'));
  q('btnPortalRemovePin')?.addEventListener('click', () => openPinManage('remove'));
  q('btnPortalTogglePinLock')?.addEventListener('click', () => {
    if (isPlayerEditPinUnlocked(player.id)) {
      lockPlayerEditPin(player.id);
      renderApp();
      showToast('Profile editing locked with 4-digit PIN');
    } else {
      requireEditPin(() => {});
    }
  });

  q('btnDownloadPortalCard')?.addEventListener('click', async () => {
    try {
      const stat = state.stats.find(s => s.playerId === player.id) || null;
      const pAvail = state.availability.find(a => a.playerId === player.id)?.status || '';
      const pNameUp = String(player.name || '').trim().toUpperCase();
      const potmCount = state.matches.filter(m => {
        const pm = String(m?.potm || '').trim().toUpperCase();
        return pm && (pm === player.id.toUpperCase() || (pNameUp && pm === pNameUp));
      }).length;
      await downloadPlayerProfileCard({
        player,
        stat,
        availability: pAvail,
        potmCount,
        brandLogo: currentLogo()
      });
    } catch (_) {
      showToast('Unable to export profile card');
    }
  });

  q('btnPortalPhoto')?.addEventListener('click', () => {
    if (!ensureCloudSync()) return;
    requireEditPin(() => {
      openAvatarCropper({
        onSaveDataUrl: async dataUrl => {
          try {
            await savePlayerPortalProfile(player.id, { image: dataUrl });
            renderApp();
            showToast('Profile photo updated live');
          } catch (err) {
            if (isPermissionDeniedError(err)) {
              openPlayerPortalAuthPrompt(player);
              return;
            }
            throw err;
          }
        }
      });
    });
  });

  q('btnPortalResetPhoto')?.addEventListener('click', () => {
    if (!ensureCloudSync()) return;
    requireEditPin(() => {
      const runReset = async () => {
        await savePlayerPortalProfile(player.id, { image: '' });
        renderApp();
        showToast('Photo reset to RDM logo');
      };
      openConfirmSheet({
        title: 'Use RDM Crest',
        message: 'Reset your profile photo to the official RDM logo?',
        confirmLabel: 'Reset Photo',
        onConfirm: runReset,
        onPermissionDenied: () => openPlayerPortalAuthPrompt(player)
      });
    });
  });

  q('btnPortalEditProfile')?.addEventListener('click', () => {
    if (!ensureCloudSync()) return;
    requireEditPin(() => {
      let lastPayload = null;
      openFormSheet({
        title: `Edit ${formatTextCase(player.name)}`,
        fields: [
          { name: 'jersey', label: 'Jersey Number', value: player.jersey || '' },
          { name: 'nick', label: 'Nickname', value: player.nick || '' },
          { name: 'bio', label: 'Bio', type: 'textarea', value: player.bio || '', placeholder: 'Write your cricket bio (spaces & Enter preserved)', rows: 4 }
        ],
        onSubmit: async d => {
          lastPayload = { jersey: d.jersey, nick: d.nick, bio: d.bio };
          await savePlayerPortalProfile(player.id, lastPayload);
          renderApp();
          showToast('Profile updated live');
        },
        onPermissionDenied: () => openPlayerPortalAuthPrompt(player)
      });
    });
  });

  q('btnPortalEditKitSize')?.addEventListener('click', () => {
    requireEditPin(() => {
      editOwnKitSize(player, () => renderApp());
    });
  });

  const setAvail = status => {
    if (!ensureCloudSync()) return;
    requireEditPin(async () => {
      try {
        await savePlayerAvailability(player.id, status);
        renderApp();
        showToast(`Availability: ${status}`);
      } catch (err) {
        if (isPermissionDeniedError(err)) {
          openPlayerPortalAuthPrompt(player);
          return;
        }
        showToast(err?.message || 'Failed to save availability');
      }
    });
  };
  q('btnPortalAvailYes')?.addEventListener('click', () => setAvail('AVAILABLE'));
  q('btnPortalAvailNo')?.addEventListener('click', () => setAvail('UNAVAILABLE'));

  q('btnPortalAddSocial')?.addEventListener('click', () => {
    if (!ensureCloudSync()) return;
    requireEditPin(() => {
      const existing = Array.isArray(player.socials) ? player.socials : [];
      if (existing.length >= 3) return showToast('Maximum 3 social links allowed');
      openFormSheet({
        title: 'Add Social Link',
        fields: [
          { name: 'name', label: 'Platform Name', placeholder: 'Instagram / YouTube', required: true },
          { name: 'url', label: 'Profile URL', placeholder: 'https://...', required: true }
        ],
        onSubmit: async d => {
          const clean = safeExternalUrl(d.url);
          if (!clean) throw new Error('Valid https:// link required');
          const nextSocials = [...existing, { name: d.name, url: clean }].slice(0, 3);
          await savePlayerPortalProfile(player.id, { socials: nextSocials });
          renderApp();
          showToast('Social link added live');
        },
        onPermissionDenied: () => openPlayerPortalAuthPrompt(player)
      });
    });
  });

  document.querySelectorAll('[data-portal-ext]').forEach(btn => {
    btn.addEventListener('click', () => openExternalUrl(btn.dataset.portalExt));
  });

  document.querySelectorAll('[data-portal-del-social]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!ensureCloudSync()) return;
      requireEditPin(() => {
        const idx = Number(btn.dataset.portalDelSocial);
        const existing = Array.isArray(player.socials) ? [...player.socials] : [];
        existing.splice(idx, 1);
        openConfirmSheet({
          title: 'Remove Social Link',
          message: 'Remove this social link from your profile?',
          confirmLabel: 'Remove',
          danger: true,
          onConfirm: async () => {
            await savePlayerPortalProfile(player.id, { socials: existing });
            renderApp();
            showToast('Social link removed');
          },
          onPermissionDenied: () => openPlayerPortalAuthPrompt(player)
        });
      });
    });
  });
}

function bindAdminDashboardEvents() {
  if (!isVerifiedAdmin()) return;

  document.querySelectorAll('[data-admin-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      navigateTo({ screen: 'admin', adminTab: btn.dataset.adminTab }, { replace: true });
    });
  });

  document.querySelectorAll('[data-admin-action]').forEach(btn => {
    btn.addEventListener('click', () => handleAdminCreateAction(btn.dataset.adminAction));
  });

  document.querySelectorAll('[data-admin-edit-player]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = state.players.find(x => x.id === btn.dataset.adminEditPlayer);
      if (!p) return;
      openAdminFormSheet({
        title: `Edit ${formatTextCase(p.name)}`,
        fields: [
          { name: 'name', label: 'Player Name', value: p.name, required: true },
          { name: 'role', label: 'Role', value: p.role, required: true },
          { name: 'detail', label: 'Playing Detail', type: 'textarea', value: p.detail, rows: 3 },
          { name: 'jersey', label: 'Jersey Number', value: p.jersey || '' },
          { name: 'nick', label: 'Nickname', value: p.nick || '' },
          { name: 'bio', label: 'Bio', type: 'textarea', value: p.bio || '', rows: 3 },
          { name: 'photo', label: 'Replace Photo (Optional)', type: 'file' }
        ],
        onSubmit: async d => {
          const payload = { ...d };
          if (d.photo) payload.image = await compressImageFile(d.photo, 700, 0.74);
          await adminUpdatePlayer(p.id, payload);
          renderApp();
          showToast('Player updated');
        }
      });
    });
  });

  document.querySelectorAll('[data-admin-remove-player]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.adminRemovePlayer;
      const p = state.players.find(x => x.id === id);
      const runRemove = async () => {
        await adminRemovePlayer(id);
        renderApp();
        showToast('Player removed');
      };
      openConfirmSheet({
        title: 'Remove Player',
        message: `Remove ${formatTextCase(p?.name || id)} (${id}) from the active RDM squad?`,
        confirmLabel: 'Remove',
        danger: true,
        onConfirm: runRemove,
        onPermissionDenied: () => openConnectCloudSyncSheet(runRemove)
      });
    });
  });

  document.getElementById('btnAdminConnectFirebase')?.addEventListener('click', () => {
    openConnectCloudSyncSheet();
  });

  document.querySelectorAll('[data-admin-edit-stats]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.adminEditStats;
      const p = state.players.find(x => x.id === id);
      const s = state.stats.find(x => x.playerId === id) || {};
      openAdminFormSheet({
        title: `Stats · ${formatTextCase(p?.name || id)}`,
        fields: [
          { name: 'matches', label: 'Matches', type: 'number', value: s.matches || 0 },
          { name: 'runs', label: 'Runs', type: 'number', value: s.runs || 0 },
          { name: 'ballsFaced', label: 'Balls Faced', type: 'number', value: s.ballsFaced || 0 },
          { name: 'highScore', label: 'High Score', type: 'number', value: s.highScore || 0 },
          { name: 'wickets', label: 'Wickets', type: 'number', value: s.wickets || 0 },
          { name: 'fours', label: 'Fours', type: 'number', value: s.fours || 0 },
          { name: 'sixes', label: 'Sixes', type: 'number', value: s.sixes || 0 },
          { name: 'fifties', label: '50s', type: 'number', value: s.fifties || 0 },
          { name: 'hundreds', label: '100s', type: 'number', value: s.hundreds || 0 },
          { name: 'runOuts', label: 'Run Outs', type: 'number', value: s.runOuts || 0 },
          { name: 'strikeRate', label: 'Strike Rate', type: 'number', value: s.strikeRate || 0 },
          { name: 'economy', label: 'Economy', type: 'number', value: s.economy || 0 },
          { name: 'bestBowling', label: 'Best Bowling', value: s.bestBowling || '' },
          { name: 'season', label: 'Season', value: s.season || '2027' }
        ],
        onSubmit: async d => {
          const n = v => Number(v || 0) || 0;
          await adminUpsertDoc('PlayerStats', id, {
            playerId: id,
            matches: n(d.matches),
            runs: n(d.runs),
            ballsFaced: n(d.ballsFaced),
            highScore: n(d.highScore),
            wickets: n(d.wickets),
            fours: n(d.fours),
            sixes: n(d.sixes),
            fifties: n(d.fifties),
            hundreds: n(d.hundreds),
            runOuts: n(d.runOuts),
            strikeRate: n(d.strikeRate),
            economy: n(d.economy),
            bestBowling: String(d.bestBowling || '').trim(),
            season: String(d.season || '2027').trim()
          });
          renderApp();
          showToast('Player stats saved');
        }
      });
    });
  });

  document.querySelectorAll('[data-admin-avail]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.adminAvail;
      const cur = state.availability.find(a => a.playerId === id)?.status || 'AVAILABLE';
      openAdminFormSheet({
        title: `Availability · ${id}`,
        fields: [{ name: 'status', label: 'Status', type: 'select', value: cur, options: ['AVAILABLE', 'UNAVAILABLE'] }],
        onSubmit: async d => {
          await savePlayerAvailability(id, d.status);
          renderApp();
          showToast('Availability saved');
        }
      });
    });
  });

  document.querySelectorAll('[data-admin-edit-match]').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = state.matches.find(x => x._docId === btn.dataset.adminEditMatch);
      if (m) handleAdminMatchModal(m);
    });
  });

  document.querySelectorAll('[data-admin-edit-lineup]').forEach(btn => {
    btn.addEventListener('click', () => {
      const l = state.lineups.find(x => x._docId === btn.dataset.adminEditLineup);
      if (l) openSmartLineupSheet(l);
    });
  });

  document.querySelectorAll('[data-admin-edit-item]').forEach(btn => {
    btn.addEventListener('click', () => {
      const raw = String(btn.dataset.adminEditItem || '');
      const sep = raw.indexOf(':');
      const col = sep > 0 ? raw.slice(0, sep) : '';
      const docId = sep > 0 ? raw.slice(sep + 1) : '';
      if (col === 'Tournaments') {
        const t = state.tournaments.find(x => x._docId === docId);
        if (!t) return;
        openAdminFormSheet({
          title: 'Edit Tournament',
          fields: [
            { name: 'name', label: 'Tournament Name', value: t.name || '', required: true },
            { name: 'season', label: 'Season / Year', value: t.season || '' },
            { name: 'status', label: 'Status', type: 'select', value: t.status || 'UPCOMING', options: ['UPCOMING', 'ONGOING', 'COMPLETED'] },
            { name: 'position', label: 'Final Position', value: t.position || '' },
            { name: 'venueName', label: 'Venue', value: t.venueName || t.venue || '' }
          ],
          onSubmit: async d => {
            await adminUpsertDoc('Tournaments', t._docId, {
              name: String(d.name || '').trim(),
              season: String(d.season || '').trim(),
              status: String(d.status || 'UPCOMING').trim(),
              position: String(d.position || '').trim(),
              venueName: String(d.venueName || '').trim(),
              venue: String(d.venueName || '').trim(),
              createdMs: t.createdMs || Date.now()
            });
            renderApp();
            showToast('Tournament updated');
          }
        });
      } else if (col === 'TeamRecords') {
        const r = state.records.find(x => x._docId === docId);
        if (!r) return;
        openAdminFormSheet({
          title: 'Edit Team Record',
          fields: [
            { name: 'title', label: 'Record Title', value: r.title || '', required: true },
            { name: 'value', label: 'Record Value', value: r.value || '', required: true },
            { name: 'player', label: 'Player Name (Optional)', value: r.player || '' },
            { name: 'season', label: 'Season / Year', value: r.season || '' }
          ],
          onSubmit: async d => {
            await adminUpsertDoc('TeamRecords', r._docId, {
              title: String(d.title || '').trim(),
              value: String(d.value || '').trim(),
              player: String(d.player || '').trim(),
              season: String(d.season || '').trim(),
              createdMs: r.createdMs || Date.now()
            });
            renderApp();
            showToast('Record updated');
          }
        });
      }
    });
  });

  document.querySelectorAll('[data-admin-edit-post]').forEach(btn => {
    btn.addEventListener('click', () => {
      const raw = String(btn.dataset.adminEditPost || '');
      const sep = raw.indexOf(':');
      const col = sep > 0 ? raw.slice(0, sep) : '';
      const docId = sep > 0 ? raw.slice(sep + 1) : '';
      if (col === 'News') {
        const n = state.news.find(x => x._docId === docId);
        if (!n) return;
        openAdminFormSheet({
          title: 'Edit Team News',
          fields: [
            { name: 'title', label: 'Title', value: n.title || '', required: true },
            { name: 'text', label: 'Announcement', type: 'textarea', value: n.text || '', rows: 5, required: true },
            { name: 'pinned', label: 'Pin announcement', type: 'checkbox', checked: Boolean(n.pinned) }
          ],
          onSubmit: async d => {
            await adminUpsertDoc('News', n._docId, { title: d.title, text: d.text, pinned: !!d.pinned, createdMs: n.createdMs || Date.now() });
            renderApp();
            showToast('News updated');
          }
        });
      } else if (col === 'Updates') {
        const u = state.updates.find(x => x._docId === docId);
        if (!u) return;
        openAdminFormSheet({
          title: 'Edit Official Update',
          fields: [
            { name: 'category', label: 'Category', type: 'select', value: u.category || 'WEBSITE', options: ['WEBSITE', 'SOCIAL MEDIA', 'PLATFORM', 'ACCOUNT', 'FEATURE', 'OTHER'] },
            { name: 'title', label: 'Title', value: u.title || '', required: true },
            { name: 'text', label: 'Description', type: 'textarea', value: u.text || '', rows: 5, required: true },
            { name: 'url', label: 'Optional Link', value: u.url || '', placeholder: 'https://...' },
            { name: 'pinned', label: 'Pin to Home', type: 'checkbox', checked: Boolean(u.pinned) }
          ],
          onSubmit: async d => {
            await adminUpsertDoc('Updates', u._docId, {
              category: d.category,
              title: d.title,
              text: d.text,
              url: d.url,
              pinned: !!d.pinned,
              date: u.date || new Date().toISOString().slice(0, 10),
              createdMs: u.createdMs || Date.now()
            });
            renderApp();
            showToast('Update saved');
          }
        });
      }
    });
  });

  document.querySelectorAll('[data-admin-edit-honour]').forEach(btn => {
    btn.addEventListener('click', () => {
      const h = state.honours.find(x => x._docId === btn.dataset.adminEditHonour);
      if (!h) return;
      openAdminFormSheet({
        title: 'Edit Team Honour',
        fields: [
          { name: 'year', label: 'Year', value: h.year || '', required: true },
          { name: 'title', label: 'Result (e.g. Winner)', value: h.title || '', required: true },
          { name: 'sub', label: 'Tournament Name', value: h.sub || '', required: true },
          { name: 'photo', label: 'Trophy / Honour Photo (Optional)', type: 'file' }
        ],
        onSubmit: async d => {
          const image = d.photo ? await compressImageFile(d.photo, 900, 0.78) : (h.image || CLUB_INFO.logoPath);
          await adminUpsertDoc('Honours', h._docId, {
            year: String(d.year || '').trim(),
            title: String(d.title || '').trim(),
            sub: String(d.sub || '').trim(),
            image,
            order: h.order || 99
          });
          renderApp();
          showToast('Honour updated');
        }
      });
    });
  });

  document.querySelectorAll('[data-admin-edit-gallery]').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = state.gallery.find(x => x._docId === btn.dataset.adminEditGallery);
      if (!g) return;
      openAdminFormSheet({
        title: 'Edit Gallery Photo',
        fields: [
          { name: 'caption', label: 'Caption', value: g.caption || 'RDM Memory' },
          { name: 'album', label: 'Album', type: 'select', value: String(g.album || 'MEMORIES').toUpperCase(), options: ['TEAM PHOTOS', 'MEMORIES', 'UPDATES'] },
          { name: 'photo', label: 'Replace Image (Optional)', type: 'file' }
        ],
        onSubmit: async d => {
          const image = d.photo ? await compressImageFile(d.photo, 960, 0.72) : g.image;
          await adminUpsertDoc('Gallery', g._docId, {
            image,
            caption: d.caption,
            album: d.album,
            createdMs: g.createdMs || Date.now()
          });
          renderApp();
          showToast('Gallery photo updated');
        }
      });
    });
  });

  document.querySelectorAll('[data-admin-edit-social]').forEach(btn => {
    btn.addEventListener('click', () => {
      const s = state.socials.find(x => x._docId === btn.dataset.adminEditSocial);
      if (!s) return;
      openAdminFormSheet({
        title: 'Edit Social Channel',
        fields: [
          { name: 'name', label: 'Platform', value: s.name || '', required: true },
          { name: 'displayName', label: 'Display Title', value: s.displayName || s.name || '' },
          { name: 'url', label: 'URL', value: s.url || '', placeholder: 'https://...' }
        ],
        onSubmit: async d => {
          await adminUpsertDoc('Socials', s._docId, {
            name: d.name.toUpperCase(),
            displayName: d.displayName || d.name,
            url: d.url,
            icon: s.icon === '↗' ? '' : (s.icon || ''),
            order: s.order || 9
          });
          renderApp();
          showToast('Social updated');
        }
      });
    });
  });

  document.querySelectorAll('[data-admin-pin]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const parts = String(btn.dataset.adminPin || '').split(':');
      const col = parts[0] || '';
      const id = parts[1] || '';
      const pinFlag = parts[2] || '0';
      if (!col || !id) return;
      const runPin = async () => {
        await adminSetPinned(col, id, pinFlag === '1');
        renderApp();
        showToast(pinFlag === '1' ? 'Pinned to Home' : 'Unpinned');
      };
      try {
        await runPin();
      } catch (err) {
        if (isPermissionDeniedError(err)) {
          openConnectCloudSyncSheet(runPin);
          return;
        }
        showToast(err?.message || 'Pin update failed');
      }
    });
  });

  document.querySelectorAll('[data-admin-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      const raw = String(btn.dataset.adminDel || '');
      const sep = raw.indexOf(':');
      const col = sep > 0 ? raw.slice(0, sep) : '';
      const docId = sep > 0 ? raw.slice(sep + 1) : '';
      if (!col || !docId) {
        showToast('Invalid record identifier');
        return;
      }
      const runDelete = async () => {
        await adminDeleteDoc(col, docId);
        renderApp();
        showToast('Deleted');
      };
      openConfirmSheet({
        title: 'Delete Record',
        message: 'Permanently delete this record from Firestore?',
        confirmLabel: 'Delete',
        danger: true,
        onConfirm: runDelete,
        onPermissionDenied: () => openConnectCloudSyncSheet(runDelete)
      });
    });
  });
}

function openConnectCloudSyncSheet(onConnected) {
  openFormSheet({
    title: 'Connect Firebase Cloud Sync',
    subtitle: 'Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.',
    fields: [
      { name: 'email', label: 'Firebase Admin Email', type: 'email', value: 'rehanalam7124517@gmail.com', required: true },
      { name: 'password', label: 'Firebase Password', type: 'password', required: true }
    ],
    submitLabel: 'Connect & Retry',
    onSubmit: async d => {
      await connectAdminCloudSync(d.email, d.password);
      if (typeof onConnected === 'function') {
        await onConnected();
      } else {
        renderApp();
        showToast('Firebase Cloud Sync connected');
      }
    }
  });
}

function openAdminFormSheet(opts) {
  let lastSubmitted = null;
  openFormSheet({
    ...opts,
    onSubmit: async d => {
      lastSubmitted = d;
      return await opts.onSubmit(d);
    },
    onPermissionDenied: () => openConnectCloudSyncSheet(async () => {
      if (lastSubmitted && typeof opts.onSubmit === 'function') {
        await opts.onSubmit(lastSubmitted);
      }
    })
  });
}

function openSmartLineupSheet(existing = null) {
  const availMap = new Map((state.availability || []).map(a => [a.playerId, String(a.status || '').toUpperCase()]));
  const availRank = pid => {
    const st = availMap.get(pid) || '';
    if (st === 'AVAILABLE') return 0;
    if (st === 'UNAVAILABLE') return 2;
    return 1;
  };
  const sortedPlayers = [...state.players].sort((a, b) => {
    const diff = availRank(a.id) - availRank(b.id);
    if (diff !== 0) return diff;
    return Number(a.order || 999) - Number(b.order || 999);
  });
  const xiSet = new Set(Array.isArray(existing?.players) ? existing.players : []);
  const subSet = new Set(Array.isArray(existing?.subs) ? existing.subs.filter(id => !xiSet.has(id)) : []);
  if (!existing && !xiSet.size) {
    sortedPlayers.filter(p => availMap.get(p.id) !== 'UNAVAILABLE').slice(0, 11).forEach(p => xiSet.add(p.id));
    sortedPlayers.filter(p => !xiSet.has(p.id) && availMap.get(p.id) !== 'UNAVAILABLE').slice(0, 4).forEach(p => subSet.add(p.id));
  }

  let titleVal = existing?.title || 'Playing XI';
  let matchVal = existing?.match || '';
  let busySave = false;

  const renderBody = () => `
    <div class="formStack">
      <label class="fieldBlock"><span>Lineup Title</span><input id="smartXiTitle" value="${escHtml(titleVal)}" required></label>
      <label class="fieldBlock"><span>Match / Opponent</span><input id="smartXiMatch" value="${escHtml(matchVal)}" placeholder="e.g. RDM vs Mahuawan Strikers"></label>
      <div class="rdmSmartXiToolbar">
        <strong class="num" style="font-size:0.82rem;">XI: ${xiSet.size}/11 · Subs: ${subSet.size}/4</strong>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiAutoFill">Pick Top 11 Available</button>
      </div>
      <div class="rdmSmartXiGrid">
        ${sortedPlayers.map(p => {
          const av = availMap.get(p.id) || 'NOT SET';
          const isXi = xiSet.has(p.id);
          const isSub = subSet.has(p.id);
          const avTag = av === 'AVAILABLE' ? 'Available' : av === 'UNAVAILABLE' ? 'Unavailable' : 'Not Set';
          return `
            <div class="rdmSmartXiRow${isXi ? ' is-xi' : isSub ? ' is-sub' : ''}">
              <div class="rdmSmartXiInfo">
                <strong>${escHtml(formatTextCase(p.name))} <span style="font-weight:500;color:var(--ink-muted);">(${escHtml(p.id)})</span></strong>
                <small>${escHtml(formatTextCase(p.role))} · ${escHtml(avTag)}</small>
              </div>
              <div class="rdmSmartXiPicks">
                <button type="button" class="rdmXiToggleBtn${isXi ? ' is-active' : ''}" data-smart-xi="${escHtml(p.id)}">XI</button>
                <button type="button" class="rdmXiToggleBtn${isSub ? ' is-sub-active' : ''}" data-smart-sub="${escHtml(p.id)}">Sub</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="equalBtnGrid" style="margin-top:8px;">
        <button type="button" class="btnPrimary btnSm" id="btnSmartXiSave">${existing ? 'Update Playing XI' : 'Publish Playing XI'}</button>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiCancel">Cancel</button>
      </div>
    </div>
  `;

  openCustomSheet({
    title: existing ? 'Smart Playing XI · Edit' : 'Smart Playing XI Selector',
    subtitle: 'Players sorted by Match Availability — pick 11 XI + up to 4 Subs',
    wide: true,
    bodyHtml: renderBody(),
    onReady: (overlay, close) => {
      const bodyEl = overlay.querySelector('.customSheetBody');
      const refresh = () => {
        titleVal = bodyEl.querySelector('#smartXiTitle')?.value ?? titleVal;
        matchVal = bodyEl.querySelector('#smartXiMatch')?.value ?? matchVal;
        bodyEl.innerHTML = renderBody();
        bind();
      };
      const bind = () => {
        bodyEl.querySelector('#btnSmartXiAutoFill')?.addEventListener('click', () => {
          xiSet.clear();
          subSet.clear();
          sortedPlayers.filter(p => availMap.get(p.id) !== 'UNAVAILABLE').slice(0, 11).forEach(p => xiSet.add(p.id));
          sortedPlayers.filter(p => !xiSet.has(p.id) && availMap.get(p.id) !== 'UNAVAILABLE').slice(0, 4).forEach(p => subSet.add(p.id));
          refresh();
        });
        bodyEl.querySelectorAll('[data-smart-xi]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.smartXi;
            if (xiSet.has(id)) {
              xiSet.delete(id);
            } else {
              if (xiSet.size >= 11) {
                showToast('Playing XI already has 11 players');
                return;
              }
              subSet.delete(id);
              xiSet.add(id);
            }
            refresh();
          });
        });
        bodyEl.querySelectorAll('[data-smart-sub]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.smartSub;
            if (subSet.has(id)) {
              subSet.delete(id);
            } else {
              if (subSet.size >= 4) {
                showToast('Maximum 4 substitutes allowed');
                return;
              }
              xiSet.delete(id);
              subSet.add(id);
            }
            refresh();
          });
        });
        bodyEl.querySelector('#btnSmartXiCancel')?.addEventListener('click', close);
        bodyEl.querySelector('#btnSmartXiSave')?.addEventListener('click', async () => {
          if (busySave) return;
          const cleanTitle = String(bodyEl.querySelector('#smartXiTitle')?.value || 'Playing XI').trim() || 'Playing XI';
          const cleanMatch = String(bodyEl.querySelector('#smartXiMatch')?.value || '').trim();
          const players = sortedPlayers.map(p => p.id).filter(id => xiSet.has(id)).slice(0, 11);
          const subs = sortedPlayers.map(p => p.id).filter(id => subSet.has(id) && !players.includes(id)).slice(0, 4);
          if (players.length !== 11) {
            showToast(`Select 11 players for Playing XI (${players.length}/11 selected)`);
            return;
          }
          busySave = true;
          try {
            await adminUpsertDoc('PlayingXI', existing?._docId || null, {
              title: cleanTitle,
              match: cleanMatch,
              players,
              subs,
              createdMs: existing?.createdMs || Date.now()
            });
            close();
            renderApp();
            showToast(existing ? 'Playing XI updated' : 'Playing XI published');
          } catch (err) {
            if (isPermissionDeniedError(err)) {
              openConnectCloudSyncSheet(async () => {
                await adminUpsertDoc('PlayingXI', existing?._docId || null, {
                  title: cleanTitle,
                  match: cleanMatch,
                  players,
                  subs,
                  createdMs: existing?.createdMs || Date.now()
                });
                close();
                renderApp();
                showToast(existing ? 'Playing XI updated' : 'Playing XI published');
              });
            } else {
              showToast(err?.message || 'Unable to save Playing XI');
            }
          } finally {
            busySave = false;
          }
        });
      };
      bind();
    }
  });
}

function handleAdminMatchModal(existing = null) {
  openAdminFormSheet({
    title: existing ? 'Edit Match' : 'Add Match / Result',
    fields: [
      { name: 'opponent', label: 'Opponent Team', value: existing?.opponent || '', required: true },
      { name: 'matchStatus', label: 'Status', type: 'select', value: existing?.matchStatus || existing?.status || 'UPCOMING', options: ['UPCOMING', 'LIVE', 'COMPLETED', 'CANCELLED'] },
      { name: 'date', label: 'Date', type: 'date', value: existing?.date || '' },
      { name: 'time', label: 'Time', type: 'time', value: existing?.time || '' },
      { name: 'venueName', label: 'Venue / Ground', value: existing?.venueName || existing?.venue || '' },
      { name: 'ourScore', label: 'RDM Score', value: existing?.ourScore || '' },
      { name: 'oppScore', label: 'Opponent Score', value: existing?.oppScore || '' },
      { name: 'result', label: 'Result (if completed)', value: existing?.result || '' },
      { name: 'potm', label: 'Player of the Match', value: existing?.potm || '' },
      { name: 'note', label: 'Match Notes', type: 'textarea', value: existing?.note || '', placeholder: 'Enter key match details (line breaks & spaces preserved)', rows: 4 }
    ],
    onSubmit: async d => {
      await adminUpsertDoc('Matches', existing?._docId || null, {
        ...d,
        venue: d.venueName,
        status: d.matchStatus === 'COMPLETED' ? 'RESULT' : d.matchStatus,
        createdMs: existing?.createdMs || Date.now()
      });
      renderApp();
      showToast('Match saved');
    }
  });
}

function handleAdminCreateAction(action) {
  if (action === 'liveScorer') return openLiveScorerSheet('');
  if (action === 'addMatch') return handleAdminMatchModal(null);

  if (action === 'addNews') {
    return openAdminFormSheet({
      title: 'Add Team News',
      fields: [
        { name: 'title', label: 'Title', required: true },
        { name: 'text', label: 'Announcement', type: 'textarea', placeholder: 'Write announcement (Enter for new lines & spaces preserved)', rows: 5, required: true },
        { name: 'pinned', label: 'Pin announcement', type: 'checkbox' }
      ],
      onSubmit: async d => {
        await adminUpsertDoc('News', null, { title: d.title, text: d.text, pinned: !!d.pinned, createdMs: Date.now() });
        renderApp();
        showToast('News added');
      }
    });
  }

  if (action === 'addUpdate') {
    return openAdminFormSheet({
      title: 'Add Official Update',
      fields: [
        { name: 'category', label: 'Category', type: 'select', options: ['WEBSITE', 'SOCIAL MEDIA', 'PLATFORM', 'ACCOUNT', 'FEATURE', 'OTHER'] },
        { name: 'title', label: 'Title', required: true },
        { name: 'text', label: 'Description', type: 'textarea', placeholder: 'Write full update (Enter for new lines & spaces preserved)', rows: 5, required: true },
        { name: 'url', label: 'Optional Link', placeholder: 'https://...' },
        { name: 'pinned', label: 'Pin to Home', type: 'checkbox' }
      ],
      onSubmit: async d => {
        await adminUpsertDoc('Updates', null, {
          category: d.category,
          title: d.title,
          text: d.text,
          url: d.url,
          pinned: !!d.pinned,
          date: new Date().toISOString().slice(0, 10),
          createdMs: Date.now()
        });
        renderApp();
        showToast('Update saved');
      }
    });
  }

  if (action === 'addGallery') {
    return openAdminFormSheet({
      title: 'Add Gallery Photo',
      fields: [
        { name: 'photo', label: 'Select Image', type: 'file', required: true },
        { name: 'caption', label: 'Caption', value: 'RDM Memory' },
        { name: 'album', label: 'Album', type: 'select', value: 'MEMORIES', options: ['TEAM PHOTOS', 'MEMORIES', 'UPDATES'] }
      ],
      onSubmit: async d => {
        if (!d.photo) throw new Error('Image required');
        const img = await compressImageFile(d.photo, 960, 0.72);
        await adminUpsertDoc('Gallery', null, { image: img, caption: d.caption, album: d.album, createdMs: Date.now() });
        renderApp();
        showToast('Photo uploaded');
      }
    });
  }

  if (action === 'addPlayer') {
    const nums = state.players.map(p => Number(String(p.id).replace(/\D/g, ''))).filter(Number.isFinite);
    const nextId = `RDM${String(Math.max(17, ...nums) + 1).padStart(3, '0')}`;
    return openAdminFormSheet({
      title: `Add Player (${nextId})`,
      fields: [
        { name: 'name', label: 'Full Name', required: true },
        { name: 'role', label: 'Role', required: true },
        { name: 'detail', label: 'Playing Style / Detail', type: 'textarea', rows: 3 },
        { name: 'jersey', label: 'Jersey Number' },
        { name: 'photo', label: 'Profile Photo (Optional)', type: 'file' }
      ],
      onSubmit: async d => {
        const img = d.photo ? await compressImageFile(d.photo, 700, 0.74) : '';
        const now = Date.now();
        await adminUpsertDoc('TeamPlayers', nextId, {
          id: nextId,
          name: d.name.toUpperCase(),
          role: d.role.toUpperCase(),
          detail: d.detail.toUpperCase(),
          jersey: d.jersey,
          image: img,
          socials: [],
          order: state.players.length + 1,
          active: true,
          createdMs: now,
          updatedMs: now
        });
        renderApp();
        showToast('Player added');
      }
    });
  }

  if (action === 'addLineup') {
    return openSmartLineupSheet(null);
  }

  if (action === 'addHonour') {
    return openAdminFormSheet({
      title: 'Add Team Honour',
      fields: [
        { name: 'year', label: 'Year', value: String(new Date().getFullYear()), required: true },
        { name: 'title', label: 'Result (e.g. Winner)', required: true },
        { name: 'sub', label: 'Tournament Name', required: true },
        { name: 'photo', label: 'Trophy / Honour Photo (Optional)', type: 'file' }
      ],
      onSubmit: async d => {
        const image = d.photo ? await compressImageFile(d.photo, 900, 0.78) : CLUB_INFO.logoPath;
        await adminUpsertDoc('Honours', null, {
          year: String(d.year || '').trim(),
          title: String(d.title || '').trim(),
          sub: String(d.sub || '').trim(),
          image,
          order: state.honours.length + 1
        });
        renderApp();
        showToast('Honour saved');
      }
    });
  }

  if (action === 'addTournament') {
    return openAdminFormSheet({
      title: 'Add Tournament',
      fields: [
        { name: 'name', label: 'Tournament Name', required: true },
        { name: 'season', label: 'Season / Year', value: String(new Date().getFullYear()) },
        { name: 'status', label: 'Status', type: 'select', options: ['UPCOMING', 'ONGOING', 'COMPLETED'] },
        { name: 'position', label: 'Final Position' },
        { name: 'venueName', label: 'Venue' }
      ],
      onSubmit: async d => {
        await adminUpsertDoc('Tournaments', null, {
          name: String(d.name || '').trim(),
          season: String(d.season || '').trim(),
          status: String(d.status || 'UPCOMING').trim(),
          position: String(d.position || '').trim(),
          venueName: String(d.venueName || '').trim(),
          venue: String(d.venueName || '').trim(),
          createdMs: Date.now()
        });
        renderApp();
        showToast('Tournament added');
      }
    });
  }

  if (action === 'addRecord') {
    return openAdminFormSheet({
      title: 'Add Team Record',
      fields: [
        { name: 'title', label: 'Record Title', placeholder: 'e.g. Highest Team Score', required: true },
        { name: 'value', label: 'Record Value', placeholder: 'e.g. 214/3 (20 Ov)', required: true },
        { name: 'player', label: 'Player Name (Optional)' },
        { name: 'season', label: 'Season / Year', value: String(new Date().getFullYear()) }
      ],
      onSubmit: async d => {
        await adminUpsertDoc('TeamRecords', null, { ...d, createdMs: Date.now() });
        renderApp();
        showToast('Record saved');
      }
    });
  }

  if (action === 'editAppConfig') {
    return openAdminFormSheet({
      title: 'App & APK Update',
      subtitle: 'Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs',
      fields: [
        { name: 'appVersion', label: 'Latest APK Version (e.g. 1.2.0)', value: currentAppVersion(), required: true },
        { name: 'appVersionCode', label: 'Version Code (Integer, e.g. 3)', type: 'number', value: String(state.appVersionCode || APP_BUILD_INFO.versionCode), required: true },
        { name: 'updateNotes', label: 'What is New (Update Popup Notes)', type: 'textarea', value: state.updateNotes || '', placeholder: 'Describe new features or bug fixes for users', rows: 3 },
        { name: 'apkDownloadUrl', label: 'Direct APK Download URL', value: currentApkUrl(), required: true },
        { name: 'apkReleasesUrl', label: 'Update Page URL (Optional)', value: currentReleasesUrl() },
        { name: 'forceUpdate', label: 'Force Update (Hide Later button)', type: 'checkbox', checked: Boolean(state.forceUpdate) },
        { name: 'logoPhoto', label: 'Update Team Logo (Optional)', type: 'file' }
      ],
      onSubmit: async d => {
        const logo = d.logoPhoto ? await compressImageFile(d.logoPhoto, 600, 0.8) : '';
        await adminSaveBrandSettings({
          appVersion: d.appVersion,
          appVersionCode: d.appVersionCode,
          updateNotes: d.updateNotes,
          forceUpdate: !!d.forceUpdate,
          apkDownloadUrl: d.apkDownloadUrl,
          apkReleasesUrl: d.apkReleasesUrl,
          logo
        });
        renderApp();
        showToast('APK update settings synced to all devices');
      }
    });
  }

  if (action === 'addSocial') {
    return openAdminFormSheet({
      title: 'Add Social Channel',
      fields: [
        { name: 'name', label: 'Platform', placeholder: 'INSTAGRAM', required: true },
        { name: 'displayName', label: 'Display Name', placeholder: 'RDM Instagram' },
        { name: 'url', label: 'URL', placeholder: 'https://...', required: true }
      ],
      onSubmit: async d => {
        await adminUpsertDoc('Socials', null, { name: d.name.toUpperCase(), displayName: d.displayName || d.name, url: d.url, icon: '', order: state.socials.length + 1 });
        renderApp();
        showToast('Social channel added');
      }
    });
  }
}

function openPlayerComparisonSheet(preferredAId = '') {
  const analytics = computePlayerAnalytics(state.players, state.stats, state.matches, state.achievements);
  const ranked = analytics.ranked;
  if (!ranked.length) {
    showToast('No squad players available to compare');
    return;
  }

  let selA = (preferredAId && ranked.some(x => x.p.id === preferredAId)) ? preferredAId : ranked[0].p.id;
  let selB = (ranked.find(x => x.p.id !== selA) || ranked[0]).p.id;

  const renderBody = () => {
    const entryA = ranked.find(x => x.p.id === selA) || ranked[0];
    const entryB = ranked.find(x => x.p.id === selB) || ranked[Math.min(1, ranked.length - 1)] || entryA;
    const avA = portraitPhotoInfo(entryA.p.image, currentLogo());
    const avB = portraitPhotoInfo(entryB.p.image, currentLogo());

    const optionsHtml = selectedId => ranked.map(x => `
      <option value="${escHtml(x.p.id)}" ${x.p.id === selectedId ? 'selected' : ''}>${escHtml(formatTextCase(x.p.name))} (${escHtml(PLAYER_CODES[x.p.id] || x.p.id)})</option>
    `).join('');

    const metrics = [
      ['MVP Points', entryA.mvpPoints, entryB.mvpPoints, 'high'],
      ['Matches', entryA.s.matches, entryB.s.matches, 'high'],
      ['Runs', entryA.s.runs, entryB.s.runs, 'high'],
      ['Balls Faced', entryA.s.ballsFaced || 0, entryB.s.ballsFaced || 0, 'high'],
      ['High Score', entryA.s.highScore, entryB.s.highScore, 'high'],
      ['Wickets', entryA.s.wickets, entryB.s.wickets, 'high'],
      ['4s / 6s', `${entryA.s.fours}/${entryA.s.sixes}`, `${entryB.s.fours}/${entryB.s.sixes}`, 'none', entryA.s.fours + entryA.s.sixes * 2, entryB.s.fours + entryB.s.sixes * 2],
      ['50s / 100s', `${entryA.s.fifties}/${entryA.s.hundreds}`, `${entryB.s.fifties}/${entryB.s.hundreds}`, 'none', entryA.s.fifties + entryA.s.hundreds * 2, entryB.s.fifties + entryB.s.hundreds * 2],
      ['Strike Rate', entryA.s.strikeRate || 0, entryB.s.strikeRate || 0, 'high'],
      ['Economy', entryA.s.economy || '—', entryB.s.economy || '—', entryA.s.economy > 0 && entryB.s.economy > 0 ? 'low' : 'none', entryA.s.economy || 0, entryB.s.economy || 0],
      ['Best Bowling', entryA.s.bestBowling || '—', entryB.s.bestBowling || '—', 'none'],
      ['POTM Awards', entryA.potmCount, entryB.potmCount, 'high']
    ];

    const rowsHtml = metrics.map(([label, dispA, dispB, mode, cmpA, cmpB]) => {
      const aNum = cmpA !== undefined ? Number(cmpA) : Number(dispA);
      const bNum = cmpB !== undefined ? Number(cmpB) : Number(dispB);
      let winA = false;
      let winB = false;
      if (mode === 'high' || (mode === 'none' && cmpA !== undefined)) {
        if (aNum > bNum) winA = true;
        else if (bNum > aNum) winB = true;
      } else if (mode === 'low' && aNum > 0 && bNum > 0) {
        if (aNum < bNum) winA = true;
        else if (bNum < aNum) winB = true;
      }
      return `
        <div class="compareMetricRow">
          <div class="compareVal num${winA ? ' is-leader' : ''}">${escHtml(String(dispA))}</div>
          <div class="compareMetricLabel">${escHtml(label)}</div>
          <div class="compareVal num${winB ? ' is-leader' : ''}">${escHtml(String(dispB))}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="comparePickerRow">
        <label class="fieldBlock">
          <span>Player A</span>
          <select id="cmpSelectA">${optionsHtml(entryA.p.id)}</select>
        </label>
        <label class="fieldBlock">
          <span>Player B</span>
          <select id="cmpSelectB">${optionsHtml(entryB.p.id)}</select>
        </label>
      </div>
      <div class="compareCardsRow">
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${avA.isCrest ? 'is-crest' : 'is-photo'}" src="${escHtml(avA.src)}" alt="${escHtml(entryA.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
            ${entryA.potmCount > 0 ? potmCornerBadgeHtml(entryA.potmCount, `${entryA.potmCount}× Player of the Match`) : ''}
          </div>
          <div>
            <strong>${escHtml(formatTextCase(entryA.p.name))}</strong>
            <span>${escHtml(formatTextCase(entryA.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${avB.isCrest ? 'is-crest' : 'is-photo'}" src="${escHtml(avB.src)}" alt="${escHtml(entryB.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${CLUB_INFO.logoPath}'">
            ${entryB.potmCount > 0 ? potmCornerBadgeHtml(entryB.potmCount, `${entryB.potmCount}× Player of the Match`) : ''}
          </div>
          <div>
            <strong>${escHtml(formatTextCase(entryB.p.name))}</strong>
            <span>${escHtml(formatTextCase(entryB.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${rowsHtml}</div>
    `;
  };

  openCustomSheet({
    title: 'Player Comparison',
    subtitle: 'Side-by-side verified career & MVP impact stats',
    wide: true,
    bodyHtml: renderBody(),
    onReady: overlay => {
      const bodyEl = overlay.querySelector('.customSheetBody');
      const bindSelects = () => {
        bodyEl.querySelector('#cmpSelectA')?.addEventListener('change', e => {
          selA = e.target.value;
          bodyEl.innerHTML = renderBody();
          bindSelects();
        });
        bodyEl.querySelector('#cmpSelectB')?.addEventListener('change', e => {
          selB = e.target.value;
          bodyEl.innerHTML = renderBody();
          bindSelects();
        });
      };
      bindSelects();
    }
  });
}

const UNDO_STORAGE_PREFIX = 'RDM_SCORER_UNDO_';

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

function buildPlayerSuggestionOptions(liveState) {
  const names = new Set();
  state.players.forEach(p => { if (p?.name) names.add(formatTextCase(p.name)); });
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
  state.players.forEach(p => pushName(formatTextCase(p?.name || '')));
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
      await navigator.share({ title: `RDM vs ${formatTextCase(m.opponent || 'Opponent')}`, text });
      return;
    }
  } catch (_) {}
  try {
    await navigator.clipboard.writeText(text);
    showToast('Scorecard summary copied to share!');
  } catch (_) {
    showToast('Unable to copy scorecard');
  }
}

function openLiveScorecardSheet(docId) {
  const getMatch = () => state.matches.find(x => x._docId === docId);
  const initial = getMatch();
  if (!initial) {
    showToast('Match not found');
    return;
  }

  let activeTab = 'strategy'; // 'strategy' | 'scorecard' | 'graphs' | 'balls'
  let ballFilter = 'ALL'; // 'ALL' | 'BOUNDARY' | 'WICKET'

  const renderSheetHtml = m => {
    const st = classifyMatchStatus(m);
    const isLive = st === 'LIVE';
    const oppName = formatTextCase(m.opponent || 'Opponent');
    const strat = computeLiveMatchStrategy(m);
    const rEx = strat.rSide.x.wd + strat.rSide.x.nb + strat.rSide.x.b + strat.rSide.x.lb + (strat.rSide.x.p || 0);
    const oEx = strat.oSide.x.wd + strat.oSide.x.nb + strat.oSide.x.b + strat.oSide.x.lb + (strat.oSide.x.p || 0);
    const cleanPartnerships = stripLiveStateMarker(m.partnerships || '');

    const renderBatTable = (rows, sideLabel, extrasObj, totalEx) => {
      if (!rows || !rows.length) return '';
      return `
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${escHtml(sideLabel)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${rows.map(b => {
                  const sr = b.b > 0 ? ((b.r / b.b) * 100).toFixed(1) : '0.0';
                  const isStr = isLive && strat.live?.str && b.n.toLowerCase() === strat.live.str.toLowerCase();
                  return `<tr><td><strong>${escHtml(b.n)}${isStr ? ' *' : ''}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${escHtml(b.out || 'not out')}</div></td><td><strong>${b.r}</strong></td><td>${b.b}</td><td>${b.f4}</td><td>${b.f6}</td><td>${sr}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${totalEx} (Wd ${extrasObj.wd}, Nb ${extrasObj.nb}, B ${extrasObj.b}, Lb ${extrasObj.lb}${extrasObj.p ? `, Pen ${extrasObj.p}` : ''})</div>
        </div>
      `;
    };

    const renderBowlTable = (rows, sideLabel) => {
      if (!rows || !rows.length) return '';
      return `
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${escHtml(sideLabel)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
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
        <div class="liveStrategyBanner ${strat.tone === 'win' ? 'is-win' : strat.tone === 'loss' ? 'is-loss' : ''}" style="margin-top:0;margin-bottom:10px;">
          <div class="liveStrategyEquation">${escHtml(strat.equation)}</div>
          <div class="liveStrategyVerdict">${escHtml(strat.verdict)}</div>
        </div>

        <div class="scorerPanelBox">
          <div class="liveMomentumLabels">
            <span>RDM ${strat.rdmMomentumPct}%</span>
            <span>Match Momentum · ${escHtml(strat.phase)}</span>
            <span>${escHtml(oppName)} ${strat.oppMomentumPct}%</span>
          </div>
          <div class="liveMomentumBar">
            <div class="liveMomentumFillRdm" style="width:${strat.rdmMomentumPct}%;"></div>
            <div class="liveMomentumFillOpp" style="width:${strat.oppMomentumPct}%;"></div>
          </div>
        </div>

        <div class="statGrid4" style="margin-bottom:10px;">
          <div class="statCell"><strong class="num">${escHtml(strat.crrText)}</strong><span>Current RR</span></div>
          <div class="statCell"><strong class="num">${escHtml(strat.rrrText)}</strong><span>Req RR</span></div>
          <div class="statCell"><strong class="num">${strat.target > 0 ? strat.target : strat.projectedScore}</strong><span>${strat.target > 0 ? 'Target' : 'Projected'}</span></div>
          <div class="statCell"><strong class="num">${strat.partnership.r} (${strat.partnership.b}b)</strong><span>Partnership</span></div>
        </div>

        ${strat.hasLiveState ? `
          <div class="liveCreaseRow" style="margin-bottom:10px;">
            <div class="liveCreaseCell">
              <span>Striker *</span>
              <strong>${escHtml(strat.live.str || 'TBA')}</strong>
              <small>${strat.strikerRow ? `${strat.strikerRow.r} (${strat.strikerRow.b}b, ${strat.strikerRow.f4}×4, ${strat.strikerRow.f6}×6)` : 'At crease'}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Non-Striker</span>
              <strong>${escHtml(strat.live.nstr || 'TBA')}</strong>
              <small>${strat.nonStrikerRow ? `${strat.nonStrikerRow.r} (${strat.nonStrikerRow.b}b)` : 'At crease'}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Bowler</span>
              <strong>${escHtml(strat.live.bwl || 'TBA')}</strong>
              <small>${strat.bowlerRow ? `${ballsToOvers(strat.bowlerRow.b)}-${strat.bowlerRow.m}-${strat.bowlerRow.r}-${strat.bowlerRow.w}` : 'Bowling'}</small>
            </div>
          </div>
          ${strat.thisOver.length ? `
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over (${strat.thisOverRuns}r)</span>
              ${strat.thisOver.map(renderBallChipHtml).join('')}
            </div>
          ` : ''}
          ${lastOv ? `
            <div class="scorerPanelBox num" style="font-size:0.76rem;color:var(--ink-secondary);padding:8px 10px;">
              Last Over (Ov ${lastOv.o} · ${escHtml(lastOv.b)}): <strong>${lastOv.r} run${lastOv.r === 1 ? '' : 's'}</strong>, ${lastOv.w} wkt · Score: <strong>${lastOv.t}/${lastOv.wt}</strong>
            </div>
          ` : ''}
          <div class="scorerPanelBox num" style="font-size:0.78rem;color:var(--ink-secondary);">
            Last 6 Balls: <strong>${strat.last6Runs} runs</strong> (${strat.last6Wkts} wkt${strat.last6Wkts === 1 ? '' : 's'}) · Last 12 Balls: <strong>${strat.last12Runs} runs</strong> · Wickets in hand: <strong>${strat.wicketsInHand}</strong>
          </div>
        ` : ''}

        <div class="scorerPanelBox" style="font-size:0.8rem;color:var(--ink-secondary);">
          ${m.date ? `<div><strong>Schedule:</strong> ${escHtml([m.date, m.time, m.venueName || m.venue].filter(Boolean).join(' · '))}</div>` : ''}
          ${m.tossWinner && m.tossWinner !== 'NOT DECIDED' ? `<div><strong>Toss:</strong> ${escHtml(m.tossWinner)} opted to ${escHtml(m.tossDecision || 'bat')}</div>` : ''}
          ${m.result ? `<div><strong>Result:</strong> ${escHtml(formatTextCase(`${m.result}${m.margin ? ' · ' + m.margin : ''}`))}</div>` : ''}
          ${m.potm ? `<div><strong>Player of the Match:</strong> ${escHtml(formatTextCase(m.potm))}</div>` : ''}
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
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:6px;color:var(--brand-text);">Partnerships</strong>
          <div class="stackList">
            ${pList.map(p => `
              <div class="listRowItem" style="padding:6px 8px;">
                <span style="font-size:0.74rem;"><strong>${p.w}${p.w === 1 ? 'st' : p.w === 2 ? 'nd' : p.w === 3 ? 'rd' : 'th'} wkt</strong> · ${escHtml(p.b1)} &amp; ${escHtml(p.b2)}${p.active ? ' (unbroken)' : ''}</span>
                <strong class="num" style="font-size:0.76rem;">${p.r} (${p.b}b)</strong>
              </div>
            `).join('')}
          </div>
        </div>
      ` : '';
      const fowHtml = (strat.fow.R.length || strat.fow.O.length) ? `
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${strat.fow.R.length ? `<div style="margin-bottom:4px;"><strong>RDM:</strong> ${escHtml(strat.fow.R.join(' · '))}</div>` : ''}
          ${strat.fow.O.length ? `<div><strong>${escHtml(oppName)}:</strong> ${escHtml(strat.fow.O.join(' · '))}</div>` : ''}
        </div>
      ` : '';
      const fallbackBlocks = !hasTables ? `
        ${m.batting ? `<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${escHtml(m.batting)}</pre></div>` : ''}
        ${m.bowling ? `<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${escHtml(m.bowling)}</pre></div>` : ''}
        ${cleanPartnerships ? `<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${escHtml(cleanPartnerships)}</pre></div>` : ''}
        ${m.fow ? `<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${escHtml(m.fow)}</pre></div>` : ''}
      ` : '';
      tabHtml = hasTables
        ? `${renderBatTable(strat.batters.R, 'RDM', strat.rSide.x, rEx)}${renderBowlTable(strat.bowlers.O, oppName)}${renderBatTable(strat.batters.O, oppName, strat.oSide.x, oEx)}${renderBowlTable(strat.bowlers.R, 'RDM')}${pHtml}${fowHtml}`
        : (fallbackBlocks || '<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>');
    } else if (activeTab === 'graphs') {
      tabHtml = buildScorerGraphsSvg(strat, oppName);
    } else {
      const reversed = [...strat.recentBalls].reverse().filter(item => {
        if (ballFilter === 'BOUNDARY') return item.code === '4' || item.code === '6';
        if (ballFilter === 'WICKET') return item.code.startsWith('W');
        return true;
      });
      const filterBar = `
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${ballFilter === 'ALL' ? 'active' : ''}" data-ball-filter="ALL">All (${strat.recentBalls.length})</button>
          <button type="button" class="segTab ${ballFilter === 'BOUNDARY' ? 'active' : ''}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${ballFilter === 'WICKET' ? 'active' : ''}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `;
      tabHtml = `${filterBar}${reversed.length
        ? `<div class="stackList">${reversed.map(item => `
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${renderBallChipHtml(item.code)}
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:0.82rem;">Ov ${escHtml(item.over)} · ${escHtml(item.text || item.code)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">${escHtml(item.bowler || '')} to ${escHtml(item.batter || '')}</span>
              </div>
            </div>
          `).join('')}</div>`
        : '<div class="emptyState">No matching deliveries recorded yet.</div>'}`;
    }

    return `
      <div class="matchScoreRow num" style="margin-bottom:10px;">
        <span>RDM: ${escHtml(strat.ourDisplay)}</span>
        <span>${escHtml(oppName)}: ${escHtml(strat.oppDisplay)}</span>
      </div>
      <div class="filterRow filterRowAuto" style="margin-bottom:10px;">
        <button type="button" class="segTab ${activeTab === 'strategy' ? 'active' : ''}" data-live-sc-tab="strategy">Summary</button>
        <button type="button" class="segTab ${activeTab === 'scorecard' ? 'active' : ''}" data-live-sc-tab="scorecard">Scorecard</button>
        <button type="button" class="segTab ${activeTab === 'graphs' ? 'active' : ''}" data-live-sc-tab="graphs">Overs &amp; Stats</button>
        <button type="button" class="segTab ${activeTab === 'balls' ? 'active' : ''}" data-live-sc-tab="balls">Balls</button>
      </div>
      ${tabHtml}
      <div class="liveActionBar" style="margin-top:12px;">
        <button type="button" class="btnSecondary btnSm" data-sheet-share-scorecard>Share Scorecard</button>
        ${(classifyMatchStatus(m) === 'COMPLETED' || m.ourScore || m.oppScore) ? `<button type="button" class="btnSecondary btnSm" data-sheet-match-poster>Result Poster</button>` : ''}
        ${isVerifiedAdmin() ? `<button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button>` : ''}
      </div>
    `;
  };

  openCustomSheet({
    title: `RDM vs ${formatTextCase(initial.opponent || 'Opponent')}`,
    subtitle: `${classifyMatchStatus(initial) === 'LIVE' ? 'LIVE Real-Time Match Centre' : 'Match Scorecard & Analytics'}`,
    wide: true,
    bodyHtml: renderSheetHtml(initial),
    onReady: (overlay, close) => {
      const bodyEl = overlay.querySelector('.customSheetBody');
      const bindSheet = () => {
        bodyEl.querySelectorAll('[data-live-sc-tab]').forEach(btn => {
          btn.addEventListener('click', () => {
            activeTab = btn.dataset.liveScTab || 'strategy';
            const cur = getMatch();
            if (cur) {
              bodyEl.innerHTML = renderSheetHtml(cur);
              bindSheet();
            }
          });
        });
        bodyEl.querySelectorAll('[data-ball-filter]').forEach(btn => {
          btn.addEventListener('click', () => {
            ballFilter = btn.dataset.ballFilter || 'ALL';
            const cur = getMatch();
            if (cur) {
              bodyEl.innerHTML = renderSheetHtml(cur);
              bindSheet();
            }
          });
        });
        bodyEl.querySelector('[data-sheet-share-scorecard]')?.addEventListener('click', () => {
          const cur = getMatch();
          if (cur) shareMatchSummaryCard(cur, computeLiveMatchStrategy(cur));
        });
        bodyEl.querySelector('[data-sheet-match-poster]')?.addEventListener('click', async () => {
          const cur = getMatch();
          if (!cur) return;
          try {
            await downloadMatchPosterCard({ match: cur, liveState: parseLiveMatchState(cur), brandLogo: currentLogo() });
          } catch (_) {
            showToast('Unable to export match poster');
          }
        });
        bodyEl.querySelector('[data-sheet-open-scorer]')?.addEventListener('click', () => {
          close();
          openLiveScorerSheet(docId);
        });
      };
      bindSheet();

      const onMatchesUpdated = () => {
        if (!overlay.isConnected) {
          window.removeEventListener('rdm-matches-updated', onMatchesUpdated);
          return;
        }
        const cur = getMatch();
        if (cur) {
          bodyEl.innerHTML = renderSheetHtml(cur);
          bindSheet();
        }
      };
      window.addEventListener('rdm-matches-updated', onMatchesUpdated);
      const obs = new MutationObserver(() => {
        if (!overlay.isConnected) {
          window.removeEventListener('rdm-matches-updated', onMatchesUpdated);
          obs.disconnect();
        }
      });
      obs.observe(document.body, { childList: true });
    }
  });
}

function openLiveScorerSheet(initialDocId = '') {
  if (!isVerifiedAdmin()) {
    showToast('Unlock Admin Panel to use Live Scorer');
    return;
  }

  let activeDocId = initialDocId || '';
  let extraMod = 'NONE'; // 'NONE' | 'WD' | 'NB' | 'B' | 'LB'
  let nbByeFlag = false;
  let editSlot = ''; // '' | 'STR' | 'NSTR' | 'BWL'
  let subPanel = ''; // '' | 'WICKET' | 'RETIRE' | 'INNINGS' | 'FINISH' | 'PENALTY'
  let busy = false;

  const getMatch = () => state.matches.find(x => x._docId === activeDocId) || null;
  const ensureLiveObj = m => parseLiveMatchState(m) || createInitialLiveState(m);

  const pushUndo = (id, liveState) => {
    if (!id || !liveState) return;
    const arr = loadUndoStack(id);
    arr.push(JSON.stringify(liveState));
    saveUndoStack(id, arr);
  };

  const renderStartPicker = () => {
    const attachable = state.matches.filter(m => classifyMatchStatus(m) !== 'CANCELLED');
    const firstP = state.players[0]?.name ? formatTextCase(state.players[0].name) : 'Rehan Akhtar';
    const secondP = state.players[2]?.name ? formatTextCase(state.players[2].name) : 'Saif Ali';
    return `
      <div class="scorerPanelBox">
        <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Start New Live Match (Quick Setup)</strong>
        <form id="liveQuickStartForm" class="formStack">
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Opponent Team</span><input name="opponent" required placeholder="e.g. Gopalganj XI"></label>
            <label class="fieldBlock"><span>Overs</span>
              <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:4px;">
                ${[6, 8, 10, 12, 15, 20].map(o => `<button type="button" class="btnSecondary btnSm" style="min-height:30px;padding:2px 8px;" data-qs-overs="${o}">${o}</button>`).join('')}
              </div>
              <input name="overs" id="qsOversInput" type="number" min="1" max="50" value="20" required>
            </label>
          </div>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Toss Winner</span>
              <select name="tossWinner" id="qsTossWinner">
                <option value="RDM">RDM</option>
                <option value="OPP">Opponent</option>
              </select>
            </label>
            <label class="fieldBlock"><span>Elected To</span>
              <select name="tossDecision" id="qsTossDecision">
                <option value="BAT">Bat First</option>
                <option value="BOWL">Bowl First</option>
              </select>
            </label>
          </div>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Batting First</span>
              <select name="battingSide" id="qsBattingSide">
                <option value="RDM">RDM Batting</option>
                <option value="OPP">Opponent Batting</option>
              </select>
            </label>
            <label class="fieldBlock"><span>Venue</span><input name="venueName" value="Mahuawan Ground"></label>
          </div>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Striker</span><input name="striker" list="rdmScorerPlayers" value="${escHtml(firstP)}" required></label>
            <label class="fieldBlock"><span>Non-Striker</span><input name="nonStriker" list="rdmScorerPlayers" value="${escHtml(secondP)}" required></label>
          </div>
          <label class="fieldBlock"><span>Opening Bowler</span><input name="bowler" list="rdmScorerPlayers" placeholder="Bowler name" value="Opponent Bowler 1" required></label>
          <datalist id="rdmScorerPlayers">${buildPlayerSuggestionOptions(null)}</datalist>
          <button type="submit" class="btnPrimary btnFull">Start Match &amp; Open Scorer</button>
        </form>
      </div>
      ${attachable.length ? `
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Resume / Score Existing Match</strong>
          <div class="stackList">
            ${attachable.slice(0, 10).map(m => `
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${escHtml(formatTextCase(m.opponent || 'Opponent'))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${escHtml(formatTextCase(m.matchStatus || m.status || 'Match'))} · ${escHtml(m.ourScore || '0/0')} vs ${escHtml(m.oppScore || '0/0')} · ${escHtml(m.date || 'Date TBA')}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${escHtml(m._docId)}">Resume</button>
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
    const oppName = formatTextCase(m.opponent || 'Opponent');
    const undoCount = loadUndoStack(activeDocId).length;
    const dlHtml = buildPlayerSuggestionOptions(live);
    const batKey = strat.batKey;
    const bowlKey = batKey === 'R' ? 'O' : 'R';
    const inactiveBatters = (live.bt[batKey] || []).filter(b => b.out === 'retired hurt' || (b.out === 'not out' && b.n !== live.str && b.n !== live.nstr));
    const prevBowlers = (live.bw[bowlKey] || []).map(b => b.n).filter(n => n && n.toLowerCase() !== (live.bwl || '').toLowerCase());
    const outNames = new Set((live.bt[batKey] || []).filter(b => b.out && b.out !== 'not out' && b.out !== 'retired hurt').map(b => b.n));
    const quickChips = getSquadQuickNames(live, outNames);

    const modBanner = extraMod !== 'NONE' ? `
      <div class="kdmModBanner">
        <div>
          <strong>${extraMod === 'WD' ? 'Wide Ball + Runs' : extraMod === 'NB' ? 'No Ball + Runs' : extraMod === 'B' ? 'Bye Runs' : 'Leg Bye Runs'}</strong>
          <span>Tap a run button below (${extraMod === 'WD' ? '0 = 1wd' : extraMod === 'NB' ? '0 = 1nb, 4 = 5nb' : '1–6 runs'})</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          ${extraMod === 'NB' ? `<button type="button" class="btnSecondary btnSm" id="btnToggleNbBye" style="min-height:32px;font-size:0.72rem;display:inline-flex;align-items:center;gap:4px;${nbByeFlag ? 'border-color:var(--brand-blue);color:var(--brand-text);' : ''}">${nbByeFlag ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Bye off NB' : 'Bat off NB'}</button>` : ''}
          <button type="button" class="btnSecondary btnSm" id="btnClearExtraMod" style="min-height:32px;display:inline-flex;align-items:center;gap:4px;"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>Normal</button>
        </div>
      </div>
    ` : '';

    const overCompletePrompt = strat.overJustCompleted ? `
      <div class="kdmOverPrompt">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">Over Complete! Select Next Bowler</strong>
          <span style="font-size:0.72rem;color:var(--ink-muted);">Strike auto-rotated</span>
        </div>
        ${prevBowlers.length ? `
          <div class="kdmChipRow" style="margin-bottom:6px;">
            ${prevBowlers.slice(0, 6).map(n => `<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${escHtml(n)}">${escHtml(n)}</button>`).join('')}
          </div>
        ` : ''}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    ` : '';

    const activeEditTitle = editSlot === 'STR' ? `Edit / Change Striker (${live.str || 'TBA'})`
      : editSlot === 'NSTR' ? `Edit / Change Non-Striker (${live.nstr || 'TBA'})`
      : editSlot === 'BWL' ? `Edit / Change Bowler (${live.bwl || 'TBA'})` : '';

    const editPopoverHtml = editSlot ? `
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${escHtml(activeEditTitle)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot" aria-label="Close edit" style="width:30px;height:30px;min-height:30px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${escHtml(editSlot === 'STR' ? live.str : editSlot === 'NSTR' ? live.nstr : live.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${quickChips.length ? `
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${quickChips.slice(0, 8).map(n => `<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${escHtml(n)}">${escHtml(n)}</button>`).join('')}
          </div>
        ` : ''}
        <div class="liveActionBar" style="margin-top:0;">
          <button type="button" class="btnPrimary btnSm" id="btnEditSlotRename">Rename Current</button>
          <button type="button" class="btnSecondary btnSm" id="btnEditSlotReplace">Switch Player</button>
        </div>
      </div>
    ` : '';

    return `
      <datalist id="rdmScorerPlayers">${dlHtml}</datalist>

      <div class="scorerPanelBox kdmScoreHero" style="padding:10px 12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${live.inn} · ${live.bat === 'RDM' ? 'RDM Batting' : `${escHtml(oppName)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${live.ov} Ov${live.tgt > 0 ? ` · Target ${live.tgt}` : ''}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${escHtml(strat.ourDisplay)}</span>
          <span>${escHtml(oppName)}: ${escHtml(strat.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${strat.tone === 'win' ? 'is-win' : strat.tone === 'loss' ? 'is-loss' : ''}">
          <div class="liveStrategyEquation">${escHtml(strat.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${escHtml(strat.crrText)}${strat.target > 0 ? ` · RRR ${escHtml(strat.rrrText)}` : ''} · P'ship ${live.pt.r} (${live.pt.b}b)</div>
        </div>
        ${live.co.length ? `<div class="liveOverRow"><span class="liveOverLabel">This Over (${live.cor || 0}r)</span>${live.co.map(renderBallChipHtml).join('')}</div>` : ''}
      </div>

      ${overCompletePrompt}

      <div class="kdmCreaseStrip">
        <button type="button" class="kdmCreaseTapCell ${editSlot === 'STR' ? 'is-editing' : ''}" data-tap-edit-slot="STR">
          <div class="kdmCreaseTop"><span>Striker *</span><small class="kdmEditHint"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Tap to edit</small></div>
          <strong>${escHtml(live.str || 'Select Striker')}</strong>
          <div class="kdmCreaseStat num">${strat.strikerRow ? `${strat.strikerRow.r} (${strat.strikerRow.b}) · ${strat.strikerRow.f4}×4 ${strat.strikerRow.f6}×6` : '0 (0)'}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${editSlot === 'NSTR' ? 'is-editing' : ''}" data-tap-edit-slot="NSTR">
          <div class="kdmCreaseTop"><span>Non-Striker</span><small class="kdmEditHint"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Tap to edit</small></div>
          <strong>${escHtml(live.nstr || 'Select Non-Striker')}</strong>
          <div class="kdmCreaseStat num">${strat.nonStrikerRow ? `${strat.nonStrikerRow.r} (${strat.nonStrikerRow.b}) · ${strat.nonStrikerRow.f4}×4 ${strat.nonStrikerRow.f6}×6` : '0 (0)'}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${editSlot === 'BWL' ? 'is-editing' : ''}" data-tap-edit-slot="BWL">
          <div class="kdmCreaseTop"><span>Bowler</span><small class="kdmEditHint"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Change</small></div>
          <strong>${escHtml(live.bwl || 'Select Bowler')}</strong>
          <div class="kdmCreaseStat num">${strat.bowlerRow ? `${ballsToOvers(strat.bowlerRow.b)}-${strat.bowlerRow.m}-${strat.bowlerRow.r}-${strat.bowlerRow.w}` : '0.0-0-0-0'}</div>
        </button>
      </div>

      ${editPopoverHtml}
      ${modBanner}

      <div class="scorerPadGrid">
        <button type="button" class="scorerBtn" data-score-runs="0">${extraMod === 'NONE' ? '0' : '+0'}</button>
        <button type="button" class="scorerBtn" data-score-runs="1">${extraMod === 'NONE' ? '1' : '+1'}</button>
        <button type="button" class="scorerBtn" data-score-runs="2">${extraMod === 'NONE' ? '2' : '+2'}</button>
        <button type="button" class="scorerBtn" data-score-runs="3">${extraMod === 'NONE' ? '3' : '+3'}</button>
        <button type="button" class="scorerBtn is-boundary" data-score-runs="4">${extraMod === 'NONE' ? '4' : '+4'}</button>
        <button type="button" class="scorerBtn is-six" data-score-runs="6">${extraMod === 'NONE' ? '6' : '+6'}</button>
      </div>

      <div class="kdmExtrasBar">
        <button type="button" class="scorerBtn is-extra ${extraMod === 'WD' ? 'is-activeMod' : ''}" data-toggle-extra="WD">Wide</button>
        <button type="button" class="scorerBtn is-extra ${extraMod === 'NB' ? 'is-activeMod' : ''}" data-toggle-extra="NB">No Ball</button>
        <button type="button" class="scorerBtn is-extra ${extraMod === 'B' ? 'is-activeMod' : ''}" data-toggle-extra="B">Bye</button>
        <button type="button" class="scorerBtn is-extra ${extraMod === 'LB' ? 'is-activeMod' : ''}" data-toggle-extra="LB">Leg Bye</button>
        <button type="button" class="scorerBtn is-wicket" id="btnScrToggleWicket">WICKET</button>
        <button type="button" class="scorerBtn is-extra" id="btnScrUndo" ${undoCount ? '' : 'disabled'}>↶ Undo (${undoCount})</button>
      </div>

      <div class="kdmUtilityRow">
        <button type="button" class="btnSecondary btnSm" id="btnScrSwapStrike">⇄ Swap</button>
        <button type="button" class="btnSecondary btnSm" id="btnScrRetireToggle">Retire Hurt</button>
        <button type="button" class="btnSecondary btnSm" id="btnScrPenaltyToggle">+5 Penalty</button>
        <button type="button" class="btnSecondary btnSm" data-score-custom-5>5 Runs</button>
      </div>

      ${subPanel === 'WICKET' ? `
        <div class="scorerPanelBox" style="border-color:rgba(220,38,38,0.45);">
          <strong style="display:block;font-size:0.84rem;color:#dc2626;margin-bottom:8px;">Record Wicket</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Dismissal Type</span>
              <select id="scrDismissal">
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
            <label class="fieldBlock" id="scrOutBatterWrap" style="display:none;"><span>Who Got Out?</span>
              <select id="scrOutSide">
                <option value="STR">Striker (${escHtml(live.str || 'Striker')})</option>
                <option value="NSTR">Non-Striker (${escHtml(live.nstr || 'Non-Striker')})</option>
              </select>
            </label>
          </div>
          <div class="scorerCreaseGrid" style="margin-top:6px;">
            <label class="fieldBlock"><span>Fielder / Keeper (optional)</span><input id="scrFielder" list="rdmScorerPlayers" placeholder="Fielder name"></label>
            <label class="fieldBlock"><span>Runs on this ball</span>
              <select id="scrWicketRuns">
                <option value="0">0 runs</option>
                <option value="1">1 run (crossed)</option>
                <option value="2">2 runs</option>
                <option value="3">3 runs</option>
              </select>
            </label>
          </div>
          <div style="margin-top:6px;">
            <label class="fieldBlock"><span>Next Batter</span><input id="scrNextBatter" list="rdmScorerPlayers" placeholder="Incoming batter"></label>
            ${inactiveBatters.length ? `<div class="kdmChipRow" style="margin-top:4px;">${inactiveBatters.map(b => `<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${escHtml(b.n)}">${escHtml(b.n)} (resume)</button>`).join('')}</div>` : ''}
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnDanger btnSm" id="btnScrConfirmWicket">Confirm Wicket</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      ` : ''}

      ${subPanel === 'RETIRE' ? `
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Retire Hurt (No Wicket Lost)</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Retiring Batter</span>
              <select id="scrRetireWho">
                <option value="STR">Striker (${escHtml(live.str || 'Striker')})</option>
                <option value="NSTR">Non-Striker (${escHtml(live.nstr || 'Non-Striker')})</option>
              </select>
            </label>
            <label class="fieldBlock"><span>Replacement Batter</span><input id="scrRetireNext" list="rdmScorerPlayers" placeholder="Incoming batter"></label>
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmRetire">Confirm Retire Hurt</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      ` : ''}

      ${subPanel === 'PENALTY' ? `
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Award Penalty Runs</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Penalty Runs</span><input id="scrPenaltyRuns" type="number" min="1" max="20" value="5"></label>
            <label class="fieldBlock"><span>Reason (optional)</span><input id="scrPenaltyNote" placeholder="e.g. Helmet hit / Slow over rate"></label>
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmPenalty">Add Penalty Runs</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      ` : ''}

      ${subPanel === 'INNINGS' ? `
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Start 2nd Innings (Target ${(live.bat === 'RDM' ? live.s.R.r : live.s.O.r) + 1})</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>New Striker</span><input id="scrInnStriker" list="rdmScorerPlayers" placeholder="Striker"></label>
            <label class="fieldBlock"><span>New Non-Striker</span><input id="scrInnNonStriker" list="rdmScorerPlayers" placeholder="Non-striker"></label>
          </div>
          <label class="fieldBlock" style="margin-top:6px;"><span>Opening Bowler</span><input id="scrInnBowler" list="rdmScorerPlayers" placeholder="Bowler"></label>
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmInnings">Start 2nd Innings</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      ` : ''}

      ${subPanel === 'FINISH' ? `
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Complete Match &amp; Publish Result</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Result (Leave auto if blank)</span>
              <select id="scrFinishResult">
                <option value="">Auto Calculate Winner</option>
                <option value="RDM WON">RDM WON</option>
                <option value="RDM LOST">RDM LOST</option>
                <option value="TIE">TIE</option>
                <option value="NO RESULT">NO RESULT</option>
              </select>
            </label>
            <label class="fieldBlock"><span>Player of the Match</span><input id="scrFinishPotm" list="rdmScorerPlayers" value="${escHtml(m.potm || '')}" placeholder="e.g. Rehan Akhtar"></label>
          </div>
          ${!(m.statsSynced || (() => { try { return localStorage.getItem(`rdm_apk_stats_synced_${activeDocId}`) === '1'; } catch { return false; } })()) ? `
            <label class="checkboxField" style="margin:10px 0 8px;">
              <input type="checkbox" id="scrFinishAutoSync" checked>
              <span>Auto-Sync Batting &amp; Bowling Stats to PlayerStats</span>
            </label>
          ` : `<p class="sectionSub" style="margin:8px 0;color:var(--success-text);font-weight:700;">Career stats already synced for this match.</p>`}
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmFinish">Save &amp; Finish Match</button>
            <button type="button" class="btnSecondary btnSm" id="btnScrFinishPoster">Result Poster</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      ` : ''}

      <div class="liveActionBar" style="justify-content:space-between;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${live.inn === 1 ? `<button type="button" class="btnSecondary btnSm" id="btnScrSwitchInnings">2nd Innings</button>` : ''}
          <button type="button" class="btnSecondary btnSm" id="btnScrFinishToggle">Finish Match</button>
          <button type="button" class="btnSecondary btnSm" id="btnScrShare">Share</button>
        </div>
        <button type="button" class="btnGhost btnSm" id="btnScrViewPublic">Full Scorecard</button>
      </div>
    `;
  };

  openCustomSheet({
    title: 'Live Match Scorer',
    subtitle: 'Ball-by-ball console · Live Web & APK sync',
    wide: true,
    bodyHtml: activeDocId && getMatch() ? renderScorerConsole(getMatch()) : renderStartPicker(),
    onReady: (overlay, close) => {
      const bodyEl = overlay.querySelector('.customSheetBody');

      const refreshView = () => {
        const cur = activeDocId ? getMatch() : null;
        bodyEl.innerHTML = cur ? renderScorerConsole(cur) : renderStartPicker();
        bindBody();
      };

      const commitLive = async (nextLive, opts = {}) => {
        if (busy || !activeDocId) return;
        const cur = getMatch();
        if (!cur) return;
        busy = true;
        try {
          const patch = buildMatchLivePatch(cur, nextLive, opts);
          await adminSaveLiveMatch(activeDocId, patch);
          renderApp();
          refreshView();
          if (opts.complete) showToast('Match completed & synced live!');
        } catch (err) {
          if (isPermissionDeniedError(err)) {
            openConnectCloudSyncSheet(() => refreshView());
          } else {
            showToast(err?.message || 'Unable to sync ball');
          }
        } finally {
          busy = false;
        }
      };

      const bindBody = () => {
        const quickForm = bodyEl.querySelector('#liveQuickStartForm');
        if (quickForm) {
          bodyEl.querySelectorAll('[data-qs-overs]').forEach(btn => {
            btn.addEventListener('click', () => {
              const inp = bodyEl.querySelector('#qsOversInput');
              if (inp) inp.value = btn.dataset.qsOvers;
            });
          });
          const syncTossToBat = () => {
            const tw = bodyEl.querySelector('#qsTossWinner')?.value;
            const td = bodyEl.querySelector('#qsTossDecision')?.value;
            const bs = bodyEl.querySelector('#qsBattingSide');
            if (bs && tw && td) {
              bs.value = (tw === 'RDM' && td === 'BAT') || (tw === 'OPP' && td === 'BOWL') ? 'RDM' : 'OPP';
            }
          };
          bodyEl.querySelector('#qsTossWinner')?.addEventListener('change', syncTossToBat);
          bodyEl.querySelector('#qsTossDecision')?.addEventListener('change', syncTossToBat);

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
              activeDocId = await adminSaveLiveMatch(null, patch);
              renderApp();
              refreshView();
              showToast('Live match started!');
            } catch (err) {
              if (isPermissionDeniedError(err)) openConnectCloudSyncSheet(() => refreshView());
              else showToast(err?.message || 'Unable to start live match');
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

        // Tap-to-edit crease slots
        bodyEl.querySelectorAll('[data-tap-edit-slot]').forEach(btn => {
          btn.addEventListener('click', () => {
            const slot = btn.dataset.tapEditSlot;
            editSlot = editSlot === slot ? '' : slot;
            refreshView();
          });
        });
        bodyEl.querySelector('#btnCloseEditSlot')?.addEventListener('click', () => { editSlot = ''; refreshView(); });
        bodyEl.querySelectorAll('[data-fill-edit-name]').forEach(btn => {
          btn.addEventListener('click', () => {
            const inp = bodyEl.querySelector('#inpEditSlotName');
            if (inp) inp.value = btn.dataset.fillEditName;
          });
        });
        const applyEditSlot = async mode => {
          const nm = bodyEl.querySelector('#inpEditSlotName')?.value?.trim();
          if (!nm) { showToast('Enter a player name'); return; }
          const live = ensureLiveObj(cur);
          pushUndo(activeDocId, live);
          const next = renameOrReplaceLivePlayer(live, editSlot, nm, mode);
          editSlot = '';
          await commitLive(next);
          showToast(mode === 'RENAME' ? 'Player renamed' : 'Player switched');
        };
        bodyEl.querySelector('#btnEditSlotRename')?.addEventListener('click', () => applyEditSlot('RENAME'));
        bodyEl.querySelector('#btnEditSlotReplace')?.addEventListener('click', () => applyEditSlot('REPLACE'));

        // End-of-over bowler quick prompt
        bodyEl.querySelectorAll('[data-quick-next-bowler]').forEach(btn => {
          btn.addEventListener('click', async () => {
            const live = ensureLiveObj(cur);
            pushUndo(activeDocId, live);
            await commitLive(renameOrReplaceLivePlayer(live, 'BWL', btn.dataset.quickNextBowler, 'REPLACE'));
            showToast(`Bowler: ${btn.dataset.quickNextBowler}`);
          });
        });
        bodyEl.querySelector('#btnConfirmNextBowler')?.addEventListener('click', async () => {
          const nm = bodyEl.querySelector('#inpNextBowlerPrompt')?.value?.trim();
          if (!nm) { showToast('Select next bowler'); return; }
          const live = ensureLiveObj(cur);
          pushUndo(activeDocId, live);
          await commitLive(renameOrReplaceLivePlayer(live, 'BWL', nm, 'REPLACE'));
        });

        // Combinable extras toggle
        bodyEl.querySelectorAll('[data-toggle-extra]').forEach(btn => {
          btn.addEventListener('click', () => {
            const mod = btn.dataset.toggleExtra;
            extraMod = extraMod === mod ? 'NONE' : mod;
            if (extraMod !== 'NB') nbByeFlag = false;
            refreshView();
          });
        });
        bodyEl.querySelector('#btnClearExtraMod')?.addEventListener('click', () => { extraMod = 'NONE'; nbByeFlag = false; refreshView(); });
        bodyEl.querySelector('#btnToggleNbBye')?.addEventListener('click', () => { nbByeFlag = !nbByeFlag; refreshView(); });

        // Run buttons (apply active extra modifier if set!)
        bodyEl.querySelectorAll('[data-score-runs]').forEach(btn => {
          btn.addEventListener('click', async () => {
            const runs = Number(btn.dataset.scoreRuns) || 0;
            if ((extraMod === 'B' || extraMod === 'LB') && runs === 0) {
              showToast('Bye/Leg Bye needs at least 1 run');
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

        bodyEl.querySelector('[data-score-custom-5]')?.addEventListener('click', async () => {
          const live = ensureLiveObj(cur);
          pushUndo(activeDocId, live);
          const next = recordLiveBall(live, { runs: 5, extraType: extraMod, nbBye: nbByeFlag });
          extraMod = 'NONE';
          nbByeFlag = false;
          await commitLive(next);
        });

        bodyEl.querySelector('#btnScrSwapStrike')?.addEventListener('click', async () => {
          const live = ensureLiveObj(cur);
          pushUndo(activeDocId, live);
          await commitLive(swapLiveStrike(live));
        });

        bodyEl.querySelector('#btnScrUndo')?.addEventListener('click', async () => {
          const arr = loadUndoStack(activeDocId);
          const prevJson = arr.pop();
          if (!prevJson) return;
          saveUndoStack(activeDocId, arr);
          await commitLive(JSON.parse(prevJson));
          showToast('Undid last action');
        });

        bodyEl.querySelectorAll('[data-close-subpanel]').forEach(btn => {
          btn.addEventListener('click', () => { subPanel = ''; refreshView(); });
        });

        bodyEl.querySelector('#btnScrToggleWicket')?.addEventListener('click', () => {
          subPanel = subPanel === 'WICKET' ? '' : 'WICKET';
          refreshView();
        });
        bodyEl.querySelector('#scrDismissal')?.addEventListener('change', e => {
          const wrap = bodyEl.querySelector('#scrOutBatterWrap');
          if (wrap) wrap.style.display = e.target.value === 'run out' ? 'block' : 'none';
        });
        bodyEl.querySelectorAll('[data-fill-next-batter]').forEach(btn => {
          btn.addEventListener('click', () => {
            const inp = bodyEl.querySelector('#scrNextBatter');
            if (inp) inp.value = btn.dataset.fillNextBatter;
          });
        });
        bodyEl.querySelector('#btnScrConfirmWicket')?.addEventListener('click', async () => {
          const live = ensureLiveObj(cur);
          const dismissal = bodyEl.querySelector('#scrDismissal')?.value || 'b';
          const outSide = bodyEl.querySelector('#scrOutSide')?.value || 'STR';
          const fielder = bodyEl.querySelector('#scrFielder')?.value?.trim() || '';
          const runs = Number(bodyEl.querySelector('#scrWicketRuns')?.value) || 0;
          const nextBatter = bodyEl.querySelector('#scrNextBatter')?.value?.trim() || '';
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

        bodyEl.querySelector('#btnScrRetireToggle')?.addEventListener('click', () => {
          subPanel = subPanel === 'RETIRE' ? '' : 'RETIRE';
          refreshView();
        });
        bodyEl.querySelector('#btnScrConfirmRetire')?.addEventListener('click', async () => {
          const live = ensureLiveObj(cur);
          const who = bodyEl.querySelector('#scrRetireWho')?.value || 'STR';
          const nextBatter = bodyEl.querySelector('#scrRetireNext')?.value?.trim() || '';
          pushUndo(activeDocId, live);
          subPanel = '';
          await commitLive(retireLiveBatter(live, { who, nextBatter }));
        });

        bodyEl.querySelector('#btnScrPenaltyToggle')?.addEventListener('click', () => {
          subPanel = subPanel === 'PENALTY' ? '' : 'PENALTY';
          refreshView();
        });
        bodyEl.querySelector('#btnScrConfirmPenalty')?.addEventListener('click', async () => {
          const live = ensureLiveObj(cur);
          const runs = Math.max(1, Number(bodyEl.querySelector('#scrPenaltyRuns')?.value) || 5);
          const note = bodyEl.querySelector('#scrPenaltyNote')?.value?.trim() || '';
          pushUndo(activeDocId, live);
          subPanel = '';
          await commitLive(recordLiveBall(live, { runs, extraType: 'PEN', commentary: note ? `Penalty +${runs} (${note})` : '' }));
        });

        bodyEl.querySelector('#btnScrSwitchInnings')?.addEventListener('click', () => {
          subPanel = subPanel === 'INNINGS' ? '' : 'INNINGS';
          refreshView();
        });
        bodyEl.querySelector('#btnScrConfirmInnings')?.addEventListener('click', async () => {
          const live = ensureLiveObj(cur);
          pushUndo(activeDocId, live);
          subPanel = '';
          const next = switchLiveInnings(live, {
            striker: bodyEl.querySelector('#scrInnStriker')?.value?.trim() || '',
            nonStriker: bodyEl.querySelector('#scrInnNonStriker')?.value?.trim() || '',
            bowler: bodyEl.querySelector('#scrInnBowler')?.value?.trim() || ''
          });
          await commitLive(next);
          showToast('2nd Innings started');
        });

        bodyEl.querySelector('#btnScrFinishToggle')?.addEventListener('click', () => {
          subPanel = subPanel === 'FINISH' ? '' : 'FINISH';
          refreshView();
        });
        bodyEl.querySelector('#btnScrFinishPoster')?.addEventListener('click', async () => {
          try {
            await downloadMatchPosterCard({ match: cur, liveState: ensureLiveObj(cur), brandLogo: currentLogo() });
          } catch (_) {
            showToast('Unable to export match poster');
          }
        });
        bodyEl.querySelector('#btnScrConfirmFinish')?.addEventListener('click', async () => {
          const live = ensureLiveObj(cur);
          const resVal = bodyEl.querySelector('#scrFinishResult')?.value || '';
          const potmVal = bodyEl.querySelector('#scrFinishPotm')?.value?.trim() || '';
          const autoSyncChecked = Boolean(bodyEl.querySelector('#scrFinishAutoSync')?.checked);
          let alreadySynced = Boolean(cur.statsSynced);
          try {
            if (!alreadySynced && localStorage.getItem(`rdm_apk_stats_synced_${activeDocId}`) === '1') alreadySynced = true;
          } catch (_) {}
          subPanel = '';
          const patch = buildMatchLivePatch(cur, live, { complete: true, result: resVal, potm: potmVal });
          if (autoSyncChecked && !alreadySynced) {
            patch.statsSynced = true;
            patch.note = cur.note || '';
          }
          try {
            await adminSaveLiveMatch(activeDocId, patch);
            if (autoSyncChecked && !alreadySynced) {
              const plan = computeAutoStatsSyncPlan({ match: cur, liveState: live, players: state.players, stats: state.stats });
              for (const u of plan) {
                await adminUpsertDoc('PlayerStats', u.playerId, u.payload);
              }
              try { localStorage.setItem(`rdm_apk_stats_synced_${activeDocId}`, '1'); } catch (_) {}
              if (plan.length) showToast(`Match finished · ${plan.length} player stats synced!`);
              else showToast('Match completed & synced live!');
            } else {
              showToast('Match completed & synced live!');
            }
            renderApp();
            close();
          } catch (err) {
            if (isPermissionDeniedError(err)) openConnectCloudSyncSheet(() => refreshView());
            else showToast(err?.message || 'Unable to finish match');
          }
        });

        bodyEl.querySelector('#btnScrShare')?.addEventListener('click', () => {
          shareMatchSummaryCard(cur, computeLiveMatchStrategy(cur));
        });

        bodyEl.querySelector('#btnScrViewPublic')?.addEventListener('click', () => {
          close();
          openLiveScorecardSheet(activeDocId);
        });
      };

      bindBody();
    }
  });
}

async function openNativeUpdateFlow(upd) {
  const native = isNativeAndroid();
  const canInstall = native ? await canInstallNativeApk() : true;
  openAppUpdateSheet({
    currentVersion: upd.currentVersion,
    currentCode: upd.currentCode,
    latestVersion: upd.latestVersion,
    latestCode: upd.latestCode,
    notes: upd.notes,
    forceUpdate: upd.forceUpdate,
    isNative: native,
    needsInstallPermission: native && !canInstall,
    onOpenPermissionSettings: () => openApkInstallPermissionSettings(),
    onSubscribeProgress: cb => onApkDownloadProgress(cb),
    onDownload: async () => {
      if (native) {
        return await downloadAndInstallNativeApk(upd.apkUrl || currentApkUrl());
      }
      downloadApkFile(upd.apkUrl || currentApkUrl());
      showToast(`Downloading RDM Official APK v${upd.latestVersion}...`);
      return { started: true };
    }
  });
}

async function maybeShowAppUpdatePopup(manual = false) {
  const upd = evaluateAvailableUpdate();
  if (!upd.hasUpdate) {
    if (manual) {
      showToast(`You are on the latest version (v${upd.currentVersion} · Code ${upd.currentCode})`);
    }
    return false;
  }
  const outcome = await promptApkUpdateIfOutdated({
    checkResult: upd,
    forcePrompt: manual,
    onPrompt: nextUpd => openNativeUpdateFlow(nextUpd)
  });
  return Boolean(outcome?.prompted);
}

/* ==================== BOOTSTRAP & 1-STEP PHONE NAVIGATION ==================== */

function handleHardwareBack() {
  if (stepBackOne()) return;

  const now = Date.now();
  if (now - ui.lastBackPressAt < 2000) {
    exitNativeApp();
    return;
  }
  ui.lastBackPressAt = now;
  showToast('Press back again to exit RDM Official');
}

function initWelcomeSplash() {
  const splash = document.getElementById('rdmWelcomeSplash');
  if (!splash) return;
  const dismiss = () => {
    if (!splash || splash.dataset.done === '1') return;
    splash.dataset.done = '1';
    splash.classList.add('is-leaving');
    setTimeout(() => {
      try { splash.remove(); } catch (_) {}
    }, 380);
  };
  splash.addEventListener('click', dismiss, { once: true });
  const reduceMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(dismiss, reduceMotion ? 60 : 650);
}

function refreshAlertButtonDot() {
  const btn = document.getElementById('btnOpenAlerts');
  if (!btn) return;
  const count = getUnreadAlertCount();
  let dot = btn.querySelector('.topAlertDot');
  if (count > 0 && !dot) {
    dot = document.createElement('span');
    dot.className = 'topAlertDot';
    dot.setAttribute('aria-hidden', 'true');
    btn.appendChild(dot);
  } else if (count === 0 && dot) {
    dot.remove();
  }
}

async function bootstrap() {
  applyTheme(ui.theme);
  setPremiumSelectAvatarResolver(val => {
    const p = (state.players || []).find(x => String(x?.id || '') === String(val || '').trim());
    return p?.image ? resolvePlayerImage(p.image) : '';
  });
  initPremiumSelectSystem();
  initWelcomeSplash();
  requestAnimationFrame(() => hideNativeSplash());

  if (PORTAL_ENABLED) {
    try {
      const rawKey = new URLSearchParams(window.location.search).get('key') || '';
      if (rawKey.trim()) {
        const resolved = await resolvePortalKey(rawKey);
        if (resolved?.role === 'admin') {
          ui.portalMode = 'admin';
          ui.screen = 'portalAuth';
        } else if (resolved?.role === 'player' && resolved.playerId) {
          ui.portalMode = 'player';
          ui.portalPlayerId = resolved.playerId;
          ui.screen = 'playerPortal';
        }
      }
    } catch (_) {}
  }

  // Initialize root route cleanly in history stack (standard app back behavior)
  const initialRoute = snapshotRoute();
  navStack.length = 0;
  if (initialRoute.screen === 'public' && (initialRoute.publicTab || 'home') !== 'home') {
    navStack.push({ ...initialRoute, screen: 'public', publicTab: 'home', detailPlayerId: null }, initialRoute);
  } else {
    navStack.push(initialRoute);
  }
  try {
    window.history.replaceState({ rdmIdx: navStack.length - 1 }, '', buildRouteHash(initialRoute));
  } catch (_) {}

  window.addEventListener('popstate', () => {
    if (hasOpenOverlay()) {
      closeTopOverlay();
      try {
        window.history.pushState({ rdmIdx: navStack.length - 1 }, '', buildRouteHash(navStack[navStack.length - 1]));
      } catch (_) {}
      return;
    }
    if (ui.drawerOpen) {
      setDrawerOpen(false);
      try {
        window.history.pushState({ rdmIdx: navStack.length - 1 }, '', buildRouteHash(navStack[navStack.length - 1]));
      } catch (_) {}
      return;
    }
    if (navStack.length > 1) {
      navStack.pop();
      applyRouteSnapshot(navStack[navStack.length - 1]);
    }
  });

  await initNativeShell(handleHardwareBack);
  canUseBiometricUnlock().then(avail => {
    ui.biometricAvailable = Boolean(avail);
  }).catch(() => {});

  window.addEventListener('rdm-pwa-ready', () => {
    if (ui.screen === 'subpage' && ui.morePage === 'download') {
      renderApp();
    }
  });

  await loadClubData();

  const checkInitialPermissions = async () => {
    try {
      await syncNativeNotificationBaseline();
      if (!shouldAutoPromptPermissions()) return;
      const perms = await getAllAppPermissions();
      if (perms.allRuntimeGranted) {
        markPermissionPromptSeen();
        return;
      }
      if (isNativeAndroid()) {
        markPermissionPromptSeen();
        await requestAllAppPermissions();
      }
      return;
    } catch (_) {}
  };

  window.addEventListener('rdm-alerts-updated', refreshAlertButtonDot);

  let lastAutoCheckAt = Date.now();
  let pendingRealtimeRender = false;
  syncRealtimeNotifications(state).catch(() => {});
  checkInitialPermissions();

  runAutomaticAppUpdates().then(res => {
    if (res?.otaResult?.updated) {
      showToast(`Updated silently to v${res.otaResult.otaVersion || ''}`);
    }
    maybeShowAppUpdatePopup(false);
  }).catch(() => {});

  subscribeAppResume(() => {
    loadClubData().then(() => {
      syncRealtimeNotifications(state).catch(() => {});
      if (!hasOpenOverlay()) renderApp();
      else pendingRealtimeRender = true;
    }).catch(() => {});
    const now = Date.now();
    if (now - lastAutoCheckAt < 30000) return;
    lastAutoCheckAt = now;
    runAutomaticAppUpdates().then(() => {
      maybeShowAppUpdatePopup(false);
    }).catch(() => {});
  });

  window.addEventListener('online', () => {
    flushPendingSyncQueue().catch(() => {});
    loadClubData().then(() => {
      syncRealtimeNotifications(state).catch(() => {});
      if (!hasOpenOverlay()) renderApp();
      else pendingRealtimeRender = true;
    }).catch(() => {});
  });

  window.addEventListener('offline', () => {
    if (!hasOpenOverlay()) renderApp();
  });

  window.addEventListener('rdm-sync-queue-changed', () => {
    if (!hasOpenOverlay()) renderApp();
  });

  window.addEventListener('rdm-overlay-closed', () => {
    if (pendingRealtimeRender && !hasOpenOverlay()) {
      pendingRealtimeRender = false;
      renderApp();
      maybeShowAppUpdatePopup(false);
    }
  });

  subscribeClubDataRealtime(() => {
    syncRealtimeNotifications(state).catch(() => {});
    const activeEl = document.activeElement;
    const isTyping = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.tagName === 'SELECT');
    if (!hasOpenOverlay() && !isTyping) {
      pendingRealtimeRender = false;
      renderApp();
      maybeShowAppUpdatePopup(false);
    } else {
      pendingRealtimeRender = true;
    }
  });

  subscribeAuthChanges(({ role, playerId, verified }) => {
    if (verified && role === 'player' && playerId) {
      ui.portalPlayerId = playerId;
      if (ui.screen === 'playerAuth') {
        ui.portalMode = 'player';
        navigateTo({ screen: 'playerPortal' }, { replace: true });
        hideNativeSplash();
        return;
      }
    }
    if (ui.portalMode === 'admin') {
      if (verified && role === 'admin') {
        navigateTo({ screen: 'admin', adminTab: 'overview' }, { replace: true });
      } else {
        navigateTo({ screen: 'portalAuth' }, { replace: true });
      }
    } else if (ui.screen === 'portalAuth' && verified && role === 'admin') {
      navigateTo({ screen: 'admin', adminTab: 'overview' }, { replace: true });
    } else if (ui.screen === 'admin' && !(verified && role === 'admin')) {
      navigateTo({ screen: 'portalAuth' }, { replace: true });
    } else if (ui.screen === 'playerPortal' && !isVerifiedPlayer(ui.portalPlayerId || getVerifiedPlayerId())) {
      navigateTo({ screen: 'playerAuth', playerAuthSelectedId: ui.portalPlayerId || getVerifiedPlayerId() || 'RDM001' }, { replace: true });
    } else {
      renderApp();
    }
    hideNativeSplash();
  });

  setTimeout(() => hideNativeSplash(), 1200);
}

window.addEventListener('unhandledrejection', event => {
  const err = event?.reason;
  const code = String(err?.code || '').toLowerCase();
  const msg = String(err?.message || err || '').toLowerCase();
  if (code === 'auth/network-request-failed' || msg.includes('auth/network-request-failed')) {
    event.preventDefault();
  }
});

document.addEventListener('selectstart', event => {
  const t = event.target;
  if (!t || typeof t.closest !== 'function') return;
  if (t.closest('input, textarea, [contenteditable="true"], [contenteditable=""], .allow-select')) return;
  event.preventDefault();
});

bootstrap();
initApkDeskDecor();

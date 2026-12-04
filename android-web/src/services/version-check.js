import {
  APP_BUILD_INFO,
  CLUB_INFO,
  REMOTE_METADATA_JSON_URL,
  compareVersions
} from '../data/roster.js';
import {
  getNativeAppVersionInfo,
  isNativePlatform
} from './native-bridge.js';

export const WEBSITE_METADATA_URL = REMOTE_METADATA_JSON_URL;

function safeUrl(value, fallback) {
  const clean = String(value || '').trim();
  return /^https?:\/\//i.test(clean) ? clean : fallback;
}

function toValidVersionCode(value) {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : 0;
}

function getDismissKey(latestVersion, latestCode) {
  const ver = String(latestVersion || '').trim() || '0.0.0';
  const code = toValidVersionCode(latestCode);
  return `rdm-dismiss-update-${ver}-${code}`;
}

export function parseMetadataVersionPayload(data, fallback = {}) {
  if (!data || typeof data !== 'object') return null;

  const rawCode =
    data.versionCode ??
    data.apkVersionCode ??
    data.androidVersionCode ??
    data.appVersionCode ??
    data.version?.versionCode;
  const parsedCode = toValidVersionCode(rawCode);

  const rawName =
    data.versionName ??
    data.apkVersionName ??
    data.appVersion ??
    data.version?.versionName;
  const parsedName = String(rawName || '').trim();

  if (!parsedCode && !parsedName) return null;

  const fallbackName = String(fallback.versionName || APP_BUILD_INFO.versionName).trim();
  const fallbackCode = toValidVersionCode(fallback.versionCode) || APP_BUILD_INFO.versionCode;

  return {
    versionCode: parsedCode || fallbackCode,
    versionName: parsedName || fallbackName,
    apkDownloadUrl: safeUrl(
      data.apkDownloadUrl || data.downloadUrl || data.apkUrl,
      fallback.apkDownloadUrl || CLUB_INFO.apkDownloadUrl
    ),
    apkReleasesUrl: safeUrl(
      data.apkReleasesUrl || data.releasesUrl,
      fallback.apkReleasesUrl || CLUB_INFO.apkReleasesUrl
    ),
    notes: String(data.notes || data.updateNotes || '').trim(),
    forceUpdate: Boolean(data.forceUpdate),
    source: 'metadata.json'
  };
}

export function resolveMetadataCandidateUrls({
  metadataUrl = WEBSITE_METADATA_URL,
  isNative = isNativePlatform(),
  protocol = typeof window !== 'undefined' ? window.location.protocol : '',
  hostname = typeof window !== 'undefined' ? window.location.hostname : '',
  cacheBust = Date.now()
} = {}) {
  const remoteBase = safeUrl(metadataUrl, WEBSITE_METADATA_URL);
  const appendBust = url => `${url}${url.includes('?') ? '&' : '?'}t=${cacheBust}`;
  const urls = [];

  const isLocalNativeOrigin =
    isNative ||
    /^capacitor:/i.test(protocol) ||
    (hostname === 'localhost' && !protocol.startsWith('http:')) ||
    (isNative && hostname === 'localhost');

  // Inside the installed APK, fetch directly from the website's hosted metadata.json first.
  // On regular web origins (preview / website), check same-origin ./metadata.json first, then remote.
  if (!isLocalNativeOrigin && /^https?:$/i.test(protocol)) {
    urls.push(appendBust('./metadata.json'));
  }

  urls.push(appendBust(remoteBase));
  return [...new Set(urls)];
}

export async function fetchWebsiteMetadataVersion({
  metadataUrl = WEBSITE_METADATA_URL,
  fetchImpl = typeof fetch === 'function' ? fetch : null,
  timeoutMs = 5500,
  isNative = isNativePlatform(),
  fallback = APP_BUILD_INFO
} = {}) {
  if (typeof fetchImpl !== 'function') return null;

  const urls = resolveMetadataCandidateUrls({ metadataUrl, isNative });
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

  try {
    for (const url of urls) {
      try {
        const res = await fetchImpl(url, {
          cache: 'no-store',
          signal: controller?.signal
        });
        if (!res || !res.ok) continue;
        const json = await res.json();
        const parsed = parseMetadataVersionPayload(json, fallback);
        if (parsed) {
          return {
            ...parsed,
            fetchedFrom: url.split('?')[0]
          };
        }
      } catch (_) {}
    }
  } finally {
    if (timer) clearTimeout(timer);
  }

  return null;
}

export function isApkVersionOutdated({
  installedVersionCode = APP_BUILD_INFO.versionCode,
  installedVersionName = APP_BUILD_INFO.versionName,
  remoteVersionCode = 0,
  remoteVersionName = ''
} = {}) {
  const installedCode = Number(installedVersionCode) || 0;
  const latestCode = Number(remoteVersionCode) || 0;

  if (latestCode > 0 && installedCode > 0) {
    if (latestCode > installedCode) return true;
    if (latestCode < installedCode) return false;
  }

  if (remoteVersionName && installedVersionName) {
    return compareVersions(installedVersionName, remoteVersionName) < 0;
  }

  return false;
}

export async function checkApkVersionUpdate({
  metadataUrl = WEBSITE_METADATA_URL,
  fetchImpl = typeof fetch === 'function' ? fetch : null,
  timeoutMs = 5500,
  getInstalledInfo = getNativeAppVersionInfo,
  installedFallback = APP_BUILD_INFO,
  isNative = isNativePlatform()
} = {}) {
  const nativeInfo = await Promise.resolve()
    .then(() => (typeof getInstalledInfo === 'function' ? getInstalledInfo() : null))
    .catch(() => null);

  const installedVersionCode =
    toValidVersionCode(nativeInfo?.versionCode) ||
    toValidVersionCode(installedFallback?.versionCode) ||
    APP_BUILD_INFO.versionCode;
  const installedVersionName =
    String(nativeInfo?.versionName || installedFallback?.versionName || APP_BUILD_INFO.versionName).trim();

  const remote = await fetchWebsiteMetadataVersion({
    metadataUrl,
    fetchImpl,
    timeoutMs,
    isNative,
    fallback: {
      versionCode: installedVersionCode,
      versionName: installedVersionName,
      apkDownloadUrl: CLUB_INFO.apkDownloadUrl,
      apkReleasesUrl: CLUB_INFO.apkReleasesUrl
    }
  });

  if (!remote) {
    return {
      ok: false,
      hasUpdate: false,
      installedVersionCode,
      installedVersionName,
      currentCode: installedVersionCode,
      currentVersion: installedVersionName,
      latestVersionCode: installedVersionCode,
      latestVersionName: installedVersionName,
      latestCode: installedVersionCode,
      latestVersion: installedVersionName,
      apkUrl: CLUB_INFO.apkDownloadUrl,
      releasesUrl: CLUB_INFO.apkReleasesUrl,
      notes: '',
      forceUpdate: false,
      otaBuild: Number(nativeInfo?.otaBuild) || 0,
      otaVersion: String(nativeInfo?.otaVersion || ''),
      canInstallPackages: Boolean(nativeInfo?.canInstallPackages),
      source: 'metadata.json',
      fetchedFrom: ''
    };
  }

  const hasUpdate = isApkVersionOutdated({
    installedVersionCode,
    installedVersionName,
    remoteVersionCode: remote.versionCode,
    remoteVersionName: remote.versionName
  });

  return {
    ok: true,
    hasUpdate,
    installedVersionCode,
    installedVersionName,
    currentCode: installedVersionCode,
    currentVersion: installedVersionName,
    latestVersionCode: remote.versionCode,
    latestVersionName: remote.versionName,
    latestCode: remote.versionCode,
    latestVersion: remote.versionName,
    apkUrl: remote.apkDownloadUrl,
    releasesUrl: remote.apkReleasesUrl,
    notes:
      remote.notes ||
      'A newer version of RDM Official Android APK is ready to download and install.',
    forceUpdate: Boolean(remote.forceUpdate),
    otaBuild: Number(nativeInfo?.otaBuild) || 0,
    otaVersion: String(nativeInfo?.otaVersion || ''),
    canInstallPackages: Boolean(nativeInfo?.canInstallPackages),
    source: 'metadata.json',
    fetchedFrom: remote.fetchedFrom || WEBSITE_METADATA_URL
  };
}

export function wasApkUpdateDismissed(updateInfo, storage = typeof sessionStorage !== 'undefined' ? sessionStorage : null) {
  if (!updateInfo || !storage) return false;
  try {
    const codeKey = getDismissKey(updateInfo.latestVersion || updateInfo.latestVersionName, updateInfo.latestCode || updateInfo.latestVersionCode);
    const legacyKey = `rdm-dismiss-update-${updateInfo.latestVersion || updateInfo.latestVersionName}`;
    return storage.getItem(codeKey) === '1' || storage.getItem(legacyKey) === '1';
  } catch (_) {
    return false;
  }
}

export function markApkUpdateDismissed(updateInfo, storage = typeof sessionStorage !== 'undefined' ? sessionStorage : null) {
  if (!updateInfo || !storage) return;
  try {
    const ver = updateInfo.latestVersion || updateInfo.latestVersionName || '0.0.0';
    const code = updateInfo.latestCode || updateInfo.latestVersionCode || 0;
    storage.setItem(getDismissKey(ver, code), '1');
    storage.setItem(`rdm-dismiss-update-${ver}`, '1');
  } catch (_) {}
}

export async function promptApkUpdateIfOutdated({
  checkResult = null,
  forcePrompt = false,
  onPrompt,
  storage = typeof sessionStorage !== 'undefined' ? sessionStorage : null,
  ...checkOptions
} = {}) {
  const result = checkResult || (await checkApkVersionUpdate(checkOptions));
  if (!result || !result.hasUpdate) {
    return { prompted: false, result };
  }

  if (!forcePrompt && !result.forceUpdate && wasApkUpdateDismissed(result, storage)) {
    return { prompted: false, dismissed: true, result };
  }

  if (typeof onPrompt === 'function') {
    await onPrompt(result);
    return { prompted: true, result };
  }

  return { prompted: false, result };
}

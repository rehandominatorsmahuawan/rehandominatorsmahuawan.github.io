import { Capacitor, registerPlugin } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { Keyboard } from '@capacitor/keyboard';
import { Browser } from '@capacitor/browser';
import { getThemeInfo } from '../data/themes.js';

const RdmUpdater = Capacitor.isNativePlatform() ? registerPlugin('RdmUpdater') : null;

let backHandlerBound = false;
let deferredInstallPrompt = null;

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    window.dispatchEvent(new CustomEvent('rdm-pwa-ready'));
  });
}

export function isNativeAndroid() {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
}

export function isNativePlatform() {
  return Capacitor.isNativePlatform();
}

export function canInstallWebPwa() {
  return !Capacitor.isNativePlatform() && Boolean(deferredInstallPrompt);
}

export async function triggerWebPwaInstall() {
  if (!deferredInstallPrompt) return false;
  try {
    await deferredInstallPrompt.prompt();
    const res = await deferredInstallPrompt.userChoice;
    if (res?.outcome === 'accepted') {
      deferredInstallPrompt = null;
      return true;
    }
  } catch (_) {}
  return false;
}

export async function syncStatusBarTheme(themeKey = 'crimson') {
  const info = getThemeInfo(themeKey);
  const color = info.statusBg || '#F5F5F7';
  const meta = document.getElementById('rdmThemeMeta');
  if (meta) meta.content = color;

  if (!Capacitor.isNativePlatform()) return;
  try {
    await StatusBar.setOverlaysWebView({ overlay: false });
    await StatusBar.setBackgroundColor({ color });
    await StatusBar.setStyle({ style: info.dark ? Style.Dark : Style.Light });
  } catch (_) {}
}

export async function initNativeShell(onBackPress) {
  const savedTheme = localStorage.getItem('rdm-app-theme') || 'crimson';
  await syncStatusBarTheme(savedTheme);

  if (Capacitor.isNativePlatform()) {
    try {
      Keyboard.addListener('keyboardWillShow', () => {
        document.body.classList.add('keyboard-open');
        const active = document.activeElement;
        if (active && typeof active.scrollIntoView === 'function') {
          setTimeout(() => {
            try { active.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (_) {}
          }, 120);
        }
      });
      Keyboard.addListener('keyboardWillHide', () => {
        document.body.classList.remove('keyboard-open');
      });
    } catch (_) {}

    if (!backHandlerBound && typeof onBackPress === 'function') {
      backHandlerBound = true;
      try {
        CapApp.addListener('backButton', ({ canGoBack }) => {
          onBackPress({ canGoBack });
        });
      } catch (_) {}
    }
  }
}

export async function hideNativeSplash() {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await SplashScreen.hide({ fadeOutDuration: 220 });
  } catch (_) {}
}

export async function exitNativeApp() {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await CapApp.exitApp();
  } catch (_) {}
}

export async function openExternalUrl(url) {
  const safe = String(url || '').trim();
  if (!/^https?:\/\//i.test(safe)) return false;

  if (Capacitor.isNativePlatform()) {
    try {
      await Browser.open({ url: safe, presentationStyle: 'popover' });
      return true;
    } catch (_) {}
  }

  const a = document.createElement('a');
  a.href = safe;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  a.remove();
  return true;
}

export async function getNativeAppVersionInfo() {
  if (!isNativeAndroid() || !RdmUpdater) return null;
  try {
    return await RdmUpdater.getVersionInfo();
  } catch (_) {
    return null;
  }
}

export async function canInstallNativeApk() {
  if (!isNativeAndroid() || !RdmUpdater) return false;
  try {
    const res = await RdmUpdater.canInstallPackages();
    return Boolean(res?.allowed);
  } catch (_) {
    return false;
  }
}

export async function openApkInstallPermissionSettings() {
  if (!isNativeAndroid() || !RdmUpdater) return false;
  try {
    const res = await RdmUpdater.openInstallPermissionSettings();
    return Boolean(res?.opened);
  } catch (_) {
    return false;
  }
}

export async function checkAndApplyOtaUpdate(manifestUrl) {
  if (!isNativeAndroid() || !RdmUpdater) return { updated: false };
  try {
    return await RdmUpdater.checkAndApplyOta({ manifestUrl });
  } catch (err) {
    return { updated: false, error: err?.message || 'OTA check failed' };
  }
}

export async function downloadAndInstallNativeApk(url) {
  const safe = String(url || '').trim();
  if (!/^https:\/\//i.test(safe)) {
    throw new Error('HTTPS APK download URL is required.');
  }
  if (!isNativeAndroid() || !RdmUpdater) {
    throw new Error('Native APK updater is only available inside the Android app.');
  }
  return await RdmUpdater.downloadAndInstallApk({ url: safe });
}

export function onApkDownloadProgress(callback) {
  if (!isNativeAndroid() || !RdmUpdater || typeof callback !== 'function') {
    return () => {};
  }
  let listenerHandle = null;
  let cancelled = false;
  try {
    const promiseOrHandle = RdmUpdater.addListener('apkDownloadProgress', payload => {
      if (!cancelled) callback(payload || {});
    });
    Promise.resolve(promiseOrHandle).then(h => {
      if (cancelled) {
        try { h?.remove?.(); } catch (_) {}
      } else {
        listenerHandle = h;
      }
    }).catch(() => {});
  } catch (_) {}

  return () => {
    cancelled = true;
    try { listenerHandle?.remove?.(); } catch (_) {}
  };
}

export function subscribeAppResume(callback) {
  if (!Capacitor.isNativePlatform() || typeof callback !== 'function') {
    return () => {};
  }
  let listenerHandle = null;
  let cancelled = false;
  try {
    const p = CapApp.addListener('appStateChange', ({ isActive }) => {
      if (isActive && !cancelled) callback();
    });
    Promise.resolve(p).then(h => {
      if (cancelled) {
        try { h?.remove?.(); } catch (_) {}
      } else {
        listenerHandle = h;
      }
    }).catch(() => {});
  } catch (_) {}

  return () => {
    cancelled = true;
    try { listenerHandle?.remove?.(); } catch (_) {}
  };
}

export async function downloadApkFile(url) {
  const safe = String(url || '').trim();
  if (!/^https?:\/\//i.test(safe)) return false;

  if (isNativeAndroid() && RdmUpdater) {
    return await RdmUpdater.downloadAndInstallApk({ url: safe });
  }

  if (Capacitor.isNativePlatform()) {
    try {
      await Browser.open({ url: safe, presentationStyle: 'popover' });
      return true;
    } catch (_) {}
  }

  const a = document.createElement('a');
  a.href = safe;
  a.download = 'RDM-Official.apk';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  a.remove();
  return true;
}

function blobToDataUrl(blob) {
  return new Promise(resolve => {
    if (!blob || typeof FileReader === 'undefined') return resolve('');
    try {
      const fr = new FileReader();
      fr.onload = () => resolve(String(fr.result || ''));
      fr.onerror = () => resolve('');
      fr.readAsDataURL(blob);
    } catch (_) {
      resolve('');
    }
  });
}

function dataUrlToBlob(dataUrl, fallbackMime = 'image/png') {
  try {
    const parts = String(dataUrl || '').split(',');
    if (parts.length < 2) return null;
    const m = /^data:([^;]+);base64/i.exec(parts[0]);
    const mime = m ? m[1] : fallbackMime;
    const bin = atob(parts[1]);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  } catch (_) {
    return null;
  }
}

export async function saveImageToDeviceGallery({ dataUrl, blob = null, fileName = 'RDM-Player-Card.png', playerId = '' }) {
  const safeName = String(fileName || 'RDM-Player-Card.png').replace(/[^a-zA-Z0-9._-]/g, '_');
  const resolvedDataUrl = dataUrl || (blob ? await blobToDataUrl(blob) : '');
  const resolvedBlob = blob || (resolvedDataUrl ? dataUrlToBlob(resolvedDataUrl) : null);

  if (isNativeAndroid() && RdmUpdater && resolvedDataUrl) {
    try {
      const res = await RdmUpdater.saveImageToGallery({ dataUrl: resolvedDataUrl, fileName: safeName });
      if (res?.saved) {
        return {
          ok: true,
          method: res.shared ? 'share' : 'gallery',
          fileName: res.fileName || safeName
        };
      }
    } catch (_) {
      // Older native APK shell without saveImageToGallery — try JavascriptInterface or File Share next
    }
  }

  if (typeof window !== 'undefined' && window.RdmAndroidBridge?.saveImageToGallery && resolvedDataUrl) {
    try {
      const ok = window.RdmAndroidBridge.saveImageToGallery(resolvedDataUrl, safeName);
      if (ok) {
        return { ok: true, method: 'gallery', fileName: safeName };
      }
    } catch (_) {}
  }

  // Try system Share Sheet with File where supported (PWA / mobile Chrome / capable WebViews)
  if (resolvedBlob && typeof File !== 'undefined' && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = new File([resolvedBlob], safeName, { type: resolvedBlob.type || 'image/png' });
      const canShareFiles = typeof navigator.canShare !== 'function' || navigator.canShare({ files: [file] });
      if (canShareFiles) {
        await navigator.share({
          files: [file],
          title: safeName,
          text: 'Rehan Dominators Mahuawan — Player Card'
        });
        return { ok: true, method: 'share', fileName: safeName };
      }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return { ok: false, method: 'cancelled', fileName: safeName };
      }
    }
  }

  // Inside native Android WebView without native Gallery plugin yet, return preview with playerId for Chrome Browser download fallback.
  if (Capacitor.isNativePlatform()) {
    return {
      ok: false,
      method: 'preview',
      dataUrl: resolvedDataUrl,
      blob: resolvedBlob,
      fileName: safeName,
      playerId: String(playerId || '').trim()
    };
  }

  let href = resolvedDataUrl || '';
  let shouldRevoke = false;
  if (resolvedBlob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
    href = URL.createObjectURL(resolvedBlob);
    shouldRevoke = true;
  }

  if (!href) {
    throw new Error('Unable to generate image file');
  }

  const a = document.createElement('a');
  a.href = href;
  a.download = safeName;
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  a.remove();

  if (shouldRevoke) {
    setTimeout(() => {
      try { URL.revokeObjectURL(href); } catch (_) {}
    }, 10000);
  }

  return { ok: true, method: 'downloads', fileName: safeName };
}

export async function getAllAppPermissions() {
  if (isNativeAndroid() && RdmUpdater) {
    try {
      const res = await RdmUpdater.getPermissionStates();
      return {
        notifications: Boolean(res?.notifications),
        media: Boolean(res?.media),
        camera: Boolean(res?.camera),
        installUpdates: Boolean(res?.installUpdates),
        allRuntimeGranted: Boolean(res?.allRuntimeGranted),
        native: true
      };
    } catch (_) {}
  }

  const notifState = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
  return {
    notifications: notifState === 'granted',
    notificationState: notifState,
    media: true,
    camera: true,
    installUpdates: true,
    allRuntimeGranted: notifState === 'granted',
    native: false
  };
}

export async function requestAllAppPermissions() {
  if (isNativeAndroid() && RdmUpdater) {
    try {
      await RdmUpdater.requestRdmPermissions();
      await new Promise(r => setTimeout(r, 350));
      return await getAllAppPermissions();
    } catch (_) {}
  }

  if (typeof Notification !== 'undefined' && typeof Notification.requestPermission === 'function') {
    try {
      await Notification.requestPermission();
    } catch (_) {}
  }
  return await getAllAppPermissions();
}

export async function openAppNotificationSettings() {
  if (isNativeAndroid() && RdmUpdater) {
    try {
      const res = await RdmUpdater.openAppSettings();
      return Boolean(res?.opened);
    } catch (_) {}
  }
  return false;
}

export async function sendSystemNotification({ title, body, tag = 'updates', id }) {
  const safeTitle = String(title || 'Rehan Dominators Mahuawan');
  const safeBody = String(body || 'New update available in RDM Official.');

  if (isNativeAndroid() && RdmUpdater) {
    try {
      const res = await RdmUpdater.showNotification({
        title: safeTitle,
        body: safeBody,
        tag,
        id: Number(id) || Math.floor(Date.now() % 100000)
      });
      if (res?.posted) return true;
    } catch (_) {}
  }

  if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
    try {
      if (navigator.serviceWorker?.ready) {
        const reg = await navigator.serviceWorker.ready;
        if (reg?.showNotification) {
          await reg.showNotification(safeTitle, {
            body: safeBody,
            icon: '/assets/rdm-logo.png',
            badge: '/assets/rdm-logo.png',
            tag: `rdm-${tag}`
          });
          return true;
        }
      }
      new Notification(safeTitle, {
        body: safeBody,
        icon: '/assets/rdm-logo.png',
        tag: `rdm-${tag}`
      });
      return true;
    } catch (_) {}
  }
  return false;
}

export async function syncNativeNotificationBaseline() {
  if (!isNativeAndroid() || !RdmUpdater) return false;
  try {
    const res = await RdmUpdater.syncNotificationBaseline();
    return Boolean(res?.scheduled);
  } catch (_) {
    return false;
  }
}

export async function canUseBiometricUnlock() {
  if (!isNativeAndroid() || !RdmUpdater) return false;
  try {
    const res = await RdmUpdater.getBiometricStatus();
    return Boolean(res?.available);
  } catch (_) {
    return false;
  }
}

export async function promptBiometricUnlock({
  title = 'Unlock RDM Profile Editing',
  subtitle = 'Verify with fingerprint, face, or device lock'
} = {}) {
  if (!isNativeAndroid() || !RdmUpdater) {
    throw new Error('Biometric unlock requires the native Android APK.');
  }
  const res = await RdmUpdater.authenticateBiometric({ title, subtitle });
  return Boolean(res?.verified);
}


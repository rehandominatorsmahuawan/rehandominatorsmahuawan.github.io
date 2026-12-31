/* RDM Android APK Select Behavior
   Per user requirement: custom select dialog boxes are enabled on the Website only.
   The Android APK keeps clean, colorfully styled native <select> dropdowns. */

export function setPremiumSelectAvatarResolver() {
  // No-op on APK (native dropdowns do not use custom dialog overlays).
}

export function syncPremiumSelect() {
  // No-op on APK.
}

export function openPremiumSelectDialog() {
  // Intentionally disabled on APK so native dropdown menus are used.
}

export function enhanceSelects() {
  // Intentionally left native on APK.
}

export function initPremiumSelectSystem() {
  // Clean up any legacy enhanced wrappers if ever present.
  if (typeof document === 'undefined') return;
  document.querySelectorAll('.rdmSelectWrap').forEach(wrap => {
    const sel = wrap.querySelector('select');
    if (sel && wrap.parentNode) {
      sel.classList.remove('rdmNativeSelectHidden');
      sel.removeAttribute('tabindex');
      sel.removeAttribute('aria-hidden');
      wrap.parentNode.insertBefore(sel, wrap);
      wrap.remove();
    }
  });
}

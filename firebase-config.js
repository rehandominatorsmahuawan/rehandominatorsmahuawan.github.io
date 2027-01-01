const firebaseConfig = {
  apiKey: "AIzaSyBHQvnln0pmM2bynIVghovt9QMD47HixiQ",
  authDomain: "rdm-official-website.firebaseapp.com",
  projectId: "rdm-official-website",
  storageBucket: "rdm-official-website.firebasestorage.app",
  messagingSenderId: "252344041592",
  appId: "1:252344041592:web:4b1724c448e3cf39bf2d8d",
  firestoreDatabaseId: "ai-studio-rehandominatorsm-8f7feb64-1f3c-416d-b110-c12b690231a4"
};

window.RDM_FIREBASE_APPLET_CONFIG = firebaseConfig;

window.RDM_OPERATION_TYPE = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
});

window.rdmHandleFirestoreError = function rdmHandleFirestoreError(error, operationType, path = null) {
  const user = typeof rdmAuth !== 'undefined' && rdmAuth ? rdmAuth.currentUser : null;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: user?.uid ?? null,
      email: user?.email ?? null,
      emailVerified: user?.emailVerified ?? null,
      isAnonymous: user?.isAnonymous ?? null,
      tenantId: user?.tenantId ?? null,
      providerInfo: Array.isArray(user?.providerData)
        ? user.providerData.map(p => ({
            providerId: p.providerId ?? null,
            email: p.email ?? null
          }))
        : []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
};

var rdmAuth = null;
var rdmDB = null;

try {
  if (typeof firebase !== 'undefined' && firebase && typeof firebase.initializeApp === 'function') {
    if (!firebase.apps || !firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    rdmAuth = firebase.auth();
    rdmDB = firebase.firestore();
    console.log("RDM Firebase connected");
  }
} catch (err) {
  console.warn("RDM Firebase init warning:", err?.message || err);
}

window.rdmIsAuthNetworkError = function rdmIsAuthNetworkError(err) {
  const code = String(err?.code || '').toLowerCase();
  const msg = String(err?.message || err || '').toLowerCase();
  return code === 'auth/network-request-failed' || msg.includes('auth/network-request-failed');
};

if (typeof window !== 'undefined' && !window.__rdmAuthNetworkGuard) {
  window.__rdmAuthNetworkGuard = true;
  window.addEventListener('unhandledrejection', function (event) {
    if (window.rdmIsAuthNetworkError(event?.reason)) {
      event.preventDefault();
      if (navigator.onLine !== false) {
        console.warn('RDM Auth offline/unreachable — retrying automatically when online.');
      }
    }
  });
}

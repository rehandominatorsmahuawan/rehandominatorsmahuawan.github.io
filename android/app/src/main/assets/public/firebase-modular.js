// Modular Firebase SDK v11.4.0 connector for the provisioned AI Studio Firestore database
// Loads /firebase-applet-config.json and passes firestoreDatabaseId explicitly.
import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDocFromServer
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

export const OperationType = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
});

let cachedConfig = null;
let appInstance = null;
let authInstance = null;
let dbInstance = null;
const googleProvider = new GoogleAuthProvider();

export function handleFirestoreError(error, operationType, path = null) {
  const user = authInstance ? authInstance.currentUser : null;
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
}

async function testConnection(db) {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

export async function signInWithGoogle() {
  if (!authInstance) await initPromise;
  return signInWithPopup(authInstance, googleProvider);
}

export async function logOut() {
  if (!authInstance) await initPromise;
  return signOut(authInstance);
}

async function initModularFirebase() {
  const res = await fetch('./firebase-applet-config.json', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Failed to load firebase-applet-config.json (${res.status})`);
  }
  cachedConfig = await res.json();
  appInstance = getApps().length ? getApp() : initializeApp(cachedConfig);
  authInstance = getAuth(appInstance);
  dbInstance = getFirestore(appInstance, cachedConfig.firestoreDatabaseId);

  window.rdmModularFirebase = {
    config: cachedConfig,
    app: appInstance,
    auth: authInstance,
    db: dbInstance,
    googleProvider,
    OperationType,
    handleFirestoreError,
    signInWithGoogle,
    logOut,
    onAuthStateChanged: (cb) => onAuthStateChanged(authInstance, cb),
    authReady: false,
    user: null
  };

  onAuthStateChanged(authInstance, (user) => {
    if (window.rdmModularFirebase) {
      window.rdmModularFirebase.authReady = true;
      window.rdmModularFirebase.user = user || null;
    }
    window.dispatchEvent(new CustomEvent('rdm-modular-auth-state', { detail: { user: user || null } }));
  });

  if (typeof window !== 'undefined') {
    await testConnection(dbInstance);
  }

  return window.rdmModularFirebase;
}

export const initPromise = initModularFirebase().catch((err) => {
  console.warn('RDM modular Firebase init warning:', err?.message || err);
  return null;
});

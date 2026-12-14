import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { initializeApp, getApps, getApp } from 'firebase-admin/app';
import { getAuth, type DecodedIdToken } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const FIREBASE_PROJECT_ID = 'rdm-official-website';
const LOCKED_TARGET_UID = 'eNgwkyptLJVOk82PFgL5lmovqxp2';
function resolvePort(): number {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--port' && args[i + 1]) {
      const p = Number(args[i + 1]);
      if (Number.isFinite(p) && p > 0) return p;
    } else if (args[i].startsWith('--port=')) {
      const p = Number(args[i].slice('--port='.length));
      if (Number.isFinite(p) && p > 0) return p;
    }
  }
  const envPort = Number(process.env.PORT);
  const nginxPort = Number(process.env.NGINX_PORT);
  const defaultAppPort = Number(process.env.DEFAULT_APP_PORT || 3000);
  if (process.env.NODE_ENV === 'development' && nginxPort && envPort === nginxPort) {
    return defaultAppPort;
  }
  return (Number.isFinite(envPort) && envPort > 0) ? envPort : defaultAppPort;
}

const PORT = resolvePort();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const adminApp = getApps().length
  ? getApp()
  : initializeApp({ projectId: FIREBASE_PROJECT_ID });

const adminAuth = getAuth(adminApp);
const adminDb = getFirestore(adminApp);

interface AdminRequest extends Request {
  adminUser?: {
    uid: string;
    email: string | null;
    token: DecodedIdToken;
  };
}

function formatAdminSdkError(err: unknown): { status: number; message: string } {
  const code = String((err as { code?: unknown })?.code || '');
  const rawMessage = String((err as { message?: unknown })?.message || 'Firebase Admin error');

  if (
    code === 'auth/id-token-expired' ||
    code === 'auth/id-token-revoked' ||
    code === 'auth/argument-error' ||
    code.startsWith('auth/invalid-id-token')
  ) {
    return { status: 401, message: 'Unauthorized: invalid, expired, or revoked Firebase ID token.' };
  }

  if (
    code === '7' ||
    code === 'permission-denied' ||
    code === 'auth/insufficient-permission' ||
    /PERMISSION_DENIED|insufficient permission|Could not load the default credentials/i.test(rawMessage)
  ) {
    return {
      status: 403,
      message:
        'Server IAM permission missing for Firebase Admin SDK on rdm-official-website. Ensure the runtime service account has roles/firebaseauth.admin and roles/datastore.viewer.'
    };
  }

  if (code === 'auth/user-not-found') {
    return { status: 404, message: `Target user UID ${LOCKED_TARGET_UID} was not found.` };
  }

  if (code === 'auth/email-already-exists') {
    return { status: 409, message: 'That email address is already in use by another Firebase Authentication user.' };
  }

  if (code === 'auth/invalid-email') {
    return { status: 400, message: 'Invalid email address format.' };
  }

  return { status: 500, message: rawMessage };
}

async function requireFirebaseAdmin(req: AdminRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = String(req.headers.authorization || '');
    const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
    if (!match || !match[1]) {
      res.status(401).json({ ok: false, error: 'Missing Authorization: Bearer <Firebase ID Token> header.' });
      return;
    }

    const decoded = await adminAuth.verifyIdToken(match[1].trim(), true);
    const accountSnap = await adminDb.collection('Accounts').doc(decoded.uid).get();
    const accountData = accountSnap.exists ? accountSnap.data() : null;

    if (!accountSnap.exists || accountData?.role !== 'admin' || accountData?.active !== true) {
      res.status(403).json({
        ok: false,
        error: 'Forbidden: signed-in Firebase account is not an active admin in Accounts/{uid}.'
      });
      return;
    }

    req.adminUser = {
      uid: decoded.uid,
      email: decoded.email || null,
      token: decoded
    };
    next();
  } catch (err) {
    const mapped = formatAdminSdkError(err);
    res.status(mapped.status).json({ ok: false, error: mapped.message });
  }
}

function validateEmailAddress(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed || trimmed.length > 254) return null;
  if (/[\r\n\t\0]/.test(trimmed)) return null;
  if (!EMAIL_REGEX.test(trimmed)) return null;
  return trimmed;
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'rdm-server' });
  });

  app.get('/api/admin/target-user-status', requireFirebaseAdmin, async (_req: AdminRequest, res: Response) => {
    try {
      const userRecord = await adminAuth.getUser(LOCKED_TARGET_UID);
      res.json({
        ok: true,
        uid: userRecord.uid,
        currentEmail: userRecord.email || null,
        emailVerified: Boolean(userRecord.emailVerified),
        disabled: Boolean(userRecord.disabled),
        providers: userRecord.providerData.map(p => p.providerId)
      });
    } catch (err) {
      const mapped = formatAdminSdkError(err);
      res.status(mapped.status).json({ ok: false, error: mapped.message });
    }
  });

  app.post('/api/admin/update-user-email', requireFirebaseAdmin, async (req: AdminRequest, res: Response) => {
    try {
      const requestedUid = req.body?.uid !== undefined ? String(req.body.uid).trim() : LOCKED_TARGET_UID;
      if (requestedUid !== LOCKED_TARGET_UID) {
        res.status(403).json({
          ok: false,
          error: `Target UID mismatch. This endpoint is strictly locked to ${LOCKED_TARGET_UID}.`
        });
        return;
      }

      const newEmail = validateEmailAddress(req.body?.newEmail);
      if (!newEmail) {
        res.status(400).json({ ok: false, error: 'Please provide a valid newEmail address.' });
        return;
      }

      const existingUser = await adminAuth.getUser(LOCKED_TARGET_UID);
      if (existingUser.email && existingUser.email.toLowerCase() === newEmail.toLowerCase()) {
        res.status(400).json({
          ok: false,
          error: `User ${LOCKED_TARGET_UID} already has email ${existingUser.email}.`
        });
        return;
      }

      const updatedUser = await adminAuth.updateUser(LOCKED_TARGET_UID, { email: newEmail });
      if (updatedUser.uid !== LOCKED_TARGET_UID) {
        throw new Error('Unexpected UID mismatch after updateUser');
      }

      res.json({
        ok: true,
        uid: updatedUser.uid,
        previousEmail: existingUser.email || null,
        email: updatedUser.email || newEmail,
        updatedByAdminUid: req.adminUser?.uid || null,
        message: 'Existing user email updated in place via Firebase Admin SDK without changing UID.'
      });
    } catch (err) {
      const mapped = formatAdminSdkError(err);
      res.status(mapped.status).json({ ok: false, error: mapped.message });
    }
  });

  const distDir = path.resolve(process.cwd(), 'dist');
  const distIndex = path.join(distDir, 'index.html');
  const androidDistDir = path.resolve(process.cwd(), 'dist-android');
  const androidDistIndex = path.join(androidDistDir, 'index.html');
  const isDevMode = process.env.NODE_ENV === 'development' || !fs.existsSync(distIndex);

  if (fs.existsSync(androidDistIndex)) {
    app.use((req: Request, res: Response, next: NextFunction) => {
      const cleanUrl = (req.originalUrl || '').split('?')[0];
      if (req.method === 'GET' && cleanUrl === '/apk') {
        res.redirect(302, '/apk/');
        return;
      }
      next();
    });
    app.use('/apk', express.static(androidDistDir, { index: 'index.html' }));
    app.use('/apk', (_req: Request, res: Response, next: NextFunction) => {
      if (_req.method !== 'GET') return next();
      res.sendFile(androidDistIndex);
    });
  }

  if (isDevMode) {
    app.get('/', (req: Request, res: Response, next: NextFunction) => {
      if (req.query.raw === '1' || !fs.existsSync(androidDistIndex)) {
        return next();
      }
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RDM Official — Apple Studio Preview</title>
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background:
        radial-gradient(60% 55% at 22% 18%, rgba(200, 30, 37, 0.14), transparent 65%),
        radial-gradient(50% 55% at 82% 24%, rgba(148, 163, 184, 0.12), transparent 65%),
        linear-gradient(160deg, #0a0b0f 0%, #111319 52%, #07080b 100%);
      color: #f5f5f7;
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    .appleTopDock {
      height: 46px;
      padding: 0 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(18, 20, 26, 0.72);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }
    .appleTitleGroup {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: -0.01em;
      color: #f5f5f7;
    }
    .appleBadgeDot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #ef4444;
      box-shadow: 0 0 10px rgba(239, 68, 68, 0.75);
    }
    .appleSubLabel {
      color: #86868b;
      font-weight: 500;
      font-size: 12px;
    }
    .appleSegmented {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 3px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.10);
    }
    .segBtn {
      appearance: none;
      border: 0;
      background: transparent;
      color: #a1a1a6;
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      padding: 5px 13px;
      border-radius: 999px;
      cursor: pointer;
      transition: background 0.18s ease, color 0.18s ease;
    }
    .segBtn:hover {
      color: #f5f5f7;
    }
    .segBtn.active {
      background: rgba(255, 255, 255, 0.16);
      color: #ffffff;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    }

    .studioStage {
      height: calc(100dvh - 46px);
      width: 100%;
      padding: 18px 24px 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 28px;
      overflow: hidden;
    }
    .studioStage.mode-iphone .macbookWrap { display: none; }
    .studioStage.mode-macbook .iphoneWrap { display: none; }

    /* ==================== APPLE MACBOOK PRO ==================== */
    .macbookWrap {
      flex: 1 1 0;
      max-width: 880px;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      max-height: 670px;
    }
    .studioStage.mode-macbook .macbookWrap {
      max-width: 1060px;
      max-height: 760px;
    }
    .macLid {
      width: 92%;
      flex: 1 1 auto;
      min-height: 0;
      background: linear-gradient(155deg, #2b2d33 0%, #141519 50%, #24262c 100%);
      border-radius: 18px 18px 4px 4px;
      padding: 10px 10px 0;
      border: 1.5px solid rgba(255, 255, 255, 0.18);
      box-shadow:
        0 26px 60px rgba(0, 0, 0, 0.65),
        inset 0 1px 0 rgba(255, 255, 255, 0.22);
      display: flex;
      flex-direction: column;
    }
    .macBezelScreen {
      position: relative;
      flex: 1 1 auto;
      min-height: 0;
      background: #000000;
      border-radius: 10px 10px 0 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .macMenuBar {
      height: 22px;
      background: #0d0e12;
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
      font-size: 10.5px;
      font-weight: 600;
      color: #d4d4d8;
      position: relative;
      flex-shrink: 0;
      user-select: none;
    }
    .macMenuLeft {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .macNotch {
      position: absolute;
      left: 50%;
      top: 0;
      transform: translateX(-50%);
      width: 106px;
      height: 17px;
      background: #000000;
      border-radius: 0 0 8px 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-top: 0;
    }
    .macCamDot {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #38bdf8, #0f172a 70%);
      box-shadow: 0 0 4px rgba(56, 189, 248, 0.35);
    }
    .macMenuRight {
      font-variant-numeric: tabular-nums;
      color: #a1a1aa;
      font-size: 10px;
    }
    .macIframe {
      flex: 1 1 auto;
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
      background: #070a0f;
    }
    .macChin {
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 8.5px;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.42);
      user-select: none;
      flex-shrink: 0;
    }
    .macDeck {
      width: 100%;
      height: 18px;
      background: linear-gradient(180deg, #525660 0%, #2d3038 45%, #1c1e24 100%);
      border-radius: 3px 3px 14px 14px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-top: 1px solid rgba(255, 255, 255, 0.32);
      box-shadow: 0 16px 36px rgba(0, 0, 0, 0.68);
      position: relative;
      flex-shrink: 0;
    }
    .macThumbNotch {
      position: absolute;
      left: 50%;
      top: 0;
      transform: translateX(-50%);
      width: 112px;
      height: 6px;
      background: linear-gradient(180deg, #1b1d22, #2b2e35);
      border-radius: 0 0 6px 6px;
      box-shadow: inset 0 -1px 1px rgba(255, 255, 255, 0.15);
    }

    /* ==================== APPLE IPHONE 16 PRO ==================== */
    .iphoneWrap {
      flex: 0 0 auto;
      height: 100%;
      max-height: 774px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .iphoneChassis {
      position: relative;
      width: 376px;
      height: 100%;
      max-height: 768px;
      padding: 10px;
      border-radius: 48px;
      background: linear-gradient(145deg, #5a5e67 0%, #24262b 28%, #18191d 70%, #44474f 100%);
      border: 1.5px solid rgba(255, 255, 255, 0.24);
      box-shadow:
        0 28px 65px rgba(0, 0, 0, 0.72),
        inset 0 0 0 1.5px rgba(0, 0, 0, 0.65),
        inset 0 1px 1px rgba(255, 255, 255, 0.32);
      display: flex;
      flex-direction: column;
    }
    /* Side titanium buttons */
    .iphoneBtnLeft1, .iphoneBtnLeft2, .iphoneBtnLeft3, .iphoneBtnRight {
      position: absolute;
      width: 3px;
      background: linear-gradient(180deg, #686d77, #2b2e34);
      border-radius: 2px;
    }
    .iphoneBtnLeft1 { left: -4px; top: 104px; height: 26px; }
    .iphoneBtnLeft2 { left: -4px; top: 146px; height: 48px; }
    .iphoneBtnLeft3 { left: -4px; top: 204px; height: 48px; }
    .iphoneBtnRight { right: -4px; top: 162px; height: 74px; }

    .iphoneScreen {
      flex: 1 1 auto;
      min-height: 0;
      width: 100%;
      border-radius: 38px;
      overflow: hidden;
      background: #070a0f;
      border: 2px solid #040507;
      display: flex;
      flex-direction: column;
      position: relative;
    }
    .iosStatusBar {
      height: 36px;
      padding: 0 20px;
      background: #0d0f14;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      flex-shrink: 0;
      user-select: none;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    .iosTime {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #f5f5f7;
      font-variant-numeric: tabular-nums;
    }
    .dynamicIsland {
      position: absolute;
      left: 50%;
      top: 7px;
      transform: translateX(-50%);
      width: 98px;
      height: 22px;
      border-radius: 999px;
      background: #000000;
      border: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 7px;
      box-shadow: inset 0 0 4px rgba(255, 255, 255, 0.06);
    }
    .islandLens {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 32%, #38bdf8, #0b1120 68%);
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08);
    }
    .iosSignals {
      display: flex;
      align-items: center;
      gap: 5px;
      color: #f5f5f7;
    }
    .iphoneIframe {
      flex: 1 1 auto;
      width: 100%;
      border: 0;
      display: block;
      background: #070a0f;
    }
    .iosHomeBarWrap {
      height: 18px;
      background: #0d0f14;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
    }
    .iosHomeBar {
      width: 118px;
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.42);
    }

    @media (max-width: 1139px) {
      .studioStage:not(.mode-macbook) .macbookWrap { display: none; }
    }
    @media (max-width: 767px) {
      .appleTopDock, .macbookWrap, .iosStatusBar, .iosHomeBarWrap,
      .iphoneBtnLeft1, .iphoneBtnLeft2, .iphoneBtnLeft3, .iphoneBtnRight {
        display: none !important;
      }
      .studioStage {
        height: 100dvh;
        padding: 0;
      }
      .iphoneWrap {
        width: 100%;
        height: 100%;
        max-height: none;
        display: flex !important;
      }
      .iphoneChassis {
        width: 100%;
        height: 100%;
        max-height: none;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: #070a0f;
        box-shadow: none;
      }
      .iphoneScreen {
        border: 0;
        border-radius: 0;
      }
    }
  </style>
</head>
<body>
  <header class="appleTopDock">
    <div class="appleTitleGroup">
      <span class="appleBadgeDot"></span>
      <span>RDM Official App</span>
      <span class="appleSubLabel">Apple Studio View</span>
    </div>
    <div class="appleSegmented" role="tablist" aria-label="Device View">
      <button type="button" class="segBtn active" data-device-mode="both">iPhone &amp; MacBook</button>
      <button type="button" class="segBtn" data-device-mode="iphone">iPhone</button>
      <button type="button" class="segBtn" data-device-mode="macbook">MacBook</button>
    </div>
  </header>

  <main class="studioStage" id="studioStage">
    <section class="macbookWrap" aria-label="MacBook Pro View">
      <div class="macLid">
        <div class="macBezelScreen">
          <div class="macMenuBar">
            <div class="macMenuLeft">
              <svg width="11" height="13" viewBox="0 0 170 170" fill="currentColor" aria-hidden="true"><path d="M150.4 130.3c-2.5 5.6-5.4 10.8-8.8 15.6-4.7 6.6-8.5 11.2-11.5 13.7-4.6 4.2-9.5 6.4-14.8 6.5-3.8 0-8.4-1.1-13.7-3.3-5.3-2.2-10.2-3.3-14.7-3.3-4.7 0-9.7 1.1-15.1 3.3-5.4 2.2-9.8 3.4-13.1 3.5-5.1.2-10.1-2-15.1-6.7-3.2-2.8-7.2-7.6-12-14.3-5.2-7.3-9.4-15.7-12.8-25.3-3.6-10.4-5.4-20.5-5.4-30.3 0-11.2 2.4-20.8 7.3-28.9 3.8-6.4 8.9-11.5 15.2-15.2 6.3-3.7 13.2-5.6 20.5-5.7 4 0 9.3 1.2 15.8 3.6 6.5 2.4 10.7 3.7 12.6 3.7 1.4 0 6-1.4 13.9-4.3 7.5-2.7 13.8-3.8 19-3.4 14 1.1 24.6 6.7 31.6 16.7-12.5 7.6-18.7 18.2-18.5 31.9.1 10.6 4 19.5 11.6 26.6 5.2 5 11.2 8.2 18 9.6-1.5 4.4-3.2 8.5-5.2 12.7zM119.2 31c0 8.3-3 16.1-9.1 23.3-7.3 8.6-16.2 13.5-25.8 12.7-.1-1-.2-2.1-.2-3.3 0-8 3.5-16.5 9.7-23.6 3.1-3.6 7.1-6.6 11.9-9 4.8-2.3 9.3-3.6 13.6-3.8.1 1.3.2 2.5.2 3.7z"/></svg>
              <span>RDM Official</span>
            </div>
            <div class="macNotch"><span class="macCamDot"></span></div>
            <div class="macMenuRight" id="macClock">9:41 AM</div>
          </div>
          <iframe class="macIframe" src="/apk/" title="RDM Official on MacBook Pro"></iframe>
        </div>
        <div class="macChin">MacBook Pro</div>
      </div>
      <div class="macDeck">
        <div class="macThumbNotch"></div>
      </div>
    </section>

    <section class="iphoneWrap" aria-label="iPhone 16 Pro View">
      <div class="iphoneChassis">
        <span class="iphoneBtnLeft1" aria-hidden="true"></span>
        <span class="iphoneBtnLeft2" aria-hidden="true"></span>
        <span class="iphoneBtnLeft3" aria-hidden="true"></span>
        <span class="iphoneBtnRight" aria-hidden="true"></span>
        <div class="iphoneScreen">
          <div class="iosStatusBar">
            <span class="iosTime" id="iosClock">9:41</span>
            <div class="dynamicIsland" aria-hidden="true">
              <span class="islandLens"></span>
            </div>
            <div class="iosSignals" aria-hidden="true">
              <svg width="14" height="10" viewBox="0 0 16 11" fill="currentColor"><rect x="0" y="7" width="2.5" height="4" rx="0.6"/><rect x="4" y="5" width="2.5" height="6" rx="0.6"/><rect x="8" y="2.5" width="2.5" height="8.5" rx="0.6"/><rect x="12" y="0" width="2.5" height="11" rx="0.6"/></svg>
              <svg width="19" height="10" viewBox="0 0 24 12" fill="none"><rect x="0.75" y="0.75" width="20" height="10.5" rx="3" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.5"/><rect x="2.5" y="2.5" width="16.5" height="7" rx="1.5" fill="currentColor"/><path d="M22.5 4v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.55"/></svg>
            </div>
          </div>
          <iframe class="iphoneIframe" src="/apk/" title="RDM Official on iPhone 16 Pro"></iframe>
          <div class="iosHomeBarWrap" aria-hidden="true">
            <span class="iosHomeBar"></span>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script>
    (function () {
      var stage = document.getElementById('studioStage');
      var btns = document.querySelectorAll('[data-device-mode]');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          btns.forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          var mode = btn.getAttribute('data-device-mode');
          stage.className = 'studioStage' + (mode === 'both' ? '' : ' mode-' + mode);
        });
      });
      function syncClock() {
        var now = new Date();
        var h = now.getHours();
        var m = String(now.getMinutes()).padStart(2, '0');
        var h12 = h % 12 || 12;
        var ampm = h >= 12 ? 'PM' : 'AM';
        var macEl = document.getElementById('macClock');
        var iosEl = document.getElementById('iosClock');
        if (macEl) macEl.textContent = h12 + ':' + m + ' ' + ampm;
        if (iosEl) iosEl.textContent = h12 + ':' + m;
      }
      syncClock();
      setInterval(syncClock, 30000);
    })();
  </script>
</body>
</html>`);
    });

    app.use(express.static(process.cwd(), { index: 'index.html' }));
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: {
          ignored: [
            '**/android/**',
            '**/android-web/**',
            '**/dist/**',
            '**/dist-android/**',
            '**/.rdm-backup/**',
            '**/ota/**'
          ]
        }
      },
      appType: 'custom'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir, { index: 'index.html' }));
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
      res.sendFile(distIndex);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RDM server listening on http://0.0.0.0:${PORT} (${isDevMode ? 'dev' : 'prod'})`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

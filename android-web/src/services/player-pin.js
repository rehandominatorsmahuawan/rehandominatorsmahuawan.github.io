const PIN_STORAGE_PREFIX = 'rdm_apk_player_edit_pin_v1_';
const PIN_ATTEMPT_PREFIX = 'rdm_apk_player_pin_attempts_v1_';
const EDIT_UNLOCK_TTL_MS = 15 * 60 * 1000;
const MAX_PIN_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 60 * 1000;

// Unlocked editing sessions stay strictly in memory (cleared on lock, logout, or app restart)
const unlockedEditSessions = new Map();

function normalizePlayerId(playerId) {
  return String(playerId || '').trim().toUpperCase();
}

export function normalizeFourDigitPinInput(val) {
  return String(val ?? '').replace(/\D+/g, '').slice(0, 4);
}

export function isValidFourDigitPin(pin) {
  return /^\d{4}$/.test(String(pin ?? ''));
}

function sha256Fallback(ascii) {
  function rightRotate(value, amount) { return (value >>> amount) | (value << (32 - amount)); }
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = '';
  const words = [];
  const asciiBitLength = ascii.length * 8;
  const hash = [];
  const k = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += '\x80';
  while (ascii.length % 64 - 56) ascii += '\x00';
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    words[i >> 2] |= j << ((3 - i) % 4) * 8;
  }
  words[words.length] = ((asciiBitLength / maxWord) | 0);
  words[words.length] = asciiBitLength;
  for (let j = 0; j < words.length;) {
    const w = words.slice(j, j += 16);
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 = hash[7]
        + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
        + ((e & hash[5]) ^ ((~e) & hash[6]))
        + k[i]
        + (w[i] = (i < 16) ? w[i] : (
          w[i - 16]
          + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
          + w[i - 7]
          + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
        ) | 0);
      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
        + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash[7] = hash[6]; hash[6] = hash[5]; hash[5] = hash[4];
      hash[4] = (hash[3] + temp1) | 0;
      hash[3] = hash[2]; hash[2] = hash[1]; hash[1] = hash[0];
      hash[0] = (temp1 + temp2) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += ((b < 16) ? 0 : '') + b.toString(16);
    }
  }
  return result;
}

async function sha256Hex(str) {
  const raw = String(str ?? '');
  try {
    if (globalThis.crypto?.subtle?.digest) {
      const buf = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
      return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (_) {}
  const utf8 = unescape(encodeURIComponent(raw));
  return sha256Fallback(utf8);
}

function generateSaltHex(bytes = 16) {
  try {
    if (globalThis.crypto?.getRandomValues) {
      const buf = new Uint8Array(bytes);
      globalThis.crypto.getRandomValues(buf);
      return Array.from(buf, b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (_) {}
  let out = '';
  for (let i = 0; i < bytes; i++) {
    out += Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
  }
  return out;
}

function readPinRecord(playerId) {
  const id = normalizePlayerId(playerId);
  if (!id) return null;
  try {
    const raw = localStorage.getItem(PIN_STORAGE_PREFIX + id);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string' && parsed.hash.length === 64) {
      return parsed;
    }
  } catch (_) {}
  return null;
}

function readAttemptState(playerId) {
  const id = normalizePlayerId(playerId);
  if (!id) return { count: 0, lockUntil: 0 };
  try {
    const raw = localStorage.getItem(PIN_ATTEMPT_PREFIX + id);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        count: Number(parsed?.count) || 0,
        lockUntil: Number(parsed?.lockUntil) || 0
      };
    }
  } catch (_) {}
  return { count: 0, lockUntil: 0 };
}

function writeAttemptState(playerId, count, lockUntil) {
  const id = normalizePlayerId(playerId);
  if (!id) return;
  try {
    if (count <= 0 && lockUntil <= 0) {
      localStorage.removeItem(PIN_ATTEMPT_PREFIX + id);
    } else {
      localStorage.setItem(PIN_ATTEMPT_PREFIX + id, JSON.stringify({ count, lockUntil }));
    }
  } catch (_) {}
}

async function computePinDigest(playerId, salt, pin) {
  const id = normalizePlayerId(playerId);
  return sha256Hex(`rdm-edit-pin-v1:${id}:${salt}:${pin}`);
}

export function hasPlayerEditPin(playerId) {
  return Boolean(readPinRecord(playerId));
}

export function isPlayerEditPinUnlocked(playerId) {
  const id = normalizePlayerId(playerId);
  if (!id) return false;
  if (!hasPlayerEditPin(id)) return true;
  const entry = unlockedEditSessions.get(id);
  if (!entry) return false;
  if (Date.now() > entry.expiresAt) {
    unlockedEditSessions.delete(id);
    return false;
  }
  return true;
}

export function needsPlayerEditPin(playerId) {
  const id = normalizePlayerId(playerId);
  if (!id) return false;
  return hasPlayerEditPin(id) && !isPlayerEditPinUnlocked(id);
}

export function touchPlayerEditPinSession(playerId) {
  const id = normalizePlayerId(playerId);
  if (!id || !unlockedEditSessions.has(id)) return;
  unlockedEditSessions.set(id, { expiresAt: Date.now() + EDIT_UNLOCK_TTL_MS });
}

export function lockPlayerEditPin(playerId) {
  const id = normalizePlayerId(playerId);
  if (!id) return;
  unlockedEditSessions.delete(id);
}

export function clearAllEditPinUnlocks() {
  unlockedEditSessions.clear();
}

export function getEditPinLockoutSeconds(playerId) {
  const st = readAttemptState(playerId);
  const rem = st.lockUntil - Date.now();
  return rem > 0 ? Math.ceil(rem / 1000) : 0;
}

export function encodeCloudEditPinToken(salt, hash) {
  const s = String(salt || '').trim();
  const h = String(hash || '').trim();
  if (!s || h.length !== 64) return '';
  return `epin1:${s}:${h}`;
}

export function parseCloudEditPinToken(rawToken) {
  const txt = String(rawToken || '').trim();
  if (!txt.startsWith('epin1:')) return null;
  const parts = txt.split(':');
  if (parts.length !== 3) return null;
  const salt = parts[1];
  const hash = parts[2];
  if (!salt || !/^[a-f0-9]{64}$/i.test(hash)) return null;
  return { v: 1, salt, hash: hash.toLowerCase(), cloudSync: true };
}

export function isCloudSyncPinEnabled(playerId) {
  const rec = readPinRecord(playerId);
  if (!rec) return true;
  return rec.cloudSync !== false;
}

export function hydrateCloudEditPin(playerId, rawCloudPass) {
  const id = normalizePlayerId(playerId);
  if (!id || rawCloudPass === undefined || rawCloudPass === null) return;
  const str = String(rawCloudPass).trim();
  if (str.startsWith('epin1:')) {
    const parsed = parseCloudEditPinToken(str);
    if (!parsed) return;
    const cur = readPinRecord(id);
    if (!cur || cur.hash !== parsed.hash || cur.salt !== parsed.salt) {
      try {
        localStorage.setItem(PIN_STORAGE_PREFIX + id, JSON.stringify({
          v: 1,
          salt: parsed.salt,
          hash: parsed.hash,
          cloudSync: true,
          updatedMs: Date.now()
        }));
        writeAttemptState(id, 0, 0);
      } catch (_) {}
    }
  } else if (str === '') {
    const cur = readPinRecord(id);
    if (cur && cur.cloudSync === true) {
      removePlayerEditPin(id);
    }
  }
}

export function unlockEditPinWithBiometrics(playerId) {
  const id = normalizePlayerId(playerId);
  if (!id) return false;
  writeAttemptState(id, 0, 0);
  unlockedEditSessions.set(id, { expiresAt: Date.now() + EDIT_UNLOCK_TTL_MS });
  return true;
}

export async function setPlayerEditPin(playerId, newPin, { cloudSync = true } = {}) {
  const id = normalizePlayerId(playerId);
  const clean = String(newPin ?? '').trim();
  if (!id) throw new Error('PLAYER_ID_REQUIRED');
  if (!isValidFourDigitPin(clean)) throw new Error('INVALID_PIN_FORMAT');

  const salt = generateSaltHex(16);
  const hash = await computePinDigest(id, salt, clean);
  localStorage.setItem(PIN_STORAGE_PREFIX + id, JSON.stringify({
    v: 1,
    salt,
    hash,
    cloudSync: Boolean(cloudSync),
    updatedMs: Date.now()
  }));
  writeAttemptState(id, 0, 0);
  unlockedEditSessions.set(id, { expiresAt: Date.now() + EDIT_UNLOCK_TTL_MS });
  return cloudSync ? encodeCloudEditPinToken(salt, hash) : '';
}

export function removePlayerEditPin(playerId) {
  const id = normalizePlayerId(playerId);
  if (!id) return;
  try {
    localStorage.removeItem(PIN_STORAGE_PREFIX + id);
    localStorage.removeItem(PIN_ATTEMPT_PREFIX + id);
  } catch (_) {}
  unlockedEditSessions.delete(id);
}

export async function verifyPlayerEditPin(playerId, enteredPin) {
  const id = normalizePlayerId(playerId);
  const rec = readPinRecord(id);
  if (!rec) return { ok: true, skipped: true };

  const lockSec = getEditPinLockoutSeconds(id);
  if (lockSec > 0) {
    return { ok: false, code: 'LOCKED_OUT', retryAfterSec: lockSec };
  }

  const clean = String(enteredPin ?? '').trim();
  if (!isValidFourDigitPin(clean)) {
    return { ok: false, code: 'INVALID_FORMAT' };
  }

  const digest = await computePinDigest(id, rec.salt, clean);
  if (digest === rec.hash) {
    writeAttemptState(id, 0, 0);
    unlockedEditSessions.set(id, { expiresAt: Date.now() + EDIT_UNLOCK_TTL_MS });
    return { ok: true };
  }

  const prev = readAttemptState(id);
  const nextCount = (prev.lockUntil > 0 && Date.now() >= prev.lockUntil) ? 1 : (prev.count + 1);
  if (nextCount >= MAX_PIN_ATTEMPTS) {
    const lockUntil = Date.now() + LOCKOUT_DURATION_MS;
    writeAttemptState(id, nextCount, lockUntil);
    return { ok: false, code: 'LOCKED_OUT', retryAfterSec: Math.ceil(LOCKOUT_DURATION_MS / 1000) };
  }
  writeAttemptState(id, nextCount, 0);
  return {
    ok: false,
    code: 'MISMATCH',
    attemptsLeft: Math.max(0, MAX_PIN_ATTEMPTS - nextCount)
  };
}

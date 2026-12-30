import crypto from 'node:crypto';
import { STORAGE_KEYS } from '../../../shared/brandTemplate.js';

export const ADMIN_COOKIE_NAME = STORAGE_KEYS.adminToken;
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;
const DEV_SESSION_FALLBACK = 'bagh-e-gul-session-dev-fallback';

export function isProductionRuntime() {
  return process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
}

function getExpectedKey() {
  const configured =
    typeof process.env.ADMIN_LOGIN_KEY === 'string' ? process.env.ADMIN_LOGIN_KEY.trim() : '';
  return configured;
}

function getSessionSecret() {
  const expectedKey = getExpectedKey();
  const configuredSecret =
    typeof process.env.ADMIN_SESSION_SECRET === 'string'
      ? process.env.ADMIN_SESSION_SECRET.trim()
      : '';

  if (isProductionRuntime() && (!expectedKey || !configuredSecret)) {
    return '';
  }

  if (!expectedKey) {
    return '';
  }

  const keyFingerprint = crypto
    .createHash('sha256')
    .update(expectedKey)
    .digest('hex')
    .slice(0, 16);
  const baseSecret = configuredSecret || DEV_SESSION_FALLBACK;
  return `${baseSecret}:${keyFingerprint}`;
}

/**
 * Verifies that required admin authentication secrets are configured for the active runtime.
 * In production/Vercel, BOTH `ADMIN_LOGIN_KEY` and `ADMIN_SESSION_SECRET` are strictly required.
 */
export function isAdminAuthConfigured() {
  const hasKey = Boolean(getExpectedKey());
  if (!hasKey) return false;
  if (isProductionRuntime()) {
    const hasSecret = Boolean(
      typeof process.env.ADMIN_SESSION_SECRET === 'string' &&
        process.env.ADMIN_SESSION_SECRET.trim()
    );
    return hasSecret;
  }
  return true;
}

/**
 * Constant-time comparison using SHA-256 digests so key length never leaks.
 */
export function verifyAdminKey(candidateKey) {
  if (typeof candidateKey !== 'string' || !candidateKey) return false;
  if (!isAdminAuthConfigured()) return false;
  const expected = getExpectedKey();
  if (!expected) return false;
  const digestA = crypto.createHash('sha256').update(candidateKey).digest();
  const digestB = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

/**
 * Signs a stateless HMAC-SHA256 token suitable for Vercel serverless functions.
 */
export function signAdminToken() {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error(
      'Admin authentication is not configured. Set ADMIN_LOGIN_KEY and ADMIN_SESSION_SECRET.'
    );
  }
  const payload = JSON.stringify({
    role: 'admin',
    exp: Date.now() + TOKEN_TTL_MS,
  });
  const encoded = Buffer.from(payload, 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', secret)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return false;
  const secret = getSessionSecret();
  if (!secret) return false;

  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encoded)
    .digest('base64url');

  const bufA = Buffer.from(sig, 'utf8');
  const bufB = Buffer.from(expectedSig, 'utf8');
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    return parsed?.role === 'admin' && Number(parsed?.exp) > Date.now();
  } catch {
    return false;
  }
}

function parseCookies(cookieHeader = '') {
  const map = {};
  cookieHeader.split(';').forEach((pair) => {
    const idx = pair.indexOf('=');
    if (idx === -1) return;
    const key = pair.slice(0, idx).trim();
    const rawVal = pair.slice(idx + 1).trim();
    let val = rawVal;
    try {
      val = decodeURIComponent(rawVal);
    } catch {
      val = rawVal;
    }
    if (key) map[key] = val;
  });
  return map;
}

export function extractTokenFromReq(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookies = parseCookies(req.headers.cookie || '');
  return cookies[ADMIN_COOKIE_NAME] || '';
}

export function requireAdmin(req, res, next) {
  const token = extractTokenFromReq(req);
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ message: 'Unauthorized: valid admin session required.' });
  }
  return next();
}

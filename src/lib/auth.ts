import { cookies } from 'next/headers';
import crypto from 'crypto';

export const SESSION_COOKIE = 'calance_session';
const SESSION_SECRET = process.env.SESSION_SECRET!;

export interface SessionUser {
  sub: string;
  email: string;
  name?: string;
  email_verified?: boolean;
}

// ── Signing helpers ───────────────────────────────────────────────────────────

function sign(value: string): string {
  return crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(value)
    .digest('hex');
}

export function encodeSession(user: SessionUser): string {
  const payload = Buffer.from(JSON.stringify(user)).toString('base64url');
  const sig = sign(payload);
  return `${payload}.${sig}`;
}

function decode(cookie: string): SessionUser | null {
  const [payload, sig] = cookie.split('.');
  if (!payload || !sig) return null;
  if (sign(payload) !== sig) return null; // tampered
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as SessionUser;
  } catch {
    return null;
  }
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Read the session from the incoming request cookies (server-side only).
 * Returns the user or null if missing / invalid.
 */
export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  return decode(raw);
}

/**
 * Cookie options for Set-Cookie headers — used in API route responses.
 */
export function buildSessionCookieHeader(user: SessionUser): string {
  const value = encodeSession(user);
  const maxAge = 60 * 60 * 24 * 10; // 10 days
  return `${SESSION_COOKIE}=${value}; HttpOnly; Path=/; Max-Age=${maxAge}; SameSite=Lax`;
}

export function buildClearCookieHeader(): string {
  return `${SESSION_COOKIE}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`;
}

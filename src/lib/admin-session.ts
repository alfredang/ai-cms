/**
 * Custom admin session cookie — runs alongside NextAuth's JWT cookie so the
 * admin stays signed in even if NextAuth's cookie gets wiped (a recurring
 * bug with the v5 beta + Turbopack on localhost). HMAC-signed with
 * AUTH_SECRET, 90-day TTL, opaque to the browser.
 *
 * Format: `<userId>.<emailB64>.<expiresAtSec>.<passwordStamp>.<sigB64Url>`.
 * Cookies issued before the stamp was added have no `<passwordStamp>` and stay
 * valid until they expire. A signature alone is not a session: admin-role.ts
 * also reads the account, so deleting a user or resetting a password ends it.
 */
import crypto from "node:crypto";

export const ADMIN_COOKIE_NAME = "ti_admin_session";
const SESSION_SEC = 60 * 60 * 24 * 90;

function getSecret(): string {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET is required to sign admin sessions");
  return s;
}

function hmac(payload: string): string {
  return crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

export type AdminSessionClaims = {
  userId: number;
  email: string;
  expiresAt: number;
  /** null on a cookie issued before the stamp was added. */
  passwordStamp: string | null;
};

function passwordStamp(passwordHash: string): string {
  return hmac(`password-stamp:${passwordHash}`).slice(0, 22);
}

/** False once the password has changed since the cookie was issued. */
export function matchesPasswordStamp(claims: AdminSessionClaims, passwordHash: string): boolean {
  return claims.passwordStamp === null || claims.passwordStamp === passwordStamp(passwordHash);
}

export function mintAdminSessionValue(userId: number, email: string, passwordHash: string): string {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_SEC;
  const emailEnc = Buffer.from(email, "utf8").toString("base64url");
  const payload = `${userId}.${emailEnc}.${expiresAt}.${passwordStamp(passwordHash)}`;
  return `${payload}.${hmac(payload)}`;
}

export function verifyAdminSessionValue(raw: string | undefined | null): AdminSessionClaims | null {
  if (!raw) return null;
  const parts = raw.split(".");
  if (parts.length !== 4 && parts.length !== 5) return null;
  const [userIdStr, emailEnc, expiresStr] = parts;
  const stamp = parts.length === 5 ? parts[3] : null;
  const sig = parts[parts.length - 1];
  const payload = parts.slice(0, -1).join(".");
  let expected: string;
  try {
    expected = hmac(payload);
  } catch {
    return null;
  }
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  const userId = Number(userIdStr);
  const expiresAt = Number(expiresStr);
  if (!Number.isFinite(userId) || !Number.isFinite(expiresAt)) return null;
  if (expiresAt < Math.floor(Date.now() / 1000)) return null;
  let email: string;
  try {
    email = Buffer.from(emailEnc, "base64url").toString("utf8");
  } catch {
    return null;
  }
  return { userId, email, expiresAt, passwordStamp: stamp };
}

export function adminCookieOptions() {
  return {
    httpOnly: true as const,
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_SEC,
    secure: process.env.NODE_ENV === "production",
  };
}

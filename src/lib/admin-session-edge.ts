/**
 * Signature check of the admin session cookies for middleware (edge runtime,
 * no node:crypto, no database). It turns away requests without a genuine
 * session early; the account and role are checked by admin-role.ts in every
 * page, server action and API route.
 */
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

const OWN_COOKIE = "ti_admin_session"; // ADMIN_COOKIE_NAME in admin-session.ts
const encoder = new TextEncoder();

function fromBase64Url(value: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) return null;
  try {
    const bin = atob(value.replace(/-/g, "+").replace(/_/g, "/"));
    const out = new Uint8Array(new ArrayBuffer(bin.length));
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

async function ownCookieSigned(raw: string, secret: string): Promise<boolean> {
  const parts = raw.split(".");
  if (parts.length !== 4 && parts.length !== 5) return false;
  const expiresAt = Number(parts[2]);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now() / 1000) return false;
  const signature = fromBase64Url(parts[parts.length - 1]);
  if (!signature) return false;
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );
  return crypto.subtle.verify("HMAC", key, signature, encoder.encode(parts.slice(0, -1).join(".")));
}

export async function hasSignedAdminSession(req: NextRequest): Promise<boolean> {
  const secret = process.env.AUTH_SECRET;
  if (!secret) return false;
  const own = req.cookies.get(OWN_COOKIE)?.value;
  if (own && (await ownCookieSigned(own, secret))) return true;
  try {
    const token = await getToken({
      req,
      secret,
      cookieName:
        process.env.NODE_ENV === "production"
          ? "__Secure-authjs.session-token"
          : "authjs.session-token",
    });
    return token !== null;
  } catch {
    return false;
  }
}

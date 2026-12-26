/**
 * Who is signed in to the admin, and what they may open.
 *
 * Both session cookies are accepted, and both are VERIFIED: our own HMAC
 * cookie (ti_admin_session, set by every sign-in) and the Auth.js JWT. Being
 * present is never enough. The account is then read from the database, so a
 * deleted user or a changed role takes effect at once.
 *
 * We decode the JWT with next-auth/jwt rather than auth(), which has been
 * flaky in our route handlers.
 */
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getToken } from "next-auth/jwt";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import {
  ADMIN_COOKIE_NAME,
  matchesPasswordStamp,
  verifyAdminSessionValue,
} from "./admin-session";
import { canAccessRoute, type AdminRole } from "./admin-access";

export { canAccessRoute, type AdminRole };

export type AdminSession = { role: AdminRole; email: string; id: string };

function toSession(user: typeof users.$inferSelect): AdminSession {
  return { role: user.role as AdminRole, email: user.email, id: String(user.id) };
}

async function fromOwnCookie(value: string | undefined): Promise<AdminSession | null> {
  const claims = verifyAdminSessionValue(value);
  if (!claims) return null;
  const [user] = await db.select().from(users).where(eq(users.id, claims.userId)).limit(1);
  if (!user || user.email.toLowerCase() !== claims.email.toLowerCase()) return null;
  if (!matchesPasswordStamp(claims, user.passwordHash)) return null;
  return toSession(user);
}

async function fromAuthJs(cookieHeader: string): Promise<AdminSession | null> {
  const secret = process.env.AUTH_SECRET;
  if (!secret) return null;
  let email: string;
  try {
    const token = await getToken({
      req: { headers: { cookie: cookieHeader } } as unknown as Request,
      secret,
      cookieName:
        process.env.NODE_ENV === "production"
          ? "__Secure-authjs.session-token"
          : "authjs.session-token",
    });
    if (typeof token?.email !== "string" || !token.email) return null;
    email = token.email.toLowerCase();
  } catch {
    return null;
  }
  const [user] = await db
    .select()
    .from(users)
    .where(sql`lower(${users.email}) = ${email}`)
    .limit(1);
  return user ? toSession(user) : null;
}

/** The signed-in admin user, or null. Read once per request. */
export const getAdminSession = cache(async (): Promise<AdminSession | null> => {
  const jar = await cookies();
  const own = await fromOwnCookie(jar.get(ADMIN_COOKIE_NAME)?.value);
  if (own) return own;
  return fromAuthJs(
    jar
      .getAll()
      .map((c) => `${c.name}=${c.value}`)
      .join("; "),
  );
});

/**
 * First line of every admin page and every admin server action. `area` is the
 * admin path the page or action belongs to; the role must be allowed there.
 * Not signed in goes to the login page, not allowed goes to the dashboard:
 * redirect() throws, so nothing after this call runs.
 */
export async function requireAdmin(area: string): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect(`/admin/login?from=${encodeURIComponent(area)}`);
  if (!canAccessRoute(session.role, area)) redirect("/admin");
  return session;
}

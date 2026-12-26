/**
 * Admin login — sets the custom HMAC-signed session cookie. Runs alongside
 * NextAuth's own login so the admin chrome sees
 * a stable cookie even when NextAuth's JWT cookie hiccups.
 */
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { checkPasswordLogin } from "@/lib/password-login";
import { ADMIN_COOKIE_NAME, adminCookieOptions, mintAdminSessionValue } from "@/lib/admin-session";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1).max(200),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  const { email, password } = parsed.data;
  const login = await checkPasswordLogin(email, password, req.headers);
  if (!login.ok) {
    return login.reason === "limited"
      ? NextResponse.json(
          { error: "Too many attempts. Please try again in 15 minutes." },
          { status: 429 },
        )
      : NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }
  const { user } = login;

  const value = mintAdminSessionValue(user.id, user.email, user.passwordHash);
  const jar = await cookies();
  jar.set(ADMIN_COOKIE_NAME, value, adminCookieOptions());

  return NextResponse.json({ ok: true });
}

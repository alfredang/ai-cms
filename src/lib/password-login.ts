/**
 * The one place an admin password is checked: the login form, Auth.js
 * credentials and Basic auth on the sync API. Failed attempts are limited per
 * account + address, per address, and per account.
 */
import bcrypt from "bcryptjs";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { clientIp } from "@/lib/client-ip";
import { clearLimit, hit, isLimited } from "@/lib/rate-limit";

const WINDOW_MS = 15 * 60 * 1000;
const PER_ACCOUNT_AND_IP = 8;
const PER_IP = 30;
const PER_ACCOUNT = 60;

// Compared against when the account does not exist, so both cases take as long.
let dummyHash: Promise<string> | null = null;

export type PasswordLogin =
  | { ok: true; user: typeof users.$inferSelect }
  | { ok: false; reason: "invalid" | "limited" };

export async function checkPasswordLogin(
  emailRaw: string,
  password: string,
  headers: Headers,
): Promise<PasswordLogin> {
  const email = emailRaw.trim().toLowerCase();
  const ip = clientIp(headers);
  const pairKey = `login:pair:${ip}:${email}`;
  const ipKey = `login:ip:${ip}`;
  const accountKey = `login:account:${email}`;
  if (
    isLimited(pairKey, PER_ACCOUNT_AND_IP) ||
    isLimited(ipKey, PER_IP) ||
    isLimited(accountKey, PER_ACCOUNT)
  ) {
    return { ok: false, reason: "limited" };
  }
  // Counted before the comparison, so parallel attempts cannot slip past.
  hit(pairKey, WINDOW_MS);
  hit(ipKey, WINDOW_MS);
  hit(accountKey, WINDOW_MS);

  const [user] = await db
    .select()
    .from(users)
    .where(sql`lower(${users.email}) = ${email}`)
    .limit(1);
  dummyHash ??= bcrypt.hash(crypto.randomUUID(), 12);
  const hash = user?.passwordHash ?? (await dummyHash);
  const matches = await bcrypt.compare(password, hash).catch(() => false);
  if (!user || !matches) return { ok: false, reason: "invalid" };

  clearLimit(pairKey);
  clearLimit(ipKey);
  clearLimit(accountKey);
  return { ok: true, user };
}

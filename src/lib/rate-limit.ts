/**
 * Small in-process rate limiter. Production runs one container, so a Map is
 * enough; counters reset on deploy. No Next.js imports: usable anywhere on the
 * Node runtime.
 */
type Bucket = { count: number; resetAt: number };

const MAX_BUCKETS = 20_000;
const buckets = new Map<string, Bucket>();

function live(key: string, now: number): Bucket | null {
  const b = buckets.get(key);
  if (!b) return null;
  if (b.resetAt <= now) {
    buckets.delete(key);
    return null;
  }
  return b;
}

function prune(now: number) {
  if (buckets.size < MAX_BUCKETS) return;
  for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
  // Still full of live entries: drop the oldest ones.
  for (const k of buckets.keys()) {
    if (buckets.size < MAX_BUCKETS) break;
    buckets.delete(k);
  }
}

/** Has `key` already used up `limit`? Does not count this call. */
export function isLimited(key: string, limit: number): boolean {
  return (live(key, Date.now())?.count ?? 0) >= limit;
}

/** Count one use of `key` in the current window. */
export function hit(key: string, windowMs: number): number {
  const now = Date.now();
  const b = live(key, now);
  if (b) return ++b.count;
  prune(now);
  buckets.set(key, { count: 1, resetAt: now + windowMs });
  return 1;
}

/** Count this call and say whether it is within `limit` per window. */
export function allow(key: string, limit: number, windowMs: number): boolean {
  if (isLimited(key, limit)) return false;
  hit(key, windowMs);
  return true;
}

export function clearLimit(key: string): void {
  buckets.delete(key);
}

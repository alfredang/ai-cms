/** A path on this site to send someone back to; anything else gives `fallback`. */
export function safeInternalPath(raw: string | null | undefined, fallback = "/admin"): string {
  if (!raw || !raw.startsWith("/")) return fallback;
  const base = "https://internal.invalid";
  try {
    const url = new URL(raw, base);
    if (url.origin !== base) return fallback;
    const path = `${url.pathname}${url.search}${url.hash}`;
    // "/..//host" normalises to "//host", which a browser reads as another site.
    return path.startsWith("//") ? fallback : path;
  } catch {
    return fallback;
  }
}

import { NextRequest, NextResponse } from "next/server";
import { hasSignedAdminSession } from "@/lib/admin-session-edge";

// Only the contact form (on / and /contact) reads ?source= for lead
// attribution. On any other path the param just minted URL variants that
// Search Console kept as "Crawled - currently not indexed" (e.g.
// /ai-solutions?source=project-pong-game-aisol). 308 them to the clean URL.
function stripsSource(pathname: string) {
  return pathname !== "/" && pathname !== "/contact" && !pathname.startsWith("/api/");
}

export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (req.nextUrl.searchParams.has("source") && stripsSource(pathname)) {
    const url = req.nextUrl.clone();
    url.searchParams.delete("source");
    return NextResponse.redirect(url, 308);
  }

  // Always forward the resolved pathname so AdminLayout (RSC) can detect the
  // login route and skip its own cookie-bounce — otherwise /admin/login loops.
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-pathname", pathname);
  const passthrough = () =>
    NextResponse.next({ request: { headers: requestHeaders } });

  if (!pathname.startsWith("/admin") || pathname === "/admin/login") {
    return passthrough();
  }
  // First gate only. Every admin page, server action and API route checks the
  // session and role again (src/lib/admin-role.ts), because middleware is not
  // guaranteed to see every request variant.
  if (await hasSignedAdminSession(req)) {
    return passthrough();
  }
  // Diagnostic: list every cookie name the request DID send so we can spot
  // whether the session cookie was renamed, dropped, or simply never issued.
  // Logs to the Next dev server console — does not leak to the browser.
  const cookieNames = req.cookies.getAll().map((c) => c.name);
  console.warn(
    `[middleware] bouncing → /admin/login (path=${pathname}) — cookies present: [${cookieNames.join(", ") || "(none)"}]`,
  );
  const url = req.nextUrl.clone();
  url.pathname = "/admin/login";
  url.searchParams.set("from", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    // Any page carrying ?source= (stripped above unless it is / or /contact).
    {
      source: "/((?!_next/|api/).*)",
      has: [{ type: "query", key: "source" }],
    },
  ],
};

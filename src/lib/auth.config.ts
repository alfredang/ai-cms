import type { NextAuthConfig } from "next-auth";

// 90-day session. updateAge=0 means every request re-issues the cookie with a
// fresh expiry, so an active admin is not logged out (sliding window). The same
// maxAge is applied to the cookie itself so it survives browser restarts.
const SESSION_SEC = 60 * 60 * 24 * 90;
const useSecureCookie = process.env.NODE_ENV === "production";
const sessionCookieName = useSecureCookie
  ? "__Secure-authjs.session-token"
  : "authjs.session-token";

// Edge-safe subset of the auth config used by middleware.
// No DB imports, no bcrypt — those only live in src/lib/auth.ts.
export const authConfig: NextAuthConfig = {
  trustHost: true,
  session: { strategy: "jwt", maxAge: SESSION_SEC, updateAge: 0 },
  cookies: {
    sessionToken: {
      name: sessionCookieName,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: useSecureCookie,
        maxAge: SESSION_SEC,
      },
    },
  },
  pages: { signIn: "/admin/login" },
  providers: [],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role ?? "admin";
        token.uid = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.uid as string) ?? "";
        session.user.role = (token.role as string) ?? "admin";
      }
      return session;
    },
  },
};

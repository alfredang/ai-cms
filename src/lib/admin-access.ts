/** Which admin areas each role may open. No server imports. */
export type AdminRole = "admin" | "editor" | "author";

function within(pathname: string, area: string): boolean {
  return pathname === area || pathname.startsWith(`${area}/`);
}

export function canAccessRoute(role: AdminRole, pathname: string): boolean {
  if (role === "admin") return true;
  if (role === "editor") {
    // Editor: same as admin except cannot manage users or credentials.
    return !(within(pathname, "/admin/users") || within(pathname, "/admin/settings/credentials"));
  }
  if (role === "author") {
    // Author: only dashboard + own posts + media upload (for embedding images).
    return (
      pathname === "/admin" ||
      within(pathname, "/admin/posts") ||
      within(pathname, "/admin/media")
    );
  }
  return false;
}

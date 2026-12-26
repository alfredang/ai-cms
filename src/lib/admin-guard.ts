/**
 * Admin guard for API routes: a verified session whose role may open `area`
 * (the admin page the route serves). See admin-role.ts.
 */
import { canAccessRoute, getAdminSession } from "./admin-role";

export async function isAdminRequest(area: string): Promise<boolean> {
  const session = await getAdminSession();
  return session !== null && canAccessRoute(session.role, area);
}

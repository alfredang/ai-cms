import { inArray } from "drizzle-orm";
import { db } from "@/db";
import { posts } from "@/db/schema";
import type { AdminSession } from "./admin-role";

/** Authors may change only their own posts; admins and editors any post. */
export async function mayEditPosts(session: AdminSession, ids: number[]): Promise<boolean> {
  if (session.role !== "author") return true;
  const wanted = new Set(ids);
  const rows = await db
    .select({ id: posts.id, authorId: posts.authorId })
    .from(posts)
    .where(inArray(posts.id, [...wanted]));
  return rows.length === wanted.size && rows.every((r) => r.authorId === Number(session.id));
}

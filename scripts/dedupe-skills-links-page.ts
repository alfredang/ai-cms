/**
 * GSC "Duplicate, Google chose different canonical than user" (Nov 2026):
 * /e281a0links-to-skills-framework-skills-report-skills-dashboard-2 is a
 * byte-identical WordPress-import copy of the page without the "-2" suffix,
 * and both were self-canonical and in the sitemap.
 *
 * Fix: archive the "-2" copy (drops it from the sitemap) and 301 it to the
 * original. Pushes ONLY this page row and this redirect to production, so no
 * other prod page is overwritten by local state.
 *
 * Idempotent. Run:
 *   npx tsx --env-file=.env scripts/dedupe-skills-links-page.ts [--push]
 */
import { eq } from "drizzle-orm";
import { db } from "../src/db";
import { pages, redirects, users, categories } from "../src/db/schema";

const KEEP = "e281a0links-to-skills-framework-skills-report-skills-dashboard";
const DUP = `${KEEP}-2`;

async function main() {
  const push = process.argv.includes("--push");
  const [keep] = await db.select().from(pages).where(eq(pages.slug, KEEP)).limit(1);
  const [dup] = await db.select().from(pages).where(eq(pages.slug, DUP)).limit(1);
  if (!keep || keep.status !== "published") throw new Error(`Canonical page /${KEEP} is not published`);
  if (!dup) throw new Error(`Duplicate page /${DUP} not found`);
  if (dup.contentHtml !== keep.contentHtml) throw new Error("Pages are no longer identical; refusing to archive");

  await db.update(pages).set({ status: "archived" }).where(eq(pages.id, dup.id));
  await db
    .insert(redirects)
    .values({ fromPath: `/${DUP}`, toPath: `/${KEEP}`, statusCode: 301 })
    .onConflictDoUpdate({ target: redirects.fromPath, set: { toPath: `/${KEEP}`, statusCode: 301 } });
  console.log(`local: archived /${DUP}, 301 → /${KEEP}`);
  if (!push) return;

  const baseUrl = process.env.REMOTE_SYNC_URL?.replace(/\/$/, "");
  if (!baseUrl || !/(^|\.)tertiaryinfotech\.com$/.test(new URL(baseUrl).hostname)) {
    throw new Error("REMOTE_SYNC_URL must point at tertiaryinfotech.com");
  }
  const auth = process.env.SYNC_API_TOKEN
    ? `Bearer ${process.env.SYNC_API_TOKEN}`
    : `Basic ${Buffer.from(`${process.env.ADMIN_EMAIL}:${process.env.ADMIN_PASSWORD}`).toString("base64")}`;
  const post = async (path: string, body: unknown) => {
    const res = await fetch(`${baseUrl}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: auth },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`POST ${path} → ${res.status}: ${text}`);
    console.log(`remote ${path}: ${text}`);
  };

  const [author] = dup.authorId
    ? await db.select().from(users).where(eq(users.id, dup.authorId)).limit(1)
    : [];
  const [cat] = dup.categoryId
    ? await db.select().from(categories).where(eq(categories.id, dup.categoryId)).limit(1)
    : [];
  await post("/api/admin/sync/pages", {
    pages: [
      {
        slug: dup.slug,
        title: dup.title,
        excerpt: dup.excerpt,
        content: dup.content,
        contentHtml: dup.contentHtml,
        status: "archived",
        seoTitle: dup.seoTitle,
        seoDescription: dup.seoDescription,
        seoKeywords: dup.seoKeywords,
        ogImage: dup.ogImage,
        canonicalUrl: dup.canonicalUrl,
        noIndex: dup.noIndex,
        authorEmail: author?.email ?? null,
        categorySlug: cat?.slug ?? null,
        publishedAt: dup.publishedAt ? dup.publishedAt.toISOString() : null,
        createdAt: dup.createdAt ? dup.createdAt.toISOString() : null,
      },
    ],
  });
  await post("/api/admin/sync/redirects", {
    redirects: [{ fromPath: `/${DUP}`, toPath: `/${KEEP}`, statusCode: 301 }],
  });
}

main().then(() => process.exit(0), (e) => { console.error(e.message); process.exit(1); });

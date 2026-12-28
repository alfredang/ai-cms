/**
 * Rebuild an EMPTY local database from the live public site.
 *
 * The production DB is not reachable from a developer machine, so when the
 * local one is lost this reads the published posts and pages back from
 * https://www.tertiaryinfotech.com (their bodies are rendered verbatim).
 *
 *   createdb tertiaryinfotech
 *   npm run db:push
 *   npm run db:restore-local -- [--backup <posts.json>]
 *
 * --backup takes a JSON dump of `posts` rows. A dumped row is used only when
 * its body still equals the live page; otherwise the live page wins and the
 * dump supplies just the fields the page does not show.
 *
 * Not recoverable this way: leads, drafts, noindex pages, saved credentials
 * and admin settings.
 *
 * Safety: writes only to a localhost database that has no posts or pages, and
 * turns the hourly local -> production sync OFF first. That sync defaults to
 * ON when its setting is missing, and would push this copy over production.
 */
import { readFileSync } from "node:fs";
import bcrypt from "bcryptjs";
import { parse } from "node-html-parser";
import { sql } from "drizzle-orm";
import { db } from "../src/db";
import {
  categories, menuItems, menus, pages, posts, postTags, redirects, settings, tags, users,
} from "../src/db/schema";
import { htmlToTipTap } from "../src/lib/tiptap-from-html";

const SITE = "https://www.tertiaryinfotech.com";
const EXPECTED_DB = "tertiaryinfotech";
const ADMIN_ID = 2; // post dumps reference the seeded admin by this id

type PostRow = typeof posts.$inferInsert;
type DumpedPost = Omit<PostRow, "publishedAt" | "createdAt" | "updatedAt"> & {
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

function assertLocal() {
  const url = new URL(process.env.DATABASE_URL ?? "");
  const name = url.pathname.slice(1);
  if (!["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) || name !== EXPECTED_DB) {
    throw new Error(`Refusing: DATABASE_URL must be the local "${EXPECTED_DB}" database (got ${url.hostname}/${name})`);
  }
}

async function getText(url: string): Promise<{ status: number; url: string; text: string }> {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { redirect: "follow" });
      if (res.status >= 500 && attempt < 4) throw new Error(`HTTP ${res.status}`);
      return { status: res.status, url: res.url, text: await res.text() };
    } catch (err) {
      if (attempt >= 4) throw err;
      await new Promise((r) => setTimeout(r, attempt * 1000));
    }
  }
}

async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out = new Array<R>(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i]);
      }
    }),
  );
  return out;
}

/** The verbatim HTML between two template markers. Throws if the template changed. */
function between(html: string, start: string, end: string, what: string): string {
  const from = html.indexOf(start);
  const to = html.indexOf(end, from);
  if (from < 0 || to < 0) throw new Error(`Could not find the body of ${what}; the page template changed`);
  return html.slice(from + start.length, to);
}

function readHead(html: string) {
  const root = parse(html);
  const meta = (key: string) =>
    root.querySelector(`meta[property="${key}"]`)?.getAttribute("content") ??
    root.querySelector(`meta[name="${key}"]`)?.getAttribute("content") ??
    null;
  const ld = root
    .querySelectorAll('script[type="application/ld+json"]')
    .map((s) => JSON.parse(s.rawText) as Record<string, unknown>);
  return {
    root,
    meta,
    ld: (type: string) => ld.find((x) => x["@type"] === type),
    canonical: root.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
    noIndex: (meta("robots") ?? "").includes("noindex"),
  };
}

/** What src/app/blog/[slug]/page.tsx does to contentHtml before rendering it. */
function renderedPostBody(html: string, featuredImage: string | null | undefined): string {
  const img = html.match(/^\s*(?:<p[^>]*>\s*)?<img[^>]*src=["']([^"']+)["'][^>]*>\s*(?:<\/p>)?/i);
  const body = img && featuredImage && img[1] === featuredImage ? html.slice(img[0].length) : html;
  return body.replace(/<(\/?)h1(\s[^>]*|)>/gi, "<$1h2$2>");
}

const tidy = (v: string) => v.replace(/\s+/g, " ");
const date = (v: string | null | undefined) => (v ? new Date(v) : null);

async function fetchPost(slug: string) {
  const { status, text } = await getText(`${SITE}/blog/${slug}`);
  if (status !== 200) throw new Error(`/blog/${slug} returned ${status}`);
  const h = readHead(text);
  const article = h.ld("Article") as { headline: string; image?: string } | undefined;
  if (!article) throw new Error(`/blog/${slug} has no Article data`);
  const links = h.root.querySelectorAll(".blog-article-taxonomy a");
  const pick = (param: string) =>
    links
      .map((a) => ({
        slug: new URL(a.getAttribute("href") ?? "", SITE).searchParams.get(param),
        name: a.text.trim(),
      }))
      .filter((x): x is { slug: string; name: string } => Boolean(x.slug));
  const featuredImage = article.image ?? null;
  const ogImage = h.meta("og:image");
  return {
    slug,
    title: article.headline,
    seoTitle: h.meta("og:title"),
    seoDescription: h.meta("description"),
    seoKeywords: h.meta("keywords"),
    canonicalUrl: h.canonical,
    noIndex: h.noIndex,
    featuredImage,
    ogImage: ogImage === featuredImage || ogImage?.endsWith("/icon-192.png") ? null : ogImage,
    publishedAt: h.meta("article:published_time"),
    updatedAt: h.meta("article:modified_time"),
    body: between(text, '<div class="prose-dark blog-article-body">', '</div><nav class="blog-article-footer"', slug),
    category: pick("category")[0] ?? null,
    tags: pick("tag"),
  };
}

async function fetchPage(slug: string) {
  const { status, url, text } = await getText(`${SITE}/${slug}`);
  if (status !== 200 || new URL(url).pathname !== `/${slug}`) return null;
  const h = readHead(text);
  const ld = h.ld("WebPage") as { dateModified?: string } | undefined;
  // Coded routes have no .prose-dark CMS body under this template.
  if (!ld || !text.includes('<div class="prose-dark">')) return null;
  const title = h.root.querySelector("main h1")?.text.trim() ?? slug;
  const ogTitle = h.meta("og:title");
  const ogImage = h.meta("og:image");
  return {
    slug,
    title,
    seoTitle: ogTitle === title ? null : ogTitle,
    seoDescription: h.meta("description"),
    seoKeywords: h.meta("keywords"),
    canonicalUrl: h.canonical,
    noIndex: h.noIndex,
    ogImage: ogImage?.endsWith("/icon-192.png") ? null : ogImage,
    updatedAt: ld.dateModified ?? null,
    body: between(text, '<div class="prose-dark">', '</div></div><section class="relative py-6 border-t', slug),
    // The template prints the repo button only for Portfolio-type categories.
    isPortfolio: h.root.querySelectorAll('main a[href^="https://github.com/alfredang/"]')
      .some((a) => a.classNames.includes("group inline-flex")),
  };
}

/** Excerpt and like count, which only the cards on /blog show. */
async function fetchCards(pageCount: number) {
  const cards = new Map<string, { excerpt: string | null; likeCount: number }>();
  const nums = Array.from({ length: pageCount }, (_, n) => n + 1);
  await mapLimit(nums, 2, async (n) => {
    const root = parse((await getText(`${SITE}/blog?page=${n}`)).text);
    for (const a of root.querySelectorAll('main a.card-hover[href^="/blog/"]')) {
      const teaser = tidy(a.querySelector("p")?.text.trim() ?? "");
      cards.set((a.getAttribute("href") ?? "").slice("/blog/".length), {
        // A trailing "…" means the card fell back to a snippet of the body.
        excerpt: teaser && !teaser.endsWith("…") ? teaser : null,
        likeCount: Number(a.querySelector('[title$=" likes"]')?.getAttribute("title")?.split(" ")[0] ?? 0) || 0,
      });
    }
  });
  return cards;
}

/** The homepage shows three random featured posts per request, so ask a few times. */
async function fetchFeatured(): Promise<Set<string>> {
  const found = new Set<string>();
  for (let n = 0; n < 15; n++) {
    const root = parse((await getText(`${SITE}/`)).text);
    const heading = root.querySelectorAll("h2").find((h) => h.text.trim() === "Featured articles");
    const block = heading?.parentNode?.parentNode?.parentNode;
    for (const a of block?.querySelectorAll('a.card-hover[href^="/blog/"]') ?? []) {
      found.add((a.getAttribute("href") ?? "").slice("/blog/".length));
    }
  }
  return found;
}

function readHeroKpis(root: ReturnType<typeof parse>) {
  return root
    .querySelectorAll("main a.group.block")
    .filter((a) => a.querySelector(".font-display") && a.querySelector(".kicker"))
    .map((a) => {
      const href = a.getAttribute("href") ?? "/";
      const sublabel = a.querySelector(".kicker")!.nextElementSibling?.text.trim();
      return {
        value: tidy(a.querySelector(".font-display")!.text.trim()),
        label: tidy(a.querySelector(".kicker")!.text.trim()),
        ...(sublabel ? { sublabel: tidy(sublabel) } : {}),
        href,
        ...(a.getAttribute("target") === "_blank" && !href.startsWith("http") ? { openInNewTab: true } : {}),
      };
    });
}

async function main() {
  assertLocal();
  const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
  if (!email || !password) throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env");

  const counts = await db.execute<{ n: number }>(
    sql`select ((select count(*) from posts) + (select count(*) from pages))::int as n`,
  );
  if (counts.rows[0].n > 0) throw new Error("Refusing: this database already has posts or pages");

  // Before anything else, so a running dev server can never push a partial copy.
  await db
    .insert(settings)
    .values({ key: "db_sync_enabled", value: false })
    .onConflictDoUpdate({ target: settings.key, set: { value: false } });

  const i = process.argv.indexOf("--backup");
  const dump = i > 0 ? (JSON.parse(readFileSync(process.argv[i + 1], "utf8")) as DumpedPost[]) : [];
  const dumped = new Map(dump.map((p) => [p.slug, p]));

  const sitemap = (await getText(`${SITE}/sitemap.xml`)).text;
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const postSlugs = paths
    .filter((p) => p.startsWith("/blog/") && p !== "/blog/tags")
    .map((p) => p.slice("/blog/".length));
  const pageSlugs = paths.map((p) => p.slice(1)).filter((p) => p && !p.includes("/"));

  console.log(`Reading ${postSlugs.length} posts and up to ${pageSlugs.length} pages from ${SITE}`);
  const livePosts = await mapLimit(postSlugs, 4, fetchPost);
  const livePages = (await mapLimit(pageSlugs, 4, fetchPage)).filter((p) => p !== null);
  const home = readHead((await getText(`${SITE}/`)).text);
  const cards = await fetchCards(Math.ceil(postSlugs.length / 12));
  const featured = await fetchFeatured();

  // Dumped posts carry category ids; reuse them so the dump stays valid.
  const cats = new Map<string, { name: string; id?: number }>();
  for (const p of livePosts) {
    if (!p.category) continue;
    const known = cats.get(p.category.slug);
    cats.set(p.category.slug, { name: p.category.name, id: known?.id ?? dumped.get(p.slug)?.categoryId ?? undefined });
  }
  if (!cats.has("portfolio")) cats.set("portfolio", { name: "Portfolio" });
  const usedIds = [...cats.values()].map((c) => c.id).filter((x) => x !== undefined);
  let nextId = Math.max(0, ...usedIds) + 1;
  const pageTypes = new Set(["portfolio", "bespoke-apps", "general"]);
  const catRows = [...cats].map(([slug, c]) => ({
    id: c.id ?? nextId++,
    slug,
    name: c.name,
    type: pageTypes.has(slug) ? ("page" as const) : ("post" as const),
  }));
  const catId = new Map(catRows.map((c) => [c.slug, c.id]));

  const stats = { same: 0, updated: 0, liveOnly: 0 };
  const passwordHash = await bcrypt.hash(password, 10);

  await db.transaction(async (tx) => {
    await tx.insert(users).values({ id: ADMIN_ID, email, passwordHash, name: "Administrator", role: "admin" });
    await tx.insert(categories).values(catRows);
    const tagNames = new Map(livePosts.flatMap((p) => p.tags.map((t) => [t.slug, t.name] as const)));
    const tagRows = tagNames.size
      ? await tx.insert(tags).values([...tagNames].map(([slug, name]) => ({ slug, name }))).returning()
      : [];
    const tagId = new Map(tagRows.map((t) => [t.slug, t.id]));

    let nextPostId = Math.max(0, ...dump.map((p) => p.id ?? 0)) + 1;
    for (const p of livePosts) {
      const old = dumped.get(p.slug);
      const same = old ? renderedPostBody(old.contentHtml ?? "", old.featuredImage) === p.body : false;
      stats[same ? "same" : old ? "updated" : "liveOnly"]++;
      const id = old?.id ?? nextPostId++;
      await tx.insert(posts).values({
        id,
        slug: p.slug,
        title: p.title,
        excerpt: cards.get(p.slug)?.excerpt ?? old?.excerpt ?? null,
        content: same ? old!.content : htmlToTipTap(p.body),
        contentHtml: same ? old!.contentHtml : p.body,
        status: "published",
        seoTitle: p.seoTitle,
        seoDescription: p.seoDescription,
        seoKeywords: p.seoKeywords,
        ogImage: old?.ogImage ?? p.ogImage,
        canonicalUrl: p.canonicalUrl,
        noIndex: p.noIndex,
        authorId: old ? old.authorId : ADMIN_ID,
        featuredImage: p.featuredImage,
        categoryId: p.category ? catId.get(p.category.slug) : null,
        readingTime: old?.readingTime ?? null,
        featured: featured.has(p.slug),
        likeCount: cards.get(p.slug)?.likeCount ?? 0,
        publishedAt: date(p.publishedAt),
        createdAt: date(old?.createdAt ?? p.publishedAt) ?? undefined,
        updatedAt: date(p.updatedAt) ?? undefined,
      });
      const ids = p.tags.map((t) => tagId.get(t.slug)!);
      if (ids.length) await tx.insert(postTags).values(ids.map((t) => ({ postId: id, tagId: t })));
    }

    for (const p of livePages) {
      await tx.insert(pages).values({
        slug: p.slug,
        title: p.title,
        content: htmlToTipTap(p.body),
        contentHtml: p.body,
        status: "published",
        seoTitle: p.seoTitle,
        seoDescription: p.seoDescription,
        seoKeywords: p.seoKeywords,
        ogImage: p.ogImage,
        canonicalUrl: p.canonicalUrl,
        noIndex: p.noIndex,
        authorId: ADMIN_ID,
        categoryId: p.isPortfolio ? catId.get("portfolio") : null,
        publishedAt: date(p.updatedAt),
        createdAt: date(p.updatedAt) ?? undefined,
        updatedAt: date(p.updatedAt) ?? undefined,
      });
    }

    const [menu] = await tx.insert(menus).values({ location: "header", name: "Main" }).returning();
    const nav = home.root.querySelectorAll("header nav a").map((a, sortOrder) => ({
      menuId: menu.id,
      label: a.text.trim(),
      href: a.getAttribute("href") ?? "/",
      sortOrder,
      openInNewTab: a.getAttribute("target") === "_blank",
    }));
    if (nav.length) await tx.insert(menuItems).values(nav);

    // Only values read from the live site. push-to-remote sends every settings
    // row, so guessed values here could later overwrite production.
    const org = home.ld("Organization") as { logo?: string; taxID?: string } | undefined;
    const kpis = readHeroKpis(home.root);
    if (org?.logo) await tx.insert(settings).values({ key: "company_logo_url", value: org.logo });
    if (org?.taxID) await tx.insert(settings).values({ key: "company_uen", value: org.taxID });
    if (kpis.length) await tx.insert(settings).values({ key: "hero_kpis", value: kpis });

    const dup = "e281a0links-to-skills-framework-skills-report-skills-dashboard";
    await tx.insert(redirects).values({ fromPath: `/${dup}-2`, toPath: `/${dup}`, statusCode: 301 });

    for (const t of ["users", "categories", "posts"]) {
      await tx.execute(sql.raw(`select setval(pg_get_serial_sequence('${t}','id'), (select max(id) from ${t}))`));
    }
  });

  console.log(`Posts: ${livePosts.length} (${stats.same} from the backup, ${stats.updated} newer on live, ${stats.liveOnly} live only)`);
  console.log(`Pages: ${livePages.length} · categories: ${catRows.length} · featured posts: ${featured.size} · cards: ${cards.size}`);
  console.log("Hourly push to production is OFF for this database.");
}

main().then(
  () => process.exit(0),
  (err) => {
    console.error(err);
    process.exit(1);
  },
);

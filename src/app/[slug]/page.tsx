import { notFound, permanentRedirect } from "next/navigation";
import { db } from "@/db";
import { pages, posts, redirects, categories } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { Container } from "@/components/layout/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServiceLeadForm } from "@/components/sections/ServiceLeadForm";
import { FaGithub } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import type { Metadata } from "next";

const PORTFOLIO_CATEGORY_SLUGS = new Set(["portfolio", "bespoke-apps"]);

export const dynamic = "force-dynamic";

async function getPage(slug: string) {
  const [p] = await db
    .select()
    .from(pages)
    .where(and(eq(pages.slug, slug), eq(pages.status, "published")))
    .limit(1);
  return p;
}

function decodeSlug(slug: string) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) return { title: "Not found" };
  const canonical = page.canonicalUrl ?? `/${page.slug}`;
  const ogImage = page.ogImage ?? "/icon-192.png";
  const title = page.seoTitle ?? page.title;
  return {
    // Many stored SEO titles already end in the brand; the layout template
    // would add it a second time.
    title: title.includes("Tertiary Infotech Academy") ? { absolute: title } : title,
    description: page.seoDescription ?? page.excerpt ?? undefined,
    keywords: page.seoKeywords ?? undefined,
    alternates: { canonical },
    robots: page.noIndex ? { index: false } : undefined,
    openGraph: {
      title: page.seoTitle ?? page.title,
      description: page.seoDescription ?? page.excerpt ?? undefined,
      images: [ogImage],
      type: "article",
      url: `/${page.slug}`,
      locale: "en_SG",
      siteName: "Tertiary Infotech Academy",
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle ?? page.title,
      description: page.seoDescription ?? page.excerpt ?? undefined,
      images: [ogImage],
    },
  };
}

export default async function CmsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Reserved top-level routes are handled by their own pages; redirects table covers WP legacy paths.
  const [redir] = await db
    .select()
    .from(redirects)
    .where(eq(redirects.fromPath, `/${slug}`))
    .limit(1);
  // 308 (permanent) so Google consolidates link equity onto the new URL.
  // `redirect()` would emit a 307 and leave the legacy URL indexed.
  if (redir) permanentRedirect(redir.toPath);

  const page = await getPage(slug);
  if (!page) {
    // WordPress served posts at /<slug>.html. Ones without a redirects row
    // still 404'd in Search Console, sometimes with trailing %20s in the link.
    const legacy = decodeSlug(slug).trim().match(/^(.+)\.html$/);
    if (legacy) {
      const [post] = await db
        .select({ slug: posts.slug })
        .from(posts)
        .where(and(eq(posts.slug, legacy[1]), eq(posts.status, "published")))
        .limit(1);
      if (post) permanentRedirect(`/blog/${post.slug}`);
    }
    notFound();
  }

  const SITE_URL = "https://www.tertiaryinfotech.com";
  const pageUrl = `${SITE_URL}/${page.slug}`;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: page.title, item: pageUrl },
    ],
  };
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.seoTitle ?? page.title,
    description: page.seoDescription ?? page.excerpt ?? undefined,
    url: pageUrl,
    inLanguage: "en-SG",
    isPartOf: { "@type": "WebSite", name: "Tertiary Infotech Academy", url: SITE_URL },
    dateModified: page.updatedAt?.toISOString(),
  };

  // Source-tag the embedded lead form so submissions are attributable to this page
  const leadSource = `page-${page.slug}`;

  // Portfolio pages link out to their GitHub repo. The slug is not always the
  // repo name (e.g. /gamified-ai-learning-management-system is alfredang/ai-lms-tms),
  // so read the repo from the page's own "View on GitHub" link first.
  const [pageCategory] = page.categoryId
    ? await db.select().from(categories).where(eq(categories.id, page.categoryId)).limit(1)
    : [null];
  const isPortfolio = pageCategory ? PORTFOLIO_CATEGORY_SLUGS.has(pageCategory.slug) : false;
  const repo =
    page.contentHtml?.match(/github\.com\/alfredang\/([A-Za-z0-9._-]+)/)?.[1] ?? page.slug;
  const githubUrl = isPortfolio ? `https://github.com/alfredang/${repo}` : null;

  // Portfolio pages link to service pages with ?source=project-…-foot. Only
  // the contact form (on / and /contact) reads ?source=, so on any other path
  // the param just mints a crawlable URL variant: GSC listed dozens of them
  // as "Crawled - currently not indexed". Keep it for / and /contact only.
  const contentHtml = (page.contentHtml ?? "").replace(
    /href="(\/(?!contact\b)[^"?#]+)\?source=[^"#]*"/g,
    'href="$1"',
  );

  return (
    <>
      <Navbar />
      <main>
        <Container className="max-w-3xl py-6">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">{page.title}</h1>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-(--color-cyan)/40 transition"
            >
              <FaGithub className="w-5 h-5 text-white/80 group-hover:text-(--color-cyan) transition" />
              <span className="text-sm font-mono text-white/80 group-hover:text-(--color-cyan) transition">
                alfredang/{repo}
              </span>
              <HiArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-(--color-cyan) transition" />
            </a>
          )}
          <div
            className="prose-dark"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        </Container>

        {/* Consultation form — embedded on every DB-driven page so every URL doubles as a lead-gen funnel. */}
        <section className="relative py-6 border-t border-white/5">
          <div
            className="glow-blob"
            style={{
              bottom: "-30%",
              right: "10%",
              width: 460,
              height: 460,
              background: "radial-gradient(circle, #59EBFD 0%, transparent 70%)",
              opacity: 0.35,
            }}
          />
          <Container className="relative">
            <div className="grid lg:grid-cols-[1fr_1fr] gap-10 items-start">
              <div>
                <div className="kicker mb-3">[ FREE CONSULTATION ]</div>
                <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
                  Want something like <span className="gradient-text">{page.title}</span> for your team?
                </h2>
                <p className="mt-4 text-(--color-muted) leading-relaxed">
                  Tell us what you&apos;re building. We&apos;ll scope a fixed-fee deployment, share a working
                  prototype within 1&ndash;2 weeks, and hand over a self-hosted system you fully own — no
                  vendor lock-in, weekly demos, Singapore data residency by default.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-white/80">
                  <li>✓ Fixed-fee scoping with a clear deliverable</li>
                  <li>✓ Weekly demo cadence — no surprises</li>
                  <li>✓ Self-hosted in your own cloud — your data, your control</li>
                  <li>✓ Free reply within 1 business day</li>
                </ul>
              </div>
              <ServiceLeadForm
                source={leadSource}
                buttonLabel="Book my free consultation →"
                qualifyingPlaceholder="Tell us about the project — team size, timeline, must-have integrations…"
              />
            </div>
          </Container>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}

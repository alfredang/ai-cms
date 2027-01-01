import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiArrowLeft } from "react-icons/hi2";
import { Container } from "@/components/layout/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileAppLeadForm } from "@/components/sections/MobileAppLeadForm";
import { AppIcon } from "@/components/sections/AppIcon";
import { AppStoreBadge, GooglePlayBadge, GithubRepoButton } from "@/components/sections/StoreBadges";
import { MOBILE_APPS, appIcon, getMobileApp } from "@/lib/mobile-apps";
import { APP_SCREENSHOTS } from "@/lib/mobile-app-screenshots";

const SITE_URL = "https://www.tertiaryinfotech.com";

export function generateStaticParams() {
  return MOBILE_APPS.map((a) => ({ slug: a.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getMobileApp(slug);
  if (!app) return {};
  const pageUrl = `${SITE_URL}/apps/${app.id}`;
  const firstShot = APP_SCREENSHOTS[app.id]?.[0];
  const shot = firstShot && new URL(firstShot, SITE_URL).href;
  const title = `${app.name} — ${app.tagline} | Tertiary Infotech Academy`;
  const storeNames = app.ios && app.android ? "the App Store and Google Play" : app.android ? "Google Play" : "the App Store";
  const description = `${app.blurb} Built by Tertiary Infotech Academy. Download on ${storeNames}.`;
  return {
    // The root layout's title template adds the brand suffix.
    title: `${app.name} — ${app.tagline}`,
    description,
    keywords: `${app.name}, ${app.category}, native ${app.platform} app, mobile app development Singapore, ${app.tech}`,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "website",
      locale: "en_SG",
      url: pageUrl,
      title,
      description: app.blurb,
      siteName: "Tertiary Infotech Academy",
      images: shot ? [{ url: shot, alt: `${app.name} app screenshot` }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${app.name} — ${app.tagline}`,
      description: app.blurb,
      images: shot ? [shot] : undefined,
    },
  };
}

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getMobileApp(slug);
  if (!app) notFound();

  const pageUrl = `${SITE_URL}/apps/${app.id}`;
  const shots = APP_SCREENSHOTS[app.id] ?? [];
  // 3–4 fill the row; 5 or more are smaller so the next one peeks in and shows the row scrolls.
  const shotHeight = shots.length <= 2 ? "h-[360px]" : shots.length <= 4 ? "h-[420px]" : "h-[380px]";
  const leadSource = `app-${app.id}-page`;
  const storeNames = app.ios && app.android ? "the App Store and Google Play" : app.android ? "Google Play" : "the App Store";
  const downloadUrls = [app.ios, app.android].filter((url): url is string => Boolean(url));

  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    ...(app.playName ? { alternateName: app.playName } : {}),
    image: `${SITE_URL}${appIcon(app)}`,
    applicationCategory: app.category,
    operatingSystem: [app.ios && "iOS", app.android && "Android"].filter(Boolean).join(", "),
    description: app.about.join(" "),
    url: pageUrl,
    ...(downloadUrls.length ? { downloadUrl: downloadUrls } : {}),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Organization", name: "Tertiary Infotech Academy", url: SITE_URL },
    ...(shots.length ? { screenshot: shots.map((src) => new URL(src, SITE_URL).href) } : {}),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Mobile App Development", item: `${SITE_URL}/mobile-app-development` },
      { "@type": "ListItem", position: 3, name: app.name, item: pageUrl },
    ],
  };

  return (
    <>
      <Navbar />
      <main>
        {/* APP: details and highlights beside every screenshot */}
        <section className="relative py-6 overflow-hidden">
          <div
            className="glow-blob"
            style={{ top: "-10%", left: "-5%", width: 520, height: 520, background: "radial-gradient(circle, #5C00E5 0%, transparent 70%)" }}
          />
          <div
            className="glow-blob"
            style={{ top: "15%", right: "-10%", width: 460, height: 460, background: "radial-gradient(circle, rgba(89,235,253,0.45) 0%, transparent 70%)" }}
          />
          <Container className="relative">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
              {/* Takes whatever width the screenshots leave; splits in two when there are few or none. */}
              <div className="@container lg:flex-1 lg:min-w-[28.75rem]">
                <Link
                  href="/mobile-app-development"
                  className="inline-flex items-center gap-2 text-sm text-(--color-muted) hover:text-(--color-cyan) transition mb-3"
                >
                  <HiArrowLeft className="w-4 h-4" /> All mobile apps
                </Link>
                <div className="grid @4xl:grid-cols-[1.1fr_0.9fr] gap-x-10 gap-y-5 items-center">
                  <div>
                    <div className="kicker mb-3">
                      [ {app.category.toUpperCase()} · {app.platform.toUpperCase()} ]
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                      <AppIcon app={app} className="w-18 h-18 md:w-20 md:h-20" eager />
                      <div className="min-w-0">
                        <h1 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold leading-[1.05]">
                          {app.name}
                        </h1>
                        <p className="mt-1 text-(--color-cyan) font-medium leading-snug">{app.tagline}</p>
                        {app.playName && (
                          <p className="mt-1 text-xs text-(--color-muted)">On Google Play as “{app.playName}”</p>
                        )}
                      </div>
                    </div>
                    <p className="text-(--color-muted) mb-4">{app.blurb}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      {app.ios && <AppStoreBadge href={app.ios} />}
                      {app.android && <GooglePlayBadge href={app.android} />}
                      {app.github && <GithubRepoButton href={app.github} />}
                    </div>
                    <p className="mt-3 text-xs text-(--color-muted) font-mono">[ Free on {storeNames} · {app.tech} ]</p>
                  </div>
                  <ul aria-label="Highlights" className="border-t border-white/10 pt-4 space-y-2 text-sm @4xl:border-t-0 @4xl:border-l @4xl:pt-0 @4xl:pl-10 @4xl:space-y-3 @4xl:text-base">
                    {app.highlights.map((h) => (
                      <li key={h} className="flex gap-3 leading-snug">
                        <span className="text-(--color-green) font-mono" aria-hidden>✓</span>
                        <span className="text-white/90">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {shots.length > 0 && (
                <div
                  role="region"
                  aria-label={`${app.name} screenshots`}
                  tabIndex={0}
                  className="min-w-0 flex gap-3 overflow-x-auto snap-x p-0.5 rounded-xl focus-visible:outline-2 focus-visible:outline-(--color-cyan)"
                >
                  {shots.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={src}
                      src={src}
                      alt={i === 0 ? `${app.name} app — main screen` : `${app.name} screenshot ${i + 1}`}
                      width={460}
                      height={1000}
                      className={`shrink-0 snap-start w-auto max-w-none rounded-xl ring-1 ring-white/10 ${shotHeight}`}
                      loading={i < 4 ? "eager" : "lazy"}
                    />
                  ))}
                </div>
              )}
            </div>
          </Container>
        </section>

        {/* ABOUT + LEAD FORM */}
        <section className="relative py-6 overflow-hidden">
          <Container className="relative">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-center">
              <div className="min-w-0">
                <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-tight mb-3">
                  What <span className="gradient-text">{app.name}</span> does
                </h2>
                {app.about.map((para) => (
                  <p key={para} className="text-(--color-muted) leading-relaxed mb-3">{para}</p>
                ))}
                <div className="border-t border-white/10 mt-5 pt-5">
                  <div className="kicker mb-3">[ WANT AN APP LIKE {app.name.toUpperCase()}? ]</div>
                  <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-tight mb-3">
                    We design, build and ship native mobile apps
                  </h2>
                  <p className="text-(--color-muted)">
                    {app.name} was designed, built and published by us — from a blank repo to the
                    store. Tell us about your app idea and we will scope it on a free 30-minute call.
                    See the full process on our{" "}
                    <Link href="/mobile-app-development" className="text-(--color-cyan) hover:underline">
                      mobile app development
                    </Link>{" "}
                    page.
                  </p>
                </div>
              </div>
              <MobileAppLeadForm source={leadSource} compact />
            </div>
          </Container>
        </section>
      </main>
      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    </>
  );
}

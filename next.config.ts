import type { NextConfig } from "next";
import { LEGACY_SEO_REDIRECTS } from "./src/lib/legacy-seo-redirects";

const nextConfig: NextConfig = {
  output: "standalone",
  // Next's standalone tracer doesn't auto-include the optional native
  // subpackages shipped alongside @anthropic-ai/claude-agent-sdk (the
  // linux-x64 / arm64 binary that powers the chatbot subprocess). Force
  // them in so the Docker image isn't missing the binary at runtime.
  outputFileTracingIncludes: {
    "/api/chat": ["./node_modules/@anthropic-ai/**/*"],
    "/api/ai/assist": ["./node_modules/@anthropic-ai/**/*"],
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.tertiaryinfotech.com" },
      // This site's own Cloudflare R2 bucket (logo, uploaded media). Exact host
      // only: a wildcard would let the image optimiser fetch anyone's bucket.
      { protocol: "https", hostname: "pub-62aa61537a134e9780c302c6f0795233.r2.dev" },
    ],
  },
  async redirects() {
    // Dynamic redirects (from `redirects` DB table) are handled in middleware.
    // Multi-segment WordPress archive URLs never reach /[slug]'s redirects
    // lookup, so Google kept reporting them as 404s. Send them to the blog.
    return [
      // The bare domain served the whole site with 200, a duplicate of www.
      // GSC listed tertiaryinfotech.com/blog?category=… as "Crawled - currently
      // not indexed". Send every apex URL to www (query string is kept).
      // robots.txt is excluded: see rewrites() below.
      {
        source: "/:path((?!robots\\.txt).*)",
        has: [{ type: "host", value: "tertiaryinfotech.com" }],
        destination: "https://www.tertiaryinfotech.com/:path",
        permanent: true,
      },
      // Fractal Wallpaper became LahLah Elements under the same App Store listing.
      { source: "/apps/fractal", destination: "/apps/elements", permanent: true },
      { source: "/category/:path*", destination: "/blog", permanent: true },
      { source: "/tag/:path*", destination: "/blog", permanent: true },
      { source: "/author/:path*", destination: "/blog", permanent: true },
      { source: "/:year(\\d{4})/:path*", destination: "/blog", permanent: true },
      { source: "/blog/page/:n(\\d+)", destination: "/blog?page=:n", permanent: true },
      // Spam sites (reinforcementroofing.com, stars.ne.jp) link to made-up video
      // files such as /media/mp4/<hash>.mp4?t={seek_to_start_number}. This site
      // has never served /media or /assets, so they 404'd and failed the GSC
      // "Not found (404)" validation twice (Dec 12, Dec 19 2026).
      { source: "/media/:path*", destination: "/", permanent: true },
      { source: "/assets/:path*", destination: "/", permanent: true },
      // The WP import stored slugs that began with a U+2060 word joiner as
      // "e281a0<slug>"; old links still carry the raw character.
      // Listed first: the word-joiner rule below would otherwise add a hop.
      { source: "/%E2%81%A0ato", destination: "/ssg-ato-application", permanent: true },
      { source: "/%E2%81%A0tpqa", destination: "/tpqa-consultancy", permanent: true },
      { source: "/%E2%81%A0:slug", destination: "/e281a0:slug", permanent: true },
      ...Object.entries(LEGACY_SEO_REDIRECTS).map(([slug, destination]) => ({
        source: `/${slug}`,
        destination,
        permanent: true,
      })),
    ];
  },
  async rewrites() {
    return {
      // The apex host must answer robots.txt itself. Redirected to www's file,
      // Google applied www's facet Disallow rules to apex URLs, so it could
      // never crawl tertiaryinfotech.com/blog?category=… to see the 308 above;
      // they stayed "Indexed, though blocked by robots.txt". Every apex URL
      // redirects, so allowing everything there is safe.
      beforeFiles: [
        {
          source: "/robots.txt",
          has: [{ type: "host", value: "tertiaryinfotech.com" }],
          destination: "/robots-apex.txt",
        },
      ],
    };
  },
  async headers() {
    // Non-page files (fonts, icons, OG images) were crawled and reported as
    // "Crawled - currently not indexed". noindex moves them out of that bucket;
    // they still load normally for browsers and social previews.
    const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];
    const security = [
      { key: "Strict-Transport-Security", value: "max-age=31536000" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Content-Security-Policy",
        value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
      },
    ];
    return [
      { source: "/:path*", headers: security },
      { source: "/_next/static/:path*", headers: noindex },
      { source: "/favicon.ico", headers: noindex },
      { source: "/icon-:size.png", headers: noindex },
      { source: "/app-icons/:path*", headers: noindex },
      { source: "/opengraph-image", headers: noindex },
      { source: "/robots-apex.txt", headers: noindex },
    ];
  },
};

export default nextConfig;

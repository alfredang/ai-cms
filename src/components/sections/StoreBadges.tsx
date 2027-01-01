import { FaGithub } from "react-icons/fa6";

const APPLE_BADGE =
  "https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg";
const GOOGLE_BADGE =
  "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png";

// All three buttons share one visible height (h-11, 44px). Change them together.

/** Official "Download on the App Store" badge linking to the listing. */
export function AppStoreBadge({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" title="Download on the App Store" className="block h-11 shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={APPLE_BADGE} alt="Download on the App Store" className="h-full w-auto max-w-none" loading="lazy" />
    </a>
  );
}

/**
 * Official "Get it on Google Play" badge linking to the listing.
 * Google's 646×250 PNG has 41px of transparent padding around a 564×168 badge, so the
 * link crops to the badge itself. Without this it renders a third smaller than Apple's.
 */
export function GooglePlayBadge({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" title="Get it on Google Play" className="relative block h-11 aspect-[564/168] shrink-0 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={GOOGLE_BADGE}
        alt="Get it on Google Play"
        className="absolute max-w-none w-[calc(646/564*100%)] h-[calc(250/168*100%)] left-[calc(-41/564*100%)] top-[calc(-41/168*100%)]"
        loading="lazy"
      />
    </a>
  );
}

/** GitHub repo link styled as a pill button to sit beside the store badges. */
export function GithubRepoButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title="View the source on GitHub"
      className="inline-flex items-center justify-center gap-2 h-11 px-3.5 shrink-0 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 text-sm font-semibold text-white/90 hover:border-(--color-cyan)/50 hover:text-(--color-cyan) transition"
    >
      <FaGithub className="w-5 h-5" />
      View on GitHub
    </a>
  );
}

import Link from "next/link";
import { FaApple, FaGooglePlay, FaGithub } from "react-icons/fa6";
import { HiArrowRight } from "react-icons/hi2";
import type { MobileApp } from "@/lib/mobile-apps";
import { AppIcon } from "./AppIcon";

const ACCENT: Record<MobileApp["accent"], { line: string; chip: string; glow: string }> = {
  cyan: {
    line: "from-(--color-cyan) to-transparent",
    chip: "text-(--color-cyan)",
    glow: "from-(--color-cyan)/25",
  },
  blue: {
    line: "from-(--color-cyan) to-transparent",
    chip: "text-(--color-cyan)",
    glow: "from-(--color-cyan)/25",
  },
  purple: {
    line: "from-(--color-purple) to-transparent",
    chip: "text-(--color-purple-light)",
    glow: "from-(--color-purple)/30",
  },
  amber: {
    line: "from-(--color-amber) to-transparent",
    chip: "text-(--color-amber)",
    glow: "from-(--color-amber)/25",
  },
  green: {
    line: "from-(--color-green) to-transparent",
    chip: "text-(--color-green)",
    glow: "from-(--color-green)/25",
  },
};

export function MobileAppCard({ app }: { app: MobileApp }) {
  const a = ACCENT[app.accent];
  return (
    <div className="glass card-hover p-6 relative overflow-hidden flex flex-col">
      <div className={`absolute top-0 inset-x-0 h-px bg-gradient-to-r ${a.line}`} />
      <div
        className={`pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br ${a.glow} to-transparent blur-2xl opacity-60`}
      />
      <div className="flex items-start gap-4 mb-3">
        <AppIcon app={app} className="w-16 h-16" />
        <div className="min-w-0">
          <p className={`text-xs font-mono ${a.chip}`}>{app.category}</p>
          <h3 className="mt-1 font-display font-bold text-lg leading-tight">
            <Link href={`/apps/${app.id}`} className="hover:text-(--color-cyan) transition">
              {app.name}
            </Link>
          </h3>
          <p className="text-sm text-(--color-cyan) mt-0.5">{app.tagline}</p>
          {app.playName && (
            <p className="text-xs text-(--color-muted) mt-0.5">On Google Play as “{app.playName}”</p>
          )}
        </div>
      </div>
      <p className="text-sm text-(--color-muted) leading-relaxed flex-1">{app.blurb}</p>
      <p className="mt-4 text-xs font-mono text-white/60">{app.tech}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {app.ios && (
          <StoreLink href={app.ios} label="App Store" icon={<FaApple className="w-3.5 h-3.5" />} />
        )}
        {app.android && (
          <StoreLink
            href={app.android}
            label="Google Play"
            icon={<FaGooglePlay className="w-3 h-3" />}
          />
        )}
        {app.github && (
          <StoreLink href={app.github} label="GitHub" icon={<FaGithub className="w-3.5 h-3.5" />} />
        )}
      </div>
      <Link
        href={`/apps/${app.id}`}
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-(--color-cyan) hover:gap-2.5 transition-all"
      >
        View app details <HiArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

function StoreLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={`${label} →`}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/12 bg-white/3 text-xs text-white/80 hover:border-(--color-cyan)/50 hover:text-(--color-cyan) transition"
    >
      {icon}
      {label}
    </a>
  );
}

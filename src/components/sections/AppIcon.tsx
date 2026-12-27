import { appIcon, type MobileApp } from "@/lib/mobile-apps";

/** The app's store icon, with the rounded corners the stores apply. */
export function AppIcon({ app, className, eager }: { app: MobileApp; className: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={appIcon(app)}
      alt={`${app.name} app icon`}
      width={256}
      height={256}
      loading={eager ? "eager" : "lazy"}
      className={`shrink-0 rounded-[22%] object-cover ring-1 ring-white/10 ${className}`}
    />
  );
}

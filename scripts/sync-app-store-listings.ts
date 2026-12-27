/**
 * Refresh the portfolio's app icons from the App Store and Google Play, and
 * report every title in src/lib/mobile-apps.ts that no longer matches its
 * live store listing. Icons are written to public/app-icons/<id>.webp.
 *
 *   npx tsx scripts/sync-app-store-listings.ts
 *
 * Exits 1 when a title differs or a listing is missing. Titles are not
 * rewritten: a rename can mean a different app, so the copy needs a look too.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { MOBILE_APPS, appIcon } from "../src/lib/mobile-apps";

type Listing = { title: string; icon: string };

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36";

/** fetch with retries: the stores drop the odd connection on a long run. */
async function get(url: string, init?: RequestInit): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fetch(url, init);
    } catch (err) {
      if (attempt === 4) throw err;
      await new Promise((r) => setTimeout(r, attempt * 1000));
    }
  }
}

const appleId = (url: string) => url.match(/id(\d+)/)?.[1] ?? "";

async function appleListings(ids: string[]): Promise<Map<string, Listing>> {
  const res = await get(`https://itunes.apple.com/lookup?country=sg&id=${ids.join(",")}`);
  if (!res.ok) throw new Error(`App Store lookup: HTTP ${res.status}`);
  const { results } = (await res.json()) as {
    results: { trackId: number; trackName: string; artworkUrl512: string }[];
  };
  return new Map(results.map((r) => [String(r.trackId), { title: r.trackName, icon: r.artworkUrl512 }]));
}

const decode = (s: string) =>
  s.replace(/<[^>]+>/g, "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").trim();

async function playListing(url: string): Promise<Listing | null> {
  const res = await get(`${url}&hl=en&gl=SG`, { headers: { "User-Agent": UA } });
  if (!res.ok) return null;
  const html = await res.text();
  const title = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  const icon = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  return title && icon ? { title: decode(title), icon: `${icon.replace(/=[^/]*$/, "")}=s512` } : null;
}

// The two stores often differ only in spacing, punctuation or word order.
const words = (s: string) => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).sort().join(" ");

async function main() {
  const root = path.join(__dirname, "..", "public");
  await mkdir(path.join(root, "app-icons"), { recursive: true });
  const apple = await appleListings(MOBILE_APPS.flatMap((a) => (a.ios ? [appleId(a.ios)] : [])));
  let problems = 0;
  const report = (msg: string) => {
    problems++;
    console.log(`✗ ${msg}`);
  };

  for (const app of MOBILE_APPS) {
    const ios = app.ios ? apple.get(appleId(app.ios)) : undefined;
    const play = app.android ? await playListing(app.android) : null;
    if (app.ios && !ios) report(`${app.id}: not found on the App Store`);
    if (app.android && !play) report(`${app.id}: not found on Google Play`);
    if (ios && ios.title !== app.name) report(`${app.id}: name is "${app.name}", App Store says "${ios.title}"`);
    const shown = app.playName ?? app.name;
    if (play && words(play.title) !== words(shown)) {
      report(`${app.id}: Google Play title is "${shown}", Google Play says "${play.title}"`);
    }

    const icon = ios?.icon ?? play?.icon;
    if (!icon) continue;
    const res = await get(icon);
    if (!res.ok) {
      report(`${app.id}: icon HTTP ${res.status}`);
      continue;
    }
    await sharp(Buffer.from(await res.arrayBuffer()))
      .resize(256, 256)
      .webp({ quality: 88 })
      .toFile(path.join(root, appIcon(app)));
  }
  console.log(`${MOBILE_APPS.length} apps checked, ${problems} problem(s).`);
  if (problems) process.exitCode = 1;
}

main();

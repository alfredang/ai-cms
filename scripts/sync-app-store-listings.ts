/**
 * Refresh the portfolio's app icons and report every title in
 * src/lib/mobile-apps.ts that differs from its live store listing. Icons are
 * written to public/app-icons/<id>.webp.
 *
 * The icon in the local iOS project wins: after a redesign the stores keep the
 * old one until the update passes review. Without the project folder (set
 * MOBILE_IOS_DIR if it is elsewhere) the store icon is used.
 *
 *   npx tsx scripts/sync-app-store-listings.ts
 *
 * Exits 1 when a title differs or a listing is missing. Titles are not
 * rewritten: a rename can mean a different app, so the copy needs a look too.
 * A difference is expected while a renamed app waits for store review.
 */
import { mkdir, readdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import { MOBILE_APPS, appIcon } from "../src/lib/mobile-apps";

type Listing = { title: string; icon: string };

const IOS_DIR = process.env.MOBILE_IOS_DIR ?? path.join(os.homedir(), "projects/tertiary/mobile/iOS");

/** App id → its asset catalogue in the local iOS projects, without ".xcassets". */
const LOCAL_ICONS: Record<string, string> = {
  potluckhub: "potluckapp/Potluck/Assets",
  sgmrt: "sgmrtapp/SGMRTApp/Assets",
  tapcard: "lahlahcardapp/Tapcard/Resources/Assets",
  runtrack: "lahlahrun/RunTrackGPS/RunTrackGPS/Resources/Assets",
  sudoku: "sudokuapp/SudokuApp/Resources/Assets",
  notepad: "lahlahnoteapp/Resources/Assets",
  ai4kids: "ai4kidsapp/Resources/Assets",
  iotflow: "iotplatformapp/IoTFlow/Assets",
  wordsearch: "crosswordpuzzleapp/CrosswordPuzzleApp/Resources/Assets",
  tangpoems: "tangpeoms/TangPoems/Assets",
  sgbus: "sgbusapp/SGBusApp/Assets",
  hanyupinyin: "hanyupinyinapp/HanyuPinyin/Assets",
  zenasana: "lahlahyogaapp/Resources/Assets",
  passportphoto: "lahlahpassportphotoapp/Resources/Assets",
  speedtyping: "speedtypingapp/SpeedTyping/Resources/Assets",
  "music-theory-maestro": "lahlahmusicapp/Resources/Assets",
  spinwheel: "lahlahspinapp/Resources/Assets",
  freefood: "freefoodapp/freefoodapp/Assets",
  sgcarpark: "sgcarparkapp/sgcarpark/Resources/Assets",
  phonics: "lahlahphonicsapp/Resources/Assets",
  hrms: "hrmsapp/TertiaryHRMSiOSApp/Resources/Assets",
  markdown: "lahlahwikiapp/Sources/Assets",
  wifispeed: "wifispeedapp/WiFiSpeed/Assets",
  daodejing: "daodejingapp/Resources/Assets",
  diamondsutra: "jingangjinapp/Resources/Assets",
  weather: "lahlahweatherapp/Resources/Assets",
  planner: "lahlahopc/PlannerApp/Assets",
  sgevcharging: "sgevcharingapp/SGEVCharging/Resources/Assets",
  travelexpense: "lahlahexpenseapp/LahLahExpense/Assets",
  tertiarycourses: "tertiarycoursesapp/TertiaryCoursesApp/Assets",
  "tc-lms-my": "tertiarycoursesmyapp/TertiaryCoursesApp/Assets",
  "tc-lms-gh": "tertiarycoursesghapp/TertiaryCoursesApp/Assets",
  sgtutors: "sgtutorsapp/SGTutorsApp/Assets",
  localtourguides: "localtourguidesapp/LocalTourGuides/Assets",
  scanner: "lahlahscan/DocumentScannerApp/Resources/Assets",
  "lahlah-voice": "lahlahvoiceapp/Assets/iOS",
  "tia-lms": "ailmstmsapp/App/Assets",
  "tia-pei-lms": "tiapeiapp/TIALMS/Assets",
  aiexams: "aiexamapp/AIExams/Resources/Assets",
  "sketchbook-studio": "lahlahsketchapp/Sketchbook/Assets",
  mindfulness: "lahlahzenapp/MindfulnessPractice/Resources/Assets",
  elements: "lahlahelementsapp/LahLahElements/Resources/Assets",
  quarks: "lahlahquarksapp/LahLahQuarks/Resources/Assets",
};

/** The largest square iOS icon in the app's local project, if there is one. */
async function localIcon(id: string): Promise<string | null> {
  if (!LOCAL_ICONS[id]) return null;
  const dir = path.join(IOS_DIR, `${LOCAL_ICONS[id]}.xcassets`, "AppIcon.appiconset");
  const files = await readdir(dir).catch(() => [] as string[]);
  let best: { file: string; width: number } | null = null;
  for (const name of files) {
    // Mac icons share the folder but have their own rounded shape.
    if (!name.endsWith(".png") || /mac/i.test(name)) continue;
    const file = path.join(dir, name);
    const { width = 0, height } = await sharp(file).metadata();
    if (width === height && width >= 512 && width > (best?.width ?? 0)) best = { file, width };
  }
  return best?.file ?? null;
}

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

    let source: string | Buffer | null = await localIcon(app.id);
    if (!source) {
      const icon = ios?.icon ?? play?.icon;
      if (!icon) continue;
      const res = await get(icon);
      if (!res.ok) {
        report(`${app.id}: icon HTTP ${res.status}`);
        continue;
      }
      source = Buffer.from(await res.arrayBuffer());
      console.log(`  ${app.id}: no local icon, used the store's`);
    }
    await sharp(source)
      .resize(256, 256)
      .webp({ quality: 88 })
      .toFile(path.join(root, appIcon(app)));
  }
  console.log(`${MOBILE_APPS.length} apps checked, ${problems} problem(s).`);
  if (problems) process.exitCode = 1;
}

main();

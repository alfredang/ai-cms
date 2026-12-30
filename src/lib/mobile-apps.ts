// Source of truth for the native apps we've shipped — rendered on the home-page
// MobileAppsShowcase section, the /mobile-app-development service page, and the
// per-app /apps/[slug] detail pages. The `id` doubles as the route slug.

export type MobileApp = {
  /** Stable key for React lists AND the /apps/[slug] route slug. */
  id: string;
  /**
   * Current app title. Normally the App Store's (Google Play's for Android-only
   * apps); right after a rebrand, the new name from the app project, because the
   * stores show the old one until the update passes review.
   */
  name: string;
  /** Google Play title, only when it is worded differently from `name`. */
  playName?: string;
  /** Short App-Store-style subtitle. */
  tagline: string;
  /** Human category label, e.g. "Health & Fitness". */
  category: string;
  /** One- to two-sentence marketing blurb (cards + showcase). */
  blurb: string;
  /** Longer description paragraphs for the dedicated app page. */
  about: string[];
  /** Feature highlights for the dedicated app page. */
  highlights: string[];
  /** Platform label, e.g. "iPhone", "iPhone & Android", "iPad". */
  platform: string;
  /** Tech stack chip. */
  tech: string;
  accent: "cyan" | "purple" | "blue" | "amber" | "green";
  /** App Store URL, if published. */
  ios?: string;
  /** Google Play URL, if published. */
  android?: string;
  /** Public GitHub repo, if any. */
  github?: string;
};

export const MOBILE_APPS: MobileApp[] = [
  {
    id: "potluckhub",
    name: "PotLuckHub",
    tagline: "Home-cook marketplace for Singapore",
    category: "Food & Drink · Marketplace",
    blurb:
      "Discover identity-verified home chefs, browse dishes and book home-cooked dining. A native SwiftUI iPhone app on the same shared API as the web and Android builds.",
    about: [
      "PotLuckHub connects diners with identity-verified home chefs across Singapore. Browse chefs by cuisine and neighbourhood, explore their dishes, and book a home-cooked meal or a private dining experience — all with secure SGD payments held until you dine.",
      "The iPhone app is a genuine native SwiftUI client, not a web wrapper. It talks to the same shared REST API that powers the PotLuckHub website and Android app, so a chef's menu update or a new booking appears everywhere at once.",
    ],
    highlights: [
      "Discover identity-verified home chefs near you",
      "Browse dishes, menus and chef profiles",
      "Book home-cooked dining with secure payments",
      "Native SwiftUI app on a shared API with web + Android",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · Jetpack Compose · Shared API",
    accent: "purple",
    ios: "https://apps.apple.com/app/id6759842391",
    android: "https://play.google.com/store/apps/details?id=io.potluckhub.app",
    github: "https://github.com/alfredang/potluckapp",
  },
  {
    id: "sgmrt",
    name: "SGMRT",
    playName: "MRT Route Planner",
    tagline: "Singapore MRT journey planner",
    category: "Navigation · Transit",
    blurb:
      "Plan trips across Singapore's MRT network with shortest-route estimates, line-by-line station browsing, favourites, a bundled system map and optional live LTA context.",
    about: [
      "SGMRT is a native iPhone app for planning trips across Singapore's MRT network. Choose your start and destination stations to calculate the shortest route, estimated travel time, station count and transfers, then follow the route step by step by MRT line.",
      "The app also includes a line browser with interchange stations marked, favourites for repeat journeys, a built-in Singapore MRT system map, GPS nearest-station support and optional live LTA DataMall context for service alerts and crowd density.",
    ],
    highlights: [
      "Shortest-route planning across Singapore's MRT network",
      "Estimated time, station count and transfer breakdown",
      "Line browser, favourites and bundled MRT system map",
      "GPS nearest station plus optional live LTA context",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · CoreLocation · LTA DataMall",
    accent: "cyan",
    ios: "https://apps.apple.com/sg/app/sgmrt/id6781980848",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.sgmrtplanner",
    github: "https://github.com/alfredang/sgmrtapp",
  },
  {
    id: "tapcard",
    name: "LahLah Card",
    playName: "LahLah Card: Business Cards",
    tagline: "Scan paper cards into digital cards",
    category: "Business",
    blurb:
      "Snap a paper business card and on-device OCR turns it into a shareable digital card with its own public link and QR code.",
    about: [
      "LahLah Card turns the paper business cards you collect into shareable digital cards, and gives you one of your own. Photograph a card and on-device OCR reads the name, title, company, phone, email and social links, ready for you to review.",
      "Tap once to publish a polished digital business card with its own link and QR code. It is built for anyone who collects cards at events and never wants to lose a contact again.",
    ],
    highlights: [
      "Scan paper cards with on-device OCR",
      "Auto-extract name, title, company, phone and email",
      "Review and edit every field before you publish",
      "Share your own digital card by link or QR code",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · VisionKit OCR",
    accent: "cyan",
    ios: "https://apps.apple.com/app/id6780261599",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.tapcardapp",
    github: "https://github.com/alfredang/lahlahcardapp",
  },
  {
    id: "runtrack",
    name: "LahLah Run",
    tagline: "GPS run tracker with voice",
    category: "Health & Fitness",
    blurb:
      "Track runs by GPS with real-time route mapping, live distance and pace, and spoken voice feedback that keeps working with the screen locked.",
    about: [
      "LahLah Run is a no-nonsense running companion. Start a run and it maps your route in real time, tracks distance, pace and duration, and reads your stats aloud so you can keep your eyes on the road and your phone in your pocket.",
      "Built with CoreLocation and on-device speech, the voice feedback keeps working even when the screen is locked — so your run is tracked accurately from the first step to the last.",
    ],
    highlights: [
      "Real-time GPS route mapping",
      "Live distance, pace and duration",
      "Spoken voice feedback, screen-locked",
      "Accurate background tracking with CoreLocation",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · CoreLocation · AVSpeech",
    accent: "green",
    ios: "https://apps.apple.com/app/id6779956150",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.runtrackgpsapp",
    github: "https://github.com/alfredang/lahlahrun",
  },
  {
    id: "sudoku",
    name: "Tertiary Sudoku",
    tagline: "Classic number puzzles, offline",
    category: "Games · Puzzle",
    blurb:
      "Unlimited on-device unique Sudoku puzzles across four difficulty levels with smart hints, pencil notes and local scoring — fully private, no network needed.",
    about: [
      "Tertiary Sudoku is a clean, distraction-free take on the classic number puzzle. An on-device generator produces unlimited unique puzzles across four difficulty levels, so you never run out and never repeat.",
      "Smart hints, pencil notes, scoring and local history are all built in, and the whole game works fully offline — no account, no network, no ads interrupting your flow.",
    ],
    highlights: [
      "Unlimited unique puzzles, generated on-device",
      "Four difficulty levels with smart hints",
      "Pencil notes, scoring and local history",
      "Fully offline — no account, no network",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · Jetpack Compose · Offline",
    accent: "amber",
    ios: "https://apps.apple.com/app/id6779973622",
    android: "https://play.google.com/store/apps/details?id=sg.com.tertiarycourses.sudoku",
    github: "https://github.com/alfredang/sudokuapp",
  },
  {
    id: "notepad",
    name: "LahLah Note",
    playName: "LahLah Note: Handwriting Notes",
    tagline: "Apple Pencil notes for iPad",
    category: "Productivity",
    blurb:
      "A GoodNotes-style iPadOS note-taker — handwriting, drawing, shapes and flowcharts on A4 pages with nested notebooks, autosave and PDF/PNG/JPG export.",
    about: [
      "LahLah Note is a GoodNotes-style note-taking app built for Apple Pencil on iPad. Write and draw naturally on A4 pages, add shapes and flowcharts, and organise everything into nested notebooks that autosave as you work.",
      "Built with PencilKit and SwiftData, it is fast and fluid, and exports any page to PDF, PNG or JPG when you need to share. It also opens on iPhone and Mac via Mac Catalyst for quick viewing.",
    ],
    highlights: [
      "Natural Apple Pencil handwriting and drawing",
      "Shapes and flowcharts on A4 pages",
      "Nested notebooks with autosave",
      "Export to PDF, PNG or JPG",
    ],
    platform: "iPad & Android",
    tech: "SwiftUI · PencilKit · SwiftData",
    accent: "blue",
    ios: "https://apps.apple.com/app/id6779909944",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.handwritingnotepadapp",
    github: "https://github.com/alfredang/lahlahnoteapp",
  },
  {
    id: "ai4kids",
    name: "AI4Kids",
    tagline: "Play-and-learn for ages 4–16",
    category: "Education · Kids",
    blurb:
      "A bright, fully offline learning app where children play through phonics, story-building and code puzzles — no login, no ads and no data collection.",
    about: [
      "AI4Kids is a friendly, fully offline learning app for children aged 4 to 16. Kids play and learn through four hands-on activities — from early phonics to simple coding — with no login, no ads and no data collection, so families can use it safely at home, in class or on the go.",
      "The activities scale with age: Phonics Playground builds early reading for ages 4–6, Story Builder creates page-by-page stories for ages 7–9, and Code Puzzles introduce sequencing and logic for ages 10–12 — all in native iPhone, iPad and Android apps designed for small hands.",
    ],
    highlights: [
      "Four play-and-learn activities for ages 4–16",
      "Phonics, story-building and code puzzles",
      "Fully offline — no login, no ads, no data collection",
      "Native on iPhone, iPad and Android — safe for home and classroom use",
    ],
    platform: "iPhone, iPad & Android",
    tech: "SwiftUI · Jetpack Compose",
    accent: "green",
    ios: "https://apps.apple.com/app/id6780267161",
    android: "https://play.google.com/store/apps/details?id=sg.com.tertiarycourses.ai4kids",
    github: "https://github.com/alfredang/ai4kidsapp",
  },
  {
    id: "iotflow",
    name: "IoTFlow",
    tagline: "Monitor your IoT devices on the go",
    category: "Utilities · IoT",
    blurb:
      "The mobile client for the self-hosted IoTFlow platform — monitor connected devices, watch live telemetry and stay on top of alerts from anywhere.",
    about: [
      "IoTFlow is the iPhone client for the self-hosted IoTFlow IoT platform. See total, online and offline device counts and active alerts at a glance, then drill into live sensor telemetry streaming in from your devices in real time.",
      "Browse every device by status and protocol (HTTP, MQTT, WebSocket), inspect device IDs, location and metadata, register a new device and get its connection token in seconds, and review recent alerts so you never miss an offline device or a threshold breach — all in a native SwiftUI app pointed at your own platform.",
    ],
    highlights: [
      "Dashboard — device counts and active alerts at a glance",
      "Live sensor telemetry streaming from your devices",
      "Browse devices by status and protocol (HTTP/MQTT/WebSocket)",
      "Register new devices and review alerts on the go",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · MQTT · WebSocket",
    accent: "cyan",
    ios: "https://apps.apple.com/app/id6781005693",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.iotflowapp",
    github: "https://github.com/alfredang/iotplatformapp",
  },
  {
    id: "wordsearch",
    name: "Tertiary Word Search",
    tagline: "Quick, focused word puzzles",
    category: "Games · Word",
    blurb:
      "A native word-search game — drag across letters to find hidden words on Easy, Medium or Hard grids, with hints and progress tracking. Offline, no account.",
    about: [
      "Tertiary Word Search is a native word game for teenagers and adults who enjoy quick, focused word puzzles. Choose Easy, Medium or Hard grids, drag across letters to find each hidden word, and use hints whenever you need a nudge.",
      "Found words are highlighted, your progress is tracked, and the whole game plays offline with no account required — built natively in SwiftUI for iPhone and iPad.",
    ],
    highlights: [
      "Easy, Medium and Hard word-search grids",
      "Finger-drag word selection with found-word highlights",
      "Hints when you need help",
      "Offline play — no account required",
    ],
    platform: "iPhone, iPad & Android",
    tech: "SwiftUI",
    accent: "amber",
    ios: "https://apps.apple.com/app/id6781685014",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.crosswordpuzzleapp",
    github: "https://github.com/alfredang/crosswordpuzzleapp",
  },
  {
    id: "tangpoems",
    name: "Tang Poems 唐诗三百首",
    tagline: "300 classic Tang dynasty poems",
    category: "Books · Education",
    blurb:
      "A pocket reader for the classic 300 Tang dynasty poems — per-character Hanyu Pinyin, offline Mandarin read-aloud, poem appreciation and poet biographies.",
    about: [
      "Tang Poems (唐诗三百首) is a beautifully simple reader for the classic anthology of 300 Tang dynasty poems. Every Chinese character is annotated with toned Hanyu Pinyin so learners can read along and correct their pronunciation, and a built-in offline Mandarin male voice reads each poem aloud — no network required.",
      "Each poem comes with its background and appreciation to bring out its meaning, plus biographies of famous poets like Li Bai, Du Fu, Wang Wei and Bai Juyi. Search by poem title, poet or keyword (including pinyin), all in a clean white design built natively for iPhone and iPad.",
    ],
    highlights: [
      "300 classic Tang dynasty poems",
      "Per-character Hanyu Pinyin for read-along learning",
      "Offline Mandarin male-voice read-aloud",
      "Poem appreciation, poet bios and pinyin search",
    ],
    platform: "iPhone & iPad",
    tech: "SwiftUI",
    accent: "purple",
    ios: "https://apps.apple.com/app/id6782542492",
    github: "https://github.com/alfredang/tangpeomapp",
  },
  {
    id: "sgbus",
    name: "SG Bus Live",
    playName: "Bus Arrival Times",
    tagline: "Live Singapore bus arrivals",
    category: "Navigation · Transit",
    blurb:
      "Live Singapore bus arrival timings for any stop — search by code, road or landmark and see the next three buses, minutes away and how full they are. Data from LTA DataMall.",
    about: [
      "SG Bus Live gives quick access to real-time Singapore bus arrival timings. Search any bus stop by code, road or landmark, then refresh to see live arrivals — for each service you can compare the next three buses at a glance, including how many minutes away they are and how crowded they are (Seats Available, Standing or Limited Standing).",
      "Arrival data is sourced from Singapore's LTA DataMall, and no sign-in or account is required — just open the app and start checking your stops. Native apps for iPhone and Android.",
    ],
    highlights: [
      "Live bus arrivals for any Singapore bus stop",
      "Search by stop code, road name or landmark",
      "Next three buses with arrival time and crowding",
      "No sign-in — data from LTA DataMall",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · LTA DataMall",
    accent: "green",
    ios: "https://apps.apple.com/app/id6782321279",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.sgbusapp",
    github: "https://github.com/alfredang/sgbusapp",
  },
  {
    id: "hanyupinyin",
    name: "汉语拼音 Hanyu Pinyin",
    tagline: "Learn pinyin and type faster",
    category: "Education · Chinese",
    blurb:
      "A fully offline Chinese-learning app for Hanyu Pinyin foundations and pinyin typing practice — initials, finals, tones, pronunciation and scored drills.",
    about: [
      "汉语拼音 Hanyu Pinyin helps Chinese learners build the foundations of Mandarin pronunciation and pinyin input. Study initials, finals, the four tones and pinyin typing rules, each paired with example characters for context.",
      "The app includes tap-to-hear Mandarin pronunciation on pinyin cards and practice questions, plus five drill modes covering characters, words, initials, finals and mixed exercises. It scores by accuracy and words per minute, so learners can see their typing speed improve over time.",
      "Everything runs offline in a native SwiftUI iPhone app. There is no registration, no network dependency and no data collection.",
    ],
    highlights: [
      "Initials, finals, tones and pinyin input lessons",
      "Tap-to-hear Mandarin pronunciation with AVSpeech",
      "Five scored practice modes for pinyin typing",
      "Fully offline — no account, no data collection",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · AVSpeech",
    accent: "cyan",
    ios: "https://apps.apple.com/us/app/%E6%B1%89%E8%AF%AD%E6%8B%BC%E9%9F%B3-hanyu-pinyin/id6782562028",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.hanyupinyinapp",
    github: "https://github.com/alfredang/hanyupinyinapp",
  },
  {
    id: "zenasana",
    name: "LahLah Yoga",
    tagline: "Animated poses and flows",
    category: "Health & Fitness · Yoga",
    blurb:
      "Yoga you watch instead of read — 27 poses shown as moving figures, plus six timed flows that move and breathe with you. Works offline, with no account and no ads.",
    about: [
      "LahLah Yoga, formerly ZenAsana, shows you yoga instead of describing it. Every pose is an animated demo: a figure moves step by step into the pose while a warm glow shows where you should feel it. Slow it down, pause it, switch sides, or tap a picture to jump to a step.",
      "When you are ready to move, follow one of six timed flows of three to six minutes, including Sun Salutation A, Morning Wake-Up and Evening Wind-Down. The figure enters each pose, holds it and breathes with you until the time is up. Find poses by picture, or search by English or Sanskrit name.",
    ],
    highlights: [
      "27 animated poses with slow motion, pause and side switching",
      "Six timed flows from three to six minutes",
      "A glow that shows where each pose is felt",
      "Light, dark or system theme",
      "Works offline — no account, ads or tracking",
    ],
    platform: "iPhone & iPad",
    tech: "SwiftUI · Canvas",
    accent: "blue",
    ios: "https://apps.apple.com/app/id6782540959",
    github: "https://github.com/alfredang/lahlahyogaapp",
  },
  {
    id: "passportphoto",
    name: "LahLah Passport Photo",
    tagline: "Compliant passport photos in seconds",
    category: "Photo & Video",
    blurb:
      "Turn a selfie into a clean, compliant passport or visa photo — automatic background removal, face-aware cropping to official sizes, and a print-ready 300 DPI export. On-device and private.",
    about: [
      "LahLah Passport Photo creates a clean, compliant passport or visa photo in seconds, right on your iPhone. Take a selfie or pick one from your library and the app automatically removes the background and replaces it with clean white, filters out clutter behind you, detects your face and crops to the official size for your country, then exports a print-ready photo at 300 DPI.",
      "It supports official sizes for Singapore (default), the United States, United Kingdom, EU / Schengen, Australia, Canada, India, China, Japan and Malaysia. Everything happens on-device, so your photos stay private — no upload, no account.",
    ],
    highlights: [
      "Selfie to compliant passport photo in seconds",
      "Automatic white-background replacement and crop",
      "Official sizes for 10 countries (Singapore default)",
      "On-device and private — print-ready 300 DPI export",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · Vision · on-device ML",
    accent: "green",
    ios: "https://apps.apple.com/app/id6782430909",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.passportphotoapp",
    github: "https://github.com/alfredang/lahlahpassportphotoapp",
  },
  {
    id: "speedtyping",
    name: "Tertiary SpeedTyping",
    tagline: "Learn fast, accurate touch-typing",
    category: "Education",
    blurb:
      "Learn to type fast and accurately on iPad — a colour-coded fingering guide, graded practice articles and drills, and timed WPM/CPM tests with accuracy.",
    about: [
      "Tertiary SpeedTyping teaches correct touch-typing on iPad. Start with a hand-position and fingering guide on a colour-coded keyboard that shows which finger presses every key, then build speed with graded practice articles from Basic to Expert and repetitive drills — home row, reaches, bigrams, pinky power and numbers.",
      "Live words-per-minute and characters-per-minute scoring with accuracy tracks your progress, and graded typing tests with a configurable passing speed let you prove your improvement — all in a native iPad app for focused, distraction-free practice.",
    ],
    highlights: [
      "Colour-coded fingering and hand-position guide",
      "Graded practice articles from Basic to Expert",
      "Repetitive drills — home row, reaches, bigrams, numbers",
      "Live WPM/CPM scoring and graded timed tests",
    ],
    platform: "iPad",
    tech: "SwiftUI",
    accent: "amber",
    ios: "https://apps.apple.com/app/id6782661288",
    github: "https://github.com/alfredang/speedtypingapp",
  },
  {
    id: "music-theory-maestro",
    name: "LahLah Music",
    tagline: "Scales, chords & grade exams",
    category: "Education · Music",
    blurb:
      "A complete interactive music-theory tutor — notation, clefs, the Wheel of Scales, chords, playable examples and Grade 1-8 mock exams. Offline, no account required.",
    about: [
      "LahLah Music, formerly Music Theory Maestro, teaches music theory from the first note through advanced harmony. Learners work through notation, staff reading, ledger lines, treble, bass and alto clefs, rhythm, intervals, key signatures, cadences, modes, transposition and modulation in native apps for iPhone, iPad and Android.",
      "The app makes theory audible and visual: a custom notation engine renders real staff examples, an interactive piano highlights notes, the Wheel of Scales maps the circle of fifths, and built-in audio plays notes, scales, chords and progressions so learners can connect symbols with sound.",
      "For exam preparation, Grade 1-8 mock exams combine notation-reading questions, multiple-choice theory checks, instant explanations, scoring and best-score tracking. Everything works offline with no account and no data collection.",
    ],
    highlights: [
      "Structured lessons from basics to advanced harmony",
      "Custom notation, piano keyboard and Wheel of Scales",
      "Playable scales, chords, modes and progressions",
      "Grade 1-8 mock exams with scoring and explanations",
    ],
    platform: "iPhone, iPad & Android",
    tech: "SwiftUI · AVAudioEngine · Canvas",
    accent: "cyan",
    ios: "https://apps.apple.com/app/id6782606403",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.musictheorymaestro",
    github: "https://github.com/alfredang/musictheoryapp",
  },
  {
    id: "spinwheel",
    name: "LahLah Spin",
    tagline: "Let the wheel decide",
    category: "Entertainment",
    blurb:
      "A colourful prize wheel for fair decisions — add up to 20 choices, press SPIN, and let the pointer pick a random winner with sound, confetti and celebration.",
    about: [
      "LahLah Spin, formerly Spin Wheel Fun, turns every decision into a celebration. Can't decide what to eat, who goes first or which task to tackle next? Add your choices, press the big SPIN button, and let the wheel pick for you — fair and square.",
      "Add up to 20 choices, enjoy a smooth, realistic spin with sound effects, and watch the balloons and confetti when a winner lands. Remove the winner so the next spin picks someone else, then bring everyone back with one tap — handy for lucky draws, classrooms and parties.",
    ],
    highlights: [
      "Add up to 20 custom choices",
      "Remove the winner and spin again for the next prize",
      "Celebration music, balloons and confetti on a win",
      "Toggle sound, music and effects",
    ],
    platform: "iPhone, iPad & Android",
    tech: "SwiftUI · Jetpack Compose",
    accent: "purple",
    ios: "https://apps.apple.com/app/id6782566345",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.spinwheelfunapp",
    github: "https://github.com/alfredang/lahlahspinapp",
  },
  {
    id: "freefood",
    name: "FreeFood: Share Leftovers",
    playName: "FreeFood",
    tagline: "Share & find free food nearby",
    category: "Food & Drink · Community",
    blurb:
      "Share and discover free leftover food nearby — post a photo, location and pickup time window on a map so good food finds a neighbour instead of the bin. No account required.",
    about: [
      "FreeFood: Share Leftovers helps neighbours share surplus food instead of throwing it away. Post what you have with a photo, drop a pin on the map and set a pickup time window, and anyone nearby can discover it and arrange to collect — cutting waste and helping out at the same time.",
      "The native iPhone app combines Apple Maps with CloudKit community listings, while the Android release pairs Jetpack Compose with OpenStreetMap and on-device Room storage. Both are designed for quick, account-free access.",
    ],
    highlights: [
      "Share leftover food with a photo and location",
      "Set a pickup time window on a map",
      "Explore nearby listings on an interactive map",
      "No account required on iPhone or Android",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · Jetpack Compose · Maps",
    accent: "green",
    ios: "https://apps.apple.com/sg/app/freefood-share-leftovers/id6782157783",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.freefood",
    github: "https://github.com/alfredang/freefoodapp",
  },
  {
    id: "sgcarpark",
    name: "SG Carpark Live",
    playName: "SG Carpark",
    tagline: "Live Singapore carpark availability",
    category: "Navigation · Travel",
    blurb:
      "Check live Singapore carpark availability — see how many lots are free at carparks near you or your destination, sourced from LTA DataMall. No sign-in required.",
    about: [
      "SG Carpark Live shows real-time carpark availability across Singapore. Find how many lots are free at carparks near you or your destination before you set off, so you spend less time circling for a space.",
      "Availability data is sourced from Singapore's LTA DataMall and updates live, with no sign-in or account required. Native SwiftUI and Jetpack Compose apps put the same essential parking information on iPhone and Android.",
    ],
    highlights: [
      "Live lot availability for Singapore carparks",
      "Find free spaces near you or your destination",
      "Data sourced from LTA DataMall",
      "No sign-in — just open and check",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · Jetpack Compose · LTA DataMall",
    accent: "cyan",
    ios: "https://apps.apple.com/sg/app/sg-carpark-live/id6781785702",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.sgcarpark",
    github: "https://github.com/alfredang/sgcarparkapp",
  },
  {
    id: "phonics",
    name: "LahLah Phonics",
    tagline: "See the mouth, hear the sound, build the word",
    category: "Education · Language",
    blurb:
      "Say English clearly — watch a drawn mouth shape each sound, hear it on its own, then build the word, in a British or an American accent. Fully offline.",
    about: [
      "LahLah Phonics teaches clear English pronunciation in 79 short lessons, from consonants and short and long vowels to digraphs, blends, diphthongs and r-controlled vowels. A drawn mouth moves into the shape of each sound, the sound plays by itself, and picture words split into tiles you can tap or blend.",
      "Practise with ear-training games, minimal pairs, tongue twisters and everyday phrases, and see how the voice rises and falls when a sentence is said eight ways. Switch between British and American on almost any screen: the symbols, sounds and words change with it. The app was called Phonics Pronunciation Coach before version 2.0.",
    ],
    highlights: [
      "79 short lessons with a moving mouth for every sound",
      "British and American accents, checked against dictionaries",
      "Sound chart with every English vowel and consonant",
      "Three quick games: Ear Training, Sound Match and Word Builder",
      "Works offline, with no account or ads",
    ],
    platform: "iPhone, iPad & Android",
    tech: "SwiftUI · Jetpack Compose",
    accent: "blue",
    ios: "https://apps.apple.com/app/id6782569616",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.phonicsapp",
    github: "https://github.com/alfredang/lahlahphonicsapp",
  },
  {
    id: "hrms",
    name: "TIA HRMS",
    tagline: "Your HR portal, in your pocket",
    category: "Business · HR",
    blurb:
      "The native mobile companion to the TIA HRMS portal — check leave balances, request leave, view payslips, browse the team directory and track expenses, all from your phone.",
    about: [
      "TIA HRMS is the native mobile client for the Tertiary Infotech HR Management System, on both iPhone and Android. Sign in securely with email and password or OTP, then see your leave balances, expense claims and pending approvals at a glance on the dashboard.",
      "Request leave with automatic working-day calculation, open authenticated payslips in a built-in PDF viewer, browse the team directory with richer details for managers, and review holidays, events and approved leave by month — plus weekly timesheets and your full employee profile. Genuine native apps on each platform, talking to the same secure backend that powers the HRMS web portal.",
    ],
    highlights: [
      "Secure email/password or OTP sign-in with session persistence",
      "Dashboard — leave balances, expenses and approval queues",
      "Request leave with automatic working-day calculation",
      "Native PDF payslips, team directory, calendar and timesheet",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · Jetpack Compose · MVVM",
    accent: "blue",
    ios: "https://apps.apple.com/app/id6759821144",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.hrportal",
    github: "https://github.com/alfredang/hrmsapp",
  },
  {
    id: "markdown",
    name: "LahLah Wiki",
    tagline: "Your knowledge as linked pages",
    category: "Productivity",
    blurb:
      "A home for your knowledge on iPhone and iPad — keep each subject as a topic and read it as clean, linked pages with formulas, diagrams and animations, all stored as plain files you own.",
    about: [
      "LahLah Wiki keeps each subject as a topic, splits it into subtopics and shows it as clean, linked pages. Pages can carry LaTeX formulas, diagrams, charts and interactive questions, and you can search titles, summaries and keywords or jump by tag.",
      "Your wiki is plain files in a folder you control: topics are folders, pages are self-contained HTML, and Markdown notes open with a live preview. Nothing is locked into a proprietary format, there is no sign-in, and your library syncs through your own iCloud Drive if you turn it on.",
    ],
    highlights: [
      "Topics and numbered subtopics, organised as folders",
      "LaTeX formulas, diagrams and charts, all offline",
      "Wikilinks, search and tags across your library",
      "Edit .md notes with live preview",
      "No account, ads or tracking — your files stay yours",
    ],
    platform: "iPhone & iPad",
    tech: "SwiftUI · iCloud Drive",
    accent: "cyan",
    ios: "https://apps.apple.com/app/id6782659815",
    github: "https://github.com/alfredang/lahlahwikiapp",
  },
  {
    id: "wifispeed",
    name: "Tertiary WiFi Speed",
    tagline: "Test your internet speed",
    category: "Utilities",
    blurb:
      "A native internet speed test for iPhone — measure real download and upload throughput, ping and jitter with a live animated gauge, on-device history and Wi-Fi vs cellular awareness.",
    about: [
      "Tertiary WiFi Speed measures your real internet performance — download and upload throughput, ping latency and jitter — by fanning out multiple parallel connections for an accurate reading. A live animated gauge shows your speed in real time as the test runs, and every result is saved to on-device history so you can compare connections over time.",
      "The app is connection-aware: it distinguishes Wi-Fi from cellular and flags metered links, and runs its tests against Cloudflare's public speed-test infrastructure with all measurement calculated locally. A native SwiftUI iPhone app built on Swift concurrency and the Network framework, with a built-in WhatsApp feedback option.",
    ],
    highlights: [
      "Real download and upload throughput via parallel connections",
      "Live animated gauge with ping and jitter",
      "On-device history to compare results over time",
      "Wi-Fi vs cellular awareness and metered-link flagging",
    ],
    platform: "iPhone",
    tech: "SwiftUI · Network framework · Cloudflare",
    accent: "green",
    ios: "https://apps.apple.com/us/app/tertiary-wifi-speed/id6783438022",
    github: "https://github.com/alfredang/wifispeedapp",
  },
  {
    id: "daodejing",
    name: "Dao De Jing 道德经",
    tagline: "Laozi's classic, read and heard",
    category: "Books · Reference",
    blurb:
      "A native iPhone reader for Laozi's Dao De Jing — the original classical Chinese paired with modern explanations, plus offline Mandarin narration. Fully offline, no accounts, no tracking.",
    about: [
      "Dao De Jing 道德经 is a native iPhone reader for Laozi's classical Daoist text, organised into six thematic sections that move from the foundational principles and the nature of the Dao through personal cultivation, virtue, governance and practical wisdom. Every passage pairs the original classical Chinese with a clear modern-Chinese explanation, so the text stays approachable without losing its source.",
      "Built-in Mandarin text-to-speech reads any passage aloud with adjustable speed using Apple's on-device speech synthesiser, so the whole app works completely offline — no network, no accounts and no data collection. A native SwiftUI app with a Read / Feedback / About bottom navigation and semantic colours that adapt to light and dark mode.",
    ],
    highlights: [
      "Six thematic sections covering the full text",
      "Original classical Chinese paired with modern explanations",
      "Offline Mandarin narration with adjustable speed",
      "Fully offline — no accounts, no data collection",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · AVSpeechSynthesizer · NavigationStack",
    accent: "amber",
    ios: "https://apps.apple.com/us/app/dao-de-jing-%E9%81%93%E5%BE%B7%E7%BB%8F/id6784239162",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.daodejingapp",
    github: "https://github.com/alfredang/daodejingapp",
  },
  {
    id: "diamondsutra",
    name: "Diamond Sutra 金刚经",
    tagline: "The full sutra, read and recited",
    category: "Books · Reference",
    blurb:
      "A native iPhone and iPad reader for the complete 32-chapter Diamond Sutra — with Mandarin narration, live sentence highlighting, a recitation counter and daily reminders. Fully offline.",
    about: [
      "Diamond Sutra 金刚经 is a native reader for the complete Buddhist scripture across all 32 chapters, with chapter-by-chapter or continuous full-text reading and full-text search. Mandarin text-to-speech narrates any passage with live sentence highlighting and adjustable speed, so you can follow along as it reads.",
      "A built-in recitation counter tracks your daily and lifetime totals against a target you set, while bookmarks, per-chapter progress indicators and daily verse reminders help build a steady practice. Adjustable text size and light/dark themes round it out — a universal SwiftUI app for iPhone and iPad that runs completely offline with no data collection.",
    ],
    highlights: [
      "Complete 32-chapter text with full-text search",
      "Mandarin narration with live sentence highlighting",
      "Recitation counter with daily and lifetime totals",
      "Bookmarks, progress tracking and daily reminders",
    ],
    platform: "iPhone, iPad & Android",
    tech: "SwiftUI · AVSpeechSynthesizer · UserNotifications",
    accent: "purple",
    ios: "https://apps.apple.com/us/app/diamond-sutra-%E9%87%91%E5%88%9A%E7%BB%8F/id6784362803",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.jingangjinapp",
    github: "https://github.com/alfredang/jingangjinapp",
  },
  {
    id: "weather",
    name: "LahLah Weather",
    tagline: "Current conditions, anywhere",
    category: "Weather",
    blurb:
      "A fast, clean native weather app for iPhone and iPad — search any city worldwide for live temperature, feels-like, humidity, wind and sky conditions, pinned on an interactive Apple Map.",
    about: [
      "LahLah Weather is a fast, clean way to check current conditions anywhere in the world. Search for any city, town or place and instantly see the temperature, apparent (\"feels like\") temperature, humidity, wind speed and a clear sky-condition summary with day- and night-aware icons — with the exact location pinned on an interactive Apple Map.",
      "A genuine native SwiftUI app for iPhone and iPad, it pulls live data from the free Open-Meteo API over async/await URLSession, uses MapKit for the location view, and ships with full light/dark mode, Dynamic Type, VoiceOver support and a Weather / Feedback / About bottom navigation.",
    ],
    highlights: [
      "Search any city or place worldwide",
      "Temperature, feels-like, humidity, wind and sky conditions",
      "Location pinned on an interactive Apple Map",
      "Native SwiftUI with full light and dark mode",
    ],
    platform: "iPhone, iPad & Android",
    tech: "SwiftUI · MapKit · Open-Meteo",
    accent: "blue",
    ios: "https://apps.apple.com/app/id6785375222",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.tertiaryweatherapp",
    github: "https://github.com/alfredang/lahlahweatherapp",
  },
  {
    id: "planner",
    name: "LahLah OPC",
    tagline: "AI agents and planner for one-person companies",
    category: "Productivity",
    blurb:
      "The app for a One Person Company — build a team of AI agents, hand out work on a Kanban board, and keep your to-dos and appointments in the same place.",
    about: [
      "LahLah OPC brings together you, a team of AI agents and the planner that keeps the work moving. Give each agent a role, instructions, tools and a manager, see the whole team on an org chart, then hand a task to the coordinator, which splits it across the team. Connect Claude, OpenAI, DeepSeek and other models with your own API key.",
      "The planner turns a typed or spoken line such as “Lunch with Sam tomorrow at 1pm” into an appointment or to-do, with priorities, smart views, reminders and a calendar that shows Singapore public holidays. Planner entries are understood on your device.",
    ],
    highlights: [
      "Build a team of AI agents with roles, tools and an org chart",
      "Hand out work through a coordinator or a Kanban board",
      "Use your own API key for Claude, OpenAI, DeepSeek and more",
      "Type or dictate to-dos and appointments",
      "Calendar with reminders and Singapore public holidays",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · Apple Intelligence · SwiftData + CloudKit",
    accent: "cyan",
    ios: "https://apps.apple.com/app/id6785397240",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.tertiaryplannerapp",
    github: "https://github.com/alfredang/lahlahopc",
  },
  {
    id: "sgevcharging",
    name: "SG EV Charging",
    tagline: "Find Singapore EV chargers",
    category: "Navigation",
    blurb:
      "Locate electric-vehicle charging points across Singapore on a map-first native app — powered by live LTA DataMall data, with connector availability, plug types, charging speeds and Apple Maps directions.",
    about: [
      "SG EV Charging helps EV drivers in Singapore find a place to charge, fast. It pulls live charging-point data from LTA DataMall and plots it on an interactive Apple Map centred on your current location, a postal code, or any place you search — highlighting the nearest charger and ranking the rest by distance.",
      "Tap a charging point to see its available connectors, plug types, power ratings, operator and the last-updated time from the LTA feed, then get turn-by-turn driving directions straight through Apple Maps. A genuine native SwiftUI app for iPhone and iPad built on MapKit and CoreLocation, with a clean map-first workflow for quick station switching.",
    ],
    highlights: [
      "Live LTA DataMall charging-point data for Singapore",
      "Nearest charger by current location, postal code or search",
      "Connector availability, plug type, power rating and operator",
      "Apple Maps driving directions to any charging point",
    ],
    platform: "iPhone & iPad",
    tech: "SwiftUI · MapKit · LTA DataMall",
    accent: "green",
    ios: "https://apps.apple.com/app/sg-ev-charging/id6782317854",
    github: "https://github.com/alfredang/sgevchargingapp",
  },
  {
    id: "travelexpense",
    name: "LahLah Expense",
    tagline: "Chat & voice trip spending",
    category: "Finance · Travel",
    blurb:
      "Log a travel expense by typing or speaking one sentence — on-device Apple Intelligence words it cleanly, live ECB rates convert it to your home currency, and a MapKit itinerary planner rounds out the trip.",
    about: [
      "LahLah Expense, formerly Tertiary Travel Expense, is the fastest way to track spending on a trip. Tell the built-in assistant what you spent — by typing or dictating a single sentence like \"Ramen lunch 1200 yen at Ichiran Shibuya\" — and the expense is logged, worded nicely, and converted to your home currency in one step. Foreign price and home-currency price sit side by side using European Central Bank reference rates across 30+ currencies, with the trip total grouped by day.",
      "Apple Intelligence Foundation Models phrase each entry entirely on-device, so nothing leaves your iPhone. Purchases can carry the shop or place they happened at and open in Apple Maps with one tap, and a MapKit itinerary planner lets you plan stops day by day with real place search and directions. A native SwiftUI app built on SwiftData with iCloud sync — no account, no ads, no tracking.",
    ],
    highlights: [
      "Chat-style entry — type or dictate an expense in one sentence",
      "On-device Apple Intelligence wording, nothing leaves your iPhone",
      "Live ECB rates convert 30+ currencies to your home currency",
      "MapKit itinerary planner and Apple Maps purchase locations",
      "iCloud sync with no account, no ads and no tracking",
    ],
    platform: "iPhone & iPad",
    tech: "SwiftUI · SwiftData · Apple Intelligence · MapKit",
    accent: "amber",
    ios: "https://apps.apple.com/app/id6786986762",
    github: "https://github.com/alfredang/lahlahexpenseapp",
  },
  {
    id: "tertiarycourses",
    name: "TC SG LMS - Tertiary Courses",
    playName: "TC LMS SG - Tertiary Courses",
    tagline: "Classes, attendance and course materials",
    category: "Education · Training",
    blurb:
      "The learner and trainer app for Tertiary Courses Singapore — see your classes, check in for attendance, open course materials and view your certificates in one place.",
    about: [
      "TC SG LMS is the app for learners and trainers of Tertiary Courses Singapore. Sign in with your website email to see current, upcoming and past classes, join live online classes in one tap, and open slides, learner guides, lesson plans and labs inside the app.",
      "Learners check in to each session from their phone, complete the course feedback survey and view their certificates, registrations and payment status. Trainers see the classes they teach, take attendance and show a check-in QR code. Anyone can browse short courses with durations and fees, and enquire on WhatsApp.",
    ],
    highlights: [
      "Current, upcoming and past classes with one-tap joining",
      "Digital attendance with QR code check-in",
      "Slides, learner guides and labs inside the app",
      "Class reminders and a monthly calendar",
      "Certificates, registrations and payment status",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · XcodeGen",
    accent: "purple",
    ios: "https://apps.apple.com/app/id6787036413",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.tertiarycoursesapp",
    github: "https://github.com/alfredang/tertiarycoursesapp",
  },
  {
    id: "tc-lms-my",
    name: "TC LMS MY - Tertiary Courses",
    tagline: "Classes and attendance in Malaysia",
    category: "Education · Training",
    blurb:
      "The learner and trainer app for Tertiary Courses Malaysia — join classes, check in for attendance, open course materials and keep your certificates on your phone.",
    about: [
      "TC LMS MY is the app for learners and trainers of Tertiary Courses Malaysia (www.tertiarycourses.com.my). Sign in with a one-time email code or your website password to see current, upcoming and past classes with their dates, times, and venue or online class link.",
      "Learners check in to each session, complete the course feedback survey, and view their certificates, registrations and payment status. Trainers see the classes they teach beside the ones they attend, take attendance and show a check-in QR code. Anyone can browse short courses with durations and fees, and enquire on WhatsApp.",
    ],
    highlights: [
      "One-tap joining for live online classes",
      "Digital attendance with QR code check-in",
      "Reminders three days before, the evening before and on the day",
      "Slides, learner guides and labs inside the app",
      "Certificates, registrations and payment status",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · Jetpack Compose",
    accent: "amber",
    ios: "https://apps.apple.com/app/id6830591957",
    android: "https://play.google.com/store/apps/details?id=sg.com.tertiarycourses.tertiarycoursesmyapp",
  },
  {
    id: "tc-lms-gh",
    name: "TC LMS GH - Tertiary Courses",
    tagline: "Classes and attendance in Ghana",
    category: "Education · Training",
    blurb:
      "The learner and trainer app for Tertiary Courses Ghana — join classes, check in for attendance, open course materials and keep your certificates on your phone.",
    about: [
      "TC LMS GH is the app for learners and trainers of Tertiary Courses Ghana (www.tertiarycourses.com.gh). Sign in with a one-time email code or your website password to see current, upcoming and past classes with their dates, times, and venue or online class link.",
      "Learners check in to each session, complete the course feedback survey, and view their certificates, registrations and payment status. Trainers see the classes they teach beside the ones they attend, take attendance and show a check-in QR code. Anyone can browse short courses with durations and fees, and enquire on WhatsApp.",
    ],
    highlights: [
      "One-tap joining for live online classes",
      "Digital attendance with QR code check-in",
      "Reminders three days before, the evening before and on the day",
      "Slides, learner guides and labs inside the app",
      "Certificates, registrations and payment status",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · Jetpack Compose",
    accent: "green",
    ios: "https://apps.apple.com/app/id6830591693",
    android: "https://play.google.com/store/apps/details?id=sg.com.tertiarycourses.tertiarycoursesghapp",
  },
  {
    id: "sgtutors",
    name: "Tertiary SGTutors",
    tagline: "Find a verified home tutor in Singapore",
    category: "Education · Marketplace",
    blurb:
      "Browse verified Singapore home tutors by subject, level, region and gender, read parent reviews, and enquire directly — no account, no login, no tracking.",
    about: [
      "Tertiary SGTutors helps students and parents in Singapore find the right home tutor in minutes. Search by name, subject or keyword, then narrow the list by subject, level from Primary to Junior College, region and gender. Every tutor profile carries their qualifications, years of experience, students taught, ratings and reviews from other parents.",
      "Verified tutors have passed identity checks and a qualification review, so families can engage with confidence, and featured tutors surface experienced, highly-rated educators first. Enquiries go straight from the app to the tutor, who replies to you directly — there is no account to create, no login and no tracking. Tutor data is served live from the sgtutors.tertiaryinfotech.com marketplace.",
    ],
    highlights: [
      "Search tutors by name, subject or keyword",
      "Filter by subject, level, region and gender",
      "Verified badges on identity-checked tutors",
      "Parent reviews, qualifications and experience on every profile",
      "Enquire straight from the app — no account, no login, no tracking",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI",
    accent: "blue",
    ios: "https://apps.apple.com/sg/app/tertiary-sgtutors/id6787160558",
    android: "https://play.google.com/store/apps/details?id=sg.com.tertiarycourses.sgtutors",
    github: "https://github.com/alfredang/sgtutorsapp",
  },
  {
    id: "localtourguides",
    name: "LocalTourGuides",
    playName: "Local Tour Guides",
    tagline: "Explore like a local, with a local",
    category: "Travel · Marketplace",
    blurb:
      "Browse verified local tour guides and their handcrafted itineraries across Singapore, Malaysia, China, Japan and South Korea, then send a free enquiry — no booking fees and no account.",
    about: [
      "LocalTourGuides connects travellers with verified local tour guides across Singapore, Malaysia, China, Japan and South Korea. Search and filter guides by country, read their stories, languages and specialties, and see real traveller ratings and reviews before you commit to anything.",
      "Every guide publishes a full itinerary with stop-by-stop timings, highlights and prices — hawker food trails, heritage walks, temple mornings, night markets and hidden neighbourhoods — so you know exactly what your day looks like. Featured and verified guides rank first, and the green Verified badge means the guide passed identity checks and a live online interview, not just a form submission. Enquiries are free and account-free: send your dates, group size and interests, and your details reach only that guide.",
    ],
    highlights: [
      "Verified guides across Singapore, Malaysia, China, Japan and South Korea",
      "Trust-first ranking — Verified means identity checks and a live interview",
      "Full itineraries with stop-by-stop timings, highlights and prices",
      "Free enquiries — no booking fees, no account, no sign-in",
      "The Travel Table: city guides and food stories from local guides",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI",
    accent: "amber",
    ios: "https://apps.apple.com/sg/app/localtourguides/id6787895187",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.localtourguidesapp",
    github: "https://github.com/alfredang/localtourguidesapp",
  },
  {
    id: "scanner",
    name: "LahLah Scan",
    tagline: "Scan, enhance, OCR & export",
    category: "Productivity · Utilities",
    blurb:
      "Turn paper documents into clean, searchable digital files with automatic edge detection, image enhancement, on-device OCR and multi-page PDF or JPG export — fully offline.",
    about: [
      "LahLah Scan captures paper documents with automatic edge detection, perspective correction and multi-page scanning. Apply one-tap filters, rotate or refine each page, then recognise text and search your saved library by document name or content.",
      "Export polished PDFs or JPGs directly from the app. Native SwiftUI and Jetpack Compose builds keep scanning, enhancement, OCR and document storage on the device, with no account, analytics or backend required.",
    ],
    highlights: [
      "Automatic edge detection and perspective correction",
      "Eight one-tap document enhancement filters",
      "On-device OCR with searchable recognised text",
      "Multi-page PDF and JPG export",
      "Fully offline — documents stay on your device",
    ],
    platform: "iPhone, iPad & Android",
    tech: "SwiftUI · Jetpack Compose · On-device OCR",
    accent: "purple",
    ios: "https://apps.apple.com/app/id6779988762",
    android: "https://play.google.com/store/apps/details?id=sg.com.tertiarycourses.scanner",
    github: "https://github.com/alfredang/lahlahscan",
  },
  {
    id: "lahlah-voice",
    name: "LahLah Voice",
    tagline: "Dictation that writes what you meant",
    category: "Productivity",
    blurb:
      "Speak naturally in any app and get finished text — LahLah Voice drops the ums and false starts, follows your spoken corrections and turns spoken lists into numbered ones.",
    about: [
      "Most dictation types every um, restart and change of mind. LahLah Voice works out what you meant: say “let’s meet Tuesday, no wait, Wednesday” and you get “Let’s meet Wednesday.” Its keyboard works in messaging apps, email, notes and any other app with a text field.",
      "There is no account, no advertising and no LahLah Voice server. On supported phones it uses the phone’s own AI — Apple Intelligence on iPhone, Gemini Nano on Android — to tidy your words and adjust the tone. Other phones use built-in rules. A personal dictionary keeps names and jargon spelled your way.",
    ],
    highlights: [
      "Voice keyboard for any app with a text field",
      "Removes fillers, stutters and false starts",
      "Follows corrections such as “no wait” and “scratch that”",
      "Tone options, from casual to polished",
      "No account, ads or LahLah Voice server",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · Apple Intelligence · Gemini Nano",
    accent: "purple",
    ios: "https://apps.apple.com/app/id6831292594",
    android: "https://play.google.com/store/apps/details?id=sg.com.tertiarycourses.lahlahvoice",
    github: "https://github.com/alfredang/lahlahvoiceapp",
  },
  {
    id: "tia-lms",
    name: "TIA TMS",
    tagline: "Courseware and classes on the go",
    category: "Education · Training",
    blurb:
      "The Android app for Tertiary Infotech Academy learners and trainers — courseware, class schedules, attendance, assessments and feedback in one place.",
    about: [
      "TIA TMS connects existing Tertiary Infotech Academy learners and trainers to their classes. Sign in with an email one-time code or password, open a class to see its dates, venue and sessions, and read slides, learner guides and activities inside the app.",
      "Learners scan the class QR code to check in, view question papers and submit their files. Trainers mark attendance and record assessment results. A Singapore-time class calendar keeps sessions easy to find, and a clearly labelled demo lets anyone explore without an account.",
    ],
    highlights: [
      "Email one-time code or password sign-in",
      "Slides, learner guides and activities in the app",
      "QR code attendance check-in",
      "Assessment papers, submissions and course feedback",
      "Class calendar with optional reminders",
    ],
    platform: "Android",
    tech: "Kotlin · Jetpack Compose · Firebase",
    accent: "blue",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.ailmstms",
    github: "https://github.com/alfredang/ailmstms_android",
  },
  {
    id: "tia-pei-lms",
    name: "TIA LMS",
    tagline: "Classes and progress for academy students",
    category: "Education · Training",
    blurb:
      "The app for enrolled students and teachers of Tertiary Infotech Academy’s private education programmes — this week’s sessions, module progress, courseware and certificates.",
    about: [
      "TIA LMS opens on this week’s class sessions. Follow each class module by module, with the sessions held, your attendance and your assessment results, and join a live online class with one tap.",
      "Sign in with a 6-digit code sent to your academy email, so there is no password to remember. Students read courseware and notices, see every session in one calendar and open the certificates they have earned. Teachers can switch between their teacher and student views.",
    ],
    highlights: [
      "This week’s sessions as soon as you open the app",
      "Attendance and results, module by module",
      "Full class timetable in Singapore time",
      "Courseware, notices and certificates in one place",
      "Teacher and student views",
    ],
    platform: "Android",
    tech: "Kotlin · Jetpack Compose",
    accent: "green",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.tiapeiapp",
    github: "https://github.com/alfredang/tiapeiapp_android",
  },
  {
    id: "aiexams",
    name: "TIA Exams",
    tagline: "Certification practice exams on the go",
    category: "Education · Certification",
    blurb:
      "The mobile practice app for Tertiary Exams — take the certification practice exams you own in a timed exam mode or an explained practice mode, with domain-by-domain score reports.",
    about: [
      "TIA Exams is the mobile companion to Tertiary Exams (exams.tertiaryinfotech.com). Sign in with a 6-digit email code — no password — and take the certification practice exams already linked to your account, anywhere.",
      "Exam mode mirrors the real test with a countdown timer, flagged questions, a review screen and automatic submission when time runs out. Practice mode checks each answer with its explanation and exam domain. Every attempt ends with a PASS/FAIL score report broken down by domain, and your history and scores sync with your Tertiary Exams account on the web.",
    ],
    highlights: [
      "Timed exam mode with flag-for-review and auto-submit",
      "Practice mode with per-question explanations",
      "Multiple-select and sequencing questions",
      "Score reports by exam domain, weakest first",
      "Passwordless email sign-in; progress synced with the web",
    ],
    platform: "iPhone, iPad & Android",
    tech: "SwiftUI · Jetpack Compose · Shared API",
    accent: "amber",
    ios: "https://apps.apple.com/app/id6781995308",
    android: "https://play.google.com/store/apps/details?id=sg.com.tertiarycourses.aiexams",
    github: "https://github.com/alfredang/aiexamapp",
  },
  {
    id: "sketchbook-studio",
    name: "LahLah Sketch",
    tagline: "Natural drawing studio with layers",
    category: "Art & Design",
    blurb:
      "A natural drawing studio for tablets and phones — pressure-sensitive brushes, layers, multi-page sketchbooks, guides and symmetry, with images and PDFs to share.",
    about: [
      "LahLah Sketch is a natural drawing studio for iPad, iPhone and Android. Choose pencils, ink, watercolour and textured brushes, tune their size and opacity beside the canvas, and draw with a stylus or your finger.",
      "Build an illustration with layers, opacity and blending, use symmetry for precise work, and finish with colour adjustments and effects. Keep your art in multi-page sketchbooks and export it when you are ready to share.",
    ],
    highlights: [
      "Pencil, ink, watercolour and texture brushes",
      "Layers with opacity control",
      "Multi-page sketchbooks",
      "Symmetry, shapes, colour fills and effects",
      "Works with a stylus or your finger",
    ],
    platform: "iPhone, iPad & Android",
    tech: "SwiftUI · Jetpack Compose",
    accent: "purple",
    ios: "https://apps.apple.com/app/id6782660312",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.sketchbookstudioapp",
    github: "https://github.com/alfredang/lahlahsketchapp",
  },
  {
    id: "mindfulness",
    name: "LahLah Zen",
    tagline: "Calm, guided breath meditation",
    category: "Health & Fitness · Meditation",
    blurb:
      "Press Start and a soothing voice guides your breath, or sit without narration for up to an hour. Four voices in English and Chinese, with no account needed.",
    about: [
      "LahLah Zen is a calm, simple guided-meditation app. Choose Mindfulness, Breathing or Sitting, and an unhurried voice leads you through settling in, noticing your breath and gently returning your attention each time the mind wanders.",
      "Prefer silence? Sit for 10, 20, 30 or 60 minutes with a soft bell to open and close the session, with or without music. Choose from four voices; pick a Chinese voice and the whole app changes to Chinese.",
    ],
    highlights: [
      "Guided Mindfulness, Breathing and Sitting practices",
      "Meditation without narration for 10 to 60 minutes",
      "Four voices in English and Chinese",
      "Choose how long each practice lasts",
      "No account and no sign-up",
    ],
    platform: "iPhone & Android",
    tech: "SwiftUI · Jetpack Compose",
    accent: "green",
    ios: "https://apps.apple.com/app/id6782172209",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.mindfulnessapp",
    github: "https://github.com/alfredang/lahlahzenapp",
  },
  {
    id: "elements",
    name: "LahLah Elements",
    tagline: "The periodic table, brought to life",
    category: "Education · Science",
    blurb:
      "Explore all 118 elements on an interactive periodic table — spin a 3D atom, heat the table until it melts, and test yourself with quick quizzes, all offline.",
    about: [
      "LahLah Elements turns the periodic table into something you can play with. Light up element families, colour the table by size or density, slide the temperature from absolute zero to the heat of the Sun, and watch history fill in the elements one by one.",
      "Every element has an animated 3D atom, its everyday uses, key properties and the story of its discovery. Ask questions such as “Which element melts last?” and get answers from the library inside the app, so it works offline.",
    ],
    highlights: [
      "All 118 elements on a table you can drag, pinch and tap",
      "Animated 3D atoms with electrons in every shell",
      "Heat, trends and discovery timeline views",
      "Ask questions and take ten-question quizzes",
      "No account, ads or trackers",
    ],
    platform: "iPhone, iPad & Android",
    tech: "SwiftUI · Jetpack Compose",
    accent: "cyan",
    ios: "https://apps.apple.com/app/id6780266278",
    android: "https://play.google.com/store/apps/details?id=com.tertiaryinfotech.fractalexplorerapp",
    github: "https://github.com/alfredang/lahlahelementsapp",
  },
  {
    id: "quarks",
    name: "LahLah Quarks",
    tagline: "Play with the smallest things there are",
    category: "Education · Science",
    blurb:
      "Meet the 17 fundamental particles of the Standard Model — pull a gluon until it snaps, build a proton from quarks, and see who found each particle, all offline.",
    about: [
      "LahLah Quarks puts the Standard Model on one chart: three generations of quarks and leptons, the gauge bosons and the Higgs boson. Colour it by family, charge or mass, pick a force to see which particles feel it, or switch to antimatter to meet the mirror twins.",
      "Every particle has a moving picture that reacts to touch, along with its mass, charge, spin, lifetime and discovery. Put quarks together to make protons, neutrons and pions, then press play on the timeline to watch the chart fill up from the electron in 1897 to the Higgs boson in 2012.",
    ],
    highlights: [
      "All 17 fundamental particles, with moving pictures you can touch",
      "Build protons, neutrons and pions from quarks",
      "Discovery timeline with the Nobel Prizes in Physics behind it",
      "Ten-question quizzes with a fact after each answer",
      "Works offline, with no account, ads or trackers",
    ],
    platform: "iPhone & iPad",
    tech: "SwiftUI",
    accent: "amber",
    ios: "https://apps.apple.com/app/id6852945784",
    github: "https://github.com/alfredang/lahlahquarksapp",
  },
];

export function getMobileApp(slug: string): MobileApp | undefined {
  return MOBILE_APPS.find((a) => a.id === slug);
}

/** App icon, saved by scripts/sync-app-store-listings.ts. */
export function appIcon(app: MobileApp): string {
  return `/app-icons/${app.id}.webp`;
}

/** Live portfolio counts: an app counts as live once it has a store link. */
export const IOS_LIVE_COUNT = MOBILE_APPS.filter((a) => a.ios).length;
export const ANDROID_LIVE_COUNT = MOBILE_APPS.filter((a) => a.android).length;
export const BOTH_STORES_COUNT = MOBILE_APPS.filter((a) => a.ios && a.android).length;

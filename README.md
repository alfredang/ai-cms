<div align="center">

# AI-Powered CMS

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)](https://postgresql.org/)
[![Drizzle](https://img.shields.io/badge/Drizzle-ORM-C5F74F?logo=drizzle)](https://orm.drizzle.team/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Auth.js](https://img.shields.io/badge/Auth.js-v5-EB5424)](https://authjs.dev/)
[![Anthropic](https://img.shields.io/badge/Claude_Agent_SDK-D4A574?logo=anthropic&logoColor=white)](https://www.anthropic.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-Proprietary-red)](#license)
[![Live Demo](https://img.shields.io/badge/Live_Demo-tertiaryinfotech.com-22D3EE?logo=vercel&logoColor=white)](https://www.tertiaryinfotech.com/)

**Customizable frontend and backend, AI-driven content generation, a self-running weekly auto-blog scheduler, a self-improving Nemo lead-gen chatbot, and SEO + lead-generation built into every page — powered by Claude Code. No vendor lock-in.**

🌐 **Live demo:** [https://www.tertiaryinfotech.com/](https://www.tertiaryinfotech.com/)

</div>

## Screenshot

![Project home screen](screenshot.png)

## About

AI-Powered CMS is a production-grade marketing platform built on Next.js 16, engineered for **organic traffic and lead capture**. Every public route ships with full SEO metadata (canonical, OG, Twitter) and JSON-LD structured data (`Organization`, `Article`, `LocalBusiness`, `Service`, `FAQPage`, `HowTo`, `BreadcrumbList`). Every page is a lead funnel: dedicated service landing pages with visual timelines, sticky lead forms, an AI chatbot that converts, and a Gmail-OAuth lead-notification pipeline that delivers submissions to your sales inbox within seconds.

Frontend and backend are fully **customizable** from the admin — hero copy, KPI cards, section headings, service-page content, FAQs, menu, social links, brand identity — all editable without redeploys. AI-driven content generation is built in: admin **AI Assist** drafts, rewrites, summarizes and proposes SEO metadata; the public **AI chatbot** answers visitor questions with your FAQ as authoritative context. All AI is powered by your **Claude subscription OAuth token** through the official Claude Agent SDK — **no metered API billing, no vendor lock-in**.

Built for Tertiary Infotech Academy, the codebase is structured to be re-used as a starting point for any marketing site that needs a real CMS, SEO, lead-gen, and AI authoring.

## Key Features

### SEO built into every route
- Per-route `generateMetadata` — title, description, canonical URL, OG (with image + locale + type), Twitter card
- Sitewide **Organization** JSON-LD with social `sameAs[]`, taxID, postal address
- **Article** + **BreadcrumbList** schema on every blog post (author, datePublished, dateModified, image, mainEntityOfPage)
- **Shared editorial blog layout** — a short, wide banner on every article (headline left, an animated motif for the post's category right, drawn in HTML/SVG by `BlogBanner`), then one reading column with Singapore publication dates, reading time, share/like controls and responsive long-form typography; existing article content and URLs stay intact.
- **LocalBusiness** schema on `/contact` with opening hours
- **Service** + **HowTo** + **FAQPage** + **BreadcrumbList** schema on every service landing page
- Dynamic `sitemap.xml` + `robots.txt`, regenerated on every content edit via `revalidatePath`
- Thin legacy pages that compete with a service page for the same keywords are 301-redirected from [src/lib/legacy-seo-redirects.ts](src/lib/legacy-seo-redirects.ts) and left out of the sitemap
- British / Singapore English spelling baked into the SEO skill
- **Keyword-targeted service pages** — each service landing page owns a cluster of money keywords (e.g. `/tpqa-consultancy` → TPQA services in Singapore · TPQA consultation · TPQA Grade 1; `/ssg-ato-application` → SWDA and SSG ATO and OR services; `/ai-job-redesign` → AI job design in Singapore · AI job redesign · workplace learning consultation; `/mobile-app-development` → mobile apps development in Singapore), carried through the title, meta description, H1, a long-form **overview** section, FAQ and Service JSON-LD at roughly 1 keyword per 100 words
- **Inline SEO markup in copy** — service-page and homepage service copy accepts `**keyword**` (rendered bold) and `[anchor](/path)` (keyword-anchored internal link) via [src/lib/rich-text.tsx](src/lib/rich-text.tsx); [src/lib/markup.ts](src/lib/markup.ts) strips it for JSON-LD, meta tags and LLM prompts, so raw HTML never enters admin-editable content

### Lead generation in every page
- **Full SSG Services list** ([src/components/sections/SsgServices.tsx](src/components/sections/SsgServices.tsx)) — WSQ & CASL, IBF, PWM, CPD and SCTP development, SWDA and IBF ATO services, PEI OR application, TPQA and CQC services and consultation, each with its own landing page and a named free check, beside a homepage lead form
- **AI Services** ([src/components/sections/AiServices.tsx](src/components/sections/AiServices.tsx)) — AI as a Service with a virtual Forward Deployed Engineer and industry blocks, AI agent deployment, AI transformation, customised Claude Code, Codex, Microsoft Copilot and Gemini training, and AI job design and redesign delivered as workplace learning consultation
- **Dedicated service landing pages** with first-viewport lead form and free-check offer, buyer pains, keyword-rich overview, benefits, visual timeline, FAQ accordion and related services — content lives in [src/lib/service-pages.ts](src/lib/service-pages.ts), [ssg-service-pages.ts](src/lib/ssg-service-pages.ts) and [ai-service-pages.ts](src/lib/ai-service-pages.ts), and can be overridden per slug from `/admin/settings/service-pages`
- **Live mobile portfolio counts** — iOS and Android apps live on the stores, calculated from [src/lib/mobile-apps.ts](src/lib/mobile-apps.ts)
- **Compact app pages** ([src/app/apps/[slug]/page.tsx](src/app/apps/%5Bslug%5D/page.tsx)) — one page per published app, with its store badges and highlights beside all its screenshots, then the description beside a lead form. The layout adapts to apps with no screenshots through to eight
- **Client portfolio / social proof** — any service page can showcase live client deployments (screenshot, business description, highlights, link to the live site) by adding a `clients` array to its entry in [src/lib/service-pages.ts](src/lib/service-pages.ts); the section self-hides when omitted, so pages without clients are unaffected. Live on [/content-management-system](src/app/content-management-system/page.tsx) with Al Mubin Training Pte Ltd
- **Persistent CTAs** — sticky Get-a-Quote button (desktop), tap-to-call + WhatsApp icons (mobile), floating robot chat widget above the fold
- **Floating robot chat widget** ([src/components/ui/WhatsAppWidget.tsx](src/components/ui/WhatsAppWidget.tsx) + [RobotAvatar.tsx](src/components/ui/RobotAvatar.tsx)) — a cute animated robot mascot launcher (idle float, blinking eyes, glowing antenna, gradient halo pulse, a WhatsApp badge orbiting the ring) that occasionally pops a speech bubble promoting a service (ATO, WSQ 2.0, TPQA Grade 1, IBF, PEI, CQC, SCTP, AI as a Service, AI training, AI agents, LMS/TMS, mobile apps) — tap the bubble to open WhatsApp pre-filled with that topic; max 4 tips per visit, dismissable for the session. Clicking the robot opens a one-tap topic picker that deep-links to `wa.me`. All motion is disabled under `prefers-reduced-motion`; hidden on `/admin/*`
- **Source-tagged forms** — every form POSTs to `/api/contact` with a `source` label so leads are attributable per page
- **Gmail OAuth2 notification pipeline** — every submission lands in `/admin/leads` *and* emails sales in under 1 second, as a branded HTML card (lead details, message, one-click **Reply** button) with `Reply-To` set to the enquirer so a reply goes straight back to them
- **Automatic enquirer acknowledgement** — the same submission triggers a branded auto-reply to the lead confirming a response **within 3 business days**, CC'd to the sales inbox and carrying a direct escalation contact (email + WhatsApp) if no follow-up arrives. Both emails send independently, so neither can suppress the other or fail the request. Subject, body, CC and an on/off toggle are editable at [/admin/settings/lead-email](src/app/admin/settings/lead-email/page.tsx) — see [src/lib/email.ts](src/lib/email.ts)
- **Lead-magnet skill** — built-in conventions for ICP targeting, form-field rules, page anatomy
- **Lead score 1-10** — every inbound submission is scored by message length, keenness keywords (urgent / quote / demo / RFP / budget / …), phone + company completeness, and red-flag penalties (all-caps, repeated chars, `test test`, etc.). Score is computed at intake and backfilled for legacy leads — see [src/lib/lead-score.ts](src/lib/lead-score.ts)
- **Blocklist / Allowlist** — admin-managed glob patterns (`*@163.com`, `spam*@*`, exact emails) decide whether a submission persists. Allow rules always override block rules so known real clients (e.g. `*@haileck.com`) cannot be auto-spammed. Blocked submissions return `200 ok` silently — see [/admin/leads/blocklist](src/app/admin/leads/blocklist/page.tsx)

### CMS — customizable frontend and backend
- **Visual editor everywhere** — hero copy, KPI cards, section headings, service-page content, menus, brand identity, social links, FAQ, contact info — all DB-driven, all editable from `/admin/settings`
- **TipTap rich editor** with image upload, slash commands, draft / published / archived states
- **Pages + Posts + Categories + Tags + Menus + Media + Leads + Blocklist + Redirects + Settings** — full CRUD in `/admin`
- **Featured posts** — admin toggles a star on the posts table to surface a post in the homepage Featured strip; the homepage shows three Featured + three Latest articles, automatically de-duplicated
- **Pages admin** — search (title/slug), status filter, sort (newest / oldest / A→Z), multi-select with bulk delete + bulk status change, pagination at 25/page; each row has per-row View + Edit
- **Tags admin** — compact table view with post-count column, search box, sort (popular / name / slug), pagination at 50/page
- **Dashboard cards** — clickable KPI tiles plus dedicated panels for 10 Most Popular Tags, 5 Latest Posts, and 5 Latest Leads
- **Encrypted credentials vault** — AES-256-GCM at rest, masked previews only (saved values never return to the browser), one-click env → DB migration
- **Portfolio / Bespoke-Apps pages** — split page-vs-blog categories, a dedicated Portfolio category, lead-gen project pages auto-populated from `alfredang/<repo>` GitHub repos, each carrying a live GitHub repo badge and a lead form
- **Local ⇄ Remote DB sync** — push menus, settings, pages, posts, taxonomy and redirects from local to production via a bearer-token API (preserving `createdAt`); pull leads from production back to local (`scripts/pull-leads.ts`); idempotent prod-side schema migration runner at `POST /api/admin/sync/migrate`

### AI built in — Nemo self-improving lead-gen chatbot + Admin AI Assist
- **Nemo AI chatbot** — branded floating widget that answers questions about your services and routes warm leads to your contact form. It now lives in the `/admin` back office ([src/app/admin/layout.tsx](src/app/admin/layout.tsx)); the customer-facing site fronts the WhatsApp widget instead
- **Self-improving loop** ([src/lib/nemo-reflect.ts](src/lib/nemo-reflect.ts)) — after every captured lead, Nemo replays the transcript through the Claude Agent SDK, extracts ONE concrete tactical lesson (or skips if already optimal), and appends it to the `chat:nemo_lessons` DB row. The next visitor's system prompt includes the growing lessons list, so each new conversation is coached toward a higher lead score. Capped at 25 lessons, deduped, fire-and-forget so the chat response stays snappy.
- **Mission file at the repo root** ([NEMO.md](NEMO.md)) — mission, five qualification signals (interest / use-case / budget / timeline / implementation), and curated seed lessons. Loaded into the system prompt verbatim every turn.
- **Knowledge base + live CMS awareness** — a curated [src/lib/chatbot-knowledge.md](src/lib/chatbot-knowledge.md) covers the AI + SSG service lines with indicative pricing, and `getCmsKnowledgeSnippet()` injects up to 40 published pages + 20 most recent blog posts (5-min TTL) so Nemo can cite and link to live on-site content
- **Nemo doubles as a lead magnet** — an in-chat qualifying-details step (need / timeline / budget) runs *before* asking for Name → Email → Phone, producing a richer, higher-scoring lead; `source=nemo` submissions are labelled **"Nemo Chatbot"** in lead emails and the admin inbox
- **Lead score 1-10 with qualification factors** ([src/lib/lead-score.ts](src/lib/lead-score.ts)) — base + length + keenness keywords + contact-detail bonuses, plus five regex-based qualification factors (specific service named, use-case clarity, budget intent, timeline urgency, implementation interest) capped at +3. Every signal Nemo elicits compounds the score the reflection loop is optimising for.
- **Instant product-catalog answers** — common service/pricing questions are answered from a deterministic catalog before the LLM spawns, and SDK auth errors are suppressed so the widget never shows a stack trace
- **Lightweight harness system** ([src/lib/chatbot-harness.ts](src/lib/chatbot-harness.ts)) — sub-millisecond fast paths before the LLM ever spawns:
  - **Greeting matcher** — `hi`, `hello`, `good morning` etc. → instant canned reply, zero LLM cost
  - **FAQ matcher** — substring + 60% token-overlap match against admin-configured FAQ → instant DB lookup
  - **Agent SDK fallback** — anything not matched falls through to Claude with `maxTurns: 1` and tools disabled
- **System prompt + FAQ editable in `/admin/settings/chatbot`** with `{COMPANY_NAME}`, `{COMPANY_EMAIL}`, `{COMPANY_UEN}` placeholders auto-resolved at chat time
- **Mounted on `/admin/*` routes** — Nemo is rendered from the admin layout; the public site's floating widget is WhatsApp
- **Admin AI Assist** — `Draft post`, `Rewrite`, `Summarize`, `Suggest SEO meta` powered by the same Claude Agent SDK
- **Subscription-only — no metered API**: the only LLM path in the codebase is `@anthropic-ai/claude-agent-sdk` authenticated with a `sk-ant-oat-*` OAuth subscription token. No `sk-ant-api-*` keys, no `https://api.anthropic.com` calls — see [CLAUDE.md](CLAUDE.md) for the policy
- **Production-safe SDK bundling** — `next.config.ts` force-includes `node_modules/@anthropic-ai/**` via `outputFileTracingIncludes` so the native CLI binary (linux-x64 / arm64) ships in the standalone Docker image

### Automation — self-running scheduled agents
- **Weekly SEO + lead-gen auto-blog** — a boot-time scheduler watches a configured YouTube channel/playlist, picks the latest video, and drafts a fully SEO-wired, internally-linked blog post on a weekly cadence — no human in the loop. Every generated post is engineered for **organic search and lead capture**:
  - SEO title + meta description + keyword set picked by the agent
  - Per-post `Article` + `BreadcrumbList` JSON-LD, OG image, canonical URL, British/Singapore spelling
  - Deep internal links to service pages (LMS / TMS / ATO / TPQA / AI Solutions) so the post funnels traffic into lead-capture surfaces
  - In-body and bottom-of-post **lead-magnet CTAs** routing to `/contact` with `source` tagged for attribution
  - Branded R2-hosted cover image auto-generated from the post title (used on `/blog` cards and social previews; the post page shows the `BlogBanner` strip instead)
- **Hourly local → prod DB sync** — content edited locally is pushed to production every hour over the bearer-token sync API, so the live site self-heals from the source-of-truth DB
- **Resilient by design** — `blog_schedule_runs` is created on boot and every run is recorded; the schedule page loads tolerantly even before the first run exists, and a failed run never blocks the next one
- **`POST /api/admin/sync/posts` debug probe** — a GET variant inspects what would sync without mutating prod

### Platform — auth, security, design
- **Auth.js v5** — credentials provider with bcrypt, JWT sessions, persistent 10-year sliding cookie, middleware-protected `/admin/*`
- **Never-logout admin** — cookie-presence guard everywhere; no code path in the admin chrome calls `auth()` and risks emitting a clearing `Set-Cookie`
- **Sci-fi / robotics design system** — dark theme, Exo 2 + Inter, cyan/purple/amber accents, animated glow gradients, custom Tailwind 4 design tokens. House rules (no dead space, no gaps, no chips, no template layouts) are in [.claude/skills/tia-frontend-design-site/SKILL.md](.claude/skills/tia-frontend-design-site/SKILL.md)

## Tech Stack

| Layer | Technology |
|----------|-----------|
| **Framework** | Next.js 16 (App Router, Server Components, Server Actions, Turbopack) |
| **Runtime** | Node.js 22 (Alpine) · React 19 |
| **Language** | TypeScript 5 (strict) |
| **Database** | PostgreSQL 16 via Drizzle ORM 0.36 + drizzle-kit 0.30 |
| **Auth** | Auth.js v5 (credentials provider + bcrypt, JWT sessions) |
| **AI (public chatbot)** | Anthropic **Claude Agent SDK** — `CLAUDE_CODE_OAUTH_TOKEN` |
| **AI (admin assist)** | Anthropic **Claude Agent SDK** — same OAuth token, no per-call billing |
| **Editor** | TipTap 2 with image upload + slash commands |
| **Email** | Gmail REST API with OAuth2 (via `googleapis`) |
| **Encryption** | AES-256-GCM (Node `crypto`) for credentials at rest |
| **UI** | Tailwind CSS 4 (dark + neon theme) · Framer Motion 12 · react-icons · custom design tokens |
| **Validation** | Zod 3 |
| **Deploy** | Coolify · multi-stage `Dockerfile` (Node 22 Alpine) · Next.js `standalone` output |

## Architecture

```
┌────────────────────────────────────────────────────────────────────┐
│                       Public site (Next.js)                        │
│   Hero · SSG + AI Services · LMS/TMS · Apps · Blog · Lead forms    │
│   AI chatbot widget (Claude Agent SDK · OAuth subscription)      │
└────────────────────────────┬───────────────────────────────────────┘
                             │
┌────────────────────────────▼───────────────────────────────────────┐
│                      Admin (Next.js /admin)                        │
│   TipTap editor · AI Assist · Media · Menus · Settings             │
│   Encrypted credentials vault (AES-256-GCM)                        │
└────────────────────────────┬───────────────────────────────────────┘
                             │
┌────────────────────────────▼───────────────────────────────────────┐
│                          Data Layer                                │
│   PostgreSQL (Drizzle ORM) · Cloudflare R2 media · Gmail OAuth2    │
│   Encrypted secrets in `settings` table                            │
└────────────────────────────────────────────────────────────────────┘
```

## Quick Start

### Prerequisites

- **Node.js** 22+ (matches the production `Dockerfile`)
- **PostgreSQL** 15+
- **Claude subscription** — generate an OAuth token locally with `claude setup-token`

### Installation

```bash
git clone https://github.com/alfredang/ai-cms.git
cd ai-cms

cp .env.example .env
# Fill DATABASE_URL, AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD,
# GMAIL_* (optional), ANTHROPIC_AUTH_TOKEN (optional — can also set in admin UI)

npm install
npm run db:push       # create tables from src/db/schema.ts
npm run seed:admin    # creates admin user + default header/footer menus
npm run dev
```

Visit:
- `http://localhost:3070` — public site
- `http://localhost:3070/admin` — admin (redirects to `/admin/login`)

### Rebuild a lost local database

Production is not reachable from a developer machine, so `db:restore-local` reads the published posts and pages back from the live site into an **empty** local database:

```bash
createdb tertiaryinfotech
npm run db:push
npm run db:restore-local                          # add: -- --backup <posts.json> to reuse a dump of post rows
npx tsx --env-file=.env scripts/add-legacy-redirects.ts
npx tsx --env-file=.env scripts/seed-blocklist.ts
```

It only writes to a localhost database, and it switches off the hourly local → production sync so the copy cannot overwrite production. Leads, drafts, noindex pages, saved credentials and admin settings are not on the public site, so they are not restored.

> This project runs on **port 3070**, not Next's default 3000. `AUTH_URL` and `NEXT_PUBLIC_SITE_URL` in `.env` must agree with it or Auth.js will issue cookies for the wrong host.

## Configuring AI Chatbot (public chatbot)

1. Generate a Claude OAuth subscription token: `claude setup-token`
2. In the admin, go to **Settings → Credentials** and paste the `sk-ant-oat-…` token
3. Open **Settings → Chatbot** and edit the **system prompt** and **FAQ** entries
4. The widget on the public site uses `query()` from `@anthropic-ai/claude-agent-sdk`, authenticated via `CLAUDE_CODE_OAUTH_TOKEN`

> The AI chatbot uses the bundled native Claude binary shipped with the Agent SDK, so no separate `claude` CLI install is required.

## Folder Layout

```
src/
  app/
    page.tsx                  Landing (Hero, SsgServices, AiServices, LMS/TMS, e-Learning, CMS, Mobile, Services, FeaturedPosts, ContactForm)
    blog/[slug]/page.tsx      Single post
    [slug]/page.tsx           Dynamic CMS page (with redirects lookup)
    admin/
      posts/                  Filterable + paginated post list, TipTap editor
      pages/                  Same for pages
      categories/             Category CRUD
      tags/                   Tag CRUD
      menus/                  Header + footer menu builder
      media/                  Media library
      leads/                  Lead inbox
      settings/
        page.tsx              General (site title, tagline, contact email)
        company/              Brand identity (short name, full name, logo)
        chatbot/              AI Chatbot system prompt + FAQ editor
        credentials/          Encrypted credentials vault
    api/
      auth/[...nextauth]/     NextAuth handlers
      contact/                Lead form + Gmail OAuth2 email
      chat/                   AI Chatbot — Claude Agent SDK
      ai/assist/              Admin AI Assist — Claude Agent SDK
      credentials/            Encrypted credentials CRUD
      upload/                 Media upload
    sitemap.ts                Generated from DB
    robots.ts
  components/
    layout/                   Navbar, Footer (DB-driven menus), Container
    sections/                 Hero · HeroCircuit · SsgServices · AiServices · AILmsTmsShowcase · ELearningShowcase · CMSShowcase · MobileAppsShowcase · Services · WhyChooseUs · FeaturedEdTools · FeaturedPosts · ContactForm
                              ServicePageTemplate (renders every service landing page, incl. the client portfolio)
    admin/                    Editor, PostEditorForm, AIAssistButton, MediaUploader, CredentialsForm
    ui/                       ChatBot (Nemo, admin-only) · WhatsAppWidget (public, pulsing launcher)
  db/                         Drizzle schema + connection
  lib/
    auth.ts                   Auth.js v5 setup
    anthropic-auth.ts         buildClaudeEnv() for the Agent SDK subprocess
    chatbot-settings.ts       AI Chatbot system prompt + FAQ read/write
    secrets.ts                AES-256-GCM credentials vault
    site-content.ts           Static feature copy + homepage SERVICES grid
    service-pages.ts          Service landing-page content (hero, overview, timeline, FAQ, SEO meta)
    rich-text.tsx             RichText — renders **bold** + [link](/path) markup in copy
    markup.ts                 Markup regex + stripMarkup() (JSX-free, safe for jobs/scripts)
    site-settings.ts          Brand identity loader
    ai/claude.ts              Admin AI Assist runner
scripts/
  seed-admin.ts               Admin user + default menus + settings
  seed-categories.ts          Default category taxonomy
  reset-header-menu.ts        Rewrite header menu items
  push-to-remote.ts           Push local content to production
  restore-local-db.ts         Rebuild an empty local database from the live site
  sync-app-store-listings.ts  Refresh app icons (local iOS projects first, then the stores) and check titles
  add-legacy-redirects.ts     301s for legacy WordPress URLs
  mark-legacy-noindex.ts      Hide imported theme-demo pages from search
```

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Production server |
| `npm run db:push` | Apply schema to DB (dev only) |
| `npm run db:migrate` | Run migrations (production) |
| `npm run seed:admin` | Seed admin user + default menus |
| `npm run db:restore-local` | Rebuild an empty local DB from the live site |

## Deployment

### Coolify (default)

The repo ships with a production-ready multi-stage `Dockerfile` (Node 22 Alpine, Next.js `standalone` output). Coolify builds straight from it — no nixpacks, no Buildpacks.

1. Provision a Postgres service in Coolify and note the `DATABASE_URL`.
2. Create an application from this repo — Coolify picks up the `Dockerfile` automatically.
3. Set the environment variables (see `.env.example`).
4. First deploy: SSH in and run `npm run db:push && npm run seed:admin`.
5. Add the custom domain once a staging URL is verified.

### Other platforms

Standard Next.js `standalone` build — the same `Dockerfile` runs on any container host (Fly.io, Railway, Render, ECS, Kubernetes). For Vercel, deploy directly without the Dockerfile.

## Security Notes

- **Credentials at rest**: every value stored in the credentials vault is encrypted with AES-256-GCM, keyed off `AUTH_SECRET` (SHA-256). Plaintext is never returned to the browser once saved.
- **Admin auth**: `/admin/*` is protected by Auth.js middleware; non-`/admin/login` requests without a session redirect to login.
- **AI Chatbot**: the chatbot never sees the OAuth token client-side — the token is read server-side and injected into the Agent SDK subprocess env.

## License

Proprietary / All Rights Reserved.

// CMS pages that must not be indexed in their own right. They are redirected
// (308) in next.config.ts, which runs before /[slug] renders the page row, and
// sitemap.ts leaves them out so Google is never sent to a redirect.
//
// Three groups:
//  1. Thin WordPress-import pages that compete with a coded service page.
//  2. Duplicate portfolio pages: enrich-project-pages.ts created one page per
//     slug, so the same alfredang/<repo> README was published under 2-5 slugs
//     (pong-game + futuristic-pong, five copies of the `skills` README …).
//     Google crawled them and left them "Crawled - currently not indexed";
//     validation kept failing on them. Each points at the copy whose slug
//     matches the repo.
//  3. WordPress theme-demo pages with placeholder copy (fake team members,
//     lorem FAQ, a $199/month "IT Solution company" pricing table).
//
// Adding a slug here is the fix for a duplicate; do not also delete the row,
// or old inbound links lose the hop. Keep a destination a live, indexable URL
// (never another key in this map).
export const LEGACY_SEO_REDIRECTS: Record<string, string> = {
  // 1. Thin pages competing with service pages
  "ato-application": "/ssg-ato-application",
  "ato-application-3": "/ssg-ato-application",
  e281a0ato: "/ssg-ato-application",
  "tertiary-training-management-system": "/training-management-system",
  tpqa: "/tpqa-consultancy",
  "tpqa-2": "/tpqa-consultancy",
  e281a0tpqa: "/tpqa-consultancy",
  "agentic-ai": "/ai-agent-deployment",
  "wsq-course-development-2": "/wsq-course-development",
  "e281a0curriculum-development-2": "/wsq-course-development",
  "contact-us": "/contact",
  "privacy-policy-2": "/privacy",

  // 2. Duplicate portfolio pages -> the copy named after the repo
  "futuristic-pong": "/pong-game",
  "neon-donkey-kong": "/donkey-kong-game",
  "modern-frogger": "/frogger-game",
  "neon-pac-man": "/pacman-game",
  "modern-snake": "/snake-game",
  "pastel-space-invaders": "/space-invader-game",
  "retro-street-fighter": "/street-fighter-game",
  "neon-tetris": "/tetris-game",
  "tic-tac-toe-ai": "/tic-tac-toe-game",
  "markdown-to-pdf-converter": "/pdf-converter-chrome-extension",
  "rich-text-to-markdown-converter": "/md-converter-chrome-extension",
  "strong-password-generator-mcp-2": "/strong-password-generator-mcp",
  "wsq-courseware-generator-claude-agents": "/wsq-courseware-generator-claude-streamlit",
  "sudoku-mobile": "/apps/sudoku",
  "trip-advisor": "/ai-trip-advisor",
  "ev-charging-points-sg": "/ev-charging-points-singapore",
  "ai-lms-tms": "/gamified-ai-learning-management-system",
  // The `skills` README (Claude Code skills) overwrote four SkillsFuture pages.
  "skills-framework": "/e281a0links-to-skills-framework-skills-report-skills-dashboard-3",
  "skills-demand-report-2025": "/e281a0links-to-skills-framework-skills-report-skills-dashboard-3",
  "ssg-job-skills-portal": "/e281a0links-to-skills-framework-skills-report-skills-dashboard-3",
  "e281a0links-to-skills-framework-skills-report-skills-dashboard":
    "/e281a0links-to-skills-framework-skills-report-skills-dashboard-3",
  // Was a DB redirect to the slug above; point it straight at the target (no chain).
  "e281a0links-to-skills-framework-skills-report-skills-dashboard-2":
    "/e281a0links-to-skills-framework-skills-report-skills-dashboard-3",

  // 3. Theme-demo placeholder pages
  team: "/about-us",
  faq: "/contact",
  pricing: "/contact",
  projects: "/real-clients",
  gallery: "/real-clients",
  products: "/ai-solutions",
  services: "/",
};

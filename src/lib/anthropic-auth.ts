/**
 * Build the env record for the Claude Agent SDK subprocess.
 *
 * Subscription / OAuth tokens (prefixed `sk-ant-oat`) authenticate via
 * `CLAUDE_CODE_OAUTH_TOKEN` — the same env var Claude Code CLI reads
 * when `~/.claude/.credentials.json` isn't available. Standard API keys
 * use `ANTHROPIC_API_KEY`.
 *
 * The subprocess gets only what it needs to run (paths, locale, proxy), never
 * the app's own secrets such as the database URL or signing keys.
 */
const PASS_THROUGH = [
  "PATH",
  "HOME",
  "USER",
  "SHELL",
  "LANG",
  "LC_ALL",
  "TZ",
  "TMPDIR",
  "NODE_ENV",
  "HTTP_PROXY",
  "HTTPS_PROXY",
  "NO_PROXY",
  "http_proxy",
  "https_proxy",
  "no_proxy",
  "NODE_EXTRA_CA_CERTS",
  "SSL_CERT_FILE",
  "CLAUDE_CONFIG_DIR",
];

export function buildClaudeEnv(token: string): Record<string, string | undefined> {
  const trimmed = token.trim();
  const env: Record<string, string | undefined> = {};
  for (const name of PASS_THROUGH) {
    if (process.env[name] !== undefined) env[name] = process.env[name];
  }
  if (trimmed.startsWith("sk-ant-oat")) {
    env.CLAUDE_CODE_OAUTH_TOKEN = trimmed;
  } else {
    env.ANTHROPIC_API_KEY = trimmed;
  }
  return env;
}

import type { CredentialKey } from "./secrets";

/** Identifiers and addresses that are not secrets: shown in full. */
const NOT_SECRET: ReadonlySet<CredentialKey> = new Set<CredentialKey>([
  "gmail_user",
  "r2_bucket",
  "r2_public_url",
  "r2_endpoint",
  "r2_account_id",
  "turnstile_site_key",
  "n8n_api_url",
  "linkedin_client_id",
  "linkedin_author_urn",
  "facebook_page_id",
]);

/**
 * What the browser may see of a saved credential: first 4 + last 4 characters
 * with the middle masked, only dots for a short value.
 */
export function maskPreview(value: string | null, key: CredentialKey): string {
  if (!value) return "";
  if (NOT_SECRET.has(key)) return value;
  if (value.length < 16) return "•".repeat(8);
  return `${value.slice(0, 4)}••••••${value.slice(-4)}`;
}

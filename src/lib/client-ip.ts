import { BlockList, isIP } from "node:net";

/** Cloudflare edge ranges (https://www.cloudflare.com/ips/). */
const CLOUDFLARE = new BlockList();
for (const [net, bits] of [
  ["173.245.48.0", 20], ["103.21.244.0", 22], ["103.22.200.0", 22], ["103.31.4.0", 22],
  ["141.101.64.0", 18], ["108.162.192.0", 18], ["190.93.240.0", 20], ["188.114.96.0", 20],
  ["197.234.240.0", 22], ["198.41.128.0", 17], ["162.158.0.0", 15], ["104.16.0.0", 13],
  ["104.24.0.0", 14], ["172.64.0.0", 13], ["131.0.72.0", 22],
] as const) CLOUDFLARE.addSubnet(net, bits, "ipv4");
for (const [net, bits] of [
  ["2400:cb00::", 32], ["2606:4700::", 32], ["2803:f800::", 32], ["2405:b500::", 32],
  ["2405:8100::", 32], ["2a06:98c0::", 29], ["2c0f:f248::", 32],
] as const) CLOUDFLARE.addSubnet(net, bits, "ipv6");

/**
 * The visitor's address. Only the LAST X-Forwarded-For entry is written by our
 * own reverse proxy; anything before it comes from the client. When that entry
 * is a Cloudflare edge, Cloudflare's own header names the visitor.
 */
export function clientIp(headers: Headers): string {
  const chain = (headers.get("x-forwarded-for") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const peer = chain.at(-1) ?? "";
  const version = isIP(peer);
  if (!version) return "unknown";
  if (CLOUDFLARE.check(peer, version === 6 ? "ipv6" : "ipv4")) {
    const visitor = headers.get("cf-connecting-ip")?.trim() ?? "";
    if (isIP(visitor)) return visitor;
  }
  return peer;
}

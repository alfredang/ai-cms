/** Which uploads are accepted: images only, served with a fixed MIME type. */
export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;

const IMAGE_MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".bmp": "image/bmp",
  ".heic": "image/heic",
  ".heif": "image/heif",
};

const ACTIVE_SVG = /<\s*(?:[\w-]+:)?(?:script|foreignObject|iframe|embed|object)\b|[\s"'/]on[a-z]+\s*=|javascript:|<!ENTITY/i;

/** MIME type to store for this file name, or null when it is not an image. */
export function imageMimeFor(ext: string): string | null {
  return Object.hasOwn(IMAGE_MIME, ext.toLowerCase()) ? IMAGE_MIME[ext.toLowerCase()] : null;
}

/** True when an SVG carries script or embedded documents. */
export function isActiveSvg(ext: string, bytes: Buffer): boolean {
  if (ext.toLowerCase() !== ".svg") return false;
  return bytes.includes(0) || ACTIVE_SVG.test(bytes.toString("utf8"));
}

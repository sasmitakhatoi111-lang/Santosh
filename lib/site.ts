const DEFAULT_SITE_URL = "https://fokoro.com";

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL;
  if (!fromEnv) return DEFAULT_SITE_URL;

  try {
    return new URL(fromEnv).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function toAbsoluteUrl(pathname: string) {
  const base = getSiteUrl();
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return new URL(normalizedPath, base).toString();
}

export function safeJsonLd(data: unknown) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

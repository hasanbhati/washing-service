/** Resolves the public base URL from SITE_URL, Railway's domain env, or localhost fallback. */
export function getSiteUrl(): string {
  const raw =
    process.env.SITE_URL ||
    (process.env.RAILWAY_PUBLIC_DOMAIN ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}` : "http://localhost:3000");
  return raw.replace(/\/$/, "");
}


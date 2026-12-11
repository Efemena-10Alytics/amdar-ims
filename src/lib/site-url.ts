function stripTrailingSlashes(url: string): string {
  return url.replace(/\/+$/, "");
}

/**
 * Canonical origin for this Next.js app (no trailing slash): sitemap, robots, metadata.
 *
 * This repo deploys the public site at https://amdari.io. The legacy Vite app lives at
 * https://app.amdari.io — do not use NEXT_PUBLIC_REDIRECT_URL here; that env often
 * points at the other app and would poison SEO URLs.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return stripTrailingSlashes(explicit);

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return stripTrailingSlashes(`https://${vercel}`);

  return "https://amdari.io";
}

/**
 * Legacy Vite app origin (no trailing slash) for cross-app redirects and deep links.
 */
export function getRedirectUrl(): string {
  const explicit =
    process.env.NEXT_PUBLIC_REDIRECT_URL?.trim() ||
    process.env.NEXT_PUBLIC_OLD_APP_URL?.trim();
  if (explicit) return stripTrailingSlashes(explicit);

  return "https://app.amdari.io";
}

/**
 * Backend API / asset origin (no trailing slash, without `/api` suffix).
 */
export function getApiOrigin(): string {
  const explicit = process.env.NEXT_PUBLIC_REACT_IMAGE_URL_ALT?.trim();
  if (explicit) return stripTrailingSlashes(explicit);

  const apiUrl = process.env.NEXT_PUBLIC_REACT_APP_API_URL?.trim();
  if (apiUrl) {
    return stripTrailingSlashes(apiUrl.replace(/\/api\/?$/, ""));
  }

  return "https://api.amdari.io";
}

/**
 * Public website (homepage app) origin, e.g. https://trustbank.uz.
 * Used for "open on site" links and to preview images stored as site-relative
 * paths (`/logo.svg`, `/images/...`) — those files live on the website, not here.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(
  /\/$/,
  ""
);

/** Absolute link to a page of the public website, or null when not configured. */
export function siteHref(path: string): string | null {
  return SITE_URL ? `${SITE_URL}${path}` : null;
}

/** Makes a stored media URL previewable inside the CMS. */
export function previewSrc(src: string | undefined | null): string {
  if (!src) return "";
  if (src.startsWith("/") && !src.startsWith("//") && !src.startsWith("/api/")) {
    return SITE_URL ? `${SITE_URL}${src}` : src;
  }
  return src;
}

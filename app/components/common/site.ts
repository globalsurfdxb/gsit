// Canonical public site URL used by metadata and structured data.
export const SITE = "https://gsit-pink.vercel.app";

// Live address search engines treat as the main one for each page (rel="canonical"), while the site runs on SITE (staging).
export const CANONICAL_SITE = "https://www.gs-it.ae";

/** A page's canonical URL from a path ("/it-amc-dubai", "/" for home) or a full SITE URL; other URLs are returned as they are. */
export const canonicalUrl = (urlOrPath: string): string => {
  const path = urlOrPath.startsWith(SITE) ? urlOrPath.slice(SITE.length) : urlOrPath;
  if (/^https?:\/\//.test(path)) return path;
  return `${CANONICAL_SITE}${path.startsWith("/") ? path : `/${path}`}`;
};

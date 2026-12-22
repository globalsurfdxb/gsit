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

// Search engine indexing, one switch for the whole site.
// false (development): every page is noindex, nofollow, whatever robots value it sets.
// true (go-live): each page gets back the robots value from its SEO handoff (pages without one are indexed).
// Pages that must never be indexed (thank-you, admin, backup, ...) keep their own noindex either way.
// At go-live also allow crawling in app/robots.ts.
export const ALLOW_INDEXING = false;

/** A page's robots value, held back as noindex until ALLOW_INDEXING is on. */
export const siteRobots = <T,>(robots: T): T | { index: false; follow: false } =>
  ALLOW_INDEXING ? robots : { index: false, follow: false };

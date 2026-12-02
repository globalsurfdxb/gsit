// Base URL for metadata and structured data. Set NEXT_PUBLIC_SITE_URL to
// override it for preview or other deployments.
const configuredSite = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const defaultSite =
  process.env.NODE_ENV === "production"
    ? "https://gsit-pink.vercel.app/"
    : "http://localhost:3000";

export const SITE = (configuredSite || defaultSite).replace(/\/+$/, "");

import type { EnvPageSeo } from "../types";
import { BANNER_ALT } from "../data/temporary-site-surveillance-cctv";
import { CANONICAL_SITE } from "@/app/components/common/site";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/temporary-site-surveillance-cctv`;
const TITLE = "Temporary CCTV in Dubai | Construction & Events | GS IT";
const DESCRIPTION =
  "Temporary CCTV installation in Dubai for construction sites, events and exhibitions, with solar or battery-powered cameras and remote monitoring.";

// SEO for /temporary-site-surveillance-cctv: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/temporary-site-surveillance-cctv.ts. The FAQPage questions come from the visible FAQ there.
export const pageSeo: EnvPageSeo = {
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "Temporary CCTV for Construction Sites & Events in Dubai | GS IT",
    "ogDescription": "Solar and battery-powered CCTV with wireless links and remote viewing, deployed, moved and removed as your construction site or event changes.",
    // Share image: app/(user)/temporary-site-surveillance-cctv/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-temporary-site/temporary-site-cctv-dubai-hero.jpg",
    "imageWidth": 920,
    "imageHeight": 765,
    "imageAlt": BANNER_ALT,
    "crumb": "Temporary Site CCTV"
  },
  // Schema from the SEO handoff, each block printed as its own script by the page.
  // The FAQPage questions follow the visible FAQ (envPageJsonLd in ../seo.ts).
  "jsonLd": [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
  ]
};

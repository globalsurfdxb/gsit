import type { EnvPageSeo } from "../types";
import { BANNER_ALT } from "../data/office-cctv-installation-dubai";
import { CANONICAL_SITE } from "@/app/components/common/site";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/office-cctv-installation-dubai`;
const TITLE = "Office CCTV Installation in Dubai | Business Surveillance | GS IT";
const DESCRIPTION =
  "Office CCTV installation in Dubai with site surveys, tailored camera placement, up to 4K video, secure remote viewing and ongoing maintenance.";

// SEO for /office-cctv-installation-dubai: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/office-cctv-installation-dubai.ts. The FAQPage questions come from the visible FAQ there.
export const pageSeo: EnvPageSeo = {
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "Office CCTV Installation in Dubai: Planned Zone by Zone | GS IT",
    "ogDescription": "Get an office CCTV plan with camera positions, privacy areas marked and an itemized quote. Mobile viewing, access control integration and 24/7 remote support.",
    // Share image: app/(user)/office-cctv-installation-dubai/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-office/office-cctv-installation-dubai-hero.jpg",
    "imageWidth": 1502,
    "imageHeight": 838,
    "imageAlt": BANNER_ALT,
    "crumb": "Office CCTV"
  },
  // Schema from the SEO handoff, each block printed as its own script by the page.
  // The FAQPage questions follow the visible FAQ (envPageJsonLd in ../seo.ts).
  "jsonLd": [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
  ]
};

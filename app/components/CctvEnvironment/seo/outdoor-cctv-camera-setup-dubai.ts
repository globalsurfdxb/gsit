import type { EnvPageSeo } from "../types";
import { BANNER_ALT } from "../data/outdoor-cctv-camera-setup-dubai";
import { CANONICAL_SITE } from "@/app/components/common/site";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/outdoor-cctv-camera-setup-dubai`;
const TITLE = "Outdoor CCTV Camera Installation in Dubai | GS IT";
const DESCRIPTION =
  "Outdoor CCTV installation in Dubai for gates, car parks, perimeters and yards, with weatherproof cameras, night vision, AI alerts and remote monitoring.";
// SEO for /outdoor-cctv-camera-setup-dubai: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/outdoor-cctv-camera-setup-dubai.ts.
export const pageSeo: EnvPageSeo = {
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "Outdoor CCTV in Dubai: Fences, Gates & Car Parks Covered | GS IT",
    "ogDescription": "Weatherproof outdoor cameras, thermal detection and AI alerts for your perimeter. Book a free site audit and get an itemized camera, pole and cable plan.",
    // Share image: app/(user)/outdoor-cctv-camera-setup-dubai/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-outdoor/outdoor-cctv-camera-setup-dubai-mob-banner.jpg",
    "imageWidth": 900,
    "imageHeight": 865,
    "imageAlt": BANNER_ALT,
    "crumb": "Outdoor CCTV"
  },
  // Schema from the SEO handoff, each block printed as its own script by the page.
  // The FAQPage questions follow the visible FAQ (envPageJsonLd in ../seo.ts).
  "jsonLd": [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      inLanguage: "en",
    },
  ]
};

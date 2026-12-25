import { CANONICAL_SITE } from "@/app/components/common/site";

// SEO for /cctv-amc-services-dubai: meta, OG/Twitter and schema. The page content stays in ./data.ts.
// The share image comes from the banner (bannerShareImage in the page), and the FAQPage questions from the visible FAQ (withVisibleFaq in the page).
const URL = `${CANONICAL_SITE}/cctv-amc-services-dubai`;

export const seo = {
  url: "/cctv-amc-services-dubai",
  title: "CCTV AMC Dubai | CCTV Annual Maintenance Contract | GS IT",
  description:
    "CCTV AMC in Dubai from GS IT: preventive maintenance visits, repairs, DVR/NVR and recording checks, with comprehensive or non-comprehensive contracts.",
  ogTitle: "CCTV AMC in Dubai: Maintenance Contracts and Repairs | GS IT",
  ogDescription:
    "Annual CCTV maintenance contracts in Dubai with scheduled preventive visits, repairs and a written report after every visit. Choose comprehensive or non-comprehensive cover.",
};

// Schema: FAQPage. The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx).
export const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
      { "@type": "ListItem", position: 2, name: "CCTV Solutions", item: `${CANONICAL_SITE}/cctv-solutions` },
      { "@type": "ListItem", position: 3, name: "CCTV AMC and Maintenance", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
  },
];

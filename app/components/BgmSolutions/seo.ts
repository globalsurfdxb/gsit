import { CANONICAL_SITE } from "../common/site";

// Page address on the live domain (og:url, schema IDs)
const URL = `${CANONICAL_SITE}/bgm-solutions`;

const title = "BGM Solutions in Dubai | Multi-Zone Background Music | GS IT";
const description =
  "Multi-zone BGM systems for hotels, malls, offices and healthcare sites in Dubai and the UAE. Site survey, design, installation and AMC. Book a free walkthrough.";

export const seo = {
  title,
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    locale: "en_AE",
    twitterSite: "@gsituae",
    title: "BGM Solutions in Dubai: Multi-Zone Background Music | GS IT",
    description:
      "Plan, install and tune multi-zone background music for hotels, malls, offices and clinics. GS IT starts with a measured site survey and a coverage design.",
  },
  // The page's own schema: breadcrumb (hidden site-wide) and FAQPage, filled by the page from the visible FAQ.
  // ProfessionalService is printed site-wide by the shared layout (BusinessJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "BGM Solutions", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
  ] as Record<string, unknown>[],
};

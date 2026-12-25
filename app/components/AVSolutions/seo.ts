import { CANONICAL_SITE } from "../common/site";

// Page address on the live domain (og:url, canonical, schema IDs)
const URL = `${CANONICAL_SITE}/audio-video-solutions`;

const title = "Audio Video Solutions in Dubai | Audio Visual Company | GS IT";
const description =
  "Audio video solutions in Dubai from GS IT: AV design, installation, programming and AMC for meeting rooms, boardrooms, venues and classrooms across the UAE.";

export const seo = {
  title,
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    title: "Audio Visual Solutions for Every Space in Dubai | GS IT",
    description:
      "From meeting rooms and boardrooms to auditoriums and command centers, GS IT designs, installs, programs and maintains AV systems across Dubai and the UAE.",
  },
  // The page's own schema: breadcrumb (hidden site-wide) and FAQPage (added by the page).
  // ProfessionalService is printed site-wide by the shared layout (BusinessJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Audio Video Solutions", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
    },
  ] as Record<string, unknown>[],
};

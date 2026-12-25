import { CANONICAL_SITE } from "../common/site";

// Page address on the live domain (og:url, schema IDs)
const URL = `${CANONICAL_SITE}/boardroom-av-solutions`;

const title = "Boardroom AV Solutions Dubai | Executive Boardrooms | GS IT";
const description =
  "Executive boardroom AV solutions in Dubai. GS IT designs, programs and supports displays, microphones, cameras and room control sized to your boardroom.";

export const seo = {
  title,
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    title: "Executive Boardroom AV Design, Installation & Support in Dubai | GS IT",
    description:
      "One accountable team for boardroom displays, microphones, cameras, room control, cabling and network in Dubai and the UAE. Book a free site survey.",
  },
  // The page's own schema: FAQPage, filled by the page from the visible FAQ (plus any breadcrumb, hidden site-wide).
  // ProfessionalService is printed site-wide by the shared layout (BusinessJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Audio Video Solutions", item: `${CANONICAL_SITE}/audio-video-solutions` },
        { "@type": "ListItem", position: 3, name: "Boardroom AV Solutions", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
  ] as Record<string, unknown>[],
};

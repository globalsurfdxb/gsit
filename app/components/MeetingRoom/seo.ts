import { CANONICAL_SITE } from "../common/site";
import { businessRef } from "../common/businessSchema";

// og:url and schema addresses on the live domain, as in the SEO handoff
const PAGE = `${CANONICAL_SITE}/meeting-room-solutions`;
const TITLE = "Meeting Room Solutions Dubai | Modern Meeting Room Technology";
const DESCRIPTION =
  "GS IT designs, installs and supports meeting room solutions in Dubai, from huddle rooms to boardrooms: video conferencing, scheduling panels and AV.";
const SOCIAL_TITLE = "Meeting Room Solutions in Dubai | GS IT";
const SOCIAL_DESCRIPTION =
  "Smart meeting room technology in Dubai: video conferencing, interactive displays, room scheduling and AV integration, designed, installed and supported by GS IT.";

// Share image (og:image, twitter:image) and the WebPage primaryImageOfPage: page.tsx builds them from the
// banner (bannerShareImage: mobile banner, its real size and type, the banner alt), so they follow the banner.
export const seo = {
  url: PAGE,
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    siteName: "GS IT",
    locale: "en_AE",
    title: SOCIAL_TITLE,
    description: SOCIAL_DESCRIPTION,
    type: "website" as const,
    url: PAGE,
  },
  twitter: {
    title: SOCIAL_TITLE,
    description: SOCIAL_DESCRIPTION,
  },
  // The GS IT ProfessionalService block is printed site-wide by the (user) layout; these point at it with businessRef
  structuredData: {
    webSite: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      inLanguage: "en",
      publisher: businessRef,
    },
    webPage: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${PAGE}#webpage`,
      url: PAGE,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      publisher: businessRef,
      about: { "@id": `${PAGE}#service` },
      mainEntity: { "@id": `${PAGE}#service` },
      breadcrumb: { "@id": `${PAGE}#breadcrumb` },
    },
    service: {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${PAGE}#service`,
      name: "Meeting Room Solutions",
      serviceType: "Meeting room solutions",
      description:
        "Design, supply, installation, configuration and support of meeting room technology for huddle rooms, meeting rooms, conference rooms, boardrooms and training rooms in Dubai and across the UAE.",
      url: PAGE,
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Meeting Room Services",
        itemListElement: [
          "Video Conferencing Systems",
          "Interactive Display Solutions",
          "Meeting Room Schedulers",
          "Wireless Presentation Systems",
          "Retractable Monitor Systems",
          "Room Acoustics & Sound Masking Solutions",
          "Professional Audio Systems",
          "Meeting Room Automation Solutions",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${PAGE}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Meeting Room Solutions", item: PAGE },
      ],
    },
  },
};

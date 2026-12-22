import { SITE, CANONICAL_SITE } from "../common/site";
import { businessRef } from "../common/businessSchema";

// Page address on the live domain (og:url, canonical, schema IDs)
const URL = `${CANONICAL_SITE}/audio-video-solutions`;

// Overview photo used as the page's primary image in the schema (1556×1328, its real size)
const PRIMARY_IMAGE = `${SITE}/assets/images/avsolution/smart-av.jpeg`;
const PRIMARY_IMAGE_ALT = "Meeting room with a wall-mounted interactive display, conference camera and laptop on the table";

const areaServed = [
  { "@type": "City", name: "Dubai" },
  { "@type": "Country", name: "United Arab Emirates" },
];

const offer = (name: string, path: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, url: `${CANONICAL_SITE}${path}` },
});

const catalog = (name: string, offers: [string, string][]) => ({
  "@type": "OfferCatalog",
  name,
  itemListElement: offers.map(([n, p]) => offer(n, p)),
});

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
  // The page's own schema from the SEO handoff. ProfessionalService is printed site-wide by the shared layout
  // (BusinessJsonLd), so it is referenced here with businessRef and not repeated. FAQPage is added by the page.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      inLanguage: "en-US",
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: title,
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${URL}#primaryimage`,
        url: PRIMARY_IMAGE,
        contentUrl: PRIMARY_IMAGE,
        width: 1556,
        height: 1328,
        caption: PRIMARY_IMAGE_ALT,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Audio Video Solutions in Dubai",
      serviceType: [
        "Audio visual solutions",
        "AV consulting and design",
        "AV installation and integration",
        "AV programming",
        "AV annual maintenance contract",
      ],
      description:
        "GS IT designs, installs, programs and maintains audio video systems for meeting rooms, boardrooms, venues, classrooms and specialist spaces across Dubai and the UAE.",
      url: URL,
      image: PRIMARY_IMAGE,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Audio Video Solutions and Services",
        itemListElement: [
          catalog("AV Professional Services", [
            ["AV Consulting & Design", "/av-design-and-consulting"],
            ["AV Integration & Installation", "/av-installation-and-integration"],
            ["AV Programming", "/av-programming"],
            ["AV Annual Maintenance Contract (AMC)", "/av-annual-maintenance-contract"],
          ]),
          catalog("Meeting Rooms & Collaboration", [
            ["Meeting Room Solutions", "/meeting-room-solutions"],
            ["Executive Boardrooms", "/boardroom-av-solutions"],
            ["Video Conferencing", "/video-conferencing-solutions"],
            ["Wireless Presentation", "/wireless-presentation"],
            ["Interactive Displays", "/interactive-display-solutions"],
            ["Room Booking & Scheduling", "/room-booking-scheduling-solutions-dubai"],
          ]),
          catalog("Displays, Audio & Control", [
            ["LED & LCD Video Walls", "/video-wall-solutions"],
            ["Digital Signage", "/digital-signage-solutions"],
            ["Digital Kiosks", "/digital-kiosks"],
            ["IPTV", "/iptv-dubai"],
            ["Professional Audio & PA Systems", "/professional-audio-pa-systems"],
            ["Background Music (BGM)", "/bgm-solutions"],
            ["AV Control & Room Automation", "/av-control-room-automation"],
          ]),
          catalog("Venues, Events & Learning", [
            ["Auditoriums", "/auditorium-solutions"],
            ["Ballrooms", "/ballroom-av-solutions"],
            ["Town Halls", "/townhall-av-solutions"],
            ["Smart Classrooms", "/smart-classroom-av-solutions"],
            ["Podcast Studios", "/podcast-room-av-solutions"],
          ]),
          catalog("Specialist & Immersive Spaces", [
            ["Command & Control Centers", "/command-and-control-center-solutions"],
            ["Crisis Rooms", "/crisis-room-av-solutions"],
            ["Experience Centers", "/experience-centre-av-solutions"],
            ["Immersive Rooms", "/immersive-room-av-solutions"],
            ["Projection Mapping", "/projection-mapping"],
            ["Home Cinemas", "/home-cinema-solution"],
          ]),
        ],
      },
    },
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

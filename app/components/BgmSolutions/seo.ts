import { CANONICAL_SITE } from "../common/site";
import { businessRef } from "../common/businessSchema";
import type { bannerShareImage } from "../common/bannerShareImage";

// Page address on the live domain (og:url, schema IDs)
const URL = `${CANONICAL_SITE}/bgm-solutions`;

const title = "BGM Solutions in Dubai | Multi-Zone Background Music | GS IT";
const description =
  "Multi-zone BGM systems for hotels, malls, offices and healthcare sites in Dubai and the UAE. Site survey, design, installation and AMC. Book a free walkthrough.";

type ShareImage = Awaited<ReturnType<typeof bannerShareImage>>;

const offer = (name: string, offerDescription: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description: offerDescription },
});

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
  // The page's own schema from the SEO handoff. ProfessionalService is printed site-wide by the shared layout
  // (BusinessJsonLd), so it is referenced here with businessRef and not repeated. FAQPage is filled by the page
  // from the visible FAQ. Schema images follow the share image (the mobile banner, its real size).
  jsonLd: (shareImage: ShareImage) =>
    [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${CANONICAL_SITE}/#website`,
          url: `${CANONICAL_SITE}/`,
          name: "GS IT",
          publisher: businessRef,
        },
        about: { "@id": `${URL}#service` },
        primaryImageOfPage: shareImage && {
          "@type": "ImageObject",
          url: shareImage.url,
          width: shareImage.width,
          height: shareImage.height,
          caption: shareImage.alt,
        },
        breadcrumb: { "@id": `${URL}#breadcrumb` },
        publisher: businessRef,
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "BGM Solutions and Multi-Zone Background Music in Dubai",
        serviceType: "Background music (BGM) system design, installation and tuning",
        category: "Audio and video solutions",
        url: URL,
        description:
          "GS IT designs and installs multi-zone background music systems for commercial sites in Dubai and across the UAE, with speaker coverage planned area by area from a measured site survey.",
        provider: businessRef,
        areaServed: [
          { "@type": "City", name: "Dubai" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Hotels, malls, supermarkets, offices, showrooms, healthcare facilities and attractions",
        },
        image: shareImage?.url,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "BGM solutions",
          itemListElement: [
            offer("Multi-Zone BGM Setup", "Separate volume levels and playlist options for each designated zone."),
            offer("Networked Audio Distribution", "Digital audio carried over IP networks to amplifiers on every floor."),
            offer("Scheduled Music Programming", "Playback schedules that adjust automatically without manual site checks."),
            offer("Outdoor & Terrace Audio", "Weatherproof speakers for patios, terraces and open areas."),
            offer("Paging & Announcement Priority", "Live announcements override background music, which resumes afterwards."),
            offer(
              "System Upgrades & Retrofits",
              "Control units updated to modern specifications without altering working speaker networks.",
            ),
          ],
        },
      },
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

import type { Metadata } from "next";
import CableRearrangement from "@/app/components/Cabling/CableRearrangement";
import { heroData, faqs, services } from "@/app/components/Cabling/CableRearrangement/data";
import { CANONICAL_SITE as LIVE, canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { BUSINESS_ID } from "@/app/components/common/businessSchema";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const SLUG = "cable-rearrangement-issue-fixing-and-maintenance";
const PAGE_URL = canonicalUrl(`/${SLUG}`); // og:url and schema addresses on the live domain, same as the canonical
const TITLE = "Cable Rearrangement, Repair & Maintenance in Dubai | GS IT";
const DESCRIPTION =
  "Cable rearrangement, repair and maintenance in Dubai. GS IT traces, tests, relabels and fixes copper and fiber cabling, whoever installed it. Get a quote!";
const OG_TITLE = "Cable Rearrangement, Repair and Maintenance in Dubai | GS IT";
const OG_DESCRIPTION =
  "Untidy racks organized, faulty copper and fiber links fixed, and port records you can trust. GS IT works on cabling installed by anyone, while your office keeps working.";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(heroData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: PAGE_URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// Schema from the SEO handoff. The GS IT ProfessionalService block is printed once by the shared layout (BUSINESS_ID),
// the page and Service image is the share image (mobile banner), and the FAQPage answers come from the visible FAQ.
type ShareImage = Awaited<ReturnType<typeof bannerShareImage>>;
const buildJsonLd = (img: ShareImage) =>
  withVisibleFaq(
    [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${LIVE}/#website`,
        url: `${LIVE}/`,
        name: "GS IT",
        inLanguage: "en-US",
        publisher: { "@id": BUSINESS_ID },
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description:
          "Cable rearrangement, repair and maintenance in Dubai. GS IT traces, tests, relabels and fixes copper and fiber cabling, whoever installed it.",
        inLanguage: "en-US",
        isPartOf: { "@id": `${LIVE}/#website` },
        publisher: { "@id": BUSINESS_ID },
        about: { "@id": `${PAGE_URL}#service` },
        mainEntity: { "@id": `${PAGE_URL}#service` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
        ...(img && {
          primaryImageOfPage: {
            "@type": "ImageObject",
            "@id": `${PAGE_URL}#primaryimage`,
            url: img.url,
            contentUrl: img.url,
            width: img.width,
            height: img.height,
            caption: img.alt,
          },
        }),
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "Cable Rearrangement, Repair and Maintenance in Dubai",
        serviceType: ["Cable rearrangement", "Cabling repair", "Fiber optic cable repair", "Cabling maintenance", "Cable labeling and port mapping"],
        description:
          "GS IT traces, tests, relabels and repairs existing copper and fiber cabling in racks and comms rooms across Dubai and the UAE, whoever installed it, with planned work windows and updated port records.",
        url: PAGE_URL,
        ...(img && { image: img.url }),
        mainEntityOfPage: { "@id": `${PAGE_URL}#webpage` },
        provider: { "@id": BUSINESS_ID },
        areaServed: [
          { "@type": "City", name: "Dubai" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Cable rearrangement, repair and maintenance services",
          // The three service cards shown on the page
          itemListElement: services.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title, description: x.description } })),
        },
        isRelatedTo: [
          { "@type": "Service", name: "Structured Cabling", url: `${LIVE}/structured-cabling-company` },
          { "@type": "Service", name: "Office Cabling", url: `${LIVE}/office-cabling` },
          { "@type": "Service", name: "Wi-Fi Cabling", url: `${LIVE}/wifi-cabling` },
          { "@type": "Service", name: "Optic Fiber Splicing", url: `${LIVE}/optic-fiber-splicing` },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        url: PAGE_URL,
        mainEntity: [], // filled from the visible FAQ
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${LIVE}/` },
          { "@type": "ListItem", position: 2, name: "Structured Cabling", item: `${LIVE}/structured-cabling-company` },
          { "@type": "ListItem", position: 3, name: "Cable Rearrangement, Repair and Maintenance in Dubai", item: PAGE_URL },
        ],
      },
    ],
    faqs,
  );

export default async function Page() {
  const jsonLd = buildJsonLd(await bannerShareImage(heroData));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
      <CableRearrangement />
    </>
  );
}

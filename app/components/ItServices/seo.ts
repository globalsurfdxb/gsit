import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { businessRef } from "@/app/components/common/businessSchema";
import { faqQuestions } from "@/app/components/common/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { portfolioData } from "@/app/components/common/data";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /it-services-dubai (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner alt text and the FAQs, stays in ./data.ts.

const PATH = "/it-services-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "IT Services in Dubai | Business IT Services | GS IT";
const DESCRIPTION =
  "GS IT provides professional IT services in Dubai, helping businesses improve operational efficiency, minimize downtime and maintain reliable IT infrastructure.";
const OG_TITLE = "Complete IT Services for Dubai Businesses | GS IT";
// Years come from the shared counter (14+ in 2026), so the text stays current
const OG_DESCRIPTION = `One accountable team for IT support, maintenance, monitoring and office IT projects in Dubai, backed by written SLAs and ${portfolioData.years}+ years in the UAE.`;

// Share image: the mobile banner, with its real size and type and the banner alt (common/bannerShareImage)
export async function itServicesMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// WebPage, Service and FAQPage, as in the SEO handoff: ids and page URLs on the live domain, images on SITE.
// The GS IT business block (ProfessionalService) is printed site-wide by the shared layout (common/BusinessJsonLd.tsx);
// publisher and provider point to it with businessRef. The FAQPage questions come from the visible FAQ.
const SERVICE = { "@id": `${URL}#service` };

const offer = (name: string, description: string, path: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description, url: canonicalUrl(path) },
});

const blocks = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "IT Services in Dubai | IT Support, AMC & Managed IT | GS IT",
    description:
      "GS IT delivers IT services in Dubai: managed IT, IT AMC, on-call and 24/7 support, NOC monitoring, outsourcing and on-site engineers. Book a free consultation.",
    inLanguage: "en-US",
    about: SERVICE,
    mainEntity: SERVICE,
    // Left out when printed while breadcrumb schema is off (schemaFilter)
    breadcrumb: { "@id": `${URL}#breadcrumb` },
    // Desktop banner, real file size
    primaryImageOfPage: { "@type": "ImageObject", url: `${SITE}${bannerData.backgroundImage}`, width: 3712, height: 1462 },
    publisher: businessRef,
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": SERVICE["@id"],
    name: "IT Services in Dubai",
    serviceType: "IT services",
    // Same text as the banner (years and engineer count from the shared counter)
    description: bannerData.description,
    url: URL,
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "SMEs, growing businesses, regional branches and multi-location organizations in the UAE",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IT Services in Dubai",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Support & Maintenance",
          itemListElement: [
            offer("Managed IT Services", "Complete management of your IT infrastructure by certified experts.", "/managed-it-services-dubai"),
            offer("IT AMC", "Predictable IT support with fixed monthly costs and guaranteed response times.", "/it-amc-dubai"),
            offer("IT Support - On-Call", "Get help with urgent IT issues through on-call support.", "/oncall-it-support-dubai"),
            offer("24/7 IT Monitoring (NOC)", "Monitor networks and servers around the clock and flag issues early.", "/24-7-it-monitoring-noc-dubai"),
            offer("IT Outsourcing", "Let our specialists manage your IT while you focus on growing your business.", "/it-outsourcing-dubai"),
            offer("Resident & On-Site Engineers", "Get a dedicated engineer at your site or arrange on-site support when you need it.", "/resident-it-engineer-amc"),
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Projects & Advisory",
          itemListElement: [
            offer("New Office IT Setup", "Launch your new office with a fully ready and reliable IT environment.", "/new-office-it-setup-dubai"),
            offer("IT Relocation", "Move your IT infrastructure safely with minimal disruption to business operations.", "/it-relocation"),
            offer("IT Consulting", "Strategic guidance to align technology with your business goals.", "/it-consulting"),
          ],
        },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    isPartOf: { "@id": `${URL}#webpage` },
    mainEntity: faqQuestions(faqHeaderData.faqData),
  },
];

export const itServicesJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");

import type { Metadata } from "next";
import type { SectionOf } from "@/app/components/ManagedIt/sections/pick";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { faqQuestions } from "@/app/components/common/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { managedItServicesDubai as page } from "./data";

// SEO for /managed-it-services-dubai: head tags and JSON-LD. Page content is in ./data.ts.

const PATH = `/${page.slug}`;
const PAGE_URL = `${SITE}${PATH}`; // og:url (unchanged)
const SCHEMA_URL = canonicalUrl(PATH); // canonical, schema url and @ids (live domain)

const TITLE = "Managed IT Services in Dubai | Fully Managed IT | GS IT";
const DESCRIPTION =
  "Managed IT services in Dubai from GS IT: 24/7 monitoring, managed security, cloud and a vCIO under one SLA. 14+ years in the UAE. Book a free assessment.";
const ROBOTS = "";

// Share image: follows the hero banner by itself (the phone photo, its real size and type, and the hero alt, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function managedItServicesDubaiMetadata(): Promise<Metadata> {
  const share = await bannerShareImage({
    mobbanner: page.hero.mobileImage.src,
    backgroundImage: page.hero.image.src,
    backgroundImageAlt: page.hero.image.alt,
  });
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots(ROBOTS),
    alternates: { canonical: SCHEMA_URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: PAGE_URL,
      title: TITLE,
      description: DESCRIPTION,
      images: share ? [{ ...share, secureUrl: share.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: TITLE,
      description: DESCRIPTION,
      images: share ? [{ url: share.url, alt: share.alt }] : undefined,
    },
  };
}

// The visible FAQ section: the FAQPage questions and answers are built from it
const faq = page.sections.find((s): s is SectionOf<"faq"> => s.type === "faq");

// Schema: Service (from the SEO handoff) and FAQPage. ProfessionalService comes from the shared layout;
// the Service points at it with businessRef.
const blocks: Record<string, unknown>[] = [
  // Hidden for now with every page's breadcrumb schema (schemaFilter)
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SCHEMA_URL}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: canonicalUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "IT Services",
        item: canonicalUrl("/it-services-dubai"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Managed IT Services",
        item: SCHEMA_URL,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Managed IT Services in Dubai",
    alternateName: "Fully Managed IT",
    serviceType: "Managed IT Services",
    category: "Managed IT Services",
    url: SCHEMA_URL,
    description:
      "GS IT provides managed IT services in Dubai and across the UAE, taking ownership of running your IT with 24/7 monitoring, managed security, Microsoft cloud, tested recovery and a dedicated vCIO, under one SLA and one fixed monthly fee.",
    provider: {
      "@type": "Organization",
      name: "GS IT",
      url: "https://www.gs-it.ae/",
    },
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "Growing SMEs, enterprises and multi-location businesses in the UAE",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Managed IT Services",
      itemListElement: [
        [
          "24/7 Monitoring",
          "System health checked continuously, so most issues are caught before users notice.",
        ],
        [
          "Patching & Maintenance",
          "Updates applied after hours to close gaps without disrupting work.",
        ],
        [
          "Helpdesk & On-Site",
          "Qualified engineers handle requests, remote first and on-site when needed.",
        ],
        [
          "Cybersecurity Management",
          "Firewalls, endpoints and email run together to detect and contain threats early.",
        ],
        [
          "Vulnerability Management",
          "Weak points found and closed on a schedule, not after an incident.",
        ],
        [
          "Network & Connectivity",
          "Stable connectivity across users, floors and branches.",
        ],
        [
          "Microsoft 365 & Azure",
          "Tenants set up, secured and managed for stable cost and performance.",
        ],
        [
          "Identity & Access",
          "Access is granted on a new hire's first day and removed on their last.",
        ],
        [
          "Backup & Disaster Recovery",
          "Backups verified daily and recovery tested, so restoring is routine.",
        ],
        [
          "IT Strategy & vCIO",
          "A dedicated vCIO aligns technology with business goals and budget.",
        ],
        [
          "Reporting & Compliance",
          "Clear monthly evidence of performance, incidents and security status.",
        ],
        [
          "Asset & Lifecycle",
          "Know what you own, what it costs and when it needs replacing.",
        ],
      ].map(([name, description]) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, description },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SCHEMA_URL}#faq`,
    mainEntity: faqQuestions(faq?.items ?? []),
  },
];

/** The JSON-LD blocks as one array, printed by the page in a single script tag. */
export const managedItServicesDubaiJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");

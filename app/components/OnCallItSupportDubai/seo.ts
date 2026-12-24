import type { Metadata } from "next";
import { managedItMetadata, managedItJsonLd } from "@/app/components/ManagedIt/seo";
import type { ManagedItSeo } from "@/app/components/ManagedIt/types";
import { SITE, CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { onCallItSupport as page } from "./data";

// SEO for /oncall-it-support-dubai: head tags and JSON-LD. Page content is in ./data.ts.

const PAGE_URL = `${CANONICAL_SITE}/${page.slug}`;
const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const TITLE = "On-Call IT Support in Dubai | One-Time IT Help | GS IT";
const DESCRIPTION =
  "Get on-call IT support in Dubai from GS IT. Raise a request, approve the cost before work starts and pay only for the fix, with no fixed monthly fee.";
// Share text from the SEO handoff (OG and Twitter use the same)
const SHARE_TITLE = "Need an IT Engineer Now? On-Call IT Support in Dubai";
const SHARE_DESCRIPTION =
  "Raise a request, see the cost before work starts and pay only for the fix. GS IT engineers cover devices, network, email and security.";
// The hero photos from ./data.ts: the phone photo is the share image, the desktop photo the schema image; both use the hero alt
const HERO_IMAGE = page.hero.image;
const MOBILE_HERO_IMAGE = page.hero.mobileImage;
const HERO_ALT = HERO_IMAGE.alt;
const SHARE_ALT = MOBILE_HERO_IMAGE.alt;

const seo: ManagedItSeo = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogTitle: SHARE_TITLE,
  ogDescription: SHARE_DESCRIPTION,
  image: MOBILE_HERO_IMAGE.src,
  imageType: "image/webp",
  imageWidth: MOBILE_HERO_IMAGE.width,
  imageHeight: MOBILE_HERO_IMAGE.height,
  imageAlt: SHARE_ALT,
  twitterTitle: SHARE_TITLE,
  twitterDescription: SHARE_DESCRIPTION,
};

const base = managedItMetadata({ slug: page.slug, seo });

// og:url on the live domain, same as the canonical (the shared helper uses the site address)
export const onCallItSupportMetadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, url: canonicalUrl(`/${page.slug}`) },
};

// Schema from the SEO handoff: WebSite, WebPage, Service and FAQPage (ProfessionalService comes from the shared layout).
// Page IDs and links on the live domain; image files on SITE. The FAQPage answers are rebuilt from the visible FAQ (managedItJsonLd).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${CANONICAL_SITE}/#website`,
    url: `${CANONICAL_SITE}/`,
    name: "GS IT",
    inLanguage: "en",
    publisher: businessRef,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: TITLE,
    description:
      "On-call IT support in Dubai for one-time IT issues. Pay per request, approve the cost first, and get fixes for devices, network, email and security.",
    inLanguage: "en",
    isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
    publisher: businessRef,
    about: { "@id": `${PAGE_URL}#service` },
    mainEntity: { "@id": `${PAGE_URL}#service` },
    breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      "@id": `${PAGE_URL}#primaryimage`,
      url: `${SITE}${HERO_IMAGE.src}`,
      contentUrl: `${SITE}${HERO_IMAGE.src}`,
      width: HERO_IMAGE.width,
      height: HERO_IMAGE.height,
      caption: HERO_ALT,
    },
  },
  // Hidden for now with every page's breadcrumb schema (schemaFilter)
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${PAGE_URL}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${CANONICAL_SITE}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Managed IT Services",
        item: `${CANONICAL_SITE}/managed-it-services-dubai`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "On-Call Support",
        item: PAGE_URL,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE_URL}#service`,
    name: "On-Call IT Support in Dubai",
    serviceType: [
      "On-call IT support",
      "IT support",
      "Emergency IT support",
      "Pay-per-request IT support",
    ],
    description:
      "Pay-per-request IT support in Dubai. GS IT engineers triage each request, agree scope and cost before work starts, and resolve faults across devices, networks, servers, email, security and meeting rooms.",
    url: PAGE_URL,
    image: { "@id": `${PAGE_URL}#primaryimage` },
    mainEntityOfPage: { "@id": `${PAGE_URL}#webpage` },
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "Small offices without IT staff, companies with a lone IT lead, retail and F&B outlets, clinics, warehouses and late-trading businesses",
    },
    isRelatedTo: [
      {
        "@type": "Service",
        name: "IT AMC Services",
        url: `${CANONICAL_SITE}/it-amc-dubai`,
      },
      {
        "@type": "Service",
        name: "Resident and On-Site Engineers",
        url: `${CANONICAL_SITE}/resident-it-engineer-amc`,
      },
      {
        "@type": "Service",
        name: "Managed IT Services",
        url: `${CANONICAL_SITE}/managed-it-services-dubai`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE_URL}#faq`,
    isPartOf: { "@id": `${PAGE_URL}#webpage` },
    mainEntity: [], // filled from the visible FAQ
  },
];

export const onCallItSupportJsonLd = () => managedItJsonLd({ sections: page.sections, jsonLd });

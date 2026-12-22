import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { faqHeaderData } from "./data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

import { businessRef } from "@/app/components/common/businessSchema";
// Head tags and JSON-LD for /cloud-and-ai-solutions, from the handoff's <head> (ai50 Cloud & AI handoff)
// Page IDs and URLs are on the live domain (CANONICAL_SITE); images stay on SITE, where the files are served.
// The ProfessionalService block is printed site-wide by the shared layout (BusinessJsonLd); this page points at it with businessRef.
const PATH = "/cloud-and-ai-solutions";
const PAGE = `${CANONICAL_SITE}${PATH}`;
const TITLE = "Cloud Solutions in Dubai | Microsoft 365, Azure & AI | GS IT";
const DESCRIPTION =
  "Cloud solutions in Dubai from GS IT: Microsoft 365, Azure, Copilot, AI agents, cloud migration, desktop as a service and web hosting, managed by certified engineers.";
const OG_TITLE = "Cloud & AI Solutions in Dubai | GS IT";
const OG_DESCRIPTION =
  "Microsoft 365, Azure, Copilot, AI agents, cloud migration, backup and disaster recovery, planned, deployed and managed by GS IT across the UAE.";
// Share image (og:image / twitter:image): the handoff's dedicated share image, 1200 x 630 (read from the file)
const IMAGE = {
  url: `${SITE}/assets/images/cloud-solutions/cloud-solutions-og.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Professional typing on a laptop at an office desk, representing GS IT cloud and AI solutions in Dubai",
};

export const cloudSolutionsMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: PAGE, title: OG_TITLE, description: OG_DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", site: "@gsituae", title: OG_TITLE, description: OG_DESCRIPTION, images: [{ url: IMAGE.url, alt: IMAGE.alt }] },
};

const offer = (name: string, description: string, url?: string) => ({
  "@type": "Offer",
  "itemOffered": { "@type": "Service", name, description, ...(url ? { url: `${CANONICAL_SITE}${url}` } : {}) },
});

// The FAQPage questions are filled from the visible FAQ so the two always match
const blocks: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${CANONICAL_SITE}/#website`,
    "url": `${CANONICAL_SITE}/`,
    "name": "GS IT",
    "inLanguage": "en",
    "publisher": businessRef,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE}#webpage`,
    "url": PAGE,
    "name": TITLE,
    "description": DESCRIPTION,
    "inLanguage": "en",
    "isPartOf": { "@id": `${CANONICAL_SITE}/#website` },
    "publisher": businessRef,
    "about": { "@id": `${PAGE}#service` },
    "mainEntity": { "@id": `${PAGE}#service` },
    "breadcrumb": { "@id": `${PAGE}#breadcrumb` },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "@id": `${PAGE}#primaryimage`,
      "url": IMAGE.url,
      "contentUrl": IMAGE.url,
      "width": IMAGE.width,
      "height": IMAGE.height,
      "caption": IMAGE.alt,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE}#service`,
    "name": "Cloud & AI Solutions in Dubai",
    "serviceType": [
      "Managed cloud services",
      "Microsoft 365",
      "Microsoft Azure",
      "Microsoft Copilot",
      "AI agents and automation",
      "Cloud migration",
      "Desktop as a Service",
      "Backup and disaster recovery",
    ],
    "description": DESCRIPTION,
    "url": PAGE,
    "image": { "@id": `${PAGE}#primaryimage` },
    "mainEntityOfPage": { "@id": `${PAGE}#webpage` },
    "provider": businessRef,
    "areaServed": [
      { "@type": "City", "name": "Dubai" },
      { "@type": "Country", "name": "United Arab Emirates" },
    ],
    "audience": {
      "@type": "BusinessAudience",
      "audienceType": "SMBs, enterprises and multi-branch businesses in Dubai and the UAE",
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Cloud & AI Services",
      "itemListElement": [
        {
          "@type": "OfferCatalog",
          "name": "Microsoft",
          "itemListElement": [
            offer("Microsoft 365", "We license, set up and migrate email, files and Teams with security policies configured for your organization.", "/microsoft-365"),
            offer("Microsoft Security", "Identity protection, device compliance checks and threat detection guard your users and cloud apps.", "/microsoft-365-security"),
            offer("Azure Cloud", "Your workloads run on Azure virtual machines and platform services that our engineers deploy and monitor.", "/azure-cloud-solutions"),
          ],
        },
        {
          "@type": "OfferCatalog",
          "name": "AI & Automation",
          "itemListElement": [
            offer("Microsoft Copilot", "We handle Copilot licensing and readiness checks, then support the rollout as teams start drafting and summarizing in Microsoft 365.", "/microsoft-copilot"),
            offer("AI Agents & Automation", "Routine work like approvals, requests and data entry moves to custom AI agents and automated workflows."),
          ],
        },
        {
          "@type": "OfferCatalog",
          "name": "Infrastructure & Hosting",
          "itemListElement": [
            offer("Cloud Migration", "Servers, files and applications move to the cloud in phases after a readiness assessment, keeping disruption low.", "/cloud-migration"),
            offer("Desktop as a Service (DaaS)", "Your staff opens secure cloud desktops from any device, hosted in UAE regions and managed by our team.", "/desktop-as-a-service"),
            offer("Web Hosting", "Business website hosting across shared, VPS, dedicated or cloud servers with migration and support."),
          ],
        },
        {
          "@type": "OfferCatalog",
          "name": "Data Backup & Protection",
          "itemListElement": [
            offer("DLP Solution", "Sensitive data stays protected as we track and block unauthorized leaks across your cloud apps.", "/dlp-solutions"),
            offer("Business Continuity Plan", "We prepare a continuity plan with you that lets essential cloud operations continue through outages.", "/business-continuity-disaster-recovery-dubai"),
            offer("Disaster Recovery Solutions", "Automated cloud failover lets us restore your systems and data quickly after a disruption.", "/business-continuity-disaster-recovery-dubai"),
            offer("Backup as a Service (BaaS)", "Our team automates your cloud backups and handles system recovery when you need it.", "/backup-as-a-service"),
          ],
        },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${PAGE}#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${CANONICAL_SITE}/` },
      { "@type": "ListItem", "position": 2, "name": "Cloud & AI Solutions", "item": PAGE },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE}#faq`,
    "isPartOf": { "@id": `${PAGE}#webpage` },
    "mainEntity": [],
  },
];

export const cloudSolutionsJsonLd = () =>
  JSON.stringify(
    blocks.map((b) =>
      b["@type"] === "FAQPage"
        ? { ...b, mainEntity: faqHeaderData.faqData.map((f) => ({ "@type": "Question", name: f.question.trim(), acceptedAnswer: { "@type": "Answer", text: f.answer.trim() } })) }
        : b,
    ), schemaFilter,
  ).replace(/</g, "\\u003c");

import type { Metadata } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { businessRef } from "@/app/components/common/businessSchema";
import { section } from "@/app/components/CyberServices/section";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /xdr-solutions-dubai: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "XDR Solutions in Dubai, UAE | GS IT",
  description: "Understand XDR solutions in Dubai. Compare Sophos, Microsoft Defender, CrowdStrike and Cortex XDR for connected threat detection and response.",
  ogTitle: "XDR Solutions in Dubai, UAE | GS IT",
  ogDescription: "Understand XDR solutions in Dubai. Compare Sophos, Microsoft Defender, CrowdStrike and Cortex XDR for connected threat detection and response.",
  image: "/assets/images/cybersecurity/security-pages/xdr-hero-data-hub.webp",
  imageWidth: 2000,
  imageHeight: 1150,
  imageAlt: "XDR hub connecting endpoint, identity, email, network and cloud security signals",
  twitterTitle: "XDR Solutions in Dubai, UAE | GS IT",
  twitterDescription: "Understand XDR solutions in Dubai. Compare Sophos, Microsoft Defender, CrowdStrike and Cortex XDR for connected threat detection and response.",
};

export const xdrSolutionsMetadata: Metadata = cyberMetadata(data.slug, seo);

// The handoff's JSON-LD. cyberJsonLd fills the FAQPage questions from the visible FAQ and points the URLs at this site;
// the business is the shared ProfessionalService block (businessRef).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.gs-it.ae/xdr-solutions-dubai#webpage",
    url: "https://www.gs-it.ae/xdr-solutions-dubai",
    name: "XDR Solutions in Dubai, UAE | GS IT",
    description: "Understand XDR solutions in Dubai. Compare Sophos, Microsoft Defender, CrowdStrike and Cortex XDR for connected threat detection and response.",
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      "@id": "https://www.gs-it.ae/#website",
      url: "https://www.gs-it.ae/",
      name: "GS IT",
      publisher: businessRef,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: "https://cdn.gs-it.ae/images/security-pages/xdr-hero-data-hub.webp",
      width: 2000,
      height: 1150,
    },
    breadcrumb: {
      "@id": "https://www.gs-it.ae/xdr-solutions-dubai#breadcrumb",
    },
    about: {
      "@id": "https://www.gs-it.ae/xdr-solutions-dubai#service",
    },
    mainEntity: {
      "@id": "https://www.gs-it.ae/xdr-solutions-dubai#service",
    },
    publisher: businessRef,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/xdr-solutions-dubai#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.gs-it.ae/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Cybersecurity",
        item: "https://www.gs-it.ae/cyber-security-solutions-dubai",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "XDR Solutions",
        item: "https://www.gs-it.ae/xdr-solutions-dubai",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.gs-it.ae/xdr-solutions-dubai#service",
    name: "XDR Solutions",
    serviceType: "XDR Solutions",
    url: "https://www.gs-it.ae/xdr-solutions-dubai",
    description: "Extended Detection and Response helps security teams detect and investigate threats across supported endpoints, identities, email, networks and cloud services.",
    image: {
      "@type": "ImageObject",
      url: "https://cdn.gs-it.ae/images/security-pages/xdr-hero-data-hub.webp",
      width: 2000,
      height: 1150,
    },
    provider: businessRef,
    areaServed: [
      {
        "@type": "City",
        name: "Dubai",
      },
      {
        "@type": "Country",
        name: "United Arab Emirates",
      },
    ],
    audience: {
      "@type": "BusinessAudience",
      name: "Businesses in Dubai and the UAE",
    },
    mainEntityOfPage: {
      "@id": "https://www.gs-it.ae/xdr-solutions-dubai#webpage",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "XDR services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cross-Layer Detection",
            description: "Identify suspicious activity across connected endpoints, identities, email, networks and cloud services.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Alert Correlation",
            description: "Connect related alerts and activity into a consolidated incident view.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Incident Investigation",
            description: "Give analysts broader context to understand affected systems, accounts and event relationships.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Threat Prioritization",
            description: "Help teams focus investigation on incidents based on available risk and threat context.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Automated Investigation",
            description: "Use supported product workflows to enrich or investigate alerts automatically where configured.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Response & Containment",
            description: "Support approved actions, such as isolating an affected device, where product features and permissions allow.",
          },
        },
      ],
    },
    isRelatedTo: [
      {
        "@type": "Service",
        name: "Managed SOC and MDR Services",
        url: "https://www.gs-it.ae/soc-as-a-service",
      },
      {
        "@type": "Service",
        name: "Vulnerability Management Services",
        url: "https://www.gs-it.ae/vulnerability-management",
      },
      {
        "@type": "Service",
        name: "VAPT Testing Services",
        url: "https://www.gs-it.ae/vapt-testing-services",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/xdr-solutions-dubai#faq",
    isPartOf: {
      "@id": "https://www.gs-it.ae/xdr-solutions-dubai#webpage",
    },
  },
];

export const xdrSolutionsJsonLd = () => cyberJsonLd(jsonLd, section(data, "xd-faq", "faq").items);

import type { Metadata } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { businessRef } from "@/app/components/common/businessSchema";
import { section } from "@/app/components/CyberServices/section";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /soc-as-a-service: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "Managed SOC & MDR Services in Dubai | 24/7 Security Monitoring | GS IT",
  description: "Managed SOC and MDR services in Dubai for security monitoring, threat investigation, threat hunting and incident response support.",
  ogTitle: "Managed SOC & MDR Services in Dubai | GS IT",
  ogDescription: "Managed SOC and MDR services in Dubai for security monitoring, threat investigation, threat hunting and incident response support.",
  image: "/assets/images/cybersecurity/security-pages/soc-hero-shield.webp",
  imageWidth: 1600,
  imageHeight: 841,
  imageAlt: "Glowing security shield over a network of data signals",
  twitterTitle: "Managed SOC & MDR Services in Dubai | GS IT",
  twitterDescription: "Managed SOC and MDR services in Dubai for security monitoring, threat investigation, threat hunting and incident response support.",
};

export const socAsAServiceMetadata: Metadata = cyberMetadata(data.slug, seo);

// The handoff's JSON-LD. cyberJsonLd fills the FAQPage questions from the visible FAQ and points the URLs at this site;
// the business is the shared ProfessionalService block (businessRef).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.gs-it.ae/soc-as-a-service#webpage",
    url: "https://www.gs-it.ae/soc-as-a-service",
    name: "Managed SOC & MDR Services in Dubai | 24/7 Security Monitoring | GS IT",
    description: "Managed SOC and MDR services in Dubai for security monitoring, threat investigation, threat hunting and incident response support.",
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
      url: "https://cdn.gs-it.ae/images/security-pages/soc-hero-shield.webp",
      width: 1600,
      height: 841,
    },
    breadcrumb: {
      "@id": "https://www.gs-it.ae/soc-as-a-service#breadcrumb",
    },
    about: {
      "@id": "https://www.gs-it.ae/soc-as-a-service#service",
    },
    mainEntity: {
      "@id": "https://www.gs-it.ae/soc-as-a-service#service",
    },
    publisher: businessRef,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/soc-as-a-service#breadcrumb",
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
        name: "Managed SOC & MDR",
        item: "https://www.gs-it.ae/soc-as-a-service",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.gs-it.ae/soc-as-a-service#service",
    name: "Managed SOC and MDR Services",
    serviceType: "Managed SOC and MDR Services",
    url: "https://www.gs-it.ae/soc-as-a-service",
    description: "Managed security monitoring, alert triage, threat investigation, threat hunting and incident response coordination, subject to agreed service scope.",
    image: {
      "@type": "ImageObject",
      url: "https://cdn.gs-it.ae/images/security-pages/soc-hero-shield.webp",
      width: 1600,
      height: 841,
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
      "@id": "https://www.gs-it.ae/soc-as-a-service#webpage",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Managed SOC and MDR services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "24/7 Security Monitoring",
            description: "Maintain visibility over connected IT environments through continuous monitoring based on the agreed service coverage. Review security events from supported systems to identify unusual activity and potential threats.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Threat Detection & Alert Triage",
            description: "Assess security alerts, validate suspicious activity and prioritize events according to their severity, context and potential business impact.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Threat Investigation & Hunting",
            description: "Investigate suspicious events to understand their origin, scope and potential impact. Proactive threat hunting can help identify malicious indicators across available security data.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Incident Response & Containment",
            description: "Coordinate responses to confirmed incidents. Depending on the agreement and pre-approved permissions, actions may include isolating affected endpoints or coordinating remediation.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Security Escalation & Coordination",
            description: "Communicate incident details, severity, recommended actions and next steps to designated customer contacts through defined escalation procedures.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Security Reporting & Recommendations",
            description: "Review monitoring activity, investigated incidents and security findings through agreed reporting to identify recurring issues and improvement opportunities.",
          },
        },
      ],
    },
    isRelatedTo: [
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
      {
        "@type": "Service",
        name: "XDR Solutions",
        url: "https://www.gs-it.ae/xdr-solutions-dubai",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/soc-as-a-service#faq",
    isPartOf: {
      "@id": "https://www.gs-it.ae/soc-as-a-service#webpage",
    },
  },
];

export const socAsAServiceJsonLd = () => cyberJsonLd(jsonLd, section(data, "sm-faq", "faq").items);

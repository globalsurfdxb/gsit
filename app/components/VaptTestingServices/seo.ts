import type { Metadata } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { businessRef } from "@/app/components/common/businessSchema";
import { section } from "@/app/components/CyberServices/section";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /vapt-testing-services: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "VAPT Testing Services in Dubai | GS IT",
  description: "Authorized VAPT testing in Dubai for networks, applications, APIs and infrastructure. Understand testing scope, security findings and remediation priorities.",
  ogTitle: "VAPT Testing Services in Dubai | GS IT",
  ogDescription: "Authorized VAPT testing in Dubai for networks, applications, APIs and infrastructure. Understand testing scope, security findings and remediation priorities.",
  image: "/assets/images/cybersecurity/security-pages/vapt-assessment-dashboard.webp",
  imageWidth: 1600,
  imageHeight: 900,
  imageAlt: "Security assessment dashboard with risk alerts beside a shield and magnifying glass",
  twitterTitle: "VAPT Testing Services in Dubai | GS IT",
  twitterDescription: "Authorized VAPT testing in Dubai for networks, applications, APIs and infrastructure. Understand testing scope, security findings and remediation priorities.",
};

export const vaptTestingServicesMetadata: Metadata = cyberMetadata(data.slug, seo);

// The handoff's JSON-LD. cyberJsonLd fills the FAQPage questions from the visible FAQ and points the URLs at this site;
// the business is the shared ProfessionalService block (businessRef).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.gs-it.ae/vapt-testing-services#webpage",
    url: "https://www.gs-it.ae/vapt-testing-services",
    name: "VAPT Testing Services in Dubai | GS IT",
    description: "Authorized VAPT testing in Dubai for networks, applications, APIs and infrastructure. Understand testing scope, security findings and remediation priorities.",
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
      url: "https://cdn.gs-it.ae/images/security-pages/vapt-assessment-dashboard.webp",
      width: 1600,
      height: 900,
    },
    breadcrumb: {
      "@id": "https://www.gs-it.ae/vapt-testing-services#breadcrumb",
    },
    about: {
      "@id": "https://www.gs-it.ae/vapt-testing-services#service",
    },
    mainEntity: {
      "@id": "https://www.gs-it.ae/vapt-testing-services#service",
    },
    publisher: businessRef,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/vapt-testing-services#breadcrumb",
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
        name: "VAPT Services",
        item: "https://www.gs-it.ae/vapt-testing-services",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.gs-it.ae/vapt-testing-services#service",
    name: "Vulnerability Assessment and Penetration Testing Services",
    serviceType: "Vulnerability Assessment and Penetration Testing Services",
    url: "https://www.gs-it.ae/vapt-testing-services",
    description: "GS IT helps businesses in Dubai define their VAPT requirements and explore suitable specialist providers for authorized security testing. Testing is delivered by a selected third-party provider under a separately agreed engagement.",
    image: {
      "@type": "ImageObject",
      url: "https://cdn.gs-it.ae/images/security-pages/vapt-assessment-dashboard.webp",
      width: 1600,
      height: 900,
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
      "@id": "https://www.gs-it.ae/vapt-testing-services#webpage",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "VAPT services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Network & Infrastructure Testing",
            description: "Assess agreed internal and external networks, servers, firewalls, routers and exposed network services for security weaknesses.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web Application Testing",
            description: "Test web applications for weaknesses involving authentication, access control, input validation and application security.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobile Application Testing",
            description: "Assess agreed Android and iOS applications and their supporting services for potential security weaknesses.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "API Penetration Testing",
            description: "Evaluate APIs for security issues involving access controls, authentication, data exposure and request handling.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cloud Penetration Testing",
            description: "Assess agreed cloud environments, configurations, access controls and exposed services for security risks.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Wireless Network Testing",
            description: "Evaluate business Wi-Fi networks, authentication methods, encryption and wireless configurations.",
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
        name: "XDR Solutions",
        url: "https://www.gs-it.ae/xdr-solutions-dubai",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/vapt-testing-services#faq",
    isPartOf: {
      "@id": "https://www.gs-it.ae/vapt-testing-services#webpage",
    },
  },
];

export const vaptTestingServicesJsonLd = () => cyberJsonLd(jsonLd, section(data, "vp-faq", "faq").items);

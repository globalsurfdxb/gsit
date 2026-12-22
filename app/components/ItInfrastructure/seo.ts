import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { faqHeaderData } from "./data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

import { BUSINESS_ID } from "@/app/components/common/businessSchema";
// Head tags and JSON-LD for /it-infrastructure, from the handoff's <head> (ai49 IT infrastructure handoff)
const PATH = "/it-infrastructure";
const TITLE = "IT Infrastructure Solutions & Services in Dubai | GS IT";
const DESCRIPTION =
  "GS IT delivers IT infrastructure services in Dubai, including cabling, networks, servers, storage and unified communications. Discuss your project today.";
const OG_TITLE = "Build Reliable IT Infrastructure with GS IT in Dubai";
const OG_DESCRIPTION = "Build an infrastructure ready for business growth with GS IT's network design, structured cabling, server deployment and communications solutions.";
// Share image (og:image / twitter:image): the page's mobile banner
const IMAGE = { url: `${SITE}/assets/images/it-infrastructure/it-infra-mob.jpeg`, width: 716, height: 716, type: "image/jpeg", alt: "Modern business office supported by integrated IT infrastructure" };

export const itInfrastructureMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: `${SITE}${PATH}`, title: OG_TITLE, description: OG_DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", site: "@gsituae", title: OG_TITLE, description: OG_DESCRIPTION, images: [{ url: IMAGE.url, alt: IMAGE.alt }] },
};

// The FAQPage questions are filled from the visible FAQ so the two always match
const blocks: Record<string, unknown>[] = 
[
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE}/it-infrastructure#webpage`,
    "url": `${SITE}/it-infrastructure`,
    "name": TITLE,
    "description": DESCRIPTION,
    "inLanguage": "en",
    "isPartOf": {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      "url": `${SITE}/`,
      "name": "GS IT",
      "publisher": {
        "@id": BUSINESS_ID
      }
    },
    "publisher": {
      "@id": BUSINESS_ID
    },
    "about": {
      "@id": `${SITE}/it-infrastructure#service`
    },
    "breadcrumb": {
      "@id": `${SITE}/it-infrastructure#breadcrumb`
    },
    "mainEntity": {
      "@id": `${SITE}/it-infrastructure#service`
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "@id": `${SITE}/it-infrastructure#primaryimage`,
      "url": IMAGE.url,
      "width": IMAGE.width,
      "height": IMAGE.height,
      "caption": "IT infrastructure for a modern business workspace"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE}/it-infrastructure#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${SITE}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "IT Infrastructure",
        "item": `${SITE}/it-infrastructure`
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE}/it-infrastructure#service`,
    "name": "IT Infrastructure Services",
    "serviceType": "Structured cabling, networking, servers, storage and unified communications",
    "description": "IT infrastructure services in Dubai from GS IT: structured cabling, switching, Wi-Fi, servers, storage and unified communications, designed, installed and supported across the UAE.",
    "url": `${SITE}/it-infrastructure`,
    "image": IMAGE.url,
    "mainEntityOfPage": {
      "@id": `${SITE}/it-infrastructure#webpage`
    },
    "provider": {
      "@id": BUSINESS_ID
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Dubai"
      },
      {
        "@type": "Country",
        "name": "United Arab Emirates"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "IT Infrastructure",
      "itemListElement": [
        {
          "@type": "OfferCatalog",
          "name": "Network & Connectivity",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Structured Cabling",
                "url": `${SITE}/structured-cabling-company`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Switching & Routing",
                "url": `${SITE}/switching-and-routing-solutions`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Business & Managed Wi-Fi",
                "url": `${SITE}/managed-wifi-solutions-dubai`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "SD-WAN & Branch Connectivity",
                "url": `${SITE}/sd-wan-branch-connectivity-dubai`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "IoT Solutions",
                "url": `${SITE}/iot-services`
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "Servers & Storage",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Server Solutions",
                "url": `${SITE}/server-and-storage`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "NAS & SAN Storage",
                "url": `${SITE}/nas-solutions`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Virtualization",
                "url": `${SITE}/virtualization`
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "Unified Communications",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "IP Telephony & PBX",
                "url": `${SITE}/ip-phone-solutions`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Cloud PBX",
                "url": `${SITE}/cloud-pbx-dubai`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Call & Contact Center Solutions",
                "url": `${SITE}/call-center-solutions`
              }
            }
          ]
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE}/it-infrastructure#faq`,
    "isPartOf": {
      "@id": `${SITE}/it-infrastructure#webpage`
    },
    "mainEntity": []
  }
];

export const itInfrastructureJsonLd = () =>
  JSON.stringify(
    blocks.map((b) =>
      b["@type"] === "FAQPage"
        ? { ...b, mainEntity: faqHeaderData.faqData.map((f) => ({ "@type": "Question", name: f.question.trim(), acceptedAnswer: { "@type": "Answer", text: f.answer.trim() } })) }
        : b,
    ), schemaFilter,
  ).replace(/</g, "\\u003c");

import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { faqHeaderData } from "./data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Head tags and JSON-LD for /it-infrastructure, from the handoff's <head> (ai49 IT infrastructure handoff)
const PATH = "/it-infrastructure";
const TITLE = "Best IT Solutions Company in Dubai for Growth & Efficiency | GS IT";
const DESCRIPTION =
  "IT infrastructure services in Dubai from GS IT: structured cabling, switching, Wi-Fi, servers, storage and unified communications, designed, installed and supported across the UAE.";
const OG_TITLE = "IT Infrastructure Services in Dubai | GS IT";
const OG_DESCRIPTION = "Cabling, networks, servers and communications designed, installed and supported by GS IT across the UAE.";
const IMAGE = { url: `${SITE}/assets/images/it-infrastructure/it-infrastructure-og.jpg`, width: 1200, height: 630, alt: "IT infrastructure services in Dubai by GS IT: cabling, networks, servers and communications" };

export const itInfrastructureMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: { type: "website", siteName: "GS IT", locale: "en_US", url: `${SITE}${PATH}`, title: OG_TITLE, description: OG_DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", site: "@gsituae", title: OG_TITLE, description: OG_DESCRIPTION, images: [{ url: IMAGE.url, alt: IMAGE.alt }] },
};

// The FAQPage questions are filled from the visible FAQ so the two always match
const blocks: Record<string, unknown>[] = 
[
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE}/#organization`,
    "name": "GS IT",
    "legalName": "Global Surf IT Infrastructure",
    "alternateName": "GS IT (Global Surf IT Infrastructure)",
    "slogan": "One Partner. Every Layer of Your IT.",
    "description": "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
    "url": `${SITE}/`,
    "logo": {
      "@type": "ImageObject",
      "url": `${SITE}/assets/images/logo.svg`,
      "width": 136,
      "height": 41
    },
    "image": `${SITE}/assets/images/logo.svg`,
    "telephone": "+971 4 578 6518",
    "email": "hello@gs-it.ae",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "901, SIT Tower, Dubai Silicon Oasis",
      "addressLocality": "Dubai",
      "addressRegion": "Dubai",
      "postalCode": "13653",
      "addressCountry": "AE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 25.117789,
      "longitude": 55.390675
    },
    "hasMap": "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "08:30",
        "closes": "17:30"
      }
    ],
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
    "sameAs": [
      "https://twitter.com/gsituae",
      "https://www.facebook.com/gsituae/",
      "https://www.linkedin.com/company/gsituae/",
      "https://www.instagram.com/gsituae/"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE}/it-infrastructure#webpage`,
    "url": `${SITE}/it-infrastructure`,
    "name": "Best IT Solutions Company in Dubai for Growth & Efficiency | GS IT",
    "description": "IT infrastructure services in Dubai from GS IT: structured cabling, switching, Wi-Fi, servers, storage and unified communications, designed, installed and supported across the UAE.",
    "inLanguage": "en",
    "isPartOf": {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      "url": `${SITE}/`,
      "name": "GS IT",
      "publisher": {
        "@id": `${SITE}/#organization`
      }
    },
    "publisher": {
      "@id": `${SITE}/#organization`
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
      "url": `${SITE}/assets/images/it-infrastructure/it-infrastructure-og.jpg`,
      "width": 1200,
      "height": 630,
      "caption": "IT infrastructure services in Dubai by GS IT: cabling, networks, servers and communications"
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
    "image": `${SITE}/assets/images/it-infrastructure/it-infrastructure-og.jpg`,
    "mainEntityOfPage": {
      "@id": `${SITE}/it-infrastructure#webpage`
    },
    "provider": {
      "@id": `${SITE}/#organization`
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

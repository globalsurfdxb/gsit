import type { Metadata, Viewport } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { section } from "@/app/components/CyberServices/section";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /secure-remote-access-dubai: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "Secure Remote Access (VPN & ZTNA) Dubai | GS IT",
  description: "GS IT sets up business VPN and zero trust network access (ZTNA) across the UAE, so staff reach only the apps they need, from checked devices.",
  ogTitle: "Secure Remote Access (VPN & ZTNA) Dubai | GS IT",
  ogDescription: "GS IT sets up business VPN and zero trust network access (ZTNA) across the UAE, so staff reach only the apps they need, from checked devices.",
  image: "/assets/images/secure-remote-access-dubai/secure-remote-access-dubai-og.jpg",
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: "Employee working on a laptop over a secure business VPN connection",
  twitterTitle: "Secure Remote Access (VPN & ZTNA) Dubai | GS IT",
  twitterDescription: "GS IT sets up business VPN and zero trust network access (ZTNA) across the UAE, so staff reach only the apps they need, from checked devices.",
};

const base = cyberMetadata(data.slug, seo);

// The shared head tags, with the handoff's robots, og:locale, og:image:type, twitter:site and theme-color
export const secureRemoteAccessMetadata: Metadata = {
  alternates: { canonical: canonicalUrl("/secure-remote-access-dubai") },
  ...base,
  robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
  openGraph: {
    ...base.openGraph,
    locale: "en_US",
    images: [{ url: `${SITE}${seo.image}`, type: "image/jpeg", width: seo.imageWidth, height: seo.imageHeight, alt: seo.imageAlt }],
  },
  twitter: { ...base.twitter, site: "@gsituae", images: [{ url: `${SITE}${seo.image}`, alt: seo.imageAlt }] },
};

export const secureRemoteAccessViewport: Viewport = { themeColor: "#114a9f" };

// The handoff's JSON-LD. cyberJsonLd fills the FAQPage questions from the visible FAQ and points the URLs at this site;
// the business is the shared ProfessionalService block (businessRef).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.gs-it.ae/secure-remote-access-dubai#webpage",
    url: "https://www.gs-it.ae/secure-remote-access-dubai",
    name: "Secure Remote Access (VPN & ZTNA) Dubai | GS IT",
    description: "GS IT sets up business VPN and zero trust network access (ZTNA) across the UAE, so staff reach only the apps they need, from checked devices.",
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      "@id": "https://www.gs-it.ae/#website",
      url: "https://www.gs-it.ae/",
      name: "GS IT",
      publisher: businessRef,
    },
    publisher: businessRef,
    about: {
      "@id": "https://www.gs-it.ae/secure-remote-access-dubai#service",
    },
    breadcrumb: {
      "@id": "https://www.gs-it.ae/secure-remote-access-dubai#breadcrumb",
    },
    mainEntity: {
      "@id": "https://www.gs-it.ae/secure-remote-access-dubai#service",
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      "@id": "https://www.gs-it.ae/secure-remote-access-dubai#primaryimage",
      url: "https://www.gs-it.ae/assets/images/secure-remote-access-dubai/secure-remote-access-dubai-og.jpg",
      width: 1200,
      height: 630,
      caption: "Employee working on a laptop over a secure business VPN connection",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/secure-remote-access-dubai#breadcrumb",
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
        name: "Secure Remote Access",
        item: "https://www.gs-it.ae/secure-remote-access-dubai",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.gs-it.ae/secure-remote-access-dubai#service",
    name: "Secure Remote Access Solutions",
    serviceType: "Secure Remote Access (VPN & ZTNA)",
    description: "GS IT helps businesses across the UAE give staff safe access from anywhere: a business VPN, zero trust network access (ZTNA), or both, with every device checked first.",
    url: "https://www.gs-it.ae/secure-remote-access-dubai",
    image: "https://www.gs-it.ae/assets/images/secure-remote-access-dubai/secure-remote-access-dubai-og.jpg",
    mainEntityOfPage: {
      "@id": "https://www.gs-it.ae/secure-remote-access-dubai#webpage",
    },
    provider: businessRef,
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    isRelatedTo: [
      {
        "@type": "Service",
        name: "Identity & Access Management",
        url: "https://www.gs-it.ae/identity-and-access-management-solutions",
      },
      {
        "@type": "Service",
        name: "Privileged Access Management",
        url: "https://www.gs-it.ae/privileged-access-management-dubai",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Secure Remote Access Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Remote Access VPN Design",
            description: "IPsec VPN on your FortiGate or Sophos firewall, sized for your user count and set with split tunneling.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SSL VPN to IPsec Migration",
            description: "FortiClient users move from SSL VPN tunnel mode to IPsec, with new profiles pushed to laptops in advance.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Zero Trust Network Access (ZTNA)",
            description: "Users reach only the named apps they’re allowed, after identity and device checks, instead of the whole network.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Device Posture Checks",
            description: "Laptops must show current updates, antivirus and disk encryption before a connection opens.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Clientless Browser Access",
            description: "Contractors open approved internal web apps from a browser, with no software to install on their laptop.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Site-to-Site & Branch VPN",
            description: "Encrypted tunnels link branches, warehouses and data centers, with failover across two internet links.",
          },
        },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/secure-remote-access-dubai#faq",
    isPartOf: {
      "@id": "https://www.gs-it.ae/secure-remote-access-dubai#webpage",
    },
  },
];

export const secureRemoteAccessJsonLd = () => cyberJsonLd(jsonLd, section(data, "ia-faq", "faq").items);

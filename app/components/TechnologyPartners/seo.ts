import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { footerData } from "@/public/data/data";
import { partners, technologyPartnersPage as page } from "./data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const url = `${SITE}/${page.slug}`;

// Head tags from the handoff's <head>
export const technologyPartnersMetadata: Metadata = {
  title: page.seo.title,
  description: page.seo.description,
  robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
  alternates: { canonical: canonicalUrl(url) },
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: "GS IT - IT Solutions Company Dubai",
    url,
    title: page.seo.title,
    description: page.seo.description,
    images: [{ url: `${SITE}${page.seo.image}`, width: 1200, height: 630, type: "image/jpeg", alt: page.seo.imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: page.seo.title,
    description: page.seo.description,
    images: [{ url: `${SITE}${page.seo.image}`, alt: page.seo.imageAlt }],
  },
};

// Organization, CollectionPage (breadcrumb + list of partners) and FAQPage, built from the page data
// so the structured data always matches what is shown. Partners without a page here are listed without a URL.
export const technologyPartnersJsonLd = () => {
  const org = `${SITE}/#organization`;
  const graph = [
    {
      "@type": "Organization",
      "@id": org,
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      url: `${SITE}/`,
      logo: `${SITE}/assets/images/logo.svg`,
      email: footerData.contact.email,
      telephone: footerData.contact.phone.replace(/\s/g, ""),
      address: { "@type": "PostalAddress", streetAddress: "SIT Tower, Dubai Silicon Oasis", postOfficeBoxNumber: "13653", addressLocality: "Dubai", addressCountry: "AE" },
    },
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: page.seo.title,
      description: page.seo.description,
      about: { "@id": org },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Technology Partners", item: url },
        ],
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: partners.length,
        itemListElement: partners.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, ...(p.href ? { url: `${SITE}${p.href}` } : {}) })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: page.faq.items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, schemaFilter).replace(/</g, "\\u003c");
};

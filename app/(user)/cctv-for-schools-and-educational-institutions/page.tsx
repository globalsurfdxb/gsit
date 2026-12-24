import type { Metadata } from "next";
import Index from "@/app/components/CctvEnvironment/Index";
import { envMetadata } from "@/app/components/CctvEnvironment/seo";
import { data } from "@/app/components/CctvEnvironment/data/cctv-for-schools-and-educational-institutions";
import { SITE, CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

// This page's own metadata and JSON-LD (SEO handoff). The shared envMetadata / envJsonLd stay as they are for the
// other CCTV environment pages; envMetadata is only the base here (title, description, canonical, robots).

const { seo, service } = data;

// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(data.slug);
const OG_TITLE = "School CCTV for Safer Educational Campuses in Dubai | GS IT";
const OG_DESCRIPTION = "Protect students, staff and school facilities with carefully planned CCTV coverage, secure footage access and ongoing technical support.";
// Share and schema image: this page has no separate mobile banner (desktop and mobile both use the hero .webp), so the
// handoff sets the same photo as a JPG directly (seo.image, 960 × 430, read from the file) instead of bannerShareImage.
const IMAGE = `${SITE}${seo.image}`;

export const metadata: Metadata = {
  ...envMetadata(data),
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_AE",
    url: URL,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    // The handoff's tag list has no og:image:secure_url, so none is set
    images: [{ url: IMAGE, type: "image/jpeg", width: seo.imageWidth, height: seo.imageHeight, alt: seo.imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@gsituae",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [{ url: IMAGE, alt: seo.imageAlt }],
  },
};

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. The handoff's WebPage names its WebSite inline (no #website @id), so this page has no WebSite block.
// The FAQPage questions follow the visible FAQ. BreadcrumbList is kept and hidden site-wide by schemaFilter.
const jsonLd = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: seo.title,
      description: seo.description,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: "GS IT", url: `${CANONICAL_SITE}/` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", url: IMAGE, width: seo.imageWidth, height: seo.imageHeight },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "CCTV Solutions", item: `${CANONICAL_SITE}/cctv-solutions` },
        { "@type": "ListItem", position: 3, name: seo.crumb, item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: service.name,
      serviceType: service.serviceType,
      description: service.description,
      url: URL,
      image: IMAGE,
      provider: businessRef,
      areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      ...(service.audience && { audience: { "@type": service.audience.type, name: service.audience.name } }),
      isRelatedTo: service.related.map((r) => ({ "@type": "Service", name: r.name, url: canonicalUrl(r.url) })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${seo.crumb} services`,
        itemListElement: service.offers.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", "@id": `${URL}#faq` },
  ],
  data.faq.faqData,
);

const page = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }}
    />
    <Index data={data} />
  </>
);

export default page;

import type { Metadata } from "next";
import Index from "@/app/components/CctvEnvironment/Index";
import { envMetadata } from "@/app/components/CctvEnvironment/seo";
import { data } from "@/app/components/CctvEnvironment/data/warehouse-cctv-surveillance-system";
import { SITE, CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

// This page's own metadata and JSON-LD (SEO handoff). The shared envMetadata / envJsonLd stay as they are for the
// other CCTV environment pages; envMetadata is only the base here (title, description, canonical, robots).

// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(data.slug);
const OG_TITLE = "Warehouse CCTV for Gates, Yards & Loading Bays | GS IT";
const OG_DESCRIPTION = "GS IT plans and installs warehouse CCTV in Dubai, providing tailored camera coverage for loading bays, racking aisles, gates and outdoor areas.";
// Schema image: the page's mobile banner (920 × 765, read from the file)
const IMAGE = `${SITE}/assets/images/cctv-warehouse/warehouse-cctv-systems-dubai-mob-banner.jpeg`;

// Share image: follows the banner by itself (mobile banner, its real size and type).
// Its alt is the handoff's share alt (seo.imageAlt), which differs from the banner's own alt text.
export async function generateMetadata(): Promise<Metadata> {
  const base = envMetadata(data);
  const banner = await bannerShareImage(data.banner);
  const shareImage = banner && { ...banner, alt: data.seo.imageAlt };
  return {
    ...base,
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. The handoff's WebPage has no isPartOf (#website), so this page has no WebSite block.
// The FAQPage questions follow the visible FAQ. BreadcrumbList is kept and hidden site-wide by schemaFilter.
const { seo, service } = data;
const jsonLd = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: seo.title,
      description: seo.description,
      inLanguage: "en-US",
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", url: IMAGE, width: 920, height: 765 },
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
      mainEntityOfPage: { "@id": `${URL}#webpage` },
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

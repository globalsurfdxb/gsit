import type { Metadata } from "next";
import CableRearrangement from "@/app/components/Cabling/CableRearrangement";
import { heroData, faqs } from "@/app/components/Cabling/CableRearrangement/data";
import { CANONICAL_SITE as LIVE, canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const SLUG = "cable-rearrangement-issue-fixing-and-maintenance";
const PAGE_URL = canonicalUrl(`/${SLUG}`); // og:url and schema addresses on the live domain, same as the canonical
const TITLE = "Cable Rearrangement, Repair & Maintenance in Dubai | GS IT";
const DESCRIPTION =
  "Cable rearrangement, repair and maintenance in Dubai. GS IT traces, tests, relabels and fixes copper and fiber cabling, whoever installed it. Get a quote!";
const OG_TITLE = "Cable Rearrangement, Repair and Maintenance in Dubai | GS IT";
const OG_DESCRIPTION =
  "Untidy racks organized, faulty copper and fiber links fixed, and port records you can trust. GS IT works on cabling installed by anyone, while your office keeps working.";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(heroData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: PAGE_URL,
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

// Schema from the SEO handoff: FAQPage (answers from the visible FAQ) and BreadcrumbList (hidden site-wide).
const jsonLd =
  withVisibleFaq(
    [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        url: PAGE_URL,
        mainEntity: [], // filled from the visible FAQ
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${LIVE}/` },
          { "@type": "ListItem", position: 2, name: "Structured Cabling", item: `${LIVE}/structured-cabling-company` },
          { "@type": "ListItem", position: 3, name: "Cable Rearrangement, Repair and Maintenance in Dubai", item: PAGE_URL },
        ],
      },
    ],
    faqs,
  );

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
      <CableRearrangement />
    </>
  );
}

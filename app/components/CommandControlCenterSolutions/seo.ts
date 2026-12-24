import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { businessRef } from "@/app/components/common/businessSchema";
import { faqQuestions } from "@/app/components/common/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { data, faqItems } from "./data";

// Head tags and JSON-LD for /command-and-control-center-solutions, from the approved page design
// (AGENTS.md "SEO files: one per page"). Visible page content, including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/command-and-control-center-solutions";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Command and Control Center Solutions Dubai | GS IT";
const DESCRIPTION =
  "Command and control center solutions in Dubai from GS IT: video walls, operator consoles and control systems, designed, installed and supported by one partner.";
const SHARE_TITLE = "Command and Control Center Solutions in Dubai | GS IT";
const SHARE_DESCRIPTION =
  "GS IT designs, builds and supports command and control centers in Dubai and the UAE: video walls, operator consoles, control systems and the network behind them.";

// Share image: the mobile banner (a crop of the hero photo), with its real size and type and the banner alt.
// The design points og:image at the desktop banner; the site's rule is the page's mobile banner.
export async function commandControlCenterMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(data.bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      url: URL,
      title: SHARE_TITLE,
      description: SHARE_DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: SHARE_TITLE,
      description: SHARE_DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// The design's Service and FAQPage blocks. The design's inline provider (name, address, phone) is replaced by a
// reference to the ProfessionalService block the shared layout prints on every page (common/BusinessJsonLd.tsx).
// The FAQPage questions and answers come from the visible FAQ.
export async function commandControlCenterJsonLd() {
  const image = await bannerShareImage(data.bannerData);
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Command and Control Center Solutions",
      serviceType: "Command and control center design, installation and support",
      url: URL,
      image: image?.url,
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqItems),
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}

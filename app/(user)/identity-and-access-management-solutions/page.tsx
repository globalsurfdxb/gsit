import type { Metadata, Viewport } from "next";
import Index from "@/app/components/CyberServices/Index";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { CyberPageData } from "@/app/components/CyberServices/types";
import json from "@/app/components/CyberServices/data/identity-and-access-management-solutions.json";

// fillPortfolio fills the {phone} / {phone_href} tokens in the JSON
const data = fillPortfolio(json) as unknown as CyberPageData;
const base = cyberMetadata(data);
const s = data.seo;

// The shared head tags, with the handoff's robots, og:locale, og:image:type, twitter:site and theme-color
export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/identity-and-access-management-solutions") },
  ...base,
  robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
  openGraph: {
    ...base.openGraph,
    locale: "en_US",
    images: [{ url: `${SITE}${s.image}`, type: "image/jpeg", width: s.imageWidth, height: s.imageHeight, alt: s.imageAlt }],
  },
  twitter: { ...base.twitter, site: "@gsituae", images: [{ url: `${SITE}${s.image}`, alt: s.imageAlt }] },
};

export const viewport: Viewport = { themeColor: "#114a9f" };

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: cyberJsonLd(data) }} />
    <Index data={data} />
  </>
);

export default page;

import type { Metadata } from "next";
import Index from "../../components/ItServices/Index";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerData } from "@/app/components/ItServices/data";
import { portfolioData } from "@/app/components/common/data";

const URL = `${SITE}/it-services-dubai`;
const OG_TITLE = "Complete IT Services for Dubai Businesses | GS IT";
// Years come from the shared counter (14+ in 2026), so the text stays current
const OG_DESCRIPTION = `One accountable team for IT support, maintenance, monitoring and office IT projects in Dubai, backed by written SLAs and ${portfolioData.years}+ years in the UAE.`;

// Share image: the mobile banner
const shareImage = {
  url: `${SITE}${bannerData.mobbanner}`,
  type: "image/jpeg",
  width: 716,
  height: 498,
  alt: "IT team working at computers in a bright open-plan office",
};

export const metadata: Metadata = {
  title: "IT Services in Dubai | Business IT Services | GS IT",
  description:
    "GS IT provides professional IT services in Dubai, helping businesses improve operational efficiency, minimize downtime and maintain reliable IT infrastructure.",
  alternates: { canonical: canonicalUrl("/it-services-dubai") },
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_US",
    url: URL,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    site: "@gsituae",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [shareImage],
  },
};

const page = async () => {
    return <Index />;
};

export default page;

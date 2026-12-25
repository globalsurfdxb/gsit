import type { Metadata } from "next";
import Index from "@/app/components/Cabling/DataCenterCabling/index";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { dataCenterAssets, dataCenterCablingData } from "@/app/components/Cabling/DataCenterCabling/data";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";

// Share image: the mobile banner
const shareImage = {
  url: `${SITE}${dataCenterAssets.heroMobile}`,
  type: "image/jpeg",
  width: 920,
  height: 765,
  alt: "Engineer plugging patch cords into a network switch in a rack",
};

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/data-center-cabling") },
  openGraph: { type: "website", siteName: "GS IT", url: `${SITE}/data-center-cabling`, images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/data-center-cabling", dataCenterCablingData.faq.faqData) }} />
      <Index />
    </>
  );
}

import type { Metadata } from "next";
import FiberOpticSplicing from "@/app/components/Cabling/FiberOpticSplicing";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { fiberSplicingAssets, faqs } from "@/app/components/Cabling/FiberOpticSplicing/data";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";

// Share image: the mobile banner
const shareImage = {
  url: `${SITE}${fiberSplicingAssets.heroMobile}`,
  type: "image/jpeg",
  width: 920,
  height: 765,
  alt: "Fiber cleaver holding a stripped optical fiber, with a yellow fiber cable on a steel bench",
};

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/optic-fiber-splicing") },
  openGraph: { type: "website", siteName: "GS IT", url: `${SITE}/optic-fiber-splicing`, images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/optic-fiber-splicing", faqs) }} />
      <FiberOpticSplicing />
    </>
  );
}

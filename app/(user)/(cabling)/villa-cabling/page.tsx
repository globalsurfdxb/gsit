import type { Metadata } from "next";
import VillaCabling from "@/app/components/Cabling/VillaCabling";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { villaCablingData } from "@/app/components/Cabling/VillaCabling/data";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/villa-cabling") },
};

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/villa-cabling", villaCablingData.faq.faqData) }} />
      <VillaCabling />
    </>
  );
}

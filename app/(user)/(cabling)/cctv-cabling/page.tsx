import type { Metadata } from "next";
import CCTVCabling from "@/app/components/Cabling/CCTVCabling";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { cctvCablingData } from "@/app/components/Cabling/CCTVCabling/data";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/cctv-cabling") },
};

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/cctv-cabling", cctvCablingData.faq.faqData) }} />
      <CCTVCabling />
    </>
  );
}

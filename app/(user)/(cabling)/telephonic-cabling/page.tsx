import type { Metadata } from "next";
import TelephoneCabling from "@/app/components/Cabling/TelephoneCabling";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { telephoneCablingData } from "@/app/components/Cabling/TelephoneCabling/data";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/telephonic-cabling") },
};

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/telephonic-cabling", telephoneCablingData.faq.faqData) }} />
      <TelephoneCabling />
    </>
  );
}

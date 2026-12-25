import type { Metadata } from "next";
import Index from "@/app/components/Cabling/WarehouseCabling/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { warehouseCablingData } from "@/app/components/Cabling/WarehouseCabling/data";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/warehouse-cabling") },
};

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/warehouse-cabling", warehouseCablingData.faq.faqData) }} />
      <Index />
    </>
  );
}

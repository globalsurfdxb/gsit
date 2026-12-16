import type { Metadata } from "next";
import Index from "@/app/components/SennheiserPartnerDubai/Index";
import { seo, pageData } from "@/app/components/SennheiserPartnerDubai/data";
import { brandPartnerMetadata, brandPartnerJsonLd } from "@/app/components/common/BrandPartner/seo";

export const metadata: Metadata = brandPartnerMetadata(seo);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: brandPartnerJsonLd(seo, pageData.faqHeaderData.faqData) }} />
    <Index />
  </>
);

export default page;

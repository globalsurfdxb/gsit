import type { Metadata } from "next";
import Index from "@/app/components/AcronisAdvancedEmailSecurity/Index";
import { bannerData, faqHeaderData } from "@/app/components/AcronisAdvancedEmailSecurity/data";
import { acronisJsonLd } from "@/app/components/common/acronics/shared";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/acronis-advanced-email-security") },
};

// Breadcrumb (Technology Partners › Acronis › product) and FAQ structured data
const jsonLd = acronisJsonLd(faqHeaderData.faqData, { name: bannerData.crumbs!.at(-1)!.label, slug: "acronis-advanced-email-security" });

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <Index />
    </>
);

export default page;

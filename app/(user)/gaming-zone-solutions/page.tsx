import type { Metadata } from "next";
import Index from "../../components/GamingZoneSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/GamingZoneSolutions/data";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/gaming-zone-solutions") },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/gaming-zone-solutions", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

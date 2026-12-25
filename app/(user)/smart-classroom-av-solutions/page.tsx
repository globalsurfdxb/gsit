import type { Metadata } from "next";
import Index from "../../components/SmartClassroomSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import rawData from "@/app/components/SmartClassroomSolutions/data.json";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/smart-classroom-av-solutions") },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/smart-classroom-av-solutions", fillPortfolio(rawData.faqHeaderData.faqData)) }} />
            <Index />
        </>
    );
};

export default page;

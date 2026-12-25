import type { Metadata } from "next";
import Index from "@/app/components/ExperienceCentreAv/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import rawData from "@/app/components/ExperienceCentreAv/data.json";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/experience-centre-av-solutions") },
    title: "Experience Centre AV Solutions in Dubai | GS IT",
    description:
        "Experience centre AV solutions in Dubai. GS IT designs, programs and supports showroom and experience centre AV, with the cabling, network and security behind it.",
};

const page = () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/experience-centre-av-solutions", fillPortfolio(rawData.faqHeaderData.faqData)) }} />
            <Index />
        </>
    );
};

export default page;

import type { Metadata } from "next";
import Index from "@/app/components/BallroomAvSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import rawData from "@/app/components/BallroomAvSolutions/data.json";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/ballroom-av-solutions") },
    title: "Ballroom AV Solutions in Dubai | GS IT",
    description:
        "Ballroom AV solutions in Dubai from GS IT: LED screens, projection, zoned speech-first audio and room combining for galas, banquets and formal events.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/ballroom-av-solutions", fillPortfolio(rawData.faqHeaderData.faqData)) }} />
            <Index />
        </>
    );
};

export default page;

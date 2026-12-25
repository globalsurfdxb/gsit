import type { Metadata } from "next";
import Index from "@/app/components/TownhallSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import rawData from "@/app/components/TownhallSolutions/data.json";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/townhall-av-solutions") },
    title: "Corporate Townhall AV Solutions Dubai",
    description:
        "Corporate townhall AV solutions in Dubai from GS IT. We design, install and support townhall audio, displays, cameras and streaming so every office hears and sees leadership clearly.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/townhall-av-solutions", fillPortfolio(rawData.faqHeaderData.faqData)) }} />
            <Index />
        </>
    );
};

export default page;

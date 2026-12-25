import type { Metadata } from "next";
import Index from "../../components/YealinkAccessories/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/YealinkAccessories/data";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/yealink-accessories") },
    title: "Yealink Accessories Dubai | Microphones, Expansion Modules, Dongles | GS IT",
    description:
        "Popular Yealink accessories in Dubai: VCM35 and VCM36-W microphones, VCH51 Pro, EXP50 and EXP43 expansion modules, BT41 and WF50 dongles, RT30 DECT repeater and more. Supplied by GS IT.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/yealink-accessories", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

import type { Metadata } from "next";
import Index from "../../components/YealinkHeadsets/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/YealinkHeadsets/data";

export const metadata: Metadata = {
    title: "Yealink Headsets and Speakerphones Dubai | Bluetooth, DECT, USB | GS IT",
    description:
        "Yealink headsets and speakerphones in Dubai: Bluetooth and DECT wireless headsets, USB and desk phone wired headsets, and SP96, SP92, CP900 and CP700 speakerphones. Supplied and supported by GS IT.",
    alternates: { canonical: canonicalUrl("/yealink-headsets-and-speakerphones") },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/yealink-headsets-and-speakerphones", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

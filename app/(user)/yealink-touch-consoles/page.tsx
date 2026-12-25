import type { Metadata } from "next";
import Index from "../../components/YealinkTouchConsoles/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/YealinkTouchConsoles/data";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/yealink-touch-consoles") },
    title: "Yealink Touch Consoles and Room Control Dubai | CTP25, MTouch Plus, CT300 | GS IT",
    description:
        "Yealink touch consoles and room controllers in Dubai: CTP25, MTouch Plus, MTouch Plus-EXT, MTouch Plus-MB, CT200 and CT300. Supplied, installed and programmed by GS IT.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/yealink-touch-consoles", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

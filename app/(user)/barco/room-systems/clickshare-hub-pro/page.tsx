import type { Metadata } from "next";
import Index from "../../../../components/BarcoProduct/Index";
import { hubProData } from "../../../../components/BarcoProduct/products/hubPro";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/barco/room-systems/clickshare-hub-pro") },
    title: "Barco ClickShare Hub Pro | Teams Room System - GS IT",
    description:
        "Barco ClickShare Hub Pro: premium Microsoft Teams Rooms system for medium meeting rooms, with dual display and two 5th-gen ClickShare Buttons. Book a demo with GS IT.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/barco/room-systems/clickshare-hub-pro", hubProData.faqHeaderData.faqData) }} />
            <Index data={hubProData} />
        </>
    );
};

export default page;

import type { Metadata } from "next";
import Index from "../../components/BarcoClickShareHub/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/BarcoClickShareHub/data";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/barco-clickshare-hub") },
    title: "Barco ClickShare Hub Room System - GS IT",
    description:
        "Barco ClickShare Hub: modular Microsoft Teams Rooms system with wireless 4K sharing. Compare Hub Core and Hub Pro and book an on-site demo with GS IT.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/barco-clickshare-hub", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

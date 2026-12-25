import type { Metadata } from "next";
import Index from "../../components/YealinkPartnerDubai/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/YealinkPartnerDubai/data";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/yealink-partner-dubai") },
    title: "Yealink Partner Dubai | Authorized Yealink Reseller | GS IT",
    description:
        "GS IT is a Yealink Gold Video Conferencing Partner that supplies and installs Yealink video conferencing, room devices, headsets and IP phones across the UAE. Book an on-site demo.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/yealink-partner-dubai", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

import type { Metadata } from "next";
import Index from "../../components/YealinkIpPhones/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/YealinkIpPhones/data";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/yealink-ip-phones") },
    title: "Yealink IP Phones Dubai | T8, T7 Series and DECT Phones | GS IT",
    description:
        "New Yealink IP phones in Dubai: SIP-T88V Pro, T88W Pro, T87W, T85W, T7 series, T31W, W79P Pro and W59R Pro DECT. Supplied, configured and supported by GS IT.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/yealink-ip-phones", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

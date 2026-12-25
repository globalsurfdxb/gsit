import type { Metadata } from "next";
import Index from "../../components/YealinkWirelessPresentation/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/YealinkWirelessPresentation/data";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/yealink-wireless-presentation-system") },
    title: "Yealink Wireless Presentation System Dubai | RoomCast E2, WPP30, PA20 | GS IT",
    description:
        "Yealink wireless presentation in Dubai: RoomCast E2, WPP30 and PA20 presentation pods and the MB-Remote. Share up to four screens in 4K. Supplied and installed by GS IT.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/yealink-wireless-presentation-system", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

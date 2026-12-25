import type { Metadata } from "next";
import Index from "../../components/LogitechMeetingRoomDevices/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/LogitechMeetingRoomDevices/data";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/logitech-partner-dubai") },
    title: "Logitech Partner Dubai | Logitech Meeting Room Devices | GS IT",
    description:
        "GS IT is a Logitech Partner in Dubai. We supply, install and configure Logitech meeting room devices for businesses across the UAE.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/logitech-partner-dubai", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

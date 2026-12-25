import type { Metadata } from "next";
import Index from "../../components/YealinkRoomScheduling/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/YealinkRoomScheduling/data";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/yealink-room-scheduling") },
    title: "Yealink Room Scheduling Dubai | RoomPanel E2, RoomSensor | GS IT",
    description:
        "Yealink room booking panels and sensors in Dubai: RoomPanel E2, RoomPanel Plus E2, RoomSensor and RoomSensor Pro for Teams, Zoom and other booking platforms. Supplied and installed by GS IT.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/yealink-room-scheduling", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

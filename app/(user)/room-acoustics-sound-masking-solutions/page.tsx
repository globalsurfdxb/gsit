import type { Metadata } from "next";
import Index from "@/app/components/RoomAcousticsSoundMasking/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import rawData from "@/app/components/RoomAcousticsSoundMasking/data.json";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/room-acoustics-sound-masking-solutions") },
    title: "Room Acoustics & Sound Masking Solutions in Dubai | GS IT",
    description:
        "Room acoustic treatment and sound masking solutions in Dubai. GS IT designs quieter offices, meeting rooms and open workspaces with better speech privacy.",
};

const page = () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/room-acoustics-sound-masking-solutions", fillPortfolio(rawData.faqHeaderData.faqData)) }} />
            <Index />
        </>
    );
};

export default page;

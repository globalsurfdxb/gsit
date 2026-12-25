import type { Metadata } from "next";
import Index from "../../components/YealinkVideoConferencing/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/YealinkVideoConferencing/data";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/yealink-video-conferencing-systems") },
    title: "Yealink Video Conferencing Solutions in Dubai | GS IT",
    description:
        "Yealink video conferencing in Dubai: MeetingBars, Teams Rooms and Zoom Rooms kits, USB cameras and displays. Supplied, installed and supported by GS IT, a Yealink Gold partner.",
     
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/yealink-video-conferencing-systems", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

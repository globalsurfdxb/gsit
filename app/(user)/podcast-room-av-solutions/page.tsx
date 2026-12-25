import type { Metadata } from "next";
import Index from "../../components/PodcastRoomSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/PodcastRoomSolutions/data";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/podcast-room-av-solutions") },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/podcast-room-av-solutions", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

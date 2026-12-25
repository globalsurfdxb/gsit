import type { Metadata } from "next";
import Index from "@/app/components/AuditoriumAvSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import rawData from "@/app/components/AuditoriumAvSolutions/data.json";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/auditorium-solutions") },
    title: "Auditorium AV Solutions in Dubai | GS IT",
    description:
        "Auditorium AV solutions in Dubai from GS IT. Sound, displays, cameras, streaming and stage control sized to your seating, so every seat hears and sees clearly.",
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/auditorium-solutions", fillPortfolio(rawData.faqHeaderData.faqData)) }} />
            <Index />
        </>
    );
};

export default page;

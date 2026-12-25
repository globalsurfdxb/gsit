import type { Metadata } from "next";
import Index from "@/app/components/HomeCinemaSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import rawData from "@/app/components/HomeCinemaSolutions/data.json";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/home-cinema-solution") },
    title: "Home Cinema Solutions in Dubai | GS IT",
    description:
        "Home cinema solutions in Dubai. GS IT designs, installs and calibrates 4K/8K visuals, Dolby Atmos audio, smart control and acoustic treatment for private cinemas.",
};

const page = () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/home-cinema-solution", fillPortfolio(rawData.faqHeaderData.faqData)) }} />
            <Index />
        </>
    );
};

export default page;

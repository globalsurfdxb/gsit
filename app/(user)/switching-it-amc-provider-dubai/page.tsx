import type { Metadata } from "next";
import Index from "../../components/SwichingHandover/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/SwichingHandover/data";

export const metadata: Metadata = {
    title: "How to Switch IT AMC Providers in Dubai | GS IT",
    description:
        "Unhappy with your current IT support? Switch your IT AMC provider in Dubai with zero downtime, full documentation recovery, and a dedicated onboarding engineer from GS IT.",
    alternates: { canonical: canonicalUrl("/switching-it-amc-provider-dubai") },
    openGraph: {
        title: "Switch IT AMC Providers in Dubai | Seamless Handover | GS IT",
        description:
            "Unhappy with your current IT support? Switch your IT AMC provider in Dubai with zero downtime, full documentation recovery, and a dedicated onboarding engineer from GS IT.",
        url: "",
        type: "website",
    },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/switching-it-amc-provider-dubai", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

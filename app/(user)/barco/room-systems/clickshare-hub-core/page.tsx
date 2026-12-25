import type { Metadata } from "next";
import Index from "../../../../components/BarcoProduct/Index";
import { hubCoreData } from "../../../../components/BarcoProduct/products/hubCore";
import { canonicalUrl, SITE } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";

const TITLE = "Barco ClickShare Hub Core | Teams Room System - GS IT";
const DESCRIPTION =
    "Barco ClickShare Hub Core: modular Microsoft Teams Rooms system for small meeting rooms, with one 5th-gen ClickShare Button. See specs and book a demo with GS IT.";
// Share image: the page's mobile banner
const OG_IMAGE = `${SITE}/assets/images/barco/barco_hub_core_mob.jpeg`;

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/barco/room-systems/clickshare-hub-core") },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: "website",
        url: canonicalUrl("/barco/room-systems/clickshare-hub-core"),
        images: [
            {
                url: OG_IMAGE,
                secureUrl: OG_IMAGE,
                type: "image/jpeg",
                width: 920,
                height: 765,
                alt: "Meeting room with a ClickShare Hub Core on the shelf under the display and a ClickShare button connected to a laptop",
            },
        ],
    },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/barco/room-systems/clickshare-hub-core", hubCoreData.faqHeaderData.faqData) }} />
            <Index data={hubCoreData} />
        </>
    );
};

export default page;

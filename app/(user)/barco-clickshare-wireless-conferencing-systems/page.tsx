import type { Metadata } from "next";
import Index from "../../components/BarcoClickShareConference/Index";
import { canonicalUrl, SITE } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/BarcoClickShareConference/data";

const TITLE = "Barco ClickShare wireless conferencing system in Dubai - GS IT";
const DESCRIPTION =
    "Barco ClickShare Conference: run hybrid meetings from your laptop on the room camera and audio. Compare CX-20, CX-30 and CX-50 and book a demo with GS IT.";
// Share image: the page's mobile banner
const OG_IMAGE = `${SITE}/assets/images/barco/mob-banner.jpeg`;

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/barco-clickshare-wireless-conferencing-systems") },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: "website",
        url: canonicalUrl("/barco-clickshare-wireless-conferencing-systems"),
        images: [
            {
                url: OG_IMAGE,
                secureUrl: OG_IMAGE,
                type: "image/jpeg",
                width: 920,
                height: 765,
                alt: "Team in a meeting room sharing a laptop screen to the room display with a Barco ClickShare button",
            },
        ],
    },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/barco-clickshare-wireless-conferencing-systems", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

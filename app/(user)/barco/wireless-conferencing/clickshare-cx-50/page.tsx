import type { Metadata } from "next";
import Index from "../../../../components/BarcoProduct/Index";
import { cx50Data } from "../../../../components/BarcoProduct/products/cx50";
import { canonicalUrl, SITE } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";

const TITLE = "Barco ClickShare CX-50 Wireless Conferencing System in Dubai - GS IT";
const DESCRIPTION =
    "Barco ClickShare CX-50 Gen 2: wireless conferencing for boardrooms with dual screen, wired room dock and room-system switching. Book a demo with GS IT.";
// Share image: the page's mobile banner
const OG_IMAGE = `${SITE}/assets/images/barco/cx-50-mob-banner.jpeg`;

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/barco/wireless-conferencing/clickshare-cx-50") },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: "website",
        url: canonicalUrl("/barco/wireless-conferencing/clickshare-cx-50"),
        images: [
            {
                url: OG_IMAGE,
                secureUrl: OG_IMAGE,
                type: "image/jpeg",
                width: 920,
                height: 765,
                alt: "Hand pressing a ClickShare button connected to a laptop during a video meeting",
            },
        ],
    },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/barco/wireless-conferencing/clickshare-cx-50", cx50Data.faqHeaderData.faqData) }} />
            <Index data={cx50Data} />
        </>
    );
};

export default page;

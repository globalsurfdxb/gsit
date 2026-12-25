import type { Metadata } from "next";
import Index from "../../../../components/BarcoProduct/Index";
import { cx30Data } from "../../../../components/BarcoProduct/products/cx30";
import { canonicalUrl, SITE } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";

const TITLE = "Barco ClickShare CX-30 Wireless Conferencing System Dubai - GS IT";
const DESCRIPTION =
    "Barco ClickShare CX-30: wireless conferencing for medium meeting rooms with two Buttons, two sources and interactivity. Book a demo with GS IT.";
// Share image: the page's mobile banner
const OG_IMAGE = `${SITE}/assets/images/barco/cx-30-mob-banner.jpeg`;

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/barco/wireless-conferencing/clickshare-cx-30") },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: "website",
        url: canonicalUrl("/barco/wireless-conferencing/clickshare-cx-30"),
        images: [
            {
                url: OG_IMAGE,
                secureUrl: OG_IMAGE,
                type: "image/jpeg",
                width: 920,
                height: 764,
                alt: "Hybrid meeting with a ClickShare CX-30 base unit under the display and a ClickShare button connected to a laptop",
            },
        ],
    },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/barco/wireless-conferencing/clickshare-cx-30", cx30Data.faqHeaderData.faqData) }} />
            <Index data={cx30Data} />
        </>
    );
};

export default page;

import type { Metadata } from "next";
import Index from "../../../../components/BarcoProduct/Index";
import { cx20Data } from "../../../../components/BarcoProduct/products/cx20";
import { canonicalUrl, SITE } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";

const TITLE = "Barco ClickShare CX-20 | Wireless Conferencing System CX-20 - GS IT";
const DESCRIPTION =
    "Barco ClickShare CX-20: one-click wireless conferencing for small meeting rooms. See specs, compare with CX-30 and CX-50, and book a demo with GS IT.";
// Share image: the page's mobile banner
const OG_IMAGE = `${SITE}/assets/images/barco/cx-20-mob-banner.jpeg`;

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/barco/wireless-conferencing/clickshare-cx-20") },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: "website",
        url: canonicalUrl("/barco/wireless-conferencing/clickshare-cx-20"),
        images: [
            {
                url: OG_IMAGE,
                secureUrl: OG_IMAGE,
                type: "image/jpeg",
                width: 920,
                height: 764,
                alt: "Small meeting room with a ClickShare CX-20 base unit under the display and a ClickShare button connected to a laptop",
            },
        ],
    },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/barco/wireless-conferencing/clickshare-cx-20", cx20Data.faqHeaderData.faqData) }} />
            <Index data={cx20Data} />
        </>
    );
};

export default page;

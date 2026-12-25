import type { Metadata } from "next";
import Index from "../../../../components/BarcoProduct/Index";
import { c5Data } from "../../../../components/BarcoProduct/products/c5";
import { canonicalUrl, SITE } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";

const TITLE = "Barco ClickShare C-5 Wireless Presentation System in Dubai - GS IT";
const DESCRIPTION =
    "Barco ClickShare C-5: wireless presentation for huddle spaces and small rooms. Share from the ClickShare app, see specs and book a demo with GS IT.";
// Share image: the page's mobile banner
const OG_IMAGE = `${SITE}/assets/images/barco/c-5-mob-banner.jpeg`;

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/barco/wireless-presentation/clickshare-c-5") },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: "website",
        url: canonicalUrl("/barco/wireless-presentation/clickshare-c-5"),
        images: [
            {
                url: OG_IMAGE,
                secureUrl: OG_IMAGE,
                type: "image/jpeg",
                width: 920,
                height: 765,
                alt: "Finger pressing a ClickShare button connected to a laptop on a meeting table",
            },
        ],
    },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/barco/wireless-presentation/clickshare-c-5", c5Data.faqHeaderData.faqData) }} />
            <Index data={c5Data} />
        </>
    );
};

export default page;

import type { Metadata } from "next";
import Index from "../../components/BarcoClickSharePresent/Index";
import { canonicalUrl, SITE } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/BarcoClickSharePresent/data";

const TITLE = "Barco ClickShare Wireless Presentation System Dubai - GS IT";
const DESCRIPTION =
    "Barco ClickShare Present: one-click wireless presentation for meeting rooms. Compare ClickShare C-5 and C-10 and book an on-site demo with GS IT.";
// Share image: the page's mobile banner
const OG_IMAGE = `${SITE}/assets/images/barco/wps-mob-banner.jpeg`;

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/barco-clickshare-wireless-presentation-system") },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: "website",
        url: canonicalUrl("/barco-clickshare-wireless-presentation-system"),
        images: [
            {
                url: OG_IMAGE,
                secureUrl: OG_IMAGE,
                type: "image/jpeg",
                width: 920,
                height: 765,
                alt: "Presenter showing a growth chart on the meeting room display, shared from a laptop with a Barco ClickShare button",
            },
        ],
    },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/barco-clickshare-wireless-presentation-system", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

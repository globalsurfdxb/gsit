import type { Metadata } from "next";
import Index from "../../components/BiampPartnerDubai/Index";
import { canonicalUrl, SITE } from "@/app/components/common/site";

const TITLE = "Biamp Partner Dubai | Authorised Biamp Dealer UAE | GS IT";
const DESCRIPTION =
    "GS IT is an authorised Biamp dealer in the UAE. We design, install and support Biamp audio and conferencing systems in Dubai and across the UAE: Tesira, Parlé and Devio, from meeting rooms to whole buildings.";
// Share image: the page's mobile banner
const OG_IMAGE = `${SITE}/assets/images/biamp-partner-dubai/mob-banner.jpeg`;

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/biamp-partner-dubai") },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: "website",
        url: canonicalUrl("/biamp-partner-dubai"),
        images: [
            {
                url: OG_IMAGE,
                secureUrl: OG_IMAGE,
                type: "image/jpeg",
                width: 920,
                height: 765,
                alt: "Boardroom with a Biamp video bar under the display and a long conference table",
            },
        ],
    },
};

const page = async () => {
    return <Index />;
};

export default page;

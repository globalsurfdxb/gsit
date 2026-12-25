import type { Metadata } from "next";
import Index from "../../components/BarcoPartnerDubai/Index";
import { canonicalUrl, SITE } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/BarcoPartnerDubai/data";

// Share image: the page's mobile banner
const OG_IMAGE = `${SITE}/assets/images/barco/barco-mob-banner.jpeg`;

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/barco-partner-dubai") },
  openGraph: {
    type: "website",
    url: canonicalUrl("/barco-partner-dubai"),
    images: [
      {
        url: OG_IMAGE,
        secureUrl: OG_IMAGE,
        type: "image/jpeg",
        width: 920,
        height: 765,
        alt: "Meeting room with a chart on the display and a Barco ClickShare button connected to a laptop",
      },
    ],
  },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/barco-partner-dubai", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;

import type { Metadata } from "next";
import Index from "../../components/BarcoPartnerDubai/Index";
import { canonicalUrl, SITE } from "@/app/components/common/site";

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
    return <Index />;
};

export default page;

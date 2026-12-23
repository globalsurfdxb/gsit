import type { Metadata } from "next";
import Index from "../../components/CampusWiFiSolutions/Index";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerData } from "@/app/components/CampusWiFiSolutions/data";

// Share image: the page's mobile banner, at its real size and type
const SHARE_IMAGE = { url: `${SITE}${bannerData.mobbanner}`, width: 1300, height: 1530, type: "image/jpeg" };

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/enterprise-wifi-solutions") },
  openGraph: { images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", images: [SHARE_IMAGE] },
};

const page = async () => {
    return <Index />;
};

export default page;

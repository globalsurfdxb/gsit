import type { Metadata } from "next";
import Index from "../../components/IptvSolutions/Index";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerData } from "../../components/IptvSolutions/data";

// Share image: the mobile banner
const shareImage = {
  url: `${SITE}${bannerData.mobbanner}`,
  type: "image/jpeg",
  width: 920,
  height: 765,
  alt: "Man relaxing on a sofa in a yacht lounge with a wall-mounted TV and sea view",
};

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/iptv-dubai") },
  openGraph: { type: "website", siteName: "GS IT", url: `${SITE}/iptv-dubai`, images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

const page = async () => {
    return <Index />;
};

export default page;

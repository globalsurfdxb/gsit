import type { Metadata } from "next";
import Index from "../../components/CyberSecurity/Index";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { imageMeta } from "@/app/components/common/imageMeta";
import { bannerData } from "@/app/components/CyberSecurity/data";

const PATH = "/cyber-security-solutions-dubai";
const SHARE_TITLE = "Protect Your Business with GS IT Cybersecurity Solutions in Dubai";
const SHARE_DESCRIPTION =
  "Strengthen your business security with GS IT's layered cyber defense, managed SOC, endpoint protection, secure access and data recovery solutions.";

// Share image (og:image / twitter:image): the banner's mobile image, so changing bannerData.mobbanner updates it too.
// Width, height and type are read from the file itself.
const shareImage = { url: `${SITE}${bannerData.mobbanner}`, ...imageMeta(bannerData.mobbanner), alt: "Cybersecurity analyst monitoring security systems in a security operations center" };

export const metadata: Metadata = {
  title: "Cybersecurity Solutions in Dubai | Cybersecurity Services | GS IT",
  description:
    "Safeguard your business and data from cyber threats with powerful cybersecurity solutions from GS IT. Contact now to keep your business secure & successful.",
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: `${SITE}${PATH}`, title: SHARE_TITLE, description: SHARE_DESCRIPTION, images: [shareImage] },
  twitter: { card: "summary_large_image", site: "@gsituae", title: SHARE_TITLE, description: SHARE_DESCRIPTION, images: [{ url: shareImage.url, alt: shareImage.alt }] },
};

const page = async () => {
    return <Index />;
};

export default page;

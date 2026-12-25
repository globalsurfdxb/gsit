import type { Metadata } from "next";
import Index from "../../components/CyberSecurity/Index";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerMobImage } from "@/app/components/CyberSecurity/data";
import { cyberSecurityJsonLd } from "@/app/components/CyberSecurity/seo";

const PATH = "/cyber-security-solutions-dubai";
const SHARE_TITLE = "Protect Your Business with GS IT Cybersecurity Solutions in Dubai";
const SHARE_DESCRIPTION =
  "Strengthen your business security with GS IT's layered cyber defense, managed SOC, endpoint protection, secure access and data recovery solutions.";

// Share image (og:image / twitter:image): the banner's mobile image (bannerMobImage in data.ts), so changing it updates these too.
// Width and height come from the image file at build time.
const shareImage = { url: `${SITE}${bannerMobImage.src}`, width: bannerMobImage.width, height: bannerMobImage.height, type: "image/jpeg", alt: "Engineer in glasses studying a monitor with a hand on the chin, with colleagues working at computers in an office behind" };

export const metadata: Metadata = {
  title: "Cybersecurity Solutions in Dubai | Cybersecurity Services | GS IT",
  description:
    "Safeguard your business and data from cyber threats with powerful cybersecurity solutions from GS IT. Contact now to keep your business secure & successful.",
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: `${SITE}${PATH}`, title: SHARE_TITLE, description: SHARE_DESCRIPTION, images: [shareImage] },
  twitter: { card: "summary_large_image", site: "@gsituae", title: SHARE_TITLE, description: SHARE_DESCRIPTION, images: [{ url: shareImage.url, alt: shareImage.alt }] },
};

const page = async () => {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: cyberSecurityJsonLd() }} />
            <Index />
        </>
    );
};

export default page;

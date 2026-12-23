import type { Metadata } from "next";
import Index from "../../components/BiometricAttendance/Index";
import { bannerData, faqHeaderData } from "@/app/components/BiometricAttendance/data";
import { seo } from "@/app/components/BiometricAttendance/seo";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(bannerData);
  return {
    alternates: { canonical: canonicalUrl("/biometric-attendance-solutions-dubai") },
    title: seo.title,
    description: seo.description,
    openGraph: {
      type: "website",
      siteName: seo.social.siteName,
      locale: seo.social.locale,
      title: seo.social.title,
      description: seo.social.description,
      url: seo.url,
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: seo.social.twitterSite,
      title: seo.social.title,
      description: seo.social.description,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
    // Kept noindex as before (this page was always-noindex); the handoff gives no robots value
    robots: { index: false, follow: false },
  };
}

const page = async () => {
  // The page's own schema from the handoff; the FAQPage questions follow the visible FAQ
  const jsonLd = withVisibleFaq(seo.jsonLd(await bannerShareImage(bannerData)), faqHeaderData.faqData);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c"),
        }}
      />
      <Index />
    </>
  );
};

export default page;

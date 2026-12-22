import type { Metadata } from "next";
import Index from "../../components/AVSolutions/Index";
import { bannerData, faqHeaderData } from "@/app/components/AVSolutions/data";
import { seo } from "@/app/components/AVSolutions/seo";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

// Share image: the mobile banner, its real size and type, with the mobile banner's alt text
export async function generateMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage({ mobbanner: bannerData.mobbanner, backgroundImage: bannerData.backgroundImage, backgroundImageAlt: bannerData.mobbannerAlt });
  return {
    alternates: { canonical: canonicalUrl("/audio-video-solutions") },
    title: seo.title,
    description: seo.description,
    openGraph: {
      type: "website",
      siteName: seo.social.siteName,
      locale: "en_US",
      title: seo.social.title,
      description: seo.social.description,
      url: seo.url,
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: seo.social.title,
      description: seo.social.description,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// The page's own schema from the handoff; the FAQPage questions follow the visible FAQ
const jsonLd = withVisibleFaq(seo.jsonLd, faqHeaderData.faqData);

const page = async () => {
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

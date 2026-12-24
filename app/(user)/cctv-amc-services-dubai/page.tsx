import type { Metadata } from "next";
import Index from "@/app/components/CctvAmc/Index";
import { bannerData, faqHeaderData } from "@/app/components/CctvAmc/data";
import { seo, jsonLd } from "@/app/components/CctvAmc/seo";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

const URL = `${SITE}${seo.url}`;

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(bannerData);
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(URL) },
    robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: canonicalUrl(URL),
      title: seo.ogTitle,
      description: seo.ogDescription,
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: seo.ogTitle,
      description: seo.ogDescription,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

export default async function Page() {
  const shareImage = await bannerShareImage(bannerData);
  // FAQPage questions from the visible FAQ; WebPage and Service images from the banner
  const blocks = withVisibleFaq(jsonLd, faqHeaderData.faqData).map((b) => {
    if (!shareImage) return b;
    if (b["@type"] === "WebPage")
      return { ...b, primaryImageOfPage: { "@type": "ImageObject", url: shareImage.url, width: shareImage.width, height: shareImage.height } };
    if (b["@type"] === "Service") return { ...b, image: shareImage.url };
    return b;
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c") }} />
      <Index />
    </>
  );
}

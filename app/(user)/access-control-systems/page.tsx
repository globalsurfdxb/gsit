import type { Metadata } from "next";
import ElvService from "@/app/components/ElvServices/Index";
import { elvJsonLd, elvMetadata } from "@/app/components/ElvServices/seo";
import { accessControlSystems as data } from "@/app/components/ElvServices/data/access-control-systems";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";

// Share image follows the banner by itself: the mobile banner, its real size and type, and the banner alt
const shareImageOf = () =>
  bannerShareImage({ mobbanner: data.hero.mobileImage, backgroundImage: data.hero.image.src, backgroundImageAlt: data.hero.image.alt });

export async function generateMetadata(): Promise<Metadata> {
  const base = elvMetadata(data);
  const shareImage = await shareImageOf();
  return {
    ...base,
    openGraph: { ...base.openGraph, locale: "en_AE", images: shareImage ? [shareImage] : base.openGraph?.images },
    twitter: { ...base.twitter, images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : base.twitter?.images },
  };
}

// The WebPage's primaryImageOfPage and the Service image are the same share image
export default async function Page() {
  const img = await shareImageOf();
  const jsonLd = img
    ? data.jsonLd.map((b) =>
        b["@type"] === "WebPage"
          ? { ...b, primaryImageOfPage: { "@type": "ImageObject", url: img.url, width: img.width, height: img.height, caption: img.alt } }
          : b["@type"] === "Service"
            ? { ...b, image: img.url }
            : b,
      )
    : data.jsonLd;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: elvJsonLd({ ...data, jsonLd }) }} />
      <ElvService page={data} />
    </>
  );
}

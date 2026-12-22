import type { Metadata } from "next";
import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import { page as data } from "@/app/components/MicrosoftPage/data/cloud-migration";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

// og:url on the live domain, same as the canonical
const URL = canonicalUrl(`/${data.slug}`);

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const base = microsoftMetadata(data);
  const shareImage = await bannerShareImage(data.hero);
  return {
    ...base,
    openGraph: { ...base.openGraph, locale: "en_AE", url: URL, images: shareImage ? [shareImage] : undefined },
    twitter: { ...base.twitter, site: "@gsituae", images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined },
  };
}

// The page's own schema from the handoff (IDs on the live domain), with the share image as the WebPage's
// primaryImageOfPage (the Service points at it by @id); the FAQPage questions follow the visible FAQ
export default async function Page() {
  const img = await bannerShareImage(data.hero);
  const blocks = data.jsonLd.map((b) =>
    b["@type"] === "WebPage" && img
      ? {
          ...b,
          primaryImageOfPage: {
            "@type": "ImageObject",
            "@id": `${b.url}#primaryimage`,
            url: img.url,
            contentUrl: img.url,
            width: img.width,
            height: img.height,
            caption: img.alt,
          },
        }
      : b,
  );
  const jsonLd = withVisibleFaq(blocks, data.faq.faqData);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }}
      />
      <MicrosoftPage data={data} />
    </>
  );
}

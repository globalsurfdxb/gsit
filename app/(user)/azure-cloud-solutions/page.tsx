import type { Metadata } from "next";
import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import type { MicrosoftPageData } from "@/app/components/MicrosoftPage/types";
import { page as content } from "@/app/components/MicrosoftPage/data/azure-cloud-solutions";
import { pageSeo } from "@/app/components/MicrosoftPage/seo/azure-cloud-solutions";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

// Content from ../data, SEO (meta, OG/Twitter, schema) from ../seo
const data: MicrosoftPageData = { ...content, ...pageSeo };

// og:url on the live domain, same as the canonical
const URL = canonicalUrl(`/${data.slug}`);

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const base = microsoftMetadata(data);
  const shareImage = await bannerShareImage(data.hero);
  const images = shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined;
  return {
    ...base,
    openGraph: { ...base.openGraph, locale: "en_AE", url: URL, images },
    twitter: { ...base.twitter, site: "@gsituae", images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined },
  };
}

type ShareImage = Awaited<ReturnType<typeof bannerShareImage>>;

// The page's own schema blocks with the banner as the WebPage and Service image; the FAQPage questions follow the visible FAQ.
// schemaFilter leaves out the BreadcrumbList while breadcrumb schema is switched off site-wide.
const buildJsonLd = (shareImage: ShareImage): Record<string, unknown>[] =>
  JSON.parse(
    JSON.stringify(
      withVisibleFaq(data.jsonLd, data.faq.faqData).map((item) => {
        if (shareImage && item["@type"] === "WebPage")
          return {
            ...item,
            primaryImageOfPage: {
              "@type": "ImageObject",
              "@id": `${URL}#primaryimage`,
              url: shareImage.url,
              contentUrl: shareImage.url,
              width: shareImage.width,
              height: shareImage.height,
              caption: shareImage.alt,
            },
          };
        if (shareImage && item["@type"] === "Service") return { ...item, image: shareImage.url };
        return item;
      }),
      schemaFilter,
    ),
  );

export default async function Page() {
  const jsonLd = buildJsonLd(await bannerShareImage(data.hero));
  return (
    <>
      {/* One script per block: WebPage, Service, FAQPage */}
      {jsonLd.map((item) => (
        <script
          key={String(item["@type"])}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
        />
      ))}
      <MicrosoftPage data={data} />
    </>
  );
}

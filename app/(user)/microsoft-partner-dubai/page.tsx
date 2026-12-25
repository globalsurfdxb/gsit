import type { Metadata } from "next";
import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import type { MicrosoftPageData } from "@/app/components/MicrosoftPage/types";
import { page as content } from "@/app/components/MicrosoftPage/data/microsoft-partner-dubai";
import { pageSeo } from "@/app/components/MicrosoftPage/seo/microsoft-partner-dubai";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

// Content from ../data, SEO (meta, OG/Twitter, schema) from ../seo
const data: MicrosoftPageData = { ...content, ...pageSeo };

// og:url on the live domain, same as the canonical; og:locale en_US as in the SEO handoff
const URL = canonicalUrl(`/${data.slug}`);

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const base = microsoftMetadata(data);
  const shareImage = await bannerShareImage(data.hero);
  const images = shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined;
  return {
    ...base,
    openGraph: { ...base.openGraph, locale: "en_US", url: URL, images },
    twitter: { ...base.twitter, site: "@gsituae", images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined },
  };
}

// Schema: the FAQPage, with its questions from the visible FAQ; schemaFilter leaves out the hidden BreadcrumbList.
const jsonLd: Record<string, unknown>[] = JSON.parse(JSON.stringify(withVisibleFaq(data.jsonLd, data.faq.faqData), schemaFilter));

export default function Page() {
  return (
    <>
      {/* One script per block: FAQPage (the BreadcrumbList is hidden site-wide) */}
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

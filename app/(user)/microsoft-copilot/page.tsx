import type { Metadata } from "next";
import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import { page as data } from "@/app/components/MicrosoftPage/data/microsoft-copilot";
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
  const images = shareImage ? [shareImage] : undefined;
  return {
    ...base,
    openGraph: { ...base.openGraph, locale: "en_AE", url: URL, images },
    twitter: { ...base.twitter, site: "@gsituae", images },
  };
}

// Schema: the FAQPage, with its questions from the visible FAQ.
const jsonLd = withVisibleFaq(data.jsonLd, data.faq.faqData);

export default function Page() {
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

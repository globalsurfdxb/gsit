import type { Metadata } from "next";
import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftJsonLd, microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import { page as data } from "@/app/components/MicrosoftPage/data/gsuite-microsoft365-migration";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";

// og:url on the live domain, same as the canonical
const URL = canonicalUrl(`/${data.slug}`);

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt).
// The handoff's tag list includes og:image:secure_url, and its alt is the banner's alt text.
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

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: microsoftJsonLd(data) }} />
      <MicrosoftPage data={data} />
    </>
  );
}

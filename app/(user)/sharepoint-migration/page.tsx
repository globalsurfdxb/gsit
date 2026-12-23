import type { Metadata } from "next";
import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftJsonLd, microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import { page as data } from "@/app/components/MicrosoftPage/data/sharepoint-migration";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";

// og:url on the live domain, same as the canonical
const URL = canonicalUrl(`/${data.slug}`);

// Share image: follows the banner by itself (mobile banner, its real size and type).
// Its alt is the handoff's share alt (seo.imageAlt), which differs from the banner's own alt text.
// The handoff's tag list has no og:image:secure_url, so none is set here.
export async function generateMetadata(): Promise<Metadata> {
  const base = microsoftMetadata(data);
  const banner = await bannerShareImage(data.hero);
  const shareImage = banner && { ...banner, alt: data.seo.imageAlt ?? banner.alt };
  return {
    ...base,
    openGraph: { ...base.openGraph, locale: "en_US", url: URL, images: shareImage ? [shareImage] : undefined },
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

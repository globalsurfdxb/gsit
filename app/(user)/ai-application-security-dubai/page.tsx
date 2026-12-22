import type { Metadata } from "next";
import Index, { heroBanner } from "@/app/components/CyberSolutions/AiApplicationSecurityDubai/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { aiApplicationSecurity } from "@/app/components/CyberSolutions/AiApplicationSecurityDubai/data";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const base = solutionMetadata(aiApplicationSecurity);
  const shareImage = await bannerShareImage(heroBanner);
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      url: canonicalUrl(`/${aiApplicationSecurity.slug}`), // og:url on the live domain, same as the canonical
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined,
    },
    twitter: { ...base.twitter, site: "@gsituae", images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined },
  };
}

const page = () => <Index />;

export default page;

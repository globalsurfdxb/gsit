import type { Metadata } from "next";
import Index from "@/app/components/CyberSolutions/DeviceManagementSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import type { CyberSolutionPage } from "@/app/components/CyberSolutions/types";
import { data as content } from "@/app/components/CyberSolutions/DeviceManagementSolutions/data";
import { pageSeo } from "@/app/components/CyberSolutions/DeviceManagementSolutions/seo";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";

// Page content (data.ts) and this page's own SEO file (seo.ts): meta, OG/Twitter and schema
const page: CyberSolutionPage = { ...content, ...pageSeo };

// The banner images and alt, for the share image (og:image, twitter:image) and the schema images.
// The mobile banner is the share image.
const heroBanner = { mobbanner: page.hero.mobbanner, backgroundImage: page.hero.image.src, backgroundImageAlt: page.hero.image.alt };

// Share image: follows the banner by itself (its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const base = solutionMetadata(page);
  const shareImage = await bannerShareImage(heroBanner);
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      url: canonicalUrl(`/${page.slug}`), // og:url on the live domain, same as the canonical
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : base.openGraph?.images,
    },
    twitter: { ...base.twitter, images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : base.twitter?.images },
  };
}

export default async function Page() {
  const img = await bannerShareImage(heroBanner);
  // The handoff schema with the share image as the WebPage and Service image, so it follows the banner
  const withImage: CyberSolutionPage = img
    ? {
        ...page,
        jsonLd: page.jsonLd.map((b) => {
          if (b["@type"] === "WebPage") return { ...b, primaryImageOfPage: { "@type": "ImageObject", url: img.url, width: img.width, height: img.height } };
          if (b["@type"] === "Service") return { ...b, image: { "@type": "ImageObject", url: img.url } };
          return b;
        }),
      }
    : page;
  return <Index page={withImage} />;
}

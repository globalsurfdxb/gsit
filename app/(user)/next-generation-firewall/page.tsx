import type { Metadata } from "next";
import Index from "@/app/components/CyberSolutions/NextGenerationFirewall/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import type { CyberSolutionPage } from "@/app/components/CyberSolutions/types";
import { data as content } from "@/app/components/CyberSolutions/NextGenerationFirewall/data";
import { pageSeo } from "@/app/components/CyberSolutions/NextGenerationFirewall/seo";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";

// Page content (data.ts) and this page's own SEO file (seo.ts): meta, OG/Twitter and schema
const page: CyberSolutionPage = { ...content, ...pageSeo };

// The banner images and alt, for the share image (og:image, twitter:image) and the schema images.
// The mobile banner is the share image.
const heroBanner = { mobbanner: page.hero.mobileImage ?? page.hero.mobbanner, backgroundImage: page.hero.image.src, backgroundImageAlt: page.hero.image.alt };

// Share image: follows the banner by itself (its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const base = solutionMetadata(page);
  const shareImage = await bannerShareImage(heroBanner);
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      url: canonicalUrl(`/${page.slug}`), // og:url on the live domain, same as the canonical
      images: shareImage ? [shareImage] : base.openGraph?.images,
    },
    twitter: { ...base.twitter, images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : base.twitter?.images },
  };
}

export default async function Page() {
  const img = await bannerShareImage(heroBanner);
  // The handoff schema with the banner as the WebPage primary image; the Service image points at it by @id
  const withImage: CyberSolutionPage = img
    ? {
        ...page,
        jsonLd: page.jsonLd.map((b) =>
          b["@type"] === "WebPage"
            ? {
                ...b,
                primaryImageOfPage: {
                  "@type": "ImageObject",
                  "@id": `${canonicalUrl(`/${page.slug}`)}#primaryimage`,
                  url: img.url,
                  contentUrl: img.url,
                  width: img.width,
                  height: img.height,
                  caption: img.alt,
                },
              }
            : b,
        ),
      }
    : page;
  return <Index page={withImage} />;
}

import type { Metadata } from "next";
import { CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { data } from "../data/home-cctv-camera";

// Head tags and JSON-LD for /home-cctv-camera, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner and its alt text and the FAQs, stays in ../data/home-cctv-camera.ts.

const PATH = "/home-cctv-camera";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Home & Villa CCTV Camera Installation in Dubai | GS IT";
// The handoff gives no new meta description, so this is the page's existing one
const DESCRIPTION = "Villa & home CCTV installation in Dubai: wired or Wi-Fi security cameras for villas, townhouses and apartments, with night vision and live view on your phone.";
const OG_TITLE = "Villa & Home CCTV Installation in Dubai | GS IT";
const OG_DESCRIPTION = "Plan, install and support CCTV for your villa, townhouse or apartment in Dubai, with a home survey, a clear camera plan and live view on your phone.";
const CRUMB = "Villa & Home CCTV"; // breadcrumb label of this page
// Share image alt: the handoff's share alt (the same text as the banner's backgroundImageAlt)
const SHARE_ALT = "Dome security camera on a villa wall beside a palm tree and a garden gate";

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage), with the
// share alt above. Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function homeCctvMetadata(): Promise<Metadata> {
  const banner = await bannerShareImage(data.banner);
  const shareImage = banner && { ...banner, alt: SHARE_ALT };
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      // The handoff's tag list has no og:image:secure_url, so none is set
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// The FAQPage questions follow the visible FAQ. BreadcrumbList is kept and hidden site-wide by schemaFilter.
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "CCTV Solutions", item: `${CANONICAL_SITE}/cctv-solutions` },
        { "@type": "ListItem", position: 3, name: CRUMB, item: URL },
      ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", "@id": `${URL}#faq` },
  ],
  data.faq.faqData,
);

export const homeCctvJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");

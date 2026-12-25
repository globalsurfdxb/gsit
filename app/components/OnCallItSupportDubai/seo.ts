import type { Metadata } from "next";
import { managedItMetadata, managedItJsonLd } from "@/app/components/ManagedIt/seo";
import type { ManagedItSeo } from "@/app/components/ManagedIt/types";
import { CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { onCallItSupport as page } from "./data";

// SEO for /oncall-it-support-dubai: head tags and JSON-LD. Page content is in ./data.ts.

const PAGE_URL = `${CANONICAL_SITE}/${page.slug}`;
const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const TITLE = "On-Call IT Support in Dubai | One-Time IT Help | GS IT";
const DESCRIPTION =
  "Get on-call IT support in Dubai from GS IT. Raise a request, approve the cost before work starts and pay only for the fix, with no fixed monthly fee.";
// Share text from the SEO handoff (OG and Twitter use the same)
const SHARE_TITLE = "Need an IT Engineer Now? On-Call IT Support in Dubai";
const SHARE_DESCRIPTION =
  "Raise a request, see the cost before work starts and pay only for the fix. GS IT engineers cover devices, network, email and security.";
// The phone hero photo from ./data.ts is the share image, with the hero alt
const MOBILE_HERO_IMAGE = page.hero.mobileImage;
const SHARE_ALT = MOBILE_HERO_IMAGE.alt;

const seo: ManagedItSeo = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogTitle: SHARE_TITLE,
  ogDescription: SHARE_DESCRIPTION,
  image: MOBILE_HERO_IMAGE.src,
  imageType: "image/webp",
  imageWidth: MOBILE_HERO_IMAGE.width,
  imageHeight: MOBILE_HERO_IMAGE.height,
  imageAlt: SHARE_ALT,
  twitterTitle: SHARE_TITLE,
  twitterDescription: SHARE_DESCRIPTION,
};

const base = managedItMetadata({ slug: page.slug, seo });

// og:url on the live domain, same as the canonical (the shared helper uses the site address)
export const onCallItSupportMetadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, url: canonicalUrl(`/${page.slug}`) },
};

// Schema: breadcrumb (hidden site-wide) and FAQPage (ProfessionalService comes from the shared layout).
// Page IDs and links on the live domain. The FAQPage answers are rebuilt from the visible FAQ (managedItJsonLd).
const jsonLd: Record<string, unknown>[] = [
  // Hidden for now with every page's breadcrumb schema (schemaFilter)
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${PAGE_URL}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${CANONICAL_SITE}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Managed IT Services",
        item: `${CANONICAL_SITE}/managed-it-services-dubai`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "On-Call Support",
        item: PAGE_URL,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE_URL}#faq`,
    mainEntity: [], // filled from the visible FAQ
  },
];

export const onCallItSupportJsonLd = () => managedItJsonLd({ sections: page.sections, jsonLd });

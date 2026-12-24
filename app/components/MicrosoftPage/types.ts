import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { OverlayFadeStep } from "@/app/components/common/Banner/BannerMain";
import type { FamilyGroupsData } from "@/app/components/common/Sections/FamilyGroups";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import type { WhyDataType, WhyItem } from "@/app/components/common/Sections/WhyMetrics";
import type { ProductCardsData } from "@/app/components/common/Sections/ProductCards";
import type { OptionCardsData, OptionTable } from "@/app/components/common/Sections/OptionCards";
import type { WaysDataType } from "@/app/components/common/Sections/WaysCards";
import type { MediaBlockData } from "@/app/components/common/Sections/MediaBlock";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import type { CtaBandData } from "@/app/components/common/Sections/CtaBand";
import type { ListCardItem, ListCardsData } from "@/app/components/common/Sections/ListCards";
import type { ArchitectureData } from "@/app/components/common/Sections/ArchitectureFlow";

// Page data for the Microsoft pages (partner, category and product pages) and other pages built from the same
// design system (e.g. /cloud-migration). One file per page in ./data. Every section is a common section.

// hideUrl: optional, same-page href ("#…") as a button, so no address shows on hover (see CustomButton)
export type Button = { text: string; icon: string; bgButton: string; dark: boolean; href: string; hideUrl?: boolean };

type Block<T extends string, D> = { type: T; id?: string; data: D };

export type Section =
  | Block<"bento", BentoData> // three tiles: why this product
  | Block<"families", FamilyGroupsData> // partner page: product families with jump links
  // icon cards; tint: faint problem cards; band: call-to-action band; figures: a row of figures under the cards
  | (Block<"services", ServicesDataType> & { columns?: 3 | 4; tint?: boolean; band?: CtaBandData; figures?: WhyItem[] })
  // numbered steps; under them: buttons, list cards (who does what), a table and a call-to-action band
  | (Block<"steps", ProcedureDataType> & { columns?: 3 | 5; buttons?: Button[]; cards?: ListCardItem[]; table?: OptionTable; band?: CtaBandData })
  | Block<"why", WhyDataType> // figures: why GS IT
  | Block<"products", ProductCardsData> // product / service cards with ticks and a licensing line
  | Block<"options", OptionCardsData> // small kicker cards, or a comparison table
  | Block<"ways", WaysDataType> // which plan fits which team
  | Block<"media", MediaBlockData> // photo beside text and tags
  | Block<"architecture", ArchitectureData> // source → connection → target diagram
  | Block<"lists", ListCardsData>; // list cards, e.g. support scope, with a notes band

export interface MicrosoftPageData {
  slug: string;
  seo: { title: string; description: string; ogTitle: string; ogDescription: string; image: string; imageWidth?: number; imageHeight?: number; imageAlt?: string; imageType?: string }; // size, alt and type optional: added to og:image when set
  jsonLd: Record<string, unknown>[]; // from the handoff, with its production URLs
  hero: FeatureItem;
  heroPhoto?: boolean; // hero image is a full background photo (default: a framed product shot on the right)
  heroOverlay?: boolean; // white gradient over the left of the photo banner, behind the copy
  heroOverlayHideFrom?: number; // opt-in: hide the photo banner's overlay from this screen width up, in px (e.g. 1280 or 1340); smaller screens keep it
  // Opt-in, with heroOverlay: a soft white fade set per screen width, in % of the banner width. solid: white up to here;
  // end: clear from here; from: screen width in px it applies from. E.g. [{ solid: 35, end: 90 }, { from: 1024, solid: 30, end: 80 }]
  heroOverlayFade?: OverlayFadeStep[];
  heroNoFade?: boolean; // opt-in: no fade at all over the photo banner (the photo carries its own)
  heroDark?: boolean; // opt-in, photo banner: dark hero (navy fade, white text) from 768px up; phones keep the light hero
  heroDescWidth?: string; // opt-in: width of the banner description, e.g. "max-w-[54ch]" (default max-w-[60ch])
  heroTabletOverlay?: boolean; // opt-in: extra white fade from the left on tablets only (768–1279px), so the copy stays readable over the photo
  sections: Section[];
  // showAllOnMobile: opt-in, phones show every question with no "See All" button
  faq: { tag: string; heading: string; highlightLast: number; faqData: { question: string; answer: string; links?: { text: string; href?: string }[] }[]; showAllOnMobile?: boolean };
  enquiry: EnquiryTabsData;
  footNote: string;
}

// A page's SEO (meta, OG/Twitter, schema) kept in its own file under ./seo, and its content under ./data;
// the page joins them as { ...content, ...pageSeo }.
export type MicrosoftPageSeo = Pick<MicrosoftPageData, "seo" | "jsonLd">;
export type MicrosoftPageContent = Omit<MicrosoftPageData, "seo" | "jsonLd">;

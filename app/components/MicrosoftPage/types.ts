import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FamilyGroupsData } from "@/app/components/common/Sections/FamilyGroups";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import type { ProductCardsData } from "@/app/components/common/Sections/ProductCards";
import type { OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import type { WaysDataType } from "@/app/components/common/Sections/WaysCards";
import type { MediaBlockData } from "@/app/components/common/Sections/MediaBlock";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";

// Page data for the Microsoft pages (partner, category and product pages). One file per page in ./data,
// generated from the design handoff (a131-gsit-microsoft-pages). Every section is a common section.

export type Button = { text: string; icon: string; bgButton: string; dark: boolean; href: string };

type Block<T extends string, D> = { type: T; id?: string; data: D };

export type Section =
  | Block<"bento", BentoData> // three tiles: why this product
  | Block<"families", FamilyGroupsData> // partner page: product families with jump links
  | (Block<"services", ServicesDataType> & { columns?: 3 | 4 }) // icon cards
  | (Block<"steps", ProcedureDataType> & { buttons?: Button[] }) // numbered steps
  | Block<"why", WhyDataType> // figures: why GS IT
  | Block<"products", ProductCardsData> // product / service cards with ticks and a licensing line
  | Block<"options", OptionCardsData> // small kicker cards, or a comparison table
  | Block<"ways", WaysDataType> // which plan fits which team
  | Block<"media", MediaBlockData>; // photo beside text and tags

export interface MicrosoftPageData {
  slug: string;
  seo: { title: string; description: string; ogTitle: string; ogDescription: string; image: string };
  jsonLd: Record<string, unknown>[]; // from the handoff, with its production URLs
  hero: FeatureItem;
  sections: Section[];
  faq: { tag: string; heading: string; highlightLast: number; faqData: { question: string; answer: string }[] };
  enquiry: EnquiryTabsData;
  footNote: string;
}

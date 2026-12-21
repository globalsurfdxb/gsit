import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { CategoryGroupsData } from "@/app/components/common/Sections/CategoryGroups";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import type { DarkCtaData } from "@/app/components/common/Sections/DarkCta";

// One AV brand partner page (Jabra, Extron, AVer), on the QSC partner page pattern:
// dark hero, why <brand>, range, services, characteristics, why GS IT, FAQs and a dark CTA
export interface AvPartnerData {
  slug: string; // URL path without the leading slash
  seo: { title: string; description: string; image: string; imageAlt: string; imageWidth?: number; imageHeight?: number; imageType?: string }; // size and type optional: added to og:image when set
  bannerData: FeatureItem;
  bannerOverlay?: boolean; // black gradient over the hero photo behind the copy (e.g. Jabra, AVer)
  whyData: BentoData;
  rangeData: CategoryGroupsData;
  servicesData: ServicesDataType;
  traitsData: FeatureGridData;
  whyGsitData: WhyDataType;
  faqHeaderData: { tag: string; heading: string; highlightLast: number; faqData: { question: string; answer: string }[] };
  ctaData: DarkCtaData;
  footNote: string;
}

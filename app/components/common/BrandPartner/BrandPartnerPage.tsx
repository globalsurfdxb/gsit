import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import OverviewBento, { type BentoData } from "@/app/components/common/Sections/OverviewBento";
import CategoryGroups, { type CategoryGroupsData } from "@/app/components/common/Sections/CategoryGroups";
import ServicesGrid, { type ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import WhyMetrics, { type WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import DarkCta, { type DarkCtaData } from "@/app/components/common/Sections/DarkCta";

// Shared layout for AV brand partner pages on the QSC partner page pattern (Shure, Sennheiser):
// dark hero, why <brand>, range, services, characteristics, why GS IT, FAQs and a dark closing CTA
export interface BrandPartnerPageData {
  bannerData: FeatureItem;
  overviewData: BentoData;
  rangeData: CategoryGroupsData;
  servicesData: ServicesDataType;
  traitsData: ServicesDataType;
  whyData: WhyDataType;
  faqHeaderData: { tag: string; heading: string; highlightLast: number; faqData: { question: string; answer: string }[] };
  ctaData: DarkCtaData;
  footNote: string;
}

const BrandPartnerPage = ({ data }: { data: BrandPartnerPageData }) => (
  <>
    <BannerMain bannerData={data.bannerData} darkMode darkModeDesktopOnly descstyle="max-w-[62ch]" />
    <OverviewBento data={data.overviewData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CategoryGroups data={data.rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={data.servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={data.traitsData} columns={3} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={data.whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={4} />
    <DarkCta id="start" data={data.ctaData} overlay />
    <p className="py-2 text-center text-[13px] text-paragraph">{data.footNote}</p>
  </>
);

export default BrandPartnerPage;

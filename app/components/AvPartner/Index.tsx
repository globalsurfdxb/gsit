import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same sections as the QSC, JBL and Yamaha partner pages
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import CategoryGroups from "@/app/components/common/Sections/CategoryGroups";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import DarkCta from "@/app/components/common/Sections/DarkCta";
import type { AvPartnerData } from "./types";

// Shared layout for the AV brand partner pages; each brand has a data file in ./data
const Index = ({ data }: { data: AvPartnerData }) => (
  <>
    <BannerMain bannerData={data.bannerData} darkMode darkModeDesktopOnly desktopOverlay={data.bannerOverlay} darkTone={data.bannerOverlay ? "#000000" : undefined} descstyle="max-w-[62ch]" />
    <OverviewBento data={data.whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CategoryGroups data={data.rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={data.servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={data.traitsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={data.whyGsitData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} />
    <DarkCta id="start" data={data.ctaData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{data.footNote}</p>
  </>
);

export default Index;

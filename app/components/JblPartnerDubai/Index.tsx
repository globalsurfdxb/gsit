import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same layout as the QSC partner page, with photo cards for the spaces we equip
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import CategoryGroups from "@/app/components/common/Sections/CategoryGroups";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import FeatureCards from "@/app/components/common/Sections/FeatureCards";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import DarkCta from "@/app/components/common/Sections/DarkCta";
import { bannerData, overviewData, rangeData, servicesData, spacesData, whyData, faqHeaderData, ctaData, footNote } from "./data";

// JBL partner page: JBL Professional range, our services, the spaces we equip, FAQs and a dark closing CTA
const Index = () => (
  <>
    <BannerMain bannerData={bannerData} darkMode darkModeDesktopOnly descstyle="max-w-[62ch]" />
    <OverviewBento data={overviewData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CategoryGroups data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureCards data={spacesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={4} />
    <DarkCta id="start" data={ctaData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;

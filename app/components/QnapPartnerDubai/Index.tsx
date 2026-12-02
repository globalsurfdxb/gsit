import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the other partner pages
import FamilyGroups from "@/app/components/common/Sections/FamilyGroups";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import BarcoCta from "@/app/components/common/Sections/BarcoCta";
// QNAP page sections
import WhyCards from "./Sections/WhyCards";
import ServiceSteps from "./Sections/ServiceSteps";
import FeatureChecklist from "./Sections/FeatureChecklist";
import {
  bannerData,
  whyQnapData,
  rangeData,
  servicesData,
  featuresData,
  whyGsitData,
  faqHeaderData,
  ctaData,
} from "./data";

// QNAP partner page. The hero's "Explore QNAP range" scrolls to #range (FamilyGroups).
const Index = () => (
  <>
    <BannerMain bannerData={bannerData} descstyle="max-w-[60ch]" desktopOverlay />
    <WhyCards data={whyQnapData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FamilyGroups data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServiceSteps data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureChecklist data={featuresData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyGsitData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <BarcoCta data={ctaData} imageClass="bg-[#d3dfeb] bg-cover" align="right" />
  </>
);

export default Index;

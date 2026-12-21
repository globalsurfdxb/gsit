import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the Clevertouch, MAXHUB and Barco partner pages
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import FeatureCards from "@/app/components/common/Sections/FeatureCards";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import KpiTrust from "@/app/components/MaxhubPartnerDubai/Sections/KpiTrust";
import ServiceList from "./Sections/ServiceList";
import CategoryCards from "@/app/components/ClevertouchPartnerDubai/Sections/CategoryCards";
import {
  bannerData,
  whyOneScreenData,
  rangeData,
  softwareData,
  servicesData,
  whyData,
  faqHeaderData,
  ctaData,
} from "./data";

// OneScreen partner page: the category cards link to the OneScreen touchscreens and LED video walls
const Index = () => (
  <>
    <BannerMain bannerData={bannerData} descstyle="max-w-[60ch]" desktopOverlay />
    <OverviewBento data={whyOneScreenData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CategoryCards data={rangeData} />
    <FeatureCards data={softwareData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServiceList data={servicesData} />
    <KpiTrust data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={4} />
    <EnquiryTabs id="enquiry" data={ctaData} />
  </>
);

export default Index;

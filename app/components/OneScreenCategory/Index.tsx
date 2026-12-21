import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import TierRange from "@/app/components/ClevertouchCategory/Sections/TierRange";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import { bannerData, rangeData, roomsData, guideData, servicesData, faqHeaderData, ctaData } from "./data";

// OneScreen category page: touchscreens and LED walls, models by room, buying guide, our services, FAQs and a closing CTA
const Index = () => (
  <>
    <BannerMain bannerData={bannerData} descstyle="max-w-[60ch]" desktopOverlay />
    <TierRange data={rangeData} />
    <FeatureGrid data={roomsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={guideData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={4} />
    <EnquiryTabs id="enquiry" data={ctaData} />
  </>
);

export default Index;

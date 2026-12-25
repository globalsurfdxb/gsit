import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import TierRange from "./Sections/TierRange";
import DarkCta from "@/app/components/common/Sections/DarkCta";
import { bannerData, rangeData, choosingData, servicesData, faqHeaderData, ctaData } from "./data";

// Clevertouch category page: the display range by tier, how to choose, our services, FAQs and a closing CTA
const Index = () => (
  <>
    <BannerMain bannerData={bannerData} darkMode darkModeDesktopOnly descstyle="max-w-[60ch]" />
    <TierRange data={rangeData} />
    <FeatureGrid data={choosingData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={4} />
    <DarkCta data={ctaData} />
  </>
);

export default Index;

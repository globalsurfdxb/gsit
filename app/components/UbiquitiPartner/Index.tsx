import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import OptionCards from "@/app/components/common/Sections/OptionCards";
import ProcedureSteps from "@/app/components/common/Sections/ProcedureSteps";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import RangeGroups from "@/app/components/UbiquitiCategory/Sections/RangeGroups";
import { footNote } from "@/app/components/UbiquitiProduct/shared";
import {
  bannerData,
  whyUnifiData,
  rangeData,
  managementData,
  deploymentData,
  servicesData,
  procedureData,
  whyData,
  faqHeaderData,
  enquiryData,
} from "./data";

// Ubiquiti partner page (/ubiquiti-partner-dubai). Wi-Fi and Switching link to their category pages;
// "Ask about it" and "Book a consultation" open the quote form at the bottom (#start) with the product area filled in.
const Index = () => (
  <>
    <BannerMain bannerData={bannerData as BannerData} descstyle="max-w-[60ch]" desktopOverlay />
    <OverviewBento data={whyUnifiData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <RangeGroups data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[30ch] 2xl:max-w-[56ch]" />
    <ServicesGrid data={managementData} columns={4} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <OptionCards data={deploymentData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData} columns={4} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={4} />
    <EnquiryTabs data={enquiryData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;

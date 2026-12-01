import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same layout as the Huawei data storage category page, with the Fortinet partner page's family cards for the range
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import FamilyGroups from "@/app/components/common/Sections/FamilyGroups";
import OptionCards from "@/app/components/common/Sections/OptionCards";
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import ProcedureSteps, { type ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import {
  bannerData,
  whyData,
  rangeData,
  managementData,
  useCasesData,
  procedureData,
  faqHeaderData,
  enquiryData,
  footNote,
} from "./data";

// Huawei enterprise networking category page: switches, Wi-Fi, routers and firewalls, each linking to its sub-category page
const Index = () => (
  <>
    <BannerMain bannerData={bannerData as FeatureItem} descstyle="max-w-[60ch]" desktopOverlay />
    <OverviewBento data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FamilyGroups data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <OptionCards data={managementData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={useCasesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData as ProcedureDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <EnquiryTabs data={enquiryData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;

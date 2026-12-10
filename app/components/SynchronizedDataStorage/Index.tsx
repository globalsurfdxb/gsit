import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import { TrustedbyData } from "@/app/components/common/data";
import ProblemSolution from "@/app/components/common/Sections/ProblemSolution";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import ProcedureSteps from "@/app/components/common/Sections/ProcedureSteps";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
// Sections only this page uses
import SyncVsBackup from "./Sections/SyncVsBackup";
import OptionsTable from "./Sections/OptionsTable";
import ResponsibilityTable from "./Sections/ResponsibilityTable";
import {
  backupData,
  bannerData,
  ctaData,
  deliverData,
  faqData,
  optionsData,
  problemsData,
  processData,
  responsibilityData,
  whyData,
} from "./data";

// Synchronized data storage page. "Book a storage assessment" scrolls to the form (#start),
// "Compare sync options" to the platform table (#options).
const Index = () => (
  <>
    <BannerMain bannerData={bannerData} descstyle="max-w-[60ch]" desktopOverlay />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <ProblemSolution data={problemsData} variant="defaultBorder" subtitleClass="max-w-[56ch]" />
    <ServicesGrid data={deliverData} variant="defaultBorder" subtitleClass="max-w-[56ch]" columns={3} />
    <SyncVsBackup data={backupData} subtitleClass="max-w-[56ch]" />
    <OptionsTable id="options" data={optionsData} subtitleClass="max-w-[56ch]" />
    <ProcedureSteps data={processData} variant="defaultBorder" subtitleClass="max-w-[56ch]">
      <ResponsibilityTable data={responsibilityData} />
    </ProcedureSteps>
    <WhyMetrics data={whyData} variant="defaultBorder" subtitleClass="max-w-[56ch]" />
    <FaqSection faqHeaderData={faqData} faqData={faqData.faqData} variant="default" numberOfListLeft={5} />
    <EnquiryTabs id="start" data={ctaData} />
  </>
);

export default Index;

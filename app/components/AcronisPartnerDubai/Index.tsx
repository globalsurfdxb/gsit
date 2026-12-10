import BannerMain from "@/app/components/common/Banner/BannerMain";
import ProblemSolution from "@/app/components/common/Sections/ProblemSolution";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import CtaBand from "@/app/components/common/Sections/CtaBand";
import TechMediumSection from "@/app/components/common/TableComparison/CompareTable";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import { FORM_ID } from "@/app/components/common/acronics/shared";
import {
  bannerData,
  problemData,
  capabilitiesData,
  capabilitiesCta,
  modelsData,
  dataResidencyData,
  whyData,
  faqHeaderData,
  enquiryData,
} from "./data";

// Acronis partner page, built from the shared sections; every button opens the quote form at the bottom (id "get-started")
const Index = () => (
  <>
    <BannerMain bannerData={bannerData} descstyle="max-w-[60ch]" desktopOverlay />
    <ProblemSolution data={problemData} variant={"defaultBorder"} subtitleClass="max-w-[69ch]" />
    <ServicesGrid data={capabilitiesData} variant={"defaultBorder"} subtitleClass="max-w-[69ch]" columns={3}>
      <CtaBand data={capabilitiesCta} />
    </ServicesGrid>
    <TechMediumSection data={modelsData} variant={"defaultBorder"} subtitleClass="max-w-[69ch]" columnwidth={{ base: "200px", lg: "30%" }} />
    <ServicesGrid data={dataResidencyData} variant={"defaultBorder"} subtitleClass="max-w-[76ch]" columns={3} />
    <WhyMetrics data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[76ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <EnquiryTabs data={enquiryData} id={FORM_ID} />
  </>
);

export default Index;

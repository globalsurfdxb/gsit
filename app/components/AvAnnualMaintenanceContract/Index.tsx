import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import OverviewBento, { type BentoData } from "@/app/components/common/Sections/OverviewBento";
import CoverageTabs, { type CoverageTabsData } from "./Sections/CoverageTabs";
import PlanCards, { type PlanCardsData } from "./Sections/PlanCards";
import ServiceLevels, { type ServiceLevelsData } from "./Sections/ServiceLevels";
import TrustedBy from "@/app/components/common/TrustedBy";
import { TrustedbyData } from "@/app/components/common/data";
// Sections shared with the AV consulting page
import SpaceCards, { type SpaceCardsData } from "@/app/components/AvConsultingDesign/Sections/SpaceCards";
import ProcessOutputs, { type ProcessOutputsData } from "@/app/components/AvConsultingDesign/Sections/ProcessOutputs";
import WhyCertified, { type WhyCertifiedData } from "@/app/components/AvConsultingDesign/Sections/WhyCertified";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data.json";

const data = fillPortfolio(rawData);

// AV annual maintenance contract (AMC) page. Same layout family as the AV consulting and AV programming pages.
const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData as BannerData} descstyle="max-w-[47ch] lg:max-w-[62ch]" desktopOverlay mobileImageHeight={340} mobileImagePosition="center top" />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <OverviewBento data={data.overviewData as BentoData} variant={"subtitleBorder"} subtitleClass="max-w-[110ch]" />
    <CoverageTabs data={data.coverageData as CoverageTabsData} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <PlanCards id="plans" data={data.plansData as PlanCardsData} variant={"subtitleBorder"} subtitleClass="max-w-[110ch]" />
    <ServiceLevels data={data.serviceLevelsData as ServiceLevelsData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[60ch]" />
     <SpaceCards data={data.useCasesData as SpaceCardsData} variant={"default"} subtitleClass="max-w-[60ch]" />
    <ProcessOutputs data={data.processData as ProcessOutputsData} variant={"subtitleBorder"} subtitleClass="max-w-[110ch]" />
    <WhyCertified data={data.whyGsitData as WhyCertifiedData} variant={"default"} subtitleClass="max-w-[60ch]" />
    {/* "What is not included" in What's covered links here */}
    <div id="faq-scope" className="scroll-mt-4">
      <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    </div>
    <EnquiryTabs id="contact" data={{ ...(data.ctaData as EnquiryTabsData), formKey: "service_tabbed_enquiry" }} />
  </>
);

export default Index;

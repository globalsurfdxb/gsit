import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import OverviewBento, { type BentoData } from "@/app/components/common/Sections/OverviewBento";
import TrustedBy from "@/app/components/common/TrustedBy";
import { TrustedbyData } from "@/app/components/common/data";
// Column layout shared with the AV consulting page
import FactorGroups, { type FactorGroupsData } from "@/app/components/AvConsultingDesign/Sections/FactorGroups";
import BenefitGrid, { type BenefitGridData } from "@/app/components/AvConsultingDesign/Sections/BenefitGrid";
import SpaceCards, { type SpaceCardsData } from "@/app/components/AvConsultingDesign/Sections/SpaceCards";
import ProcessOutputs, { type ProcessOutputsData } from "@/app/components/AvConsultingDesign/Sections/ProcessOutputs";
import WhyCertified, { type WhyCertifiedData } from "@/app/components/AvConsultingDesign/Sections/WhyCertified";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data.json";

const data = fillPortfolio(rawData);

// AV installation & integration services page. Same layout family as the AV consulting page.
const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData as BannerData} descstyle="max-w-[62ch]" desktopOverlay mobileImageRatio="716/732" mobileImagePosition="center 30%" />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <OverviewBento data={data.overviewData as BentoData} variant={"subtitleBorder"} subtitleClass="max-w-[110ch]" />
    <FactorGroups id="programming" data={data.installationData as FactorGroupsData} variant={"subtitle"} subtitleClass="max-w-[110ch]" groupHeadings hideUrls />
    <BenefitGrid data={data.principlesData as BenefitGridData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[60ch]" />
     <SpaceCards data={data.useCasesData as SpaceCardsData} variant={"default"} subtitleClass="max-w-[60ch]" hideUrls />
    <ProcessOutputs data={data.processData as ProcessOutputsData} variant={"subtitleBorder"} subtitleClass="max-w-[110ch]" />
    <WhyCertified data={data.whyGsitData as WhyCertifiedData} variant={"default"} subtitleClass="max-w-[60ch]" />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    <EnquiryTabs id="contact" data={{ ...(data.ctaData as EnquiryTabsData), formKey: "service_tabbed_enquiry" }} />
  </>
);

export default Index;

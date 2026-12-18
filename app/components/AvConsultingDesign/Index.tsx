import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import OverviewBento, { type BentoData } from "@/app/components/common/Sections/OverviewBento";
import TrustedBy from "@/app/components/common/TrustedBy";
import { TrustedbyData } from "@/app/components/common/data";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import FactorGroups, { type FactorGroupsData } from "./Sections/FactorGroups";
import ServiceStages, { type ServiceStagesData } from "./Sections/ServiceStages";
import SpaceCards, { type SpaceCardsData } from "./Sections/SpaceCards";
import ProcessOutputs, { type ProcessOutputsData } from "./Sections/ProcessOutputs";
import BenefitGrid, { type BenefitGridData } from "./Sections/BenefitGrid";
import WhyCertified, { type WhyCertifiedData } from "./Sections/WhyCertified";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import rawData from "./data.json";

const data = fillPortfolio(rawData);

// AV consulting & design services page. Same layout family as the other AV solution pages (e.g. Townhall).
const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData as BannerData} descstyle="max-w-[62ch]" desktopOverlay />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <OverviewBento data={data.whyData as BentoData} variant={"subtitleBorder"} subtitleClass="max-w-[110ch]" />
    <FactorGroups data={data.approachData as FactorGroupsData} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <ServiceStages id="services" data={data.servicesData as ServiceStagesData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[60ch]" hideUrls />
    <SpaceCards data={data.spacesData as SpaceCardsData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[60ch]" hideUrls />
    <ProcessOutputs data={data.processData as ProcessOutputsData} variant={"subtitleBorder"} subtitleClass="max-w-[110ch]" />
    <BenefitGrid data={data.benefitsData as BenefitGridData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[60ch]" />
    <WhyCertified data={data.whyGsitData as WhyCertifiedData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[60ch]" />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    <EnquiryTabs id="contact" data={{ ...(data.ctaData as EnquiryTabsData), formKey: "service_tabbed_enquiry" }} />
  </>
);

export default Index;

import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "@/app/components/common/Testimonials";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import ContactCta, { type FeatureItem as CtaData } from "@/app/components/common/Banner/FooterCta";
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
// Sections shared with the ballroom AV page
import PartnerGroups, { type PartnerGroupsData } from "@/app/components/common/AvSections/PartnerGroups";
import ProblemSolution, { type ProblemsDataType } from "@/app/components/common/AvSections/ProblemSolution";
import WhyChooseUs, { type WhyDataType } from "@/app/components/common/AvSections/WhyChooseUs";
import DeploymentStages, { type DeploymentDataType } from "@/app/components/common/AvSections/DeploymentStages";
import OverviewFlow, { type OverviewFlowData } from "@/app/components/common/AvSections/OverviewFlow";
import RoomSystems, { type RoomSystemsData } from "@/app/components/common/AvSections/RoomSystems";
import ComponentTabs, { type ComponentTabsData } from "./Sections/ComponentTabs";
import Capabilities, { type CapabilitiesData } from "./Sections/Capabilities";
import AmcSection, { type AmcData } from "@/app/components/common/AvSections/AmcSection";
import RelatedCards, { type RelatedCardsData } from "@/app/components/common/Sections/RelatedCards";
import rawData from "./data.json";

const data = fillPortfolio(rawData);

const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData as BannerData} descstyle="max-w-[52ch]" desktopOverlay />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <OverviewFlow data={data.overviewData as OverviewFlowData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <RoomSystems data={data.roomsData as RoomSystemsData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <ComponentTabs data={data.componentsData as ComponentTabsData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <PartnerGroups data={data.partnersData as PartnerGroupsData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <Capabilities data={data.capabilitiesData as CapabilitiesData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <ProblemSolution data={data.problemsData as ProblemsDataType} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <Testimonials data={testimonialsData.review} header={data.reviewsHeader} />
    <WhyChooseUs data={data.whyData as WhyDataType} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <DeploymentStages data={data.deploymentData as DeploymentDataType} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <AmcSection data={data.amcData as AmcData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    <div id="contact" className="scroll-mt-8">
      <ContactCta data={data.ctaData as CtaData} descclass="max-w-[56ch]" sectionspace="pt-[calc((100vw-32px)*0.707+16px)] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[135.5px]" />
    </div>
    <RelatedCards data={data.relatedData as RelatedCardsData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
  </>
);

export default Index;

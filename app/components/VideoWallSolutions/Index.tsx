import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Overview from "../common/Boxgrid/GridwithImageCard";
import WallTypes from "@/app/components/common/AvSections/RoomSystems";
import Uses from "@/app/components/common/ImageCard";
import Components from "@/app/components/common/TabCard/TabCards";
import HowItWorks from "@/app/components/common/AvSections/OverviewFlow";
import PartnerGroups from "@/app/components/common/AvSections/PartnerGroups";
import DeploymentStages from "@/app/components/common/AvSections/DeploymentStages";
import ProblemSolution from "@/app/components/common/AvSections/ProblemSolution";
import Testimonials from "@/app/components/common/Testimonials";
import WhyChooseUs from "@/app/components/common/AvSections/WhyChooseUs";
import AmcSection from "@/app/components/common/AvSections/AmcSection";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import ContactCta from "@/app/components/common/Banner/FooterCta";
import RelatedCards from "@/app/components/common/Sections/RelatedCards";
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import {
  bannerData, overviewData, wallTypesData, usesData, componentsData, howItWorksData, partnersData, deploymentData,
  problemsData, reviewsHeader, whyData, amcData, faqHeaderData, contactCtaData, relatedData,
} from "./data";

const Index = () => {
  return (
    <>
      <BannerMain bannerData={bannerData} classpointdes="lg:w-[185px] 3xl:w-[201px]" descstyle="max-w-[60ch]" padding={'pt-[332px]   pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[128px]  3xl:py-[136px]'} />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <Overview data={overviewData} variant={'subtitleBorder'} />
      <WallTypes id="walls" label="Video wall types" data={wallTypesData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
      <div id="uses" className="scroll-mt-8">
        <Uses data={usesData} variant="defaultBorder" subtitleClass="max-w-[52ch]" gridclass={4} />
      </div>
      <div id="components" className="scroll-mt-8">
        <Components data={componentsData} gridcount="4" variant="defaultBorder" subtitleClass="max-w-[52ch]" />
      </div>
      <HowItWorks data={howItWorksData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
      <PartnerGroups data={partnersData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
      <DeploymentStages data={deploymentData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
      <ProblemSolution data={problemsData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
      <Testimonials data={testimonialsData.review} header={reviewsHeader} />
      <WhyChooseUs data={whyData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
      <AmcSection data={amcData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant="default" numberOfListLeft={5} />
      <div id="contact" className="scroll-mt-8">
        <ContactCta data={contactCtaData} descclass="max-w-[56ch]" sectionspace="pt-[calc((100vw-32px)*0.806+16px)] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[135.5px]" />
      </div>
      <RelatedCards data={relatedData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
    </>
  );
};

export default Index;

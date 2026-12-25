import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Overview from "@/app/components/common/Boxgrid/GridwithImageCard";
import IconCardGrid from "@/app/components/common/IconCardGrid";
import HowWeWork from "@/app/components/common/Numbox/NumberBox";
import CostFactors from "@/app/components/common/Comparison";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import ContactCta from "@/app/components/common/Banner/FooterCta";
import { TrustedbyData } from "@/app/components/common/data";
// Sections shared with the ballroom AV page
import WhyChooseUs from "@/app/components/common/AvSections/WhyChooseUs";
import EnvironmentTabs from "./Sections/EnvironmentTabs";
import SystemLayers from "./Sections/SystemLayers";
import Outcomes from "./Sections/Outcomes";
import FeaturedReview from "./Sections/FeaturedReview";
import PartnerBrandsSection from "../common/PartnerBrandsSection";
// Page content, typed per section; placeholders such as {years} are filled in data.ts
import { data } from "./data";

const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData} descstyle="max-w-[58ch]" desktopOverlay />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <Overview data={data.overviewData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <EnvironmentTabs data={data.environmentsData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <SystemLayers data={data.layersData} variant={"subtitle"} subtitleClass="max-w-full" />
    <Outcomes data={data.outcomesData} variant={"subtitle"} subtitleClass="max-w-full" />
    <FeaturedReview data={data.reviewsData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <WhyChooseUs data={data.whyData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
     <PartnerBrandsSection data={data.partnerBrandsData} />
     <HowWeWork
      approachData={data.processData}
      variant={"defaultBorder"}
      subtitleClass="max-w-[47ch]"
      gridclass="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 2xl:!gap-x-7.5"
    />
    <div className="same-color">
      <CostFactors competitorData={data.costData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    </div>
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    <div id="contact" className="scroll-mt-8">
      <ContactCta data={data.ctaData} descclass="max-w-[54ch]" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[135.5px]" />
    </div>
    <IconCardGrid data={data.relatedData} gridcount={4} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
  </>
);

export default Index;

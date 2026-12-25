import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import Overview, { type ITArchitectureData } from "@/app/components/common/Boxgrid/GridwithImageCard";
import EquipmentTabs, { type FeatureItem as TabsData } from "@/app/components/common/TabCard/TabCards";
import IconCardGrid, { type FeatureItem as IconGridData } from "@/app/components/common/IconCardGrid";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "@/app/components/common/Testimonials";
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import ChallengesTable, { type ChallengesTableData } from "@/app/components/common/AvSections/ChallengesTable";
import WhyChooseUs, { type WhyDataType } from "@/app/components/common/AvSections/WhyChooseUs";
import RunOfShow, { type RunOfShowData } from "./Sections/RunOfShow";
import PartnerBrandsSection, { type PartnerBrandsData } from "@/app/components/common/PartnerBrandsSection";
import { type DeploymentDataType } from "@/app/components/common/AvSections/DeploymentStages";
import HowWeWork from "@/app/components/common/AvSections/HowWeWork";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import FooterCtaWithForm, { type FeatureItem as CtaData, type CallbackFormData } from "@/app/components/common/Banner/FooterCtaWithForm";
 
import RelatedServicesSection, { type RelatedServicesData } from "@/app/components/common/AvSections/RelatedServicesSection";

import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data.json";
import {
  videoRoomLogos,
  audioDspLogos,
  displayLogos,
  controlSwitchingLogos,
  certificationLogos as certs,
} from "@/app/components/common/logos";

const data = fillPortfolio(rawData);

// Our Partners: the meeting room page's section (PartnerBrandsSection). Heading, aside and card titles
// from data.json; each card's logos the full group from common/logos.ts, then every certification.
const partnerGroups = {
  "audio-dsp": audioDspLogos,
  "cameras-streaming": videoRoomLogos,
  "displays-led": displayLogos,
  control: controlSwitchingLogos,
};
const partnerBrandsData: PartnerBrandsData = {
  tag: data.partnersHeader.tag,
  heading: data.partnersHeader.heading,
  highlightLast: data.partnersHeader.highlightLast,
  aside: {
    logo: data.partnersHeader.imageSrc,
    logoAlt: "GS.AV",
    text: data.partnersHeader.rightDescription,
  },
  groups: data.partnersCategories.map((cat) => ({
    title: cat.title,
    logos: Object.values(partnerGroups[cat.id as keyof typeof partnerGroups]),
  })),
  certTitle: "Certifications Held by Our Engineers",
  certifications: Object.values(certs), // every certification in common/logos.ts, in its order
};

const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData as BannerData} descstyle="max-w-[62ch]" desktopOverlay />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <Overview data={data.overviewData as ITArchitectureData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <div id="walkthrough" className="scroll-mt-8">
      <RunOfShow data={data.runOfShowData as RunOfShowData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[56ch]" />
    </div>
    <EquipmentTabs data={data.equipmentData as TabsData} gridcount="4" variant={"defaultBorder"} subtitleClass="max-w-[51ch] lg:max-w-[40ch] max-w-[51ch]" />
    <PartnerBrandsSection data={partnerBrandsData} />
    <IconCardGrid data={data.formatsData as IconGridData} gridcount={4} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <ChallengesTable data={data.challengesData as ChallengesTableData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] max-w-[67ch]" />
    <Testimonials data={testimonialsData.review} header={data.reviewsHeader} />
    <WhyChooseUs data={data.whyData as WhyDataType} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] max-w-[60ch]" />
    <HowWeWork data={data.deploymentData as DeploymentDataType} variant={"subtitle"} subtitleClass="max-w-[110ch]" gridCols="lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]" />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    <div id="contact" className="scroll-mt-8">
      <FooterCtaWithForm data={data.ctaData as CtaData} form={data.ctaData.form as CallbackFormData} descclass="max-w-[65ch]" sectionspace="pt-[calc((100vw-56px)*0.95)] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[135.5px]" />
    </div>


<RelatedServicesSection data={data.relatedServicesData as RelatedServicesData}   variant={'defaultBorder'} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[60ch]" />
  </>
);

export default Index;

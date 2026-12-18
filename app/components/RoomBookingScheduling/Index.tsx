import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Overview from "@/app/components/common/Boxgrid/GridwithImageCard";
import OurSolutions from "@/app/components/common/PostDevelopmentSection";
import CalendarPlatforms from "@/app/components/common/Throwdistanceguide";
import SiteReadiness from "@/app/components/ResidentItEngineerAmc/section/IconCard/IconCard";
import Rollout from "@/app/components/common/Numbox/NumberBox";
import WhyChooseUs from "@/app/components/common/WhyChooseUsSection";
import Testimonials from "@/app/components/common/Testimonials";
import TechPartners from "@/app/components/common/PartnersSlider";
import FooterCta from "@/app/components/common/Banner/FooterCta";
import FaqSection from "@/app/components/common/Faq/FaqSection";

import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import {
  bannerData,
  overviewData,
  solutionsData,
  platformsData,
  mountingData,
  rolloutData,
  whyChooseUsData,
  partnersHeaderData,
  partnerslogoData,
  recomData,
  faqHeaderData,
} from "./data";

const Index = () => {
  return (
    <>
      <BannerMain
        bannerData={bannerData}
        padding=""
        descstyle="max-w-[58ch]"
        classpointdes="lg:w-[185px] 3xl:w-[201px]"
      />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <Overview data={overviewData} variant={"defaultBorder"} subtitleClass="" cardType="two" />
      <OurSolutions
        data={solutionsData}
        variant={"defaultBorder"}
        subtitleClass="lg:max-w-[38ch] xl:max-w-[50ch]"
        imagePosition="center"
      />
      <CalendarPlatforms data={platformsData} variant={"subtitle"} classdesc="max-w-[65ch]" />
      <SiteReadiness data={mountingData} variant={"subtitle"} />
      <Rollout approachData={rolloutData} variant={"subtitleBorder"} />
      <WhyChooseUs data={whyChooseUsData} variant={"subtitle"} subtitleClass="max-w-full" />
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
      <TechPartners headerData={partnersHeaderData} variant={"default"} logo={partnerslogoData} />
      <FooterCta data={recomData} descclass="max-w-[65ch]" />
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    </>
  );
};

export default Index;

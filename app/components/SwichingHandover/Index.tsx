
import SwitchingHero from './Sections/switching-hero/SwitchingHero';
import ClientSuccessSlider from '../common/Slider/ClientSuccessSlider';
import Timeline from './Sections/Timeline';
import  WhyStay from './Sections/WhyStay';
import AssetsGrid from './Sections/AssetsGrid';
import HandoverSteps from './Sections/handover-steps/HandoverSteps';
import TechPartners from "@/app/components/common/PartnersSlider";
import Theproblem from "../common/IconCardGrid";
import FaqSection from '@/app/components/common/Faq/FaqSection';
import BannerMain from "@/app/components/common/Banner/BannerMain";
import { clientSuccessData } from "@/app/components/common/data";
import { bannerData,freeAssessmentData,handoverData,whyStayData,partnersData,timelineData,parnerpoints,assetsData,logoData,SectionHeaderData, faqHeaderData } from "./data";

// Each section is its own rounded white card; the (user) layout puts the gap between them.
const Index = () => {
  return (
    <>
      <BannerMain bannerData={bannerData} descstyle="max-w-[62ch]" desktopOverlay />
      <div className="title-primary">
        <Theproblem data={SectionHeaderData} variant={'subtitle'} gridcount={4} subtitleClass="max-w-full" redtheme={true} />
      </div>
      <HandoverSteps data={handoverData} variant={'subtitle'} subtitleClass="max-w-full" containertopline={true} />
      <Timeline data={timelineData} variant={'subtitle'} subtitleClass="max-w-full" containertopline={true} />
      <AssetsGrid data={assetsData} variant={'subtitle'} subtitleClass="max-w-full" containertopline={true} />
      <WhyStay data={whyStayData} variant={'default'} subtitleClass="lg:max-w-[32ch] xl:max-w-[67ch]" containertopline={true} />
      <ClientSuccessSlider data={clientSuccessData} rounded={true} />
      <TechPartners headerData={partnersData} variant={'defaultBorder'} subtitleClass="max-w-[44ch]" parnerpoints={parnerpoints} logo={logoData} imgheight=' 3xl:mt-[10px] 3xl:mb-6 h-[38px] lg:h-[50px] 2xl:h-[112px]' />
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'} containertopline={true} />
      <SwitchingHero data={freeAssessmentData} id="free-assessment" />
    </>
  );
};

export default Index;

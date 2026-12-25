
import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "../common/Testimonials";
import FooterCta from "../common/Banner/FooterCta";
import FaqSection from '@/app/components/common/Faq/FaqSection';
import Overview from "@/app/components/common/BannerDesc";
import Usecase from "@/app/components/common/TabCard/GridCard";
import Howitorks from '@/app/components/common/GridNumber';
import TechnicalCapabilities from '@/app/components/common/CardSectionLte';
import WhyGsit from '@/app/components/common/GridThree/gridspace';
import TechPartners from "@/app/components/common/PartnersSlider";
import RoomFit from "./Sections/RoomFit";



import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import { bannerData, recomData, faqHeaderData, overviewData, usecaseData, roomFitItems, howitorksData, technicaldata, benefitsData, partnersHeaderData, logoData, whygsData } from "./data";
const Index = () => {
  return (
    <>
      <BannerMain bannerData={bannerData} mobileImageHeight={340} classpointdes="lg:max-w-[200px] 2xl:max-w-[240px] 3xl:max-w-[270px]" descstyle="max-w-[59ch]" padding={'pt-[341px]   pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[128px]  3xl:py-[130px]'} />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <Overview data={overviewData} mobileImageHeight={340} mobileImagePosition="top" maxw="max-w-[65ch]" spacey ="pt-[340px] pb-4 md:py-82 2xl:py-[152px]" headingAs="h2"/>
      <Usecase id="use-cases" data={usecaseData} gridcount="3" subtitleClass='max-w-[160ch]' variant={'subtitleBorder'} />
      <RoomFit data={roomFitItems} variant={'subtitleBorder'} />
      <Howitorks data={howitorksData} gridclass="grid-cols-1 md:grid-cols-2 lg:grid-cols-4  " boxheight="pt-14  xl:pt-[87px]" variant={'default'} subtitleClass='lg:max-w-[28ch]' />
      <TechnicalCapabilities data={technicaldata} variant={'subtitleBorder'} />
      <WhyGsit data={benefitsData} variant={'subtitleBorder'} />
      <TechPartners headerData={partnersHeaderData} variant={'subtitle'} logo={logoData} />
      <WhyGsit data={whygsData} variant={'subtitleBorder'} subtitleClass="max-w[200ch]" /> 
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
      <FooterCta data={recomData} descclass="max-w-[74ch]" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[215.5px]" />
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'} />

    </>
  );
};

export default Index;

import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import BiometricMethods from "@/app/components/common/ServicesCard";
import Solutions from "@/app/components/common/IconCardGrid";
import DeliveryProcess from "@/app/components/common/Numbox/NumberBox";
import Benefits from "@/app/components/ResidentItEngineerAmc/section/IconCard/IconCard";
import UseCases from "@/app/components/common/IndustriesWeServe";
import WhyChooseUs from "@/app/components/common/WhyChooseUsSection";
import Testimonials from "@/app/components/common/Testimonials";
import TechPartners from "@/app/components/common/PartnersSlider";
import FooterCta from "@/app/components/common/Banner/FooterCta";
import FaqSection from "@/app/components/common/Faq/FaqSection";

import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import {
  bannerData,
  methodsData,
  solutionsData,
  processData,
  benefitsData,
  industriesData,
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
        padding="pt-[332px] pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[128px]  3xl:py-[130px]"
        descstyle="max-w-[56ch]"
        classpointdes="lg:w-[170px]  2xl:w-[201.25px]"
        hideSideFade1300
      />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <BiometricMethods id="biometric-methods" data={methodsData} variant={"subtitle"} />
      <Solutions
        data={solutionsData}
        variant={"defaultBorder"}
        gridcount={3}
        redtheme={false}
        arrow={false}
        subtitleClass="lg:max-w-[32ch] xl:max-w-[53ch]"
      />
      <DeliveryProcess approachData={processData} variant={"subtitleBorder"} />
      <Benefits data={benefitsData} variant={"default"} subtitleClass="lg:max-w-[32ch] xl:max-w-[53ch]" />
      <UseCases data={industriesData} variant={"subtitle"} subtitleClass="max-w-[134ch]" />
      <WhyChooseUs data={whyChooseUsData} variant={"default"} subtitleClass="lg:max-w-[32ch] xl:max-w-[65ch]" />
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
      <TechPartners headerData={partnersHeaderData} variant={"default"} logo={partnerslogoData} />
      <FooterCta
        data={recomData}
        descclass="max-w-[67ch]"
        sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[212.5px]"
      />
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    </>
  );
};

export default Index;

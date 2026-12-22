 
import BannerMain from '../common/Banner/BannerMain';
import OfficeSetupSection from './Sections/OfficeSetupSection';
import ServicesGridSection from './Sections/ServicesGridSection';
import ClientSuccessSlider from '../common/Slider/ClientSuccessSlider';  
import WhyGsitDeliversSection from './Sections/WhyGsitDeliversSection';
import BusinessEnvironmentsSection from './Sections/BusinessEnvironmentsSection';
import DeliveryProcessSection from './Sections/DeliveryProcessSection';
import TrustedBy from "@/app/components/common/TrustedBy";  
import Testimonials from "../common/Testimonials";
import FooterCtaWithForm from "../common/Banner/FooterCtaWithForm";
import TalkFirstLine from "../common/Banner/TalkFirstLine";
import FaqSection from '@/app/components/common/Faq/FaqSection';
import ComparisonPartnerSection from"./Sections/ComparisonPartnerSection";
import HandoverCardsSection from"./Sections/HandoverCardsSection";

import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import { clientSuccessData } from "@/app/components/common/data";
import { BannerFormItem,handoverCardsData,comparisonPartnerData,whyGsitDeliversData,deliveryProcessData,businessEnvironmentsData,servicesGridData,officeSetupData, faqHeaderData, recomData } from "./data";
const Index = () => {
  return (
    <>
      <BannerMain bannerData={BannerFormItem} descstyle="max-w-[56ch]" desktopOverlay />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <OfficeSetupSection data={officeSetupData} variant={'subtitle'} />
      {/* Banner "Explore our solutions" scrolls here */}
      <div id="solutions" className="scroll-mt-4">
        <ServicesGridSection data={servicesGridData} variant={'default'} subtitleClass="lg:max-w-[38ch] xl:max-w-[53ch]"/>
      </div>
      <BusinessEnvironmentsSection
        data={businessEnvironmentsData}
        variant={'subtitle'}
        subtitleClass="max-w-[133ch]"
      />
      {/* Banner "See How We Deliver" scrolls here */}
      <div id="how-we-work" className="scroll-mt-4">
        <DeliveryProcessSection
          data={deliveryProcessData}
          variant={'subtitle'}
          subtitleClass="max-w-[133ch]"
        />
      </div>
      <WhyGsitDeliversSection
        data={whyGsitDeliversData}
        variant={'subtitle'}
        subtitleClass="max-w-[200ch]"
      />
      <ClientSuccessSlider data={clientSuccessData} rounded={true}/> 
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />

      <ComparisonPartnerSection
        data={comparisonPartnerData}
        variant={'default'}
        subtitleClass="max-w-[39ch]"
      />
      <HandoverCardsSection
        data={handoverCardsData}
        variant={'default'}
        subtitleClass="max-w-[40ch]"
      />
      {/* Callback form (moved here from the banner); keeps the same form key so submissions stay grouped in admin */}
      <FooterCtaWithForm
        data={recomData}
        extra={<TalkFirstLine />}
        extraAfterPoints
        form={recomData.form}
        formKey="new_office_hero_callback"
        descclass="max-w-[63ch]"
        sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135.5px]"
      />
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'} />

    </>
  );
};

export default Index;


import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import UnderstandingCybersecurity from './Sections/UnderstandingCybersecurity';
import ServiceTabs from './Sections/ServiceTabs';
import OurApproach from '@/app/components/common/GridNumber';
import WhyGsit from "../common/IconCardGrid";
import TechPartner from "@/app/components/common/PartnersSlider";
import Testimonials from "../common/Testimonials";
import FooterCta from "../common/Banner/FooterCta";
import FaqSection from '@/app/components/common/Faq/FaqSection';
import BusinessResilience from './Sections/BusinessResilience';

import { testimonialsData, TrustedbyData } from "@/app/components/common/data";
import { faqHeaderData, bannerData, whyGsitData, approachData, businessData, ctabannermData, servicesData, UnderstandingData, partnersHeaderData, TechnologyAlliancesData, centerPartnerLogos } from "./data";
const Index = () => {
  return (
    <>
      <BannerMain bannerData={bannerData} desktopOverlay = {true} hideOverlayFrom={1715} overlayFade={[{ solid: 45, end: 90 }, { from: 1024, solid: 40, end: 80 }]} useMobbannerAlt mobileImageHeight={340} mobileImagePosition="88% center" classpointdes="lg:max-w-[150px] 2xl:max-w-[170px]" descstyle="max-w-[60ch]" padding={'pt-[277px]   pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[128px]  3xl:py-[136.5px]'} />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <UnderstandingCybersecurity data={UnderstandingData} variant={'defaultBorder'} subtitleClass='lg:max-w-[30ch] xl:max-w-[45ch] 2xl:max-w-[66ch]' />
      <ServiceTabs id="services" data={servicesData} variant={'defaultBorder'} subtitleClass="max-w-[58ch]" />
      <BusinessResilience data={businessData} variant={'subtitle'} />
      <OurApproach data={approachData} variant={'subtitle'} subtitleClass='max-w-[128ch]' gridclass="grid-cols-1 md:grid-cols-2 lg:grid-cols-4  " boxheight="pt-14  xl:pt-[95px]" />
      <WhyGsit data={whyGsitData} variant={'defaultBorder'} subtitleClass="lg:max-w-[40ch] xl:max-w-[54ch]" />
      <TechPartner headerData={partnersHeaderData} variant={'subtitle'} logo={TechnologyAlliancesData} centerLogos={centerPartnerLogos} />
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
      {/* "Book a security assessment" in the services section links here */}
      <div id="contact" className="scroll-mt-4">
        <FooterCta data={ctabannermData} mobileImageHeight={340} descclass="max-w-[57ch]" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[186.5px]" />
      </div>
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'} questionHeading />


    </>
  );
};

export default Index;

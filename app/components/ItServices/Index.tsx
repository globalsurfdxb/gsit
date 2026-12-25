import BannerMain from "@/app/components/common/Banner/BannerMain"
import WhatWeOffer from "../common/IconCardGrid";
import WhoisThisFor from "./Sections/WhoisThisFor";
import TheDifference from '@/app/components/common/Comparison';
import WhyGSIT from "../common/IconbgCardGrid";
import TrustedBy from "./Sections/TrustedBy";
import Testimonials from "../common/Testimonials";
import { testimonialsData } from "@/app/components/common/data";
import { faqHeaderData, bannerData, SectionHeaderData, whygsData, rightFitData, businessFitData, diffData, differenceData, ctabannermData, partnersData, logoData, clientsHeaderData, industriesData, testimonialsHeader } from "./data";
import IndustriesWeServe from '@/app/components/common/IndustriesWeServe';
import ClientPartner from "@/app/components/common/PartnersSlider";

import CtaBanner from "../common/Banner/FooterCta";
import FaqSection from '@/app/components/common/Faq/FaqSection';
import TechPartners from "@/app/components/common/PartnersSlider";
import GsitDifference from './Sections/GsitDifference'; 
import { logosData } from "../home/data";
const Index = () => {
  return (
    <>
      <BannerMain bannerData={bannerData} descstyle="max-w-[53ch] 3xl:max-w-[42ch]" padding={'pt-[280px]   pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[128px]  3xl:pt-[165.5px] 3xl:pb-[164.5px]'} />
     <ClientPartner headerData={clientsHeaderData} variant={'default'} subtitleClass="lg:max-w-[32ch] xl:max-w-[45ch] " logo={logosData} />
           <div id="what-we-offer" className="scroll-mt-24"><WhatWeOffer data={SectionHeaderData} variant={'defaultBorder'} subtitleClass="lg:max-w-[30ch] xl:max-w-[54ch]" arrow={true} cardTitleAs="h4" /></div>
      <WhoisThisFor
        data={rightFitData}
        variant={'defaultBorder'}
        subtitleClass="lg:max-w-[30ch] xl:max-w-[50ch]"
        columnTitleAs="h3"
        columns={[
          { title: businessFitData.business.title, items: businessFitData.business.items },
          { title: businessFitData.challenges.title, items: businessFitData.challenges.items },
        ]}
      />
      <TheDifference competitorData={differenceData} variant={'subtitleBorder'} subtitleClass='' scenarioColClass="w-[132px] sm:w-[200px]" />
      <WhyGSIT sectionData={whygsData} titlebrake={'hidden'} variant={'default'} subtitleClass='lg:max-w-[30ch] xl:max-w-[57ch]' myclass="3xl:mt-8 3xl:mb-4.5" classheight="min-h-[196px] lg:min-h-[269px]" />
       
      <Testimonials data={testimonialsData.review} header={testimonialsHeader} />
      <IndustriesWeServe data={industriesData} variant={'subtitle'} />
      <TechPartners headerData={partnersData} logo={logoData} variant={'sidesubmenu'} border={true} />
       <GsitDifference data={diffData} variant={'subtitleBorder'} />
     <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'} />
    <CtaBanner data={ctabannermData} descclass="max-w-[58ch]" mobileImagePosition="top" mobileImageRatio="716/600" smoothMobileFade sectionspace="pt-[391px] pb-4 md:py-82 2xl:py-[100px]  3xl:pt-[231px] 3xl:pb-[164px]" />
      </>
  );
};

export default Index;

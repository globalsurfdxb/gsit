import Banner from "./Sections/Banner";
import CounterHome from "./Sections/CounterHome"; 
import WhatWeDo from "./Sections/WhyGsit";
import IndustriesWeServe from '@/app/components/common/IndustriesWeServe'; 
import Testimonials from "../common/Testimonials";
import KnowledgeInsights from "./Sections/KnowledgeInsights";
import ApproachSection from "./Sections/ApproachSection";
import WhyOnePartnerSection from "./Sections/WhyOnePartnerSection";
import NumberedGrid, { type NumberedGridData } from "../CctvSolutions/sections/NumberedGrid";
import Outcome from "./Sections/ImpactStats";
import TechPartner from "@/app/components/common/PartnersSlider";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import { ImpactStatsData, bannerData, gsitApproachData, whyOnePartnerData, whatGsitData, ctaData, ClienteleData, logosData, KnowledgeData, quoteFactors, faqHeaderData } from "./data";
import { statsData, testimonialsData, IndustriesHeaderData } from "@/app/components/common/data";  

import Cta from "./Sections/Cta";
const Index = () => {
  return (
    <>
      <Banner data={bannerData} />
      <CounterHome data={statsData} />
       <TechPartner headerData={ClienteleData} variant={'default'} subtitleClass="lg:max-w-[32ch] xl:max-w-[45ch] " logo={logosData} />
       <WhyOnePartnerSection data={whyOnePartnerData} variant="subtitleBorder" />
      <div id="whatwedo"> <WhatWeDo data={whatGsitData} variant={'defaultBorder'} subtitleClass="lg:max-w-[29ch]" /></div>
       <ApproachSection data={gsitApproachData } variant="subtitleBorder" /> 
      <IndustriesWeServe data={IndustriesHeaderData} variant={'subtitle'} subtitleClass="max-w-[74ch]" />
      <Outcome data={ImpactStatsData} variant={'default'} subtitleClass="lg:max-w-[36ch]" />
       <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
           {/* <NumberedGrid data={quoteFactors as NumberedGridData} gridClass="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"  variant="subtitle"/> */}
    
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={8} />
      <Cta data={ctaData} />
      {/* <div className="overflow-hidden"><KnowledgeInsights data={KnowledgeData} variant={'subtitle'} /></div> */}
    </>
  );
};

export default Index;

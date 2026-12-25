import TrustedBy from "@/app/components/common/TrustedBy";
import OurAv from '../common/TabCard/TabCards';
import BannerMain from "@/app/components/common/Banner/BannerMain";
import AvProfessionalSolutions from './Sections/AvProfessionalSolutions';
import Understanding from '../common/Boxgrid/OverviewCard';
import HowWeWork from '@/app/components/common/Numbox/NumberBox';
import Comparison from '@/app/components/common/Comparison'; 
import TechPartner from "@/app/components/common/PartnersSlider";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import Testimonials from "../common/Testimonials";
import FaqSection from '@/app/components/common/Faq/FaqSection';

import { testimonialsData, TrustedbyData } from "@/app/components/common/data";
import { bannerData, faqHeaderData, CompetitorData, ctaEnquiryData, AvProfessionalSolutionsData, TechnologyAlliancesData, partnersHeaderData, certificationsData, workData, solutionstitleData, OverviewData } from "./data";
const Index = () => (
  <>
     <BannerMain bannerData={bannerData} useMobbannerAlt classpointdes="lg:w-[200px] xl:w-[219px]"  descstyle="max-w-[56ch]" padding={'pt-[292px]   pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[114px]'}/>
    <TrustedBy TrustedbyData={TrustedbyData} />
    <Understanding data={OverviewData} variant={'subtitle'} subtitleClass='max-w-[140ch]' />
    <AvProfessionalSolutions data={AvProfessionalSolutionsData} variant={'subtitle'} />
    <OurAv sectionId="our-av-solutions" data={solutionstitleData} gridcount='4' variant={'subtitleBorder'} subtitleClass='max-w-[160ch]' />
    <Comparison competitorData={CompetitorData} variant={'subtitleBorder'} subtitleClass="" scenarioAsText />
    <HowWeWork approachData={workData} gridclass="grid-cols-1 md:grid-cols-2 lg:grid-cols-4  2xl:!gap-x-7.5   " 
    variant={'subtitleBorder'} subtitleClass="max-w[200ch]"  />
    <TechPartner headerData={partnersHeaderData} variant={'subtitle'} logo={TechnologyAlliancesData} certifications={certificationsData} />
    <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
    <EnquiryTabs id="contact" data={ctaEnquiryData} />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'}  />
  </>
);

export default Index;

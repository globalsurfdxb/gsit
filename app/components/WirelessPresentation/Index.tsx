
import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "../common/Testimonials";
import FooterCtaWithForm from "../common/Banner/FooterCtaWithForm";
import FaqSection from '@/app/components/common/Faq/FaqSection';
import Overview from "@/app/components/common/BannerDesc";
import OurServices from '@/app/components/common/IconCardGrid';
import InstallationWorkflow from '@/app/components/common/Numbox/NumberBox';
import Features from "@/app/components/common/ImageCard";
import Makingtheswitch from '@/app/components/common/Comparison';
import TechPartners from "@/app/components/common/PartnersSlider";
import WhyGsit from '@/app/components/common/GridThree/gridspace';
import PreInstallationChecklist, { type ChecklistData } from "@/app/components/common/Grid/GridcornerImage";
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import { bannerData, recomData, faqHeaderData, overviewData, servicesData, installationData, featuresData, makingswichData, partnersHeaderData, partnerslogoData, whygsData, checklistData } from "./data";
const Index = () => {
  return (
    <>
      <BannerMain bannerData={bannerData} useMobbannerAlt desktopOverlay classpointdes="lg:max-w-[210px] 2xl:max-w-[216px]" descstyle="max-w-[59ch]" padding={'pt-[336px]   pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[128px]  3xl:py-[136.5px]'} />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <Overview data={overviewData} headingAs="h2" spacey="pt-[333px] pb-4 md:py-82 2xl:py-[152px] 3xl:py-[165px]" maxw="max-w-[64.3ch] md:max-w-[50.3ch]  lg:max-w-[64.3ch]" />
      {/* The hero's "Explore our services" button scrolls here (#services) */}
      <div id="services" className="scroll-mt-8">
        <OurServices data={servicesData} gridcount={3} variant={'subtitleBorder'} subtitleClass="lg:max-w-full" />
      </div>
      <PreInstallationChecklist data={checklistData as ChecklistData} compact variant={'defaultBorder'} subtitleClass="max-w-[30ch]" />
      <InstallationWorkflow approachData={installationData} variant={'subtitleBorder'} subtitleClass="max-w[200ch]" />
      <Features data={featuresData} variant={'subtitleBorder'} />
      <Makingtheswitch competitorData={makingswichData} variant={'subtitleBorder'} subtitleClass="" />
      <TechPartners headerData={partnersHeaderData} variant={'subtitle'} logo={partnerslogoData} />
      <WhyGsit data={whygsData} minheight="sm:min-h-[225px] 2xl:min-h-[275px] 3xl:min-h-[325px]" variant={'subtitleBorder'} subtitleClass="max-w[200ch]" />
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
      {/* The hero's "Book a site assessment" button scrolls here (#contact) */}
      <div id="contact" className="scroll-mt-8">
        <FooterCtaWithForm data={recomData} form={recomData.form} formKey="it_amc_footer_callback" floatingErrors customSubmit descclass="max-w-[74ch]" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[171.5px]" />
      </div>
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'} />
    </>
  );
};

export default Index;


import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy"; 
import WhatIsCabling from "./Sections/WhatIsCabling";
import BenefitGrid from "@/app/components/AvConsultingDesign/Sections/BenefitGrid";
import NumberedReasons from "@/app/components/common/Sections/NumberedReasons";
import OptionTabsCard from "@/app/components/common/Sections/OptionTabsCard";
import ReportCardSection from "@/app/components/common/Sections/ReportCardSection";
import IconCardsFeatured from "@/app/components/common/Sections/IconCardsFeatured";
import WhyStatsGrid from "@/app/components/common/Sections/WhyStatsGrid";
import GroupedCards from "@/app/components/common/Sections/GroupedCards";
import FooterCta from "@/app/components/common/Banner/FooterCta";
import ContactStrip from "@/app/components/common/Sections/ContactStrip";
import TechPartners from "@/app/components/common/PartnersSlider";
import FaqSection from '@/app/components/common/Faq/FaqSection';
import { TrustedbyData } from "@/app/components/common/data";
import { bannerData, whatIsCablingData, servicesProvideData, upgradeMilestonesData, cableChoiceData, qualityVerifyData, handoverData, whyChooseData, pricingFactorsData, cablingTypesData, ctaBannerData, partnersData, logoData, faqHeaderData } from "./data";
const Index = () => {
  return (
    <>
      <BannerMain bannerData={bannerData} useMobbannerAlt classpointdes="lg:max-w-[205px] 2xl:max-w-[206px]"  descstyle="max-w-[62ch]" padding={'pt-[332px]   pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[128px]  3xl:py-[130px]'} />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <WhatIsCabling data={whatIsCablingData} variant={'subtitle'} subtitleClass="max-w-[133ch]" />
      <BenefitGrid data={servicesProvideData} variant={"defaultBorder"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[60ch]" />
      <NumberedReasons data={upgradeMilestonesData} variant={"subtitle"} subtitleClass="max-w-[60ch]" />
      {/* "Compare cable types" in the banner links here */}
      <div id="cable-types" className="scroll-mt-8">
        <OptionTabsCard data={cableChoiceData} renderAllPanels variant={"subtitle"} subtitleClass="max-w-[60ch]" />
      </div>
      <ReportCardSection data={qualityVerifyData} variant={"subtitle"} subtitleClass="max-w-[64ch]" />
      <IconCardsFeatured data={handoverData} variant={"subtitle"} subtitleClass="max-w-[60ch]"/>
      <WhyStatsGrid data={whyChooseData} variant={"subtitle"} subtitleClass="max-w-[60ch]" />
      <WhyStatsGrid data={pricingFactorsData} variant={"subtitle"} subtitleClass="max-w-[60ch]" />
      <TechPartners headerData={partnersData} variant={'subtitle'} logo={logoData} />
      <GroupedCards data={cablingTypesData} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'} />
      {/* Target of the "#contact" buttons (banner, upgrade, pricing) */}
      <div id="contact" className="scroll-mt-8">
        <FooterCta data={ctaBannerData} descclass="max-w-[62ch]" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135px]" />
      </div>
      <ContactStrip />
       
    </>
  );
};

export default Index;

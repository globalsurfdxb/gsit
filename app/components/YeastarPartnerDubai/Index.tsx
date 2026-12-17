import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the other partner pages
import OverviewBento, { type BentoData } from "@/app/components/common/Sections/OverviewBento";
import ServicesGrid, { type ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import OptionCards, { type OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import ProcedureSteps, { type ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import WhyPartner, { type WhyPartnerDataType } from "@/app/components/common/Sections/WhyPartner";
import RangeTabs, { type RangeTabsData } from "./Sections/RangeTabs";
import AmcBand from "./Sections/AmcBand";
import ContactCta from "./Sections/ContactCta";
import {
  bannerData,
  overviewData,
  rangeData,
  integrationsData,
  upgradeData,
  servicesData,
  procedureData,
  amcData,
  whyData,
  faqHeaderData,
  ctaData, 
} from "./data";

// Yeastar partner page: links to every Yeastar PBX, module, gateway and Linkus product page
const Index = () => (
  <>
    <BannerMain bannerData={bannerData as FeatureItem} descstyle="max-w-[60ch]"
      customFade="linear-gradient(90deg, #fff 0%, #fff 40%, rgb(255 255 255 / 85%) 52%, rgb(255 255 255 / 0) 64%)" />
    <OverviewBento data={overviewData as BentoData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <RangeTabs data={rangeData as RangeTabsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={integrationsData as ServicesDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <OptionCards data={upgradeData as OptionCardsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData as ServicesDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData as ProcedureDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]">
      <AmcBand data={amcData} />
    </ProcedureSteps>
    <WhyPartner data={whyData as WhyPartnerDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <ContactCta data={ctaData} /> 
  </>
);

export default Index;

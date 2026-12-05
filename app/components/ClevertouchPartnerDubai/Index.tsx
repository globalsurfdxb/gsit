import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the MAXHUB, Barco and Biamp partner pages
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import ProcedureSteps from "@/app/components/common/Sections/ProcedureSteps";
import BarcoCta from "@/app/components/common/Sections/BarcoCta";
import KpiTrust from "@/app/components/MaxhubPartnerDubai/Sections/KpiTrust";
// Icon card grid shared with the product pages
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import CategoryCards from "./Sections/CategoryCards";
import {
  bannerData,
  whyClevertouchData,
  rangeData,
  includedData,
  servicesData,
  procedureData,
  whyData,
  faqHeaderData,
  ctaData,
} from "./data";

// Clevertouch partner page: the category cards link to the Clevertouch display range and to digital signage
const Index = () => (
  <>
    <BannerMain bannerData={bannerData} descstyle="max-w-[60ch]" desktopOverlay />
    <OverviewBento data={whyClevertouchData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CategoryCards data={rangeData} />
    <FeatureGrid data={includedData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <KpiTrust data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={4} />
    <BarcoCta data={ctaData} />
  </>
);

export default Index;

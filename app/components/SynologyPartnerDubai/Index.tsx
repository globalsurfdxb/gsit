import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the other partner pages
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import OptionCards from "@/app/components/common/Sections/OptionCards";
import ProcedureSteps from "@/app/components/common/Sections/ProcedureSteps";
import BarcoCta from "@/app/components/common/Sections/BarcoCta";
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
// Range tabs and software cards from the MAXHUB partner page (same design family)
import ProductRange from "@/app/components/MaxhubPartnerDubai/Sections/ProductRange";
import SoftwareGrid from "@/app/components/MaxhubPartnerDubai/Sections/SoftwareGrid";
import SeriesCompare from "./Sections/SeriesCompare";
import TrustStrip from "./Sections/TrustStrip";
import {
  bannerData,
  whySynologyData,
  rangeData,
  compareData,
  softwareData,
  projectsData,
  servicesData,
  procedureData,
  trustData,
  faqHeaderData,
  ctaData,
} from "./data";

// Synology partner page: the range tabs link to every Synology NAS product page (/store/nas/synology/*)
const Index = () => (
  <>
    <BannerMain bannerData={bannerData} descstyle="max-w-[60ch]" desktopOverlay />
    <OverviewBento data={whySynologyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProductRange data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <SeriesCompare data={compareData} />
    <SoftwareGrid data={softwareData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <OptionCards data={projectsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]">
      <TrustStrip data={trustData} />
    </ProcedureSteps>
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <BarcoCta data={ctaData} />
  </>
);

export default Index;

import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same layout as the other Huawei category pages
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import ProcedureSteps, { type ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import FilterCatalogue from "@/app/components/common/Sections/FilterCatalogue";
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import OptionCards from "@/app/components/common/Sections/OptionCards";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import {
  bannerData,
  whyData,
  catalogueData,
  managementData,
  useCasesData,
  procedureData,
  faqHeaderData,
  enquiryData,
  footNote,
} from "./data";

// Huawei security category page: links to every HiSecEngine firewall under /store/next-generation-firewall-products/huawei
const Index = () => (
  <>
    <BannerMain bannerData={bannerData as FeatureItem} descstyle="max-w-[60ch]" desktopOverlay />
    <OverviewBento data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FilterCatalogue
      id="range"
      data={catalogueData}
      variant={"defaultBorder"}
      subtitleClass="max-w-[52ch]"
      enquireHref="#start"
      imageAspect="aspect-[720/472]"
    />
    <OptionCards data={managementData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={useCasesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData as ProcedureDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <EnquiryTabs data={enquiryData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;

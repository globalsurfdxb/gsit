import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same flow as the Yealink category page, with the filterable catalogue from the Huawei IdeaHub page
import WaysCards from "@/app/components/common/Sections/WaysCards";
import FilterCatalogue from "@/app/components/common/Sections/FilterCatalogue";
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import { bannerData, waysData, catalogueData, featuresData, faqHeaderData, enquiryData, footNote } from "./data";

// Neat category page: links to every Neat product page under /store/video-conferencing-devices/neat
const Index = () => (
  <>
    <BannerMain bannerData={bannerData} descstyle="max-w-[60ch]" desktopOverlay />
    <WaysCards data={waysData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FilterCatalogue
      id="catalogue"
      data={catalogueData}
      variant={"defaultBorder"}
      subtitleClass="max-w-[52ch]"
      enquireHref="#start"
      imageAspect="aspect-[4/3]"
    />
    <FeatureGrid data={featuresData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <EnquiryTabs data={enquiryData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;

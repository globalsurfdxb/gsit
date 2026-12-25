import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import { TrustedbyData } from "@/app/components/common/data";
import ContrastTable from "@/app/components/common/Sections/ContrastTable";
import ControlFlow from "@/app/components/common/Sections/ControlFlow";
import DayTimeline from "@/app/components/common/Sections/DayTimeline";
// Column layout shared with the AV consulting and AV programming pages
import FactorGroups from "@/app/components/AvConsultingDesign/Sections/FactorGroups";
import SpaceCards from "@/app/components/AvConsultingDesign/Sections/SpaceCards";
import ProcessOutputs from "@/app/components/AvConsultingDesign/Sections/ProcessOutputs";
import WhyCertified from "@/app/components/AvConsultingDesign/Sections/WhyCertified";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import {
  bannerData,
  compareData,
  ctaData,
  dayData,
  faqData,
  flowData,
  includedData,
  processData,
  spacesData,
  whyData,
} from "./data";

// AV control & room automation page. Same layout family as the AV programming page.
const Index = () => (
  <>
    {/* Dark boardroom photo: charcoal fade instead of the default navy */}
    <BannerMain bannerData={bannerData} darkMode darkModeDesktopOnly darkTone="#22242c" desktopOverlay descstyle="max-w-[62ch]" />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <ContrastTable data={compareData} variant="subtitleBorder" subtitleClass="max-w-[110ch]" />
    <FactorGroups id="included" data={includedData} variant="subtitleBorder" subtitleClass="max-w-[110ch]" />
    <ControlFlow data={flowData} variant="subtitleBorder" subtitleClass="max-w-[110ch]" />
    <DayTimeline data={dayData} variant="subtitleBorder" subtitleClass="max-w-[110ch]" />
    <SpaceCards data={spacesData} variant="default" subtitleClass="max-w-[60ch]" />
    <ProcessOutputs data={processData} variant="subtitleBorder" subtitleClass="max-w-[110ch]" />
    <WhyCertified data={whyData} variant="default" subtitleClass="max-w-[60ch]" />
    <FaqSection faqHeaderData={faqData} faqData={faqData.faqData} variant="default" numberOfListLeft={5} />
    <EnquiryTabs id="start" data={ctaData} />
  </>
);

export default Index;

import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import RelatedCards from "@/app/components/common/Sections/RelatedCards";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import ContrastTable from "@/app/components/common/Sections/ContrastTable";
import { ListCardRow } from "@/app/components/common/Sections/ListCards";
import WaysCards from "@/app/components/common/Sections/WaysCards";
import ChecklistColumns from "@/app/components/common/Sections/ChecklistColumns";
import CtaBand from "@/app/components/common/Sections/CtaBand";
import { Linked } from "@/app/components/common/TextLinks";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import { Overview, Process } from "./Sections/SiraSections";
import {
  bannerData,
  clientLogos,
  overviewData,
  whoData,
  whoNote,
  whoBand,
  requirementsData,
  processData,
  drawingsData,
  drawingsLists,
  drawingsRule,
  existingData,
  costData,
  costBand,
  whyData,
  relatedData,
  faqHeaderData,
  enquiryData,
} from "./data";

// SIRA-approved CCTV page, laid out as in the handoff (SIRA-Approved CCTV GS IT files/index.html).
// Shared sections where one fits; Overview and Process are page-specific (./Sections/SiraSections).
// Extra content under a shared section sits in the same white panel, pulled up under it.
const Index = () => (
  <>
    <BannerMain bannerData={fillPortfolio(bannerData)} descstyle="max-w-[62ch]" desktopOverlay />
    <TrustedBy TrustedbyData={clientLogos} label="Our clients" logoClass="h-[30px] w-[100px] lg:h-[38px] lg:w-[125px] object-contain mx-auto" />
    <Overview data={overviewData} />
    <div id="who" className="scroll-mt-4 rounded-2xl bg-white">
      <RelatedCards data={whoData} variant="subtitle" gridClass="lg:grid-cols-4" />
      <div className="container -mt-10 pb-82">
        <p className="text-16 text-paragraph lg:text-18">
          <Linked value={whoNote} />
        </p>
        <CtaBand data={whoBand} className="mt-6" />
      </div>
    </div>
    <div id="requirements" className="scroll-mt-4">
      <ServicesGrid data={requirementsData} variant="subtitle" columns={3} />
    </div>
    <Process data={processData} />
    <div id="drawings" className="scroll-mt-4 rounded-2xl bg-white">
      <ContrastTable data={drawingsData} variant="subtitle" />
      <div className="container -mt-10 pb-82">
        <ListCardRow items={drawingsLists} />
        <CtaBand data={drawingsRule} className="mt-6" />
      </div>
    </div>
    <div id="existing" className="scroll-mt-4">
      <WaysCards data={existingData} variant="subtitle" />
    </div>
    <div id="cost" className="scroll-mt-4 rounded-2xl bg-white">
      <ChecklistColumns data={costData} variant="subtitle" />
      <div className="container -mt-10 pb-82">
        {/* Small screens: the section's bottom padding is only 26px, so the band needs its own gap (16px below the cards' panel) */}
        <CtaBand data={costBand} className="mt-7.5 lg:mt-0" />
      </div>
    </div>
    <div id="why" className="scroll-mt-4">
      <ServicesGrid data={whyData} variant="subtitle" columns={3} />
    </div>
    <RelatedCards data={relatedData} variant="subtitle" />
    <div id="faqs" className="rounded-2xl bg-white">
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    </div>
    <EnquiryTabs id="enquiry" data={enquiryData} />
  </>
);

export default Index;

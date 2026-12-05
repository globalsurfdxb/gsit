import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import { Maintenance, Inclusions, Plans, SiraTable, Visits, Problems, Why, RelatedBox } from "./Sections/AmcSections";
import QuoteForm from "./Sections/QuoteForm";
import {
  bannerData,
  clientLogos,
  maintenanceData,
  inclusionsData,
  plansData,
  siraData,
  visitsData,
  problemsData,
  whyData,
  faqHeaderData,
  relatedLinks,
  quoteData,
} from "./data";

// CCTV AMC and maintenance page, laid out as in the "GS IT Service Pages" handoff
const Index = () => (
  <>
    <BannerMain bannerData={fillPortfolio(bannerData)} descstyle="max-w-[62ch]" desktopOverlay />
    <TrustedBy TrustedbyData={clientLogos} label="Our clients" />
    <Maintenance data={maintenanceData} />
    <Inclusions data={inclusionsData} />
    <Plans data={plansData} />
    <SiraTable data={siraData} />
    <Visits data={visitsData} />
    <Problems data={problemsData} />
    <Why data={whyData} />
    <div className="rounded-2xl bg-white">
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
      <div className="container -mt-6 pb-82 lg:-mt-10">
        <RelatedBox title={relatedLinks.title} links={relatedLinks.links} />
      </div>
    </div>
    <QuoteForm id="amc-quote" data={quoteData} />
  </>
);

export default Index;

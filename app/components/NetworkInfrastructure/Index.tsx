import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import RoomSystems from "@/app/components/common/AvSections/RoomSystems";
import { Shell } from "@/app/components/common/Sections/Solution/ui";
import ChoiceCards from "@/app/components/common/Sections/Solution/ChoiceCards";
import CtaBand from "@/app/components/common/Sections/CtaBand";
import HighlightCompare from "@/app/components/common/Sections/Solution/HighlightCompare";
import ProcedureSteps from "@/app/components/common/Sections/ProcedureSteps";
import PartnerTiles from "@/app/components/common/Sections/Solution/PartnerTiles";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import Testimonials from "@/app/components/common/Testimonials";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
// Page's own sections: the issues checklist, and "Where to start", which no shared section has the layout for
import StrugglingWith from "./Sections/StrugglingWith";
import ServiceMatch from "./Sections/ServiceMatch";
import { data } from "./data";

// /network-solutions, built from the approved page design. Head tags and JSON-LD: ./seo.ts (printed by the route).
const Index = () => (
  <>
    {/* 49ch: the design's line breaks for the description (its 640px measure at its looser letter-spacing),
        so "Wi-Fi" and "SD-WAN" never break at the hyphen from 1024px up */}
    <BannerMain bannerData={data.bannerData} descstyle="max-w-[49ch]" tabletOverlay />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <StrugglingWith data={data.issuesData} />
    <RoomSystems data={data.overviewData} variant="defaultBorder" id="what-we-do" />
    <Shell id="solutions" head={data.solutionsHead}>
      <ChoiceCards items={data.solutions} columns={3} className="mt-52" />
      <CtaBand data={data.cablingBand} className="mt-10" />
    </Shell>
    <ServiceMatch data={data.matchData} />
    <HighlightCompare {...data.gapsData} />
    <ProcedureSteps data={data.processData} variant="defaultBorder" />
    <Shell head={data.brandsHead}>
      <PartnerTiles logos={data.brands} oneRow />
    </Shell>
    <ServicesGrid data={data.whyData} variant="defaultBorder" columns={4} />
    <Testimonials data={testimonialsData.review} header={data.reviewsHeader} />
    <FaqSection faqHeaderData={data.faqHeader} faqData={data.faqData} variant="defaultBorder" numberOfListLeft={6} />
    <EnquiryTabs id="enquiry" data={data.ctaData} />
  </>
);

export default Index;

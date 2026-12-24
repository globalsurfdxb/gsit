import { Check } from "lucide-react";
import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "@/app/components/common/Testimonials";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import TalkFirstLine from "@/app/components/common/Banner/TalkFirstLine";
import RelatedCards from "@/app/components/common/Sections/RelatedCards";
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import CapabilityOutcomes from "@/app/components/common/AvSections/CapabilityOutcomes";
import Overview from "@/app/components/common/Boxgrid/GridwithImageCard";
import RoomSystems from "@/app/components/common/AvSections/RoomSystems";
import PartnerGroups from "@/app/components/common/AvSections/PartnerGroups";
import WhyChooseUs from "@/app/components/common/AvSections/WhyChooseUs";
import DeploymentStages from "@/app/components/common/AvSections/DeploymentStages";
import AmcSection from "@/app/components/common/AvSections/AmcSection";
// Page's own sections, where no shared component has the design's layout
import ComponentTabs from "./sections/ComponentTabs";
import ProblemSolution from "./sections/ProblemSolution";
import FaqGroups from "./sections/FaqGroups";
import { data } from "./data";

// /crisis-room-av-solutions, built from the approved page design. The site's shared header, footer, banner,
// Trusted By, client reviews, enquiry form and related cards stand in for the design's own versions of them.
const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData} descstyle="max-w-[52ch]" desktopOverlay tabletOverlay />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <Overview data={data.overviewData} variant="defaultBorder" />
    <RoomSystems data={data.roomsData} variant="defaultBorder" />
    <ComponentTabs data={data.componentsData} />
    <PartnerGroups data={data.partnersData} variant="defaultBorder" />
    <CapabilityOutcomes data={data.capabilitiesData} />
    <ProblemSolution data={data.problemsData} />
    <Testimonials data={testimonialsData.review} header={data.reviewsHeader} />
    <WhyChooseUs data={data.whyData} variant="defaultBorder" />
    <DeploymentStages data={data.deploymentData} variant="defaultBorder" />
    <AmcSection data={data.amcData} variant="defaultBorder" />
    <FaqGroups data={data.faqData} />
    <EnquiryTabs
      id="contact"
      data={data.ctaData}
      afterIntro={
        <>
          <ul className="mb-6 grid gap-3">
            {data.ctaChecks.map((c) => (
              <li key={c} className="flex items-center gap-2 text-18 text-primary">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white">
                  <Check aria-hidden="true" strokeWidth={3} className="size-[11px]" />
                </span>
                {c}
              </li>
            ))}
          </ul>
          <TalkFirstLine />
        </>
      }
    />
    <RelatedCards data={data.relatedData} variant="defaultBorder" />
  </>
);

export default Index;

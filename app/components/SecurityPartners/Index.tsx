import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same sections as the Fortinet partner page
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import FamilyGroups from "@/app/components/common/Sections/FamilyGroups";
import BundleCards from "@/app/components/common/Sections/BundleCards";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import type { SecurityPartnerData } from "./types";

// Shared layout for the security partner pages and the Safetica DLP page
const Index = ({ data }: { data: SecurityPartnerData }) => (
  <>
    <BannerMain
      bannerData={data.bannerData}
      descstyle="max-w-[60ch]"
      darkMode={data.heroStyle === "dark"} darkModeDesktopOnly
      productShot={data.heroStyle === "inset"}
      desktopOverlay={data.heroStyle === "light"}
    />
    {data.whyData && <OverviewBento data={data.whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    {data.rangeData && <FamilyGroups data={data.rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    {data.licensingData && <BundleCards data={data.licensingData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    {data.howData && (
      // "How it works" button in the hero scrolls here
      <div id="how" className="scroll-mt-4">
        <ServicesGrid data={data.howData} columns={3} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
      </div>
    )}
    {data.featuresData && <ServicesGrid data={data.featuresData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    {data.deploymentData && <FamilyGroups data={data.deploymentData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    <ServicesGrid data={data.servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={data.whyGsitData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} />
    <EnquiryTabs data={data.enquiryData} />
    {data.footNote && <p className="py-2 text-center text-[13px] text-paragraph">{data.footNote}</p>}
  </>
);

export default Index;

import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import OverviewBlock from "@/app/components/CiscoProduct/Sections/OverviewBlock";
import Trust from "@/app/components/SophosProduct/Sections/Trust";
import Capabilities from "@/app/components/SophosProduct/Sections/Capabilities";
import PartnerHero from "./Sections/Hero";
import Range from "./Sections/Range";
import { heroData, trust, whySophosData, rangeData, servicesData, whyGsitData, faqHeaderData, enquiry } from "./data";

// Sophos partner page: links to every Sophos product family; sections shared with the Sophos store pages
const Index = () => (
  <>
    <PartnerHero data={heroData} />
    <Trust data={trust} label="Why buy Sophos from GS IT" />
    <Capabilities data={whySophosData} id="why-sophos" />
    <Range data={rangeData} id="range" />
    <Capabilities data={servicesData} id="services" />
    <OverviewBlock data={whyGsitData} />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant="defaultBorder" />
    <EnquiryTabs data={enquiry} id="start" />
  </>
);

export default Index;

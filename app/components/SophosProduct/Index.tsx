import FaqSection from "@/app/components/common/Faq/FaqSection";
import SpecGroups, { type SpecGroupsDataType } from "@/app/components/common/Sections/SpecGroups";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import FeatureGrid, { type FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import OverviewBlock, { type OverviewData } from "@/app/components/CiscoProduct/Sections/OverviewBlock";
import SophosHero, { type SophosHeroData } from "./Sections/Hero";
import Trust, { type TrustItem } from "./Sections/Trust";
import Capabilities, { type CapabilitiesData } from "./Sections/Capabilities";
import Related, { type SophosRelatedData } from "./Sections/Related";
import OptionCards, { type OptionCardsData } from "./Sections/OptionCards";
import WideCards, { type WideCardsData } from "./Sections/WideCards";

// Sophos store product page (e.g. /store/email-security/sophos/email, /store/endpoint-security/sophos/edr). Each product has a data file in ./products.
export interface SophosProductData {
  slug: string;
  seo: { title: string; description: string };
  name: string; // e.g. "Sophos Email"
  image: string; // product card image, also used in structured data
  category: { label: string; href: string }; // breadcrumb parent in structured data
  heroData: SophosHeroData;
  trust: TrustItem[];
  optionsData: FeatureGridData | OptionCardsData; // add-ons and included services: icon cards, or image cards in groups
  capabilitiesData: CapabilitiesData;
  fitData: OverviewData;
  cloudData?: WideCardsData; // optional wide image cards after the fit section (firewall pages: cloud and virtual options)
  specsData: SpecGroupsDataType;
  faqHeaderData: { tag: string; heading: string; highlightLast: number; faqData: { question: string; answer: string }[] };
  relatedData: SophosRelatedData;
  enquiry: EnquiryTabsData;
}

const Index = ({ data }: { data: SophosProductData }) => (
  <>
    <SophosHero data={data.heroData} />
    <Trust data={data.trust} />
    {"groups" in data.optionsData ? (
      <OptionCards data={data.optionsData} />
    ) : (
      <FeatureGrid data={data.optionsData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
    )}
    <Capabilities data={data.capabilitiesData} />
    <OverviewBlock data={data.fitData} />
    {data.cloudData && <WideCards data={data.cloudData} />}
    <SpecGroups data={data.specsData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant="defaultBorder" />
    <Related data={data.relatedData} />
    <EnquiryTabs data={data.enquiry} id="contact" />
  </>
);

export default Index;

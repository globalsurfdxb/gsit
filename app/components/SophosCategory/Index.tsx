import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import FeatureGrid, { type FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import PartnerHero, { type PartnerHeroData } from "@/app/components/SophosPartnerDubai/Sections/Hero";
import ModelGroups, { type ModelGroupsData } from "./Sections/ModelGroups";

// Sophos category page (/sophos-firewall-products, /sophos-switch, ...): navy hero, product cards in groups,
// one icon-card section, FAQ and the quote form. Each page has a data file in ./data.
export interface SophosCategoryData {
  slug: string;
  seo: { title: string; description: string; image: string };
  jsonLd: Record<string, unknown>[]; // from the handoff, with its production URLs
  hero: PartnerHeroData;
  models: ModelGroupsData;
  extra: FeatureGridData; // add-ons, management options, protection stages, power guide...
  faqHeaderData: { tag: string; heading: string; highlightLast: number; faqData: { question: string; answer: string }[] };
  enquiry: EnquiryTabsData;
}

const Index = ({ data }: { data: SophosCategoryData }) => (
  <>
    <PartnerHero data={data.hero} />
    <ModelGroups data={data.models} />
    <FeatureGrid data={data.extra} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant="defaultBorder" />
    <EnquiryTabs data={data.enquiry} id="contact" />
  </>
);

export default Index;

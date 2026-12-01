import FaqSection from "@/app/components/common/Faq/FaqSection";
import ProductHero, { type ProductHeroData } from "@/app/components/common/Sections/ProductHero";
import Quals from "@/app/components/common/Sections/Quals";
import SpecGroups, { type SpecGroupsDataType } from "@/app/components/common/Sections/SpecGroups";
import RelatedProducts, { type RelatedDataType } from "@/app/components/common/Sections/RelatedProducts";
import EnquiryForm, { type EnquiryDataType } from "@/app/components/common/Sections/EnquiryForm";
import { ModelSync } from "@/app/components/common/Sections/ModelSync";
import { qualsData, enquiryDefaults } from "@/app/components/YealinkProduct/shared";
import PerfStats, { type PerfData } from "./Sections/PerfStats";
import UpgradeCards, { type UpgradeData } from "./Sections/UpgradeCards";
import CapsGrid, { type CapsData } from "./Sections/CapsGrid";
import ToolsSplit, { type ToolsData } from "./Sections/ToolsSplit";
import { syFootNote } from "./shared";

// Shared layout for the Synology NAS product pages. Each product supplies its own data file in ./products.
export interface SynologyProductData {
  slug: string;
  seo: { title: string; description: string };
  name: string; // e.g. "Synology DS124"
  sku?: string;
  image: string; // main product image, also used in structured data and social cards
  heroData: ProductHeroData;
  perfData: PerfData; // tested performance figures
  upgradesData: UpgradeData; // add-ons sold separately
  capsData: CapsData; // suggested DSM service limits
  toolsData: ToolsData; // hypervisors or backup tools
  specsData: SpecGroupsDataType;
  faqHeaderData: {
    tag: string;
    heading: string;
    highlightLast: number;
    faqData: { question: string; answer: string }[];
  };
  relatedData: RelatedDataType;
  enquiry: Pick<EnquiryDataType, "tag" | "heading" | "highlightLast" | "text"> &
    Partial<Pick<EnquiryDataType, "submitText" | "messageLabel" | "messagePlaceholder" | "select">>;
}

const Index = ({ data }: { data: SynologyProductData }) => {
  const page = (
    <>
      <ProductHero data={data.heroData} />
      <PerfStats data={data.perfData} />
      <UpgradeCards data={data.upgradesData} />
      <CapsGrid data={data.capsData} />
      <ToolsSplit data={data.toolsData} />
      <SpecGroups data={data.specsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
      <Quals data={qualsData} />
      <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} />
      <RelatedProducts data={data.relatedData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
      <EnquiryForm data={{ ...enquiryDefaults, ...data.enquiry, product: data.name }} />
      <p className="py-2 text-center text-[13px] text-paragraph">{syFootNote}</p>
    </>
  );
  // Two-model pages (e.g. DS1525+ / DS1525neo+) share the picked model across hero, figures, spec tabs and enquiry
  const first = data.heroData.models?.options[0]?.value;
  return first ? <ModelSync initial={first}>{page}</ModelSync> : page;
};

export default Index;

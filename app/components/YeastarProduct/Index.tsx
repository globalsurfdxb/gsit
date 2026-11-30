import FaqSection from "@/app/components/common/Faq/FaqSection";
import ServicesGrid, { type ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import ProductHero, { type ProductHeroData } from "@/app/components/common/Sections/ProductHero";
import Quals from "@/app/components/common/Sections/Quals";
import SpecGroups, { type SpecGroupsDataType } from "@/app/components/common/Sections/SpecGroups";
import RelatedProducts, { type RelatedDataType } from "@/app/components/common/Sections/RelatedProducts";
import { ModelSync } from "@/app/components/common/Sections/ModelSync";
import OverviewChecks, { type OverviewChecksData } from "./Sections/OverviewChecks";
import PanelLegend, { type PanelLegendData } from "./Sections/PanelLegend";
import FeaturePlans, { type FeaturePlansData } from "./Sections/FeaturePlans";
import CompatTable, { type CompatTableData } from "./Sections/CompatTable";
import ContactCta from "@/app/components/YeastarPartnerDubai/Sections/ContactCta";
import { qualsData, ctaDefaults, footNote } from "./shared";

// Shared layout for single Yeastar product pages (/store/ip-pbx/yeastar/<slug>).
// Each product supplies its own data file in ./products.
export interface YeastarProductData {
  slug: string;
  seo: { title: string; description: string };
  name: string; // e.g. "Yeastar P550"
  sku?: string; // part number, used in structured data
  image: string; // main product image, also used in structured data and social cards
  heroData: ProductHeroData;
  featuresData: ServicesDataType;
  overviewData?: OverviewChecksData;
  modulesData?: RelatedDataType; // optional modules a board carries (expansion board pages)
  compatData?: CompatTableData; // host systems a module fits (module pages)
  panelData?: PanelLegendData;
  plansData?: FeaturePlansData;
  specsData?: SpecGroupsDataType;
  faqHeaderData: {
    tag: string;
    heading: string;
    highlightLast: number;
    faqData: { question: string; answer: string }[];
  };
  relatedData?: RelatedDataType;
  // Closing CTA band: text is required, tag/heading fall back to ctaDefaults
  enquiry: { text: string; tag?: string; heading?: string; highlightLast?: number };
  footNote?: string; // trademark line, defaults to the shared one
}

const Index = ({ data }: { data: YeastarProductData }) => {
  const page = (
  <>
    <ProductHero data={data.heroData} />
    <Quals data={qualsData} />
    <ServicesGrid data={data.featuresData} columns={3} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    {data.overviewData && <OverviewChecks data={data.overviewData} background="#f5f5f7" />}
    {data.modulesData && <RelatedProducts data={data.modulesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    {data.compatData && <CompatTable data={data.compatData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    {data.panelData && <PanelLegend data={data.panelData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    {data.plansData && <FeaturePlans data={data.plansData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    {data.specsData && <SpecGroups data={data.specsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} />
    {data.relatedData && <RelatedProducts data={data.relatedData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    {/* id="enquiry" keeps the hero "Enquire now" button working */}
    <ContactCta id="enquiry" data={{ ...ctaDefaults, ...data.enquiry }} />
   </>
  );
  // Variant chips in the hero (e.g. 4G LTE Module E/A/AU/CE) stay in step with the spec tabs
  const first = data.heroData.models?.options[0]?.value;
  return first ? <ModelSync initial={first}>{page}</ModelSync> : page;
};

export default Index;

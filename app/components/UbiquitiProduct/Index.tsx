import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the Cisco, Yealink and Logitech product pages
import ProductHero, { type ProductHeroData } from "@/app/components/common/Sections/ProductHero";
import Quals, { type QualItem } from "@/app/components/common/Sections/Quals";
import SpecGroups, { type SpecGroupsDataType } from "@/app/components/common/Sections/SpecGroups";
import RelatedProducts, { type RelatedDataType } from "@/app/components/common/Sections/RelatedProducts";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { ModelSync } from "@/app/components/common/Sections/ModelSync";
import FeatureGrid, { type FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
// Ubiquiti-only sections
import RadioBands, { type RadioBandsData } from "./Sections/RadioBands";
import DesignConnections, { type DesignConnectionsData } from "./Sections/DesignConnections";
import PolicyCards, { type PolicyCardsData } from "./Sections/PolicyCards";
import Accessories, { type AccessoriesData } from "./Sections/Accessories";
import PortPanels, { type PortPanelsData } from "./Sections/PortPanels";
import StatGroups, { type StatGroupsData } from "./Sections/StatGroups";
import { quals, footNote, type Kind } from "./shared";

// Shared layout for Ubiquiti UniFi product pages. Each product's content comes from ./products (see pack.ts).
export interface UbiquitiProductData {
  kind: Kind; // "wifi" (access points, bridge) or "switch"
  slug: string;
  seo: { title: string; description: string; ogTitle?: string; ogDescription?: string; imageAlt?: string };
  name: string; // e.g. "Ubiquiti UBB"
  sku?: string; // used in structured data
  image: string; // main product image, also used for sharing and structured data
  heroData: ProductHeroData; // heroData.models turns on the Indoor/Outdoor model switch across the page
  bandsData?: RadioBandsData; // "Radio Performance": one card per radio
  designData?: DesignConnectionsData; // "Design & Connections": port photo, port chips and tick list
  panelsData?: PortPanelsData; // switches: "Front & Rear Panels"
  perfData?: StatGroupsData; // switches: "Performance & Scale"
  featuresData?: FeatureGridData; // "Wireless features" / switches: "Network Features"
  policiesData?: PolicyCardsData; // "Guest Access & Policies"
  specsData: SpecGroupsDataType;
  accessoriesData?: AccessoriesData;
  quals?: QualItem[]; // "why buy from GS IT" strip, defaults to the Ubiquiti one
  faqHeaderData: {
    tag: string;
    heading: string;
    highlightLast: number;
    faqData: { question: string; answer: string }[];
  };
  relatedData: RelatedDataType;
  enquiryTabs: EnquiryTabsData;
  footNote?: string; // trademark line, defaults to the shared one; "" hides it
}

const Index = ({ data }: { data: UbiquitiProductData }) => {
  const accessories = data.accessoriesData && (
    <Accessories data={data.accessoriesData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
  );
  const page = (
    <>
      <ProductHero data={data.heroData} />
      {data.bandsData && <RadioBands data={data.bandsData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />}
      {data.designData && <DesignConnections data={data.designData} />}
      {data.panelsData && <PortPanels data={data.panelsData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />}
      {data.perfData && <StatGroups data={data.perfData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />}
      {data.featuresData && <FeatureGrid data={data.featuresData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />}
      {data.policiesData && <PolicyCards data={data.policiesData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />}
      {/* Switch pages show accessories before the specs, Wi-Fi pages after */}
      {data.kind === "switch" && accessories}
      <SpecGroups data={data.specsData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
      {data.kind !== "switch" && accessories}
      <Quals data={data.quals ?? quals} />
      <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant="default" />
      <RelatedProducts data={data.relatedData} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
      <EnquiryTabs data={data.enquiryTabs} />
      {(data.footNote ?? footNote) && <p className="py-2 text-center text-[13px] text-paragraph">{data.footNote ?? footNote}</p>}
    </>
  );
  // Multi-model pages (E7 Campus, E7 Audience) share the picked model across hero, radios, design and spec tabs
  const first = data.heroData.models?.options[0]?.value;
  return first ? <ModelSync initial={first}>{page}</ModelSync> : page;
};

export default Index;

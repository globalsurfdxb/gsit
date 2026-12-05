import type { ProductHeroData } from "@/app/components/common/Sections/ProductHero";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { StoryDataType } from "@/app/components/YealinkProduct/Sections/StoryBlock";
import type { SpecGroupsDataType } from "@/app/components/common/Sections/SpecGroups";
import type { RelatedDataType } from "@/app/components/common/Sections/RelatedProducts";
import type { EnquiryDataType } from "@/app/components/common/Sections/EnquiryForm";
import type { BoxListData } from "./Sections/BoxList";

// One Neat product page (/store/video-conferencing-devices/neat/<slug>), on the Yealink product page pattern
export interface NeatProductData {
  slug: string;
  seo: { title: string; description: string; ogTitle?: string; ogDescription?: string };
  name: string; // e.g. "Neat Bar Gen 2", also the enquiry form's hidden product field
  sku?: string;
  image: string; // main product image, used in structured data
  heroData: ProductHeroData;
  featuresData: FeatureGridData;
  storyData?: StoryDataType;
  boxData?: BoxListData;
  specsData?: SpecGroupsDataType;
  faqHeaderData: { tag: string; heading: string; highlightLast: number; faqData: { question: string; answer: string }[] };
  relatedData?: RelatedDataType;
  enquiry: Pick<EnquiryDataType, "text">;
}

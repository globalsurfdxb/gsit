import FaqSection from "@/app/components/common/Faq/FaqSection";
import ProductHero from "@/app/components/common/Sections/ProductHero";
import Quals from "@/app/components/common/Sections/Quals";
import SpecGroups from "@/app/components/common/Sections/SpecGroups";
import RelatedProducts from "@/app/components/common/Sections/RelatedProducts";
import EnquiryForm from "@/app/components/common/Sections/EnquiryForm";
// Icon cards with the handoff's own SVG icons
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
// Same story block and enquiry defaults as the Yealink product pages
import StoryBlock from "@/app/components/YealinkProduct/Sections/StoryBlock";
import { enquiryDefaults } from "@/app/components/YealinkProduct/shared";
import BoxList from "./Sections/BoxList";
import { neatQuals, neatFootNote } from "./shared";
import type { NeatProductData } from "./types";

// Shared layout for the Neat product pages (Yealink product page pattern). Each product has a data file in ./products.
const Index = ({ data }: { data: NeatProductData }) => (
  <>
    <ProductHero data={data.heroData} />
    <Quals data={neatQuals} />
    <FeatureGrid data={data.featuresData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    {data.storyData && <StoryBlock data={data.storyData} />}
    {data.boxData && <BoxList data={data.boxData} />}
    {data.specsData && <SpecGroups data={data.specsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} />
    {data.relatedData && <RelatedProducts data={data.relatedData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />}
    <EnquiryForm data={{ ...enquiryDefaults, ...data.enquiry, product: data.name }} />
    <p className="py-2 text-center text-[13px] text-paragraph">{neatFootNote}</p>
  </>
);

export default Index;

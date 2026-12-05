import type { ComponentProps, ComponentType } from "react";
import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import TrustedBy from "@/app/components/common/TrustedBy";
import Attention from "./Sections/Attention";
import ContactSection from "./Sections/ContactSection";
import LiveWork from "./Sections/LiveWork";
import Pricing from "./Sections/Pricing";
import RackComparison from "./Sections/RackComparison";
import RelatedServices from "./Sections/RelatedServices";
import RepairProcess from "./Sections/RepairProcess";
import Services from "./Sections/Services";
import WhyChoose from "./Sections/WhyChoose";
import type {
  AttentionSectionData,
  ContactSectionData,
  LiveWorkSectionData,
  PricingSectionData,
  RackComparisonSectionData,
  RelatedServicesSectionData,
  RepairProcessSectionData,
  ServicesSectionData,
  WhyChooseSectionData,
} from "./types";

type BannerProps = ComponentProps<typeof BannerMain>;
type FaqProps = ComponentProps<typeof FaqSection>;

export type CablingPageSection =
  | { type: "services"; data: ServicesSectionData }
  | { type: "attention"; data: AttentionSectionData }
  | { type: "rackComparison"; data: RackComparisonSectionData }
  | { type: "liveWork"; data: LiveWorkSectionData }
  | { type: "repairProcess"; data: RepairProcessSectionData }
  | { type: "pricing"; data: PricingSectionData }
  | { type: "whyChoose"; data: WhyChooseSectionData }
  | { type: "relatedServices"; data: RelatedServicesSectionData }
  | { type: "faq"; data: FaqProps }
  | { type: "contact"; data: ContactSectionData }
  | {
      type: "custom";
      id: string;
      component: ComponentType<{ data: any }>;
      data: any;
    };

export interface CablingServicePageConfig {
  hero?: BannerProps;
  trustedBy?: ComponentProps<typeof TrustedBy>["TrustedbyData"];
  sections?: CablingPageSection[];
}

function renderSection(section: CablingPageSection, index: number) {
  switch (section.type) {
    case "services":
      return <Services key={index} data={section.data} />;
    case "attention":
      return <Attention key={index} data={section.data} />;
    case "rackComparison":
      return <RackComparison key={index} data={section.data} />;
    case "liveWork":
      return <LiveWork key={index} data={section.data} />;
    case "repairProcess":
      return <RepairProcess key={index} data={section.data} />;
    case "pricing":
      return <Pricing key={index} data={section.data} />;
    case "whyChoose":
      return <WhyChoose key={index} data={section.data} />;
    case "relatedServices":
      return <RelatedServices key={index} data={section.data} />;
    case "faq":
      return <FaqSection key={index} {...section.data} />;
    case "contact":
      return <ContactSection key={index} data={section.data} />;
    case "custom": {
      const CustomSection = section.component;
      return <CustomSection key={section.id} data={section.data} />;
    }
  }
}

export default function CablingServicePage({ config }: { config: CablingServicePageConfig }) {
  return (
    <>
      {config.hero && <BannerMain {...config.hero} />}
      {config.trustedBy && <TrustedBy TrustedbyData={config.trustedBy} />}
      {config.sections?.map(renderSection)}
    </>
  );
}

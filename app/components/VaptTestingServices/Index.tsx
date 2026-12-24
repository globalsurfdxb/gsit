import BannerMain from "@/app/components/common/Banner/BannerMain";
import NumberedCards from "@/app/components/CyberServices/Sections/NumberedCards";
import Overview from "@/app/components/CyberServices/Sections/Overview";
import ProviderCards from "@/app/components/CyberServices/Sections/ProviderCards";
import { CardsSection, CyberEnquiry, FaqBlock, RelatedSection, StepsSection } from "@/app/components/CyberServices/Sections/Blocks";
import { ScopeCards, TextBlock } from "@/app/components/CyberServices/Sections/Extras";
import { section } from "@/app/components/CyberServices/section";
import data from "./data";

// /vapt-testing-services: VAPT testing services.
// Sections in page order from ./data.ts; the closing form comes last.
// Section components are shared with the other cybersecurity pages (app/components/CyberServices/Sections).
const Index = () => {
  const overview = section(data, "vp-overview", "overview");
  const risks = section(data, "vp-risks", "cards");
  const services = section(data, "vp-services", "cards");
  const scope = section(data, "vp-scope", "scope");
  const process = section(data, "vp-process", "steps");
  const report = section(data, "vp-report", "numbered");
  const support = section(data, "vp-support", "steps"); 
  const outcomes = section(data, "vp-outcomes", "cards");
  const uae = section(data, "vp-uae", "text");
  const related = section(data, "vp-related", "related");
  const faq = section(data, "vp-faq", "faq");

  return (
    <>
      <BannerMain bannerData={data.hero} desktopOverlay />
      <Overview data={overview} />
      <CardsSection data={risks} />
      <CardsSection data={services} />
      <ScopeCards data={scope} />
      <StepsSection data={process} />
      <NumberedCards data={report} />
      <StepsSection data={support} /> 
      <CardsSection data={outcomes} />
      <TextBlock data={uae} />
      <RelatedSection data={related} />
      <FaqBlock data={faq} />
      <CyberEnquiry data={data} />
    </>
  );
};

export default Index;

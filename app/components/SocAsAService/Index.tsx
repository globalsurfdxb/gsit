import BannerMain from "@/app/components/common/Banner/BannerMain";
import NumberedCards from "@/app/components/CyberServices/Sections/NumberedCards";
import Overview from "@/app/components/CyberServices/Sections/Overview";
import ProviderCards from "@/app/components/CyberServices/Sections/ProviderCards";
import { CardsSection, CyberEnquiry, FaqBlock, RelatedSection, StepsSection } from "@/app/components/CyberServices/Sections/Blocks";
import { section } from "@/app/components/CyberServices/section";
import data from "./data";

// /soc-as-a-service: SOC as a service (SOC & MDR).
// Sections in page order from ./data.ts; the closing form comes last.
// Section components are shared with the other cybersecurity pages (app/components/CyberServices/Sections).
const Index = () => {
  const overview = section(data, "sm-overview", "overview");
  const problem = section(data, "sm-problem", "cards");
  const services = section(data, "sm-services", "cards");
  const coverage = section(data, "sm-coverage", "cards");
  const flow = section(data, "sm-flow", "steps");
  const capabilities = section(data, "sm-capabilities", "numbered");
  const providers = section(data, "sm-providers", "providers");
  const why = section(data, "sm-why", "cards");
  const related = section(data, "sm-related", "related");
  const faq = section(data, "sm-faq", "faq");

  return (
    <>
      <BannerMain bannerData={data.hero} desktopOverlay />
      <Overview data={overview} />
      <CardsSection data={problem} />
      <CardsSection data={services} />
      <CardsSection data={coverage} />
      <StepsSection data={flow} />
      <NumberedCards data={capabilities} />
      <ProviderCards data={providers} />
      <CardsSection data={why} />
      <RelatedSection data={related} />
      <FaqBlock data={faq} />
      <CyberEnquiry data={data} />
    </>
  );
};

export default Index;

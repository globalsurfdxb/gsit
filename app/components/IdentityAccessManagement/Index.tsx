import BannerMain from "@/app/components/common/Banner/BannerMain";
import Overview from "@/app/components/CyberServices/Sections/Overview";
import ProviderCards from "@/app/components/CyberServices/Sections/ProviderCards";
import { CardsSection, CyberEnquiry, FaqBlock, ProcSection, StepsSection, WhySection } from "@/app/components/CyberServices/Sections/Blocks";
import { FactorCards, MethodTable, OwnCards, ThreatCards } from "@/app/components/CyberServices/Sections/Identity";
import { section } from "@/app/components/CyberServices/section";
import data from "./data";

// /identity-and-access-management-solutions: identity and access management (IAM).
// Sections in page order from ./data.ts; the closing form goes before the FAQ.
// Section components are shared with the other cybersecurity pages (app/components/CyberServices/Sections).
const Index = () => {
  const overview = section(data, "ia-overview", "overview");
  const problem = section(data, "ia-problem", "threats");
  const pillars = section(data, "ia-pillars", "cards");
  const factors = section(data, "ia-factors", "factors");
  const methods = section(data, "ia-methods", "methods");
  const solutions = section(data, "ia-solutions", "cards");
  const capabilities = section(data, "ia-capabilities", "cards");
  const approach = section(data, "ia-approach", "steps");
  const handover = section(data, "ia-handover", "own");
  const platforms = section(data, "ia-platforms", "providers");
  const sms = section(data, "ia-sms", "proc");
  const why = section(data, "ia-why", "why");
  const faq = section(data, "ia-faq", "faq");

  return (
    <>
      <BannerMain bannerData={data.hero} desktopOverlay />
      <Overview data={overview} />
      <ThreatCards data={problem} />
      <CardsSection data={pillars} />
      <FactorCards data={factors} />
      <MethodTable data={methods} />
      <CardsSection data={solutions} />
      <CardsSection data={capabilities} />
      <StepsSection data={approach} />
      <OwnCards data={handover} />
      <ProviderCards data={platforms} />
      <ProcSection data={sms} />
      <WhySection data={why} />
      <CyberEnquiry data={data} />
      <FaqBlock data={faq} />
    </>
  );
};

export default Index;

import BannerMain from "@/app/components/common/Banner/BannerMain";
import Overview from "@/app/components/CyberServices/Sections/Overview";
import ProviderCards from "@/app/components/CyberServices/Sections/ProviderCards";
import { CardsSection, CyberEnquiry, FaqBlock, ProcSection, StepsSection, WhySection } from "@/app/components/CyberServices/Sections/Blocks";
import { MethodTable, ThreatCards } from "@/app/components/CyberServices/Sections/Identity";
import { section } from "@/app/components/CyberServices/section";
import data from "./data";

// /privileged-access-management-dubai: privileged access management (PAM).
// Sections in page order from ./data.ts; the closing form goes before the FAQ.
// Section components are shared with the other cybersecurity pages (app/components/CyberServices/Sections).
const Index = () => {
  const overview = section(data, "ia-overview", "overview");
  const problem = section(data, "ia-problem", "threats");
  const solutions = section(data, "ia-solutions", "cards");
  const methods = section(data, "ia-methods", "methods");
  const capabilities = section(data, "ia-capabilities", "cards");
  const sms = section(data, "ia-sms", "proc");
  const approach = section(data, "ia-approach", "steps");
  const why = section(data, "ia-why", "why");
  const platforms = section(data, "ia-platforms", "providers");
  const faq = section(data, "ia-faq", "faq");

  return (
    <>
      <BannerMain bannerData={data.hero} desktopOverlay />
      <Overview data={overview} />
      <ThreatCards data={problem} />
      <CardsSection data={solutions} />
      <MethodTable data={methods} />
      <CardsSection data={capabilities} />
      <ProcSection data={sms} />
      <StepsSection data={approach} />
      <WhySection data={why} />
      <ProviderCards data={platforms} />
      <CyberEnquiry data={data} />
      <FaqBlock data={faq} />
    </>
  );
};

export default Index;

import BannerMain from "@/app/components/common/Banner/BannerMain";
import NumberedCards from "@/app/components/CyberServices/Sections/NumberedCards";
import Overview from "@/app/components/CyberServices/Sections/Overview";
import ProviderCards from "@/app/components/CyberServices/Sections/ProviderCards";
import { CardsSection, CyberEnquiry, FaqBlock, RelatedSection, StepsSection } from "@/app/components/CyberServices/Sections/Blocks";
import { DefineCards } from "@/app/components/CyberServices/Sections/Extras";
import { section } from "@/app/components/CyberServices/section";
import data from "./data";

// /xdr-solutions-dubai: XDR solutions.
// Sections in page order from ./data.ts; the closing form comes last.
// Section components are shared with the other cybersecurity pages (app/components/CyberServices/Sections).
const Index = () => {
  const overview = section(data, "xd-overview", "overview");
  const signals = section(data, "xd-signals", "cards");
  const how = section(data, "xd-how", "steps");
  const capabilities = section(data, "xd-capabilities", "cards");
  const platforms = section(data, "xd-platforms", "providers");
  const selection = section(data, "xd-selection", "numbered");
  const compare = section(data, "xd-compare", "define");
  const related = section(data, "xd-related", "related");
  const faq = section(data, "xd-faq", "faq");

  return (
    <>
      <BannerMain bannerData={data.hero} desktopOverlay />
      <Overview data={overview} />
      <CardsSection data={signals} />
      <StepsSection data={how} />
      <CardsSection data={capabilities} />
      <ProviderCards data={platforms} />
      <NumberedCards data={selection} />
      <DefineCards data={compare} />
      <RelatedSection data={related} />
      <FaqBlock data={faq} />
      <CyberEnquiry data={data} />
    </>
  );
};

export default Index;

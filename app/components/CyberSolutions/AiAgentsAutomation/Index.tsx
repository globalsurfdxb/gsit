import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import CardsSection from "../sections/CardsSection";
import ChoicesSection from "../sections/ChoicesSection";
import GridSection from "../sections/GridSection";
import DeliverSection from "../sections/DeliverSection";
import StepsSection from "../sections/StepsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { aiAgentsAutomation as page } from "./data";
import { AiShieldArt } from "./AiArt";
import AiIntegrations from "./AiIntegrations";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} darkTone="#011e58" /> {/* dark mode: white copy on a fade in the photo's own navy (desktop overlay and phone fade) */}
    <CardsSection s={section(page, 0, "cards")} /> {/* #benefits */}
    <ChoicesSection s={section(page, 1, "choices")} /> {/* #services */}
    <GridSection s={section(page, 2, "grid")} /> {/* #use-cases (department tabs) */}
    <AiIntegrations s={section(page, 3, "intro")} /> {/* #integrations */}
    <DeliverSection s={section(page, 4, "deliver")} art={<AiShieldArt />} /> {/* #security */}
    <StepsSection s={section(page, 5, "steps")} /> {/* #implementation */}
    <GridSection s={section(page, 6, "grid")} /> {/* #why */}
    <FaqBlock s={section(page, 7, "faq")} /> {/* #faqs */}
    <Enquiry page={page} />
  </>
);

export default Index;

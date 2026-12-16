import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import IntroSection from "../sections/IntroSection";
import CompareSection from "../sections/CompareSection";
import CardsSection from "../sections/CardsSection";
import GridSection from "../sections/GridSection";
import ChoicesSection from "../sections/ChoicesSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { microsoftTeamsDirectRouting as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <IntroSection s={section(page, 0, "intro")} /> {/* #what-we-do */}
    <CompareSection s={section(page, 1, "compare")} /> {/* #compare */}
    <CardsSection s={section(page, 2, "cards")} /> {/* #why-direct-routing */}
    <GridSection s={section(page, 3, "grid")} /> {/* #services */}
    <GridSection s={section(page, 4, "grid")} /> {/* #key-features */}
    <ChoicesSection s={section(page, 5, "choices")} /> {/* #benefits */}
    <ChoicesSection s={section(page, 6, "choices")} /> {/* #why-gs-it */}
    <FaqBlock s={section(page, 7, "faq")} /> {/* #faqs */}
    <Enquiry page={page} />
  </>
);

export default Index;

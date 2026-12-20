import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import ChoicesSection from "../sections/ChoicesSection";
import GridSection from "../sections/GridSection";
import OverviewSection from "../sections/OverviewSection";
import StepTabsSection from "../sections/StepTabsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import PlanningFactors from "./PlanningFactors";
import { retractableMonitor as page, planningFactors } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <ChoicesSection s={section(page, 0, "choices")} /> {/* #monitor-types */}
    <GridSection s={section(page, 1, "grid")} /> {/* #applications */}
    <OverviewSection s={section(page, 2, "overview")} /> {/* #services */}
    <StepTabsSection s={section(page, 3, "stepTabs")} /> {/* #process */}
    <GridSection s={section(page, 4, "grid")} /> {/* #features */}
    <PlanningFactors data={planningFactors} /> {/* #planning */}
    <OverviewSection s={section(page, 5, "overview")} /> {/* #why-gs-it */}
    <FaqBlock s={section(page, 6, "faq")} /> {/* #faq */}
    <Enquiry page={page} /> {/* #rm-quote */}
  </>
);

export default Index;

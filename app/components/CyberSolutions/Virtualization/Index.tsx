import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import GridSection from "../sections/GridSection";
import ProblemsSection from "../sections/ProblemsSection";
import TableSection from "../sections/TableSection";
import ChoicesSection from "../sections/ChoicesSection";
import StepsSection from "../sections/StepsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { virtualization as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <GridSection s={section(page, 0, "grid")} /> {/* #overview */}
    <ProblemsSection s={section(page, 1, "problems")} /> {/* #why-it-matters */}
    <GridSection s={section(page, 2, "grid")} /> {/* #offer */}
    <TableSection s={section(page, 3, "table")} /> {/* #trade-offs */}
    <GridSection s={section(page, 4, "grid")} /> {/* #continuity */}
    <TableSection s={section(page, 5, "table")} /> {/* #hosting */}
    <ChoicesSection s={section(page, 6, "choices")} /> {/* #security */}
    <StepsSection s={section(page, 7, "steps")} /> {/* #process */}
    <ChoicesSection s={section(page, 8, "choices")} /> {/* #why-gs-it */}
    <FaqBlock s={section(page, 9, "faq")} /> {/* #faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

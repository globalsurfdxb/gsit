import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import ProblemsSection from "../sections/ProblemsSection";
import ChoicesSection from "../sections/ChoicesSection";
import TableSection from "../sections/TableSection";
import GridSection from "../sections/GridSection";
import LogosSection from "../sections/LogosSection";
import ProcedureSection from "../sections/ProcedureSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { intercomSystems as page } from "./data";

// The banner images and alt, for the share image (og:image, twitter:image)
export const heroBanner = { mobbanner: page.hero.mobbanner, backgroundImage: page.hero.image.src, backgroundImageAlt: page.hero.image.alt };

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = async () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <ProblemsSection s={section(page, 0, "problems")} /> {/* #intercom-design */}
    <ChoicesSection s={section(page, 1, "choices")} /> {/* #intercom-types */}
    <TableSection s={section(page, 2, "table")} /> {/* #intercom-system-types */}
    <ChoicesSection s={section(page, 3, "choices")} /> {/* #how-intercom-works */}
    <GridSection s={section(page, 4, "grid")} /> {/* #intercom-integration */}
    <LogosSection s={section(page, 5, "logos")} />
    <ProcedureSection s={section(page, 6, "procedure")} /> {/* #intercom-installation */}
    <GridSection s={section(page, 7, "grid")} /> {/* #why-gs-it */}
    <FaqBlock s={section(page, 8, "faq")} /> {/* #intercom-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

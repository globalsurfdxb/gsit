import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import WhatSection from "../sections/WhatSection";
import GridSection from "../sections/GridSection";
import ChoicesSection from "../sections/ChoicesSection";
import ProcedureSection from "../sections/ProcedureSection";
import BlocksSection from "../sections/BlocksSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import type { CyberSolutionPage } from "../types";

// The page joined from ./data.ts (content) and ./seo.ts (meta and schema) by app/(user)/cloud-firewall/page.tsx.
// jsonLd arrives with the banner share image already set as the WebPage primary image.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = ({ page }: { page: CyberSolutionPage }) => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <LogosSection s={section(page, 0, "logos")} />
    <WhatSection s={section(page, 1, "what")} /> {/* #cf-what */}
    <GridSection s={section(page, 2, "grid")} /> {/* #cf-services */}
    <GridSection s={section(page, 3, "grid")} /> {/* #cf-environments */}
    <GridSection s={section(page, 4, "grid")} /> {/* #cf-keyfeatures */}
    <ChoicesSection s={section(page, 5, "choices")} /> {/* #cf-products */}
    <ChoicesSection s={section(page, 6, "choices")} /> {/* #cf-types */}
    <GridSection s={section(page, 7, "grid")} /> {/* #cf-uses */}
    <ProcedureSection s={section(page, 8, "procedure")} /> {/* #cf-process */}
    <BlocksSection s={section(page, 9, "blocks")} /> {/* #cf-pricing */}
    <ChoicesSection s={section(page, 10, "choices")} /> {/* #cf-related */}
    <FaqBlock s={section(page, 11, "faq")} /> {/* #cf-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

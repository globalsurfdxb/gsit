import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import TypeTabsSection from "../sections/TypeTabsSection";
import SideCardsSection from "../sections/SideCardsSection";
import FactorRowsSection from "../sections/FactorRowsSection";
import LayersSection from "../sections/LayersSection";
import StepsSection from "../sections/StepsSection";
import UseCardsSection from "../sections/UseCardsSection";
import OwnerMatrixSection from "../sections/OwnerMatrixSection";
import MetricsAsideSection from "../sections/MetricsAsideSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import type { CyberSolutionPage } from "../types";

// The page joined from ./data.ts (content) and ./seo.ts (meta and schema) by app/(user)/web-hosting/page.tsx.
// jsonLd arrives with the banner share image already set as the WebPage primary image.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = ({ page }: { page: CyberSolutionPage }) => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <TypeTabsSection s={section(page, 0, "typeTabs")} /> {/* #types */}
    <SideCardsSection s={section(page, 1, "sideCards")} /> {/* #included */}
    <FactorRowsSection s={section(page, 2, "factorRows")} /> {/* #buyer-checklist */}
    <LayersSection s={section(page, 3, "layers")} /> {/* #security */}
    <StepsSection s={section(page, 4, "steps")} /> {/* #migration */}
    <UseCardsSection s={section(page, 5, "useCards")} /> {/* #use-cases */}
    <OwnerMatrixSection s={section(page, 6, "ownerMatrix")} /> {/* #responsibility */}
    <SideCardsSection s={section(page, 7, "sideCards")} /> {/* #pricing */}
    <MetricsAsideSection s={section(page, 8, "metricsAside")} /> {/* #why-gs-it */}
    <FaqBlock s={section(page, 9, "faq")} /> {/* #faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

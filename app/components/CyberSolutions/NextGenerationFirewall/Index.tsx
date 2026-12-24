import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import OverviewSection from "../sections/OverviewSection";
import ProblemsSection from "../sections/ProblemsSection";
import StepTabsSection from "../sections/StepTabsSection";
import WhatSection from "../sections/WhatSection";
import GridSection from "../sections/GridSection";
import ChoicesSection from "../sections/ChoicesSection";
import QuoteSection from "../sections/QuoteSection";
import TableSection from "../sections/TableSection";
import ReviewsSection from "../sections/ReviewsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import type { CyberSolutionPage } from "../types";

// The page joined from ./data.ts (content) and ./seo.ts (meta and schema) by app/(user)/next-generation-firewall/page.tsx.
// jsonLd arrives with the banner share image already set as the WebPage primary image.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = ({ page }: { page: CyberSolutionPage }) => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <LogosSection s={section(page, 0, "logos")} />
    <OverviewSection s={section(page, 1, "overview")} /> {/* #ngfw-services */}
    <ProblemsSection s={section(page, 2, "problems")} /> {/* #firewall-replacement */}
    <StepTabsSection s={section(page, 3, "stepTabs")} /> {/* #ngfw-process */}
    <WhatSection s={section(page, 4, "what")} /> {/* #what-is-ngfw */}
    <GridSection s={section(page, 5, "grid")} /> {/* #ngfw-features */}
    <ChoicesSection s={section(page, 6, "choices")} /> {/* #ngfw-deployment */}
    <ChoicesSection s={section(page, 7, "choices")} /> {/* #ngfw-brands */}
    <QuoteSection s={section(page, 8, "quote")} /> {/* #ngfw-sizing */}
    <TableSection s={section(page, 9, "table")} /> {/* #firewall-types */}
    <ReviewsSection s={section(page, 10, "reviews")} /> {/* #client-reviews */}
    <OverviewSection s={section(page, 11, "overview")} /> {/* #why-gs-it */}
    <FaqBlock s={section(page, 12, "faq")} /> {/* #ngfw-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

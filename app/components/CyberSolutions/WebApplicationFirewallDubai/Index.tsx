import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import GridSection from "../sections/GridSection";
import OverviewSection from "../sections/OverviewSection";
import StepTabsSection from "../sections/StepTabsSection";
import StepListSection from "../sections/StepListSection";
import ChoicesSection from "../sections/ChoicesSection";
import QuoteSection from "../sections/QuoteSection";
import ReviewsSection from "../sections/ReviewsSection";
import BlocksSection from "../sections/BlocksSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import type { CyberSolutionPage } from "../types";

// The page joined from ./data.ts (content) and ./seo.ts (meta and schema) by app/(user)/web-application-firewall-dubai/page.tsx.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = ({ page }: { page: CyberSolutionPage }) => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <LogosSection s={section(page, 0, "logos")} />
    <GridSection s={section(page, 1, "grid")} /> {/* #waf-features */}
    <OverviewSection s={section(page, 2, "overview")} /> {/* #waf-apps */}
    <StepTabsSection s={section(page, 3, "stepTabs")} /> {/* #waf-services */}
    <GridSection s={section(page, 4, "grid")} /> {/* #waf-attacks */}
    <StepListSection s={section(page, 5, "stepList")} /> {/* #waf-process */}
    <ChoicesSection s={section(page, 6, "choices")} /> {/* #waf-deployment */}
    <LogosSection s={section(page, 7, "logos")} />
    <ChoicesSection s={section(page, 8, "choices")} /> {/* #waf-brands */}
    <QuoteSection s={section(page, 9, "quote")} /> {/* #waf-licensing */}
    <ReviewsSection s={section(page, 10, "reviews")} /> {/* #client-reviews */}
    <OverviewSection s={section(page, 11, "overview")} /> {/* #why-gs-it */}
    <BlocksSection s={section(page, 12, "blocks")} /> {/* #waf-related */}
    <FaqBlock s={section(page, 13, "faq")} /> {/* #waf-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

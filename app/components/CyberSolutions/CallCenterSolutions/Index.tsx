import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import GridSection from "../sections/GridSection";
import StepTabsSection from "../sections/StepTabsSection";
import OverviewSection from "../sections/OverviewSection";
import BlocksSection from "../sections/BlocksSection";
import ChoicesSection from "../sections/ChoicesSection";
import StepListSection from "../sections/StepListSection";
import QuoteSection from "../sections/QuoteSection";
import TableSection from "../sections/TableSection";
import ReviewsSection from "../sections/ReviewsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { callCenterSolutions as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <LogosSection s={section(page, 0, "logos")} />
    <GridSection s={section(page, 1, "grid")} /> {/* #call-center-services */}
    <StepTabsSection s={section(page, 2, "stepTabs")} /> {/* #how-call-center-works */}
    <GridSection s={section(page, 3, "grid")} /> {/* #call-center-features */}
    <OverviewSection s={section(page, 4, "overview")} /> {/* #call-center-ai-features */}
    <BlocksSection s={section(page, 5, "blocks")} /> {/* #call-center-benefits */}
    <BlocksSection s={section(page, 6, "blocks")} /> {/* #call-center-vs-pbx */}
    <ChoicesSection s={section(page, 7, "choices")} /> {/* #call-center-deployment */}
    <StepListSection s={section(page, 8, "stepList")} /> {/* #call-center-rollout */}
    <LogosSection s={section(page, 9, "logos")} />
    <ChoicesSection s={section(page, 10, "choices")} /> {/* #call-center-brands */}
    <QuoteSection s={section(page, 11, "quote")} /> {/* #call-center-pricing */}
    <OverviewSection s={section(page, 12, "overview")} /> {/* #call-center-industries */}
    <TableSection s={section(page, 13, "table")} /> {/* #unified-communications-services */}
    <ReviewsSection s={section(page, 14, "reviews")} /> {/* #client-reviews */}
    <OverviewSection s={section(page, 15, "overview")} /> {/* #why-gs-it */}
    <FaqBlock s={section(page, 16, "faq")} /> {/* #call-center-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

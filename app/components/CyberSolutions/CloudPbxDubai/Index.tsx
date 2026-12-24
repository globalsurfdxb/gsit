import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import GridSection from "../sections/GridSection";
import WhatSection from "../sections/WhatSection";
import StepTabsSection from "../sections/StepTabsSection";
import OverviewSection from "../sections/OverviewSection";
import BlocksSection from "../sections/BlocksSection";
import ChoicesSection from "../sections/ChoicesSection";
// import StepListSection from "../sections/StepListSection";
// import QuoteSection from "../sections/QuoteSection";
import ProblemsSection from "../sections/ProblemsSection";
import TableSection from "../sections/TableSection";
import ReviewsSection from "../sections/ReviewsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { cloudPbxDubai as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} noFade />
    <LogosSection s={section(page, 0, "logos")} />
    <GridSection s={section(page, 1, "grid")} /> {/* #cloud-pbx-services */}
    <WhatSection s={section(page, 2, "what")} split="55-45" /> {/* #what-is-cloud-pbx */}
    <StepTabsSection s={section(page, 3, "stepTabs")} /> {/* #how-cloud-pbx-works */}
    <GridSection s={section(page, 4, "grid")} /> {/* #cloud-pbx-features */}
    <OverviewSection s={section(page, 5, "overview")} /> {/* #cloud-pbx-benefits */}
    <BlocksSection s={section(page, 6, "blocks")} /> {/* #cloud-pbx-vs-traditional-pbx */}
    <ChoicesSection s={section(page, 7, "choices")} /> {/* #cloud-pbx-deployment */}
    {/* <StepListSection s={section(page, 8, "stepList")} /> #cloud-pbx-rollout */}
    <LogosSection s={section(page, 9, "logos")} />
    <ChoicesSection s={section(page, 10, "choices")} /> {/* #cloud-pbx-brands */}
    {/* <QuoteSection s={section(page, 11, "quote")} /> #cloud-pbx-pricing */}
    <ProblemsSection s={section(page, 12, "problems")} /> {/* #cloud-pbx-use-cases */}
    <OverviewSection s={section(page, 13, "overview")} /> {/* #cloud-pbx-industries */}
    <TableSection s={section(page, 14, "table")} /> {/* #unified-communications-services */}
    <ReviewsSection s={section(page, 15, "reviews")} /> {/* #client-reviews */}
    <OverviewSection s={section(page, 16, "overview")} /> {/* #why-gs-it */}
    <FaqBlock s={section(page, 17, "faq")} /> {/* #cloud-pbx-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

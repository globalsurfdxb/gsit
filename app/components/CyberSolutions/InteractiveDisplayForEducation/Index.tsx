import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import WhatSection from "../sections/WhatSection";
import SideCardsSection from "../sections/SideCardsSection";
import StepsSection from "../sections/StepsSection";
import OutcomesSection from "../sections/OutcomesSection";
import TypeTabsSection from "../sections/TypeTabsSection";
import OverviewSection from "../sections/OverviewSection";
import ReviewsSection from "../sections/ReviewsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { interactiveDisplayForEducation as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} desktopOverlay={false} />
    <LogosSection s={section(page, 0, "logos")} />
    <WhatSection s={section(page, 1, "what")} /> {/* #overview */}
    <SideCardsSection s={section(page, 2, "sideCards")} /> {/* #use-cases */}
    <StepsSection s={section(page, 3, "steps")} /> {/* #how-it-works */}
    <OutcomesSection s={section(page, 4, "outcomes")} /> {/* #capabilities */}
    <TypeTabsSection s={section(page, 5, "typeTabs")} /> {/* #sizes */}
    <OverviewSection s={section(page, 6, "overview")} /> {/* #why-gs-it */}
    <ReviewsSection s={section(page, 7, "reviews")} /> {/* #client-reviews */}
    <FaqBlock s={section(page, 8, "faq")} /> {/* #faqs */}
    <Enquiry page={page} />
  </>
);

export default Index;

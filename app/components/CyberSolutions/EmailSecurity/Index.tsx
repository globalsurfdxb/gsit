import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import BentoSection from "../sections/BentoSection";
import StatsSection from "../sections/StatsSection";
import CardsSection from "../sections/CardsSection";
import CompareSection from "../sections/CompareSection";
import StepsSection from "../sections/StepsSection";
import WhySection from "../sections/WhySection";
import CtaSection from "../sections/CtaSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import type { CyberSolutionPage } from "../types";

// The page joined from ./data.ts (content) and ./seo.ts (meta and schema) by app/(user)/email-security/page.tsx.
// jsonLd arrives with the banner share image already set as the WebPage and Service image.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = ({ page }: { page: CyberSolutionPage }) => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <BentoSection s={section(page, 0, "bento")} />
    <StatsSection s={section(page, 1, "stats")} />
    <CardsSection s={section(page, 2, "cards")} />
    <CardsSection s={section(page, 3, "cards")} />
    <CompareSection s={section(page, 4, "compare")} />
    <StepsSection s={section(page, 5, "steps")} />
    <WhySection s={section(page, 6, "why")} />
    <CtaSection s={section(page, 7, "cta")} /> {/* #assessment */}
    <FaqBlock s={section(page, 8, "faq")} />
    <Enquiry page={page} />
  </>
);

export default Index;

import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import IntroSection from "../sections/IntroSection";
import CardsSection from "../sections/CardsSection";
import CompareSection from "../sections/CompareSection";
import StepsSection from "../sections/StepsSection";
import PlatformSection from "../sections/PlatformSection";
import WhySection from "../sections/WhySection";
import CtaSection from "../sections/CtaSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import type { CyberSolutionPage } from "../types";

// The page joined from ./data.ts (content) and ./seo.ts (meta and schema) by app/(user)/device-management-solutions/page.tsx.
// jsonLd arrives with the banner share image already set as the WebPage and Service image.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = ({ page }: { page: CyberSolutionPage }) => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <IntroSection s={section(page, 0, "intro")} /> {/* #wwd */}
    <CardsSection s={section(page, 1, "cards")} /> {/* #problem */}
    <CardsSection s={section(page, 2, "cards")} /> {/* #offer */}
    <CompareSection s={section(page, 3, "compare")} /> {/* #compare */}
    <CardsSection s={section(page, 4, "cards")} /> {/* #coverage */}
    <CompareSection s={section(page, 5, "compare")} /> {/* #services-compared */}
    <StepsSection s={section(page, 6, "steps")} /> {/* #flow */}
    <CardsSection s={section(page, 7, "cards")} /> {/* #features */}
    <PlatformSection s={section(page, 8, "platform")} /> {/* #platform */}
    <WhySection s={section(page, 9, "why")} /> {/* #why */}
    <CtaSection s={section(page, 10, "cta")} /> {/* #contact */}
    <FaqBlock s={section(page, 11, "faq")} /> {/* #faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

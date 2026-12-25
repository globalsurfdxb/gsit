import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import DeliverSection from "../sections/DeliverSection";
import RisksSection from "../sections/RisksSection";
import FlowSection from "../sections/FlowSection";
import PlatformSection from "../sections/PlatformSection";
import CardsSection from "../sections/CardsSection";
import StepsSection from "../sections/StepsSection";
import ChoicesSection from "../sections/ChoicesSection";
import PartnersSection from "../sections/PartnersSection";
import RolesSection from "../sections/RolesSection";
import CtaSection from "../sections/CtaSection";
import RelatedSection from "../sections/RelatedSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import type { CyberSolutionPage } from "../types";

// The page joined from ./data.ts (content) and ./seo.ts (meta and schema) by app/(user)/dlp-solutions/page.tsx.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = ({ page }: { page: CyberSolutionPage }) => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <DeliverSection s={section(page, 0, "deliver")} /> {/* #wwd */}
    <RisksSection s={section(page, 1, "risks")} /> {/* #problem */}
    <FlowSection s={section(page, 2, "flow")} /> {/* #offer */}
    <PlatformSection s={section(page, 3, "platform")} /> {/* #activity */}
    <CardsSection s={section(page, 4, "cards")} /> {/* #features */}
    <StepsSection s={section(page, 5, "steps")} /> {/* #process */}
    <ChoicesSection s={section(page, 6, "choices")} /> {/* #impact */}
    <PartnersSection s={section(page, 7, "partners")} /> {/* #partners */}
    <RolesSection s={section(page, 8, "roles")} /> {/* #why */}
    <CtaSection s={section(page, 9, "cta")} /> {/* #contact */}
    <RelatedSection s={section(page, 10, "related")} /> {/* #related */}
    <FaqBlock s={section(page, 11, "faq")} /> {/* #faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

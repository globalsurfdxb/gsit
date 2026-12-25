import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import DeliverSection from "../sections/DeliverSection";
import BentoSection from "../sections/BentoSection";
import AudienceSection from "../sections/AudienceSection";
import CompareSection from "../sections/CompareSection";
import CardsSection from "../sections/CardsSection";
import RolesSection from "../sections/RolesSection";
import CtaSection from "../sections/CtaSection";
import RelatedSection from "../sections/RelatedSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import type { CyberSolutionPage } from "../types";

// The page joined from ./data.ts (content) and ./seo.ts (meta and schema) by app/(user)/device-encryption/page.tsx.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = ({ page }: { page: CyberSolutionPage }) => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <DeliverSection s={section(page, 0, "deliver")} /> {/* #wwd */}
    <BentoSection s={section(page, 1, "bento")} /> {/* #problem */}
    <AudienceSection s={section(page, 2, "audience")} /> {/* #types */}
    <CompareSection s={section(page, 3, "compare")} /> {/* #compare */}
    <CardsSection s={section(page, 4, "cards")} /> {/* #features */}
    <RolesSection s={section(page, 5, "roles")} /> {/* #why */}
    <CtaSection s={section(page, 6, "cta")} /> {/* #contact */}
    <RelatedSection s={section(page, 7, "related")} /> {/* #related */}
    <FaqBlock s={section(page, 8, "faq")} /> {/* #faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

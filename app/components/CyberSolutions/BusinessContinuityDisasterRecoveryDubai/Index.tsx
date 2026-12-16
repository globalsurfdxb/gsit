import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import DeliverSection from "../sections/DeliverSection";
import CompareSection from "../sections/CompareSection";
import RisksSection from "../sections/RisksSection";
import ServicesSection from "../sections/ServicesSection";
import AudienceSection from "../sections/AudienceSection";
import CardsSection from "../sections/CardsSection";
import RolesSection from "../sections/RolesSection";
import CtaSection from "../sections/CtaSection";
import RelatedSection from "../sections/RelatedSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { businessContinuityDisasterRecovery as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <DeliverSection s={section(page, 0, "deliver")} /> {/* #wwd */}
    <CompareSection s={section(page, 1, "compare")} /> {/* #compare */}
    <RisksSection s={section(page, 2, "risks")} /> {/* #problem */}
    <ServicesSection s={section(page, 3, "services")} /> {/* #offer */}
    <CompareSection s={section(page, 4, "compare")} /> {/* #options */}
    <AudienceSection s={section(page, 5, "audience")} /> {/* #who */}
    <CardsSection s={section(page, 6, "cards")} /> {/* #features */}
    <RolesSection s={section(page, 7, "roles")} /> {/* #why */}
    <CtaSection s={section(page, 8, "cta")} /> {/* #contact */}
    <RelatedSection s={section(page, 9, "related")} /> {/* #related */}
    <FaqBlock s={section(page, 10, "faq")} /> {/* #faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

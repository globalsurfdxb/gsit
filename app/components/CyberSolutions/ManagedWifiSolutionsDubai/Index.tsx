import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import OverviewSection from "../sections/OverviewSection";
import GridSection from "../sections/GridSection";
import BlocksSection from "../sections/BlocksSection";
import TableSection from "../sections/TableSection";
import ChoicesSection from "../sections/ChoicesSection";
import ReviewsSection from "../sections/ReviewsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { managedWifiSolutionsDubai as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <LogosSection s={section(page, 0, "logos")} />
    <OverviewSection s={section(page, 1, "overview")} /> {/* #overview */}
    <GridSection s={section(page, 2, "grid")} /> {/* #wifi-challenges */}
    <GridSection s={section(page, 3, "grid")} /> {/* #industries */}
    <OverviewSection s={section(page, 4, "overview")} /> {/* #wifi-features */}
    <OverviewSection s={section(page, 5, "overview")} /> {/* #business-impact */}
    <BlocksSection s={section(page, 6, "blocks")} /> {/* #wifi-delivery */}
    <TableSection s={section(page, 7, "table")} /> {/* #whats-included */}
    <BlocksSection s={section(page, 8, "blocks")} /> {/* #managed-vs-self-managed */}
    <LogosSection s={section(page, 9, "logos")} />
    <ChoicesSection s={section(page, 10, "choices")} /> {/* #wifi-brands */}
    <GridSection s={section(page, 11, "grid")} /> {/* #why-gs-it */}
    <ReviewsSection s={section(page, 12, "reviews")} /> {/* #client-reviews */}
    <BlocksSection s={section(page, 13, "blocks")} /> {/* #related-services */}
    <FaqBlock s={section(page, 14, "faq")} /> {/* #wifi-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

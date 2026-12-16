import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import GridSection from "../sections/GridSection";
import OverviewSection from "../sections/OverviewSection";
import ChoicesSection from "../sections/ChoicesSection";
import BlocksSection from "../sections/BlocksSection";
import StepListSection from "../sections/StepListSection";
import QuoteSection from "../sections/QuoteSection";
import TableSection from "../sections/TableSection";
import ReviewsSection from "../sections/ReviewsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { ipPhoneSolutions as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <LogosSection s={section(page, 0, "logos")} />
    <GridSection s={section(page, 1, "grid")} /> {/* #ip-phone-services */}
    <OverviewSection s={section(page, 2, "overview")} /> {/* #ip-phone-benefits */}
    <OverviewSection s={section(page, 3, "overview")} /> {/* #ip-phone-system-components */}
    <ChoicesSection s={section(page, 4, "choices")} /> {/* #ip-phone-types */}
    <GridSection s={section(page, 5, "grid")} /> {/* #ip-phone-features */}
    <BlocksSection s={section(page, 6, "blocks")} /> {/* #ip-pbx-vs-traditional-pbx */}
    <StepListSection s={section(page, 7, "stepList")} /> {/* #ip-phone-deployment */}
    <LogosSection s={section(page, 8, "logos")} />
    <ChoicesSection s={section(page, 9, "choices")} /> {/* #ip-phone-brands */}
    <QuoteSection s={section(page, 10, "quote")} /> {/* #ip-phone-cost */}
    <TableSection s={section(page, 11, "table")} /> {/* #unified-communications-services */}
    <ReviewsSection s={section(page, 12, "reviews")} /> {/* #client-reviews */}
    <OverviewSection s={section(page, 13, "overview")} /> {/* #why-gs-it */}
    <FaqBlock s={section(page, 14, "faq")} /> {/* #ip-phone-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

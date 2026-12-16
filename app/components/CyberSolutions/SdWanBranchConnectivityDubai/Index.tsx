import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import ProblemsSection from "../sections/ProblemsSection";
import OverviewSection from "../sections/OverviewSection";
import DefSection from "../sections/DefSection";
import BlocksSection from "../sections/BlocksSection";
import TableSection from "../sections/TableSection";
import ChoicesSection from "../sections/ChoicesSection";
import ReviewsSection from "../sections/ReviewsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { sdWanBranchConnectivityDubai as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <LogosSection s={section(page, 0, "logos")} />
    <ProblemsSection s={section(page, 1, "problems")} /> {/* #why-sd-wan */}
    <OverviewSection s={section(page, 2, "overview")} /> {/* #sd-wan-services */}
    <DefSection s={section(page, 3, "def")} /> {/* #how-sd-wan-works */}
    <BlocksSection s={section(page, 4, "blocks")} /> {/* #sd-wan-vs-mpls */}
    <BlocksSection s={section(page, 5, "blocks")} /> {/* #is-sd-wan-right */}
    <TableSection s={section(page, 6, "table")} /> {/* #sd-wan-applications */}
    <BlocksSection s={section(page, 7, "blocks")} /> {/* #sd-wan-security */}
    <ChoicesSection s={section(page, 8, "choices")} /> {/* #sd-wan-platforms */}
    <ChoicesSection s={section(page, 9, "choices")} /> {/* #sd-wan-deployment */}
    <ChoicesSection s={section(page, 10, "choices")} /> {/* #managed-sd-wan */}
    <ReviewsSection s={section(page, 11, "reviews")} /> {/* #client-reviews */}
    <BlocksSection s={section(page, 12, "blocks")} /> {/* #related-services */}
    <FaqBlock s={section(page, 13, "faq")} /> {/* #sd-wan-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

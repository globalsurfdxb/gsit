import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import TilesSection from "../sections/TilesSection";
import SolutionCardsSection from "../sections/SolutionCardsSection";
import CompareSection from "../sections/CompareSection";
import RoleGridSection from "../sections/RoleGridSection";
import DividedFeaturesSection from "../sections/DividedFeaturesSection";
import RangesSection from "../sections/RangesSection";
import CheckColumnsSection from "../sections/CheckColumnsSection";
import StepsSection from "../sections/StepsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { largeHomeWifiSolutions as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} desktopOverlay={false} sideFadeWide />
    <TilesSection s={section(page, 0, "tiles")} /> {/* #overview */}
    <SolutionCardsSection s={section(page, 1, "solutionCards")} /> {/* #obstacles */}
    <CompareSection s={section(page, 2, "compare")} /> {/* #planning */}
    <RoleGridSection s={section(page, 3, "roleGrid")} /> {/* #solutions */}
    <DividedFeaturesSection s={section(page, 4, "dividedFeatures")} /> {/* #outdoor */}
    <RangesSection s={section(page, 5, "ranges")} /> {/* #benchmarks */}
    <CheckColumnsSection s={section(page, 6, "checkColumns")} /> {/* #project-types */}
    <StepsSection s={section(page, 7, "steps")} /> {/* #process */}
    <TilesSection s={section(page, 8, "tiles")} /> {/* #why */}
    <FaqBlock s={section(page, 9, "faq")} /> {/* #faqs */}
    <Enquiry page={page} />
  </>
);

export default Index;

import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import PartnersSection from "../sections/PartnersSection";
import TilesSection from "../sections/TilesSection";
import PlacementSection from "../sections/PlacementSection";
import TableSection from "../sections/TableSection";
import RoleGridSection from "../sections/RoleGridSection";
import DividedFeaturesSection from "../sections/DividedFeaturesSection";
import CheckColumnsSection from "../sections/CheckColumnsSection";
import StepsSection from "../sections/StepsSection";
import ChoicesSection from "../sections/ChoicesSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { hospitalityWifiSolutions as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} />
    <PartnersSection s={section(page, 0, "partners")} /> {/* #clients */}
    <TilesSection s={section(page, 1, "tiles")} /> {/* #overview */}
    <PlacementSection s={section(page, 2, "placement")} /> {/* #placement */}
    <TableSection s={section(page, 3, "table")} /> {/* #coverage */}
    <RoleGridSection s={section(page, 4, "roleGrid")} /> {/* #solutions */}
    <DividedFeaturesSection s={section(page, 5, "dividedFeatures")} /> {/* #security */}
    <CheckColumnsSection s={section(page, 6, "checkColumns")} /> {/* #projects */}
    <StepsSection s={section(page, 7, "steps")} /> {/* #process */}
    <ChoicesSection s={section(page, 8, "choices")} /> {/* #why */}
    <ChoicesSection s={section(page, 9, "choices")} /> {/* #partners */}
    <FaqBlock s={section(page, 10, "faq")} /> {/* #faqs */}
    <Enquiry page={page} />
  </>
);

export default Index;

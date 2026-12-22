import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import DefSection from "../sections/DefSection";
import OverviewSection from "../sections/OverviewSection";
import GridSection from "../sections/GridSection";
import BlocksSection from "../sections/BlocksSection";
import ChoicesSection from "../sections/ChoicesSection";
import ReviewsSection from "../sections/ReviewsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { switchingAndRoutingSolutions as page, partnersHeaderData, partnerslogoData } from "./data";
import TechPartners from "../../common/PartnersSlider";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }}
    />
    <Hero page={page} />
    <LogosSection s={section(page, 0, "logos")} />
    <DefSection s={section(page, 1, "def")} /> {/* #overview */}
    <OverviewSection s={section(page, 2, "overview")} />{" "}
    {/* #switching-basics */}
    <GridSection s={section(page, 3, "grid")} /> {/* #solutions */}
    <GridSection s={section(page, 4, "grid")} /> {/* #warning-signs */}
    <OverviewSection s={section(page, 5, "overview")} /> {/* #how-we-work */}
    <GridSection s={section(page, 6, "grid")} /> {/* #after-go-live */}
    <BlocksSection s={section(page, 7, "blocks")} /> {/* #with-gs-it */}
    <OverviewSection s={section(page, 8, "overview")} /> {/* #industries */}
    <GridSection s={section(page, 9, "grid")} /> {/* #why-gs-it */}
    {/* <LogosSection s={section(page, 10, "logos")} /> */}
    {/* <TechPartners
      headerData={partnersHeaderData}
      variant={"subtitle"}
      logo={partnerslogoData}
    /> */}
    <ChoicesSection s={section(page, 11, "choices")} />{" "}
    {/* #switching-brands */}
    <ReviewsSection s={section(page, 12, "reviews")} /> {/* #client-reviews */}
    <BlocksSection s={section(page, 13, "blocks")} /> {/* #related-services */}
    <FaqBlock s={section(page, 14, "faq")} /> {/* #switching-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import IntroSection from "../sections/IntroSection";
import RolesSection from "../sections/RolesSection";
import CardsSection from "../sections/CardsSection";
import GridSection from "../sections/GridSection";
import StepsSection from "../sections/StepsSection";
import TableSection from "../sections/TableSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { iotSolutionsDubai as page } from "./data";
// import { IotHeroArt, IotOverviewDiagram } from "./IotArt"; // hero art no longer shown
// import { IotOverviewDiagram } from "./IotArt"; // overview art replaced by a photo

// The banner images and alt, for the share image (og:image, twitter:image) and the schema image
export const heroBanner = { mobbanner: page.hero.mobbanner, backgroundImage: page.hero.image.src, backgroundImageAlt: page.hero.image.alt };

// The handoff schema with the share image as the WebPage's primaryImageOfPage (the Service points at it by @id), so it follows the banner
const pageWithShareImage = async () => {
  const img = await bannerShareImage(heroBanner);
  if (!img) return page;
  return {
    ...page,
    jsonLd: page.jsonLd.map((b) =>
      b["@type"] === "WebPage"
        ? {
            ...b,
            primaryImageOfPage: {
              "@type": "ImageObject",
              "@id": `${b.url}#primaryimage`,
              url: img.url,
              contentUrl: img.url,
              width: img.width,
              height: img.height,
              caption: img.alt,
            },
          }
        : b,
    ),
  };
};

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = async () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(await pageWithShareImage()) }} />
    {/* Photo banner on a navy fade (was the inline building SVG: <Hero page={page} art={<IotHeroArt />} />) */}
    <Hero page={page} darkTone="#06264d" />
    {/* Photo in the card (was the inline diagram: <IntroSection s={section(page, 0, "intro")} art={<IotOverviewDiagram />} />) */}
    <IntroSection s={section(page, 0, "intro")} /> {/* #overview */}
    <RolesSection s={section(page, 1, "roles")} /> {/* #services */}
    <CardsSection s={section(page, 2, "cards")} /> {/* #signs */}
    <GridSection s={section(page, 3, "grid")} /> {/* #insights */}
    <StepsSection s={section(page, 4, "steps")} /> {/* #approach */}
    <TableSection s={section(page, 5, "table")} /> {/* #before-after */}
    <CardsSection s={section(page, 6, "cards")} /> {/* #why */}
    <FaqBlock s={section(page, 7, "faq")} /> {/* #faqs */}
    <Enquiry page={page} />
  </>
);

export default Index;

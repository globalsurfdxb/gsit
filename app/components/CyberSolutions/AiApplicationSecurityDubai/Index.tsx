import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import ChoicesSection from "../sections/ChoicesSection";
import GridSection from "../sections/GridSection";
import OverviewSection from "../sections/OverviewSection";
import ProblemsSection from "../sections/ProblemsSection";
import ReviewsSection from "../sections/ReviewsSection";
import BlocksSection from "../sections/BlocksSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { aiApplicationSecurity as page } from "./data";

// The banner images and alt, for the share image (og:image, twitter:image) and the schema images
export const heroBanner = { mobbanner: page.hero.mobbanner, backgroundImage: page.hero.image.src, backgroundImageAlt: page.hero.image.alt };

// The handoff schema with the share image as the WebPage and Service image, so it follows the banner
const pageWithShareImage = async () => {
  const img = await bannerShareImage(heroBanner);
  if (!img) return page;
  return {
    ...page,
    jsonLd: page.jsonLd.map((b) => {
      if (b["@type"] === "WebPage") return { ...b, primaryImageOfPage: { "@type": "ImageObject", url: img.url, width: img.width, height: img.height } };
      if (b["@type"] === "Service") return { ...b, image: img.url };
      return b;
    }),
  };
};

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = async () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(await pageWithShareImage()) }} />
    <Hero page={page} />
    <LogosSection s={section(page, 0, "logos")} />
    <ChoicesSection s={section(page, 1, "choices")} /> {/* #ai-what */}
    <GridSection s={section(page, 2, "grid")} /> {/* #ai-threats */}
    <OverviewSection s={section(page, 3, "overview")} /> {/* #ai-coverage */}
    <ProblemsSection s={section(page, 4, "problems")} /> {/* #ai-use-cases */}
    <GridSection s={section(page, 5, "grid")} /> {/* #ai-runtime */}
    <ChoicesSection s={section(page, 6, "choices")} /> {/* #ai-deploy */}
    <LogosSection s={section(page, 7, "logos")} />
    <ChoicesSection s={section(page, 8, "choices")} /> {/* #ai-solutions */}
    <ReviewsSection s={section(page, 9, "reviews")} /> {/* #client-reviews */}
    <OverviewSection s={section(page, 10, "overview")} /> {/* #why-gs-it */}
    <BlocksSection s={section(page, 11, "blocks")} /> {/* #ai-related */}
    <FaqBlock s={section(page, 12, "faq")} /> {/* #ai-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;

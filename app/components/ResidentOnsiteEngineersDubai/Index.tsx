import { managedItJsonLd } from "@/app/components/ManagedIt/seo";
import { section } from "@/app/components/ManagedIt/sections/pick";
import Hero from "@/app/components/ManagedIt/sections/Hero";
import IntroSection from "@/app/components/ManagedIt/sections/IntroSection";
import TagCardsSection from "@/app/components/ManagedIt/sections/TagCardsSection";
import TiersSection from "@/app/components/ManagedIt/sections/TiersSection";
import StepsSection from "@/app/components/ManagedIt/sections/StepsSection";
import IconGridSection from "@/app/components/ManagedIt/sections/IconGridSection";
import ComparisonSection from "@/app/components/ManagedIt/sections/ComparisonSection";
import WhySection from "@/app/components/ManagedIt/sections/WhySection";
import TeamSection from "@/app/components/ManagedIt/sections/TeamSection";
import ReviewsSection from "@/app/components/ManagedIt/sections/ReviewsSection";
import RelatedSection from "@/app/components/ManagedIt/sections/RelatedSection";
import FaqBlock from "@/app/components/ManagedIt/sections/FaqBlock";
import CallbackSection from "@/app/components/ManagedIt/sections/CallbackSection";
import { residentOnsiteEngineers as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: managedItJsonLd(page) }} />
    <Hero page={page} />
    <IntroSection s={section(page, 0, "intro")} /> {/* #overview */}
    <TagCardsSection s={section(page, 1, "tagCards")} /> {/* #services */}
    <TiersSection s={section(page, 2, "tiers")} /> {/* #models */}
    <StepsSection s={section(page, 3, "steps")} /> {/* #how-it-works */}
    <IconGridSection s={section(page, 4, "iconGrid")} /> {/* #coverage */}
    <ComparisonSection s={section(page, 5, "comparison")} subtitleClass="max-w-[52ch]" /> {/* #compare */}
    <WhySection s={section(page, 6, "why")} /> {/* #why-gs-it */}
    <TeamSection s={section(page, 7, "team")} /> {/* #accreditations */}
    <ReviewsSection s={section(page, 8, "reviews")} />
    <RelatedSection s={section(page, 9, "related")} /> {/* #related */}
    <FaqBlock s={section(page, 10, "faq")} /> {/* #faq */}
    <CallbackSection s={section(page, 11, "callback")} /> {/* #get-a-quote */}
  </>
);

export default Index;

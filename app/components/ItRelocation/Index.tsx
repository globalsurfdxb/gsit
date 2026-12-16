import { managedItJsonLd } from "@/app/components/ManagedIt/seo";
import { section } from "@/app/components/ManagedIt/sections/pick";
import Hero from "@/app/components/ManagedIt/sections/Hero";
import IntroSection from "@/app/components/ManagedIt/sections/IntroSection";
import TagCardsSection from "@/app/components/ManagedIt/sections/TagCardsSection";
import IconGridSection from "@/app/components/ManagedIt/sections/IconGridSection";
import ComparisonSection from "@/app/components/ManagedIt/sections/ComparisonSection";
import TiersSection from "@/app/components/ManagedIt/sections/TiersSection";
import StepsSection from "@/app/components/ManagedIt/sections/StepsSection";
import ChecklistsSection from "@/app/components/ManagedIt/sections/ChecklistsSection";
import TeamSection from "@/app/components/ManagedIt/sections/TeamSection";
import ReviewsSection from "@/app/components/ManagedIt/sections/ReviewsSection";
import RelatedSection from "@/app/components/ManagedIt/sections/RelatedSection";
import FaqBlock from "@/app/components/ManagedIt/sections/FaqBlock";
import CallbackSection from "@/app/components/ManagedIt/sections/CallbackSection";
import { itRelocation as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: managedItJsonLd(page) }} />
    <Hero page={page} />
    <IntroSection s={section(page, 0, "intro")} /> {/* #overview */}
    <TagCardsSection s={section(page, 1, "tagCards")} /> {/* #services */}
    <IconGridSection s={section(page, 2, "iconGrid")} /> {/* #relocation-types */}
    <ComparisonSection s={section(page, 3, "comparison")} /> {/* #comparison */}
    <TiersSection s={section(page, 4, "tiers")} /> {/* #cutover */}
    <StepsSection s={section(page, 5, "steps")} /> {/* #how-we-deliver */}
    <ChecklistsSection s={section(page, 6, "checklists")} /> {/* #readiness */}
    <TeamSection s={section(page, 7, "team")} /> {/* #team */}
    <ReviewsSection s={section(page, 8, "reviews")} /> {/* #reviews */}
    <RelatedSection s={section(page, 9, "related")} /> {/* #related */}
    <FaqBlock s={section(page, 10, "faq")} /> {/* #faq */}
    <CallbackSection s={section(page, 11, "callback")} /> {/* #get-a-quote */}
  </>
);

export default Index;

import { managedItJsonLd } from "@/app/components/ManagedIt/seo";
import { section } from "@/app/components/ManagedIt/sections/pick";
import Hero from "@/app/components/ManagedIt/sections/Hero";
import IntroSection from "@/app/components/ManagedIt/sections/IntroSection";
import IconGridSection from "@/app/components/ManagedIt/sections/IconGridSection";
import TagCardsSection from "@/app/components/ManagedIt/sections/TagCardsSection";
import StepsSection from "@/app/components/ManagedIt/sections/StepsSection";
import ComparisonSection from "@/app/components/ManagedIt/sections/ComparisonSection";
import GradientCardsSection from "@/app/components/ManagedIt/sections/GradientCardsSection";
import ChecklistsSection from "@/app/components/ManagedIt/sections/ChecklistsSection";
import TeamSection from "@/app/components/ManagedIt/sections/TeamSection";
import ReviewsSection from "@/app/components/ManagedIt/sections/ReviewsSection";
import RelatedSection from "@/app/components/ManagedIt/sections/RelatedSection";
import FaqBlock from "@/app/components/ManagedIt/sections/FaqBlock";
import CallbackSection from "@/app/components/ManagedIt/sections/CallbackSection";
import { onCallItSupport as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: managedItJsonLd(page) }} />
    <Hero page={page} />
    <IntroSection s={section(page, 0, "intro")} /> {/* #overview */}
    <IconGridSection s={section(page, 1, "iconGrid")} /> {/* #common-requests */}
    <TagCardsSection s={section(page, 2, "tagCards")} /> {/* #services */}
    <StepsSection s={section(page, 3, "steps")} /> {/* #how-it-works */}
    <ComparisonSection s={section(page, 4, "comparison")} /> {/* #comparison */}
    <GradientCardsSection s={section(page, 5, "gradientCards")} /> {/* #who-its-for */}
    <ChecklistsSection s={section(page, 6, "checklists")} /> {/* #before-you-call */}
    <TeamSection s={section(page, 7, "team")} /> {/* #why-gs-it */}
    <ReviewsSection s={section(page, 8, "reviews")} /> {/* #reviews */}
    <RelatedSection s={section(page, 9, "related")} /> {/* #related */}
    <FaqBlock s={section(page, 10, "faq")} /> {/* #faq */}
    <CallbackSection s={section(page, 11, "callback")} /> {/* #get-a-quote */}
  </>
);

export default Index;

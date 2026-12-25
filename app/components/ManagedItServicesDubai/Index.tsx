import { managedItJsonLd } from "@/app/components/ManagedIt/seo";
import { section } from "@/app/components/ManagedIt/sections/pick";
import Hero from "@/app/components/ManagedIt/sections/Hero";
// import IntroSection from "@/app/components/ManagedIt/sections/IntroSection"; // hidden, see below
import StrugglingIssuesSection from "@/app/components/ItInfrastructure/Sections/StrugglingIssuesSection";
import ComparisonSection from "@/app/components/ManagedIt/sections/ComparisonSection";
import TagCardsSection from "@/app/components/ManagedIt/sections/TagCardsSection";
import TeamSection from "@/app/components/ManagedIt/sections/TeamSection";
import ChecklistsSection from "@/app/components/ManagedIt/sections/ChecklistsSection";
import TiersSection from "@/app/components/ManagedIt/sections/TiersSection";
import ReviewsSection from "@/app/components/ManagedIt/sections/ReviewsSection";
import CtaBarSection from "@/app/components/ManagedIt/sections/CtaBarSection";
import IconGridSection from "@/app/components/ManagedIt/sections/IconGridSection";
import StepsSection from "@/app/components/ManagedIt/sections/StepsSection";
import RelatedSection from "@/app/components/ManagedIt/sections/RelatedSection";
import FaqBlock from "@/app/components/ManagedIt/sections/FaqBlock";
import CallbackSection from "@/app/components/ManagedIt/sections/CallbackSection";
import { managedItServicesDubai as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: managedItJsonLd(page) }} />
    <Hero page={page} />
    {/* Hidden: <IntroSection s={section(page, 0, "intro")} /> #understanding */}
    <StrugglingIssuesSection data={section(page, 0, "issues").data} />
    <TagCardsSection s={section(page, 2, "tagCards")} /> {/* #whats-included */}
    <ComparisonSection s={section(page, 1, "comparison")} /> {/* #amc-vs-managed */}
    <ChecklistsSection s={section(page, 4, "checklists")} /> {/* #right-fit */}
    <TiersSection s={section(page, 5, "tiers")} /> {/* #plans */}
    <TiersSection s={section(page, 6, "tiers")} /> {/* #sla */} 
     <ReviewsSection s={section(page, 7, "reviews")} /> {/* #reviews */}
    <TeamSection s={section(page, 3, "team")} /> {/* #team */}
    <CtaBarSection s={section(page, 8, "ctaBar")} /> {/* #discovery-call */}
    <IconGridSection s={section(page, 9, "iconGrid")} /> {/* #industries */}
    <StepsSection s={section(page, 10, "steps")} /> {/* #getting-started */}
    <RelatedSection s={section(page, 11, "related")} /> {/* #related */}
    <FaqBlock s={section(page, 12, "faq")} /> {/* #faq */}
    <CallbackSection s={section(page, 13, "callback")} /> {/* #get-started */}
  </>
);

export default Index;

import type { CallbackFormData } from "@/app/components/common/Banner/FooterCtaWithForm";
import type { BusinessFitData } from "@/app/components/ItAmcDubai/Sections/TheRightFit/BusinessFitGrid";
import type { CoverageModelItem } from "@/app/components/ItAmcDubai/Sections/coverageModels";
import type { PartnerCard } from "@/app/components/ItAmcDubai/OnePartnerSection";

// Data shapes for the Managed IT service pages (IT Relocation, On-Call & 24/7 IT Support, Resident & On-Site Engineers)

export type Img = { src: string; alt: string; width: number; height: number };
export type Link = { text: string; href: string; hideUrl?: boolean; mobileText?: string }; // hideUrl: optional, for same-page targets ("#…"): no address shows on hover; mobileText: optional label on phones only (CtaBarView)

// Section heading. variant: "split" puts the intro line beside the heading with a rule under it,
// "stack" puts it under the heading; "stackRule" adds the rule to the stacked layout.
export type Head = {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  variant?: "split" | "stack" | "stackRule";
};

// Text with inline links: each link's text is found in the paragraph and linked
export type Rich = { text: string; links?: Link[] };

// Blue call-to-action bar with a white button
export type CtaBar = { kicker?: string; title: string; text: string; button: Link };

// Bordered box: copy on the left, ticked lines on the right, optional button under the copy
export type InfoBox = { title: string; text: string; links?: Link[]; checks: string[]; button?: Link & { shortText?: string } }; // links: phrases in the text that link; "\n" in the text starts a new line; button.shortText: optional, shown when the full label would wrap

type Sec<T extends string, P> = { type: T; id?: string } & P;

export type Section =
  // Overview (copy + crossfading photos), a rule, then the benefit cards with the blue outcome bar
  | Sec<
      "intro",
      {
        overview: { tag: string; heading: string; highlightLast: number; paragraphs: Rich[]; images?: Img[] }; // no images: copy runs full width
        benefits?: {
          head: Head;
          cardHeading?: "h3" | "h4"; // optional: heading level of the card titles (default h4)
          cards: (Required<Pick<PartnerCard, "icon">> & Pick<PartnerCard, "title" | "description" | "gradient">)[];
          outcome: { tag: string; title: string; description: string; badges: string[] };
        };
      }
    >
  // Heading and button on the left, icon list of common problems on the right (IT Infrastructure block)
  | Sec<"issues", { data: import("@/app/components/ItInfrastructure/Sections/StrugglingIssuesSection").StrugglingIssuesData }>
  // Tagged cards (IT AMC coverage-model cards), then an optional info box and CTA bar
  | Sec<"tagCards", { head: Head; items: (Omit<CoverageModelItem, "id"> & { href?: string })[]; box?: InfoBox; cta?: CtaBar }>
  // Icon cards, four to a row; the last tile is a navy card that links on
  | Sec<"iconGrid", { head: Head; items: { icon: string; title: string; text: string }[]; last: { title: string; text: string; href: string; hideUrl?: boolean } }>
  // Comparison table (IT AMC table): data as ComparisonTableSection takes it
  | Sec<"comparison", { data: import("react").ComponentProps<typeof import("@/app/components/ItAmcDubai/Sections/ComparisonTableSection").default>["data"]; footerHeading?: "h3" | "h4" }> // footerHeading: optional, level of the footer card titles (default h4)
  // Three option cards with a big figure (IT AMC SLA cards), then an optional info box and CTA bar
  | Sec<"tiers", { data: import("react").ComponentProps<typeof import("@/app/components/ItAmcDubai/Sections/SlaEscalationSection").default>["data"]; box?: InfoBox; cta?: CtaBar }>
  // Numbered steps, then an optional info box with a button
  // Optional cards: a titled row of soft gradient icon cards under the steps (NOC page: incident priorities)
  | Sec<
      "steps",
      {
        head: Head;
        items: { title: string; text: string }[];
        cards?: { title: string; text: string; items: { icon: string; title: string; description: string; gradient: string }[] };
        box?: InfoBox;
      }
    >
  // Two ticked lists in a tinted panel, then a blue note (IT AMC "right fit" block)
  | Sec<"checklists", { head: Head; fit: BusinessFitData }>
  // Team roles and the accreditation badges (IT AMC team block); leave teams empty for badges only
  | Sec<"team", { head: Head; teams: { id: string; title: string; description: string; icon: string }[]; accreditation: { title: string; subtitle: string } }>
  // Soft gradient icon cards, three to a row, then an optional CTA bar
  | Sec<"gradientCards", { head: Head; cards: { icon: string; title: string; description: string; gradient: string }[]; cta?: CtaBar; cardHeading?: "h3" | "h4" }> // cardHeading: optional (default h4)
  // Numbered reason cards with an icon and a blue top edge
  | Sec<"why", { head: Head; items: { icon: string; title: string; text: string }[] }>
  // A standalone blue CTA bar between sections
  | Sec<"ctaBar", { cta: CtaBar }>
  // Google reviews (shared testimonials)
  | Sec<"reviews", { head: Head }>
  // Related services slider (IT AMC related block)
  | Sec<"related", { head: Head; items: { icon: string; title: string; href: string }[]; desktopGrid?: boolean }> // desktopGrid: optional, desktop shows all cards in a 4-column grid instead of the slider
  | Sec<"faq", { head: Head; items: { question: string; answer: string; links?: { text: string; href?: string }[] }[] }>
  // Call-back section with the form
  | Sec<
      "callback",
      {
        image?: string; // not used with plain
        imageAlt?: string; // optional alt for the photo (default empty)
        imageRatio?: number; // photo height ÷ width: sizes the space above the copy on phones
        plain?: boolean; // white section with no photo: copy and checklist left, bordered form right
        points?: string[]; // checklist under the text
        note?: string; // optional short note after the points
        mobileImage?: string; // optional phone photo (default: image)
        mobileImageRatio?: number; // its height ÷ width; used instead of imageRatio when mobileImage is set
        mobileImageFade?: boolean; // phones: white fade over the bottom of the photo, into the copy (default off)
        tag: string;
        heading: string;
        highlightLast: number;
        text: string;
        button?: Link; // omit when the form beside it is the only action
        contactButtons?: boolean; // Call + Email buttons under the points
        form: CallbackFormData;
      }
    >;

export interface ManagedItPage {
  slug: string;
  seo: {
    title: string;
    description: string;
    robots: string;
    ogTitle: string;
    ogDescription: string;
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: string;
    imageType?: string; // optional, e.g. "image/jpeg": adds og:image:type and og:image:secure_url
    ogUrl?: string; // optional: og:url when it differs from the page's SITE address, e.g. the live gs-it.ae URL from the handoff
    twitterTitle: string;
    twitterDescription: string;
  };
  hero: {
    tag: string;
    heading: string;
    highlightLast: number;
    description: string;
    buttons: (Link & { outline: boolean; transparent?: boolean; shortText?: string; mobileText?: string })[]; // shortText: shown when the full label would wrap; mobileText: shown on phones only; transparent: outline button with no white fill
    points: { value: string; desc: string }[];
    image: Img; // desktop background
    mobileImage: Img;
    tabletImage?: string; // optional photo for 768–1279px, behind a white fade
    mobileImageRatio?: string; // optional: phones crop the mobile photo to this width/height (e.g. "4/3") to make it shorter
    mobileImagePosition?: string; // optional: part of the photo the phone crop keeps (CSS object-position, default "center")
    noFade?: boolean; // opt-in: no white fade layer over the desktop photo
    tabletOverlay?: boolean; // opt-in: tablets (768–1279px) keep the desktop photo with a white fade from the left
  };
  trustedBy: { src: string; alt: string }[];
  trustedBySmall?: boolean; // shorter logos, centred in their slots
  sections: Section[];
  jsonLd: Record<string, unknown>[];
}

// Head tags of one page
export type ManagedItSeo = ManagedItPage["seo"];
// Visible content of one page, for a page that keeps its head tags and JSON-LD in its own seo.ts
export type ManagedItContent = Omit<ManagedItPage, "seo" | "jsonLd">;

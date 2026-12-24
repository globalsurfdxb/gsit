import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { TextWithLinks } from "@/app/components/common/TextLinks";
import type { HeadVariant } from "@/app/components/CctvAmc/Sections/parts";

// Data for the CCTV environment pages (schools, hospitals, offices…), built from the
// "ai27gsit-cctv-handoff" split-hero template. Sections render in the order given.

export interface Head {
  tag: string;
  heading: string; // "\n" splits the grey line from the blue line
  highlightLast: number;
  intro?: TextWithLinks;
  variant?: HeadVariant; // this section's heading look; when left out, the page's headVariant applies
}

export interface Btn {
  text: string;
  shortText?: string; // optional: shown in place of text only when text would wrap onto two lines
  href: string;
  hideUrl?: boolean; // opt-in for same-page targets ("#…"): rendered as a button, so no address shows on hover
}

// Line under a section's cards: optional button + note
export interface Row {
  button?: Btn;
  text: TextWithLinks;
}

// Icons are the inner markup of a 24×24 outline SVG
export interface CapsSection {
  type: "caps";
  id: string;
  head: Head;
  items: { icon: string; title: string; text: TextWithLinks; outcome?: TextWithLinks }[];
  row?: Row;
}

export interface CoverageSection {
  type: "coverage";
  id: string;
  head: Head;
  plan: { title: string; badge: string; svg: string }; // svg: full <svg> markup of the camera plan
  hint: string;
  zones: { title: string; verb: string; text: string }[]; // zone n ↔ cameras with data-z="n"
}

export interface FormatsSection {
  type: "formats";
  id: string;
  head: Head;
  needLabel: string; // read by screen readers before the challenge
  doLabel: string;
  items: { icon: string; title: string; need: string; do: TextWithLinks }[];
}

export interface NeedsSection {
  type: "needs";
  id: string;
  head: Head;
  needLabel: string;
  doLabel: string;
  rows: { icon?: string; title: string; text: TextWithLinks; solution: TextWithLinks }[];
  offset?: boolean; // on desktop, start "What we do" level with the title instead of the top of the row
}

export interface PosCard {
  label: string;
  title: [string, string]; // second part is muted
  kind: "tick" | "cross";
  items: string[];
  dark?: boolean;
}

export interface PositionsSection {
  type: "positions";
  id: string;
  head: Head;
  cards: PosCard[];
  row?: Row;
}

export interface SiraCard {
  icon: { src: string; alt: string; width: number; height: number };
  title: [string, string];
  chips?: string[];
  text: TextWithLinks;
  button: Btn;
  dark?: boolean;
}

export interface SiraSection {
  type: "sira";
  id: string;
  head: Head;
  cards: SiraCard[];
}

export interface ProcessSection {
  type: "process";
  id: string;
  head: Head;
  columns?: 3 | 5; // steps per row on desktop
  steps: { title: string; text: TextWithLinks }[];
  image?: { src: string; alt: string; caption?: string; position?: string };
  panel?: { title: string; titleTag?: "h2" | "h3"; text: string; buttons: Btn[]; checklist: string[] }; // titleTag: opt-in heading level of the title (default h3, same look)

}

export interface WhySection {
  type: "why";
  id: string;
  head: Head;
  tinted?: boolean; // warehouse template: tinted cards, smaller icons
  items: { icon: { src: string; width: number; height: number }; title: string; text: TextWithLinks }[];
}

export interface RelatedSection {
  type: "related";
  id: string;
  head: Head;
  wide?: boolean; // warehouse template: wider 365:220 photos
  items: { image: string; alt: string; position?: string; title: string; text: string; href: string }[];
}

// Numbered tinted cards, e.g. "Why hotel CCTV fails SIRA inspection" (title optional)
export interface ChecklistSection {
  type: "checklist";
  id: string;
  head: Head;
  items: { title?: string; text: string }[];
  row?: Row;
}

// Camera type cards: product photo, title, text and a "Best for" line
export interface CamerasSection {
  type: "cameras";
  id: string;
  head: Head;
  bestLabel: string;
  items: { image: string; alt: string; title: string; text: string; best: string }[];
}

/* ---------- Warehouse template ("hero--bleed" page) ---------- */

// Tinted note under a section's cards: icon chip + text (bold phrases via links without href)
export interface Note {
  icon: string;
  text: TextWithLinks;
}

// Services in a 3-column grid with dividers
export interface ServiceGridSection {
  type: "service-grid";
  id: string;
  head: Head;
  items: { icon: string; title: string; text: TextWithLinks; outcome?: TextWithLinks }[];
  note?: Note;
}

// Static camera plan with numbered zones and a Read / Identify / Observe / Detect tag
export interface ZonesSection {
  type: "zones";
  id: string;
  head: Head;
  plan: { title: string; badge: string; svg: string };
  zones: { n: number; title: string; tag: string; strong?: boolean; text: string }[];
  note: string;
}

// Problem / "What we do" cards
export interface ChallengesSection {
  type: "challenges";
  id: string;
  head: Head;
  doLabel: string;
  items: { icon: string; title: string; text: string; fix: string }[];
  note?: Note;
}

// Two labelled tick-list cards (light + dark)
export interface PathsSection {
  type: "paths";
  id: string;
  head: Head;
  cards: { label: string; title: string; items: string[]; dark?: boolean }[];
  row?: Row;
}

// SIRA + maintenance cards, title with an inline blue phrase
export interface SiraCardsSection {
  type: "sira-cards";
  id: string;
  head: Head;
  cards: {
    icon: { src: string; alt: string; width: number; height: number };
    title: string;
    highlight?: string; // appended to the title in blue
    chips?: string[];
    text: TextWithLinks;
    button: Btn;
    dark?: boolean;
  }[];
}

// Horizontal camera cards with a "Used for" pill
export interface CameraListSection {
  type: "camera-list";
  id: string;
  head: Head;
  useLabel: string; // read by screen readers before the pill
  items: { image: string; alt: string; title: string; text: string; use: string }[];
}

// Photo beside vertical numbered steps, then a call-to-action panel
export interface StepsSection {
  type: "steps";
  id: string;
  head: Head;
  image: { src: string; alt: string; caption: string };
  steps: { title: string; text: TextWithLinks }[];
  cta: { title: string; text: string; buttons: Btn[] };
}

export type EnvSection =
  | ServiceGridSection
  | ZonesSection
  | ChallengesSection
  | PathsSection
  | SiraCardsSection
  | CameraListSection
  | StepsSection
  | CapsSection
  | CoverageSection
  | FormatsSection
  | NeedsSection
  | PositionsSection
  | SiraSection
  | ProcessSection
  | WhySection
  | RelatedSection
  | ChecklistSection
  | CamerasSection;

export interface ConsultData {
  id: string; // anchor the page's buttons point to
  tag: string;
  heading: string;
  highlightLast: number;
  text?: string;
  image: string;
  steps: { title: string; text: string }[];
  help?: TextWithLinks; // note under the steps, e.g. "Useful to include: …"
  form: {
    title: string;
    sub: string;
    companyPlaceholder: string;
    serviceLabel: string;
    services: { value: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submitText: string;
    doneText: string;
  };
}

export interface EnvPageData {
  slug: string; // e.g. "/cctv-for-schools-and-educational-institutions"
  seo: {
    title: string;
    description: string;
    image: string; // jpg for social cards
    imageWidth: number;
    imageHeight: number;
    imageAlt: string;
    crumb: string; // breadcrumb label of this page
    ogTitle?: string; // opt-in: og:/twitter: title when it differs from the page title
    ogDescription?: string; // opt-in: og:/twitter: description when it differs from the meta description
  };
  // opt-in: the SEO handoff's schema blocks, printed in place of the generated ones (envPageJsonLd in seo.ts).
  // The FAQPage questions follow the visible FAQ; the WebPage and Service images follow the banner.
  jsonLd?: Record<string, unknown>[];
  service: {
    name: string;
    serviceType: string;
    description: string;
    audience?: { type: string; name?: string; audienceType?: string }; // schema.org audience, e.g. EducationalAudience
    related: { name: string; url: string }[];
    offers: string[];
  };
  banner: FeatureItem;
  bannerNoFade?: boolean; // opt-in: no fade over the desktop banner photo (1280px+); tablets keep a white fade from the left (not with bannerDark)
  bannerDark?: boolean; // opt-in: white copy and navy phone background, for dark or saturated banner photos
  bannerAccentPrimary?: boolean; // with bannerDark: heading highlight and point values in the primary colour (768px+)
  bannerOverlayHideFrom?: number; // opt-in: hide the fade over the banner photo from this screen width up, in px (e.g. 1400); smaller screens keep it
  clients?: boolean | string[]; // show the "Our clients" logo strip under the hero (all logos, or only these alts)
  sections: EnvSection[];
  headVariant?: HeadVariant; // heading look for every section ("default" = site standard); a section's own head.variant wins
  // links: optional, phrases in an answer that link to another page (passed through to FaqSection)
  faq: { tag: string; heading: string; highlightLast: number; subhead: string; contact?: boolean; faqData: { question: string; answer: string; links?: { text: string; href?: string }[] }[] };
  consult: ConsultData;
}

// A page's SEO kept in its own file (seo/<page-slug>.ts): meta, OG/Twitter, schema and Service details.
// The page joins it with its content (data/<page-slug>.ts): { ...content, ...seo }.
export type EnvPageSeo = Pick<EnvPageData, "seo" | "jsonLd" | "service">;
export type EnvPageContent = Omit<EnvPageData, "seo" | "jsonLd" | "service">;

import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";

// Page data for the cybersecurity service pages (/soc-as-a-service, /xdr-solutions-dubai,
// /vulnerability-management, /vapt-testing-services) and the Identity & Access pages (/identity-and-access-management-solutions,
// /privileged-access-management-dubai, /secure-remote-access-dubai).
// Each page has its own folder (e.g. app/components/SocAsAService): data.ts (content), seo.ts (head tags and JSON-LD)
// and an Index that lays out its sections.

export interface Head {
  tag: string;
  heading: string; // two lines split by "\n"; the second is blue
  highlightLast: number;
  subhead: string;
}

export interface Img {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Btn {
  text: string;
  href: string;
  outline: boolean;
  shortText?: string; // shown instead of text when text would wrap in the button (ProcPanel)
  hideUrl?: boolean; // optional, same-page "#…" target as a button, no address on hover (ProcPanel); default off
}

// Image beside a call-to-action panel with buttons and a checklist
// heading: in place of title, a two-line section heading (h2) with the last words blue (IAM: "Still Sending MFA Codes by SMS?")
export interface ProcData {
  image: Img;
  caption?: string;
  title?: string;
  heading?: { text: string; highlightLast: number };
  text: string;
  buttons: Btn[];
  checks?: string[];
}

// Phrases in a note or an answer that link to another page (first match of each)
export type Links = { text: string; href?: string }[];

interface Base {
  id: string;
  head: Head;
  note?: string; // small print under the section
  noteLinks?: Links; // phrases in the note that link to another page
}

export type Section =
  | (Base & {
      type: "overview";
      paragraphs: string[];
      paragraphLinks?: Links; // phrases in the paragraphs that link to another page (PAM: "IAM & MFA page")
      list?: { n: string; kicker?: string; title: string; text: string }[];
      cycle?: { title: string; steps: { title: string; text: string }[] };
      callout?: { strong?: string; text: string }; // strong: bold lead-in (IAM's callout is plain text)
      image: Img;
      centered?: boolean; // photo in a centred box at its own proportions instead of filling the column
      imageTop?: boolean; // anchor the cropped photo to its top edge (secure remote access)
    })
  // columns 4: four to a row from 1280px; iconLeft + tint: icon beside the text on tinted cards (IAM capabilities)
  | (Base & { type: "cards"; items: { icon: string; title: string; text: string }[]; columns?: 4; iconLeft?: boolean; tint?: boolean })
  // columns 5: five to a row from 1280px (three from 768px), e.g. PAM's five steps
  | (Base & { type: "steps"; items: { number: string; title: string; description: string }[]; proc?: ProcData; columns?: 5 })
  | (Base & { type: "numbered"; items: { title: string; text: string }[] })
  | (Base & {
      type: "providers";
      cols?: 3; // three to a row on large screens instead of four
      cards: { logo: Img; vendor: string; title: string; sub?: string; blocks: { label?: string; text: string }[]; links?: { href: string; text: string }[] }[];
    })
  | (Base & { type: "related"; items: { href: string; image: string; title: string; text: string }[] })
  // head.contact: the shared "Can't find your question? Call … or email …" line as the subhead (FaqSection)
  | (Base & { type: "faq"; head: Head & { contact?: boolean }; items: { question: string; answer: string; links?: Links }[] })
  // Red numbered risk cards (ThreatCards; IAM problem)
  | (Base & { type: "threats"; items: { title: string; text: string }[] })
  // Three factor cards (one dark) with a two-tone title, then a line beside a blue rule (FactorCards)
  | (Base & { type: "factors"; items: { icon: string; title: string; muted: string; text: string; dark?: boolean }[]; rule?: string })
  // Lead paragraph, a caption and a four-column table with a level pill per row (MethodTable)
  | (Base & {
      type: "methods";
      lede?: string;
      caption?: string;
      label: string; // accessible name of the table
      columns: string[];
      rows: { method: string; how: string; level: { text: string; tone: "low" | "mid" | "high" }; detail?: string; use: string }[];
    })
  // Two cards with an icon, a title, an optional gold badge and ticked lines; dark: navy card (OwnCards)
  | (Base & { type: "own"; cards: { icon: string; title: string; badge?: string; dark?: boolean; checks: string[] }[] })
  // Navy card with a large figure beside four reasons (WhyLead from the solution pages)
  | (Base & { type: "why"; lead: { icon?: string; value: string; title: string; text: string }; items: { icon: string; title: string; text: string }[] })
  // Photo beside a call-to-action panel on its own, without a section header (ProcPanel)
  | { type: "proc"; id: string; proc: ProcData }
  | (Base & { type: "scope"; cards: { dark: boolean; label: string; title: string; muted: string; text: string }[] })
  | (Base & { type: "table"; columns: string[]; rows: { label: string; text: string }[] })
  | (Base & {
      type: "define";
      items: { highlight: boolean; acronym: string; title: string; text: string }[];
      duo: { title: string; text: string }[];
    })
  | (Base & { type: "text"; paragraphs: string[]; buttons: Btn[] });

// One kind of section, e.g. SectionOf<"cards">
export type SectionOf<T extends Section["type"]> = Extract<Section, { type: T }>;

// Head tags of one page; kept in the page's seo.ts with its JSON-LD
export interface CyberSeo {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  twitterTitle: string;
  twitterDescription: string;
}

// Visible content of one page; kept in the page's data.ts
export interface CyberPageData {
  slug: string;
  hero: BannerData;
  sections: Section[];
  // closing call to action: copy and steps on the background photo, form on a frosted card; each page's Index places it
  cta: {
    id: string; // anchor the page's "Discuss your requirements" buttons point at
    image: string;
    narrowForm?: boolean; // optional: form card at most 542px wide, like the IT AMC page
    tag: string; // "" for none
    heading: string;
    highlightLast: number;
    lead: string; // "" for none
    steps: (string | { title: string; text: string })[]; // a plain string: title only
    contacts: { href: string; text: string }[];
    formTitle: string;
    formSub: string;
    select: { name: string; label: string; empty: string; options: (string | { label: string; value: string })[] }; // { label, value }: a sent value that differs from the label (Secure Remote Access)
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
  };
}

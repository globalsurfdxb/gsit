import type { CrumbItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoTile, BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { ServiceItem } from "@/app/components/common/Sections/ServicesGrid";
import type { ProblemRow } from "@/app/components/common/Sections/ProblemSolution";
import type { StepItem } from "@/app/components/common/Sections/ProcedureSteps";
import type { CtaBandButton } from "@/app/components/common/Sections/CtaBand";
import type { EnquiryField } from "@/app/components/common/Sections/enquiry";
import type { CompareGridProps } from "./HighlightCompare";

// Page data for the cybersecurity solution pages (/endpoint-security, /email-security,
// /device-management-solutions, and the network & application security pages: /next-generation-firewall,
// /cloud-firewall, /web-application-firewall-dubai, /ai-application-security-dubai), and the IT infrastructure
// pages built on the same design (/switching-and-routing-solutions, /managed-wifi-solutions-dubai,
// /sd-wan-branch-connectivity-dubai, /ip-phone-solutions, /cloud-pbx-dubai, /call-center-solutions) and /intercom-systems.
// One file per page in ./data, generated word for word from the design handoff.

// Section heading: two lines split by "\n"; the last `highlightLast` words are blue
export interface Head {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
}

export interface Img {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface LinkItem {
  text: string;
  href: string;
}

// icon: inner markup of a 24×24 outline SVG from the design (rendered by LucideIcon)
export interface IconItem {
  icon: string;
  title: string;
  text: string;
  fix?: { label: string; text: string }; // "How we stop it: …" line
}

export interface CompareCell {
  text: string;
  check?: boolean; // tick before the text
  mark?: "yes" | "no"; // green tick or red cross before the text (e.g. Teams vs traditional PBX)
  strong?: boolean; // short bold value, e.g. "Manage the device"
}


// Text with some phrases linked (first match of each); a phrase without href is set in bold
export interface Rich {
  text: string;
  links?: { text: string; href?: string }[];
}

// Illustrative example card: a sizing summary, a tuning report or an event log
export interface Sample {
  title: string;
  label?: string; // e.g. "Illustrative example"
  rows?: { label: string; text: string }[]; // label / value lines
  stages?: { strong: string; text: string; active?: boolean }[]; // stage pills, e.g. "Watch · Week 1: log only"
  bars?: { title: string; items: { label: string; value: string; percent: number; ok?: boolean }[]; note?: string };
  chips?: { text: string; active?: boolean }[];
  table?: {
    columns: string[];
    rows: { cells: (string | { code: string; before?: string })[]; status: { text: string; tone: "red" | "amber" | "blue" | "green" } }[];
  };
  foot?: string; // small note at the bottom
}

// Option, brand or comparison card
export interface Choice {
  icon?: string; // lucide name or SVG markup, in a square at the top left
  iconInline?: boolean; // icon beside the title instead of above it
  logo?: { src: string; alt: string }; // brand logo at the top
  image?: { src: string; alt: string; width: number; height: number }; // photo across the top of the card (e.g. property types on the intercom page)
  partner?: string; // small pill under the logo, e.g. "Authorized Partner"
  badge?: string; // small pill at the top right, e.g. "Most offices"
  title: string;
  text?: Rich;
  // label / value lines under a rule; checks: ticked lines; blue: highlighted value (e.g. "Often a fit when")
  rows?: { label: string; text?: string; checks?: string[]; blue?: boolean }[];
  link?: { text: string; href: string }; // text link with an arrow at the bottom
  button?: { text: string; href: string }; // outline pill button at the bottom
  dark?: boolean; // navy card
  checks?: Rich[]; // ticked lines under a rule (e.g. sector cards on the SD-WAN page)
  buttons?: { text: string; href: string }[]; // full-width outline pill buttons stacked at the bottom (e.g. two Cisco product pages)
}

// Status pill with a dot: green (e.g. "Healthy"), blue, amber (a warning) or grey
export interface Tag {
  text: string;
  tone: "green" | "blue" | "amber" | "grey";
}

// Panel beside a definition (section type "def")
export type DefPanel =
  // Two layer cards with ticked lines over a navy strip of numbered steps (switching & routing overview)
  | {
      kind: "layers";
      label: string; // accessible name, e.g. "Switching and routing at a glance"
      layers: { icon: string; kicker: string; title: string; checks: string[] }[];
      scope: { title: string; steps: string[] };
    }
  // Link health rows (status, figures and a bar; warn: amber bar) over where each app is sent (SD-WAN)
  | {
      kind: "health";
      title: string;
      label?: string; // e.g. "Illustrative example"
      links: { name: string; tag: Tag; stats: { label: string; value: string }[]; percent: number; warn?: boolean }[];
      policy: { title: string; items: { text: string; tag: Tag }[] };
      note?: string;
    };

// One of two panels side by side (Extra "panels"): white, tinted or navy, with a title, a grey line, then
// ticked lines (two columns), dotted lines or icon features, a line under a rule and an outline button
export interface InfoPanel {
  tone: "white" | "tint" | "dark";
  title: string;
  sub?: string;
  checks?: string[];
  dots?: string[];
  feats?: { icon: string; title: string; text: string }[];
  text?: Rich;
  button?: { text: string; href: string };
}

// Small link card: title, a short line and an arrow
export interface LinkCard {
  title: string;
  text: string;
  href: string;
  more?: string; // line at the bottom, e.g. "Explore NGFW"
}

// Blocks that can follow a section's main content
export type Extra =
  // Light band with a question and buttons
  | { kind: "band"; title: string; text?: string; buttons: CtaBandButton[] }
  // Light band with a title, an optional line beside a blue rule, ticked lines and a button
  | { kind: "checks"; title: string; text?: string; checks: string[]; button?: { text: string; href: string } }
  | { kind: "sample"; sample: Sample }
  // Info note with an icon
  | { kind: "note"; icon?: string; title?: string; text: Rich; tint?: boolean }
  // Cards on the shared ServicesGrid card, under an optional title
  | { kind: "cards"; title?: string; columns?: 2 | 3 | 4; items: ServiceItem[] }
  | { kind: "choices"; columns?: 2 | 3 | 4 | 5; items: Choice[]; title?: string }
  // Link cards (the first navy) under an optional title, with an optional line under them
  | { kind: "links"; title?: string; columns?: 3 | 4 | 5; items: LinkCard[]; foot?: Rich; plainFirst?: boolean }
  | { kind: "compare"; compare: Omit<CompareGridProps, "className"> }
  // Two blocks side by side
  | { kind: "pair"; items: Extra[]; wideFirst?: boolean }
  // Stages joined by arrows under an optional title, the last tinted (e.g. MPLS today → hybrid → internet-first)
  | { kind: "path"; title?: string; items: { kicker: string; title: string; text: string }[] }
  // Two panels side by side (e.g. good fit / not yet; encrypted connectivity / segmentation). wideFirst: 7 / 5 split
  | { kind: "panels"; items: InfoPanel[]; wideFirst?: boolean }
  // Example table on a panel beside a title, paragraphs and a line beside a blue rule (e.g. a sample segmentation policy).
  // table.blockLast: the last column in red (what is blocked)
  | {
      kind: "example";
      table: { title: string; label?: string; caption: string; columns: string[]; rows: { label: string; cells: string[] }[]; blockLast?: boolean };
      title: string;
      paragraphs: Rich[];
      rule?: string;
    };

// Risk card: the line under the rule can carry bold phrases (Rich, phrase without href)
export interface RiskItem {
  icon: string;
  title: string;
  text: string;
  fix?: { label: string; text: string | Rich };
}

// Partner tile: a logo, or a brand name in text when there is no logo; href links the tile to the partner page
export type PartnerTile = (Img | { text: string }) & { href?: string };

// One service on the "services" section
export interface ServiceRow {
  image: Img;
  title: string;
  paragraphs: string[];
  note?: { label: string; text: string }; // e.g. "Best for: …"
  button: LinkItem & { shortText?: string }; // shortText: shown instead of text when text would wrap in the button
  list?: { title: string; text: string }[]; // ticked items with a title and a line
  checks?: string[]; // plain checklist instead of the list
}

interface Base {
  id?: string;
  head: Head;
  after?: Extra[]; // blocks under the section's main content
}

export type Section =
  // Dark summary card beside "How we deliver" steps
  | (Base & {
      type: "deliver";
      card: { icon: string; title: string; muted: string; text: string; link?: LinkItem }; // link optional
      caption: string;
      steps: { icon: string; meta: string; title: string; text: string }[];
    })
  // Heading over a wide photo, then paragraphs and a note
  | (Base & { type: "intro"; image: Img; paragraphs: string[]; note?: string; layout?: "split" })
  // Icon cards (IconCardGrid). devices: five to a row
  // note: optional line under the grid (e.g. "Feature availability depends on …")
  | (Base & { type: "cards"; variant: "risks" | "caps" | "threats" | "devices" | "roles"; items: IconItem[]; note?: string })
  // Comparison table with the first value column highlighted
  | (Base & {
      type: "compare";
      caption: string;
      label: string;
      columns: { label: string; short?: string; badge?: string; href?: string }[]; // short: name above each value on phones
      rows: { label: string; values: CompareCell[] }[];
      highlight?: number; // value column on the navy panel (default 0); -1: no highlighted column
      overlap?: { title: string; items: (string | Rich)[] }; // Rich: a line with linked or bold phrases
    })
  
  // plain: no boxes, large number above each title, three to a row
  | (Base & { type: "steps"; plain?: boolean; items: { number: string; title: string; description: string; links?: LinkItem[] }[] })
  // Threat cards around a dark "Our Solution" card
  | (Base & {
      type: "bento";
      risk?: boolean; // optional: red "Risk 01" tags and icons on the light tiles, like the risk cards (device encryption)
      items: (
        | { icon: string; tag: string; title: string; text: string; fix: { label: string; text: string }; dark?: boolean }
        | { icon: string; tag: string; solution: true; title: string; muted: string; text: string; list: string[]; dark?: boolean }
      )[];
    })
  // Figures with their source
  | (Base & { type: "stats"; items: { value: string; label: string; source: string; dark?: boolean }[] })
  // Large figure card beside four reasons
  | (Base & { type: "why"; lead: { value: string; title: string; text: string }; items: IconItem[] })
  // Photo beside a checklist panel; button: optional action under the text (e.g. "Book a backup assessment")
  | (Base & { type: "platform"; image: Img; title: string; text: string; checks: string[]; button?: LinkItem & { shortText?: string }; imagePosition?: string })
  // Red-tagged risk cards with a "How we stop it" line (RiskCards; data protection pages)
  | (Base & { type: "risks"; items: RiskItem[] })
  // Photo beside a panel per service: title, text, button, then a two-column list of titled items or a checklist (ServiceRows)
  | (Base & { type: "services"; items: ServiceRow[] })
  // Audience cards, five to a row on wide screens; dark: the navy lead card (AudienceCards)
  | (Base & { type: "audience"; items: (IconItem & { dark?: boolean })[]; columns?: 4 }) // columns 4: four cards (device encryption types), 1 → 2 (640px) → 4 (1280px)
  // "Why GS IT" cards on a light tint, dark: the navy lead card (RoleCards; data protection pages)
  | (Base & { type: "roles"; items: (IconItem & { dark?: boolean })[] })
  // Brand logos in dashed tiles under a section heading, then optional partner page links (PartnerTiles)
  | (Base & { type: "partners"; logos: PartnerTile[]; links?: { title: string; text: string; href: string }[] })
  // Numbered channel cards joined by a dashed line (FlowCards)
  | (Base & { type: "flow"; items: { icon: string; title: string; text: string }[] })
  // Photo link cards to related service pages (RelatedCards)
  | (Base & { type: "related"; items: { href: string; image: string; title: string; text: string }[] })
  // Call-to-action panel with a checklist
  | {
      type: "cta";
      id: string;
      tag: string;
      heading: string;
      highlightLast: number;
      text: string;
      button: LinkItem;
      checks: string[];
      image?: string; // optional background photo; empty or left off: the shared cybersecurity photo
      mobImage?: string; // optional phone photo; default: image, else the shared phone photo
    }
  | (Base & {
      type: "faq";
      items: { question: string; answer: string; links?: { text: string; href?: string }[] }[];
      left?: number; // questions in the left column (default: half)
      related?: { label: string; links: { text: string; href: string }[] };
    })
  // Logo strip beside a label (TrustedBy)
  | { type: "logos"; label: string; logos: { src: string; alt: string; className?: string }[]; small?: boolean; logoClass?: string } // small: shorter logos, centred in their slots; logoClass: own logo height classes
  // Bento tiles (OverviewBento)
  | (Base & { type: "overview"; layout?: BentoData["layout"]; tiles: BentoTile[] })
  // Cards on the shared ServicesGrid; tabs: the cards split into tabs (e.g. core / advanced features)
  | (Base & { type: "grid"; columns?: 3 | 4; tint?: boolean; items: ServiceItem[]; tabs?: { label: string; sub?: string; items: ServiceItem[] }[] })
  // Problem / solution rows (ProblemSolution)
  | (Base & { type: "problems"; problemLabel: string; solutionLabel: string; rows: ProblemRow[] })
  // Numbered steps as tabs beside a detail panel with what you receive
  | (Base & { type: "stepTabs"; items: { title: string; text: string; receive: { label: string; text: string } }[] })
  // Numbered steps in a list beside an example card
  | (Base & { type: "stepList"; items: { title: string; text: string; part?: { label: string; text: string } }[]; aside?: Sample })
  // Numbered step cards (ProcedureSteps)
  | (Base & { type: "procedure"; items: StepItem[] })
  // Definition: a bold lead, paragraphs, label / value facts and a diagram
  | (Base & { type: "what"; lead?: { strong?: string; text?: string }; paragraphs: string[]; facts?: { label: string; text: string }[]; diagram?: "ngfw" | "cloud"; image?: { src: string; alt: string; width: number; height: number; caption?: string } })
  // Option, brand or comparison cards, optionally in titled groups
  | (Base & { type: "choices"; columns?: 2 | 3 | 4 | 5; photo?: boolean /* 16:9 photo cards with a plain number (BaaS) */; groups: { title?: string; items: Choice[] }[] })
  // Ticked list beside a navy table of what a quote is made of
  | (Base & {
      type: "quote";
      checks: { title: string; items: string[]; tip?: { label: string; text: string }; foot?: string };
      table: { title?: string; rows: { label: string; text: string }[] };
      tableFirst?: boolean;
    })
  // Plain table; the first cell of a row can link to a page; the last column is a quote (italic)
  // plainLast: the last column in plain dark text instead of an italic quote (e.g. "How SD-WAN handles it")
  | (Base & { type: "table"; label: string; columns: string[]; rows: { label: string; href?: string; cells: string[] }[]; plainLast?: boolean; accentLast?: boolean })
  // Definition: a lead, paragraphs and icon features beside a panel (link health, or switching & routing layers).
  // lead.strong: large bold lead; otherwise a plain intro line. headInside: tag and heading at the top of the left column
  | (Base & { type: "def"; headInside?: boolean; lead?: { text: string; strong?: boolean }; paragraphs: string[]; feats: IconItem[]; panel: DefPanel })
  // Google reviews (Testimonials, shared review data)
  | (Base & { type: "reviews" })
  // Only blocks, e.g. related links or a pricing band
  | (Base & { type: "blocks" });

export interface CyberSolutionPage {
  slug: string;
  seo: {
    title: string;
    description: string;
    robots: string;
    ogSiteName: string;
    ogLocale: string;
    ogTitle: string;
    ogDescription: string;
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: string;
    imageType?: string; // og:image:type, e.g. "image/jpeg" (optional)
    twitterTitle: string;
    twitterDescription: string;
  };
  hero: {
    crumbs?: CrumbItem[]; // breadcrumb above the tag; leave href off the current page
    tag: string;
    heading: string;
    highlightLast: number;
    description: string;
    buttons: (LinkItem & { outline: boolean; icon?: string; shortText?: string; hideUrl?: boolean })[]; // hideUrl: same-page "#…" target as a button, no address on hover; icon: lucide name before the text, e.g. "Phone"; shortText: shown when the text would wrap
    keypoints?: string[]; // ticked lines under the description
    points: { value: string; desc: string }[];
    image: Img;
    mobileImage?: string; // hero photo on phones (default: image)
    mobbanner?: string; // same as mobileImage (pages from main use this name)
  };
  subheadClass?: string; // width of every section description, e.g. "max-w-[46ch]" (default max-w-[52ch]; the FAQ keeps its own)
  sections: Section[];
  // Closing enquiry form
  contact: {
    tag: string;
    heading: string;
    highlightLast?: number; // photo layout: last words of the heading in blue
    text: string;
    contacts: { label: string; text: string; href: string }[];
    formId: string;
    formTitle: string;
    formSub: string;
    select?: { name: string; label: string; options: (string | { label: string; value: string })[]; empty?: string }; // empty: blank first option, e.g. "Select an option"; leave off for a form without one (call center)
    engineer?: string; // who replies, in the line under the button (default "security engineer"), e.g. "network engineer"
    submit: string;
    // Photo layout (network & application security pages): the copy on a white fade over the photo, numbered steps,
    // call / email links and the form on a frosted card
    image?: string;
    narrowForm?: boolean; // optional: form card at most 542px wide, like the IT AMC page (BaaS)
    steps?: { title: string; text: string }[];
    fields?: EnquiryField[]; // more fields after the select, e.g. hosting
    messageLabel?: string;
    messagePlaceholder?: string;
    // Store layout (as on the Sophos product pages): navy section, numbered steps, a line of links and an illustration
    // instead of the call / email buttons. Used when links or art is set (without image); steps above are the numbered steps.
    links?: { text: string; href?: string }[];
    art?: string;
    note?: string; // store layout: line under the steps, e.g. that buttons on the page prefill the form
    // "What do you need?" pills, each with its own form heading; fields list the tabs they show on (show: [value]).
    // Without tabs the form has one type ("consultation"). Buttons built with enquiryHref(value) open a tab.
    tabs?: { value: string; label: string; title: string }[];
    // No tab picked until the visitor (or a CTA link) picks one
    noDefaultTab?: boolean;
  };
  jsonLd: Record<string, unknown>[];
}

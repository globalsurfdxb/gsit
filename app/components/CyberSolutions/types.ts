import type { CrumbItem } from "@/app/components/common/Banner/BannerMain";

// Page data for the cybersecurity solution pages (/endpoint-security, /email-security,
// /device-management-solutions). One file per page in ./data, generated word for word from the design handoff.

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
  strong?: boolean; // short bold value, e.g. "Manage the device"
}

interface Base {
  id?: string;
  head: Head;
}

export type Section =
  // Dark summary card beside "How we deliver" steps
  | (Base & {
      type: "deliver";
      card: { icon: string; title: string; muted: string; text: string; link: LinkItem };
      caption: string;
      steps: { icon: string; meta: string; title: string; text: string }[];
    })
  // Heading over a wide photo, then paragraphs and a note
  | (Base & { type: "intro"; image: Img; paragraphs: string[]; note: string })
  // Icon cards (IconCardGrid). devices: five to a row
  | (Base & { type: "cards"; variant: "risks" | "caps" | "threats" | "devices" | "roles"; items: IconItem[] })
  // Comparison table with the first value column highlighted
  | (Base & {
      type: "compare";
      caption: string;
      label: string;
      columns: { label: string; short?: string; badge?: string; href?: string }[]; // short: name above each value on phones
      rows: { label: string; values: CompareCell[] }[];
      overlap?: { title: string; items: string[] };
    })
  
  | (Base & { type: "steps"; items: { number: string; title: string; description: string }[] })
  // Threat cards around a dark "Our Solution" card
  | (Base & {
      type: "bento";
      items: (
        | { icon: string; tag: string; title: string; text: string; fix: { label: string; text: string }; dark?: boolean }
        | { icon: string; tag: string; solution: true; title: string; muted: string; text: string; list: string[]; dark?: boolean }
      )[];
    })
  // Figures with their source
  | (Base & { type: "stats"; items: { value: string; label: string; source: string; dark?: boolean }[] })
  // Large figure card beside four reasons
  | (Base & { type: "why"; lead: { value: string; title: string; text: string }; items: IconItem[] })
  // Photo beside a checklist panel
  | (Base & { type: "platform"; image: Img; title: string; text: string; checks: string[] })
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
    }
  | (Base & { type: "faq"; items: { question: string; answer: string }[] });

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
    twitterTitle: string;
    twitterDescription: string;
  };
  hero: {
    crumbs?: CrumbItem[]; // breadcrumb above the tag; leave href off the current page
    tag: string;
    heading: string;
    highlightLast: number;
    description: string;
    buttons: (LinkItem & { outline: boolean })[];
    points: { value: string; desc: string }[];
    image: Img;
  };
  sections: Section[];
  // Closing enquiry form
  contact: {
    tag: string;
    heading: string;
    text: string;
    contacts: { label: string; text: string; href: string }[];
    formId: string;
    formTitle: string;
    formSub: string;
    select: { name: string; label: string; options: string[] };
    submit: string;
  };
  jsonLd: Record<string, unknown>[];
}

import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";

// Page data for the cybersecurity service pages (/soc-as-a-service, /xdr-solutions-dubai,
// /vulnerability-management, /vapt-testing-services). One JSON file per page in ./data.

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
}

// Image beside a call-to-action panel with buttons and a checklist
export interface ProcData {
  image: Img;
  caption: string;
  title: string;
  text: string;
  buttons: Btn[];
  checks: string[];
}

interface Base {
  id: string;
  head: Head;
  note?: string; // small print under the section
}

export type Section =
  | (Base & {
      type: "overview";
      paragraphs: string[];
      list: { n: string; kicker?: string; title: string; text: string }[];
      cycle?: { title: string; steps: { title: string; text: string }[] };
      callout?: { strong: string; text: string };
      image: Img;
      centered?: boolean; // photo in a centred box at its own proportions instead of filling the column
    })
  | (Base & { type: "cards"; items: { icon: string; title: string; text: string }[] })
  | (Base & { type: "steps"; items: { number: string; title: string; description: string }[]; proc?: ProcData })
  | (Base & { type: "numbered"; items: { title: string; text: string }[] })
  | (Base & {
      type: "providers";
      cols?: 3; // three to a row on large screens instead of four
      cards: { logo: Img; vendor: string; title: string; sub?: string; blocks: { label: string; text: string }[]; links?: { href: string; text: string }[] }[];
    })
  | (Base & { type: "related"; items: { href: string; image: string; title: string; text: string }[] })
  | (Base & { type: "faq"; items: { question: string; answer: string }[] })
  | (Base & { type: "scope"; cards: { dark: boolean; label: string; title: string; muted: string; text: string }[] })
  | (Base & { type: "table"; columns: string[]; rows: { label: string; text: string }[] })
  | (Base & {
      type: "define";
      items: { highlight: boolean; acronym: string; title: string; text: string }[];
      duo: { title: string; text: string }[];
    })
  | (Base & { type: "text"; paragraphs: string[]; buttons: Btn[] });

export interface CyberPageData {
  slug: string;
  seo: {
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
  };
  jsonLd: Record<string, unknown>[];
  hero: BannerData;
  sections: Section[];
  // closing call to action: copy and steps on the background photo, form on a frosted card
  cta: {
    id: string; // anchor the page's "Discuss your requirements" buttons point at
    image: string;
    tag: string;
    heading: string;
    highlightLast: number;
    lead: string;
    steps: { title: string; text: string }[];
    contacts: { href: string; text: string }[];
    formTitle: string;
    formSub: string;
    select: { name: string; label: string; empty: string; options: string[] };
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
  };
}

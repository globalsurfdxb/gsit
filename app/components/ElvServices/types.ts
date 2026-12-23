import type { CrumbItem } from "@/app/components/common/Banner/BannerMain";
import type { CallbackFormData } from "@/app/components/common/Banner/FooterCtaWithForm";

// Page data for the ELV & Surveillance service pages (/access-control-systems, /visitor-management-system,
// /queue-management-system, /ai-video-analytics-anpr), from the "ai-40-ganesh-gsit-elv-surveillance-handoff" design.
// Sections render in the order given; icons are the inner markup of a 24×24 outline SVG (rendered by LucideIcon).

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

export interface Link {
  text: string;
  href: string;
}

export interface IconItem {
  icon: string;
  title: string;
  text: string;
}

interface Base {
  id: string;
  head: Head;
}

export type Section =
  // Copy (paragraphs, optional icon points) beside a photo
  | (Base & { type: "overview"; paragraphs: string[]; points?: IconItem[]; image: Img })
  // Numbered problem cards on a soft red tint
  | (Base & { type: "risks"; items: { title: string; text: string }[] })
  // Plain comparison table; the last column is the system (ContrastTable)
  | (Base & { type: "compare"; columns: string[]; rows: { label: string; values: string[] }[] })
  // Bordered icon cards, optionally in titled groups with a count pill and a photo beside the group
  | (Base & {
      type: "solutions";
      groups: { title?: string; icon?: string; count?: string; image?: Img; items: (IconItem & { link?: Link })[] }[];
      itemHeading?: "h3" | "h4"; // tag for the card titles (default h3); h4 sits them under the group titles
    })
  // Numbered photo cards with a small label, e.g. entry points from the gate to the critical zones
  | (Base & { type: "coverage"; items: { image: Img; label: string; title: string; text: string }[] })
  // Tinted icon cards, the last a navy call-to-action card
  // cta.link.hideUrl: same-page target, no address on hover
  | (Base & { type: "features"; items: IconItem[]; cta?: { icon: string; title: string; link: Link & { hideUrl?: boolean } } })
  // Photo cards with an icon badge, e.g. industries served
  | (Base & { type: "industries"; items: (IconItem & { image: Img })[] })
  // Icon cards in a grid with dividers (IconCardGrid), e.g. where a system applies
  | (Base & { type: "sites"; items: IconItem[] })
  // Numbered steps without cards
  | (Base & { type: "steps"; items: { title: string; text: string }[] })
  // Partner logos in bordered tiles; layout "slider": the home page's logo slider (PartnersSlider), subhead beside the heading
  | (Base & { type: "partners"; logos: Img[]; layout?: "tiles" | "slider" })
  // Tinted reason cards; highlight: a navy card with a large figure at the end; lead: a navy banner above the cards
  | (Base & {
      type: "why";
      items: IconItem[];
      highlight?: { value: string; title: string; text: string };
      lead?: { badge: string; prefix?: string; value: string; label: string; text: string }; // prefix: small line above the figure
    })
  // Photo beside a panel with a heading, a line of text and a button (no section header)
  | { type: "amc"; id: string; image: Img; heading: string; highlightLast: number; text: string; button: Link & { hideUrl?: boolean } }
  // Text and a button beside a card with a logo, a title and ticked lines
  | (Base & {
      type: "compliance";
      lead: string;
      text: string;
      button: Link & { hideUrl?: boolean };
      card: { logo: Img; title: string; sub: string; checks: string[] };
    })
  // Titled groups: small numbered cards, or icon cards with the last one navy
  | (Base & {
      type: "fundamentals";
      groups: ({ title: string; kind: "numbered"; items: { title: string; text: string }[] } | { title: string; kind: "cards"; items: IconItem[] })[];
    })
  // Link cards to related pages, each with a small kicker
  | (Base & { type: "related"; items: { kicker: string; title: string; text: string; href: string }[] })
  // Call-back section: copy, ticks and buttons on a photo, and the call-back form (FooterCtaWithForm)
  | {
      type: "callback";
      id: string;
      image: string;
      imageRatio: number; // photo height ÷ width: sizes the space above the copy on phones, where the photo sits on top
      mobileImage?: string; // optional phone photo (default: image)
      mobileImageRatio?: number; // its height ÷ width; used instead of imageRatio when mobileImage is set
      heading: string;
      highlightLast: number;
      text: string;
      ticks: string[];
      buttons?: [Link, Link?]; // optional: first is the filled main button, the second the white one; omit when the form is the only action
      form: CallbackFormData;
    }
  | (Base & { type: "faq"; items: { question: string; answer: string; links?: { text: string; href?: string }[] }[] });

export interface ElvPage {
  slug: string;
  seo: {
    title: string;
    description: string;
    robots: string;
    ogTitle: string;
    ogDescription: string;
    ogUrl?: string; // og:url when it differs from the page's SITE address, e.g. the live gs-it.ae URL from the handoff
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageType?: string; // og:image:type, e.g. "image/jpeg"
    imageAlt: string;
    twitterTitle: string;
    twitterDescription: string;
  };
  hero: {
    crumbs?: CrumbItem[]; // leave href off the current page; omit to hide the breadcrumb
    tag: string;
    heading: string;
    highlightLast: number;
    description: string;
    buttons: (Link & { outline: boolean; hideUrl?: boolean })[]; // hideUrl: same-page target, no address on hover
    points: { value: string; desc: string }[];
    image: Img;
    mobileImage?: string; // own crop for phones; omit to reuse image.src
  };
  sections: Section[];
  jsonLd: Record<string, unknown>[];
}

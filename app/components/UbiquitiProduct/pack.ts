import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import type { UbiquitiProductData } from "./Index";
import type { RadioBand } from "./Sections/RadioBands";
import type { DesignMedia } from "./Sections/DesignConnections";
import type { PortPanelsData } from "./Sections/PortPanels";
import type { StatGroupsData } from "./Sections/StatGroups";
import type { SpecPane } from "@/app/components/common/Sections/SpecGroups";
import { crumbs, related, wifiEnquiry, switchEnquiry, type Kind } from "./shared";

// Content of one Ubiquiti product page as generated from the Ubiquiti dev pack (scripts/ubiquiti-pack.py writes
// products/data/<slug>.json). fromPack() adds the shared parts: breadcrumb, buttons, related links and the quote form.

interface Head {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
}

export interface PackProduct {
  kind?: Kind; // defaults to "wifi"
  slug: string; // e.g. "e7"
  name: string; // e.g. "Ubiquiti E7"
  short: string; // e.g. "E7"
  model: string; // model preselected in the quote form, e.g. "E7 Campus Indoor"
  seo: { title: string; description: string; imageAlt: string };
  hero: {
    tag: string;
    description: string;
    gallery: { src: string; alt: string }[];
    keys: { label: string; value: string }[];
    about: { label: string; text: string }[];
    sku?: string; // switches: part number, e.g. "USW-Pro-XG-24-PoE"
    chips?: string[]; // switches: highlight chips
    models?: { value: string; label: string; gallery: number; keys: Record<string, string> }[];
  };
  bands?: Head & { bands: RadioBand[]; variants?: { value: string; label: string; bands: RadioBand[] }[]; note?: string };
  design?: Omit<Head, "subhead"> & {
    paragraphs: string[];
    media: DesignMedia[];
    ports: { value: string; label: string; model?: string }[];
    list: { text: string; model?: string }[];
    background?: string;
  };
  panels?: PortPanelsData;
  perf?: StatGroupsData;
  features: Head & { items: { icon: string; title: string; description: string }[] };
  policies?: Head & { cards: { kicker: string; title: string; items: string[] }[] };
  specs: Head & { note: string; datasheet: string; panes: SpecPane[] };
  accessories?: Head & { items: { image: string; alt: string; sku?: string; title: string; text: string; enquire?: boolean }[] };
  faq: Omit<Head, "subhead"> & { items: { question: string; answer: string }[] };
  related: Head & { items: { slug: string; title: string; text?: string; image: string }[] };
  enquiry: { heading: string; highlightLast: number };
}

export const fromPack = (p: PackProduct, live: Set<string>): UbiquitiProductData => {
  const kind = p.kind ?? "wifi";
  const models = p.hero.models;
  const modelOptions = models?.map((m) => ({ value: m.value, label: m.label }));
  const enquiry = kind === "switch" ? switchEnquiry : wifiEnquiry;
  return {
    kind,
    slug: p.slug,
    seo: p.seo,
    name: p.name,
    // part number: the switch SKU, or the one in the title, e.g. "UAP-AC-LR"
    sku: p.hero.sku ?? p.seo.title.match(/\(([^)]+)\)/)?.[1] ?? p.short,
    image: p.hero.gallery[0].src,
    heroData: {
      crumbs: crumbs(p.short, kind),
      gallery: p.hero.gallery,
      tag: p.hero.sku ? `${p.hero.tag} · ${p.hero.sku}` : p.hero.tag,
      heading: p.name,
      highlightLast: p.short.split(/\s+/).length,
      description: p.hero.description,
      chips: p.hero.chips,
      keys: p.hero.keys,
      ...(models && {
        models: {
          label: "Model",
          aria: "Choose a model",
          options: models.map((m) => ({ value: m.value, text: m.label, aria: `Show the ${m.value}` })),
          keys: Object.fromEntries(models.map((m) => [m.value, m.keys])),
          gallery: Object.fromEntries(models.map((m) => [m.value, m.gallery])),
        },
      }),
      ...(p.hero.about.length ? { aboutTitle: "About This Item", about: p.hero.about } : {}),
      buttons: [
        { text: "View Specifications", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#specs" },
        { text: "Enquire Now", icon: "", bgButton: "bg-white", dark: false, href: enq("quote", { model: p.model, src: "Hero: Enquire Now" }) },
      ],
    },
    bandsData: p.bands,
    designData: p.design && { ...p.design, models: modelOptions },
    panelsData: p.panels,
    perfData: p.perf,
    featuresData: {
      tag: p.features.tag,
      heading: p.features.heading,
      highlightLast: p.features.highlightLast,
      subhead: p.features.subhead,
      data: p.features.items,
    },
    policiesData: p.policies,
    specsData: {
      tag: p.specs.tag,
      heading: p.specs.heading,
      highlightLast: p.specs.highlightLast,
      subhead: p.specs.subhead,
      note: p.specs.note,
      datasheet: { text: "Download Datasheet", href: p.specs.datasheet },
      panes: p.specs.panes,
    },
    accessoriesData: p.accessories && {
      ...p.accessories,
      items: p.accessories.items.map(({ enquire, ...a }) => ({
        ...a,
        button: enquire ? { text: "Enquire Now", href: enq("quote", { src: `Accessories: ${a.title}` }) } : undefined,
      })),
    },
    faqHeaderData: { tag: p.faq.tag, heading: p.faq.heading, highlightLast: p.faq.highlightLast, faqData: p.faq.items },
    relatedData: related(
      { tag: p.related.tag, heading: p.related.heading, highlightLast: p.related.highlightLast, subhead: p.related.subhead },
      p.related.items.map((r) => ({ ...r, model: r.title })),
      live,
      kind,
    ),
    enquiryTabs: enquiry({ model: p.model, name: p.name, page: p.slug, ...p.enquiry }),
  };
};

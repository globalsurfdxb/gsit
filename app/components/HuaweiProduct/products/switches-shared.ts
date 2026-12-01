import type { QualItem } from "@/app/components/common/Sections/Quals";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { ekEnquiry } from "./ekit-shared";

// Content shared by the Huawei CloudEngine switch pages (/store/network-switches/huawei/*).
// Same store section as the eKit switches; the form is the eKit one with switch wording.

export const SW_IMG = "/assets/images/huawei/switches";
export const SW_STORE = "/store/network-switches/huawei";
export const SW_CATEGORY = "/huawei-network-switches";

export const swHref = (slug: string) => `${SW_STORE}/${slug}`;

export const swCrumbs = (model: string) => [
  { label: "GS IT Store", href: "" },
  { label: "Switches" },
  { label: "Huawei", href: SW_CATEGORY },
  { label: model },
];

// Hero buttons open the quote form at the bottom of the page (prefilled with this product) or its "Talk to an expert" tab
export const swHeroButtons = (model: string) => [
  { text: "Get a quote", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: enq("quote", { model, src: "Hero: Get a quote" }) },
  { text: "Talk to an expert", icon: "", bgButton: "bg-white", dark: false, href: enq("expert", { src: "Hero: Talk to an expert" }) },
];

// "Why buy from GS IT" strip under the hero
export const swQuals: QualItem[] = [
  { icon: "ShieldCheck", title: "Genuine Huawei products" },
  { icon: "Gauge", title: "Sizing by a network engineer" },
  { icon: "Wrench", title: "Installation and configuration" },
  { icon: "Headset", title: "Support after go-live" },
];

// Feature icons (inner SVG markup from the page design), used in the same order on every switch page
export const swIcons = {
  segments:
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  chart: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 14l3-3 3 2 4-5M8 21h8"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  headset: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="2" y="13" width="5" height="7" rx="1.5"/><rect x="17" y="13" width="5" height="7" rx="1.5"/>',
};

// Link for a model card: opens the quote tab with that model picked
export const swModelLink = (model: string) => enq("quote", { model, src: `Model card: ${model}` });

// CTA copy and tabbed quote form: the eKit form with switch steps and placeholders
export const swEnquiry = (o: { page: string; product: string; heading: string; highlightLast: number; models: string[] }): EnquiryTabsData => {
  const d = ekEnquiry(o);
  return {
    ...d,
    steps: [
      "Tell us your floors, devices, PoE needs and current switches.",
      "We size the switches, uplinks, optics and stacking.",
      "You get a proposal with the design, bill of materials, timeline and quote.",
    ],
    fields: d.fields.map((f) =>
      f.name === "current_equipment" ? { ...f, placeholder: "e.g. Huawei S5720, Cisco Catalyst, other brand" } : f,
    ),
    messagePlaceholder: "Floors, device counts, PoE needs, timeline",
  };
};

export const swFootNote = "Huawei, CloudEngine, AirEngine, NetEngine, HiSecEngine and iMaster are trademarks of Huawei Technologies Co., Ltd.";

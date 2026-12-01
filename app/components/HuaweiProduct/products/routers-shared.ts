import type { QualItem } from "@/app/components/common/Sections/Quals";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { ekEnquiry } from "./ekit-shared";

// Content shared by the Huawei NetEngine router pages (/store/network-routers/huawei/*).
// Same store section as the eKit routers; the form is the eKit one with router wording.

export const RT_IMG = "/assets/images/huawei/routers";
export const RT_STORE = "/store/network-routers/huawei";
export const RT_CATEGORY = "/huawei-network-routers";

export const rtHref = (slug: string) => `${RT_STORE}/${slug}`;

export const rtCrumbs = (model: string) => [
  { label: "GS IT Store", href: "" },
  { label: "Routers" },
  { label: "Huawei", href: RT_CATEGORY },
  { label: model },
];

// Hero buttons open the quote form at the bottom of the page (prefilled with this product) or its "Talk to an expert" tab
export const rtHeroButtons = (model: string) => [
  { text: "Get a quote", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: enq("quote", { model, src: "Hero: Get a quote" }) },
  { text: "Talk to an expert", icon: "", bgButton: "bg-white", dark: false, href: enq("expert", { src: "Hero: Talk to an expert" }) },
];

// "Why buy from GS IT" strip under the hero
export const rtQuals: QualItem[] = [
  { icon: "ShieldCheck", title: "Genuine Huawei products" },
  { icon: "Network", title: "WAN design by a network engineer" },
  { icon: "Wrench", title: "Installation and configuration" },
  { icon: "Headset", title: "Support after go-live" },
];

// Feature icons (inner SVG markup from the page design), used in the same order on every router page
export const rtIcons = {
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  wave: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  headset: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="2" y="13" width="5" height="7" rx="1.5"/><rect x="17" y="13" width="5" height="7" rx="1.5"/>',
};

// Link for a model card: opens the quote tab with that model picked
export const rtModelLink = (model: string) => enq("quote", { model, src: `Model card: ${model}` });

// CTA copy and tabbed quote form: the eKit form with router steps and placeholders
export const rtEnquiry = (o: { page: string; product: string; heading: string; highlightLast: number; models: string[] }): EnquiryTabsData => {
  const d = ekEnquiry(o);
  return {
    ...d,
    steps: [
      "Tell us your sites, internet links and users.",
      "We design the WAN and size the routers.",
      "You get a proposal with the design, bill of materials, timeline and quote.",
    ],
    fields: d.fields.map((f) =>
      f.name === "current_equipment" ? { ...f, placeholder: "e.g. Huawei AR2200, Cisco ISR, other brand" } : f,
    ),
    messagePlaceholder: "Sites, internet links and speeds, VPN needs, timeline",
  };
};

export const rtFootNote = "Huawei, CloudEngine, AirEngine, NetEngine, HiSecEngine and iMaster are trademarks of Huawei Technologies Co., Ltd.";

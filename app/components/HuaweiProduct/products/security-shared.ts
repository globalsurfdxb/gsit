import type { QualItem } from "@/app/components/common/Sections/Quals";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { ekEnquiry } from "./ekit-shared";

// Content shared by the Huawei HiSecEngine firewall pages (/store/next-generation-firewall-products/huawei/*).
// Same store section as the eKit firewall; the form is the eKit one with security wording.

export const FW_IMG = "/assets/images/huawei/security";
export const FW_STORE = "/store/next-generation-firewall-products/huawei";
export const FW_CATEGORY = "/huawei-network-security-products";

export const fwHref = (slug: string) => `${FW_STORE}/${slug}`;

export const fwCrumbs = (model: string) => [
  { label: "GS IT Store", href: "" },
  { label: "Firewalls" },
  { label: "Huawei", href: FW_CATEGORY },
  { label: model },
];

// Hero buttons open the quote form at the bottom of the page (prefilled with this product) or its "Talk to an expert" tab
export const fwHeroButtons = (model: string) => [
  { text: "Get a quote", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: enq("quote", { model, src: "Hero: Get a quote" }) },
  { text: "Talk to an expert", icon: "", bgButton: "bg-white", dark: false, href: enq("expert", { src: "Hero: Talk to an expert" }) },
];

// "Why buy from GS IT" strip under the hero
export const fwQuals: QualItem[] = [
  { icon: "ShieldCheck", title: "Genuine Huawei products" },
  { icon: "Gauge", title: "Sizing by a security engineer" },
  { icon: "ListChecks", title: "Rule migration and policy design" },
  { icon: "Headset", title: "Support after go-live" },
];

// Feature icons (inner SVG markup from the page design), used in the same order on every firewall page
export const fwIcons = {
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  headset: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="2" y="13" width="5" height="7" rx="1.5"/><rect x="17" y="13" width="5" height="7" rx="1.5"/>',
};

// Link for a model card: opens the quote tab with that model picked
export const fwModelLink = (model: string) => enq("quote", { model, src: `Model card: ${model}` });

// CTA copy and tabbed quote form: the eKit form with firewall steps, placeholders and engineer
export const fwEnquiry = (o: { page: string; product: string; heading: string; highlightLast: number; models: string[] }): EnquiryTabsData => {
  const d = ekEnquiry(o);
  return {
    ...d,
    steps: [
      "Tell us your internet links, users, sites and VPNs.",
      "We size the firewall with full protection switched on.",
      "You get a proposal with the design, bill of materials, timeline and quote.",
    ],
    fields: d.fields.map((f) =>
      f.name === "current_equipment" ? { ...f, placeholder: "e.g. Huawei USG6000E, FortiGate, Sophos, other brand" } : f,
    ),
    messagePlaceholder: "Internet speed, users, sites, VPNs, timeline",
    smallText: "A GS IT security engineer will review your request and reply with next steps.",
    engineer: "security engineer",
  };
};

export const fwFootNote = "Huawei, CloudEngine, AirEngine, NetEngine, HiSecEngine and iMaster are trademarks of Huawei Technologies Co., Ltd.";

import type { QualItem } from "@/app/components/common/Sections/Quals";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { contactData } from "@/app/components/common/data";

// Content shared by the Huawei eKit pages. eKit spans four store sections (the same ones as the Cisco and
// Fortinet products), so each product's URL comes from EK_SECTIONS: /store/<section>/huawei/<slug>

export const EK_IMG = "/assets/images/huawei/ekit";
export const EK_CATEGORY = "/huawei-ekit";

export type EkSection = "wireless-access-points" | "network-switches" | "network-routers" | "next-generation-firewall-products";

export const EK_SECTIONS: Record<string, EkSection> = {
  "ekitengine-ap371": "wireless-access-points",
  "ekitengine-ap572": "wireless-access-points",
  "ekitengine-ap673": "wireless-access-points",
  "ekitengine-ap771": "wireless-access-points",
  "ekitengine-ap772": "wireless-access-points",
  "ekitengine-s310": "network-switches",
  "ekitengine-s310s": "network-switches",
  "ekitengine-s620": "network-switches",
  "ekitengine-ar180": "network-routers",
  "ekitengine-ar280": "network-routers",
  "ekitengine-usg6000f-s": "next-generation-firewall-products",
};

// Product page URL, e.g. ekHref("ekitengine-s310") -> /store/network-switches/huawei/ekitengine-s310
export const ekHref = (slug: string) => `/store/${EK_SECTIONS[slug]}/huawei/${slug}`;

export const ekCrumbs = (model: string) => [
  { label: "GS IT Store", href: "" },
  { label: "SME networking" },
  { label: "Huawei", href: EK_CATEGORY },
  { label: model },
];

// Hero buttons open the quote form at the bottom of the page (prefilled with this product) or its "Talk to an expert" tab
export const ekHeroButtons = (model: string) => [
  { text: "Get a quote", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: enq("quote", { model, src: "Hero: Get a quote" }) },
  { text: "Talk to an expert", icon: "", bgButton: "bg-white", dark: false, href: enq("expert", { src: "Hero: Talk to an expert" }) },
];

// "Why buy from GS IT" strip under the hero
export const ekQuals: QualItem[] = [
  { icon: "ShieldCheck", title: "Genuine Huawei eKit products" },
  { icon: "PencilRuler", title: "Network design by an engineer" },
  { icon: "Wrench", title: "Installation and app setup" },
  { icon: "Headset", title: "Support after go-live" },
];

// Feature icons (inner SVG markup from the page design), used in the same order on every eKit page
export const ekIcons = {
  wave: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  segments:
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  headset: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="2" y="13" width="5" height="7" rx="1.5"/><rect x="17" y="13" width="5" height="7" rx="1.5"/>',
};

// Link for a model card: opens the quote tab with that model picked
export const ekModelLink = (model: string) => enq("quote", { model, src: `Model card: ${model}` });

// CTA copy and tabbed quote form for an eKit product page.
// product: the page's own product (preselected); models: the individual models listed after it
export const ekEnquiry = (o: { page: string; product: string; heading: string; highlightLast: number; models: string[] }): EnquiryTabsData => {
  const tab = (value: string, label: string, title: string, pickName: string, doneName: string, modelField?: string) => ({
    value,
    label,
    title,
    pickName,
    doneName,
    modelField,
  });
  return {
    tag: "Get started",
    heading: o.heading,
    highlightLast: o.highlightLast,
    steps: [
      "Tell us your site, users and current equipment.",
      "We design the network and pick the eKit models.",
      "You get a proposal with the design, bill of materials, timeline and quote.",
    ],
    note: "Clicked Enquire on a model? The form is already filled in with your choice.",
    legend: "What do you need?",
    tabs: [
      tab("quote", "New purchase", "Request a quote", "New purchase", "quote", "model"),
      tab("replace", "Replace existing", "Plan your replacement", "Replace existing", "replacement", "model"),
      tab("support", "Support", "Get support", "Support", "support"),
      tab("expert", "Talk to an expert", "Talk to an expert", "Talk to an expert", "expert consultation"),
    ],
    fields: [
      {
        name: "model",
        label: "Model",
        type: "select",
        show: ["quote", "replace"],
        full: true,
        empty: "Not sure, help me choose",
        options: [o.product, ...o.models],
      },
      { name: "units", label: "Quantity", type: "number", show: ["quote", "replace"], placeholder: "1" },
      { name: "sites", label: "Number of sites", type: "number", show: ["quote", "replace"], placeholder: "1" },
      {
        name: "timeline",
        label: "Timeline",
        type: "select",
        show: ["quote", "replace"],
        empty: "Not sure yet",
        options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Later"],
      },
      {
        name: "current_equipment",
        label: "Current equipment",
        type: "text",
        show: ["replace", "support"],
        placeholder: "e.g. eKit Wi-Fi 6, TP-Link, Ubiquiti, other brand",
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Site size, users, internet links, timeline",
    initial: { model: o.product },
    page: o.page,
    hidden: { product_page: o.product },
    endpoint: "/api/lets-talk", // same handler as the other enquiry forms
    submitText: "Send request",
    sendingText: "Sending…",
    smallText: "A GS IT network engineer will review your request and reply with next steps.",
    errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
    doneTitle: "Thank you. Your request is in.",
    engineer: "network engineer",
    againText: "Send another request",
  };
};

// The design pages carry the enterprise networking trademark line; this is the eKit one
export const ekFootNote = "Huawei, eKit and eKitEngine are trademarks of Huawei Technologies Co., Ltd.";

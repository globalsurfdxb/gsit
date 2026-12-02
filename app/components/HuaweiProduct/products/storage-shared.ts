import type { QualItem } from "@/app/components/common/Sections/Quals";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { contactData } from "@/app/components/common/data";

// Content shared by the Huawei data storage pages (/store/storage/huawei/*)

export const ST_IMG = "/assets/images/huawei/storage";
export const ST_STORE = "/store/storage/huawei";
export const ST_CATEGORY = "/huawei-data-storage-solutions";

export const stCrumbs = (model: string) => [
  { label: "GS IT Store", href: "" },
  { label: "Data storage" },
  { label: "Huawei", href: ST_CATEGORY },
  { label: model },
];

// Huawei logo and partner line under the hero image
export const huaweiBadge = {
  src: "/assets/images/huawei/huawei-logo.svg",
  alt: "Huawei",
  text: "Huawei partner in Dubai. Supplied, installed and supported by GS IT.",
};

// Hero buttons open the quote form at the bottom of the page (prefilled with this product) or its "Talk to an expert" tab
export const stHeroButtons = (model: string) => [
  { text: "Get a quote", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: enq("quote", { model, src: "Hero: Get a quote" }) },
  { text: "Talk to an expert", icon: "", bgButton: "bg-white", dark: false, href: enq("expert", { src: "Hero: Talk to an expert" }) },
];

// "Why buy from GS IT" strip under the hero
export const stQuals: QualItem[] = [
  { icon: "ShieldCheck", title: "Genuine Huawei products" },
  { icon: "Gauge", title: "Sizing by a storage engineer" },
  { icon: "Wrench", title: "Installation and data migration" },
  { icon: "Headset", title: "Support after go-live" },
];

// Feature icons (inner SVG markup from the page design) reused across the storage pages
export const stIcons = {
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  segments:
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  chart: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 14l3-3 3 2 4-5M8 21h8"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  headset: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="2" y="13" width="5" height="7" rx="1.5"/><rect x="17" y="13" width="5" height="7" rx="1.5"/>',
};

// Link for a model card: opens the quote tab with that model picked
export const stModelLink = (model: string) => enq("quote", { model, src: `Model card: ${model}` });

// CTA copy and tabbed quote form for a storage product page.
// product: the page's own product (preselected); models: the individual models listed after it
export const stEnquiry = (o: { page: string; product: string; heading: string; highlightLast: number; models: string[] }): EnquiryTabsData => {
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
      "Tell us your capacity, workloads and current storage.",
      "We size the system, drives and backup.",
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
        placeholder: "e.g. Huawei Dorado V6, OceanStor V5, Dell, NetApp, other brand",
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Capacity, workloads, growth, timeline",
    initial: { model: o.product },
    page: o.page,
    hidden: { product_page: o.product },
    endpoint: "/api/lets-talk", // same handler as the other enquiry forms
    submitText: "Send request",
    sendingText: "Sending…",
    smallText: "A GS IT storage engineer will review your request and reply with next steps.",
    errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
    doneTitle: "Thank you. Your request is in.",
    engineer: "storage engineer",
    againText: "Send another request",
  };
};

export const stFootNote = "Huawei, OceanProtect and OceanStor are trademarks of Huawei Technologies Co., Ltd.";

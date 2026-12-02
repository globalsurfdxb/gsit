import type { QualItem } from "@/app/components/common/Sections/Quals";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { contactData } from "@/app/components/common/data";

// Content shared by the Huawei IdeaHub pages (/store/interactive-display/huawei/*)

export const IH_IMG = "/assets/images/huawei/ideahub";
export const IH_STORE = "/store/interactive-display/huawei";
export const IH_CATEGORY = "/huawei-ideahub-interactive-display-products";

export const ihCrumbs = (model: string) => [
  { label: "GS IT Store", href: "" },
  { label: "Interactive displays" },
  { label: "Huawei", href: IH_CATEGORY },
  { label: model },
];

// Hero buttons open the quote form at the bottom of the page (prefilled with this product) or its "Talk to an expert" tab
export const ihHeroButtons = (model: string) => [
  { text: "Get a quote", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: enq("quote", { model, src: "Hero: Get a quote" }) },
  { text: "Talk to an expert", icon: "", bgButton: "bg-white", dark: false, href: enq("expert", { src: "Hero: Talk to an expert" }) },
];

// "Why buy from GS IT" strip under the hero
export const ihQuals: QualItem[] = [
  { icon: "ShieldCheck", title: "Genuine Huawei products" },
  { icon: "PencilRuler", title: "Room design by an AV engineer" },
  { icon: "Wrench", title: "Installation and configuration" },
  { icon: "Headset", title: "Support after go-live" },
];

// Feature icons (inner SVG markup from the page design), used in the same order on every IdeaHub page
export const ihIcons = {
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
  wave: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
  segments:
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  headset: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="2" y="13" width="5" height="7" rx="1.5"/><rect x="17" y="13" width="5" height="7" rx="1.5"/>',
};

// CTA copy and tabbed quote form for an IdeaHub product page.
// product: the page's own product (preselected); models: any other models listed after it
export const ihEnquiry = (o: { page: string; product: string; heading: string; highlightLast: number; models: string[] }): EnquiryTabsData => {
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
      "Tell us your rooms, sizes and meeting platforms.",
      "We recommend the model, size and mounting for each room.",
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
        placeholder: "e.g. IdeaHub S2, TV and webcam, Poly, Logitech, other brand",
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Room sizes, meeting platforms, timeline",
    initial: { model: o.product },
    page: o.page,
    hidden: { product_page: o.product },
    endpoint: "/api/lets-talk", // same handler as the other enquiry forms
    submitText: "Send request",
    sendingText: "Sending…",
    smallText: "A GS IT AV engineer will review your request and reply with next steps.",
    errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
    doneTitle: "Thank you. Your request is in.",
    engineer: "AV engineer",
    againText: "Send another request",
  };
};

// The design pages carry the networking trademark line; this is the IdeaHub one
export const ihFootNote = "Huawei, CloudEngine, AirEngine, NetEngine, HiSecEngine and iMaster are trademarks of Huawei Technologies Co., Ltd.";

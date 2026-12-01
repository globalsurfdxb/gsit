import type { QualItem } from "@/app/components/common/Sections/Quals";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { ekEnquiry, ekIcons } from "./ekit-shared";

// Content shared by the Huawei AirEngine WLAN pages (/store/wireless-access-points/huawei/*).
// Same store section as the eKit access points; layout, icons and form come from the eKit pages with WLAN wording.

export const WL_IMG = "/assets/images/huawei/wlan";
export const WL_STORE = "/store/wireless-access-points/huawei";
export const WL_CATEGORY = "/huawei-wlan-solutions";

export const wlHref = (slug: string) => `${WL_STORE}/${slug}`;

export const wlCrumbs = (model: string) => [
  { label: "GS IT Store", href: "" },
  { label: "Wireless" },
  { label: "Huawei", href: WL_CATEGORY },
  { label: model },
];

// Hero buttons open the quote form at the bottom of the page (prefilled with this product) or its "Talk to an expert" tab
export const wlHeroButtons = (model: string) => [
  { text: "Get a quote", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: enq("quote", { model, src: "Hero: Get a quote" }) },
  { text: "Talk to an expert", icon: "", bgButton: "bg-white", dark: false, href: enq("expert", { src: "Hero: Talk to an expert" }) },
];

// "Why buy from GS IT" strip under the hero
export const wlQuals: QualItem[] = [
  { icon: "ShieldCheck", title: "Genuine Huawei products" },
  { icon: "Wifi", title: "Wi-Fi survey and coverage plan" },
  { icon: "Wrench", title: "Installation and configuration" },
  { icon: "Headset", title: "Support after go-live" },
];

// Same six feature icons, in the same order, as the eKit pages
export const wlIcons = ekIcons;

// Link for a model card: opens the quote tab with that model picked
export const wlModelLink = (model: string) => enq("quote", { model, src: `Model card: ${model}` });

// CTA copy and tabbed quote form: the eKit form with WLAN steps, placeholders and engineer
export const wlEnquiry = (o: { page: string; product: string; heading: string; highlightLast: number; models: string[] }): EnquiryTabsData => {
  const d = ekEnquiry(o);
  return {
    ...d,
    steps: [
      "Tell us your floors, users and current Wi-Fi.",
      "We plan coverage and size the access points and controller.",
      "You get a proposal with the design, bill of materials, timeline and quote.",
    ],
    fields: d.fields.map((f) =>
      f.name === "current_equipment" ? { ...f, placeholder: "e.g. AirEngine Wi-Fi 6, Cisco, Aruba, other brand" } : f,
    ),
    messagePlaceholder: "Floor area, ceiling type, user counts, timeline",
    smallText: "A GS IT wireless engineer will review your request and reply with next steps.",
    engineer: "wireless engineer",
  };
};

export const wlFootNote = "Huawei, CloudEngine, AirEngine, NetEngine, HiSecEngine and iMaster are trademarks of Huawei Technologies Co., Ltd.";

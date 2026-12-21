import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { enquiryHref } from "@/app/components/common/Sections/enquiry";
import { onescreenEnquiry } from "@/app/components/OneScreenProduct/enquiry";
// Content shared by the OneScreen interactive display pages (/store/interactive-displays/onescreen/*)

export const OS_IMG = "/assets/images/onescreen";
export const OS_DATASHEETS = "/assets/datasheets/onescreen";
export const OS_STORE = "/store/interactive-displays/onescreen";
// Category page listing both ranges
export const OS_CATEGORY = "/onescreen-interactive-display-products";

export const osCrumbs = (product: string) => [
  { label: "GS IT Store", href: "" },
  { label: "OneScreen Interactive Displays", href: OS_CATEGORY },
  { label: product },
];

// Size chips in the hero ("Sizes 65″ 75″ 86″"); the picked size also preselects the enquiry form's size field
type Hero = LogitechProductData["heroData"];
export const osSizes = (sizes: string[]): NonNullable<Hero["models"]> => ({
  label: "Sizes",
  aria: "Choose a screen size",
  options: sizes.map((s) => ({ value: s, text: s, aria: `${s} display` })),
  keys: {},
});

export const osHeroButtons = [
  { text: "Send an Enquiry", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#enquiry", hideUrl: true },
  { text: "Explore Specifications", icon: "", bgButton: "bg-white", dark: false, href: "#specs", hideUrl: true },
];

// Enquiry form: the page's own copy, a screen size dropdown and a short "rooms" message field
type Enquiry = NonNullable<LogitechProductData["enquiry"]>;
export const osEnquiry = (e: Pick<Enquiry, "tag" | "heading" | "highlightLast" | "text" | "product">, sizes?: string[]): Enquiry => ({
  ...e,
  submitText: "Submit Enquiry",
  messageLabel: "Your rooms",
  messagePlaceholder: "Number of rooms, room sizes, timeline",
  ...(sizes?.length && { select: { name: "Size", label: "Screen size", options: sizes } }),
});

// LED video wall pages (/store/led-video-walls/onescreen/*)
export const OS_LED_STORE = "/store/led-video-walls/onescreen";
export const osLedCrumbs = (product: string) => [
  { label: "GS IT Store", href: "" },
  { label: "OneScreen LED Video Walls", href: OS_CATEGORY },
  { label: product },
];

// Product pages end with the handoff's tabbed quote form (Quote, Live demo, LED wall subscription, Support),
// with the page's own model picked. Hero buttons that pointed at #enquiry open the Quote tab with that model.
export const withQuoteForm = (p: LogitechProductData, path: string): LogitechProductData => {
  const model = p.name.replace(/^OneScreen /, "");
  const src = (text: string) => `Hero: ${text}`;
  return {
    ...p,
    heroData: {
      ...p.heroData,
      buttons: p.heroData.buttons.map((b) =>
        b.href === "#enquiry" ? { ...b, href: enquiryHref("quote", { model, src: src(b.text) }), hideUrl: true } : b,
      ),
    },
    enquiry: undefined,
    enquiryTabs: p.enquiry && {
      ...onescreenEnquiry({
        tag: p.enquiry.tag,
        heading: p.enquiry.heading,
        highlightLast: p.enquiry.highlightLast,
        intro: p.enquiry.text,
        page: `${path.replace(/^\//, "")}/${p.slug}`,
      }),
      initial: { model },
      hidden: { product_page: model },
    },
  };
};

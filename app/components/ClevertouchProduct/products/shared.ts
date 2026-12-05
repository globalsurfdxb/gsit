import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";

// Content shared by the Clevertouch interactive display pages (/store/interactive-displays/clevertouch/*)

export const CT_IMG = "/assets/images/clevertouch";
export const CT_DATASHEETS = "/assets/datasheets/clevertouch";
export const CT_STORE = "/store/interactive-displays/clevertouch";
export const CT_CATEGORY = "/clevertouch-interactive-display-products";

export const ctCrumbs = (product: string) => [
  { label: "GS IT Store", href: "" },
  { label: "Clevertouch Interactive Displays", href: CT_CATEGORY },
  { label: product },
];

// Size chips in the hero ("Sizes 65″ 75″ 86″"); the picked size also preselects the enquiry form's size field
type Hero = LogitechProductData["heroData"];
export const ctSizes = (sizes: string[]): NonNullable<Hero["models"]> => ({
  label: "Sizes",
  aria: "Choose a screen size",
  options: sizes.map((s) => ({ value: s, text: s, aria: `${s} display` })),
  keys: {},
});

export const ctHeroButtons = [
  { text: "Send an Enquiry", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#enquiry" },
  { text: "Explore Specifications", icon: "", bgButton: "bg-white", dark: false, href: "#specs" },
];

// Enquiry form: the page's own copy, a screen size dropdown and a short "rooms" message field
type Enquiry = NonNullable<LogitechProductData["enquiry"]>;
export const ctEnquiry = (e: Pick<Enquiry, "tag" | "heading" | "highlightLast" | "text" | "product">, sizes?: string[]): Enquiry => ({
  ...e,
  submitText: "Submit Enquiry",
  messageLabel: "Your rooms",
  messagePlaceholder: "Number of rooms, room sizes, timeline",
  ...(sizes?.length && { select: { name: "Size", label: "Screen size", options: sizes } }),
});

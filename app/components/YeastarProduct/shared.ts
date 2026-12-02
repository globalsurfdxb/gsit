import { contactData } from "@/app/components/common/data";
// Content shared by every Yeastar product page

export const STORE = "/store/ip-pbx/yeastar";
export const GATEWAYS = "/store/voip-gateways/yeastar"; // TA, TB, TE and TG gateway pages
export const UC_CLIENTS = "/store/uc-clients/yeastar"; // Linkus client pages
export const PARTNER_URL = "/yeastar-partner-dubai";

export const storeCrumbs = [
  { label: "GS IT Store", href: "" },
  { label: "Yeastar IP PBX", href: PARTNER_URL },
];

export const gatewayCrumbs = [
  { label: "GS IT Store", href: "" },
  { label: "Yeastar VoIP Gateways", href: PARTNER_URL },
];

export const ucCrumbs = [
  { label: "GS IT Store", href: "" },
  { label: "Yeastar UC Clients", href: PARTNER_URL },
];

export const heroButtons = [
  { text: "View specifications", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#specs" },
  { text: "Enquire now", icon: "", bgButton: "bg-white", dark: false, href: "#enquiry" },
];

export const qualsData = [
  { icon: "ShieldCheck", title: "Genuine products" },
  { icon: "BadgeCheck", title: "Assured quality" },
  { icon: "Presentation", title: "Product training" },
  { icon: "Wrench", title: "Installation, maintenance and support" },
];

// Closing CTA band (same design as the partner page); heading and text come from each product's enquiry data
export const ctaDefaults = {
  tag: "Get started",
  heading: "Let's get\n connected",
  highlightLast: 1,
  button: { text: "Book a Consultation", href: "/contact-it-services-dubai" },
  contacts: [
    { icon: "Phone", label: "Call our Dubai office", value: contactData.phone, href: contactData.phoneHref },
    { icon: "Mail", label: "Email the team", value: "hello@gs-it.ae", href: "mailto:hello@gs-it.ae" },
    { icon: "MapPin", label: "Visit us", value: "SIT Tower, Dubai Silicon Oasis" },
  ],
};

export const footNote = "Yeastar and Linkus are trademarks of Xiamen Yeastar Digital Technology Co., Ltd.";

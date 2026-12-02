import { portfolioData } from "@/app/components/common/data";
import { yealinkBadge } from "@/app/components/YealinkVideoConferencing/data";
import type { CataloguePhone } from "@/app/components/common/Sections/PhoneCatalogue";

const DEMO_URL = "/yealink-product-demo";
const CONTACT_URL = "/contact-it-services-dubai";
// Accessories have no product pages: every card asks for a quote
const QUOTE_URL = "/get-a-quote-yealink";
const IMG = "/assets/images/yealink/accessories";

export const bannerData = {
  badge: yealinkBadge,
  crumbs: [{ label: "Yealink", href: "/yealink-partner-dubai" }, { label: "Accessories" }],
  tag: "Yealink Gold Video Conferencing Partner",
  heading: "Yealink Accessories\nin Dubai",
  highlightLast: 2,
  description:
    "The microphones, sharing boxes, expansion modules and dongles that complete a Yealink meeting room or desk. GS IT supplies genuine Yealink accessories across the UAE.",
  backgroundImage: "/assets/images/yealink-partner-dubai/banner.webp",
  mobbanner: "/assets/images/yealink-partner-dubai/banner.webp",
  buttons: [
    { text: "Explore products", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#catalogue" },
    { text: "Contact us", icon: "", bgButton: "bg-white", dark: false, href: CONTACT_URL },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "delivering IT and AV in the UAE" },
    { value: `${portfolioData.clients}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: `${portfolioData.google_score}`, desc: "Google rating" },
  ],
};

export const waysData = {
  tag: "Choose by what you are extending",
  heading: "Popular\n Yealink accessories",
  highlightLast: 2,
  subhead: "Most orders fall into three groups: more audio or sharing for a meeting room, more keys or wireless for a desk phone, and more range for DECT.",
  data: [
    {
      kicker: "Meeting rooms",
      title: "Microphones and sharing",
      text: "Extend pickup for longer tables and let guests share or run their own meetings.",
      points: ["VCM35 wired, VCM36-W wireless", "VCH51 Pro USB-C sharing up to 4K", "MVC-BYOD-Extender"],
      link: { text: "See room accessories →", href: "#catalogue" },
    },
    {
      dark: true,
      kicker: "Desk phones",
      title: "Modules and dongles",
      text: "Add line keys, Bluetooth, Wi-Fi or a wireless headset to Yealink IP phones.",
      points: ["EXP50 and EXP43 colour modules", "BT41 Bluetooth, WF50 Wi-Fi", "EHS40 headset adapter"],
      link: { text: "See desk phone accessories →", href: "#catalogue" },
    },
    {
      kicker: "DECT and power",
      title: "Coverage and PoE",
      text: "Extend DECT range, add DECT to desk phones and power phones without a PoE switch.",
      points: ["RT30 DECT repeater", "DD10K DECT dongle", "YLPOE30 PoE adapter"],
      link: { text: "See DECT accessories →", href: "#catalogue" },
    },
  ],
};

// "Used with" filter: room, phone, dect. "Type" filter: mic, sharing, module, connectivity.
// Each card's "Ask for a quote" opens the quote form with that accessory already ticked
const accessory = (slug: string, a: Omit<CataloguePhone, "image" | "href">): CataloguePhone => ({
  ...a,
  image: `${IMG}/${slug}.webp`,
  href: `${QUOTE_URL}?product=${encodeURIComponent(a.title)}`,
});

const accessories: CataloguePhone[] = [
  accessory("yealink-vcm36-w", {
    tag: "Wireless microphone",
    title: "Yealink VCM36-W",
    text: "Wi-Fi conference microphone with a 3-mic array, 360° pickup up to 6 m and up to 12 hours of use.",
    pills: ["6 m pickup", "Wireless"],
    bestFor: "longer tables in Yealink video rooms",
    series: "room",
    features: ["mic"],
  }),
  accessory("yealink-vcm35", {
    tag: "Wired microphone",
    title: "Yealink VCM35",
    text: "Wired 3-mic array for Yealink video conferencing systems, with 360° pickup up to 5 m.",
    pills: ["5 m pickup", "Touch mute"],
    bestFor: "extending pickup in larger rooms",
    series: "room",
    features: ["mic"],
  }),
  accessory("yealink-vch51-pro", {
    tag: "Content sharing",
    title: "Yealink VCH51 Pro",
    text: "USB-C hub for content sharing up to 4K/60fps, wired BYOD and up to 65 W laptop charging.",
    pills: ["4K/60fps", "65 W PD"],
    bestFor: "MVC, MeetingBar and MeetingBoard rooms",
    series: "room",
    features: ["sharing"],
  }),
  accessory("yealink-mvc-byod-extender", {
    tag: "BYOD",
    title: "Yealink MVC-BYOD-Extender",
    text: "Lets a laptop use the room camera and audio of a Yealink MVC system over one USB cable.",
    pills: ["Plug and play", "Up to 100 m"],
    bestFor: "using other video platforms in a Teams room",
    series: "room",
    features: ["sharing"],
  }),
  accessory("yealink-mshare-e2", {
    tag: "Screen sharing",
    title: "Yealink MShare E2",
    text: "Compact screen sharing box for MVC systems, with HDMI, USB-C and USB-B ports.",
    pills: ["HDMI + USB-C", "Hides in the table"],
    bestFor: "wired sharing away from the touch console",
    series: "room",
    features: ["sharing"],
  }),
  accessory("yealink-usb2cat5e-ext", {
    tag: "USB extender",
    title: "Yealink USB2CAT5E-EXT",
    text: "Extends a USB signal over CAT5e cable up to 40 m.",
    pills: ["Up to 40 m", "CAT5e"],
    bestFor: "placing USB cameras and mics anywhere in the room",
    series: "room",
    features: ["connectivity"],
  }),
  accessory("yealink-exp50", {
    tag: "Expansion module",
    title: "Yealink EXP50",
    text: "Expansion module with a 4.3-inch colour LCD for Yealink IP phones.",
    pills: ["4.3-inch colour", "Line keys"],
    bestFor: "receptionists and assistants",
    series: "phone",
    features: ["module"],
  }),
  accessory("yealink-exp43", {
    tag: "Expansion module",
    title: "Yealink EXP43",
    text: "4.3-inch colour expansion module for T43U, T46U and T48U, with 20 keys per page across three pages.",
    pills: ["60 keys", "T4U series"],
    bestFor: "receptionists and contact centres",
    series: "phone",
    features: ["module"],
  }),
  accessory("yealink-bt41", {
    tag: "Bluetooth dongle",
    title: "Yealink BT41",
    text: "USB Bluetooth dongle that lets Yealink IP phones pair with Bluetooth headsets.",
    pills: ["Bluetooth 4.1", "10 m range"],
    bestFor: "using a Bluetooth headset with a desk phone",
    series: "phone",
    features: ["connectivity"],
  }),
  accessory("yealink-wf50", {
    tag: "Wi-Fi dongle",
    title: "Yealink WF50",
    text: "Dual-band Wi-Fi USB dongle, 2.4 GHz up to 150 Mbps and 5 GHz up to 433 Mbps.",
    pills: ["Dual band", "802.11ac"],
    bestFor: "desks without a network point",
    series: "phone",
    features: ["connectivity"],
  }),
  accessory("yealink-ehs40", {
    tag: "Headset adapter",
    title: "Yealink EHS40",
    text: "Connects Yealink IP phones to compatible Jabra, Plantronics and Sennheiser wireless headsets.",
    pills: ["Call control", "Wireless headsets"],
    bestFor: "existing wireless headsets",
    series: "phone",
    features: ["connectivity"],
  }),
  accessory("yealink-ylpoe30", {
    tag: "PoE adapter",
    title: "Yealink YLPOE30",
    text: "Delivers data and power over one Ethernet cable to the CP960 and other PoE Yealink phones.",
    pills: ["PoE", "One cable"],
    bestFor: "sites without a PoE switch",
    series: "phone",
    features: ["connectivity"],
  }),
  accessory("yealink-rt30", {
    tag: "DECT repeater",
    title: "Yealink RT30",
    text: "Extends DECT coverage, with up to 4 calls per repeater and up to 6 repeaters per base.",
    pills: ["50 m indoor", "Auto handover"],
    bestFor: "large offices and warehouses",
    series: "dect",
    features: ["connectivity"],
  }),
  accessory("yealink-dd10k", {
    tag: "DECT dongle",
    title: "Yealink DD10K",
    text: "Turns supported Yealink desk phones into DECT handsets or into a base for up to 4 DECT handsets.",
    pills: ["Up to 4 handsets", "USB"],
    bestFor: "adding cordless handsets to a desk phone",
    series: ["phone", "dect"],
    features: ["connectivity"],
  }),
];

export const catalogueData = {
  tag: "Yealink accessories",
  heading: "Popular\n accessories",
  highlightLast: 1,
  subhead: "The accessories we are asked for most. Need something else? Ask us for any Yealink accessory.",
  filters: {
    seriesTitle: "Used with",
    featuresTitle: "Type",
    series: [
      { key: "room", label: "Meeting rooms" },
      { key: "phone", label: "IP phones" },
      { key: "dect", label: "DECT" },
    ],
    features: [
      { key: "mic", label: "Microphones" },
      { key: "sharing", label: "Sharing and BYOD" },
      { key: "module", label: "Expansion modules" },
      { key: "connectivity", label: "Connectivity and power" },
    ],
  },
  countLabel: "products",
  bestForLabel: "Best for",
  linkLabel: "Ask for a quote",
  empty: { text: "No product matches these filters.", link: "Ask us", href: CONTACT_URL },
  data: accessories,
};

export const featuresData = {
  tag: "Key features",
  heading: "Genuine Yealink\n accessories",
  highlightLast: 1,
  subhead: "Why buy Yealink accessories through GS IT.",
  data: [
    { icon: "ShieldCheck", title: "Genuine products", description: "Supplied through Yealink channels with manufacturer warranty." },
    {
      icon: "ListChecks",
      title: "Checked for compatibility",
      description: "We confirm each accessory works with your phone or room system and firmware before ordering.",
    },
    { icon: "Wrench", title: "Installed and configured", description: "Microphones paired, modules provisioned and repeaters registered to your base." },
    { icon: "Mic", title: "Room audio that reaches the end of the table", description: "VCM35 and VCM36-W extend pickup for longer rooms." },
    { icon: "ScreenShare", title: "Sharing for every guest", description: "VCH51 Pro, MShare E2 and MVC-BYOD-Extender for wired sharing and BYOD." },
    { icon: "LifeBuoy", title: "Support after delivery", description: "One local contact for the accessory and the system it plugs into." },
  ],
};

// The design's copy for this section was carried over from the headsets page (demo units, softphones, busylights); rewritten for accessories
export const procedureData = {
  tag: "Deployment procedure",
  heading: "Confirmed to fit\n before you order anything",
  highlightLast: 4,
  subhead: "Nothing is ordered until compatibility is confirmed and you approve the quote.",
  data: [
    { title: "Requirements", text: "The accessory you need and the phone or room system it is for, with model and firmware." },
    { title: "Compatibility check", text: "We confirm it works with your system and firmware, and check stock.", highlight: true },
    { title: "Quote", text: "Accessories, quantities and delivery. Procurement begins only on your approval." },
    { title: "Installation", text: "Microphones paired, modules provisioned and repeaters registered to your base, then testing." },
    { title: "Handover and support", text: "User walkthrough, documentation and ongoing support." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Yealink accessories\n questions answered",
  highlightLast: 2,
  faqData: [
    {
      question: "Which microphone should we add to a Yealink video room?",
      answer: "The VCM35 is a wired 3-mic array with 5 m pickup. The VCM36-W is wireless over Wi-Fi with 6 m pickup and up to 12 hours on battery. We check compatibility with your system first.",
    },
    {
      question: "Which expansion module fits our phones?",
      answer: "The EXP43 is for the T43U, T46U and T48U. The EXP50 is the 4.3-inch colour module for other Yealink IP phones. Tell us your model and we confirm the right one.",
    },
    {
      question: "How do we add Bluetooth or Wi-Fi to a Yealink desk phone?",
      answer: "Plug in the BT41 Bluetooth dongle or the WF50 dual-band Wi-Fi dongle, on phones that support them. W models already have both built in.",
    },
    {
      question: "How do we extend DECT coverage?",
      answer: "Add RT30 repeaters: each handles up to 4 calls, with up to 6 per base and an indoor range up to 50 m.",
    },
    {
      question: "Do you stock other Yealink accessories?",
      answer: "Yes. These are the most requested; ask us for mounts, cables, power supplies and other Yealink accessories.",
    },
    {
      question: "Is GS IT an authorized Yealink partner in Dubai?",
      answer: "Yes. GS IT is a Yealink Gold Video Conferencing Partner for 2026. We supply genuine Yealink products with manufacturer warranty, and support them across the UAE.",
    },
  ],
};

export const ctaData = {
  tag: "Get started",
  heading: "Need a Yealink\n accessory?",
  highlightLast: 1,
  image: "/assets/images/yealink/speakerphones/sp96/overview.webp",
  steps: [
    "Tell us the accessory and the phone or room system it is for.",
    "We confirm compatibility and stock.",
    "You get a quote. Nothing is ordered until you agree.",
  ],
  button: { text: "Book demo", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: DEMO_URL },
};

export const footNote =
  "Yealink is a trademark of Yealink Network Technology Co., Ltd. Jabra, Plantronics and Sennheiser are trademarks of their respective owners.";

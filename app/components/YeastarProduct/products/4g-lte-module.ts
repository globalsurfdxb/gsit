import type { YeastarProductData } from "../Index";
import type { SpecGroup } from "@/app/components/common/Sections/SpecGroups";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/4g-lte-module";

// Band support per variant; the hero chips and the spec tabs both follow the picked variant
const variants: { model: string; lteFdd: string; bands: { label: string; value: string }[] }[] = [
  {
    model: "E",
    lteFdd: "B1/B3/B5/B7/B8/B20",
    bands: [
      { label: "LTE TDD", value: "B38/B40/B41" },
      { label: "WCDMA", value: "B1/B5/B8" },
      { label: "GSM", value: "B3/B8" },
    ],
  },
  {
    model: "A",
    lteFdd: "B2/B4/B12",
    bands: [
      { label: "LTE TDD", value: "Not supported" },
      { label: "WCDMA", value: "B2/B4/B5" },
      { label: "GSM", value: "Not supported" },
    ],
  },
  {
    model: "AU",
    lteFdd: "B1/B2/B3/B4/B5/B7/B8/B28",
    bands: [
      { label: "LTE TDD", value: "B40" },
      { label: "WCDMA", value: "B1/B2/B5/B8" },
      { label: "GSM", value: "B2/B3/B5/B8" },
    ],
  },
  {
    model: "CE",
    lteFdd: "B1/B3/B5/B8",
    bands: [
      { label: "LTE TDD", value: "B38/B39/B40/B41" },
      { label: "WCDMA", value: "B1/B8" },
      { label: "TD-SCDMA", value: "B34/B39" },
      { label: "CDMA2000 1X/EVDO", value: "BC0" },
      { label: "GSM", value: "900/1800" },
    ],
  },
];

// Groups that are the same for every variant
const moduleGroup: SpecGroup = {
  title: "Module",
  rows: [
    { label: "Network Type", value: "UMTS (WCDMA) 3G / LTE" },
    { label: "SIM Card", value: "3G/4G standard SIM card" },
    { label: "Voice Call", value: "3G/4G voice call" },
    { label: "SMS", value: "Yes" },
    { label: "MMS", value: "Not supported" },
    { label: "Call Forward", value: "Yes" },
    { label: "Call Waiting", value: "Not supported" },
  ],
};

const sharedColumn: SpecGroup[] = [
  {
    title: "Data (S-Series V2)",
    open: true,
    rows: [
      { label: "3G Data Speed", value: "Max 384 Kbps (DL) / Max 384 Kbps (UL)" },
      { label: "LTE-FDD Data Speed", value: "Max 150 Mbps (DL) / Max 50 Mbps (UL)" },
      { label: "LTE-TDD Data Speed", value: "Max 200 Mbps (DL) / Max 35 Mbps (UL)" },
      { label: "4G Router Use", value: "Not supported" },
    ],
  },
  {
    title: "Antenna",
    rows: [
      { label: "RF Cable", value: "Insert on MAIN T1 of the module" },
      { label: "Standard Setup", value: "1 RF cable and 1 antenna" },
      { label: "Optional Setup", value: "2 RF cables, using 2 antenna ports (except S20)" },
    ],
  },
  {
    title: "Compatibility",
    rows: [
      { label: "P-Series", value: "P520, P550, P560, P570" },
      { label: "P560 & P570", value: "Requires EX08 Expansion Board" },
      { label: "S-Series", value: "S20, S50, S412" },
      { label: "S412 Slot", value: "T_Slot3" },
      { label: "S-Series Firmware", value: "30.4.0.25 or higher" },
    ],
  },
  {
    title: "Trunk Settings",
    rows: [
      { label: "Carrier", value: "Automatic, Manual" },
      { label: "PIN Code", value: "Supported" },
      { label: "RX / TX Volume", value: "Adjustable, with Custom gain" },
      { label: "Echo Cancellation", value: "Supported" },
    ],
  },
];

// Generated from Modules/yeastar-4g-lte-module/index.html
export const fourGLteModule: YeastarProductData = {
  slug: "4g-lte-module",
  seo: {
    title: "Yeastar 4G LTE Module | GS IT",
    description:
      "Yeastar 4G LTE Module for 3G/4G voice trunks on supported Yeastar P-Series and S-Series phone systems, in E, A, AU and CE variants. Supplied and installed by GS IT.",
  },
  name: "Yeastar 4G LTE Module",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "4G LTE Module" }],
    gallery: [{ src: `${IMG}/front.webp`, alt: "Yeastar 4G LTE Module, a dark blue board with a silver chip" }],
    tag: "Cellular telephony module",
    heading: "Yeastar 4G LTE Module",
    highlightLast: 3,
    description: "A plug-in cellular module that adds a mobile network trunk to a Yeastar phone system.",
    models: {
      label: "Variant",
      aria: "Choose a variant",
      options: variants.map((v) => ({ value: v.model, text: v.model, aria: `${v.model} variant` })),
      keys: Object.fromEntries(variants.map((v) => [v.model, { "LTE FDD bands": v.lteFdd }])),
    },
    keys: [
      { label: "Network", value: "3G / 4G LTE" },
      { label: "Voice", value: "3G/4G voice calls" },
      { label: "SIM card", value: "Standard 3G/4G SIM" },
      { label: "LTE FDD bands", value: variants[0].lteFdd },
      { label: "P-Series hosts", value: "P520, P550, P560, P570" },
      { label: "S-Series hosts", value: "S20, S50, S412" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Mobile calling for\n branch & temporary sites",
    highlightLast: 4,
    subhead: "A single SIM becomes a trunk that the PBX can route calls through.",
    data: [
      {
        icon: "PhoneCall",
        title: "3G/4G Voice Trunk",
        description: "With a SIM card fitted, the PBX gains a mobile trunk for inbound and outbound calls.",
      },
      {
        icon: "Link2",
        title: "Data on S-Series",
        description: "On S-Series hardware version V2, 4G data can serve as the main internet link or a failover link.",
      },
      {
        icon: "RadioTower",
        title: "Regional Band Variants",
        description: "Four variants cover different LTE, WCDMA and GSM bands to suit the local carrier.",
      },
      {
        icon: "SlidersHorizontal",
        title: "Carrier Selection",
        description: "Carrier choice can be automatic from the SIM, or an admin can set it manually.",
      },
      {
        icon: "ShieldAlert",
        title: "SIM PIN Support",
        description: "A SIM PIN code can be entered on the trunk for cards that use one.",
      },
      {
        icon: "SignalHigh",
        title: "Signal Strength View",
        description: "The trunk status icon in the web portal also reflects signal strength.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Cellular lines on\n a Yeastar phone system",
    highlightLast: 4,
    text: "The Yeastar 4G LTE Module adds a 3G/4G trunk to a supported Yeastar PBX. On S-Series hardware version V2, it can also carry SIP calls over 4G data.",
    checks: [
      "A standard 3G/4G SIM card goes into the module before the cover is closed.",
      "Its antenna screws into the antenna socket of the PBX.",
      "S20 and S50 systems need the module in Slot 1 for 4G data.",
      "On an S412, the module belongs in T_Slot3.",
      "Call forwarding is supported on the mobile trunk.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Diagram of a Yeastar S-Series PBX using 4G LTE to reach a SIP trunk and remote callers",
  },
  compatData: {
    tag: "Compatibility",
    heading: "Supported hosts\n & cellular port limits",
    highlightLast: 4,
    subhead: "Placement rules differ between models. Some slots are reserved for 4G data.",
    table: {
      columns: ["Model", "Series", "Fitting"],
      rows: [
        { label: "P520", values: ["P-Series", "Onboard module slot; up to 1 cellular port"] },
        { label: "P550", values: ["P-Series", "Onboard module slot; up to 4 cellular ports"] },
        { label: "P560", values: ["P-Series", "On an EX08 Expansion Board; up to 4 cellular ports"] },
        { label: "P570", values: ["P-Series", "On EX08 Expansion Boards; up to 6 cellular ports"] },
        { label: "S20", values: ["S-Series", "Module Slot 1 for LTE data"] },
        { label: "S50", values: ["S-Series", "Module Slot 1 for LTE data"] },
        { label: "S412", values: ["S-Series", "T_Slot3"] },
      ],
    },
    note: "For 4G data, S-Series systems need hardware version V2 and firmware 30.4.0.25 or higher.",
  },
  specsData: {
    tag: "Specifications",
    heading: "Bands, data rates\n & installation notes",
    highlightLast: 4,
    subhead: "Band support varies by variant, so pick the tab that matches your carrier.",
    panes: variants.map((v) => ({
      label: v.model,
      model: v.model,
      columns: [
        [{ title: "Frequency Bands", open: true, rows: [{ label: "LTE FDD", value: v.lteFdd }, ...v.bands] }, moduleGroup],
        sharedColumn,
      ],
    })),
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on 4G LTE Module",
    highlightLast: 3,
    faqData: [
      {
        question: "Which SIM card does the 4G LTE Module need?",
        answer: "A standard 3G/4G SIM card, inserted on the module itself.",
      },
      {
        question: "How do I choose between E, A, AU and CE?",
        answer: "Each variant supports different bands. Share your mobile carrier with us and we will match a variant to its network.",
      },
      {
        question: "Can it give the PBX internet access?",
        answer: "On S-Series hardware version V2, 4G data can be the primary connection or a failover link. It cannot work as a 4G router.",
      },
      {
        question: "Which Yeastar systems accept it?",
        answer: "P520, P550, P560, P570, S20, S50 and S412 systems take it. On the P560 and P570, it sits on an EX08 Expansion Board.",
      },
      {
        question: "How many cellular ports can a P-Series system have?",
        answer: "Up to one on the P520, four on the P550 and P560, and six on the P570.",
      },
      {
        question: "Does the module handle text messages?",
        answer: "SMS is supported. MMS is not.",
      },
      {
        question: "What if the SIM PIN is entered wrongly?",
        answer: "Three wrong entries in a row lock the SIM card permanently, and a new card is then needed.",
      },
      {
        question: "How can I check signal and status?",
        answer:
          "The trunk list in the web portal shows status with a signal icon. On the P520 and P550, a slow red blink on the port signals a missing SIM card.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Other routes to\n mobile networks",
    highlightLast: 2,
    subhead: "Consider these for hosting the module or for separate cellular trunks.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "TG 4G Gateways",
        image: "/assets/images/yeastar/tg-4g-gateway.webp",
        href: "/store/voip-gateways/yeastar/tg-4g-gateways",
      },
      {
        title: "EX08 Expansion Board",
        image: "/assets/images/yeastar/ex08-expansion-board.webp",
        href: `${STORE}/ex08-expansion-board`,
      },
      { title: "P550", image: "/assets/images/yeastar/p550.webp", href: `${STORE}/p550` },
      { title: "S50", image: "/assets/images/yeastar/s50.webp", href: `${STORE}/s50` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the 4G LTE Module",
    highlightLast: 4,
    text: "Tell us your PBX model and the lines or phones you need to connect. We will confirm compatibility and prepare a proposal.",
  },
};

import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/ex08-expansion-board";

// Generated from Modules/yeastar-ex08-expansion-board/index.html
export const ex08ExpansionBoard: YeastarProductData = {
  slug: "ex08-expansion-board",
  seo: {
    title: "Yeastar EX08 Expansion Board | GS IT",
    description:
      "Yeastar EX08 Expansion Board with four module slots and eight RJ11 ports for the Yeastar P560 and P570. Supplied and installed by GS IT.",
  },
  name: "Yeastar EX08 Expansion Board",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "EX08 Expansion Board" }],
    gallery: [{ src: `${IMG}/front.webp`, alt: "Yeastar EX08 Expansion Board with a grey front plate and eight ports" }],
    tag: "Expansion board",
    heading: "Yeastar EX08 Expansion Board",
    highlightLast: 3,
    description: "A front-panel board that lets the larger P-Series systems take telephony modules.",
    keys: [
      { label: "Module slots", value: "4" },
      { label: "RJ11 ports", value: "8" },
      { label: "Hosts", value: "P560, P570" },
      { label: "Max per host", value: "1 on P560, 2 on P570" },
      { label: "Port types", value: "FXS, FXO, BRI" },
      { label: "Cellular", value: "4G LTE modules" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "More analog & ISDN\n ports for larger offices",
    highlightLast: 4,
    subhead: "The EX08 gives the P560 and P570 room for the telephony modules used across the range.",
    data: [
      {
        icon: "LayoutGrid",
        title: "Four Module Slots",
        description: "O2, S2, SO, B2 and 4G LTE modules fit on the board, up to four at a time.",
      },
      {
        icon: "Plug",
        title: "Eight RJ11 Ports",
        description: "The front plate presents eight RJ11 ports for the modules inside.",
      },
      {
        icon: "Lightbulb",
        title: "Color-Coded Port Lights",
        description: "Green marks FXS ports, orange marks BRI ports and red marks FXO ports.",
      },
      {
        icon: "Copy",
        title: "Two Boards on the P570",
        description: "A P570 takes two expansion boards for up to eight telephony modules.",
      },
      {
        icon: "Link",
        title: "Pairs With an EX30",
        description: "On the P570, an EX08 can share the front panel with an EX30 for an E1/T1/J1 line.",
      },
      {
        icon: "Wrench",
        title: "Internal Fitting",
        description: "Inside the chassis, the board slides into place and is held by screws.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Expansion space on\n the larger P-Series units",
    highlightLast: 4,
    text: "The Yeastar EX08 Expansion Board carries up to four telephony modules and brings their connections to eight RJ11 ports. It fits the P560 and P570.",
    checks: [
      "The P560 holds one board, and the P570 holds two.",
      "Modules are inserted on the board once it is fixed in place.",
      "Cellular modules also need a SIM card and an antenna on the rear socket.",
      "Its FXO ports can link to the FXS ports of a traditional PBX.",
      "Hosts with an EX08 still accept D30 modules for more capacity.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Yeastar P560 with the eight ports of an EX08 board on its front panel",
  },
  modulesData: {
    tag: "Optional modules",
    heading: "What fits on\n the EX08",
    highlightLast: 2,
    subhead: "Each module is optional and uses one of the four slots.",
    linkLabel: "View module",
    columns: 5,
    items: [
      {
        title: "O2 Module",
        image: "/assets/images/yeastar/o2-module.webp",
        href: `${STORE}/o2-module`,
        text: "Adds a pair of FXO ports for PSTN lines.",
      },
      {
        title: "S2 Module",
        image: "/assets/images/yeastar/s2-module.webp",
        href: `${STORE}/s2-module`,
        text: "Two FXS ports for handsets or fax.",
      },
      {
        title: "SO Module",
        image: "/assets/images/yeastar/so-module.webp",
        href: `${STORE}/so-module`,
        text: "One FXS and one FXO port, with fallback.",
      },
      {
        title: "B2 Module",
        image: "/assets/images/yeastar/products/b2-module/front.webp",
        href: `${STORE}/b2-module`,
        text: "Provides two NT/TE ports for ISDN BRI service.",
      },
      {
        title: "4G LTE Module",
        image: "/assets/images/yeastar/4g-lte-module.webp",
        href: `${STORE}/4g-lte-module`,
        text: "A SIM-based trunk for 3G/4G calls.",
      },
    ],
  },
  compatData: {
    tag: "Compatibility",
    heading: "Capacity on\n the P560 & P570",
    highlightLast: 4,
    subhead: "Port limits rise with the number of boards a host can take.",
    table: {
      columns: [
        "Model",
        "Expansion boards",
        "Max telephony modules",
        "Max FXS ports",
        "Max FXO/BRI ports",
        "Max 3G/4G ports",
      ],
      rows: [
        { label: "P560", values: ["1", "4", "8", "8", "4"] },
        { label: "P570", values: ["2", "8", "16", "16", "6"] },
      ],
    },
    note: "The P520 and P550 hold modules in onboard slots and take no expansion boards.",
  },
  specsData: {
    tag: "Specifications",
    heading: "Board details\n & supported module types",
    highlightLast: 4,
    subhead: "Use this summary to plan which modules and ports a host will carry.",
    columns: [
      [
        {
          title: "Interface",
          open: true,
          rows: [
            { label: "Module Slots", value: "4" },
            { label: "RJ11 Ports", value: "8" },
            { label: "FXS Port Light", value: "Green" },
            { label: "BRI Port Light", value: "Orange" },
            { label: "FXO Port Light", value: "Red" },
          ],
        },
        {
          title: "Optional Modules",
          rows: [
            { label: "Analog", value: "O2, S2, SO" },
            { label: "ISDN", value: "B2" },
            { label: "Cellular", value: "4G LTE" },
          ],
        },
      ],
      [
        {
          title: "Compatibility",
          open: true,
          rows: [
            { label: "Supported Models", value: "P560, P570" },
            { label: "Max per P560", value: "1 expansion board" },
            { label: "Max per P570", value: "2 expansion boards" },
            { label: "P520 & P550", value: "Not supported" },
          ],
        },
        {
          title: "Host Limits",
          rows: [
            { label: "P560 Max FXS Ports", value: "8" },
            { label: "P560 Max FXO/BRI Ports", value: "8" },
            { label: "P560 Max 3G/4G Ports", value: "4" },
            { label: "P570 Max FXS Ports", value: "16" },
            { label: "P570 Max FXO/BRI Ports", value: "16" },
            { label: "P570 Max 3G/4G Ports", value: "6" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on EX08",
    highlightLast: 1,
    faqData: [
      {
        question: "Are telephony modules included with the EX08?",
        answer:
          "No. Modules are optional and chosen to suit your lines and phones, and your proposal lists the board and each module separately.",
      },
      {
        question: "Which modules can go on the board?",
        answer: "O2, S2, SO, B2 and 4G LTE modules, up to four per board.",
      },
      {
        question: "Which Yeastar systems accept the EX08?",
        answer: "The P560 takes one board and the P570 takes two.",
      },
      {
        question: "Can a P520 or P550 use an EX08?",
        answer: "No. Both models hold modules in their own onboard slots.",
      },
      {
        question: "Can a P570 combine an EX08 and an EX30?",
        answer: "Yes. Its front panel can carry one of each, adding modules and an E1/T1/J1 line.",
      },
      {
        question: "What is the FXS port limit on a P570?",
        answer: "With two boards, a P570 reaches a maximum of 16 FXS ports.",
      },
      {
        question: "How are port types told apart?",
        answer: "Port lights show green for FXS, orange for BRI and red for FXO.",
      },
      {
        question: "Does the EX08 add users or concurrent calls?",
        answer: "It does not. Extra users and calls come from the D30 module.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Same hosts,\n other upgrades",
    highlightLast: 2,
    subhead: "Consider these for the same P-Series systems.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "P560", image: "/assets/images/yeastar/p560.webp", href: `${STORE}/p560` },
      { title: "P570", image: "/assets/images/yeastar/p570.webp", href: `${STORE}/p570` },
      {
        title: "EX30 Expansion Board",
        image: "/assets/images/yeastar/ex30-expansion-board.webp",
        href: `${STORE}/ex30-expansion-board`,
      },
      { title: "D30 Module", image: "/assets/images/yeastar/d30-module.webp", href: `${STORE}/d30-module` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the EX08 Expansion Board",
    highlightLast: 4,
    text: "Tell us your PBX model and the lines or phones you need to connect. We will confirm compatibility and prepare a proposal.",
  },
};

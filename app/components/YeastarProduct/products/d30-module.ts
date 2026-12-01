import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/d30-module";

// Generated from Modules/yeastar-d30-module/index.html
export const d30Module: YeastarProductData = {
  slug: "d30-module",
  seo: {
    title: "Yeastar D30 Module | GS IT",
    description:
      "Yeastar D30 Module, a DSP board that adds 100 users and 30 concurrent calls to the Yeastar P560 or P570. Supplied and installed by GS IT.",
  },
  name: "Yeastar D30 Module",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "D30 Module" }],
    gallery: [{ src: `${IMG}/front.webp`, alt: "Yeastar D30 Module, a black square board with two white mounting rings" }],
    tag: "DSP capacity module",
    heading: "Yeastar D30 Module",
    highlightLast: 2,
    description: "An internal DSP board that grows a P-Series phone system as the team gets larger.",
    keys: [
      { label: "Extra users", value: "+100 per module" },
      { label: "Extra concurrent calls", value: "+30 per module" },
      { label: "Hosts", value: "P560, P570" },
      { label: "Max per host", value: "1 on P560, 2 on P570" },
      { label: "P560 maximum", value: "200 users, 60 calls" },
      { label: "P570 maximum", value: "500 users, 120 calls" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "More capacity\n as the team gets bigger",
    highlightLast: 5,
    subhead: "Adding a D30 raises the limits of an existing P560 or P570 as staff numbers rise.",
    data: [
      {
        icon: "Users",
        title: "100 More Users",
        description: "Each module raises the extension limit by 100.",
      },
      {
        icon: "PhoneCall",
        title: "30 More Calls",
        description: "Concurrent call capacity grows by 30 for each module fitted.",
      },
      {
        icon: "Layers",
        title: "Two Modules on the P570",
        description: "The P570 accepts two D30 modules and can reach 500 users and 120 calls.",
      },
      {
        icon: "Server",
        title: "One Module on the P560",
        description: "With one D30, the P560 reaches its maximum of 200 users and 60 calls.",
      },
      {
        icon: "Cpu",
        title: "D-Slot Fitting",
        description: "At an angle, the board enters the D-Slot, then is pressed down and fixed with screws.",
      },
      {
        icon: "Link",
        title: "Combined With Boards",
        description: "A P560 can hold one D30 and one expansion board at the same time.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Growth for an\n existing P-Series system",
    highlightLast: 3,
    text: "The Yeastar D30 Module is a DSP board for the P560 and P570. It lifts the number of extensions and concurrent calls the system can handle.",
    checks: [
      "P560 base capacity is 100 users and 30 concurrent calls.",
      "A P570 starts at 300 users and 60 concurrent calls.",
      "Installation takes place under the upper cover of the PBX.",
      "Telephony ports come from EX08 and EX30 boards, which are fitted separately.",
      "The P520 and P550 do not take D30 modules.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Yeastar P570 rack-mount phone system, which accepts up to two D30 modules",
  },
  compatData: {
    tag: "Compatibility",
    heading: "Capacity before\n & after each upgrade",
    highlightLast: 4,
    subhead: "Base figures apply without a D30. Maximum figures assume the full number of modules.",
    table: {
      columns: ["Model", "Base / max users", "Base / max concurrent calls", "Max D30 modules"],
      rows: [
        { label: "P560", values: ["100 / 200", "30 / 60", "1"] },
        { label: "P570", values: ["300 / 500", "60 / 120", "2"] },
        { label: "P520", values: ["20", "10", "Not supported"] },
        { label: "P550", values: ["50", "25", "Not supported"] },
      ],
    },
    note: "Each D30 adds to the base figures in steps of 100 users and 30 calls.",
  },
  specsData: {
    tag: "Specifications",
    heading: "Capacity & fitting data",
    highlightLast: 2,
    subhead: "These figures show what one module adds and where it goes.",
    columns: [
      [
        {
          title: "Module",
          open: true,
          rows: [
            { label: "Module Type", value: "DSP module" },
            { label: "Extensions Added", value: "100 per module" },
            { label: "Concurrent Calls Added", value: "30 per module" },
            { label: "Installation Slot", value: "D-Slot" },
          ],
        },
        {
          title: "Compatibility",
          rows: [
            { label: "Supported Models", value: "P560, P570" },
            { label: "Max per P560", value: "1" },
            { label: "Max per P570", value: "2" },
            { label: "P520 & P550", value: "Not supported" },
          ],
        },
      ],
      [
        {
          title: "Host Capacity",
          open: true,
          rows: [
            { label: "P560 Base Users", value: "100" },
            { label: "P560 Max Users", value: "200" },
            { label: "P560 Base / Max Calls", value: "30 / 60" },
            { label: "P570 Base Users", value: "300" },
            { label: "P570 Max Users", value: "500" },
            { label: "P570 Base / Max Calls", value: "60 / 120" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on D30 Module",
    highlightLast: 2,
    faqData: [
      {
        question: "How much capacity does one D30 add?",
        answer: "One module adds 100 extensions and 30 concurrent calls.",
      },
      {
        question: "Which Yeastar systems accept the D30?",
        answer: "The P560 takes one module and the P570 takes two.",
      },
      {
        question: "What are the limits with D30 modules fitted?",
        answer: "A P560 reaches 200 users and 60 calls. A P570 reaches 500 users and 120 calls.",
      },
      {
        question: "Can a P550 be upgraded with a D30?",
        answer: "No. D30 modules fit only the P560 and P570.",
      },
      {
        question: "Does the D30 add phone line ports?",
        answer: "Line and extension ports come from EX08 or EX30 boards and their modules.",
      },
      {
        question: "Where does the D30 go inside the PBX?",
        answer: "It goes into the D-Slot under the upper cover, entering at an angle before it is pressed down and screwed in.",
      },
      {
        question: "Can a D30 and an expansion board be used together?",
        answer: "Yes. A P560 supports one expansion board plus one D30 module.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Hosts & boards\n for the D30",
    highlightLast: 3,
    subhead: "The D30 works with these Yeastar products.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "P560", image: "/assets/images/yeastar/p560.webp", href: `${STORE}/p560` },
      { title: "P570", image: "/assets/images/yeastar/p570.webp", href: `${STORE}/p570` },
      {
        title: "EX08 Expansion Board",
        image: "/assets/images/yeastar/ex08-expansion-board.webp",
        href: `${STORE}/ex08-expansion-board`,
      },
      {
        title: "EX30 Expansion Board",
        image: "/assets/images/yeastar/ex30-expansion-board.webp",
        href: `${STORE}/ex30-expansion-board`,
      },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the D30 Module",
    highlightLast: 3,
    text: "Tell us your PBX model and the lines or phones you need to connect. We will confirm compatibility and prepare a proposal.",
  },
};

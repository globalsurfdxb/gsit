import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/ex30-expansion-board";

// Generated from Modules & Boards/yeastar-ex30-expansion-board/index.html
export const ex30ExpansionBoard: YeastarProductData = {
  slug: "ex30-expansion-board",
  seo: {
    title: "Yeastar EX30 Expansion Board | GS IT",
    description:
      "Yeastar EX30 Expansion Board with one E1/T1/J1 port for PRI, MFC/R2, SS7 and E&M trunks on the Yeastar P560 and P570. Supplied and installed by GS IT.",
  },
  name: "Yeastar EX30 Expansion Board",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "EX30 Expansion Board" }],
    gallery: [{ src: `${IMG}/front.webp`, alt: "Yeastar EX30 Expansion Board with a grey front plate and one port" }],
    tag: "Expansion board",
    heading: "Yeastar EX30 Expansion Board",
    highlightLast: 3,
    description: "A front-panel board that connects a larger P-Series system to a carrier's primary rate digital service.",
    keys: [
      { label: "Port", value: "1 × E1/T1/J1" },
      { label: "Signaling", value: "PRI, MFC/R2, SS7, E&M" },
      { label: "Hosts", value: "P560, P570" },
      { label: "Max per host", value: "1 on P560, 2 on P570" },
      { label: "E1 channels", value: "30 B + 1 D" },
      { label: "T1 channels", value: "23 B + 1 D" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Many channels\n for a busy head office",
    highlightLast: 4,
    subhead: "One EX30 brings a carrier's primary rate trunk into a P560 or P570.",
    data: [
      {
        icon: "Network",
        title: "E1, T1 or J1",
        description: "The interface type is set to E1, T1 or J1 to match the carrier service.",
      },
      {
        icon: "RadioTower",
        title: "Four Signaling Types",
        description: "PRI, MFC/R2, SS7 and E&M signaling are available on the trunk.",
      },
      {
        icon: "SlidersHorizontal",
        title: "Framing & Line Code",
        description: "E1 lines use CRC4 framing options. T1 and J1 lines use ESF or D4 framing.",
      },
      {
        icon: "ListTree",
        title: "Switch Type Choices",
        description:
          "EuroISDN and Q.SIG cover E1. T1 and J1 lines offer a wider list, including DMS100 and Lucent 5ess.",
      },
      {
        icon: "PhoneIncoming",
        title: "Overlap Dialing",
        description: "Overlap dial can be enabled when the line needs direct dial-in.",
      },
      {
        icon: "Copy",
        title: "Second Port on the P570",
        description: "With two EX30 boards, a P570 supports up to two E1/T1/J1 ports.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Digital trunking\n on P-Series",
    highlightLast: 2,
    text: "The Yeastar EX30 Expansion Board adds one E1/T1/J1 port to a P560 or P570. An E1 line carries 30 B channels and one D channel. A T1 line carries 23 B channels and one D channel.",
    checks: [
      "A crossover cable links the port to the carrier equipment.",
      "The carrier can supply that cable, or one can be made from an Ethernet cable.",
      "Framing, line code and D channel details come from the carrier.",
      "Saved trunk settings take effect after the system restarts.",
      "Trunk status shows whether the physical and data link layers are up.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Yeastar P570 with an EX30 port and an EX08 port block on its front panel",
  },
  compatData: {
    tag: "Compatibility",
    heading: "Hosts that accept\n a primary rate board",
    highlightLast: 4,
    subhead: "Only the two larger P-Series models support E1/T1/J1 trunks.",
    table: {
      columns: ["Model", "Expansion boards", "Max E1/T1/J1 ports"],
      rows: [
        { label: "P560", values: ["1", "1"] },
        { label: "P570", values: ["2", "2"] },
        { label: "P520", values: ["Not supported", "Not supported"] },
        { label: "P550", values: ["Not supported", "Not supported"] },
      ],
    },
    note: "Expansion board positions are shared with the EX08, so an EX30 uses one of them.",
  },
  specsData: {
    tag: "Specifications",
    heading: "Signaling, framing\n & interface details",
    highlightLast: 3,
    subhead: "Most values here are entered on the trunk from details your carrier provides.",
    columns: [
      [
        {
          title: "Interface",
          open: true,
          rows: [
            { label: "E1/T1/J1 Ports", value: "1" },
            { label: "Interface Type", value: "E1, T1, J1" },
            { label: "E1 Channels", value: "30 B channels + 1 D channel" },
            { label: "T1 Channels", value: "23 B channels + 1 D channel" },
            { label: "Channel Rate", value: "64 kbit/s" },
            { label: "Cable", value: "E1/T1/J1 crossover cable" },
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
          title: "Trunk Settings",
          open: true,
          rows: [
            { label: "Signaling", value: "PRI, MFC/R2, SS7, E&M" },
            { label: "Framing (E1)", value: "Enable CRC4, Disable CRC4" },
            { label: "Framing (T1/J1)", value: "ESF, D4" },
            { label: "Line Code (E1)", value: "HDB3, AMI" },
            { label: "Line Code (T1/J1)", value: "B8ZS, AMI" },
            { label: "Codec", value: "a-law, u-law" },
            { label: "D Channel", value: "E1: 1–31; T1/J1: 1–24" },
            { label: "Switch Type (E1)", value: "EuroISDN, Q.SIG" },
            {
              label: "Switch Type (T1/J1)",
              value: "EuroISDN, National 2, National 1, DMS100, AT&T 4ess, Lucent 5ess, Q.SIG",
            },
            { label: "Signaling Role", value: "User, Network" },
            { label: "Overlap Dial", value: "Supported" },
            { label: "PRI Indication", value: "Out-of-Band, Inband" },
            { label: "Reset Interval", value: "Default Never" },
            { label: "Echo Cancellation", value: "Supported" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on EX30",
    highlightLast: 1,
    faqData: [
      {
        question: "What is the difference between E1, T1 and J1?",
        answer:
          "E1 has 30 B channels and is used in Europe, China and most of Asia. T1 has 23 B channels for the USA, Canada and Hong Kong, while J1 is the Japanese variant of T1.",
      },
      {
        question: "Which signaling types does the EX30 support?",
        answer: "PRI, MFC/R2, SS7 and E&M.",
      },
      {
        question: "Which Yeastar systems take the EX30?",
        answer: "The P560 accepts one board and the P570 accepts two.",
      },
      {
        question: "Can a P550 connect an E1 line?",
        answer: "No. E1/T1/J1 trunks are only available on the P560 and P570.",
      },
      {
        question: "What cable connects the port?",
        answer: "An E1/T1/J1 crossover cable, which differs from a standard Ethernet cable. Carriers can provide one.",
      },
      {
        question: "What should I collect from the carrier?",
        answer: "Ask for the carrier type, signaling type, line coding, framing mode and the D and B channel details.",
      },
      {
        question: "Does the EX30 hold telephony modules?",
        answer: "Telephony modules mount on the EX08 board, which is a separate product.",
      },
      {
        question: "How do I know the line is working?",
        answer: "Trunk status in the web portal confirms the physical layer first and then the data link layer.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "More for\n digital trunks",
    highlightLast: 2,
    subhead: "Look at these when planning a larger P-Series system.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "TE E1/T1/PRI Gateways",
        image: "/assets/images/yeastar/te-e1-t1-pri-gateway.webp",
        href: "/store/voip-gateways/yeastar/te-e1-t1-pri-gateways",
      },
      {
        title: "EX08 Expansion Board",
        image: "/assets/images/yeastar/ex08-expansion-board.webp",
        href: `${STORE}/ex08-expansion-board`,
      },
      { title: "D30 Module", image: "/assets/images/yeastar/d30-module.webp", href: `${STORE}/d30-module` },
      { title: "P570", image: "/assets/images/yeastar/p570.webp", href: `${STORE}/p570` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the EX30 Expansion Board",
    highlightLast: 4,
    text: "Tell us your PBX model and the lines or phones you need to connect. We will confirm compatibility and prepare a proposal.",
  },
};

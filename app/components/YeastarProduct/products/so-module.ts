import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/so-module";

// Generated from Modules & Boards/yeastar-so-module/index.html
export const soModule: YeastarProductData = {
  slug: "so-module",
  seo: {
    title: "Yeastar SO Module | GS IT",
    description:
      "Yeastar SO Module with one FXS port, one FXO port and PSTN fallback for supported Yeastar P-Series and S-Series phone systems. Supplied and installed by GS IT.",
  },
  name: "Yeastar SO Module",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "SO Module" }],
    gallery: [{ src: `${IMG}/front.webp`, alt: "Yeastar SO Module, a black circuit board with one FXS and one FXO port" }],
    tag: "FXS & FXO telephony module",
    heading: "Yeastar SO Module",
    highlightLast: 2,
    description: "A plug-in board with a fallback path that keeps an analog line usable during a PBX power cut.",
    keys: [
      { label: "FXS ports", value: "1" },
      { label: "FXO ports", value: "1" },
      { label: "Connector", value: "RJ11" },
      { label: "Connects to", value: "Phone, fax & PSTN line" },
      { label: "P-Series hosts", value: "P520, P550, P560, P570" },
      { label: "S-Series hosts", value: "S20, S50" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "One slot for\n a line & an extension",
    highlightLast: 4,
    subhead: "The SO gives a site an analog extension and an outside line from a single module slot.",
    data: [
      {
        icon: "PowerOff",
        title: "PSTN Fallback",
        description: "If the PBX loses power, calls can still be made and received on the analog line.",
      },
      {
        icon: "Split",
        title: "Mixed Port Pair",
        description: "One FXS port and one FXO port share the same board.",
      },
      {
        icon: "Phone",
        title: "Analog Extension",
        description: "Its FXS port gives a single handset or fax machine a normal extension.",
      },
      {
        icon: "PhoneOutgoing",
        title: "Outside Line Access",
        description: "A PSTN line, or an older PBX through its FXS port, can plug into the FXO port.",
      },
      {
        icon: "Printer",
        title: "Fax on a Shared Line",
        description: "On inbound calls, the PBX can spot a fax signal and pass the call to the fax extension.",
      },
      {
        icon: "Zap",
        title: "Hotline Option",
        description: "Lifting the handset can trigger an automatic call to one preset number after a short delay.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Backup calling for\n small office setups",
    highlightLast: 3,
    text: "The Yeastar SO Module combines one FXS port and one FXO port on a single board. It suits sites that need a few analog connections on a supported Yeastar PBX.",
    checks: [
      "The FXO port becomes an analog trunk once the module is recognized.",
      "Setup ties the FXS port to its own FXS extension.",
      "S20 and P520 systems have two module slots.",
      "On the P560 and P570, an EX08 board holds the module.",
      "Port lights on the P520 and P550 show green for FXS and red for FXO.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Yeastar telephony modules grouped together, with the black SO board at the back",
  },
  compatData: {
    tag: "Compatibility",
    heading: "Host systems\n & their module capacity",
    highlightLast: 3,
    subhead: "Smaller hosts take the SO in their onboard slots. Larger P-Series units first need an EX08 expansion board.",
    table: {
      columns: ["Model", "Series", "Module capacity", "Fitting"],
      rows: [
        { label: "P520", values: ["P-Series", "2 onboard module slots", "Fits directly"] },
        { label: "P550", values: ["P-Series", "4 onboard module slots", "Fits directly"] },
        { label: "P560", values: ["P-Series", "Up to 4 telephony modules", "Needs 1 EX08 Expansion Board"] },
        { label: "P570", values: ["P-Series", "Up to 8 telephony modules", "Needs up to 2 EX08 Expansion Boards"] },
        { label: "S20", values: ["S-Series", "2 onboard module slots", "Fits directly"] },
        { label: "S50", values: ["S-Series", "4 onboard module slots", "Fits directly"] },
      ],
    },
    note: "Capacity counts are shared by the telephony modules installed in one system.",
  },
  specsData: {
    tag: "Specifications",
    heading: "Port & setting reference",
    highlightLast: 1,
    subhead: "The figures here help when planning one extension and one outside line per module.",
    columns: [
      [
        {
          title: "Interface",
          open: true,
          rows: [
            { label: "FXS Ports", value: "1" },
            { label: "FXO Ports", value: "1" },
            { label: "Connector", value: "RJ11" },
            { label: "FXS Termination", value: "Analog telephones, fax machines" },
            { label: "FXO Termination", value: "PSTN lines, or FXS ports of a traditional PBX" },
            { label: "PSTN Fallback", value: "Supported" },
          ],
        },
        {
          title: "Compatibility",
          rows: [
            { label: "Supported Models", value: "S20, S50, P520, P550, P560, P570" },
            { label: "P560 & P570", value: "Requires EX08 Expansion Board" },
          ],
        },
        {
          title: "Port Indicator (P520 & P550)",
          rows: [
            { label: "FXS, green static", value: "Phone or fax idle" },
            { label: "FXS, green blinking", value: "Phone or fax busy" },
            { label: "FXO, red static", value: "PSTN line idle" },
            { label: "FXO, red blinking slowly", value: "No PSTN line connected" },
            { label: "FXO, red blinking rapidly", value: "PSTN line busy" },
          ],
        },
      ],
      [
        {
          title: "FXO Trunk Settings",
          open: true,
          rows: [
            { label: "Hangup Detection Method", value: "Busy Tone, Polarity Reversal, Loop Current Disconnect" },
            { label: "Answer Detection Method", value: "None, Polarity Reversal" },
            { label: "Caller ID Signaling", value: "Bell202, V23-Japan, DTMF, ETSI-V23" },
            { label: "Echo Cancellation", value: "Supported" },
          ],
        },
        {
          title: "FXS Extension Settings",
          rows: [
            { label: "Flash Detection", value: "100–1000ms" },
            { label: "Hotline", value: "Supported, with Delay Dial" },
            { label: "Call Waiting", value: "Supported" },
            { label: "T.38 Support", value: "Configurable" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on SO Module",
    highlightLast: 2,
    faqData: [
      {
        question: "What does PSTN fallback do?",
        answer: "Calls stay possible on the analog line when the PBX has no power.",
      },
      {
        question: "Which ports are on the SO Module?",
        answer: "There is one FXS port for a phone or fax machine and one FXO port for a PSTN line.",
      },
      {
        question: "Which Yeastar systems accept it?",
        answer:
          "You can fit it in the S20, S50, P520, P550, P560 and P570. The P560 and P570 need an EX08 Expansion Board.",
      },
      {
        question: "Will a fax machine work on the FXS port?",
        answer: "Yes. Set it up as an FXS extension and add an outbound route for faxes.",
      },
      {
        question: "Can the FXO port link to an older PBX?",
        answer: "Besides a PSTN line, the FXO port can be wired to the FXS side of a traditional PBX.",
      },
      {
        question: "When is the O2 or S2 a better fit?",
        answer:
          "The O2 gives two FXO ports for lines and the S2 gives two FXS ports for phones. The SO suits sites needing one of each.",
      },
      {
        question: "Is caller ID supported on incoming calls?",
        answer: "Caller ID works if your provider sends it. Detection is turned on in the FXO trunk settings.",
      },
      {
        question: "How do I confirm the module is detected?",
        answer:
          "Log in to the PBX and check that its FXO port is shown as a trunk. A missing port points to a detection problem that should be checked.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Other modules\n & host systems",
    highlightLast: 3,
    subhead: "You may also need one of these Yeastar products.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "O2 Module", image: "/assets/images/yeastar/o2-module.webp", href: `${STORE}/o2-module` },
      { title: "S2 Module", image: "/assets/images/yeastar/s2-module.webp", href: `${STORE}/s2-module` },
      { title: "P550", image: "/assets/images/yeastar/p550.webp", href: `${STORE}/p550` },
      { title: "S20", image: "/assets/images/yeastar/s20.webp", href: `${STORE}/s20` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the SO Module",
    highlightLast: 3,
    text: "Tell us your PBX model and the lines or phones you need to connect. We will confirm compatibility and prepare a proposal.",
  },
};

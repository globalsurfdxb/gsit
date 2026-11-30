import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/s2-module";

// Generated from Modules/yeastar-s2-module/index.html
export const s2Module: YeastarProductData = {
  slug: "s2-module",
  seo: {
    title: "Yeastar S2 Module | GS IT",
    description:
      "Yeastar S2 Module with two FXS ports for analog phones and fax machines on supported Yeastar P-Series and S-Series phone systems. Supplied and installed by GS IT.",
  },
  name: "Yeastar S2 Module",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "S2 Module" }],
    gallery: [{ src: `${IMG}/front.webp`, alt: "Yeastar S2 Module, a green circuit board with two FXS ports" }],
    tag: "FXS telephony module",
    heading: "Yeastar S2 Module",
    highlightLast: 2,
    description: "With this board, older analog handsets stay in service after a move to Yeastar IP telephony.",
    keys: [
      { label: "Port type", value: "FXS" },
      { label: "Ports", value: "2" },
      { label: "Connector", value: "RJ11" },
      { label: "Connects to", value: "Analog phones & fax" },
      { label: "P-Series hosts", value: "P520, P550, P560, P570" },
      { label: "S-Series hosts", value: "S20, S50, S412" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Analog handsets\n with their own extensions",
    highlightLast: 4,
    subhead: "Staff can go on using familiar analog phones on the same system as IP phones and Linkus apps.",
    data: [
      {
        icon: "PhoneCall",
        title: "Two FXS Ports",
        description: "Each port serves one analog phone or fax machine with its own extension number.",
      },
      {
        icon: "Printer",
        title: "Fax Machine Support",
        description: "Faxes go out through an outbound route, and inbound fax calls can be detected on a shared line.",
      },
      {
        icon: "Zap",
        title: "Hotline Dialing",
        description: "A handset can call a preset number by itself once it goes off hook and a set delay passes.",
      },
      {
        icon: "Repeat2",
        title: "Call Waiting",
        description: "Users hear a soft beep for a second call and press FLASH to move between calls.",
      },
      {
        icon: "Volume2",
        title: "Volume & Echo Control",
        description: "RX and TX volume, gain and echo cancellation can be tuned per FXS extension.",
      },
      {
        icon: "MonitorSmartphone",
        title: "Linkus on FXS Extensions",
        description: "An FXS extension can also sign in to Linkus clients, with a login limit for each client type.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Analog phones in today's office",
    highlightLast: 2,
    text: "The Yeastar S2 Module adds two FXS ports to a supported Yeastar PBX. After installation, each port is linked to an FXS extension in the web portal.",
    checks: [
      "A solid green port light on the P520 or P550 means the phone is ready.",
      "That light blinks green while the phone or fax machine is in use.",
      "In an S412, S2 modules go in T_Slot1 or T_Slot2.",
      "Larger P-Series models need an EX08 expansion board for the module.",
      "Hook flash timing can be set between 100 and 1000ms.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Group of Yeastar telephony modules with the green S2 board on the left",
  },
  compatData: {
    tag: "Compatibility",
    heading: "Choose a host\n with enough free slots",
    highlightLast: 3,
    subhead: "Each host model has its own module limit. Larger P-Series models fit modules on EX08 boards.",
    table: {
      columns: ["Model", "Series", "Module capacity", "Fitting"],
      rows: [
        { label: "P520", values: ["P-Series", "2 onboard module slots", "Fits directly"] },
        { label: "P550", values: ["P-Series", "4 onboard module slots", "Fits directly"] },
        { label: "P560", values: ["P-Series", "Up to 4 telephony modules", "Needs 1 EX08 Expansion Board"] },
        { label: "P570", values: ["P-Series", "Up to 8 telephony modules", "Needs up to 2 EX08 Expansion Boards"] },
        { label: "S20", values: ["S-Series", "2 onboard module slots", "Fits directly"] },
        { label: "S50", values: ["S-Series", "4 onboard module slots", "Fits directly"] },
        { label: "S412", values: ["S-Series", "4 reserved module slots", "T_Slot1 or T_Slot2"] },
      ],
    },
    note: "The S412 also has eight fixed onboard FXS ports. Slot counts are shared with any other telephony modules installed.",
  },
  specsData: {
    tag: "Specifications",
    heading: "Technical details\n for analog extensions",
    highlightLast: 3,
    subhead: "Use these values to plan analog extensions and confirm host support.",
    columns: [
      [
        {
          title: "Interface",
          open: true,
          rows: [
            { label: "Port Type", value: "FXS" },
            { label: "Number of Ports", value: "2" },
            { label: "Connector", value: "RJ11" },
            { label: "Termination", value: "Analog telephones, fax machines" },
          ],
        },
        {
          title: "Compatibility",
          rows: [
            { label: "Supported Models", value: "S412, S20, S50, P520, P550, P560, P570" },
            { label: "P560 & P570", value: "Requires EX08 Expansion Board" },
            { label: "S412 Slots", value: "T_Slot1, T_Slot2" },
          ],
        },
        {
          title: "Port Indicator (P520 & P550)",
          rows: [
            { label: "Green, static", value: "Analog phone or fax machine idle" },
            { label: "Green, blinking", value: "Analog phone or fax machine busy" },
          ],
        },
      ],
      [
        {
          title: "FXS Extension Settings",
          open: true,
          rows: [
            { label: "Min Flash Detection", value: "100–1000ms (default 300ms)" },
            { label: "Max Flash Detection", value: "100–1000ms (default 1000ms)" },
            { label: "RX / TX Volume", value: "5%–150% or Custom (default 40%)" },
            { label: "RX / TX Gain (Custom)", value: "-30 to 12dB" },
            { label: "Hotline", value: "Supported, with Delay Dial" },
            { label: "Call Waiting", value: "Supported" },
            { label: "DTMF Passthrough", value: "Supported" },
            { label: "Echo Cancellation", value: "Supported" },
            { label: "T.38 Support", value: "Configurable" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on S2 Module",
    highlightLast: 2,
    faqData: [
      {
        question: "How many analog phones can one S2 Module serve?",
        answer: "Two. Each FXS port takes one analog phone or fax machine.",
      },
      {
        question: "Can a fax machine use the S2 Module?",
        answer:
          "Yes. The fax machine gets an FXS extension, and an outbound route carries its faxes. Inbound fax calls can be passed to that extension.",
      },
      {
        question: "Which Yeastar systems support it?",
        answer: "The S412, S20, S50, P520, P550, P560 and P570 accept it. In an S412, it fits T_Slot1 or T_Slot2.",
      },
      {
        question: "Is an expansion board required?",
        answer: "Only on the P560 and P570, where telephony modules mount on an EX08 Expansion Board.",
      },
      {
        question: "Can analog users handle a second call?",
        answer: "With call waiting on, the user hears a beep and presses FLASH to switch calls.",
      },
      {
        question: "How is an analog phone set up?",
        answer:
          "Create an FXS extension, pick its FXS port and connect the phone with an RJ11 cable. A solid green light shows it is ready.",
      },
      {
        question: "Can the S2 Module connect a phone line?",
        answer: "No. PSTN lines need an FXO port, which the O2 and SO modules provide.",
      },
      {
        question: "Can call volume be adjusted?",
        answer: "RX and TX volume are set per extension, with 40% as the default. A custom gain value is also possible.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Grow the analog setup",
    highlightLast: 2,
    subhead: "Pick from these for phone lines, a host system or more analog ports.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "O2 Module", image: "/assets/images/yeastar/o2-module.webp", href: `${STORE}/o2-module` },
      { title: "SO Module", image: "/assets/images/yeastar/so-module.webp", href: `${STORE}/so-module` },
      { title: "P550", image: "/assets/images/yeastar/p550.webp", href: `${STORE}/p550` },
      {
        title: "TA FXS Gateways",
        image: "/assets/images/yeastar/ta-fxs-gateway.webp",
        href: "/store/voip-gateways/yeastar/ta-fxs-gateways",
      },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the S2 Module",
    highlightLast: 3,
    text: "Tell us your PBX model and the lines or phones you need to connect. We will confirm compatibility and prepare a proposal.",
  },
};

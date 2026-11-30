import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/o2-module";

// Generated from Modules/yeastar-o2-module/index.html
export const o2Module: YeastarProductData = {
  slug: "o2-module",
  seo: {
    title: "Yeastar O2 Module | GS IT",
    description:
      "Yeastar O2 Module with two FXO ports for analog PSTN lines on supported Yeastar P-Series and S-Series phone systems. Supplied and installed by GS IT.",
  },
  name: "Yeastar O2 Module",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "O2 Module" }],
    gallery: [{ src: `${IMG}/front.webp`, alt: "Yeastar O2 Module, a red circuit board with two FXO ports" }],
    tag: "FXO telephony module",
    heading: "Yeastar O2 Module",
    highlightLast: 2,
    description:
      "A plug-in board that keeps your existing landline numbers working after you move to a Yeastar phone system.",
    keys: [
      { label: "Port type", value: "FXO" },
      { label: "Ports", value: "2" },
      { label: "Connector", value: "RJ11" },
      { label: "Connects to", value: "PSTN lines" },
      { label: "P-Series hosts", value: "P520, P550, P560, P570" },
      { label: "S-Series hosts", value: "S20, S50, S412" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Familiar numbers,\n answered in your office",
    highlightLast: 4,
    subhead: "The O2 lets callers keep reaching your team on the analog numbers they already use.",
    data: [
      {
        icon: "PhoneCall",
        title: "Two FXO Ports",
        description: "One module adds two analog PSTN lines to the phone system.",
      },
      {
        icon: "Link",
        title: "Legacy PBX Link",
        description: "An FXO port can also plug into an FXS port on a traditional PBX for integration with older equipment.",
      },
      {
        icon: "PhoneOff",
        title: "Hangup Detection",
        description: "Busy tone, polarity reversal or loop current disconnect can tell the PBX when the far end has hung up.",
      },
      {
        icon: "Contact",
        title: "Caller ID Detection",
        description: "Detection can begin before ringing, after ringing or after a polarity reversal on the line.",
      },
      {
        icon: "Clock3",
        title: "Answer Detection",
        description: "Polarity reversal can show when a call is answered, given provider support.",
      },
      {
        icon: "Lightbulb",
        title: "Line Status Lights",
        description: "On the P520 and P550, a red port light shows whether each line is idle, missing or busy.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Analog lines on a\n modern Yeastar system",
    highlightLast: 3,
    text: "The Yeastar O2 Module fits inside a supported Yeastar PBX and adds two FXO ports for analog lines. Once the PBX detects the module, its ports appear on the trunk page of the web portal.",
    checks: [
      "The board fits the onboard slots of the P520, P550, S20, S50 and S412.",
      "P560 and P570 systems carry the O2 on an EX08 board.",
      "Slot 3 and slot 4 are the positions for this module in an S412.",
      "Inbound and outbound routes decide how calls use each line.",
      "RX and TX volume can be adjusted for each FXO trunk.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Yeastar telephony modules, including the red O2 board, shown as a group",
  },
  compatData: {
    tag: "Compatibility",
    heading: "Where the O2 Module fits",
    highlightLast: 3,
    subhead: "Module capacity depends on the host model you run.",
    table: {
      columns: ["Model", "Series", "Module capacity", "Fitting"],
      rows: [
        { label: "P520", values: ["P-Series", "2 onboard module slots", "Fits directly"] },
        { label: "P550", values: ["P-Series", "4 onboard module slots", "Fits directly"] },
        { label: "P560", values: ["P-Series", "Up to 4 telephony modules", "Needs 1 EX08 Expansion Board"] },
        { label: "P570", values: ["P-Series", "Up to 8 telephony modules", "Needs up to 2 EX08 Expansion Boards"] },
        { label: "S20", values: ["S-Series", "2 onboard module slots", "Fits directly"] },
        { label: "S50", values: ["S-Series", "4 onboard module slots", "Fits directly"] },
        { label: "S412", values: ["S-Series", "4 reserved module slots", "T_Slot3 or T_Slot4"] },
      ],
    },
    note: "Capacity figures are totals for all telephony modules in the system. Several O2 modules can be fitted while free slots remain.",
  },
  specsData: {
    tag: "Specifications",
    heading: "Ports, settings\n & indicator details",
    highlightLast: 3,
    subhead: "These details cover the module ports and the line options available in the PBX web portal.",
    columns: [
      [
        {
          title: "Interface",
          open: true,
          rows: [
            { label: "Port Type", value: "FXO" },
            { label: "Number of Ports", value: "2" },
            { label: "Connector", value: "RJ11" },
            { label: "Termination", value: "PSTN (POTS) lines, or FXS ports of a traditional PBX" },
          ],
        },
        {
          title: "Compatibility",
          rows: [
            { label: "Supported Models", value: "S412, S20, S50, P520, P550, P560, P570" },
            { label: "P560 & P570", value: "Requires EX08 Expansion Board" },
            { label: "S412 Slots", value: "T_Slot3, T_Slot4" },
          ],
        },
        {
          title: "Port Indicator (P520 & P550)",
          rows: [
            { label: "Red, static", value: "PSTN line idle" },
            { label: "Red, blinking slowly", value: "No PSTN line connected" },
            { label: "Red, blinking rapidly", value: "PSTN line busy" },
          ],
        },
      ],
      [
        {
          title: "FXO Trunk Settings",
          open: true,
          rows: [
            { label: "Hangup Detection Method", value: "Busy Tone, Polarity Reversal, Loop Current Disconnect" },
            { label: "Busy Count", value: "Default 4" },
            { label: "Answer Detection Method", value: "None, Polarity Reversal" },
            { label: "Caller ID Detection Mode", value: "After Ringing, After Polarity, Before Ringing" },
            { label: "Caller ID Signaling", value: "Bell202, V23-Japan, DTMF, ETSI-V23" },
            { label: "Ringing Detection Timeout", value: "1000–10000ms (default 5000ms)" },
            { label: "Echo Cancellation", value: "Supported" },
            { label: "RX / TX Volume", value: "Adjustable" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on O2 Module",
    highlightLast: 2,
    faqData: [
      {
        question: "How many phone lines does the O2 Module connect?",
        answer: "Each module connects two analog PSTN lines, one per FXO port.",
      },
      {
        question: "Which Yeastar systems accept the O2 Module?",
        answer:
          "Supported hosts are the S412, S20, S50, P520, P550, P560 and P570. On the P560 and P570, it sits on an EX08 Expansion Board.",
      },
      {
        question: "Can more than one O2 Module be fitted?",
        answer: "Yes, as long as module slots are free. The P520 and S20 have two slots, while the P550 and S50 have four.",
      },
      {
        question: "Can it connect to our older PBX?",
        answer: "An FXO port can link to an FXS port on a traditional PBX so the two systems can exchange calls.",
      },
      {
        question: "Will incoming calls show caller ID?",
        answer:
          "Caller ID detection can be turned on when your line provider sends caller ID. The detection mode and signaling type are adjustable.",
      },
      {
        question: "What if a call does not hang up properly?",
        answer:
          "The hangup detection method and busy tone settings can be tuned for your provider. A stuck FXO trunk can also be released from the web portal.",
      },
      {
        question: "Does the O2 Module add analog extensions?",
        answer: "No. Its FXO ports are for incoming lines. Phones and fax machines need an FXS port from an S2 or SO module.",
      },
      {
        question: "How can I tell that a line is connected?",
        answer:
          "Each FXO trunk has a status in the trunk list of the web portal. On the P520 and P550, a slowly blinking red light means no line is plugged in.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "More Yeastar\n telephony options",
    highlightLast: 2,
    subhead: "These products host the module or add more analog connections.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "SO Module", image: "/assets/images/yeastar/so-module.webp", href: `${STORE}/so-module` },
      { title: "S2 Module", image: "/assets/images/yeastar/s2-module.webp", href: `${STORE}/s2-module` },
      { title: "P550", image: "/assets/images/yeastar/p550.webp", href: `${STORE}/p550` },
      {
        title: "TA FXO Gateways",
        image: "/assets/images/yeastar/ta-fxo-gateway.webp",
        href: "/store/voip-gateways/yeastar/ta-fxo-gateways",
      },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the O2 Module",
    highlightLast: 3,
    text: "Tell us your PBX model and the lines or phones you need to connect. We will confirm compatibility and prepare a proposal.",
  },
};

import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/b2-module";

// Generated from Modules/yeastar-b2-module/index.html
export const b2Module: YeastarProductData = {
  slug: "b2-module",
  seo: {
    title: "Yeastar B2 Module | GS IT",
    description:
      "Yeastar B2 Module with two NT/TE ISDN BRI ports for supported Yeastar P-Series and S-Series phone systems. Supplied and installed by GS IT.",
  },
  name: "Yeastar B2 Module",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "B2 Module" }],
    gallery: [{ src: `${IMG}/front.webp`, alt: "Yeastar B2 Module, a yellow-orange circuit board with two BRI ports" }],
    tag: "ISDN BRI telephony module",
    heading: "Yeastar B2 Module",
    highlightLast: 2,
    description: "A plug-in board that lets a Yeastar phone system use the digital lines your carrier already provides.",
    keys: [
      { label: "Interface", value: "ISDN BRI" },
      { label: "Ports", value: "2" },
      { label: "Port mode", value: "NT/TE" },
      { label: "Cable", value: "RJ11 4-pin or RJ12 6-pin" },
      { label: "P-Series hosts", value: "P520, P550, P560, P570" },
      { label: "S-Series hosts", value: "S20, S50, S412" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Settings for\n your ISDN carrier",
    highlightLast: 3,
    subhead: "The B2 helps a Yeastar system match the signaling your carrier expects on its digital lines.",
    data: [
      {
        icon: "Cable",
        title: "Two BRI Ports",
        description: "A single module brings two ISDN BRI lines into the PBX.",
      },
      {
        icon: "ArrowLeftRight",
        title: "NT or TE Role",
        description: "Ports can act as the user side or the network side, depending on the carrier setup.",
      },
      {
        icon: "SlidersHorizontal",
        title: "Carrier Switch Types",
        description: "EuroISDN, National 1, National 2, DMS100, AT&T 4ess, Lucent 5ess and Q.SIG are available.",
      },
      {
        icon: "Network",
        title: "Point-to-Multipoint",
        description: "Signaling can be set to Peer to Peer or Peer to Multiple Peers to suit the line.",
      },
      {
        icon: "PhoneIncoming",
        title: "Direct Dial-In",
        description: "Overlap dialing and trunk DID numbers let inbound calls reach the right extension.",
      },
      {
        icon: "EyeOff",
        title: "Caller ID Control",
        description: "With carrier support, outbound caller ID can be hidden or set for the whole trunk.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Keep ISDN lines\n in use after an upgrade",
    highlightLast: 5,
    text: "The Yeastar B2 Module adds two BRI ports to a supported Yeastar PBX. A BRI line carries two 64 kbit/s bearer channels and one 16 kbit/s data channel.",
    checks: [
      "The carrier supplies the signaling, role and switch type values.",
      "A system reboot applies changes to the basic BRI settings.",
      "On the P520 and P550, an orange port light shows if each BRI line is up.",
      "S412 systems accept the B2 in their third and fourth reserved slots.",
      "Echo cancellation and codec choice are set on the trunk.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Rows of Yeastar telephony module boards, including yellow-orange B2 boards",
  },
  compatData: {
    tag: "Compatibility",
    heading: "Supported hosts\n & slot requirements",
    highlightLast: 3,
    subhead: "The B2 fits directly into smaller Yeastar systems. P560 and P570 units mount it on an EX08 board.",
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
    note: "These limits apply to all telephony modules combined, so other modules reduce the space left for a B2.",
  },
  specsData: {
    tag: "Specifications",
    heading: "Line settings\n & port information",
    highlightLast: 3,
    subhead: "Most of these options come from your carrier and are entered on the BRI trunk.",
    columns: [
      [
        {
          title: "Interface",
          open: true,
          rows: [
            { label: "Port Type", value: "ISDN BRI" },
            { label: "Number of Ports", value: "2" },
            { label: "Port Mode", value: "NT/TE" },
            { label: "BRI Cable", value: "RJ11 4-pin or RJ12 6-pin connector" },
            { label: "Channels per BRI Line", value: "2 B channels (64 kbit/s each), 1 D channel (16 kbit/s)" },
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
            { label: "Orange, static", value: "BRI line connected or in use" },
            { label: "Orange, blinking", value: "BRI line disconnected" },
          ],
        },
      ],
      [
        {
          title: "BRI Trunk Settings",
          open: true,
          rows: [
            { label: "Signaling", value: "Peer to Peer, Peer to Multiple Peers" },
            { label: "Signaling Role", value: "User, Network" },
            {
              label: "Switch Type",
              value: "EuroISDN, National 2, National 1, DMS100, AT&T 4ess, Lucent 5ess, Q.SIG",
            },
            { label: "Overlap Dial", value: "Supported" },
            { label: "PRI Indication", value: "Out-of-Band, Inband" },
            { label: "Echo Cancellation", value: "Supported" },
            { label: "Hide Outbound Caller ID", value: "Supported" },
            { label: "Carrier Hangup Tone Detection", value: "Supported" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on B2 Module",
    highlightLast: 2,
    faqData: [
      {
        question: "How many BRI lines does the B2 Module connect?",
        answer: "Two. It has two ISDN BRI ports.",
      },
      {
        question: "Can the ports run in NT or TE mode?",
        answer: "Yes. The Signaling Role is set to User or Network to match the carrier side.",
      },
      {
        question: "Which switch types can be selected?",
        answer: "EuroISDN, National 2, National 1, DMS100, AT&T 4ess, Lucent 5ess and Q.SIG.",
      },
      {
        question: "Which cable connects a BRI line?",
        answer: "A BRI port accepts an RJ11 4-pin cable or an RJ12 6-pin cable.",
      },
      {
        question: "Which Yeastar systems accept the B2 Module?",
        answer: "The S412, S20, S50, P520, P550, P560 and P570. In an S412, use T_Slot3 or T_Slot4.",
      },
      {
        question: "What should I get from my carrier first?",
        answer: "Ask for the signaling type, the signaling role and the switch type of the BRI line.",
      },
      {
        question: "Is direct dial-in supported?",
        answer: "Overlap Dial supports direct dial-in. DID numbers on the trunk can then steer calls through inbound routes.",
      },
      {
        question: "How do I check that a BRI line is up?",
        answer:
          "Check its status under Extension and Trunk in the web interface. On the P520 and P550, a blinking orange light means the line is disconnected.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "More options\n for carrier lines",
    highlightLast: 2,
    subhead: "Compare these when planning digital or analog trunks.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "TB BRI Gateways",
        image: "/assets/images/yeastar/tb-bri-gateway.webp",
        href: "/store/voip-gateways/yeastar/tb-bri-gateways",
      },
      { title: "O2 Module", image: "/assets/images/yeastar/o2-module.webp", href: `${STORE}/o2-module` },
      { title: "P550", image: "/assets/images/yeastar/p550.webp", href: `${STORE}/p550` },
      { title: "S50", image: "/assets/images/yeastar/s50.webp", href: `${STORE}/s50` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the B2 Module",
    highlightLast: 3,
    text: "Tell us your PBX model and the lines or phones you need to connect. We will confirm compatibility and prepare a proposal.",
  },
};

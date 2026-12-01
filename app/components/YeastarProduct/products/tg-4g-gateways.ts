import type { YeastarProductData } from "../Index";
import type { SpecGroup } from "@/app/components/common/Sections/SpecGroups";
import { GATEWAYS, gatewayCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/tg-4g-gateways";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-tg-series-datasheet.pdf" };
const POWER = "AC 100-240V";

const models = [
  { model: "TG200", channels: "2", ethernet: "1", splitter: false, antennas: "2", size: "213 × 160 × 44mm", ears: false },
  { model: "TG400", channels: "4", ethernet: "1", splitter: true, antennas: "4, or 1 antenna splitter", size: "213 × 160 × 44mm", ears: false },
  { model: "TG800", channels: "8", ethernet: "2", splitter: true, antennas: "8, or 2 antenna splitters", size: "340 × 210 × 44mm", ears: true },
  { model: "TG1600", channels: "16", ethernet: "2", splitter: true, antennas: "16, or 4 antenna splitters", size: "440 × 280 × 44mm", ears: true },
];

type Model = (typeof models)[number];
const ethernet = (m: Model) => `${m.ethernet} × 10/100 Mbps`;
const splitter = (m: Model) => (m.splitter ? "Supported" : "Not supported");

const specColumns = (m: Model): SpecGroup[][] => [
  [
    {
      title: "Interface",
      open: true,
      rows: [
        { label: "4G Channels", value: m.channels },
        { label: "Ethernet Interfaces", value: ethernet(m) },
        { label: "Antenna Splitter (4 in 1 antenna)", value: splitter(m) },
      ],
    },
    {
      title: "Voice Processing",
      rows: [
        { label: "Protocol", value: "SIP, IAX2" },
        { label: "Transport", value: "UDP, TCP, TLS, SRTP" },
        { label: "Voice Codec", value: "G.711 (alaw/ulaw), G.726, G.729A, GSM, ADPCM, Speex" },
        { label: "Echo Cancellation", value: "ITU-T G.168 LEC" },
        { label: "DTMF Mode", value: "RFC2833, SIP INFO, In-band" },
        { label: "SIP Server for IP Phones", value: "Included" },
        { label: "SIP Response Code Switch", value: "Supported" },
        { label: "Call Progress Tone Generation", value: "Supported" },
        { label: "Dialing", value: "1 Stage/2 Stage Dial" },
      ],
    },
    {
      title: "Mobile Features",
      rows: [
        { label: "4G LTE Band", value: "Depends on the module type" },
        { label: "VoLTE", value: "Supported if the carrier supports it" },
        { label: "SMS", value: "Sending and Receiving, Bulk SMS, SMS Center" },
        { label: "USSD", value: "Supported" },
        { label: "Carrier Selection", value: "Auto/Manual" },
        { label: "Open API", value: "SMS and USSD" },
        { label: "Other Features", value: "Gain Adjustment, PIN Modify, Talk Time Alarm, Caller ID/CLIR" },
      ],
    },
    {
      title: "System Features",
      rows: [
        {
          label: "System Features",
          value:
            "Mobile Ports Groups, VoIP Trunk Group, Incoming/Outgoing Routing Rules, Black List, Hotline, AutoCLIP, Call Duration Limitation, Call Transfer, Call Back, Call Detail Record (CDR), Call Status Display, NTP, IP Blacklist, Network Attack Alert, Packet Capture, System Logs",
        },
      ],
    },
  ],
  [
    {
      title: "Physical",
      open: true,
      rows: [
        { label: "Size (L × W × H)", value: m.size },
        { label: "Power Supply", value: POWER },
        { label: "Operation Range", value: "0°C to 40°C, 32°F to 104°F" },
        { label: "Storage Range", value: "-20°C to 65°C, -4°F to 149°F" },
        { label: "Humidity", value: "10-90% non-condensing" },
      ],
    },
    {
      title: "Network & Management",
      rows: [
        { label: "Network Protocol", value: "FTP, TFTP, HTTP, SSH" },
        { label: "NAT Traversal", value: "Static NAT, STUN" },
        { label: "Network", value: "Static Route, OpenVPN, Firewall, VLAN, QoS/ToS, DDNS" },
        { label: "Management", value: "Configure Backup/Restore, Firmware Upgrade by HTTP/TFTP, Web based Configuration" },
      ],
    },
    {
      title: "Package Contents",
      rows: [
        { label: `${m.model} Gateway`, value: "1" },
        { label: "Power Cord", value: "1" },
        { label: "Network Cable", value: "1" },
        { label: "Antenna", value: m.antennas },
        ...(m.ears ? [{ label: "Mounting Ear", value: "2" }] : []),
        { label: "Screws", value: m.ears ? "8" : "9" },
        { label: "Grounding Stud & Nut", value: "1" },
        { label: "Rubber Feet", value: "4" },
        { label: "Warranty Card", value: "1" },
      ],
    },
  ],
];

// Generated from VoIP Gateways/yeastar-tg-4g-gateways/index.html
export const tg4gGateways: YeastarProductData = {
  slug: "tg-4g-gateways",
  seo: {
    title: "Yeastar TG 4G Gateways | GS IT",
    description:
      "Yeastar TG200, TG400, TG800 and TG1600 VoIP 4G gateways that link IP phone systems to 4G LTE networks for calls, SMS and landline backup. GS IT supplies, installs and supports the range.",
  },
  name: "Yeastar TG 4G Gateways",
  image: `${IMG}/tg200.webp`,
  heroData: {
    crumbs: [...gatewayCrumbs, { label: "TG 4G Gateways" }],
    gallery: [
      { src: `${IMG}/tg200.webp`, alt: "Yeastar TG200 4G gateway with its two antennas upright" },
      { src: `${IMG}/tg400.webp`, alt: "Yeastar TG400 4G gateway with four antennas and SIM slots" },
      { src: `${IMG}/tg800.webp`, alt: "Yeastar TG800 4G gateway with eight antennas and two Ethernet ports" },
      { src: `${IMG}/tg1600.webp`, alt: "Yeastar TG1600 rack-mount 4G gateway with antenna connectors on the front" },
    ],
    tag: "VoIP 4G Gateway",
    heading: "Yeastar TG 4G Gateways",
    highlightLast: 2,
    description:
      "This series gives an IP phone system mobile trunks for calls and text messages over local 4G networks.",
    models: {
      label: "Model",
      aria: "Choose a model",
      options: models.map((m) => ({ value: m.model, text: m.model, aria: `Yeastar ${m.model}` })),
      keys: Object.fromEntries(
        models.map((m) => [
          m.model,
          {
            "4G channels": m.channels,
            "Ethernet interfaces": ethernet(m),
            "Antenna splitter": splitter(m),
            "Antennas in the box": m.antennas,
            "Power supply": POWER,
            Protocol: "SIP, IAX2",
          },
        ]),
      ),
      gallery: Object.fromEntries(models.map((m, i) => [m.model, i])),
    },
    keys: [
      { label: "4G channels", value: "2" },
      { label: "Ethernet interfaces", value: "1 × 10/100 Mbps" },
      { label: "Antenna splitter", value: "Not supported" },
      { label: "Antennas in the box", value: "2" },
      { label: "Power supply", value: POWER },
      { label: "Protocol", value: "SIP, IAX2" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Mobile calling & messaging\n for IP phone systems",
    highlightLast: 4,
    subhead: "Calls and texts can run over local 4G networks alongside existing SIP trunks.",
    data: [
      {
        icon: "Smartphone",
        title: "Mobile Calling & Messaging",
        description: "Calls to mobile numbers can stay on mobile networks, which can help lower call charges.",
      },
      {
        icon: "Signal",
        title: "VoLTE Calling",
        description: "Calls can use VoLTE where the carrier supports it, with a 4G SIM card in an LTE module.",
      },
      {
        icon: "MessagesSquare",
        title: "Bulk SMS",
        description: "The web interface sends SMS to many numbers at once and keeps inbox and outbox records.",
      },
      {
        icon: "Terminal",
        title: "USSD & Open API",
        description: "USSD codes can be sent from the gateway. An open API lets external software use SMS and USSD.",
      },
      {
        icon: "Server",
        title: "Built-In SIP Server",
        description: "IP phones can register directly on the gateway, which suits small offices without an IP PBX.",
      },
      {
        icon: "PhoneIncoming",
        title: "AutoCLIP Routing",
        description: "When a missed callee rings back, the call reaches the extension that dialled them.",
      },
      {
        icon: "Timer",
        title: "Talk Time Control",
        description: "Duration limits and talk time alarms help keep usage within each SIM card's monthly plan.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "A backup route\n when landlines go down",
    highlightLast: 4,
    text: "The Yeastar TG 4G Gateways connect 4G LTE networks with VoIP systems for calls in both directions. They can also serve sites with limited landline or SIP connectivity.",
    checks: [
      "SIM cards can be inserted or removed while the gateway is running.",
      "Mobile port groups and VoIP trunk groups simplify inbound and outbound routing.",
      "Carrier selection works in automatic or manual mode.",
      "SMS messages can be forwarded to email, and emails can be sent out as SMS.",
      "OpenVPN, VLAN, QoS and DDNS options support integration with an existing network.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Yeastar TG800 mobile gateway set up with its antennas",
  },
  // Model comparison, shown with the compatibility table layout
  compatData: {
    tag: "Compare",
    heading: "Channel capacity\n across the TG range",
    highlightLast: 3,
    subhead: "Channel count, Ethernet ports, antenna options and physical size set the models apart.",
    table: {
      columns: ["Specification", ...models.map((m) => `${m.model} (${m.ethernet} Ethernet)`)],
      rows: [
        { label: "4G Channels", values: models.map((m) => m.channels) },
        { label: "Ethernet Interfaces", values: models.map(ethernet) },
        { label: "Antenna Splitter", values: models.map(splitter) },
        { label: "Antennas in the Box", values: models.map((m) => m.antennas) },
        { label: "Size (L × W × H)", values: models.map((m) => m.size) },
        { label: "Power Supply", values: models.map(() => POWER) },
      ],
    },
  },
  specsData: {
    tag: "Specifications",
    heading: "Mobile, voice &\n management details",
    highlightLast: 3,
    subhead: "The figures here support capacity planning, SIM allocation and installation planning.",
    panes: models.map((m) => ({
      label: m.model,
      model: m.model,
      sub: `${m.channels} ch`,
      note: `These values apply to the ${m.model}.`,
      datasheet: DATASHEET,
      columns: specColumns(m),
    })),
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions on\n TG 4G Gateways",
    highlightLast: 3,
    faqData: [
      {
        question: "How many 4G channels does each model have?",
        answer: "The TG200 has 2 channels, the TG400 has 4, the TG800 has 8 and the TG1600 has 16.",
      },
      {
        question: "Which LTE bands are supported?",
        answer:
          "The LTE band depends on the module type in the gateway. Share your carrier details when you enquire so the module type can be matched.",
      },
      {
        question: "Does it support VoLTE?",
        answer: "Yes, where the carrier supports it. VoLTE needs a 4G SIM card in an LTE module.",
      },
      {
        question: "Can SIM cards be changed without switching off?",
        answer: "Yes. The gateway supports hot plugging of SIM cards.",
      },
      {
        question: "Can staff send SMS from a computer?",
        answer:
          "Yes. SMS can be sent and received through the web interface, including bulk SMS. Emails can also be forwarded as SMS.",
      },
      {
        question: "Can it work without an IP PBX?",
        answer: "Yes. IP phones can register to the built-in SIP server and use the 4G channels for calls.",
      },
      {
        question: "What is an antenna splitter?",
        answer:
          "A 4 in 1 antenna splitter takes the place of four separate antennas. It is supported on the TG400, TG800 and TG1600.",
      },
      {
        question: "Which IP phone systems can it connect to?",
        answer: "The gateway connects over SIP or IAX2 and works with most IP-PBX platforms and softswitches.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Further\n Yeastar gateways",
    highlightLast: 2,
    subhead: "Analog, BRI and E1/T1 options suit other line types.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "TA FXO Gateways", image: "/assets/images/yeastar/ta-fxo-gateway.webp", href: `${GATEWAYS}/ta-fxo-gateways` },
      { title: "TA FXS Gateways", image: "/assets/images/yeastar/ta-fxs-gateway.webp", href: `${GATEWAYS}/ta-fxs-gateways` },
      { title: "TB BRI Gateways", image: "/assets/images/yeastar/tb-bri-gateway.webp", href: `${GATEWAYS}/tb-bri-gateways` },
      {
        title: "TE E1/T1/PRI Gateways",
        image: "/assets/images/yeastar/te-e1-t1-pri-gateway.webp",
        href: `${GATEWAYS}/te-e1-t1-pri-gateways`,
      },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for TG 4G Gateways",
    highlightLast: 4,
    text: "Tell us the lines or phones to connect and the phone system they join. We will match the right model and prepare a proposal.",
  },
};

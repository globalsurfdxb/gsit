import type { YeastarProductData } from "../Index";
import type { SpecGroup } from "@/app/components/common/Sections/SpecGroups";
import { GATEWAYS, gatewayCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/te-e1-t1-pri-gateways";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-te-series-datasheet.pdf" };

// The two models differ only in port count and call capacity
const models = [
  { model: "TE100", ports: "1", calls: "Up to 30" },
  { model: "TE200", ports: "2", calls: "Up to 60" },
];

const specColumns = (ports: string, calls: string): SpecGroup[][] => [
  [
    {
      title: "Capacity",
      open: true,
      rows: [
        { label: "E1/T1/J1 Ports", value: ports },
        { label: "Concurrent Calls", value: calls },
      ],
    },
    {
      title: "Voice Processing",
      rows: [
        { label: "Protocol", value: "SIP (RFC3261)" },
        { label: "DTMF", value: "RFC2833, SIP Info, In-band" },
        { label: "Codec", value: "G711a, G711u, G.722, G.726, G.729a, GSM, Speex, ADPCM" },
        { label: "Transport", value: "UDP, TCP, TLS, SRTP" },
        { label: "Echo Cancellation", value: "ITU-T G.168 LEC" },
      ],
    },
    {
      title: "Telephony",
      rows: [
        {
          label: "Call Features",
          value: "Blacklist, Call detail records, Call duration limitation, Caller ID, Caller ID prefix",
        },
        { label: "Routing", value: "Call routing rules, Trunk group" },
        { label: "SIP", value: "SIP trunk support, SIP peer mode, SIP Registrar for IP phones" },
        { label: "Fax", value: "T.38 fax" },
      ],
    },
    {
      title: "System",
      rows: [
        { label: "Management", value: "Web based configuration, Backup and restore, Custom prompts, System logs" },
        { label: "Diagnostics", value: "E1/T1/J1 diagnostics, Packet Capture Tool" },
        { label: "Firmware Upgrade", value: "HTTP/TFTP" },
        { label: "Security", value: "Firewall, TLS, SRTP, SSH" },
      ],
    },
    {
      title: "Environment",
      rows: [
        { label: "Operation Range", value: "0°C to 40°C, 32°F to 104°F" },
        { label: "Storage Range", value: "-20°C to 65°C, -4°F to 149°F" },
        { label: "Humidity", value: "10-90% non-condensing" },
      ],
    },
  ],
  [
    {
      title: "Physical Interfaces",
      open: true,
      rows: [
        { label: "E1/T1/J1 Ports", value: ports },
        { label: "LAN", value: "1 × 10/100/1000 Mbps" },
        { label: "WAN", value: "1 × 10/100/1000 Mbps" },
        { label: "Console", value: "RJ45" },
      ],
    },
    {
      title: "Signalling",
      rows: [
        { label: "PRI Switch Types", value: "Euro ISDN, Q.SIG" },
        {
          label: "CAS",
          value:
            "MFC R2 (Argentina, Brazil, China, Czech Republic, Colombia, Ecuador, Indonesia, ITU, Mexico, Philippines, Venezuela)",
        },
        { label: "SS7", value: "ITU, ANSI, China" },
      ],
    },
    {
      title: "Internet",
      rows: [{ label: "Network", value: "DDNS, IP Blacklist, NAT Traversal, QoS/ToS, PPPoE, Static Route" }],
    },
    {
      title: "Power & Physical",
      rows: [
        { label: "Power Supply", value: "AC 100-240V (12V 2A)" },
        { label: "Size (L × W × H)", value: "213 × 160 × 44mm" },
      ],
    },
  ],
];

// Generated from VoIP Gateways/Yeastar_TE_Series/index.html
export const teE1T1PriGateways: YeastarProductData = {
  slug: "te-e1-t1-pri-gateways",
  seo: {
    title: "Yeastar TE Series | GS IT",
    description:
      "Yeastar TE100 and TE200 E1/T1/PRI VoIP gateways with one or two E1/T1/J1 ports and up to 30 or 60 concurrent calls. Supplied and installed by GS IT.",
  },
  name: "Yeastar TE Series",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...gatewayCrumbs, { label: "TE Series" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "Yeastar TE200 and TE100 gateways shown together" },
      { src: `${IMG}/te200.webp`, alt: "Front view of the Yeastar TE200 gateway" },
      { src: `${IMG}/te100.webp`, alt: "Front view of the Yeastar TE100 gateway" },
    ],
    tag: "E1/T1/PRI VoIP gateway",
    heading: "Yeastar TE Series",
    highlightLast: 2,
    description: "It links ISDN PRI lines with SIP-based phone systems and providers.",
    models: {
      label: "Model",
      aria: "Choose a model",
      options: models.map((m) => ({ value: m.model, text: m.model, aria: `Yeastar ${m.model}` })),
      keys: Object.fromEntries(
        models.map((m) => [m.model, { "E1/T1/J1 ports": m.ports, "Concurrent calls": m.calls }]),
      ),
    },
    keys: [
      { label: "E1/T1/J1 ports", value: models[0].ports },
      { label: "Concurrent calls", value: models[0].calls },
      { label: "LAN/WAN Ethernet", value: "10/100/1000 Mbps" },
      { label: "Signalling", value: "PRI, CAS & SS7" },
      { label: "Protocol", value: "SIP (RFC3261)" },
      { label: "Size (L × W × H)", value: "213 × 160 × 44mm" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Dependable links\n for existing lines",
    highlightLast: 3,
    subhead: "SIP trunking brings inexpensive communication to a legacy telephone setup.",
    data: [
      {
        icon: "PhoneCall",
        title: "Up to 60 Concurrent Calls",
        description: "The TE200 handles up to 60 calls at once. The TE100 handles up to 30.",
      },
      {
        icon: "Settings2",
        title: "Configurable E1/T1/J1 Ports",
        description: "Port settings are software configurable, and TE or NT mode is programmable.",
      },
      {
        icon: "Route",
        title: "Call Routing Rules",
        description: "Routing rules direct each call and help reduce communication costs.",
      },
      {
        icon: "RadioTower",
        title: "Signalling Options",
        description: "Euro ISDN and Q.SIG switch types are available, with MFC R2 CAS and SS7 also supported.",
      },
      {
        icon: "ShieldCheck",
        title: "Transport Security",
        description: "TLS and SRTP transport options come with a firewall and SSH access.",
      },
      {
        icon: "MonitorCog",
        title: "Web-Based Management",
        description: "Trunks, routes and system settings are managed through a web interface.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Keep your lines,\n add modern SIP calling",
    highlightLast: 4,
    text: "The TE100 and TE200 are E1/T1/J1 gateways that join an ISDN PRI line to a SIP-based network. The TE100 has one port and the TE200 has two.",
    checks: [
      "Joins a legacy PBX to VoIP services.",
      "Gives an IP PBX access to ISDN PRI trunking.",
      "Brings ISDN access to a contact center setup.",
      "Links PABX systems at different sites over IP networks.",
      "Works with various ISDN PBX, IP PBX and softswitch systems.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Diagram of a PABX linked through a Yeastar TE gateway to a SIP trunking provider",
  },
  // Model comparison, shown with the compatibility table layout
  compatData: {
    tag: "Compare",
    heading: "TE100 & TE200\n side by side",
    highlightLast: 3,
    subhead: "The two models share the same size and power supply. They differ in port and call capacity.",
    table: {
      columns: ["Specification", "TE100", "TE200"],
      rows: [
        { label: "E1/T1/J1 Ports", values: ["1", "2"] },
        { label: "Concurrent Calls", values: ["Up to 30", "Up to 60"] },
        { label: "LAN/WAN Ethernet", values: ["10/100/1000 Mbps", "10/100/1000 Mbps"] },
        { label: "Size (L × W × H)", values: ["213 × 160 × 44mm", "213 × 160 × 44mm"] },
        { label: "Power Supply", values: ["AC 100-240V (12V 2A)", "AC 100-240V (12V 2A)"] },
        { label: "Operation Range", values: ["0°C to 40°C, 32°F to 104°F", "0°C to 40°C, 32°F to 104°F"] },
      ],
    },
  },
  panelData: {
    tag: "Interfaces",
    heading: "Ports & indicators\n mapped on both panels",
    highlightLast: 4,
    subhead:
      "The front panel carries the E1/T1 ports, network ports and status lights. Power connections are on the rear panel.",
    panels: [
      {
        title: "TE100 front panel",
        image: `${IMG}/front-panel.webp`,
        alt: "Numbered diagram of the TE100 front panel",
        width: 1500,
        height: 446,
        items: [
          { label: "Reset button", text: "Restores factory defaults" },
          { label: "Power indicator", text: "Shows the power status" },
          { label: "RUN indicator", text: "Blinks when working properly" },
          { label: "E1/T1 port", text: "E1/T1 line interface" },
          { label: "Reserved port", text: "Marked as reserved" },
          { label: "Console port", text: "RJ45 debugging interface" },
          { label: "WAN port", text: "10/100/1000 Mbps RJ45" },
          { label: "LAN port", text: "10/100/1000 Mbps RJ45" },
        ],
      },
      {
        title: "TE100 rear panel",
        image: `${IMG}/rear-panel.webp`,
        alt: "Numbered diagram of the TE100 rear panel",
        width: 1500,
        height: 564,
        items: [
          { label: "Power switch", text: "Switches the device on or off" },
          { label: "Power inlet", text: "Connects the power supply" },
          { label: "Protective earth", text: "Protects the equipment" },
        ],
      },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Line interfaces,\n voice & network details",
    highlightLast: 3,
    subhead: "Signalling, voice processing and power details are gathered here for planning.",
    panes: models.map((m) => ({
      label: m.model,
      model: m.model,
      note: `These values apply to the ${m.model}.`,
      datasheet: DATASHEET,
      columns: specColumns(m.ports, m.calls),
    })),
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on TE Series",
    highlightLast: 2,
    faqData: [
      {
        question: "How many calls can the TE100 and TE200 handle?",
        answer:
          "The TE100 supports up to 30 concurrent calls with one E1/T1/J1 port. The TE200 supports up to 60 with two ports.",
      },
      {
        question: "Can the ports run as E1, T1 or J1?",
        answer: "Yes. The E1/T1/J1 ports are software configurable, and the TE or NT mode is programmable.",
      },
      {
        question: "Which signalling types are supported?",
        answer: "Euro ISDN and Q.SIG are available as PRI switch types. MFC R2 CAS and SS7 signalling are also supported.",
      },
      {
        question: "Can an IP PBX use it for ISDN trunks?",
        answer:
          "Yes. The gateway gives an IP PBX access to ISDN PRI trunking and also links a legacy PBX with VoIP services.",
      },
      {
        question: "Which codecs does it support?",
        answer: "G711a, G711u, G.722, G.726, G.729a, GSM, Speex and ADPCM are supported.",
      },
      {
        question: "Is fax supported?",
        answer: "Yes. T.38 fax is supported.",
      },
      {
        question: "Can PABX systems at different sites be linked?",
        answer:
          "Yes. Multiple PABX systems can be interconnected over IP networks, so calls between offices travel over the IP network.",
      },
      {
        question: "What are the power and size details?",
        answer: "Both models use AC 100-240V (12V 2A) and measure 213 × 160 × 44mm.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "More gateways\n to consider",
    highlightLast: 2,
    subhead: "These gateways handle other types of phone lines.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "TB Series BRI Gateways", image: "/assets/images/yeastar/tb-bri-gateway.webp", href: `${GATEWAYS}/tb-bri-gateways` },
      { title: "TA FXO Series Gateways", image: "/assets/images/yeastar/ta-fxo-gateway.webp", href: `${GATEWAYS}/ta-fxo-gateways` },
      { title: "TG Series 4G Gateways", image: "/assets/images/yeastar/tg-4g-gateway.webp", href: `${GATEWAYS}/tg-4g-gateways` },
      { title: "TA FXS Series Gateways", image: "/assets/images/yeastar/ta-fxs-gateway.webp", href: `${GATEWAYS}/ta-fxs-gateways` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for TE E1/T1/PRI Gateways",
    highlightLast: 4,
    text: "Tell us the lines or phones to connect and the phone system they join. We will match the right model and prepare a proposal.",
  },
};

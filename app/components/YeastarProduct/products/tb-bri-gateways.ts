import type { YeastarProductData } from "../Index";
import type { SpecGroup } from "@/app/components/common/Sections/SpecGroups";
import { GATEWAYS, gatewayCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/tb-bri-gateways";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-tb-series-datasheet.pdf" };

// The two models differ only in BRI port count
const models = [
  { model: "TB200", ports: "2" },
  { model: "TB400", ports: "4" },
];

const specColumns = (ports: string): SpecGroup[][] => [
  [
    {
      title: "Physical Interface",
      open: true,
      rows: [
        { label: "BRI Ports", value: ports },
        { label: "LAN Ethernet", value: "1 × 10/100 BASE-T" },
        { label: "Console Port", value: "Yes" },
      ],
    },
    {
      title: "ISDN Specification",
      rows: [
        { label: "Interface Mode", value: "Each interface can be configured NT or TE" },
        { label: "Type of Connection", value: "Point to Point or Point to Multipoint" },
        {
          label: "BRI Switch Types",
          value: "National ISDN Type 1 and Type 2, Nortel DMS100, AT&T 4ESS, Lucent 5ESS, EuroISDN, Q.SIG",
        },
      ],
    },
    {
      title: "Internet",
      rows: [{ label: "Network", value: "DDNS, IP Blacklist, NAT Traversal, QoS/ToS, Static Route" }],
    },
    {
      title: "Power & Physical",
      rows: [
        { label: "Power Supply", value: "AC 100-240V (12V 2A)" },
        { label: "Size (L × W × H)", value: "213 × 160 × 44mm" },
      ],
    },
    {
      title: "Package Contents",
      rows: [
        { label: "Gateway Unit", value: "1" },
        { label: "Power Cord", value: "1" },
        { label: "Network Cable", value: "1" },
        { label: "Mounting Ears", value: "3 (1 long, 2 short)" },
        { label: "M3 Screws", value: "9" },
        { label: "Warranty Card", value: "1" },
      ],
    },
  ],
  [
    {
      title: "Voice Processing",
      open: true,
      rows: [
        { label: "Protocol", value: "SIP (RFC3261)" },
        { label: "DTMF", value: "RFC2833, SIP Info, In-band" },
        { label: "Codec", value: "G711a, G711u, G.722, G.723, G.726, G.729a, GSM, ADPCM, iLBC" },
        { label: "Transport", value: "UDP, TCP, TLS, SRTP" },
        { label: "Echo Cancellation", value: "ITU-T G.168 LEC" },
      ],
    },
    {
      title: "Telephony",
      rows: [
        {
          label: "Call Features",
          value:
            "Blacklist, Call Detail Records, Call Duration Limitation, Caller ID, Caller ID Prefix, Hotline, Two-stage Dialing",
        },
        { label: "Routing", value: "Call Routing Rules, Trunk Group" },
        { label: "SIP", value: "SIP Trunk Support, SIP Peer Mode, SIP Registrar for IP phones" },
        { label: "Fax", value: "T.30 Fax, T.38 Fax" },
      ],
    },
    {
      title: "System",
      rows: [
        { label: "Concurrent Calls", value: "8 (TB Series maximum)" },
        {
          label: "Management",
          value: "Web-based Configuration, Backup and Restore, Custom Prompts, System Logs, LED Indicators",
        },
        { label: "Diagnostics", value: "Packet Capture Tool" },
        { label: "Firmware Upgrade", value: "HTTP/TFTP" },
        { label: "Security", value: "Firewall, TLS, SRTP, HTTPS" },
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
];

// Generated from VoIP Gateways/Yeastar_TB_Series/index.html
export const tbBriGateways: YeastarProductData = {
  slug: "tb-bri-gateways",
  seo: {
    title: "Yeastar TB Series | GS IT",
    description:
      "Yeastar TB200 and TB400 BRI VoIP gateways with two or four BRI ports, NT or TE modes and SIP support. Supplied and installed by GS IT.",
  },
  name: "Yeastar TB Series",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...gatewayCrumbs, { label: "TB Series" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "Front view of the Yeastar TB400 gateway" },
      { src: `${IMG}/tb200.webp`, alt: "Front view of the Yeastar TB200 gateway" },
      { src: `${IMG}/tb400-angled.webp`, alt: "Angled view of the Yeastar TB400 gateway" },
    ],
    tag: "BRI VoIP gateway",
    heading: "Yeastar TB Series",
    highlightLast: 2,
    description: "It gives IP phone systems a route to the public ISDN network.",
    models: {
      label: "Model",
      aria: "Choose a model",
      options: models.map((m) => ({ value: m.model, text: m.model, aria: `Yeastar ${m.model}` })),
      keys: Object.fromEntries(models.map((m) => [m.model, { "BRI ports": m.ports }])),
    },
    keys: [
      { label: "BRI ports", value: models[0].ports },
      { label: "ISDN mode", value: "NT or TE" },
      { label: "LAN Ethernet", value: "10/100 Mbps" },
      { label: "Protocol", value: "SIP (RFC3261)" },
      { label: "Transport", value: "UDP, TCP, TLS, SRTP" },
      { label: "Size (L × W × H)", value: "213 × 160 × 44mm" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Keep using\n your ISDN equipment",
    highlightLast: 3,
    subhead: "Existing ISDN equipment stays in use while calls gain the cost savings of VoIP.",
    data: [
      {
        icon: "ArrowLeftRight",
        title: "Programmable NT & TE Modes",
        description: "Each BRI interface can be configured as NT or TE.",
      },
      {
        icon: "Network",
        title: "Point to Point & Multipoint",
        description: "Both connection types are available on the BRI lines.",
      },
      {
        icon: "Route",
        title: "Number Manipulation & Routing",
        description: "Flexible number manipulation and least cost routing are available.",
      },
      {
        icon: "BookUser",
        title: "SIP Registrar for IP Phones",
        description: "The gateway can act as a SIP registrar for IP phones.",
      },
      {
        icon: "Activity",
        title: "Diagnostic Tools",
        description: "A packet capture tool, system logs and trace tools support troubleshooting.",
      },
      {
        icon: "MonitorCog",
        title: "Simple Web Management",
        description: "Configuration uses a web-based interface, and HTTPS is supported.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Link ISDN lines,\n reach your IP systems",
    highlightLast: 4,
    text: "The TB200 and TB400 are compact BRI gateways with two and four ports. They connect ISDN BRI lines to VoIP systems. They also let an IP PBX reach the public ISDN network.",
    checks: [
      "Gives an ISDN PBX access to the VoIP network.",
      "Adds ISDN BRI trunking to an IP PBX.",
      "Connects a legacy PBX to an IP PBX at a branch office.",
      "Offers ISDN connectivity for a contact center.",
      "Interconnects multiple PABX systems for inter-office calls.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Diagram of a PABX linked through a Yeastar TB gateway to a SIP trunking provider",
  },
  // Model comparison, shown with the compatibility table layout
  compatData: {
    tag: "Compare",
    heading: "Sized to suit\n your ISDN line needs",
    highlightLast: 4,
    subhead: "The two models differ in BRI port count. Size, power supply and operating conditions are shared.",
    table: {
      columns: ["Specification", "TB200", "TB400"],
      rows: [
        { label: "BRI Ports", values: ["2", "4"] },
        { label: "LAN Ethernet", values: ["1 × 10/100 Mbps", "1 × 10/100 Mbps"] },
        { label: "Console Port", values: ["Yes", "Yes"] },
        { label: "Size (L × W × H)", values: ["213 × 160 × 44mm", "213 × 160 × 44mm"] },
        { label: "Power Supply", values: ["AC 100-240V (12V 2A)", "AC 100-240V (12V 2A)"] },
        { label: "Operation Range", values: ["0°C to 40°C, 32°F to 104°F", "0°C to 40°C, 32°F to 104°F"] },
      ],
    },
  },
  panelData: {
    tag: "Interfaces",
    heading: "Reset, LAN & BRI\n connections explained",
    highlightLast: 2,
    subhead:
      "The front panel carries status lights plus network and line ports. The rear panel has the power switch and inlet.",
    panels: [
      {
        title: "TB200/TB400 front panel",
        image: `${IMG}/front-panel.webp`,
        alt: "Numbered diagram of the TB400 front panel",
        width: 1500,
        height: 687,
        items: [
          { label: "Reset button", text: "Returns settings to defaults" },
          { label: "Power status", text: "On when power is present" },
          { label: "System status", text: "Blinks when running well" },
          { label: "LAN port", text: "Local network connection" },
          { label: "Console port", text: "For debugging" },
          { label: "BRI port status", text: "Shows the BRI line state" },
          { label: "BRI port", text: "ISDN BRI line connection" },
        ],
      },
      {
        title: "TB200/TB400 rear panel",
        image: `${IMG}/rear-panel.webp`,
        alt: "Numbered diagram of the rear panel",
        width: 1500,
        height: 665,
        items: [
          { label: "Power switch", text: "Starts or stops the gateway" },
          { label: "Power inlet", text: "Takes the power supply plug" },
        ],
      },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Ports, protocols\n & physical information",
    highlightLast: 3,
    subhead: "These details cover line interfaces, voice handling and physical needs.",
    panes: models.map((m) => ({
      label: m.model,
      model: m.model,
      note: `These values apply to the ${m.model}.`,
      datasheet: DATASHEET,
      columns: specColumns(m.ports),
    })),
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on TB Series",
    highlightLast: 2,
    faqData: [
      {
        question: "How many BRI ports do the models have?",
        answer: "The TB200 has 2 BRI ports and the TB400 has 4 BRI ports.",
      },
      {
        question: "Can the BRI ports work in NT or TE mode?",
        answer: "Yes. Each interface can be configured as NT or TE.",
      },
      {
        question: "Which connection types are supported?",
        answer: "Both Point to Point and Point to Multipoint connections are supported.",
      },
      {
        question: "Which BRI switch types are supported?",
        answer:
          "National ISDN Type 1 and Type 2, Nortel DMS100, AT&T 4ESS, Lucent 5ESS, EuroISDN and Q.SIG are supported.",
      },
      {
        question: "Does it let an IP PBX reach ISDN BRI trunks?",
        answer: "Yes. It adds ISDN BRI trunking to an IP PBX and also gives an ISDN PBX access to the VoIP network.",
      },
      {
        question: "Does it support fax?",
        answer: "Yes. Both T.30 fax and T.38 fax are supported.",
      },
      {
        question: "What network ports does it have?",
        answer: "It has one LAN Ethernet port rated at 10/100 BASE-T, plus a console port.",
      },
      {
        question: "Which items are included in the package?",
        answer:
          "The package includes the gateway, a power cord, a network cable, mounting ears, M3 screws and a warranty card.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Gateways for\n other phone lines",
    highlightLast: 3,
    subhead: "Other Yeastar gateways suit different line types.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "TE Series E1/T1/PRI Gateways",
        image: "/assets/images/yeastar/te-e1-t1-pri-gateway.webp",
        href: `${GATEWAYS}/te-e1-t1-pri-gateways`,
      },
      { title: "TA FXO Series Gateways", image: "/assets/images/yeastar/ta-fxo-gateway.webp", href: `${GATEWAYS}/ta-fxo-gateways` },
      { title: "TG Series 4G Gateways", image: "/assets/images/yeastar/tg-4g-gateway.webp", href: `${GATEWAYS}/tg-4g-gateways` },
      { title: "TA FXS Series Gateways", image: "/assets/images/yeastar/ta-fxs-gateway.webp", href: `${GATEWAYS}/ta-fxs-gateways` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for TB BRI Gateways",
    highlightLast: 4,
    text: "Tell us the lines or phones to connect and the phone system they join. We will match the right model and prepare a proposal.",
  },
};

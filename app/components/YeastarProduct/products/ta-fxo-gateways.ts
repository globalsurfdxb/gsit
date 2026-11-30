import type { YeastarProductData } from "../Index";
import type { SpecGroup } from "@/app/components/common/Sections/SpecGroups";
import { GATEWAYS, gatewayCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/ta-fxo-gateways";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-ta-series-datasheet.pdf" };

// Per-model values; everything else is shared across the series
const models = [
  {
    model: "TA410",
    ports: "4",
    connectors: "RJ11",
    wan: "Not supported",
    power: "12V, 1A",
    size: "200 × 137 × 25mm",
    mounting: "Desktop, Wall-mount",
    remote: "Not supported",
    rack: false,
  },
  {
    model: "TA810",
    ports: "8",
    connectors: "RJ11",
    wan: "Not supported",
    power: "12V, 1A",
    size: "200 × 137 × 25mm",
    mounting: "Desktop, Wall-mount",
    remote: "Not supported",
    rack: false,
  },
  {
    model: "TA1610",
    ports: "16",
    connectors: "RJ11 and RJ21 50-pin Telco Connectors",
    wan: "1 × 10/100Mbps",
    power: "AC 100-240V",
    size: "440 × 250 × 44mm",
    mounting: "Desktop, Rack-mount",
    remote: "Supported on V3/V4 versions",
    rack: true,
  },
];

type Model = (typeof models)[number];

const specColumns = (m: Model): SpecGroup[][] => [
  [
    {
      title: "Interfaces",
      open: true,
      rows: [
        { label: "Ports", value: `${m.ports} FXO Ports` },
        { label: "Telephony Interfaces", value: m.connectors },
        ...(m.rack ? [{ label: "RJ21 Ports", value: "1" }] : []),
        { label: "WAN", value: m.wan },
        { label: "LAN", value: "1 × 10/100Mbps" },
        { label: "Indicators", value: "Ports Status and Activity LEDs" },
      ],
    },
    {
      title: "Media Processing",
      rows: [
        { label: "Protocol", value: "SIP (RFC3261), IAX2" },
        { label: "Transport", value: "UDP, TCP, TLS, SRTP" },
        { label: "Codec", value: "G.711 (alaw/ulaw), G.722, G.726, G.729A/B, GSM, ADPCM" },
        { label: "Voice Capability", value: "ITU-T G.168 LEC Echo Cancellation, Dynamic Jitter Buffer, VAD, CNG, PLC" },
        { label: "DTMF Mode", value: "RFC2833, SIP Info, In-band" },
        { label: "Fax", value: "T.30" },
        { label: "QoS", value: "DiffServ, ToS, 802.1 P/Q VLAN tagging" },
      ],
    },
    {
      title: "Telephony Features",
      rows: [
        {
          label: "Call Handling",
          value: "Programmable AC Impedance, Hangup Detection, Answer Detection, Caller ID Detection",
        },
      ],
    },
    {
      title: "Compatibility",
      rows: [{ label: "Softswitch and IP-PBX", value: "Interoperable with a wide range of IP-PBX and softswitches" }],
    },
    // The HTML lists box contents for the desktop models only
    ...(m.rack
      ? []
      : [
          {
            title: "Package Contents",
            rows: [
              { label: `${m.model} Gateway`, value: "1" },
              { label: "RJ45 Ethernet Cable", value: "1" },
              { label: "Stand", value: "1" },
              { label: "Power Adapter", value: "1" },
              { label: "Warranty Card", value: "1" },
              { label: "Quick Installation Guide", value: "1" },
            ],
          },
        ]),
  ],
  [
    {
      title: "Physical",
      open: true,
      rows: [
        { label: "Power", value: m.power },
        { label: "Dimensions (L × W × H)", value: m.size },
        { label: "Mounting", value: m.mounting },
        { label: "Operation Temperature", value: "0°C to 40°C, 32°F to 104°F" },
        { label: "Storage Temperature", value: "-20°C to 65°C, -4°F to 149°F" },
        { label: "Humidity", value: "10-90% non-condensing" },
      ],
    },
    {
      title: "Connectivity",
      rows: [
        { label: "Signaling", value: "FXO Loop Start, FXO Kewl Start" },
        { label: "Caller ID", value: "BELL202, ETSI (V23), NTT (V23-Japan), and DTMF-based CID" },
        { label: "Disconnect Methods", value: "Busy Tone, Polarity Reversal" },
      ],
    },
    {
      title: "Security/IP Services",
      rows: [
        { label: "Firewall", value: "Built-in Firewall, IP Blacklist, Attack Alert" },
        { label: "Network", value: "DHCP, DDNS, OpenVPN, Static Route, VLAN" },
        { label: "NAT Traversal", value: "Static NAT, STUN" },
        { label: "Network Protocol", value: "FTP, TFTP, HTTP, HTTPS, SSH" },
      ],
    },
    {
      title: "Management",
      rows: [
        {
          label: "Provisioning",
          value: "Web GUI, Auto Provisioning, Backup and Restore, Firmware Upgrade by HTTP/TFTP",
        },
        { label: "Configuration", value: "Packet Capture, System Logs, API" },
        { label: "Remote Management", value: m.remote },
      ],
    },
  ],
];

// Generated from VoIP Gateways/yeastar-ta-fxo-gateways/index.html
export const taFxoGateways: YeastarProductData = {
  slug: "ta-fxo-gateways",
  seo: {
    title: "Yeastar TA FXO Gateways | GS IT",
    description:
      "Yeastar TA410, TA810 and TA1610 FXO gateways for bringing PSTN lines or PBX extension ports onto a VoIP network, with setup and support from GS IT.",
  },
  name: "Yeastar TA FXO Gateways",
  image: `${IMG}/ta410.webp`,
  heroData: {
    crumbs: [...gatewayCrumbs, { label: "TA FXO Gateways" }],
    gallery: [
      { src: `${IMG}/ta410.webp`, alt: "Yeastar TA410 desktop gateway with four red FXO ports" },
      { src: `${IMG}/ta810.webp`, alt: "Yeastar TA810 desktop gateway with eight red FXO ports" },
      { src: `${IMG}/ta1610.webp`, alt: "Yeastar TA1610 rack-mount gateway with sixteen red FXO ports" },
    ],
    tag: "FXO VoIP gateway",
    heading: "Yeastar TA FXO Gateways",
    highlightLast: 2,
    description: "This series connects existing PSTN lines to an IP phone system for local inbound and outbound calls.",
    models: {
      label: "Model",
      aria: "Choose a model",
      options: models.map((m) => ({ value: m.model, text: m.model, aria: `Yeastar ${m.model}` })),
      keys: Object.fromEntries(
        models.map((m) => [
          m.model,
          {
            "FXO ports": m.ports,
            "Telephony interfaces": m.rack ? "RJ11 & RJ21 50-pin" : "RJ11",
            WAN: m.wan,
            Mounting: m.mounting.replace("Wall", "wall").replace("Rack", "rack"),
            Power: m.power,
          },
        ]),
      ),
      gallery: Object.fromEntries(models.map((m, i) => [m.model, i])),
    },
    keys: [
      { label: "FXO ports", value: "4" },
      { label: "Telephony interfaces", value: "RJ11" },
      { label: "WAN", value: "Not supported" },
      { label: "Fax", value: "T.30" },
      { label: "Mounting", value: "Desktop, wall-mount" },
      { label: "Power", value: "12V, 1A" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Local phone lines\n working on your IP system",
    highlightLast: 4,
    subhead: "Existing analog lines stay in use while staff place and answer calls through the IP PBX.",
    data: [
      {
        icon: "SlidersHorizontal",
        title: "Programmable AC Impedance",
        description: "The line impedance can be set to suit the electrical characteristics of the local telephone network.",
      },
      {
        icon: "PhoneOff",
        title: "Answer & Hangup Detection",
        description: "Answer detection aids call records. Busy tone or polarity reversal marks a hangup.",
      },
      {
        icon: "Contact",
        title: "Caller ID Detection",
        description: "Incoming caller numbers are read in BELL202, ETSI (V23), NTT (V23-Japan) or DTMF format.",
      },
      {
        icon: "Route",
        title: "Flexible Calling Rules",
        description: "Routes send line calls to set destinations, with dial pattern, strip and prepend options.",
      },
      {
        icon: "ShieldCheck",
        title: "Built-In Firewall",
        description: "Firewall rules, attack alerts and automatic IP blocking protect the gateway.",
      },
      {
        icon: "PhoneForwarded",
        title: "Callback",
        description: "Permitted numbers can hang up and receive a return call through the gateway.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "PSTN lines linked\n to your IP extensions",
    highlightLast: 4,
    text: "The Yeastar TA FXO Gateways connect PSTN lines or PBX extension ports to a VoIP network. Calls on those lines can then reach IP extensions at the same site or at another office.",
    checks: [
      "A TA FXO gateway can pair with a TA FXS gateway at another site to share local lines.",
      "SIP and IAX2 trunks link the gateway with an IP PBX or a softswitch.",
      "Tone zone presets match ring, dial and busy tones to local standards.",
      "The TA410 and TA810 come with a stand for desk or wall mounting.",
      "Web management covers provisioning, backup and restore, logs and packet capture.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Yeastar TA810 FXO gateway seen from the port side",
  },
  // Model comparison, shown with the compatibility table layout
  compatData: {
    tag: "Compare",
    heading: "Find the model\n that fits your site",
    highlightLast: 4,
    subhead: "The models differ in line capacity, connectors, mounting and power input.",
    table: {
      columns: ["Specification", "TA410 (Desktop)", "TA810 (Desktop)", "TA1610 (Rack-mount)"],
      rows: [
        { label: "FXO Ports", values: ["4", "8", "16"] },
        { label: "Telephony Interfaces", values: ["RJ11", "RJ11", "RJ11 & RJ21 50-pin"] },
        { label: "WAN", values: ["Not supported", "Not supported", "1 × 10/100Mbps"] },
        { label: "LAN", values: ["1 × 10/100Mbps", "1 × 10/100Mbps", "1 × 10/100Mbps"] },
        { label: "Remote Management", values: ["Not supported", "Not supported", "V3/V4 versions"] },
        { label: "Power", values: ["12V, 1A", "12V, 1A", "AC 100-240V"] },
        { label: "Dimensions (L × W × H)", values: ["200 × 137 × 25mm", "200 × 137 × 25mm", "440 × 250 × 44mm"] },
        { label: "Mounting", values: ["Desktop, wall-mount", "Desktop, wall-mount", "Desktop, rack-mount"] },
      ],
    },
  },
  specsData: {
    tag: "Specifications",
    heading: "Line, power &\n network data",
    highlightLast: 2,
    subhead: "Electrical, network and environmental details are grouped by topic for each model.",
    panes: models.map((m) => ({
      label: m.model,
      model: m.model,
      sub: `${m.ports} FXO`,
      note: `These values apply to the ${m.model}.`,
      datasheet: DATASHEET,
      columns: specColumns(m),
    })),
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions on\n TA FXO Gateways",
    highlightLast: 3,
    faqData: [
      {
        question: "How many phone lines can each model connect?",
        answer: "The TA410 connects 4 analog lines, the TA810 connects 8 and the TA1610 connects 16.",
      },
      {
        question: "Can a TA FXO gateway connect to a PBX extension port?",
        answer: "Yes. The FXO ports can connect to PSTN lines or to extension ports on an existing PBX.",
      },
      {
        question: "Does the gateway detect when the far end hangs up?",
        answer: "Yes. Disconnect is detected through busy tone or polarity reversal.",
      },
      {
        question: "Can the gateway read caller ID from the line?",
        answer: "Yes. It detects BELL202, ETSI (V23), NTT (V23-Japan) and DTMF-based caller ID.",
      },
      {
        question: "Which model can be rack mounted?",
        answer: "The TA1610 supports desktop or rack mounting. The TA410 and TA810 suit a desk or a wall.",
      },
      {
        question: "Do the smaller models have a WAN port?",
        answer: "The TA410 and TA810 use a single 10/100Mbps LAN port. The TA1610 adds a 10/100Mbps WAN port.",
      },
      {
        question: "What comes with the TA410 and TA810?",
        answer:
          "Each box holds the gateway, a power adapter, a stand, an RJ45 Ethernet cable, a quick installation guide and the warranty card.",
      },
      {
        question: "Can it work with a TA FXS gateway at another site?",
        answer:
          "Yes. An FXO gateway at one site can connect to an FXS gateway at another, so phones there can use the first site's local lines.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Gateways for\n other line types",
    highlightLast: 3,
    subhead: "These gateways cover digital lines, mobile networks and analog phones.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "TA FXS Gateways", image: "/assets/images/yeastar/ta-fxs-gateway.webp", href: `${GATEWAYS}/ta-fxs-gateways` },
      { title: "TB BRI Gateways", image: "/assets/images/yeastar/tb-bri-gateway.webp", href: `${GATEWAYS}/tb-bri-gateways` },
      {
        title: "TE E1/T1/PRI Gateways",
        image: "/assets/images/yeastar/te-e1-t1-pri-gateway.webp",
        href: `${GATEWAYS}/te-e1-t1-pri-gateways`,
      },
      { title: "TG 4G Gateways", image: "/assets/images/yeastar/tg-4g-gateway.webp", href: `${GATEWAYS}/tg-4g-gateways` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for TA FXO Gateways",
    highlightLast: 4,
    text: "Tell us the lines or phones to connect and the phone system they join. We will match the right model and prepare a proposal.",
  },
};

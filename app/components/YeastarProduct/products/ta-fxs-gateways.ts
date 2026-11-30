import type { YeastarProductData } from "../Index";
import type { SpecGroup } from "@/app/components/common/Sections/SpecGroups";
import { STORE, GATEWAYS, gatewayCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/ta-fxs-gateways";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-ta-series-datasheet.pdf" };

// Desktop and rack-mount models share most values
const desktop = {
  connectors: "RJ11",
  rj21: "Not supported",
  wan: "Not supported",
  mgmt: "RADIUS, TR-069",
  remote: "Not supported",
  power: "12V, 1A",
  size: "200 × 137 × 25mm",
  mounting: "Desktop, Wall-mount",
  form: "Desktop",
};
const rack = {
  connectors: "RJ11 and RJ21 50-pin Telco Connectors",
  wan: "1 × 10/100Mbps",
  mgmt: "SNMP, RADIUS, TR-069",
  remote: "Supported on V3/V4 versions",
  power: "AC 100-240V (12V 5A)",
  size: "440 × 250 × 44mm",
  mounting: "Desktop, Rack-mount",
  form: "Rack-mount",
};

const models = [
  { model: "TA400", ports: "4", ...desktop },
  { model: "TA800", ports: "8", ...desktop },
  { model: "TA1600", ports: "16", ...rack, rj21: "1" },
  { model: "TA2400", ports: "24", ...rack, rj21: "1" },
  { model: "TA3200", ports: "32", ...rack, rj21: "2" },
];

type Model = (typeof models)[number];
const isRack = (m: Model) => m.form === "Rack-mount";
const shortConnectors = (m: Model) => (isRack(m) ? "RJ11 & RJ21 50-pin" : "RJ11");
const lower = (s: string) => s.replace("Wall", "wall").replace("Rack", "rack");

const specColumns = (m: Model): SpecGroup[][] => [
  [
    {
      title: "Interfaces",
      open: true,
      rows: [
        { label: "Ports", value: `${m.ports} FXS Ports` },
        { label: "Telephony Interfaces", value: m.connectors },
        ...(isRack(m) ? [{ label: "RJ21 Ports", value: m.rj21 }] : []),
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
        { label: "Fax", value: "T.38 and Pass-through" },
        { label: "QoS", value: "DiffServ, ToS, 802.1 P/Q VLAN tagging" },
      ],
    },
    {
      title: "Telephony Features",
      rows: [
        {
          label: "Call Handling",
          value:
            "3-way Conference, Attended and Blind Transfer, Call Forward, Caller ID Display, Call Waiting, CDR, Direct Caller ID Calling, Distinctive Ringtone, Do Not Disturb, Flexible Dialing Plan, Hunting Groups, Hotline, MWI, Speed Dial",
        },
      ],
    },
    {
      title: "Compatibility",
      rows: [{ label: "Softswitch and IP-PBX", value: "Interoperable with a wide range of IP-PBX and softswitches" }],
    },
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
        { label: "Signaling", value: "FXS Loop Start, FXS Kewl Start" },
        { label: "Caller ID", value: "BELL202, ETSI (V23), NTT (V23-Japan), and DTMF-based CID" },
        { label: "Disconnect Methods", value: "Busy Tone, Polarity Reversal" },
        { label: "Short & Long Haul", value: "3REN, up to 1.5km on 24 AWG wire" },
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
        { label: "Protocol", value: m.mgmt },
        {
          label: "Provisioning",
          value: "Web GUI, Auto Provisioning, Backup and Restore, Firmware Upgrade by HTTP/TFTP",
        },
        { label: "Configuration", value: "Packet Capture, System Logs, Voice Menu for FXS Gateways Basic Configuration, API" },
        { label: "Remote Management", value: m.remote },
      ],
    },
  ],
];

// Generated from VoIP Gateways/yeastar-ta-fxs-gateways/index.html
export const taFxsGateways: YeastarProductData = {
  slug: "ta-fxs-gateways",
  seo: {
    title: "Yeastar TA FXS Gateways | GS IT",
    description:
      "Yeastar TA400, TA800, TA1600, TA2400 and TA3200 FXS gateways that connect analog phones and fax machines to SIP and IAX2 phone systems. GS IT supplies, installs and supports the range.",
  },
  name: "Yeastar TA FXS Gateways",
  image: `${IMG}/ta400.webp`,
  heroData: {
    crumbs: [...gatewayCrumbs, { label: "TA FXS Gateways" }],
    gallery: [
      { src: `${IMG}/ta400.webp`, alt: "Yeastar TA400 desktop gateway showing its four FXS ports" },
      { src: `${IMG}/ta800.webp`, alt: "Yeastar TA800 desktop gateway with eight FXS ports in view" },
      { src: `${IMG}/ta1600.webp`, alt: "Yeastar TA1600 rack-mount gateway with two FXS port blocks" },
      { src: `${IMG}/ta2400.webp`, alt: "Yeastar TA2400 rack-mount gateway with three FXS port blocks" },
      { src: `${IMG}/ta3200.webp`, alt: "Yeastar TA3200 rack-mount gateway with four FXS port blocks" },
    ],
    tag: "Analog VoIP gateway",
    heading: "Yeastar TA FXS Gateways",
    highlightLast: 2,
    description:
      "This gateway series keeps existing analog handsets and fax machines working on a SIP or IAX2 phone system.",
    models: {
      label: "Model",
      aria: "Choose a model",
      options: models.map((m) => ({ value: m.model, text: m.model, aria: `Yeastar ${m.model}` })),
      keys: Object.fromEntries(
        models.map((m) => [
          m.model,
          {
            "FXS ports": m.ports,
            "Telephony interfaces": shortConnectors(m),
            WAN: m.wan,
            Mounting: lower(m.mounting),
            Power: m.power,
            "Dimensions (L × W × H)": m.size,
          },
        ]),
      ),
      gallery: Object.fromEntries(models.map((m, i) => [m.model, i])),
    },
    keys: [
      { label: "FXS ports", value: "4" },
      { label: "Telephony interfaces", value: "RJ11" },
      { label: "WAN", value: "Not supported" },
      { label: "Mounting", value: "Desktop, wall-mount" },
      { label: "Power", value: "12V, 1A" },
      { label: "Dimensions (L × W × H)", value: "200 × 137 × 25mm" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Familiar handsets\n on a modern phone system",
    highlightLast: 4,
    subhead: "Staff keep the phones and fax machines they already use while calls move onto the IP network.",
    data: [
      {
        icon: "Cable",
        title: "Long Line Support",
        description: "The FXS ports drive a 3REN load and reach analog phones up to 1.5km away on 24 AWG wire.",
      },
      {
        icon: "Printer",
        title: "T.38 & Pass-Through Fax",
        description: "Fax machines plug straight into the ports and send over IP using T.38 or pass-through mode.",
      },
      {
        icon: "Users",
        title: "Hunting Groups",
        description: "A hunting group lets one incoming call reach several analog phones on different ports.",
      },
      {
        icon: "Lightbulb",
        title: "Message Waiting Lamps",
        description: "Voicemail lamps on analog phones can light through FSK, neon or polarity reversal signalling.",
      },
      {
        icon: "AudioWaveform",
        title: "Line Echo Cancellation",
        description: "G.168 echo cancellation handles echo delays of 8, 16, 32, 64 or 128 ms on analog lines.",
      },
      {
        icon: "Menu",
        title: "Voice Menu Setup",
        description: "A spoken menu on a connected handset handles basic network setup.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Analog extensions\n for SIP & IAX2 systems",
    highlightLast: 4,
    text: "The Yeastar TA FXS Gateways let analog phones and fax machines work as extensions of an IP PBX or softswitch. The range includes compact desktop units and wider rack-mount models.",
    checks: [
      "SIP (RFC3261) and IAX2 support helps the gateways work with many IP PBX systems and softswitches.",
      "UDP, TCP, TLS and SRTP transport options help protect signalling and voice traffic.",
      "Caller ID works with BELL202, ETSI (V23), NTT (V23-Japan) and DTMF-based formats.",
      "Auto provisioning, backup and restore, and HTTP or TFTP firmware upgrades simplify upkeep.",
      "A built-in firewall, IP blacklist and attack alerts add network protection.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Angled front view of a Yeastar TA2400 FXS gateway",
  },
  // Model comparison, shown with the compatibility table layout
  compatData: {
    tag: "Compare",
    heading: "Desktop or\n rack-mount units",
    highlightLast: 2,
    subhead: "Port count, mounting style and power input are the main differences between the models.",
    table: {
      columns: ["Specification", ...models.map((m) => `${m.model} (${m.form})`)],
      rows: [
        { label: "FXS Ports", values: models.map((m) => m.ports) },
        { label: "Telephony Interfaces", values: models.map(shortConnectors) },
        { label: "RJ21 Ports", values: models.map((m) => m.rj21) },
        { label: "WAN", values: models.map((m) => m.wan) },
        { label: "LAN", values: models.map(() => "1 × 10/100Mbps") },
        { label: "Management Protocol", values: models.map((m) => m.mgmt) },
        { label: "Remote Management", values: models.map((m) => (isRack(m) ? "V3/V4 versions" : m.remote)) },
        { label: "Power", values: models.map((m) => m.power) },
        { label: "Dimensions (L × W × H)", values: models.map((m) => m.size) },
        { label: "Mounting", values: models.map((m) => lower(m.mounting)) },
      ],
    },
  },
  specsData: {
    tag: "Specifications",
    heading: "Model details\n for line & network planning",
    highlightLast: 4,
    subhead: "These details help match each model to the analog lines and mounting space on site.",
    panes: models.map((m) => ({
      label: m.model,
      model: m.model,
      sub: `${m.ports} FXS`,
      note: `These values apply to the ${m.model}.`,
      datasheet: DATASHEET,
      columns: specColumns(m),
    })),
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions on\n TA FXS Gateways",
    highlightLast: 3,
    faqData: [
      {
        question: "Which TA FXS model suits my number of phones?",
        answer: "The TA400 and TA800 have 4 and 8 FXS ports. The TA1600, TA2400 and TA3200 have 16, 24 and 32 ports.",
      },
      {
        question: "Can fax machines connect to these gateways?",
        answer: "Yes. Fax is supported through T.38 and pass-through modes.",
      },
      {
        question: "How far can an analog phone be from the gateway?",
        answer: "The FXS ports support lines of up to 1.5km on 24 AWG wire, with a 3REN load.",
      },
      {
        question: "Which models fit in a rack?",
        answer: "The TA1600, TA2400 and TA3200 support rack mounting. The TA400 and TA800 are desktop or wall-mount units.",
      },
      {
        question: "Do the larger models use RJ21 connectors?",
        answer: "Yes. The TA1600 and TA2400 have one RJ21 50-pin Telco connector, and the TA3200 has two.",
      },
      {
        question: "Can the gateways be managed remotely?",
        answer:
          "All models support TR-069. Remote Management is available on V3/V4 versions of the TA1600, TA2400 and TA3200.",
      },
      {
        question: "Which call features work on connected analog phones?",
        answer:
          "Supported features include three-way conference, call transfer, call waiting, call forward, do not disturb and speed dial.",
      },
      {
        question: "Does the gateway work with a Yeastar phone system?",
        answer:
          "Yes. Auto provisioning with Yeastar IP-PBX systems is supported, which saves setup time when several gateways are deployed.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Consider these\n Yeastar options",
    highlightLast: 2,
    subhead: "These Yeastar products handle phone lines, mobile calls and call control.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "TA FXO Gateways", image: "/assets/images/yeastar/ta-fxo-gateway.webp", href: `${GATEWAYS}/ta-fxo-gateways` },
      { title: "TG 4G Gateways", image: "/assets/images/yeastar/tg-4g-gateway.webp", href: `${GATEWAYS}/tg-4g-gateways` },
      { title: "TB BRI Gateways", image: "/assets/images/yeastar/tb-bri-gateway.webp", href: `${GATEWAYS}/tb-bri-gateways` },
      { title: "P550", image: "/assets/images/yeastar/p550.webp", href: `${STORE}/p550` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for TA FXS Gateways",
    highlightLast: 4,
    text: "Tell us the lines or phones to connect and the phone system they join. We will match the right model and prepare a proposal.",
  },
};

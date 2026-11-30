import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/s20";

// Generated from S Series/yeastar-s20/index.html
export const s20: YeastarProductData = {
  slug: "s20",
  seo: {
    title: "Yeastar S20 | GS IT",
    description:
      "Yeastar S20 IP PBX for 20 users and 10 concurrent calls, with two module slots for analog, BRI and cellular lines. Supplied and installed by GS IT.",
  },
  name: "Yeastar S20",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "S20" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "Front view of the Yeastar S20 IP PBX" },
      { src: `${IMG}/angled.webp`, alt: "Angled view of the Yeastar S20 IP PBX" },
      { src: `${IMG}/rear.webp`, alt: "Rear view of the Yeastar S20 IP PBX" },
    ],
    tag: "IP PBX system",
    heading: "Yeastar S20",
    highlightLast: 3,
    description:
      "A compact desktop IP PBX with two module slots for analog phones, PSTN or BRI lines and a cellular trunk.",
    keys: [
      { label: "Users", value: "20" },
      { label: "Concurrent calls", value: "10" },
      { label: "Max FXS ports", value: "4" },
      { label: "Max FXO/BRI ports", value: "4" },
      { label: "Max 3G/4G ports", value: "1" },
      { label: "VoIP trunks", value: "20" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Complete calling\n for small office teams",
    highlightLast: 4,
    subhead:
      "The S20 runs a full set of PBX features with no extra licence fees. Two module slots add analog or mobile lines when needed.",
    data: [
      {
        icon: "LayoutGrid",
        title: "Two Module Slots",
        description: "S2, O2, B2, SO or 4G LTE modules can be fitted, two at a time.",
      },
      {
        icon: "MonitorSmartphone",
        title: "Linkus UC Clients",
        description: "Desktop and mobile Linkus apps let staff take office calls when away from the desk.",
      },
      {
        icon: "Link",
        title: "Auto Provisioning",
        description: "Supported IP phones from many brands pick up their settings from the PBX automatically.",
      },
      {
        icon: "Network",
        title: "Remote Management",
        description: "Yeastar Remote Management sends alerts and allows monitoring and configuration from any location.",
      },
      {
        icon: "Headset",
        title: "Built-in Recording",
        description: "Calls can be recorded to a TF card without buying an extra licence.",
      },
      {
        icon: "ShieldCheck",
        title: "Encrypted Calling",
        description: "TLS and SRTP encryption and a built-in firewall protect calls and the system.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "A small unit for\n phones, lines & apps",
    highlightLast: 4,
    text: "The S20 is the most compact model in the Yeastar S-Series, sized for 20 users and 10 simultaneous calls. It can stand on a desk or be wall-mounted, and its four RJ11 ports take analog phones or lines through modules.",
    checks: [
      "Two 10/100 Mbps ports run in Single, Bridge or Dual mode.",
      "A TF card slot on the rear stores call recordings.",
      "Front LEDs change colour to show the type and state of each RJ11 port.",
      "The box includes a 12V power adapter and two telephony line cables.",
      "Hot Standby and T.38 fax are both supported.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Smiling man working on a laptop at his desk",
  },
  panelData: {
    tag: "Interfaces",
    heading: "Indicators in front,\n all ports on the rear",
    highlightLast: 5,
    subhead:
      "The front panel shows power, system, network and port status. Phone ports, network ports and the TF slot are located at the back.",
    panels: [
      {
        title: "Front panel",
        image: `${IMG}/front-panel.webp`,
        alt: "Labelled diagram of the Yeastar S20 front panel",
        width: 560,
        height: 188,
        plain: true,
        items: [
          { label: "Power indicator", text: "On when the unit has power" },
          { label: "System status", text: "Blinks while running normally" },
          { label: "WAN & LAN status", text: "Lit when linked, blinks on traffic" },
          { label: "RJ11 port status", text: "Colour shows the port type" },
        ],
      },
      {
        title: "Rear panel",
        image: `${IMG}/rear-panel.webp`,
        alt: "Labelled diagram of the Yeastar S20 rear panel",
        width: 660,
        height: 198,
        plain: true,
        items: [
          { label: "RJ11 port", text: "Analog phones, PSTN or BRI lines" },
          { label: "WAN & LAN", text: "Two 10/100 Mbps Ethernet ports" },
          { label: "TF slot", text: "Card for call recordings" },
          { label: "Antenna socket", text: "For the cellular module antenna" },
          { label: "Reset", text: "Hold 10s to reset the unit" },
          { label: "Power", text: "12V DC adapter input" },
        ],
      },
    ],
  },
  plansData: {
    tag: "App Center",
    heading: "No licence fees for\n everyday PBX features",
    highlightLast: 3,
    subhead: "Call handling features come built in. The App Center adds integrations, and a few apps need a paid licence.",
    plans: [
      {
        tag: "Included",
        title: "Built-in Features",
        sub: "Ready to use on the S20.",
        highlight: true,
        items: ["IVR & call routing", "Call recording", "Ring groups & queues", "Conferencing", "Voicemail & fax to email", "Paging & intercom"],
      },
      {
        tag: "App Center",
        title: "Free Add-on Apps",
        sub: "Installed from the App Center:",
        items: [
          "Linkus UC Clients",
          "Auto Provisioning",
          "LDAP Server",
          "Conference Panel",
          "VPN Server",
          "Zoho, QueueMetrics & MIKO CTI (V2)",
        ],
      },
      {
        tag: "Extra licence",
        title: "Licensed Apps",
        sub: "Bought separately:",
        items: ["Billing App", "Hotel App", "Linkus Cloud Service"],
      },
    ],
    note: {
      label: "Hardware versions:",
      text: "On V4 units, the Zoho Integration, QueueMetrics Integration and MIKO CTI apps are not supported, and there is no 4G data port.",
    },
  },
  specsData: {
    tag: "Specifications",
    heading: "Ratings, ports\n & physical size",
    highlightLast: 3,
    subhead: "Compare these values with the space and power available.",
    columns: [
      [
        {
          title: "Capacity",
          open: true,
          rows: [
            { label: "Users", value: "20" },
            { label: "Max Concurrent Calls", value: "10" },
            { label: "VoIP Trunks", value: "20" },
            { label: "Hardware Version", value: "V2, V4" },
          ],
        },
        {
          title: "Telephony Ports",
          rows: [
            { label: "Max FXS Ports", value: "4" },
            { label: "Max FXO/BRI Ports", value: "4" },
            { label: "Max 3G/4G Ports", value: "1" },
            { label: "Max 4G Port (Data)", value: "1 (V2), 0 (V4)" },
            { label: "Max E1/T1/J1 Ports", value: "Not supported" },
            { label: "Module Slots", value: "2" },
          ],
        },
        {
          title: "Protocols & Features",
          rows: [
            { label: "Protocol", value: "SIP (RFC3261), IAX2" },
            { label: "Transport Protocol", value: "UDP, TCP, TLS, SRTP" },
            {
              label: "Codec",
              value: "G711 (alaw/ulaw), G722, G726, G729A, GSM, Speex, ADPCM, iLBC, H263, H263P, H264, MPEG4",
            },
            { label: "DTMF", value: "In-band, RFC4733, RFC2833, SIP INFO" },
            { label: "Voicemail", value: "5000 min (expandable)" },
            { label: "T.38 Fax", value: "Yes" },
            { label: "Hot Standby", value: "Yes" },
            { label: "Firewall", value: "Yes" },
          ],
        },
      ],
      [
        {
          title: "Power & Physical",
          open: true,
          rows: [
            { label: "Power", value: "DC 12V 1A" },
            { label: "Size (L × W × H)", value: "16 × 16 × 3cm" },
            { label: "Weight", value: "0.3kg" },
            { label: "Mounting", value: "Desktop & Wall-mount" },
          ],
        },
        {
          title: "Interfaces & Storage",
          rows: [
            { label: "Ethernet Interfaces", value: "2 × 10/100 Mbps" },
            { label: "External Storage", value: "TF Card" },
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
        {
          title: "Package Contents",
          rows: [
            { label: "S20 PBX", value: "1" },
            { label: "Power Adapter", value: "1" },
            { label: "Ethernet Cable", value: "1" },
            { label: "Telephony Line", value: "2" },
            { label: "Rubber Feet", value: "4" },
            { label: "Warranty Card", value: "1" },
            { label: "Quick Installation Guide", value: "1" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on S20",
    highlightLast: 2,
    faqData: [
      {
        question: "How many users can the S20 handle?",
        answer: "It supports 20 users with up to 10 calls running at once, plus 20 VoIP trunks.",
      },
      {
        question: "Which modules can be installed?",
        answer: "Any two of the S2, O2, B2, SO and 4G LTE modules fit in its two slots.",
      },
      {
        question: "Does it support a 4G data connection?",
        answer: "V2 hardware offers one 4G data port. On V4 hardware this is not available.",
      },
      {
        question: "Where are call recordings stored?",
        answer: "Recordings save to a TF card inserted in the rear slot.",
      },
      {
        question: "Is there a licence fee for core features?",
        answer: "No. IVR, call routing, conferencing and recording work without extra licensing.",
      },
      {
        question: "Can it be mounted on a wall?",
        answer: "Yes. The S20 supports desktop and wall mounting.",
      },
      {
        question: "Which network modes do the Ethernet ports offer?",
        answer: "Single, Bridge and Dual modes are available, with Single as the default.",
      },
      {
        question: "Is a power adapter included?",
        answer: "A 12V DC power adapter comes with the unit, as does an Ethernet cable.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Pair or compare\n within the S-Series",
    highlightLast: 3,
    subhead: "Look at larger S-Series models or modules that add lines to the S20.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "S50", image: "/assets/images/yeastar/s50.webp", href: `${STORE}/s50` },
      { title: "S412", image: "/assets/images/yeastar/s412.webp", href: `${STORE}/s412` },
      { title: "S2 Module", image: "/assets/images/yeastar/s2-module.webp", href: `${STORE}/s2-module` },
      { title: "O2 Module", image: "/assets/images/yeastar/o2-module.webp", href: `${STORE}/o2-module` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the Yeastar S20",
    highlightLast: 3,
    text: "Share your user count, sites and current phone lines. Our team will recommend the right setup and prepare a proposal for your approval.",
  },
};

import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/s412";

// Generated from S Series/yeastar-s412/index.html
export const s412: YeastarProductData = {
  slug: "s412",
  seo: {
    title: "Yeastar S412 | GS IT",
    description:
      "Yeastar S412 hybrid IP PBX with 8 built-in FXS ports, up to 12 analog extensions and 20 users. Supplied and installed by GS IT.",
  },
  name: "Yeastar S412",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "S412" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "Front view of the Yeastar S412 IP PBX" },
      { src: `${IMG}/angled.webp`, alt: "Angled view of the Yeastar S412 IP PBX" },
      { src: `${IMG}/rear.webp`, alt: "Rear view of the Yeastar S412 IP PBX" },
    ],
    tag: "IP PBX system",
    heading: "Yeastar S412",
    highlightLast: 3,
    description:
      "A desktop hybrid PBX with eight built-in analog extension ports for offices that still rely on analog handsets.",
    keys: [
      { label: "Users", value: "20" },
      { label: "Concurrent calls", value: "8" },
      { label: "Max FXS ports", value: "12" },
      { label: "Max FXO/BRI ports", value: "4" },
      { label: "Max 3G/4G ports", value: "1" },
      { label: "VoIP trunks", value: "4" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Analog & IP phones\n for hybrid small offices",
    highlightLast: 4,
    subhead:
      "The S412 keeps existing analog handsets working next to IP phones and Linkus apps. Modules add lines without replacing the unit.",
    data: [
      {
        icon: "Phone",
        title: "Eight Built-in FXS Ports",
        description: "Analog phones connect straight to eight fixed FXS ports on the rear.",
      },
      {
        icon: "LayoutGrid",
        title: "Four Module Slots",
        description: "Slots 1 and 2 take S2 modules. Slot 3 takes an O2, B2 or 4G LTE module, and slot 4 an O2 or B2.",
      },
      {
        icon: "Signal",
        title: "SIP Over 4G LTE",
        description: "4G LTE support suits temporary or mobile sites without a fixed line.",
      },
      {
        icon: "Network",
        title: "Multisite Interconnect",
        description: "Branch offices can be linked so staff dial each other by extension.",
      },
      {
        icon: "Link",
        title: "CRM Integrations",
        description: "Zoho, Salesforce, HubSpot and Odoo are among the CRMs the PBX integrates with.",
      },
      {
        icon: "Hotel",
        title: "Hotel Features",
        description: "The licensed Hotel App and hotel PMS integration suit small guesthouses and hotels.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "One box for analog\n handsets and IP calling",
    highlightLast: 4,
    text: "The S412 handles 20 users in total, made up of as many as 12 analog extensions and 8 VoIP users, in a desktop or wall-mount chassis. Modules add PSTN, BRI and cellular lines.",
    checks: [
      "Eight FXS ports are fixed on board, and S2 modules add four more.",
      "Four line ports connect PSTN or ISDN BRI lines through modules.",
      "A TF card slot keeps automatic call recordings.",
      "Front LEDs separate FXS status from line status at a glance.",
      "Included in the box are a power adapter and four rubber feet.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Graphic linking analog, VoIP, cellular and desk phone connections",
  },
  panelData: {
    tag: "Interfaces",
    heading: "Status at a glance,\n phone & line ports at rear",
    highlightLast: 5,
    subhead:
      "Front LEDs split FXS activity from line status. All phone, line and network ports connect at the rear of the unit.",
    panels: [
      {
        title: "Front panel",
        image: `${IMG}/front-panel.webp`,
        alt: "Labelled diagram of the Yeastar S412 front panel",
        width: 711,
        height: 223,
        plain: true,
        items: [
          { label: "Power & system", text: "Power on and normal running" },
          { label: "WAN & LAN status", text: "Steady when linked" },
          { label: "FXS status", text: "Green shows idle or busy" },
          { label: "Line status", text: "Red or orange line state" },
        ],
      },
      {
        title: "Rear panel",
        image: `${IMG}/rear-panel.webp`,
        alt: "Labelled diagram of the Yeastar S412 rear panel",
        width: 726,
        height: 250,
        plain: true,
        items: [
          { label: "Line port", text: "PSTN or BRI lines via modules" },
          { label: "FXS port", text: "Analog extension ports" },
          { label: "WAN port", text: "10/100 Mbps uplink" },
          { label: "LAN port", text: "10/100 Mbps local link" },
          { label: "TF slot", text: "Stores call recordings" },
          { label: "Reset", text: "Hold 10s for defaults" },
          { label: "Power inlet", text: "12V DC adapter input" },
        ],
      },
    ],
  },
  plansData: {
    tag: "App Center",
    heading: "Free core calling,\n paid apps when needed",
    highlightLast: 4,
    subhead:
      "Everyday PBX functions carry no licence cost on the S412. Billing, hotel and cloud Linkus services are licensed separately.",
    plans: [
      {
        tag: "Included",
        title: "Built-in Features",
        sub: "Part of the S412 from setup.",
        highlight: true,
        items: ["IVR & call routing", "Call recording", "Ring groups & queues", "Conferencing", "Voicemail & fax to email", "Paging & intercom"],
      },
      {
        tag: "App Center",
        title: "Free Add-on Apps",
        sub: "Available at no added cost:",
        items: [
          "Linkus UC Clients",
          "Auto Provisioning",
          "LDAP Server",
          "Conference Panel",
          "VPN Server",
          "Zoho & QueueMetrics integration",
        ],
      },
      {
        tag: "Extra licence",
        title: "Licensed Apps",
        sub: "Licensed per app:",
        items: ["Billing App", "Hotel App", "Linkus Cloud Service"],
      },
    ],
    note: {
      label: "Integrations:",
      text: "Call center tools such as QueueMetrics and Asternic, and hotel PMS systems, also connect to the S412.",
    },
  },
  specsData: {
    tag: "Specifications",
    heading: "Port counts, power\n & unit dimensions",
    highlightLast: 3,
    subhead: "Use this data to plan desk or wall placement, power and cabling.",
    columns: [
      [
        {
          title: "Capacity",
          open: true,
          rows: [
            { label: "Users", value: "20" },
            { label: "VoIP Users", value: "8" },
            { label: "Max Concurrent Calls", value: "8" },
            { label: "VoIP Trunks", value: "4" },
          ],
        },
        {
          title: "Telephony Ports",
          rows: [
            { label: "Max FXS Ports", value: "12" },
            { label: "Max FXO/BRI Ports", value: "4" },
            { label: "Max 3G/4G Ports", value: "1" },
            { label: "Max 4G Port (Data)", value: "1" },
            { label: "Max E1/T1/J1 Ports", value: "Not supported" },
            { label: "Module Slots", value: "4" },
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
            { label: "Power", value: "DC 12V 3.33A" },
            { label: "Size (L × W × H)", value: "29 × 18 × 3.3cm" },
            { label: "Weight", value: "0.68kg" },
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
            { label: "S412 PBX", value: "1" },
            { label: "Power Adapter", value: "1" },
            { label: "Ethernet Cable", value: "1" },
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
    heading: "Common questions\n on S412",
    highlightLast: 2,
    faqData: [
      {
        question: "How many people can use the S412?",
        answer: "The S412 supports 20 users and 8 concurrent calls, with 8 VoIP users.",
      },
      {
        question: "How many analog phones can connect?",
        answer: "Eight phones connect to the fixed FXS ports. Two S2 modules raise this to 12.",
      },
      {
        question: "Which slot takes a 4G module?",
        answer: "Only slot 3 accepts a 4G LTE module. Slot 4 takes an O2 or B2 module.",
      },
      {
        question: "How many VoIP trunks are supported?",
        answer: "Up to 4 VoIP trunks can be set up.",
      },
      {
        question: "Can it connect to my CRM?",
        answer: "Integrations cover Zoho CRM, Salesforce, HubSpot, Bitrix24, Odoo and Google Contacts.",
      },
      {
        question: "Where are recordings kept?",
        answer: "A TF card in the rear slot holds automatic call recordings.",
      },
      {
        question: "Is the S412 rack-mountable?",
        answer: "No. It is designed for desktop or wall mounting.",
      },
      {
        question: "Does it support fax?",
        answer: "Yes. T.38 fax and fax to email are both supported.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "More options in\n the S-Series range",
    highlightLast: 3,
    subhead: "Compare the S20 and S50, or add modules for more extensions and lines.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "S20", image: "/assets/images/yeastar/s20.webp", href: `${STORE}/s20` },
      { title: "S50", image: "/assets/images/yeastar/s50.webp", href: `${STORE}/s50` },
      { title: "S2 Module", image: "/assets/images/yeastar/s2-module.webp", href: `${STORE}/s2-module` },
      { title: "4G LTE Module", image: "/assets/images/yeastar/4g-lte-module.webp", href: `${STORE}/4g-lte-module` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the Yeastar S412",
    highlightLast: 3,
    text: "Share your user count, sites and current phone lines. Our team will recommend the right setup and prepare a proposal for your approval.",
  },
};

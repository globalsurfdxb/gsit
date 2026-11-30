import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/s50";

// Generated from S Series/yeastar-s50/index.html
export const s50: YeastarProductData = {
  slug: "s50",
  seo: {
    title: "Yeastar S50 | GS IT",
    description:
      "Yeastar S50 IP PBX for 50 users and 25 concurrent calls, with four module slots and Gigabit Ethernet. Supplied and installed by GS IT.",
  },
  name: "Yeastar S50",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "S50" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "Front view of the Yeastar S50 IP PBX" },
      { src: `${IMG}/angled.webp`, alt: "Angled view of the Yeastar S50 IP PBX" },
      { src: `${IMG}/rear.webp`, alt: "Rear view of the Yeastar S50 IP PBX" },
    ],
    tag: "IP PBX system",
    heading: "Yeastar S50",
    highlightLast: 3,
    description: "A rack-mountable S-Series PBX with four internal module slots and Gigabit Ethernet ports.",
    keys: [
      { label: "Users", value: "50" },
      { label: "Concurrent calls", value: "25" },
      { label: "Max FXS ports", value: "8" },
      { label: "Max FXO/BRI ports", value: "8" },
      { label: "Max 3G/4G ports", value: "4" },
      { label: "VoIP trunks", value: "50" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Reliable telephony for\n growing small businesses",
    highlightLast: 3,
    subhead:
      "Four module slots let the S50 mix analog extensions, phone lines and mobile trunks. Gigabit ports keep network traffic moving.",
    data: [
      {
        icon: "LayoutGrid",
        title: "Four Module Slots",
        description: "Up to four S2, O2, B2, SO or 4G LTE modules fit inside the unit.",
      },
      {
        icon: "Link",
        title: "Gigabit Networking",
        description: "Both Ethernet ports run at 10/100/1000 Mbps, with three network modes to choose from.",
      },
      {
        icon: "BookUser",
        title: "Company Contacts",
        description: "A shared directory holds up to 2,000 company contacts for all users.",
      },
      {
        icon: "CodeXml",
        title: "Open APIs",
        description: "Built-in APIs let developers connect the PBX to other web applications.",
      },
      {
        icon: "HardDrive",
        title: "SD Card Recording",
        description: "Automatic recordings are written to an SD card in the front slot.",
      },
      {
        icon: "Server",
        title: "Rack or Desktop Setup",
        description: "Rack mounting kits and rubber feet are included for either installation.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Mid-range capacity\n in a rack-ready chassis",
    highlightLast: 4,
    text: "The S50 is the top-capacity S-Series unit from Yeastar, supporting 50 users with 25 concurrent calls. Modules and SIP trunks connect it to analog, ISDN BRI, mobile and VoIP networks.",
    checks: [
      "Front LEDs report the state of each of the eight RJ11 ports.",
      "An AC power inlet with a power switch is on the rear panel.",
      "Four antenna sockets serve 4G LTE modules.",
      "Grounding hardware is packed for a permanent earth connection.",
      "Voicemail capacity is 5,000 minutes and can be expanded.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Woman smiling during a phone call with an incoming call card",
  },
  panelData: {
    tag: "Interfaces",
    heading: "Front-facing ports,\n rear power & antennas",
    highlightLast: 4,
    subhead:
      "Network, storage and telephony ports face forward for easy access. The back panel holds the power input, earth point and antenna sockets.",
    panels: [
      {
        title: "Front panel",
        image: `${IMG}/front-panel.webp`,
        alt: "Labelled diagram of the Yeastar S50 front panel",
        width: 711,
        height: 223,
        plain: true,
        items: [
          { label: "System indicator", text: "Fault if steady or unlit" },
          { label: "Power indicator", text: "Lights up when powered on" },
          { label: "WAN", text: "Gigabit uplink or PC bridge" },
          { label: "LAN", text: "Default uplink in Single mode" },
          { label: "SD slot", text: "Card for automatic recordings" },
          { label: "RJ11 port status", text: "One LED per RJ11 port" },
          { label: "RJ11 port", text: "FXS, FXO or BRI, by module" },
          { label: "Reset", text: "10s press restores defaults" },
        ],
      },
      {
        title: "Rear panel",
        image: `${IMG}/rear-panel.webp`,
        alt: "Labelled diagram of the Yeastar S50 rear panel",
        width: 712,
        height: 175,
        plain: true,
        items: [
          { label: "Antenna socket", text: "For 4G LTE module antennas" },
          { label: "Power switch", text: "Cuts or restores power" },
          { label: "Power inlet", text: "AC power cord input" },
          { label: "Protective earth", text: "Earth connection point" },
        ],
      },
    ],
  },
  plansData: {
    tag: "App Center",
    heading: "Standard features free,\n licences only for extras",
    highlightLast: 4,
    subhead: "Call routing, IVR and recording need no extra licence. Paid licences apply only to a few specialist apps.",
    plans: [
      {
        tag: "Included",
        title: "Built-in Features",
        sub: "No licence needed on the S50.",
        highlight: true,
        items: ["IVR & call routing", "Call recording", "Ring groups & queues", "Conferencing", "Voicemail & fax to email", "Paging & intercom"],
      },
      {
        tag: "App Center",
        title: "Free Add-on Apps",
        sub: "Free to add from the App Center:",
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
        sub: "Each needs its own licence:",
        items: ["Billing App", "Hotel App", "Linkus Cloud Service"],
      },
    ],
    note: {
      label: "V2 vs V4:",
      text: "V4 hardware lacks a 4G data port and does not run the Zoho, QueueMetrics or MIKO CTI apps.",
    },
  },
  specsData: {
    tag: "Specifications",
    heading: "Unit ratings\n & installation data",
    highlightLast: 3,
    subhead: "These details cover rack space, power and the ports available on the S50.",
    columns: [
      [
        {
          title: "Capacity",
          open: true,
          rows: [
            { label: "Users", value: "50" },
            { label: "Max Concurrent Calls", value: "25" },
            { label: "VoIP Trunks", value: "50" },
            { label: "Company Contacts", value: "2000" },
            { label: "Hardware Version", value: "V2, V4" },
          ],
        },
        {
          title: "Telephony Ports",
          rows: [
            { label: "Max FXS Ports", value: "8" },
            { label: "Max FXO/BRI Ports", value: "8" },
            { label: "Max 3G/4G Ports", value: "4" },
            { label: "Max 4G Port (Data)", value: "1 (V2), 0 (V4)" },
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
            { label: "Power", value: "AC 100-240V 50/60Hz, 0.6A max" },
            { label: "Size (L × W × H)", value: "34 × 21 × 4.4cm" },
            { label: "Weight", value: "1.48kg" },
            { label: "Mounting", value: "1U Rack-mount" },
          ],
        },
        {
          title: "Interfaces & Storage",
          rows: [
            { label: "Ethernet Interfaces", value: "2 × 10/100/1000 Mbps" },
            { label: "External Storage", value: "SD Card" },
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
            { label: "S50 PBX", value: "1" },
            { label: "Power Cord", value: "1" },
            { label: "Ethernet Cable", value: "1" },
            { label: "Rack Mounting Kits", value: "2" },
            { label: "Grounding Stud & Nut", value: "1" },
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
    heading: "Common questions\n on S50",
    highlightLast: 2,
    faqData: [
      {
        question: "What is the S50's user capacity?",
        answer: "The S50 serves 50 users, carries 25 calls at once and supports up to 50 VoIP trunks.",
      },
      {
        question: "How many modules can be fitted?",
        answer: "Four slots accept S2, O2, B2, SO and 4G LTE modules in any mix.",
      },
      {
        question: "Are the Ethernet ports Gigabit?",
        answer: "Yes. WAN and LAN both run at 10/100/1000 Mbps.",
      },
      {
        question: "Which hardware versions exist?",
        answer: "Two versions exist, V2 and V4. Only V2 offers a 4G data port, and V4 lacks the Zoho, QueueMetrics and MIKO CTI apps.",
      },
      {
        question: "Where do recordings go?",
        answer: "Automatic recordings are saved to an SD card in the front panel slot.",
      },
      {
        question: "Does the S50 mount in a rack?",
        answer: "It is 1U rack-mountable, and two rack mounting kits are in the package.",
      },
      {
        question: "Is Hot Standby supported?",
        answer: "Hot Standby is supported on the S50.",
      },
      {
        question: "What if we outgrow 50 users?",
        answer: "For more than 50 users, Yeastar points to its P-Series, with models such as the P560 and P570.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Other phone systems\n & modules",
    highlightLast: 2,
    subhead: "Smaller S-Series units, a P-Series step up and modules for the S50.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "S20", image: "/assets/images/yeastar/s20.webp", href: `${STORE}/s20` },
      { title: "S412", image: "/assets/images/yeastar/s412.webp", href: `${STORE}/s412` },
      { title: "P550", image: "/assets/images/yeastar/p550.webp", href: `${STORE}/p550` },
      { title: "4G LTE Module", image: "/assets/images/yeastar/4g-lte-module.webp", href: `${STORE}/4g-lte-module` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the Yeastar S50",
    highlightLast: 3,
    text: "Share your user count, sites and current phone lines. Our team will recommend the right setup and prepare a proposal for your approval.",
  },
};

import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/p570";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-p-series-datasheet.pdf" };

// Generated from P Series/yeastar-p570/index.html
export const p570: YeastarProductData = {
  slug: "p570",
  seo: {
    title: "Yeastar P570 | GS IT",
    description:
      "Yeastar P570 IP PBX appliance for 300 users, expandable to 500 with two D30 modules, with two expansion slots for analog, BRI, 4G and E1/T1/J1 connections. Supplied and installed by GS IT.",
  },
  name: "Yeastar P570",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "P570" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "Front view of the Yeastar P570 IP PBX" },
      { src: `${IMG}/angled.webp`, alt: "Angled view of the Yeastar P570 IP PBX" },
      { src: `${IMG}/rear.webp`, alt: "Rear view of the Yeastar P570 IP PBX" },
    ],
    tag: "IP PBX appliance",
    heading: "Yeastar P570",
    highlightLast: 3,
    description:
      "The highest-capacity Yeastar P-Series appliance, with two expansion slots for any mix of analog, BRI, 4G and E1/T1/J1 connections.",
    keys: [
      { label: "Users (base / max)", value: "300 / 500" },
      { label: "Concurrent calls", value: "60 / 120" },
      { label: "Call center agents", value: "300 / 500" },
      { label: "Max FXS ports", value: "16" },
      { label: "Max FXO/BRI ports", value: "16" },
      { label: "Max E1/T1/J1 ports", value: "2" },
    ],
    buttons: heroButtons,
    datasheet: DATASHEET,
  },
  featuresData: {
    tag: "Features",
    heading: "Calling capacity for\n large multi-department sites",
    highlightLast: 3,
    subhead: "The P570 pairs two expansion boards with up to two D30 modules. Together they lift capacity to 500 users.",
    data: [
      {
        icon: "Layers",
        title: "Dual Expansion Slots",
        description: "Two boards can work side by side, such as an EX08 for analog lines and an EX30 for a digital trunk.",
      },
      {
        icon: "UserPlus",
        title: "Two D30 Modules",
        description: "Each D30 adds room for 100 more users and 30 more calls, and the P570 holds two.",
      },
      {
        icon: "LayoutGrid",
        title: "Eight Telephony Modules",
        description: "Across two EX08 boards, up to eight modules supply 16 RJ11 ports for FXS, FXO or BRI.",
      },
      {
        icon: "Signal",
        title: "Cellular Trunks",
        description: "4G LTE modules give mobile network trunks, up to six ports in total.",
      },
      {
        icon: "Phone",
        title: "Hot Desking",
        description: "Employees can sign in to a shared desk phone and use it as their own extension.",
      },
      {
        icon: "Network",
        title: "Central Management",
        description: "Yeastar Central Management gives one portal for monitoring and maintaining several PBXs.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "One appliance,\n hundreds of users",
    highlightLast: 3,
    text: "The P570 is the highest-capacity appliance in the Yeastar P-Series. It starts at 300 users and reaches 500 with two D30 modules. Both expansion slots take EX08 or EX30 boards in any combination.",
    checks: [
      "Two EX08 boards allow up to 16 FXS or 16 FXO/BRI connections.",
      "Fitting two EX30 boards gives a pair of E1/T1/J1 digital trunks.",
      "Storage can grow with an optional internal SATA drive, up to 2TB.",
      "Recordings, voicemail and logs can be saved to an SD card or USB drive.",
      "Rubber feet and rack mounting kits allow desktop or rack installation.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Two colleagues smiling while working together at a laptop",
  },
  panelData: {
    tag: "Interfaces",
    heading: "Expansion at front,\n ports and power behind",
    highlightLast: 4,
    subhead:
      "Both expansion boards fit into the front panel. The rear carries the indicators, storage slots, network ports and power input.",
    panels: [
      {
        title: "Front panel",
        image: `${IMG}/front-panel.webp`,
        alt: "Numbered diagram of the P570 front panel with EX30 and EX08 boards",
        width: 1400,
        height: 294,
        items: [
          { label: "NFC tag", text: "Phone tap sets up the network" },
          { label: "EX30 board", text: "E1/T1/J1 digital trunk port" },
          { label: "EX08 board", text: "Up to 4 modules, 8 RJ11 ports" },
        ],
      },
      {
        title: "Rear panel",
        image: `${IMG}/rear-panel.webp`,
        alt: "Numbered diagram of the P570 rear panel",
        width: 1400,
        height: 370,
        items: [
          { label: "Reset button", text: "10s press resets to factory" },
          { label: "System indicator", text: "Steady or off signals a fault" },
          { label: "Power indicator", text: "Shows whether power is on" },
          { label: "SD slot", text: "Holds an SD card for storage" },
          { label: "USB slot", text: "Takes a USB flash drive" },
          { label: "WAN port", text: "Links to the outside network" },
          { label: "LAN port", text: "Connects the office network" },
          { label: "Console", text: "RS232 access for diagnostics" },
          { label: "Power switch", text: "Main on/off control" },
          { label: "Power inlet", text: "Power cord connection" },
          { label: "Protective earth", text: "Earthing point for safety" },
          { label: "Antenna sockets", text: "Cellular antennas attach here" },
        ],
      },
    ],
  },
  plansData: {
    tag: "Feature plans",
    heading: "One plan in the box,\n more through subscriptions",
    highlightLast: 3,
    subhead: "Standard Plan features are active on the P570 from setup. Higher tiers bring CRM links, contact center reporting and video.",
    plans: [
      {
        tag: "Included",
        title: "Standard Plan",
        sub: "Included with the P570.",
        highlight: true,
        items: ["Linkus UC Clients", "Team Chat", "Remote Access Service", "IVR, queues & call recording", "Message API", "Data Connector"],
      },
      {
        tag: "Subscription",
        title: "Enterprise Plan",
        sub: "Standard features, with:",
        items: [
          "CRM & helpdesk integration",
          "Microsoft 365 integration",
          "Skill-based routing & callback",
          "Live chat, SMS, Facebook & WhatsApp",
          "Call notes & call timeline",
          "Single sign-on integration",
        ],
      },
      {
        tag: "Subscription",
        title: "Ultimate Plan",
        sub: "Enterprise features, with:",
        items: ["Call & Message Flow Designer", "Video calls & video conferencing", "Active Directory integration", "Linkus SDKs"],
      },
    ],
    note: {
      label: "Plan notes:",
      text: "The appliance cannot run AI Receptionist or Call Transcription & Summary, which belong to the Software and Cloud Editions. Voicemail Transcription is billed by minutes as an add-on. Hotel features, including the management module and PMS integration, can be added separately.",
    },
  },
  specsData: {
    tag: "Specifications",
    heading: "Full ratings for\n rack and site preparation",
    highlightLast: 4,
    subhead: "Refer to these details when planning cabinet space and power.",
    columns: [
      [
        {
          title: "Capacity",
          open: true,
          rows: [
            { label: "Users", value: "300 / 500 (with 2 × D30)" },
            { label: "Concurrent Calls", value: "60 / 120 (with 2 × D30)" },
            { label: "Call Center Agents", value: "300 / 500 (with 2 × D30)" },
            { label: "Expandable D30", value: "2" },
          ],
        },
        {
          title: "Telephony Ports",
          rows: [
            { label: "Max FXS Ports", value: "16" },
            { label: "Max FXO/BRI Ports", value: "16" },
            { label: "Max 3G/4G Ports", value: "6" },
            { label: "Max E1/T1/J1 Ports", value: "2" },
            { label: "Expansion Boards", value: "2 (EX08 or EX30)" },
            { label: "Telephony Modules", value: "Up to 8 (on EX08)" },
          ],
        },
        {
          title: "Interfaces & Storage",
          rows: [
            { label: "Ethernet Interfaces", value: "2 × (10/100/1000 Mbps)" },
            { label: "USB", value: "1 (USB Portable SSD, up to 2TB)" },
            { label: "Hard Disk", value: "1 SATA, up to 2TB (optional)" },
            { label: "NFC Read/Write", value: "Yes" },
          ],
        },
      ],
      [
        {
          title: "Power & Physical",
          open: true,
          rows: [
            { label: "Power Supply", value: "AC 100-240V 50/60Hz, 1.5A max" },
            { label: "Size (L × W × H)", value: "44 × 25.2 × 4.4cm" },
            { label: "Weight", value: "2.38kg" },
            { label: "Form Factor", value: "1U Rackmount" },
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
            { label: "Yeastar P570 Appliance", value: "1" },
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
    datasheet: DATASHEET,
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n on P570",
    highlightLast: 2,
    faqData: [
      {
        question: "How many users does the P570 support?",
        answer: "The base capacity is 300 users with 60 calls at once. Two D30 modules raise this to 500 users and 120 calls.",
      },
      {
        question: "Can I mix EX08 and EX30 boards?",
        answer: "Yes. Each of the two slots takes either board, so one EX08 and one EX30 can run together.",
      },
      {
        question: "How many analog connections are possible?",
        answer: "Two EX08 boards hold eight modules and 16 RJ11 ports in total, used for FXS, FXO or BRI.",
      },
      {
        question: "Does it support E1/T1/J1 trunks?",
        answer: "With two EX30 boards installed, the P570 offers two E1/T1/J1 ports.",
      },
      {
        question: "How many cellular trunks can be added?",
        answer: "4G LTE modules provide up to six cellular ports. Antennas mount on the rear panel.",
      },
      {
        question: "Is there a hard drive?",
        answer: "A hard disk is not supplied. If needed, one SATA drive with up to 2TB capacity can be fitted.",
      },
      {
        question: "Can the P570 run with a backup server?",
        answer: "Hot Standby works when a second PBX acts as the redundancy server, with data kept in real-time sync.",
      },
      {
        question: "Are Enterprise features included?",
        answer: "No. The appliance includes the Standard Plan, and Enterprise or Ultimate is added as a subscription.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Similar options\n from Yeastar",
    highlightLast: 2,
    subhead: "Consider a smaller model, or add boards and capacity to the P570.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "P560", image: "/assets/images/yeastar/p560.webp", href: `${STORE}/p560` },
      { title: "EX08 Expansion Board", image: "/assets/images/yeastar/ex08-expansion-board.webp", href: `${STORE}/ex08-expansion-board` },
      { title: "EX30 Expansion Board", image: "/assets/images/yeastar/ex30-expansion-board.webp", href: `${STORE}/ex30-expansion-board` },
      { title: "D30 Module", image: "/assets/images/yeastar/d30-module.webp", href: `${STORE}/d30-module` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the Yeastar P570",
    highlightLast: 3,
    text: "Share your user count, sites and current phone lines. Our team will recommend the right setup and prepare a proposal for your approval.",
  },
};

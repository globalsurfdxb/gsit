import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/p560";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-p-series-datasheet.pdf" };

// Generated from P Series/yeastar-p560/index.html
export const p560: YeastarProductData = {
  slug: "p560",
  seo: {
    title: "Yeastar P560 | GS IT",
    description:
      "Yeastar P560 IP PBX appliance for 100 users, expandable to 200 with a D30 module, with an expansion slot for telephony modules or an E1/T1/J1 trunk. Supplied and installed by GS IT.",
  },
  name: "Yeastar P560",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "P560" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "Front view of the Yeastar P560 IP PBX" },
      { src: `${IMG}/angled.webp`, alt: "Angled view of the Yeastar P560 IP PBX" },
      { src: `${IMG}/rear.webp`, alt: "Rear view of the Yeastar P560 IP PBX" },
    ],
    tag: "IP PBX appliance",
    heading: "Yeastar P560",
    highlightLast: 3,
    description: "A rack-mount Yeastar IP PBX with a single expansion slot for telephony modules or a digital trunk board.",
    keys: [
      { label: "Users (base / max)", value: "100 / 200" },
      { label: "Concurrent calls", value: "30 / 60" },
      { label: "Call center agents", value: "100 / 200" },
      { label: "Max FXS ports", value: "8" },
      { label: "Max FXO/BRI ports", value: "8" },
      { label: "Max E1/T1/J1 ports", value: "1" },
    ],
    buttons: heroButtons,
    datasheet: DATASHEET,
  },
  featuresData: {
    tag: "Features",
    heading: "Expandable calling\n for mid-sized offices",
    highlightLast: 3,
    subhead: "The P560 accepts add-on boards and a capacity module as call volumes rise. Each upgrade fits inside the same 1U unit.",
    data: [
      {
        icon: "UserPlus",
        title: "D30 Capacity Module",
        description: "Fitting one D30 module raises the limits to 200 users and 60 concurrent calls.",
      },
      {
        icon: "Layers",
        title: "Flexible Expansion Slot",
        description: "The slot holds either an EX08 board for telephony modules or an EX30 board for a digital trunk.",
      },
      {
        icon: "Cable",
        title: "E1/T1/J1 Trunking",
        description: "With the EX30 installed, one E1, T1 or J1 line connects directly to the PBX.",
      },
      {
        icon: "HardDrive",
        title: "Internal Hard Disk",
        description: "An optional SATA drive of up to 2TB can be fitted inside for extra storage.",
      },
      {
        icon: "LayoutDashboard",
        title: "Call Operator Panel",
        description: "Reception staff can view extension status and handle live calls from one screen.",
      },
      {
        icon: "Globe",
        title: "Remote Access Service",
        description: "Staff working away from the office can still reach the PBX and their Linkus apps.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Add users and lines\n inside the same 1U unit",
    highlightLast: 5,
    text: "With 100 users as standard, the P560 suits companies that have outgrown smaller P-Series models. A D30 module doubles that capacity. Its expansion slot accepts either an EX08 or an EX30 board.",
    checks: [
      "Gigabit WAN and LAN ports are located on the rear panel.",
      "An SD card slot and a USB port keep voicemail, logs and recordings.",
      "A console port accepts an RS232 cable for troubleshooting.",
      "EX08 port lights turn green for FXS, orange for BRI and red for FXO.",
      "Hot Standby failover is possible with a second PBX as the redundancy server.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Smiling office worker on a phone call beside a laptop",
  },
  panelData: {
    tag: "Interfaces",
    heading: "Board bays at front,\n network and power at rear",
    highlightLast: 4,
    subhead:
      "The front holds the NFC tag and the expansion board. Indicators, storage, network and power connections are on the back.",
    panels: [
      {
        title: "Front panel",
        images: [
          { src: `${IMG}/front-panel-ex08.webp`, alt: "P560 front panel diagram with an EX08 board", width: 1400, height: 295, caption: "With EX08 board" },
          { src: `${IMG}/front-panel-ex30.webp`, alt: "P560 front panel diagram with an EX30 board", width: 1400, height: 302, caption: "With EX30 board" },
        ],
        items: [
          { label: "NFC tag", text: "Tap for quick network setup" },
          { label: "EX08 board", text: "4 module slots, 8 RJ11 ports" },
          { label: "EX30 board", text: "One E1/T1/J1 port" },
        ],
      },
      {
        title: "Rear panel",
        image: `${IMG}/rear-panel.webp`,
        alt: "Numbered diagram of the P560 rear panel",
        width: 1400,
        height: 370,
        items: [
          { label: "Reset button", text: "Hold 10s to restore defaults" },
          { label: "System indicator", text: "Blinking means normal running" },
          { label: "Power indicator", text: "Power status at a glance" },
          { label: "SD slot", text: "Card for recordings and logs" },
          { label: "USB slot", text: "Flash drive storage" },
          { label: "WAN port", text: "Uplink to the wider network" },
          { label: "LAN port", text: "Local network connection" },
          { label: "Console", text: "RS232 line for debugging" },
          { label: "Power switch", text: "Switches the PBX on and off" },
          { label: "Power inlet", text: "For the supplied power cord" },
          { label: "Protective earth", text: "Ground wire terminal" },
          { label: "Antenna sockets", text: "Mounts for 3G/4G antennas" },
        ],
      },
    ],
  },
  plansData: {
    tag: "Feature plans",
    heading: "Core tools included,\n extras on subscription",
    highlightLast: 3,
    subhead:
      "Every P560 ships with the Standard Plan, while Enterprise and Ultimate unlock integrations, omnichannel messaging and advanced call center tools.",
    plans: [
      {
        tag: "Included",
        title: "Standard Plan",
        sub: "Part of the P560 purchase.",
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
      label: "Good to know:",
      text: "Call Transcription & Summary and AI Receptionist run only on the Software and Cloud Editions. Voicemail Transcription is a paid add-on. Hotel PMS Integration and the Hotel Management Module are optional.",
    },
  },
  specsData: {
    tag: "Specifications",
    heading: "Technical data\n for system planning",
    highlightLast: 3,
    subhead: "Use these values to check rack space, power draw and port counts.",
    columns: [
      [
        {
          title: "Capacity",
          open: true,
          rows: [
            { label: "Users", value: "100 / 200 (with D30)" },
            { label: "Concurrent Calls", value: "30 / 60 (with D30)" },
            { label: "Call Center Agents", value: "100 / 200 (with D30)" },
            { label: "Expandable D30", value: "1" },
          ],
        },
        {
          title: "Telephony Ports",
          rows: [
            { label: "Max FXS Ports", value: "8" },
            { label: "Max FXO/BRI Ports", value: "8" },
            { label: "Max 3G/4G Ports", value: "4" },
            { label: "Max E1/T1/J1 Ports", value: "1" },
            { label: "Expansion Boards", value: "1 (EX08 or EX30)" },
            { label: "Telephony Modules", value: "Up to 4 (on EX08)" },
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
            { label: "Weight", value: "2.37kg" },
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
            { label: "Yeastar P560 Appliance", value: "1" },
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
    heading: "Common questions\n on P560",
    highlightLast: 2,
    faqData: [
      {
        question: "What capacity does the P560 offer out of the box?",
        answer: "Out of the box it handles 100 users, 100 call center agents and 30 calls at the same time.",
      },
      {
        question: "How far can the user count grow?",
        answer: "One D30 module brings the system to 200 users and 60 concurrent calls. The P560 accepts a single D30.",
      },
      {
        question: "Can I connect an E1 or T1 line?",
        answer: "Yes. Installing the EX30 board provides one E1/T1/J1 port.",
      },
      {
        question: "Can analog lines and an E1 trunk be used together?",
        answer:
          "The P560 has one expansion slot, so it takes the EX08 or the EX30 at a time. Sites needing both can look at the P570, which holds two boards.",
      },
      {
        question: "Which telephony modules fit the EX08 board?",
        answer: "S2, O2, SO, B2 and 4G LTE modules all fit, up to four in total.",
      },
      {
        question: "Is a hard disk included?",
        answer: "No. A SATA drive of up to 2TB is optional and mounts inside the unit.",
      },
      {
        question: "Which plan comes with the P560?",
        answer: "Standard Plan features are included. Enterprise or Ultimate can be added by subscription.",
      },
      {
        question: "Does it come with rack mounting kits?",
        answer: "Two rack mounting kits are packed with the unit, along with four rubber feet and the grounding hardware.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Explore the wider\n Yeastar line-up",
    highlightLast: 2,
    subhead: "Consider a smaller or larger model, or extra boards and modules.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "P550", image: "/assets/images/yeastar/p550.webp", href: `${STORE}/p550` },
      { title: "P570", image: "/assets/images/yeastar/p570.webp", href: `${STORE}/p570` },
      { title: "EX08 Expansion Board", image: "/assets/images/yeastar/ex08-expansion-board.webp", href: `${STORE}/ex08-expansion-board` },
      { title: "D30 Module", image: "/assets/images/yeastar/d30-module.webp", href: `${STORE}/d30-module` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the Yeastar P560",
    highlightLast: 3,
    text: "Share your user count, sites and current phone lines. Our team will recommend the right setup and prepare a proposal for your approval.",
  },
};

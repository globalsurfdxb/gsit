import type { YeastarProductData } from "../Index";
import { STORE, storeCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/p550";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-p-series-datasheet.pdf" };

// Generated from P Series/yeastar-p550/index.html
export const p550: YeastarProductData = {
  slug: "p550",
  seo: {
    title: "Yeastar P550 | GS IT",
    description:
      "Yeastar P550 IP PBX appliance for 50 users and 25 concurrent calls, with Linkus UC Clients, telephony module ports and Standard Plan features. Supplied and installed by GS IT.",
  },
  name: "Yeastar P550",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...storeCrumbs, { label: "P550" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "Front view of the Yeastar P550 IP PBX" },
      { src: `${IMG}/angled.webp`, alt: "Angled view of the Yeastar P550 IP PBX" },
      { src: `${IMG}/rear.webp`, alt: "Rear view of the Yeastar P550 IP PBX" },
    ],
    tag: "IP PBX appliance",
    heading: "Yeastar P550",
    highlightLast: 3,
    description:
      "An on-premises Yeastar phone system that brings desk phones, Linkus apps and existing phone lines under one management panel.",
    keys: [
      { label: "Users", value: "50" },
      { label: "Concurrent calls", value: "25" },
      { label: "Call center agents", value: "50" },
      { label: "Max FXS ports", value: "8" },
      { label: "Max FXO/BRI ports", value: "8" },
      { label: "Max 3G/4G ports", value: "4" },
    ],
    buttons: heroButtons,
    datasheet: DATASHEET,
  },
  featuresData: {
    tag: "Features",
    heading: "Dependable calling\n for daily business needs",
    highlightLast: 4,
    subhead: "The P550 covers the calling needs of small and mid-sized businesses while staying simple to manage.",
    data: [
      {
        icon: "MonitorSmartphone",
        title: "Linkus UC Clients",
        description: "Staff can call and chat through web, Windows, macOS, iOS and Android apps or a Chrome extension.",
      },
      {
        icon: "Headset",
        title: "Basic Call Center",
        description: "IVR, queues and recording support up to 50 agents. Supervisors can monitor calls and guide agents.",
      },
      {
        icon: "Network",
        title: "Wide Interoperability",
        description: "Certified auto-provisioning works with 500+ IP phone models and 210+ SIP trunks worldwide.",
      },
      {
        icon: "ShieldCheck",
        title: "Multi-Layer Security",
        description: "SRTP and TLS encryption, two-factor authentication and an anti-hacking IP blocklist protect calls and accounts.",
      },
      {
        icon: "ServerCog",
        title: "Hot Standby",
        description: "Adding a second PBX server enables failover, with data synced in real time.",
      },
      {
        icon: "Nfc",
        title: "NFC Network Setup",
        description: "Tapping an NFC-capable phone on the front logo configures the network settings.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "A steady base for\n growing office teams",
    highlightLast: 3,
    text: "The P550 is a 1U rack-mount phone system in the Yeastar P-Series range, sized for teams of up to 50 users. Telephony modules let it work with analog phones, PSTN lines, BRI lines or 3G/4G networks.",
    checks: [
      "Two Gigabit Ethernet ports give separate WAN and LAN connections.",
      "The USB port stores voicemail, logs and recordings on a flash drive.",
      "Front-panel LEDs show the status of each analog, BRI or 3G/4G port.",
      "Rack mounting kits and a grounding stud are included in the box.",
      "Backup and restore, event logs and notifications are part of all plans.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Office worker on a phone call with calling, video, chat and mobile icons beside him",
  },
  panelData: {
    tag: "Interfaces",
    heading: "Clearly labelled\n front and rear connections",
    highlightLast: 4,
    subhead:
      "Network, storage and telephony connections are on the front panel. Power, grounding and antenna connections are on the rear.",
    panels: [
      {
        title: "Front panel",
        image: `${IMG}/front-panel.webp`,
        alt: "Numbered diagram of the P550 front panel",
        width: 1400,
        height: 375,
        items: [
          { label: "NFC tag", text: "Tap a phone for network setup" },
          { label: "System indicator", text: "Blinks during normal use" },
          { label: "Power indicator", text: "Shows power status" },
          { label: "WAN port", text: "Wide area network link" },
          { label: "LAN port", text: "Local area network link" },
          { label: "USB slot", text: "Flash drive for recordings" },
          { label: "Port LEDs", text: "Status of ports 1 to 8" },
          { label: "Ports 1 to 8 (RJ11)", text: "Analog phones and lines" },
          { label: "Reset button", text: "Hold 10s for factory reset" },
        ],
      },
      {
        title: "Rear panel",
        image: `${IMG}/rear-panel.webp`,
        alt: "Numbered diagram of the P550 rear panel",
        width: 1400,
        height: 507,
        items: [
          { label: "Antenna sockets", text: "Connects the 3G/4G antennas" },
          { label: "Power switch", text: "Turns the unit on or off" },
          { label: "Power inlet", text: "Accepts the power cord" },
          { label: "Protective earth", text: "Grounding connection" },
        ],
      },
    ],
  },
  plansData: {
    tag: "Feature plans",
    heading: "Standard included,\n advanced when required",
    highlightLast: 3,
    subhead: "The P550 includes the Standard Plan. Enterprise and Ultimate subscriptions add business, call center and integration features.",
    plans: [
      {
        tag: "Included",
        title: "Standard Plan",
        sub: "Comes with the P550.",
        highlight: true,
        items: ["Linkus UC Clients", "Team Chat", "Remote Access Service", "IVR, queues & call recording", "Message API", "Data Connector"],
      },
      {
        tag: "Subscription",
        title: "Enterprise Plan",
        sub: "Everything in Standard, plus:",
        items: [
          "CRM & helpdesk integration",
          "Microsoft 365 integration",
          "Queue panel, wallboard & SLA monitoring",
          "Live chat, SMS, Facebook & WhatsApp",
          "Call accounting & custom call reports",
          "Virtual fax (eFax)",
        ],
      },
      {
        tag: "Subscription",
        title: "Ultimate Plan",
        sub: "Everything in Enterprise, plus:",
        items: ["Call & Message Flow Designer", "Video calls & video conferencing", "Active Directory integration", "Linkus SDKs"],
      },
    ],
    note: {
      label: "Notes for the P550:",
      text: "AI Receptionist and Call Transcription & Summary need the Software or Cloud Edition. Voicemail Transcription needs an add-on subscription. The Hotel Management Module and Hotel PMS Integration are optional add-ons.",
    },
  },
  specsData: {
    tag: "Specifications",
    heading: "Capacity, ports\n and physical details",
    highlightLast: 3,
    subhead: "These figures help with capacity, rack space and power planning before installation.",
    columns: [
      [
        {
          title: "Capacity",
          open: true,
          rows: [
            { label: "Users", value: "50" },
            { label: "Concurrent Calls", value: "25" },
            { label: "Call Center Agents", value: "50" },
            { label: "Expandable D30", value: "0" },
          ],
        },
        {
          title: "Telephony Ports",
          rows: [
            { label: "Max FXS Ports", value: "8" },
            { label: "Max FXO/BRI Ports", value: "8" },
            { label: "Max 3G/4G Ports", value: "4" },
            { label: "Max E1/T1/J1 Ports", value: "Not supported" },
          ],
        },
        {
          title: "Interfaces & Storage",
          rows: [
            { label: "Ethernet Interfaces", value: "2 × (10/100/1000 Mbps)" },
            { label: "USB", value: "1 (USB Portable SSD, up to 2TB)" },
            { label: "Hard Disk", value: "No" },
            { label: "NFC Read/Write", value: "Yes" },
          ],
        },
      ],
      [
        {
          title: "Power & Physical",
          rows: [
            { label: "Power Supply", value: "AC 100-240V 50/60Hz, 0.6A max" },
            { label: "Size (L × W × H)", value: "34 × 21 × 4.4cm" },
            { label: "Weight", value: "1.64kg" },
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
            { label: "Yeastar P550 Appliance", value: "1" },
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
    heading: "Common questions\n on P550",
    highlightLast: 2,
    faqData: [
      {
        question: "How many users and calls can the P550 handle?",
        answer: "The appliance is sized for 50 users and 25 simultaneous calls, plus up to 50 call center agents.",
      },
      {
        question: "Can analog phones and PSTN lines connect to it?",
        answer:
          "Yes. Depending on the modules installed, it offers up to 8 FXS ports for analog phones and fax, plus up to 8 FXO or BRI ports for lines.",
      },
      {
        question: "Does it support 3G or 4G trunks?",
        answer: "Up to four 3G/4G ports are supported with the required modules, and the antennas connect at the rear.",
      },
      {
        question: "Can the capacity be increased later?",
        answer: "The P550 does not accept D30 modules. They fit the P560 and P570 for extra capacity.",
      },
      {
        question: "Which feature plan is included?",
        answer: "Standard Plan features come with the appliance. Enterprise and Ultimate plans are available as subscriptions.",
      },
      {
        question: "Is call recording included?",
        answer: "Call recording is free on the appliance. The USB port can store recordings on a flash drive.",
      },
      {
        question: "Does the P550 support redundancy?",
        answer: "Hot Standby is available when an additional PBX redundancy server is added, and data stays in sync in real time.",
      },
      {
        question: "What comes in the box?",
        answer:
          "Inside the box are the P550, a power cord, an Ethernet cable, two rack mounting kits, a grounding stud and nut, four rubber feet, a warranty card and a quick installation guide.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "More from the\n Yeastar range",
    highlightLast: 2,
    subhead: "These Yeastar products suit larger systems or extra telephony needs.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "P560", image: "/assets/images/yeastar/p560.webp", href: `${STORE}/p560` },
      { title: "P570", image: "/assets/images/yeastar/p570.webp", href: `${STORE}/p570` },
      { title: "O2 Module", image: "/assets/images/yeastar/o2-module.webp", href: `${STORE}/o2-module` },
      { title: "S2 Module", image: "/assets/images/yeastar/s2-module.webp", href: `${STORE}/s2-module` },
    ],
  },
  enquiry: {
    heading: "Get a quote\n for the Yeastar P550",
    highlightLast: 3,
    text: "Share your user count, sites and current phone lines. Our team will recommend the right setup and prepare a proposal for your approval.",
  },
};

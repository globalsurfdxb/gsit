import type { YeastarProductData } from "../Index";
import { STORE, UC_CLIENTS, ucCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/linkus-desktop-client";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-linkus-datasheet.pdf" };

// Generated from Linkus UC Clients/linkus-desktop-client/index.html
export const linkusDesktopClient: YeastarProductData = {
  slug: "linkus-desktop-client",
  seo: {
    title: "Yeastar Linkus Desktop Client | GS IT",
    description:
      "Yeastar Linkus Desktop Client for Windows and macOS, with Operator Panel, Call Center Console, CTI mode and Microsoft Teams and Outlook integration for P-Series phone systems.",
  },
  name: "Yeastar Linkus Desktop Client",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...ucCrumbs, { label: "Linkus Desktop Client" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "Linkus Desktop Client extension list with the function keys panel open" },
      { src: `${IMG}/operator-panel.webp`, alt: "Linkus Desktop Client Operator Panel with call transfer and park" },
      { src: `${IMG}/contacts.webp`, alt: "Linkus Desktop Client contacts view with personal and company contacts" },
      { src: `${IMG}/presence.webp`, alt: "Linkus Desktop Client presence menu with available, away and other statuses" },
    ],
    tag: "Desktop softphone",
    heading: "Yeastar Linkus Desktop Client",
    highlightLast: 2,
    description:
      "A computer softphone that gives office and remote staff their Yeastar extension, team chat and switchboard tools on one screen.",
    keys: [
      { label: "Windows", value: "7 or later" },
      { label: "macOS", value: "OS X 10.11 or later" },
      { label: "Processor", value: "2 GHz minimum" },
      { label: "Memory", value: "4 GB minimum" },
      { label: "Disk space", value: "300 MB free" },
      { label: "Supported PBX", value: "P-Series only" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Full call control\n from the computer screen",
    highlightLast: 4,
    subhead: "Staff handle calls and team messages directly from their computer.",
    data: [
      {
        icon: "LayoutDashboard",
        title: "Operator Panel",
        description: "Drag and drop calls between extensions and watch agent availability on one dashboard.",
      },
      {
        icon: "Users",
        title: "Call Center Console",
        description: "A real-time queue panel and wallboard help supervisors follow queue activity.",
      },
      {
        icon: "MonitorSmartphone",
        title: "CTI Mode",
        description: "Dial from the computer screen while the conversation itself runs on a desk phone.",
      },
      {
        icon: "MousePointerClick",
        title: "Select & Dial Hotkeys",
        description: "Select a phone number on screen and place the call with a hotkey.",
      },
      {
        icon: "PanelsTopLeft",
        title: "Microsoft Teams & Outlook",
        description: "Calls start inside Teams with no Teams calling licence. Outlook contacts get click-to-call.",
      },
      {
        icon: "Headset",
        title: "Headset Integration",
        description: "WebHID-compliant headsets can answer, mute, hold and end calls and adjust volume.",
      },
    ],
    note: { label: "Please note:", text: "Available features depend on the P-Series edition and feature plan." },
  },
  overviewData: {
    tag: "Overview",
    heading: "A full extension on\n Windows & Mac computers",
    highlightLast: 4,
    text: "Linkus Desktop Client is the Yeastar softphone for Windows and macOS, designed for P-Series phone systems. It gives staff their office extension at the office, at home or while travelling.",
    checks: [
      "Depending on the plan, WhatsApp, SMS and internal chats are handled in one place.",
      "Call Flip & Switch moves a live call to Linkus Mobile or a desk phone without dropping it.",
      "Function keys give one-click access to speed dial, voicemail and similar actions.",
      "Door phone video preview shows the visitor before the call is answered.",
      "Traffic is tunnelled and encrypted through the Yeastar Remote Access Solution.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Woman wearing a headset at a laptop beside a Linkus video call window",
  },
  specsData: {
    tag: "Specifications",
    heading: "Computer & phone\n system requirements",
    highlightLast: 3,
    subhead: "Use these minimum figures to confirm that office computers can run the client.",
    datasheet: DATASHEET,
    columns: [
      [
        {
          title: "Computer Requirements",
          open: true,
          rows: [
            { label: "Windows", value: "Windows 7 or later" },
            { label: "macOS", value: "MacOS OS X 10.11 El Capitan or later" },
            { label: "Processor", value: "Minimum 2 GHz (32-bit or 64-bit) processor" },
            { label: "Memory", value: "Minimum of 4 GB of memory" },
            { label: "Hard Drive", value: "300 MB of free hard drive space" },
          ],
        },
        {
          title: "Supported PBX",
          open: true,
          rows: [
            { label: "P-Series PBX System", value: "Version 10.0.30 or later (37.10.0.30 on appliances)" },
            { label: "S-Series VoIP PBX", value: "Not supported" },
          ],
        },
        {
          title: "Calling",
          rows: [
            { label: "HD Audio Calling", value: "Supported" },
            { label: "Call Transfer", value: "Supported" },
            { label: "Call Hold, Mute", value: "Supported" },
            { label: "Call Recording", value: "Supported" },
            { label: "Call Forwarding Rules", value: "Supported" },
            { label: "Call History", value: "Supported" },
          ],
        },
      ],
      [
        {
          title: "Desktop Tools",
          open: true,
          rows: [
            { label: "Operator Panel", value: "Windows & Mac" },
            { label: "Call Center Console", value: "Windows & Mac" },
            { label: "CTI for Remote Desktop Phone Control", value: "Windows & Mac" },
            { label: "Select & Dial with Hotkeys", value: "Windows & Mac" },
            { label: "External Application Launch", value: "Windows & Mac" },
          ],
        },
        {
          title: "Integrations",
          rows: [
            { label: "Microsoft Teams Integration", value: "Supported" },
            { label: "CRM Integrations", value: "Salesforce, Zoho, HubSpot, Outlook and more" },
          ],
        },
        {
          title: "Collaboration",
          rows: [
            { label: "Instant Messaging", value: "Supported" },
            { label: "Personal & Group Chat", value: "Supported" },
            { label: "Presence", value: "Supported" },
            { label: "File Sharing", value: "Up to 100MB in size" },
            { label: "Two-factor Authentication", value: "Supported" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions on\n Linkus Desktop Client",
    highlightLast: 3,
    faqData: [
      {
        question: "Which operating systems are supported?",
        answer: "Windows 7 or later, plus macOS OS X 10.11 El Capitan or later.",
      },
      {
        question: "What computer specification is needed?",
        answer: "At least a 2 GHz processor (32-bit or 64-bit), 4 GB of memory and 300 MB of free hard drive space.",
      },
      {
        question: "Will it connect to an S-Series PBX?",
        answer:
          "No. The client is supported only on P-Series PBX systems running version 10.0.30 or later (37.10.0.30 on appliances).",
      },
      {
        question: "Can staff keep their desk phones?",
        answer:
          "Yes. In CTI mode, users dial from the computer while the call runs on the desk phone, with transfer, hold and retrieval available.",
      },
      {
        question: "Is a Teams calling licence required?",
        answer: "The embedded Teams app comes at no extra charge and works without a Teams calling licence.",
      },
      {
        question: "Which CRM and helpdesk tools can it work with?",
        answer: "HubSpot, Salesforce, Zoho, Bitrix24, Odoo CRM, Zendesk and Zoho Desk, depending on the feature plan.",
      },
      {
        question: "What can a headset control?",
        answer: "With a WebHID-compliant headset, users can answer, reject, end, mute and hold calls and change the volume.",
      },
      {
        question: "Can a call continue on a mobile phone?",
        answer: "Call Flip & Switch passes a live call between the desktop client, Linkus Mobile Client and a desk phone.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Complete your\n Linkus setup",
    highlightLast: 2,
    subhead: "Other Yeastar products to consider for the same phone system.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "Linkus Mobile Client",
        image: "/assets/images/yeastar/linkus-mobile-client.webp",
        href: `${UC_CLIENTS}/linkus-mobile-client`,
      },
      {
        title: "Linkus Web Client",
        image: "/assets/images/yeastar/linkus-web-client.webp",
        href: `${UC_CLIENTS}/linkus-web-client`,
      },
      {
        title: "Linkus for Google",
        image: "/assets/images/yeastar/linkus-for-google.webp",
        href: `${UC_CLIENTS}/linkus-for-google`,
      },
      { title: "P560", image: "/assets/images/yeastar/p560.webp", href: `${STORE}/p560` },
    ],
  },
  enquiry: {
    heading: "Set up Linkus\n with GS IT",
    highlightLast: 3,
    text: "Tell us your phone system and how many staff need Linkus. We will check your setup and confirm the next steps.",
  },
};

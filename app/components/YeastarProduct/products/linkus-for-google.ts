import type { YeastarProductData } from "../Index";
import { STORE, UC_CLIENTS, ucCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/linkus-for-google";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-linkus-datasheet.pdf" };

// Generated from Linkus UC Clients/linkus-for-google/index.html
export const linkusForGoogle: YeastarProductData = {
  slug: "linkus-for-google",
  seo: {
    title: "Yeastar Linkus for Google | GS IT",
    description:
      "Yeastar Linkus for Google, a free Chrome extension with incoming call pop-ups, click-to-call, function keys and presence controls for Linkus Web and Desktop Client users.",
  },
  name: "Yeastar Linkus for Google",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...ucCrumbs, { label: "Linkus for Google" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "Yeastar Linkus for Google dial pad and incoming call windows" },
      { src: `${IMG}/in-call.webp`, alt: "Linkus for Google in-call window with transfer, record and other controls" },
      { src: `${IMG}/presence.webp`, alt: "Linkus for Google presence menu and contact search" },
      { src: `${IMG}/function-keys.webp`, alt: "Linkus for Google function keys panel beside an active call" },
    ],
    tag: "Chrome extension",
    heading: "Yeastar Linkus for Google",
    highlightLast: 3,
    description:
      "A lightweight webphone in the browser toolbar that alerts staff to incoming calls and turns phone numbers on web pages into links.",
    keys: [
      { label: "Browser", value: "Chrome 87 or later" },
      { label: "Price", value: "Free" },
      { label: "Linked client", value: "Linkus Web or Desktop Client" },
      { label: "Function keys", value: "Up to 120" },
      { label: "Install from", value: "Chrome Web Store" },
      { label: "Full feature set", value: "With Linkus Web Client" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Answer & dial\n without leaving the page",
    highlightLast: 4,
    subhead: "Calls can be handled from the toolbar while staff keep working in their web apps.",
    data: [
      {
        icon: "BellRing",
        title: "Incoming Call Pop-ups",
        description: "Alerts appear in any window or tab and show the caller name when it matches a PBX contact.",
      },
      {
        icon: "MousePointerClick",
        title: "Click to Call",
        description: "Phone numbers on web pages and web CRMs become links that dial with one click.",
      },
      {
        icon: "Ban",
        title: "Website Blocklist",
        description: "Number detection can be switched off for chosen websites.",
      },
      {
        icon: "Keyboard",
        title: "Function Keys",
        description: "Up to 120 shortcuts cover BLF monitoring, speed dial, intercom and parking slots.",
      },
      {
        icon: "Search",
        title: "Contact Search",
        description: "Find colleagues or PBX contacts by name or number and start an audio or video call.",
      },
      {
        icon: "UserCheck",
        title: "Presence & Queue Status",
        description: "Presence changes from the toolbar. Agents can pause, unpause or log in and out of queues.",
      },
    ],
    note: {
      label: "Please note:",
      text: "The extension needs Linkus Web Client or Linkus Desktop Client. With the Desktop Client, only click-to-call, number detection and the website blocklist are available.",
    },
  },
  overviewData: {
    tag: "Overview",
    heading: "A softphone in\n the toolbar",
    highlightLast: 2,
    text: "Yeastar Linkus for Google is a free Chrome extension for Yeastar phone systems. Once linked to Linkus Web Client, it works as a webphone and the web client tab can stay closed.",
    checks: [
      "Call control includes transfer, hold, mute, record and call flip.",
      "Red dots on the toolbar flag missed calls and new voicemails.",
      "The extension launches at system startup and keeps running after the browser closes.",
      "Incoming callers are named when their number matches a directory contact.",
      "Detected numbers can dial at once or pass to the Desktop Client first.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Smiling agent wearing a headset beside Yeastar Linkus for Google incoming call and dial pad windows",
  },
  specsData: {
    tag: "Specifications",
    heading: "Setup needs\n & client feature support",
    highlightLast: 4,
    subhead: "The linked Linkus client decides which extension features are available.",
    datasheet: DATASHEET,
    columns: [
      [
        {
          title: "Requirements",
          open: true,
          rows: [
            { label: "Browser", value: "Google Chrome version 87 or later" },
            { label: "Linked Client", value: "Linkus Web Client or Linkus Desktop Client" },
            { label: "Installation", value: "Chrome Web Store" },
            { label: "Incognito or Guest Mode", value: "Not supported" },
            { label: "Price", value: "Free" },
          ],
        },
        {
          title: "With Linkus Desktop Client",
          open: true,
          rows: [
            { label: "Click to Call", value: "Supported" },
            { label: "Phone Number Detection", value: "Supported" },
            { label: "Website Blocklist", value: "Supported" },
            { label: "Other Features", value: "Not supported" },
          ],
        },
      ],
      [
        {
          title: "With Linkus Web Client",
          open: true,
          rows: [
            { label: "Incoming Call Popups", value: "Supported" },
            { label: "Active Call Control", value: "Supported" },
            { label: "Function Keys", value: "Up to 120" },
            { label: "Contact Search", value: "Supported" },
            { label: "Phone Number Detection & Click to Call", value: "Supported" },
            { label: "Presence Management", value: "Supported" },
            { label: "Voicemail & Missed Call Notifications", value: "Supported" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions on\n Linkus for Google",
    highlightLast: 3,
    faqData: [
      {
        question: "Is the extension free?",
        answer: "Yeastar Linkus for Google is free to install from the Chrome Web Store.",
      },
      {
        question: "Can it work on its own?",
        answer: "No. It links to a PBX extension through Linkus Web Client or Linkus Desktop Client.",
      },
      {
        question: "Which Chrome version is required?",
        answer: "Google Chrome version 87 or later.",
      },
      {
        question: "Does the web client have to stay open?",
        answer:
          "After the first link, Linkus Web Client users can close the web client and keep taking calls through the extension.",
      },
      {
        question: "What works with the Desktop Client?",
        answer:
          "The Desktop Client must stay logged in. Click-to-call, number detection and the website blocklist are available in that setup.",
      },
      {
        question: "Can it be added in Incognito mode?",
        answer: "Extensions cannot be added while browsing in Incognito mode or as a guest.",
      },
      {
        question: "Can number detection skip certain websites?",
        answer: "Websites added to the blocklist are left out of number detection.",
      },
      {
        question: "How many function keys can be set up?",
        answer: "Up to 120, including BLF monitoring, speed dial, intercom and call parking slots.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Linked clients\n & phone systems",
    highlightLast: 3,
    subhead: "These are the Yeastar clients and phone systems it connects to.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "Linkus Web Client",
        image: "/assets/images/yeastar/linkus-web-client.webp",
        href: `${UC_CLIENTS}/linkus-web-client`,
      },
      {
        title: "Linkus Desktop Client",
        image: "/assets/images/yeastar/linkus-desktop-client.webp",
        href: `${UC_CLIENTS}/linkus-desktop-client`,
      },
      { title: "P550", image: "/assets/images/yeastar/p550.webp", href: `${STORE}/p550` },
      { title: "P560", image: "/assets/images/yeastar/p560.webp", href: `${STORE}/p560` },
    ],
  },
  enquiry: {
    heading: "Set up Linkus\n with GS IT",
    highlightLast: 3,
    text: "Tell us your phone system and how many staff need Linkus. We will check your setup and confirm the next steps.",
  },
};

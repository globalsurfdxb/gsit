import type { YeastarProductData } from "../Index";
import { STORE, UC_CLIENTS, ucCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/linkus-mobile-client";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-linkus-datasheet.pdf" };

// Generated from Linkus UC Clients/linkus-mobile-client/index.html
export const linkusMobileClient: YeastarProductData = {
  slug: "linkus-mobile-client",
  seo: {
    title: "Yeastar Linkus Mobile Client | GS IT",
    description:
      "Yeastar Linkus Mobile Client for iOS and Android, with business calling, ad-hoc audio conferences, team chat and presence for Yeastar phone systems.",
  },
  name: "Yeastar Linkus Mobile Client",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...ucCrumbs, { label: "Linkus Mobile Client" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "In-call screen of Linkus Mobile Client with hold, mute, transfer and park controls" },
      { src: `${IMG}/call-logs.webp`, alt: "Call log screen of Linkus Mobile Client with voicemail and recordings" },
      { src: `${IMG}/collaboration.webp`, alt: "Linkus Mobile Client screens for video calling, group chat and presence" },
    ],
    tag: "Mobile softphone app",
    heading: "Yeastar Linkus Mobile Client",
    highlightLast: 2,
    description:
      "A Yeastar app that turns a smartphone into a business extension, so staff can take office calls away from their desks.",
    keys: [
      { label: "iOS", value: "11.0 or higher" },
      { label: "Android", value: "8 or higher" },
      { label: "Audio conference", value: "Up to 8 participants" },
      { label: "File sharing", value: "Up to 100MB" },
      { label: "Supported PBX", value: "P-Series & S-Series" },
      { label: "Account security", value: "Two-factor authentication" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Your office line\n wherever you travel",
    highlightLast: 3,
    subhead: "Staff stay reachable on their business number while they are out of the office.",
    data: [
      {
        icon: "Smartphone",
        title: "Business Calls on Mobile",
        description: "Make, transfer, hold and mute extension calls, with contacts and teams one tap away.",
      },
      {
        icon: "Users",
        title: "Ad-hoc Conferences",
        description: "Bring up to 8 participants into an audio conference straight from the app.",
      },
      {
        icon: "MessageSquareText",
        title: "Chat & File Sharing",
        description: "Personal and group chats can carry files of up to 100MB each.",
      },
      {
        icon: "CircleUser",
        title: "Live Presence",
        description: "Coloured indicators show who is available, away, on a call or set to do not disturb.",
      },
      {
        icon: "Repeat",
        title: "Call Flip",
        description: "A live call can move to Linkus Desktop or Web Client without hanging up.",
      },
      {
        icon: "Lock",
        title: "Encrypted Remote Access",
        description:
          "With the remote access service, app traffic is encrypted and no VPN or firewall changes are required.",
      },
    ],
    note: {
      label: "Please note:",
      text: "Available features vary with the Yeastar PBX series the app connects to. Video calls are supported on the iOS app.",
    },
  },
  overviewData: {
    tag: "Overview",
    heading: "One app for calls,\n chat & mobile meetings",
    highlightLast: 4,
    text: "Linkus Mobile Client connects iOS and Android phones to a Yeastar phone system as office extensions. Features and settings stay in sync with the PBX.",
    checks: [
      "Call logs, voicemails and recordings appear together in one list view.",
      "Voicemails can be played and returned with a single tap.",
      "Company and personal contacts sync across Linkus clients and IP phones.",
      "Forwarding rules and ring strategy settings can be changed in the app.",
      "Custom presence descriptions let users share a short status message.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Man on a phone call beside Linkus Mobile Client directory and in-call screens",
  },
  specsData: {
    tag: "Specifications",
    heading: "Phone & PBX compatibility",
    highlightLast: 2,
    subhead: "Confirm these platform and PBX versions before the app goes onto staff phones.",
    datasheet: DATASHEET,
    columns: [
      [
        {
          title: "System Requirements",
          open: true,
          rows: [
            { label: "iOS", value: "iOS 11.0 or higher" },
            { label: "Android", value: "Android 8 or higher" },
          ],
        },
        {
          title: "Supported PBX",
          open: true,
          rows: [
            { label: "P-Series PBX System", value: "37.10.0.30 version or higher" },
            { label: "S-Series VoIP PBX", value: "30.9.0.20 version or higher" },
          ],
        },
        {
          title: "Contacts & Security",
          rows: [
            { label: "Company & Personal Contacts", value: "Supported" },
            { label: "Phonebooks", value: "Supported" },
            { label: "Sync Contacts across Linkus Clients and IP phones", value: "Supported" },
            { label: "Voicemail & Recording list", value: "Supported" },
            { label: "Two-factor Authentication", value: "Supported" },
          ],
        },
      ],
      [
        {
          title: "Calling",
          open: true,
          rows: [
            { label: "HD Audio Calling", value: "Supported" },
            { label: "Ad-hoc Audio Conference", value: "iOS & Android" },
            { label: "Video Calls", value: "iOS" },
            { label: "Call Waiting", value: "Supported" },
            { label: "Call Transfer", value: "Supported" },
            { label: "Call Hold, Mute", value: "Supported" },
            { label: "Call Recording", value: "Supported" },
            { label: "Auto Answer", value: "Supported" },
            { label: "Ring Strategy Settings", value: "Supported" },
            { label: "Call Forwarding Rules", value: "Supported" },
            { label: "Call History", value: "Supported" },
            { label: "CallKit", value: "iOS 10 or above" },
          ],
        },
        {
          title: "Collaboration",
          rows: [
            { label: "Instant Messaging", value: "Supported" },
            { label: "Personal & Group Chat", value: "Supported" },
            { label: "Presence", value: "Supported" },
            { label: "Custom Presence Description", value: "Supported" },
            { label: "File Sharing", value: "Up to 100MB in size" },
            { label: "Distinctive Ringtone", value: "Supported" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions on\n Linkus Mobile Client",
    highlightLast: 3,
    faqData: [
      {
        question: "Which phones can run the app?",
        answer: "It runs on iPhones with iOS 11.0 or higher and on Android phones with Android 8 or higher.",
      },
      {
        question: "Which Yeastar phone systems does it work with?",
        answer:
          "P-Series PBX System version 37.10.0.30 or higher and S-Series VoIP PBX version 30.9.0.20 or higher are supported. Some features vary by PBX series.",
      },
      {
        question: "Can staff use it outside the office network?",
        answer: "Yes. Yeastar remote access gives the app an encrypted connection without VPN or firewall changes.",
      },
      {
        question: "Does it support video calls?",
        answer: "Video calls work on the iOS app. HD audio calling is available on iOS and Android.",
      },
      {
        question: "How many people can join a conference call?",
        answer: "Up to 8 participants can join an ad-hoc audio conference started from the app.",
      },
      {
        question: "Can a call move to a computer mid-conversation?",
        answer: "An ongoing call can switch between devices, and call data syncs with Linkus Desktop and Web Client.",
      },
      {
        question: "Is there a limit on shared files?",
        answer: "Files of up to 100MB can be shared in chats.",
      },
      {
        question: "Can it show CRM contacts?",
        answer:
          "CRM and helpdesk integrations run on the Yeastar PBX, and the synced contacts are available in the app. Support depends on the PBX series.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Explore more\n Linkus options",
    highlightLast: 2,
    subhead: "These Yeastar products round out a Linkus setup on other devices.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "Linkus Desktop Client",
        image: "/assets/images/yeastar/linkus-desktop-client.webp",
        href: `${UC_CLIENTS}/linkus-desktop-client`,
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
      { title: "P550", image: "/assets/images/yeastar/p550.webp", href: `${STORE}/p550` },
    ],
  },
  enquiry: {
    heading: "Set up Linkus\n with GS IT",
    highlightLast: 3,
    text: "Tell us your phone system and how many staff need Linkus. We will check your setup and confirm the next steps.",
  },
};

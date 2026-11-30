import type { YeastarProductData } from "../Index";
import { STORE, UC_CLIENTS, ucCrumbs, heroButtons } from "../shared";

const IMG = "/assets/images/yeastar/products/linkus-web-client";
const DATASHEET = { text: "Download datasheet (PDF)", href: "/assets/datasheets/yeastar/yeastar-linkus-datasheet.pdf" };

// Generated from Linkus UC Clients/linkus-web-client/index.html
export const linkusWebClient: YeastarProductData = {
  slug: "linkus-web-client",
  seo: {
    title: "Yeastar Linkus Web Client | GS IT",
    description:
      "Yeastar Linkus Web Client for Chrome, Edge and Opera, with browser calling, video conferencing, voicemail transcription and call center tools for P-Series phone systems.",
  },
  name: "Yeastar Linkus Web Client",
  image: `${IMG}/front.webp`,
  heroData: {
    crumbs: [...ucCrumbs, { label: "Linkus Web Client" }],
    gallery: [
      { src: `${IMG}/front.webp`, alt: "Linkus Web Client extension directory with an audio call window open" },
      { src: `${IMG}/video-call.webp`, alt: "Linkus Web Client extension directory with a video call in progress" },
      { src: `${IMG}/video-meeting.webp`, alt: "Linkus Web Client video meeting with participant tiles and screen sharing" },
      { src: `${IMG}/voicemail.webp`, alt: "Linkus Web Client voicemail list with a transcribed voicemail" },
    ],
    tag: "Browser-based UC client",
    heading: "Yeastar Linkus Web Client",
    highlightLast: 2,
    description:
      "A Linkus app that runs inside a web browser and brings each user's extension, team chat and online meetings together.",
    keys: [
      { label: "Recommended browsers", value: "Chrome, Edge, Opera" },
      { label: "Supported PBX", value: "P-Series only" },
      { label: "App download", value: "Not required" },
      { label: "First sign-in", value: "Welcome email link" },
      { label: "Account security", value: "Two-factor authentication" },
      { label: "File sharing", value: "Up to 100MB" },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Office calling\n in a browser",
    highlightLast: 3,
    subhead: "Staff reach their extension and team tools through a supported web browser.",
    data: [
      {
        icon: "Video",
        title: "Video Conferencing",
        description: "Hold face-to-face meetings in the browser with in-meeting chat and screen sharing.",
      },
      {
        icon: "FileText",
        title: "Voicemail Transcription",
        description: "Voicemails can be read as text, played, downloaded or deleted.",
      },
      {
        icon: "Keyboard",
        title: "Function Keys",
        description: "One press reaches speed dial, voicemail checks and other frequent actions.",
      },
      {
        icon: "Headphones",
        title: "Call Center Console",
        description: "Queue panels, a wallboard and agent tools show queue activity as it happens.",
      },
      {
        icon: "MessagesSquare",
        title: "Omnichannel Messaging",
        description: "WhatsApp, SMS and internal team chats are managed from one inbox.",
      },
      {
        icon: "DoorOpen",
        title: "Door Phone Video Preview",
        description: "See who is at the door before deciding whether to answer the video call.",
      },
    ],
    note: {
      label: "Please note:",
      text: "Linkus Web Client works with P-Series phone systems only. Some features depend on the feature plan or an add-on subscription.",
    },
  },
  overviewData: {
    tag: "Overview",
    heading: "Open a browser,\n sign in & start calling",
    highlightLast: 4,
    text: "Linkus Web Client runs in Google Chrome, Microsoft Edge and Opera with no app download. Remote access uses a Yeastar-supplied domain name with an SSL certificate.",
    checks: [
      "The first sign-in uses a one-time link from the Linkus welcome email.",
      "After that, users log in with their email address and a password they set.",
      "Allowing browser notifications gives alerts for incoming calls.",
      "Audio and video calls can be switched, transferred, held and muted.",
      "Users manage forwarding rules and ring strategies from the browser.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Man waving at a laptop during a video call, with a secure connection icon",
  },
  specsData: {
    tag: "Specifications",
    heading: "Browser support\n & client capabilities",
    highlightLast: 3,
    subhead: "A quick reference for IT staff preparing workstations and user accounts.",
    datasheet: DATASHEET,
    columns: [
      [
        {
          title: "Recommended Browsers",
          open: true,
          rows: [
            { label: "Google Chrome", value: "Supported" },
            { label: "Microsoft Edge", value: "Supported" },
            { label: "Opera", value: "Supported" },
          ],
        },
        {
          title: "Supported PBX",
          open: true,
          rows: [
            { label: "P-Series PBX System", value: "37.10.0.30 version or higher" },
            { label: "S-Series VoIP PBX", value: "Not supported" },
          ],
        },
        {
          title: "Calling",
          rows: [
            { label: "HD Audio Calling", value: "Supported" },
            { label: "Video Calls", value: "Supported" },
            { label: "Call Transfer", value: "Supported" },
            { label: "Call Hold, Mute", value: "Supported" },
            { label: "Call Recording", value: "Supported" },
            { label: "Call History", value: "Supported" },
          ],
        },
      ],
      [
        {
          title: "Web Client Tools",
          open: true,
          rows: [
            { label: "Video Conferencing", value: "Supported" },
            { label: "Function Keys", value: "Supported" },
            { label: "Voicemail Transcription", value: "Supported" },
            { label: "Operator Panel", value: "Supported" },
            { label: "Call Center Console", value: "Supported" },
            { label: "CTI for Remote Desktop Phone Control", value: "Supported" },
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
    heading: "Common questions on\n Linkus Web Client",
    highlightLast: 3,
    faqData: [
      {
        question: "Which browsers should staff use?",
        answer: "Google Chrome, Microsoft Edge and Opera are the recommended browsers.",
      },
      {
        question: "Does it work with an S-Series PBX?",
        answer: "No. Linkus Web Client runs only with P-Series PBX systems.",
      },
      {
        question: "Is anything installed on the computer?",
        answer: "No app download is needed. The client opens directly in the browser.",
      },
      {
        question: "How does a user sign in for the first time?",
        answer:
          "The Linkus welcome email contains a login link that works once. The user accepts the privacy policy and then sets a new password.",
      },
      {
        question: "How do later sign-ins work?",
        answer: "Users enter their email address and new password at the web client domain shown in the address bar.",
      },
      {
        question: "Can it host video meetings?",
        answer:
          "Yes. Video conferencing runs in the browser with in-meeting chat and screen sharing. Availability depends on the feature plan.",
      },
      {
        question: "Will calls still ring if the tab is closed?",
        answer: "Adding the Yeastar Linkus for Google extension gives incoming call pop-ups even when the browser is closed.",
      },
      {
        question: "Can an ongoing call move to another device?",
        answer: "Using Call Flip & Switch, the call can continue on a desk phone, Linkus Desktop or Linkus Mobile.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Linkus apps\n & phone systems",
    highlightLast: 3,
    subhead: "Related Yeastar apps and appliances for the same deployment.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "Linkus for Google",
        image: "/assets/images/yeastar/linkus-for-google.webp",
        href: `${UC_CLIENTS}/linkus-for-google`,
      },
      {
        title: "Linkus Desktop Client",
        image: "/assets/images/yeastar/linkus-desktop-client.webp",
        href: `${UC_CLIENTS}/linkus-desktop-client`,
      },
      {
        title: "Linkus Mobile Client",
        image: "/assets/images/yeastar/linkus-mobile-client.webp",
        href: `${UC_CLIENTS}/linkus-mobile-client`,
      },
      { title: "P570", image: "/assets/images/yeastar/p570.webp", href: `${STORE}/p570` },
    ],
  },
  enquiry: {
    heading: "Set up Linkus\n with GS IT",
    highlightLast: 3,
    text: "Tell us your phone system and how many staff need Linkus. We will check your setup and confirm the next steps.",
  },
};

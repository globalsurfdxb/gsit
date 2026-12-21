import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { RangeData } from "@/app/components/common/Sections/ProductFamilies";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { NEAT_IMG as IMG } from "@/app/components/NeatProduct/shared";
import { enquiryData as categoryEnquiry } from "@/app/components/NeatVideoConferencing/data";

// Neat partner page (/neat-partner-dubai), from the Neat handoff (neat-partner-dubai/index.html).
// Same layout as the Yealink partner page. No partner tier is claimed: "Neat partner in Dubai" only.
const CATEGORY = "/neat-video-conferencing";

export const seo = {
  url: "/neat-partner-dubai",
  title: "Neat Partner Dubai | Neat Video Conferencing | GS IT",
  description:
    "GS IT is a Neat partner in Dubai, supplying and installing Neat Bar, Board, Pad and Center for Teams, Zoom and Google Meet rooms across the UAE.",
  // Share image: the page's mobile banner
  image: `${IMG}/neat-partner-dubai-mob-banner.jpeg`,
  imageAlt: "Neat video bar below two wall displays in a dark meeting room with an oval table",
};

export const bannerData: FeatureItem = {
  tag: "Neat partner in Dubai",
  heading: "Neat Partner Dubai\n for simpler video rooms",
  highlightLast: 4,
  description:
    "GS IT is a Neat partner in Dubai. We supply, install and support Neat video bars, all-in-one boards, touch panels and Neat Center, so every room from a focus booth to the boardroom joins Teams, Zoom or Google Meet in one tap.",
  backgroundImage: `${IMG}/neat-partner-dubai-banner.webp`,
  mobbanner: seo.image,
  buttons: [
    { text: "Explore products", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Contact us", icon: "", bgButton: "bg-white", dark: false, href: "/contact-it-services-dubai" },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "delivering IT and AV in the UAE" },
    { value: `${portfolioFormatted.clients}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
  ],
};

export const overviewData: BentoData = {
  tag: "Why Neat",
  heading: "Hardware built only\n for video meetings",
  highlightLast: 3,
  subhead:
    "Neat makes one thing: devices for video meeting rooms. Bars, boards and touch panels share one design and one management platform, so every room looks and works the same way.",
  data: [
    {
      variant: "photo",
      image: `${IMG}/neat-board-32-room.webp`,
      alt: "Two colleagues on a video call in front of a Neat Board 32",
      title: "Same experience in every room",
      dim: "Focus room to boardroom",
      text: ["One interface and one touch panel across bars and boards, so people join a meeting the same way wherever they sit."],
    },
    {
      variant: "dark",
      big: "3",
      title: "Meeting platforms",
      dim: "Teams, Zoom and Google Meet",
      text: [
        "Neat Bars and Boards run Microsoft Teams Rooms and Zoom Rooms natively, with Google Meet and BYOD also supported. Switch platform without replacing hardware.",
      ],
    },
    {
      variant: "light",
      title: "Managed from one console",
      dim: "Neat Pulse",
      text: [
        "Neat Pulse lets IT teams update, configure and monitor every Neat device remotely, from a free Starter tier up to Pulse Pro with extended warranty.",
        "Built-in sensors report temperature, humidity and air quality in each room.",
      ],
    },
  ],
};

// Each family links to its first device in the category page's catalogue, and opens the form below with the family picked
const family = (anchor: string, interest: string) => [
  { text: "View products", href: `${CATEGORY}#${anchor}` },
  { text: "Enquire", href: enq("rooms", { src: `Range: ${interest}`, fields: { interest } }) },
];

export const rangeData: RangeData = {
  tag: "The Neat range we supply",
  heading: "Four Neat families,\n matched to each space",
  highlightLast: 4,
  subhead:
    "Video bars and boards run the meeting, Pads start it, and Neat Center fills in the middle of wider rooms. See the full line-up on our Neat video conferencing page.",
  data: [
    {
      media: "product",
      image: `${IMG}/neat-bar-pro-buy-1.webp`,
      alt: "Neat Bar Gen 2 and Bar Pro",
      tag: "Video bars",
      title: "Neat Bar Gen 2 and Bar Pro",
      points: [
        "Bar Gen 2: 50 MP camera for rooms of 2 to 10 people, also sold as a BYOD edition",
        "Bar Pro: dual 50 MP cameras, 16-mic array and 10 m reach for large rooms",
        "Mount above or below one, two or three screens",
      ],
      fitLabel: "Best for",
      fit: "rooms with screens already on the wall.",
      links: family("bar-gen-2", "Neat video bars"),
    },
    {
      media: "product",
      image: `${IMG}/neat-board-50-front.webp`,
      alt: "Neat Board 32, 50 and Pro",
      tag: "All-in-one boards",
      title: "Neat Board 32, 50 and Pro",
      points: [
        "Board 32: 32-inch 4K for focus rooms and desks",
        "Board 50: 50-inch 4K for rooms of up to about 10",
        "Board Pro: 65-inch 4K with dual cameras for larger rooms",
      ],
      fitLabel: "Best for",
      fit: "rooms that want video and whiteboard on one screen.",
      links: family("board-32", "Neat all-in-one boards"),
    },
    {
      media: "product",
      image: `${IMG}/neat-pad-gen-2-table.webp`,
      alt: "Neat Pad Gen 2 and Pad Pro",
      tag: "Controllers and scheduling",
      title: "Neat Pad Gen 2 and Pad Pro",
      points: [
        "Pad Gen 2: 8-inch controller or room booking panel",
        "Pad Pro: 10-inch, dual mics, RGB status lights",
        "One PoE cable for power and network",
      ],
      fitLabel: "Best for",
      fit: "starting meetings in one tap and booking rooms at the door.",
      links: family("pad-gen-2", "Neat controllers and scheduling"),
    },
    {
      media: "product",
      image: `${IMG}/neat-center-front.webp`,
      alt: "Neat Center",
      tag: "Companion devices",
      title: "Neat Center",
      points: [
        "360° view from three 8 MP cameras",
        "16-mic array in the middle of the table",
        "Pairs with Bar Gen 2, Bar Pro, Board 50 and Board Pro",
      ],
      fitLabel: "Best for",
      fit: "wide tables where people face each other.",
      links: family("center", "Neat companion devices"),
    },
  ],
  platforms: {
    strong: "Works with",
    text: "the meeting platforms you already use.",
    chips: ["Microsoft Teams Rooms", "Zoom Rooms", "Google Meet", "BYOD over USB-C", "Neat Open apps"],
  },
};

export const servicesData: ServicesDataType = {
  tag: "What GS IT delivers",
  heading: "From the room survey\n to support after go-live",
  highlightLast: 4,
  subhead:
    "One partner handles the Neat hardware, the room it sits in, the network it runs on and the meeting platform behind it.",
  data: [
    {
      icon: "Ruler",
      title: "Room survey and sizing",
      description: "We check each room's size, screens, acoustics, network and PoE, then match it to the right Neat device.",
    },
    {
      icon: "PackageCheck",
      title: "Genuine Neat supply",
      description: "Neat devices sourced through the official channel, with manufacturer warranty intact.",
    },
    {
      icon: "Wrench",
      title: "Installation and setup",
      description:
        "Our AV installers mount and cable the room. Our engineers set up the Teams, Zoom or Google Meet room account, Pads and Neat Pulse.",
    },
    {
      icon: "Headphones",
      title: "Support after go-live",
      description:
        "Updates through Neat Pulse, user handover, and a 10-minute remote response on critical issues for clients on an AV support agreement.",
    },
  ],
  related: {
    text: "Planning a wider AV project? See our audio visual solutions and AV support and maintenance pages.",
    links: [
      { text: "audio visual solutions", href: "/audio-video-solutions" },
      { text: "AV support and maintenance", href: "/av-annual-maintenance-contract" },
    ],
  },
};

export const traitsData: ServicesDataType = {
  tag: "Neat product characteristics",
  heading: "Simple to use,\n simple to run",
  highlightLast: 3,
  subhead: "What every Neat device has in common, from a Pad on the table to a 65-inch board.",
  data: [
    {
      icon: "Boxes",
      title: "Fewer parts to install",
      description: "Camera, audio and compute sit in one bar or board, and Pads and Center run on a single PoE cable.",
    },
    {
      icon: "Camera",
      title: "50 MP cameras with framing",
      description: "Wide-angle 50 MP cameras with automatic people framing; Pro models add a telephoto lens and 16x hybrid zoom.",
    },
    {
      icon: "Repeat",
      title: "Platform choice",
      description:
        "Run Microsoft Teams Rooms or Zoom Rooms natively, with Google Meet and BYOD supported. Switching platform is a reset, not a rebuild.",
    },
    {
      icon: "MonitorCog",
      title: "Remote management",
      description: "Neat Pulse handles settings, updates and monitoring for every device from one web console.",
    },
    {
      icon: "Thermometer",
      title: "Room sensors built in",
      description: "Air quality, temperature and humidity sensors in boards and Pads help facilities see how rooms are used.",
    },
    {
      icon: "AppWindow",
      title: "Neat Open",
      description: "Neat's BYOD and app layer for running laptops and third-party apps such as Miro in the room.",
    },
  ],
};

export const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "One partner.\n Every layer of your IT.",
  highlightLast: 5,
  subhead:
    "A Neat room depends on the display, the network, the calendar and the meeting platform. We support all four, so a fault has one owner.",
  data: [
    { value: "98%", title: "Client retention", text: "Most clients stay with us after the first project." },
    { value: "CTS · ANP", title: "AVIXA-certified AV engineers", text: "AVIXA CTS and ANP credentials on our AV team." },
    { value: `${portfolioData.employees}+`, title: "Specialists in-house", text: "Separate teams for AV installation, platform setup and network." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Neat\n questions answered",
  highlightLast: 2,
  faqData: [
    {
      question: "Is GS IT a Neat partner in Dubai?",
      answer:
        "Yes. GS IT supplies, installs and supports Neat video bars, boards, Pads and Neat Center for businesses across Dubai and the UAE, and sets up the Teams, Zoom or Google Meet room accounts they run on.",
    },
    {
      question: "Which Neat device is right for my room?",
      answer:
        "As a guide: Neat Board 32 for focus rooms and desks, Neat Bar Gen 2 or Board 50 for rooms of up to about 10 people, and Neat Bar Pro or Board Pro for larger rooms with a 10 m reach. We confirm the fit during a room survey.",
    },
    {
      question: "Does Neat work with Microsoft Teams, Zoom and Google Meet?",
      answer:
        "Yes. Neat Bars and Boards run Microsoft Teams Rooms on Android and Zoom Rooms natively, and Neat lists Google Meet support. A BYOD mode lets a laptop use the room camera and audio for any other platform.",
    },
    {
      question: "Do Neat devices need a separate PC in the room?",
      answer:
        "No. Neat Bars and Boards run the meeting platform on the device itself. A Neat Pad on the table controls the meeting, and a single PoE cable powers each Pad.",
    },
    {
      question: "What is Neat Pulse?",
      answer:
        "Neat Pulse is Neat's cloud platform for managing Neat devices remotely: settings, updates and monitoring. Neat offers a free Starter tier and paid Plus and Pro plans, with Pulse Pro adding extended warranty and advance hardware replacement.",
    },
    {
      question: "Can GS IT support our Neat rooms after installation?",
      answer:
        "Yes. We hand over each room with documentation and offer ongoing support, including Neat Pulse management. Clients on a GS IT AV support agreement get a 10-minute remote response on critical issues.",
    },
  ],
};

// Same "Plan your Neat rooms" form as the category page, sent as "Neat partner page"
export const enquiryData: EnquiryTabsData = {
  ...categoryEnquiry,
  note: "Clicked Enquire on a Neat family? The form is already filled in with what you picked.",
  page: "neat-partner-dubai",
  hidden: { source: "Neat partner page" },
  image: `${IMG}/neat-partner-dubai-cta-banner.webp`,
};

export const footNote =
  "Neat, Neat Bar, Neat Board, Neat Pad, Neat Center, Neat Pulse and Neat Open are trademarks of Neat.no AS. Microsoft Teams, Zoom and Google Meet are trademarks of their respective owners.";

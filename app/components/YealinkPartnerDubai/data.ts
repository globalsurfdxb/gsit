import { portfolioData } from "@/app/components/common/data";
import { yealinkBadge } from "@/app/components/YealinkVideoConferencing/data";

const IMG = "/assets/images/yealink-partner-dubai";
const DEMO_URL = "/yealink-product-demo";
const CONTACT_URL = "/contact-it-services-dubai";

export const bannerData = {
  badge: yealinkBadge,
  tag: "Authorized Yealink reseller in Dubai",
  heading: "Yealink Partner in Dubai\nfor Video Conferencing",
  highlightLast: 3,
  description:
    "One partner. Every Yealink space. GS IT is a Yealink Gold Video Conferencing Partner bringing video rooms and desk calling together for organizations across the UAE, with one team that owns the result long after go-live.",
  backgroundImage: `${IMG}/banner.jpeg`,
  mobbanner: `${IMG}/banner.webp`,
  buttons: [
    { text: "Explore products", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Contact us", icon: "", bgButton: "bg-white", dark: false, href: CONTACT_URL },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "delivering IT and AV in the UAE" },
    { value: `${portfolioData.clients}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: `${portfolioData.google_score}`, desc: "Google rating" },
  ],
};

export const overviewData = {
  tag: "Why Yealink",
  heading: "One Brand from the Desk\nto the Boardroom",
  highlightLast: 3,
  subhead:
    "Yealink is used in more than 140 countries and regions. One brand for rooms and desks gives your IT team a single support path for most devices.",
  data: [
    {
      variant: "photo",
      image: `${IMG}/overview.jpg`,
      alt: "Colleagues on a video call with Yealink devices",
      title: "Same Experience in Every Room",
      dim: "Huddle spaces and boardrooms",
      text: ["Every room runs the same Teams or Zoom Rooms interface, so joining feels familiar."],
    },
    {
      variant: "dark",
      big: "No.1",
      title: "In SIP Phone Shipments",
      dim: "Worldwide market share",
      text: ["Yealink ranks first in global market share of SIP phone shipments, according to Frost & Sullivan (2023)."],
    },
    {
      variant: "light",
      title: "Used in 140+ Countries",
      dim: "Voice, video and collaboration",
      text: [
        "Yealink devices work with Microsoft Teams, Zoom and most SIP phone platforms, so UAE offices can add the hardware without changing the systems they use.",
        "Yealink says one in every 500 people on earth owns or uses one of its products.",
      ],
    },
  ],
};

export const rangeData = {
  tag: "The Yealink range we supply",
  heading: "Four Yealink Families,\nMatched to Each Space",
  highlightLast: 4,
  subhead: "Most offices use all four: video in the rooms, control and sharing around them, and headsets and phones at the desks.",
  data: [
    {
      media: "photo",
      image: `${IMG}/room-systems1.jpg`,
      alt: "Boardroom with dual displays, touch panel and table microphones",
      tag: "Video conferencing",
      title: "MeetingBar and MVC Room Systems",
      points: [
        "MeetingBar: camera, microphones, speakers and compute in one Android bar, from huddle to medium rooms",
"MVC (Teams) and ZVC (Zoom) Windows kits for small to large rooms, boardrooms and training",
"Expansion microphones and touch panels for larger tables",
      ],
      fitLabel: "Best for",
      fit: "any room that runs Teams or Zoom calls every day.",
      links: [{ text: "Video conferencing systems", href: "/yealink-video-conferencing-systems" }],
    },
    {
      media: "product",
      image: `${IMG}/room-panel1.jpg`,
      alt: "Yealink room scheduling panel showing a booked meeting",
      tag: "Room devices",
      title: "Room Control, Sharing and Booking",
      points: [
        "Touch consoles: CTP25, MTouch Plus and MTouch Plus-MB (MeetingBoard) for one-tap join",
"CT200 and CT300 navigators to control AV-over-IP devices and room equipment",
"RoomCast E2 shares four screens in 4K; WPP30 and PA20 for one-tap casting",
"RoomPanel booking panels at the door, with LED room status",
      ],
      fitLabel: "Best for",
      fit: "offices where rooms are hard to book, slow to start or hard to present in.",
      links: [
        { text: "Touch consoles", href: "/yealink-touch-consoles" },
        { text: "Wireless presentation", href: "/yealink-wireless-presentation-system" },
        { text: "Room scheduling", href: "/yealink-room-scheduling" },  ],
    },
    {
      media: "product",
      image: `${IMG}/headset1.jpg`,
      alt: "Yealink wireless headset on its charging stand",
      tag: "Personal audio",
      title: "Headsets & Speakerphones",
      points: [
        "Bluetooth and DECT headsets for open-plan desks and calls on the move",
"Portable speakerphones for small rooms without a fixed system",
"Teams and Zoom certified models available",
      ],
      fitLabel: "Best for",
      fit: "hybrid staff who take calls from the desk, home and huddle rooms.",
      links: [{ text: "Headsets and speakerphones", href: "/yealink-headsets-and-speakerphones" }],
    },
    {
      media: "product",
      image: `${IMG}/ip-phone1.jpg`,
      alt: "Yealink colour touchscreen IP desk phone",
      tag: "Desk telephony",
      title: "IP & DECT Phones",
      points: [
        "SIP desk phones cover reception, executive and general staff needs.",
"Teams phones and DECT cordless phones are also available.",
"SIP phones work with most IP PBX and cloud phone systems.",
      ],
      fitLabel: "Best for",
      fit: "receptions, front desks and call-heavy roles.",
      links: [
        { text: "IP phones", href: "/yealink-ip-phones" },
        { text: "Accessories", href: "/yealink-accessories" },
      ],
    },
  ],
  platforms: {
    strong: "Yealink works with",
    text: "the major meeting, calling and calendar platforms.",
    chips: ["Microsoft Teams", "Zoom", "SIP and IP PBX", "Microsoft 365 calendars", "Google Calendar"],
  },
};

export const servicesData = {
  tag: "What GS IT delivers",
  heading: "Yealink Integration\nwith Your Current Systems",
  highlightLast: 4,
  subhead: "We connect Yealink devices to Teams, Zoom, Microsoft 365, Google Calendar and your phone system.",
  data: [
    { icon: "Monitor", title: "Teams & Zoom Room Setup", description: "Every room joins calls from its own Teams or Zoom Rooms account." },
    { icon: "CalendarDays", title: "Room Booking & Calendars", description: "Panels pull live bookings from Microsoft 365, Exchange or Google." },
    { icon: "Phone", title: "Phone System Integration", description: "Desk phones register to Teams or to the IP PBX you already run." },
    { icon: "MonitorCheck", title: "Device Management Setup", description: "Monitoring is configured so IT can spot offline devices before users do." },
  ],
};

export const traitsData = {
  tag: "Yealink product characteristics",
  heading: "Enterprise Features\nat Value-for-Money Pricing",
  highlightLast: 3,
  subhead: "Yealink pairs enterprise-grade video, audio and device management with pricing that scales across an office.",
  data: [
    {
      icon: "CircleDollarSign",
      title: "Built to Fit the Budget",
      description: "Certified room systems priced to equip every room, not just the boardroom.",
      highlight: true,
    },
    { icon: "Webcam", title: "All-in-One Design", description: "No separate PC or camera to wire: the MeetingBar packs everything into one unit." },
    { icon: "ShieldCheck", title: "Certified for Teams & Zoom", description: "Most product lines include Teams or Zoom certified versions, so calls work out of the box." },
    { icon: "ScanFace", title: "AI Video & Audio", description: "On supported models, the camera follows whoever is talking and AI filters out background noise." },
    { icon: "SlidersHorizontal", title: "Open SIP & Easy Setup", description: "SIP phones register to most IP PBX and cloud platforms, and can be provisioned in bulk." },
    { icon: "MonitorCheck", title: "Central Device Management", description: "Admins can push firmware and spot faults remotely, without visiting each room." },
  ],
};

export const procedureData = {
  tag: "Deployment procedure",
  heading: "Our Deployment Process\nfor Yealink Rooms & Devices",
  highlightLast: 5,
  subhead: "Five steps from room survey to handover, with your sign-off before any hardware is ordered.",
  data: [
    { title: "Room Survey", text: "We record each room's size, displays, acoustics and network." },
    { title: "On-Site Demo", text: "See a working system on your own Teams or Zoom account, in your room.", highlight: true },
    { title: "Proposal & Approval", text: "You sign off on the detailed scope and timeline before hardware is supplied." },
    { title: "Installation & Testing", text: "Our technicians mount the hardware, run cabling and test call quality." },
    { title: "Handover", text: "Your team is trained on the system, with full documentation to keep." },
  ],
};

export const whyData = {
  tag: "Why GS IT",
  heading: "One Partner\nfor Every Layer of Your IT",
  highlightLast: 6,
  subhead:
    "A Yealink room relies on the display, network, calendar and meeting platform. We cover all four, so you work with one partner for the whole setup.",
  data: [
    { icon: "Layers", title: "One Partner for All Room Technology", text: "In-house teams cover IT, AV, ELV, cyber security and physical security." },
    { icon: "ShieldCheck", title: "Warranty Claims & Replacements", text: "While units are under warranty, we raise claims and arrange replacements." },
    { icon: "ClipboardList", title: "Licensing & Renewals", text: "License expiry dates are tracked for AMC clients, with renewals handled before they lapse." },
  ],
  stats: [
    { value: "98%", text: "of clients return after their first project" },
    { value: "15 min", text: "response on critical issues under an AMC" },
    { value: `${portfolioData.employees}+`, text: "in-house specialists in IT, AV, ELV and security" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked\nQuestions on Yealink",
  highlightLast: 3,
  faqData: [
    {
      question: "Is GS IT an authorized Yealink partner in Dubai?",
      answer:
        "Yes. GS IT is a Yealink Gold Video Conferencing Partner for 2026 and an authorized Yealink reseller in Dubai. We supply genuine Yealink products with the full manufacturer warranty and install them across the UAE.",
    },
    {
      question: "How do you handle warranty claims?",
      answer:
        "During the manufacturer warranty period, GS IT manages claims and replacements with Yealink on your behalf. After the warranty ends, support for faulty units can be covered under an optional Annual Maintenance Contract (AMC).",
    },
    {
      question: "Is Yealink stock available in the UAE?",
      answer:
        "Availability depends on the model and quantity. We confirm availability and delivery timelines in the proposal, and hardware is supplied only after you approve it.",
    },
    {
      question: "Do you offer pricing for multi-site projects?",
      answer: "Yes. We supply Yealink at competitive pricing and prepare volume quotes for projects that cover several offices or sites.",
    },
    {
      question: "Should we choose a MeetingBar or an MVC room kit?",
      answer:
        "MeetingBars combine the camera, audio and compute in one Android device and suit huddle, small and medium rooms. MVC and ZVC kits run on Windows with separate cameras and microphones. They come in kits for small, medium and large rooms, and they suit boardrooms and spaces that need extra cameras or microphones. We confirm the right fit during the room survey and demo.",
    },
    {
      question: "Does Yealink work with Microsoft Teams and Zoom?",
      answer:
        "Yes. MeetingBars are certified for Microsoft Teams Rooms and Zoom Rooms. MVC kits run Microsoft Teams Rooms on Windows, and ZVC kits run Zoom Rooms. Many Yealink headsets and desk phones also have Teams or Zoom certified versions.",
    },
    {
      question: "Do you supply room booking panels and wireless presentation systems?",
      answer:
        "Yes. We supply and install Yealink RoomPanel booking panels and RoomCast wireless presentation systems. We connect the panels to your Microsoft 365, Exchange or Google calendar, depending on the panel version.",
    },
    {
      question: "Do you also supply Yealink phones and headsets?",
      answer:
        "Yes. We supply Yealink IP and DECT phones, headsets and speakerphones. We connect the phones to Teams or to most existing IP PBX and cloud phone systems, and we set up headsets and speakerphones for Teams, Zoom and other calling apps.",
    },
    {
      question: "Can we see Yealink before we buy?",
      answer: "Yes. We bring a working system to your office and demo it in your own meeting room. Hardware is supplied only after you approve the proposal.",
    },
    {
      question: "Is ongoing support included?",
      answer:
        "Not by default. Ongoing support is available under an optional Annual Maintenance Contract (AMC). It covers firmware updates, user queries and fault resolution, with a 15-minute response on critical issues. AMC clients also get license and warranty tracking, with renewals handled for them.",
    },
  ],
};

export const ctaData = {
  tag: "Get started",
  heading: "Find the Right Yealink\nSolution for Your Space",
  highlightLast: 4,
  image: `${IMG}/cta.jpg`,
  steps: [
    "Tell us how many rooms you have and how they are used.",
    "We bring a working system and demo it on your Teams or Zoom account.",
    "You receive a per-room proposal, and no hardware is supplied until you approve it.",
  ],
  button: { text: "Book demo", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: DEMO_URL },
};

export const footNote = "Yealink is a trademark of Yealink Network Technology Co., Ltd. Microsoft Teams and Zoom are trademarks of their respective owners.";

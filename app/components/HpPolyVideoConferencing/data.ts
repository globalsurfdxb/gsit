import { portfolioData } from "@/app/components/common/data";
import type { FilterCatalogueData } from "@/app/components/common/Sections/FilterCatalogue";
import type { TechMediumTableData } from "@/app/components/common/TableComparison/CompareTable";
import catalogue from "./catalogue.json";

// HP Poly video conferencing category page (/hp-poly-video-conferencing), from the HP Poly pages handoff
// (pages/hp-poly-video-conferencing.html). catalogue.json holds the 19 product cards and the FAQs as extracted from it.
// No product pages yet, so every card shows "Enquire" (to the contact page) instead of a product link.

const IMG = "/assets/images/hp-poly";
export const PAGE_PATH = "/hp-poly-video-conferencing";
export const CONTACT_URL = "/contact-it-services-dubai";
export const PHONES_URL = "/hp-poly-phones";
export const AV_AMC_URL = "/av-annual-maintenance-contract";

export const seo = {
  title: "HP Poly Video Conferencing Dubai | Studio X & V | GS IT",
  description:
    "HP Poly video conferencing in Dubai: Studio X and V video bars, G7500, Room Compute, cameras and mics. Supplied, installed and supported by GS IT.",
  image: `${IMG}/hp-poly-video-conferencing-og.jpg`,
};

export const bannerData = {
  crumbs: [{ label: "GS IT Store", href: "/" }, { label: "Video Conferencing" }, { label: "HP Poly" }],
  tag: "HP Poly partner in Dubai",
  heading: "HP Poly Video Conferencing\n in Dubai",
  highlightLast: 2,
  description:
    "HP Poly video conferencing systems for every room size in Dubai and across the UAE: Studio X and Studio V video bars, modular systems for boardrooms, and the cameras, microphones and controllers around them. GS IT supplies, installs and supports the full range, and demos it in your own room before you buy.",
  backgroundImage: `${IMG}/hp-poly-video-conferencing-hero.webp`,
  mobbanner: `${IMG}/hp-poly-video-conferencing-mob-banner.jpeg`,
  buttons: [
    { text: "Explore products", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#catalogue" },
    { text: "Contact us", icon: "", bgButton: "bg-white", dark: false, href: CONTACT_URL },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "delivering IT and AV in the UAE" },
    { value: `${portfolioData.clients}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
  ],
};

export const waysData = {
  tag: "How HP Poly rooms work",
  heading: "Three ways to run\n an HP Poly meeting room",
  highlightLast: 4,
  subhead:
    "The right setup depends on how the room meets: one platform every day, guests who bring their own meetings, or a large room that needs separate cameras and microphones.",
  data: [
    {
      kicker: "Simplest",
      title: "All-in-one video bar",
      text: "A Studio X bar puts the camera, microphones, speakers and meeting app in one device under the display.",
      points: ["No room PC to manage", "Teams Rooms, Zoom Rooms or Google Meet", "Huddle rooms to large rooms"],
      link: { text: "See Studio X bars", href: "#catalogue" },
    },
    {
      kicker: "Most flexible",
      title: "USB video bar",
      text: "A Studio V bar connects to a laptop or a Studio Room Compute PC, which runs the meeting on any platform.",
      points: ["BYOD for guests and client calls", "Windows Teams Rooms with Room Compute", "Lower cost per room"],
      link: { text: "See Studio V bars", href: "#catalogue" },
    },
    {
      kicker: "Most scalable",
      title: "Modular room system",
      text: "A G7500 or Studio G62 connects separate cameras, table or ceiling microphones and touch controllers.",
      points: ["PTZ and dual-lens cameras", "Many microphones on long tables", "Boardrooms and training rooms"],
      link: { text: "See modular systems", href: "#catalogue" },
    },
  ],
};

export const catalogueData: FilterCatalogueData = {
  tag: "HP Poly video conferencing range",
  heading: "HP Poly video conferencing\n product range",
  highlightLast: 2,
  subhead: "Every system below is available through GS IT. Not sure which fits? We confirm it during the room survey and demo.",
  sidebarTitle: "Filters",
  noun: "products",
  emptyText: "No systems match these filters.",
  groups: [
    {
      key: "type",
      title: "Product type",
      options: [
        { value: "aio", label: "All-in-one video bars" },
        { value: "usb", label: "USB video bars" },
        { value: "modular", label: "Modular room systems" },
        { value: "camera", label: "Cameras" },
        { value: "audio", label: "Microphones and audio" },
        { value: "control", label: "Touch controllers" },
      ],
    },
    {
      key: "platform",
      title: "Platform",
      options: [
        { value: "teams", label: "Microsoft Teams" },
        { value: "zoom", label: "Zoom" },
        { value: "meet", label: "Google Meet" },
        { value: "byod", label: "BYOD / USB" },
      ],
    },
    {
      key: "room",
      title: "Room size",
      options: [
        { value: "huddle", label: "Huddle room" },
        { value: "small", label: "Small room" },
        { value: "medium", label: "Medium room" },
        { value: "large", label: "Large room" },
      ],
    },
  ],
  products: catalogue.products.map((p) => ({
    id: p.id,
    tag: p.tag,
    extraTags: p.pills,
    title: p.title,
    description: p.text,
    image: p.image,
    enquireHref: CONTACT_URL,
    specs: [...(p.rooms ? [{ label: p.roomsLabel || "Rooms", value: p.rooms }] : []), ...p.specs],
    filters: { type: p.type, platform: p.platform, room: p.room },
  })),
};

// Used by the page's ItemList structured data
export const itemList = catalogue.products.map((p) => ({ name: p.title, anchor: `#${p.id}`, image: p.image }));

export const featuresData = {
  tag: "Key features",
  heading: "What every HP Poly room\n has in common",
  highlightLast: 3,
  subhead: "From a USB bar in a huddle room to a multi-camera boardroom.",
  data: [
    {
      icon: "Camera",
      title: "4K cameras",
      description: "20 MP 4K sensors on Studio X and V bars, dual-camera models for wide rooms, and 12x optical zoom on the E60.",
    },
    {
      icon: "ScanFace",
      title: "DirectorAI framing",
      description: "The camera frames the group, follows the speaker and can show each person in their own frame.",
    },
    {
      icon: "AudioLines",
      title: "NoiseBlockAI and Acoustic Fence",
      description: "Typing, paper and corridor noise stay out of the call, and voices outside the meeting zone are ignored.",
    },
    {
      icon: "MousePointerClick",
      title: "One-touch join",
      description: "A TC10 or TC8 on the table shows the day's meetings. Tap once to join, share content or move the camera.",
    },
    {
      icon: "MessagesSquare",
      title: "Teams, Zoom and Google Meet",
      description: "Certified for the major platforms, with USB models that work with any meeting app on a laptop.",
    },
    {
      icon: "LayoutDashboard",
      title: "Managed with HP Poly Lens",
      description: "Firmware, room status and usage insights for every HP Poly room from one cloud console.",
    },
  ],
};

export const replacedData: TechMediumTableData = {
  tag: "Replaced models",
  heading: "Older Poly room systems\n and their replacements",
  highlightLast: 3,
  subhead:
    "These models are no longer on HP Poly's Middle East line-up. We quote the current replacement for new rooms and keep existing units running under support.",
  columns: [
    { key: "old", label: "Older model" },
    { key: "now", label: "Current HP Poly replacement" },
    { key: "change", label: "What changes" },
  ],
  rows: [
    { old: "Poly Studio X30", now: "HP Poly Studio X32", change: "Same small-room role, newer camera and VideoOS support" },
    { old: "Poly Studio X50", now: "HP Poly Studio X52", change: "20 MP 4K camera for medium rooms" },
    { old: "Poly Studio X70", now: "HP Poly Studio X72", change: "Dual 4K cameras for large rooms" },
    { old: "Poly Studio (USB) in BYOD rooms", now: "HP Poly Studio V12 or V52", change: "4K camera and DirectorAI on a USB bar" },
    { old: "Polycom RealPresence Group series", now: "HP Poly G7500", change: "Modular system with built-in video apps" },
  ],
};

export const procedureData = {
  tag: "Deployment procedure",
  heading: "See it working in your room\n before you buy anything",
  highlightLast: 4,
  subhead: "Procurement starts only after you have seen the demo and agreed the proposal.",
  data: [
    { title: "Room survey", text: "Room size, displays, acoustics, network and how each space is used." },
    { title: "On-site demo", text: "A working HP Poly system in your room, on your Teams or Zoom account." },
    { title: "Proposal", text: "System per room, scope and timeline. Procurement begins only on your approval." },
    { title: "Installation", text: "Mounting, cabling, room accounts, controllers and network, then testing." },
    { title: "Handover and support", text: "User walkthrough, documentation and AV support and maintenance." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "HP Poly video conferencing\n questions answered",
  highlightLast: 2,
  faqData: catalogue.faq,
};

export const ctaData = {
  tag: "Get started",
  heading: "Book an HP Poly demo\n in your own meeting room",
  highlightLast: 5,
  image: `${IMG}/hp-poly-video-conferencing-cta-banner.webp`,
  steps: [
    "Tell us how many rooms you have and how they are used.",
    "We bring a working system and demo it on your Teams or Zoom account.",
    "You get a per-room proposal. Nothing is ordered until you agree.",
  ],
  button: { text: "Book a demo", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: CONTACT_URL },
};

export const footNote = "HP, Poly and the Poly logo are trademarks of HP Inc.";

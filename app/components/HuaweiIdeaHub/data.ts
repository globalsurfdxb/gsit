import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { FilterCatalogueData } from "@/app/components/common/Sections/FilterCatalogue";
import type { OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { IH_IMG, IH_STORE } from "@/app/components/HuaweiProduct/products/ideahub-shared";
import { contactData } from "@/app/components/common/data";

// Generated from huawei-partner-dubai/huawei-ideahub-interactive-display-products/index.html

const BANNER = "/assets/images/huawei/ideahub-hero.webp";
const store = (slug: string) => `${IH_STORE}/${slug}`;
const img = (slug: string) => `${IH_IMG}/${slug}.webp`;

export const seo = {
  title: "Huawei IdeaHub Interactive Displays in Dubai | GS IT",
  description: "Huawei IdeaHub meeting boards, interactive whiteboards and classroom displays from GS IT in Dubai, with room design, installation and support.",
  image: "/assets/images/huawei/og/og-huawei-ideahub-interactive-display-products.jpg", // 1200 x 630 social card
  imageAlt: "Huawei IdeaHub meeting boards and smart displays, GS IT",
};

export const bannerData = {
  badge: { label: "Huawei partner in Dubai", logo: "/assets/images/huawei/huawei-logo.svg", alt: "Huawei" },
  crumbs: [{ label: "GS IT Store", href: "/" }, { label: "Interactive displays" }, { label: "Huawei" }],
  tag: "Huawei IdeaHub",
  heading: "Huawei IdeaHub\n meeting boards and smart displays",
  highlightLast: 5,
  description: "Current Huawei IdeaHub boards for meeting rooms, executive offices, open areas and classrooms: camera, microphones, speakers, whiteboard and wireless sharing in one screen. GS IT designs the room, installs the board and supports it after go-live.",
  backgroundImage: BANNER,
  mobbanner: BANNER,
  buttons: [
    { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Get a quote", icon: "", bgButton: "bg-white", dark: false, href: enq("quote", { src: "Hero: Get a quote" }) },
  ],
  points: [
    { value: "16 ms", desc: "writing latency" },
    { value: "24 mics", desc: "15 m pickup on ES3 and S3" },
    { value: "5x zoom", desc: "4K dual-lens camera" },
  ],
};

export const whyData: BentoData = {
  tag: "Why Huawei IdeaHub",
  heading: "One screen runs\n the whole meeting",
  highlightLast: 3,
  subhead: "Meetings start late when people fight with cables, adapters and a camera nobody can find. IdeaHub puts the camera, microphones, speakers, whiteboard and wireless sharing in one device, so meetings start when people sit down.",
  data: [
    {
      variant: "light",
      big: "24 mics",
      title: "Clear audio across the room",
      dim: "15 m pickup on ES3 and S3",
      text: ["A 24-microphone array picks up voices up to 15 m away, and AI noise reduction filters out over 300 types of noise on the ES3."],
    },
    {
      variant: "light",
      title: "Bring your own meeting",
      dim: "Your meeting app, the room's camera",
      text: ["Start a Zoom, Teams or Webex call on your laptop and move it to the IdeaHub camera, microphones and speakers."],
    },
    {
      variant: "dark",
      title: "One-tap sharing",
      dim: "No cables, no codes",
      text: ["Share from a phone, laptop or tablet over Wi-Fi Direct, without joining the company network.", "The ES3 shows up to 9 devices on screen at once."],
    },
  ],
};

export const catalogueData: FilterCatalogueData = {
  tag: "IdeaHub range",
  heading: "Huawei IdeaHub\n boards and displays",
  highlightLast: 3,
  subhead: "Filter by use, camera and meeting type. Current series only: earlier generations such as IdeaHub S2 and ES2 are left out, and we recommend their replacements.",
  sidebarTitle: "Filter IdeaHub boards",
  noun: "Huawei IdeaHub series",
  emptyText: "No IdeaHub boards match these filters.",
  linkLabel: "View product",
  helpCard: {
    tag: "Need help?",
    title: "Not sure which IdeaHub?",
    text: "Tell us your room sizes, how you meet and which platforms you use. A GS IT AV engineer will recommend the right board and size for each room.",
    button: { text: "Talk to an expert", href: enq("quote", { src: "Listing: Talk to an expert" }) },
  },
  quick: {
    group: "use",
    label: "Use",
    all: "All",
    options: [
      { value: "meet", label: "Meetings" },
      { value: "board", label: "Whiteboard" },
      { value: "edu", label: "Classrooms" },
    ],
  },
  groups: [
    {
      key: "use",
      title: "Use",
      options: [
        { value: "meet", label: "Video meetings" },
        { value: "board", label: "Whiteboard and sharing" },
        { value: "edu", label: "Classrooms" },
      ],
    },
    {
      key: "cam",
      title: "Built-in camera",
      options: [
        { value: "dual", label: "4K dual-lens, 5x zoom" },
        { value: "single", label: "4K" },
        { value: "hd", label: "HD" },
      ],
    },
    {
      key: "mt",
      title: "Meetings",
      options: [
        { value: "onprem", label: "On-premises video" },
        { value: "cloud", label: "Cloud meetings" },
        { value: "byom", label: "Bring your own meeting" },
      ],
    },
  ],
  products: [
    {
      tag: "Flagship, professional video",
      title: "IdeaHub ES3",
      description: "Flagship meeting board for boardrooms that need on-premises video conferencing as well as cloud meetings.",
      image: img("ideahub-es3"),
      href: store("ideahub-es3"),
      specs: [{ label: "Sizes", value: "65, 75 and 86 inch" }, { label: "Camera", value: "4K dual-lens, 5x zoom" }, { label: "Audio", value: "24 mics, 15 m pickup; 70 W speakers" }, { label: "Meetings", value: "On-premises 4K, Huawei Cloud, Zoom, Teams" }],
      filters: { use: ["meet", "board"], cam: ["dual"], mt: ["onprem", "cloud", "byom"] },
      enquireHref: enq("quote", { model: "IdeaHub ES3", src: "Card: IdeaHub ES3" }),
    },
    {
      tag: "Flagship, cloud meetings",
      title: "IdeaHub S3",
      description: "Flagship meeting board for executive offices and meeting rooms that run cloud meetings and bring-your-own-meeting.",
      image: img("ideahub-s3"),
      href: store("ideahub-s3"),
      specs: [{ label: "Sizes", value: "65, 75 and 86 inch" }, { label: "Camera", value: "4K dual-lens, 5x zoom" }, { label: "Audio", value: "24 mics, 15 m pickup; 70 W speakers" }, { label: "Power out", value: "66 W Type-C" }],
      filters: { use: ["meet", "board"], cam: ["dual"], mt: ["cloud", "byom"] },
      enquireHref: enq("quote", { model: "IdeaHub S3", src: "Card: IdeaHub S3" }),
    },
    {
      tag: "Everyday meeting rooms",
      title: "IdeaHub B3",
      description: "All-in-one board for regular meeting rooms, open areas and training rooms, with a 4K camera and 1080p cloud meetings.",
      image: img("ideahub-b3"),
      href: store("ideahub-b3"),
      specs: [{ label: "Sizes", value: "65, 75 and 86 inch" }, { label: "Camera", value: "4K" }, { label: "Audio", value: "6 mics, 10 m pickup; 4 speakers, 30 W" }, { label: "System", value: "8-core, 8 GB RAM, 64 GB" }],
      filters: { use: ["meet", "board"], cam: ["single"], mt: ["cloud", "byom"] },
      enquireHref: enq("quote", { model: "IdeaHub B3", src: "Card: IdeaHub B3" }),
    },
    {
      tag: "Whiteboard and sharing",
      title: "IdeaHub Board 3 Pro",
      description: "Interactive whiteboard with wireless 4K sharing, for discussion areas, training rooms, stores and hotel lobbies.",
      image: img("ideahub-board-3-pro"),
      href: store("ideahub-board-3-pro"),
      specs: [{ label: "Sizes", value: "65, 75 and 86 inch" }, { label: "Screen", value: "4K soft light, optical anti-blue light" }, { label: "Writing", value: "16 ms latency" }, { label: "Camera", value: "None built in" }],
      filters: { use: ["board"], cam: [], mt: [] },
      enquireHref: enq("quote", { model: "IdeaHub Board 3 Pro", src: "Card: IdeaHub Board 3 Pro" }),
    },
    {
      tag: "Education",
      title: "IdeaHub K3",
      description: "Classroom display with a 4K eye-care screen, HD camera and smooth writing, for schools and universities.",
      image: img("ideahub-k3"),
      href: store("ideahub-k3"),
      specs: [{ label: "Sizes", value: "65, 75 and 86 inch" }, { label: "Screen", value: "4K soft light, TÜV eye-comfort certified" }, { label: "Camera", value: "HD, ultra-wide" }, { label: "Sharing", value: "Wi-Fi Direct, no network needed" }],
      filters: { use: ["edu"], cam: ["hd"], mt: [] },
      enquireHref: enq("quote", { model: "IdeaHub K3", src: "Card: IdeaHub K3" }),
    },
  ],
};

export const managementData: OptionCardsData = {
  tag: "Management",
  heading: "Run every room\n from one place",
  highlightLast: 3,
  subhead: "How you manage IdeaHub depends on how many rooms you run. We set up the option that fits and document it for your team.",
  data: [
    { kicker: "Many rooms", title: "IdeaManager", text: "Huawei's platform configures, upgrades and switches off every IdeaHub remotely, in batches." },
    { kicker: "Each board", title: "IdeaCare", text: "One-click diagnostics find and fix common faults without a site visit." },
    { kicker: "Ongoing", title: "Managed by GS IT", text: "Updates, health checks and on-site help under a GS IT AMC contract." },
  ],
};

export const useCasesData: FeatureGridData = {
  tag: "Use cases",
  heading: "Where IdeaHub\n fits your business",
  highlightLast: 3,
  subhead: "Most projects start with the main meeting rooms and extend to the rest of the office.",
  data: [
    { icon: "<rect x=\"3\" y=\"6\" width=\"13\" height=\"12\" rx=\"2\"/><path d=\"M16 10l5-3v10l-5-3z\"/>", title: "Meeting rooms", description: "Video meetings with camera, mics and speakers built in." },
    { icon: "<path d=\"M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6\"/>", title: "Boardrooms and executive offices", description: "ES3 and S3 with dual-lens camera and 15 m pickup." },
    { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/>", title: "Open areas and huddle spaces", description: "Quick sharing and whiteboarding without booking a room." },
    { icon: "<path d=\"M4 20l4-1 11-11-3-3L5 16z\"/><path d=\"M14 6l3 3\"/>", title: "Training rooms", description: "Write, annotate and save notes by QR code." },
    { icon: "<path d=\"M2 9l10-5 10 5-10 5z\"/><path d=\"M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5\"/>", title: "Classrooms", description: "IdeaHub K3 for teaching, with eye-care screens." },
    { icon: "<path d=\"M3 4h2l2.4 11h11l2-8H6.2\"/><circle cx=\"9\" cy=\"20\" r=\"1.5\"/><circle cx=\"18\" cy=\"20\" r=\"1.5\"/>", title: "Retail and hospitality", description: "Board 3 Pro for product selection and guest service." },
  ],
};

export const procedureData = {
  tag: "How we deliver",
  heading: "From room survey\n to supported meeting room",
  highlightLast: 4,
  subhead: "Every step ends with a clear output, so you know where the project stands.",
  data: [
    { title: "Survey", text: "Room sizes, seating, lighting, network and the meeting platforms you use." },
    { title: "Design", text: "Board model, size, mounting and any extra audio in one proposal." },
    { title: "Install", text: "Wall or stand mounting, cabling and network setup." },
    { title: "Configure", text: "Meeting apps, sharing and IdeaManager, tested in every room." },
    { title: "Support", text: "Updates, training and on-site help after go-live." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Huawei IdeaHub\n questions answered",
  highlightLast: 2,
  faqData: [
    { question: "Which IdeaHub do I need?", answer: "Boardrooms that use on-premises video conferencing suit the ES3. Rooms that use cloud meetings suit the S3, or the B3 for everyday rooms. Discussion areas without video suit the Board 3 Pro, and classrooms suit the K3." },
    { question: "Does IdeaHub work with Zoom and Microsoft Teams?", answer: "Yes. The ES3 supports Zoom and Teams for cloud meetings, and every meeting board supports bring-your-own-meeting: start the call on your laptop and use the IdeaHub camera, mics and speakers. Huawei Cloud Meeting runs natively." },
    { question: "Which screen size fits my room?", answer: "It depends on the room depth and seating. 65-inch boards suit small rooms, and 75 or 86-inch boards suit larger meeting rooms and classrooms. We confirm the size during the room survey." },
    { question: "Can guests share their screen without joining our network?", answer: "Yes. IdeaHub boards support Wi-Fi Direct projection, so guests share from a phone or laptop without connecting to your company network." },
    { question: "Why don't I see the IdeaHub S2 here?", answer: "We list current series only, so you don't buy into a range being phased out. If you run IdeaHub S2 or ES2, we can still support it and plan the upgrade." },
    { question: "Do you install and support IdeaHub?", answer: "Yes. GS IT is a Huawei partner in Dubai. We survey the room, install and configure the IdeaHub, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
  ],
};

// Quote form: the hero, catalogue cards and help card open its tabs (prefilled with the series picked)
export const enquiryData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Plan your meeting rooms\n with an AV engineer",
  highlightLast: 4,
  steps: ["Tell us your rooms, sizes and meeting platforms.", "We recommend the IdeaHub model, size and mounting for each room.", "You get a proposal with the design, bill of materials, timeline and quote."],
  note: "Clicked Enquire on a product? The form is already filled in with what you picked.",
  legend: "What do you need?",
  tabs: [
    { value: "quote", label: "New IdeaHub", title: "Request a Huawei IdeaHub quote", pickName: "New IdeaHub", doneName: "Huawei IdeaHub quote", modelField: "model" },
    { value: "replace", label: "Replace existing screens", title: "Plan your meeting room upgrade", pickName: "Replace existing screens", doneName: "meeting room upgrade", modelField: "model" },
    { value: "support", label: "Support", title: "Get support for your IdeaHub", pickName: "Support", doneName: "support" },
  ],
  fields: [
    { name: "model", label: "IdeaHub series", type: "select", show: ["quote", "replace"], full: true, empty: "Not sure, help me choose", options: ["IdeaHub ES3", "IdeaHub S3", "IdeaHub B3", "IdeaHub Board 3 Pro", "IdeaHub K3"] },
    { name: "rooms", label: "Number of rooms", type: "number", show: ["quote", "replace"], placeholder: "1" },
    { name: "screen_size", label: "Screen size", type: "select", show: ["quote", "replace"], empty: "Not sure yet", options: ["65 inch", "75 inch", "86 inch", "Mixed"] },
    { name: "platform", label: "Meeting platform", type: "select", show: ["quote", "replace"], empty: "Select", options: ["Microsoft Teams", "Zoom", "Huawei Cloud Meeting", "On-premises video", "Mixed", "No video meetings"] },
    { name: "timeline", label: "Timeline", type: "select", show: ["quote", "replace"], empty: "Not sure yet", options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Later"] },
    { name: "current_equipment", label: "Current meeting room equipment", type: "text", show: ["replace", "support"], full: true, placeholder: "e.g. IdeaHub S2, TV and webcam, Poly, Logitech, other brand" },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Room sizes, meeting platforms, timeline",
  page: "huawei-ideahub-interactive-display-products",
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "A GS IT AV engineer will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "AV engineer",
  againText: "Send another request",
};

export const footNote = "Huawei, IdeaHub, IdeaShare, IdeaManager and HarmonyOS are trademarks of Huawei Technologies Co., Ltd. Zoom and Microsoft Teams are trademarks of their respective owners.";

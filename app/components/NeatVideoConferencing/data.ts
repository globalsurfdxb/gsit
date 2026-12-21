import { portfolioData, portfolioFormatted, contactData } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { WaysDataType } from "@/app/components/common/Sections/WaysCards";
import type { FilterCatalogueData, FilterProduct } from "@/app/components/common/Sections/FilterCatalogue";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { NEAT_IMG as IMG, NEAT_STORE as STORE } from "@/app/components/NeatProduct/shared";

// Neat category page (/neat-video-conferencing), from the Neat handoff (neat-video-conferencing/index.html).
// Same layout as the Yealink category page, with a filterable catalogue and an enquiry form at the end.

export const seo = {
  url: "/neat-video-conferencing",
  title: "Neat Video Conferencing Dubai | Bars, Boards, Pads | GS IT",
  description:
    "Neat video conferencing in Dubai: Neat Bar, Board, Pad and Center for every room size, on Teams, Zoom or Google Meet. Supplied and installed by GS IT.",
  // Share image: the page's mobile banner
  image: `${IMG}/neat-video-conferencing-mob-banner.jpeg`,
  imageAlt: "Hybrid meeting in a conference room with a Neat Bar under the wall display and a Neat Pad on the table",
};

export const bannerData: FeatureItem = {
  crumbs: [{ label: "GS IT Store" }, { label: "Video Conferencing" }, { label: "Neat" }],
  tag: "Neat partner in Dubai",
  heading: "Neat Video Conferencing\n Systems in Dubai",
  highlightLast: 3,
  description:
    "Neat video conferencing for every room size: video bars, all-in-one boards, touch controllers and the 360° Neat Center. GS IT supplies, installs and supports the full range across the UAE as a Neat partner in Dubai.",
  backgroundImage: `${IMG}/neat-video-conferencing-banner.webp`,
  mobbanner: seo.image,
  buttons: [
    { text: "Explore products", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#catalogue" },
    { text: "Contact us", icon: "", bgButton: "bg-white", dark: false, href: "/contact-it-services-dubai" },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "delivering IT and AV in the UAE" },
    { value: `${portfolioFormatted.clients}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
  ],
};

export const waysData: WaysDataType = {
  tag: "How Neat rooms work",
  heading: "Three ways to run\n a Neat meeting room",
  highlightLast: 4,
  subhead: "The right setup depends on the screen you have, the size of the room, and whether guests bring their own meetings.",
  data: [
    {
      kicker: "Simplest",
      title: "Video bar and Pad",
      text: "A Neat Bar under or above your screen, and a Neat Pad on the table to join in one tap. Runs Teams Rooms or Zoom Rooms natively.",
      points: ["Reuses screens you already have", "One or two screens (three on Bar Pro)", "Small rooms to boardrooms"],
    },
    {
      dark: true,
      kicker: "All in one",
      title: "Neat Board",
      text: "Screen, camera, audio and whiteboard in one touch device, from 32 to 65 inches.",
      points: ["Nothing else to mount at the front", "Active Marker on Board 50 and Pro", "Focus rooms to large rooms"],
    },
    {
      kicker: "Most flexible",
      title: "BYOD",
      text: "A laptop runs any platform and uses the Neat camera and audio over USB-C.",
      points: ["Webex, Meet or a client's platform", "No room licence needed", "Neat Bar BYOD edition for shared spaces"],
    },
  ],
};

const ALL = ["Microsoft Teams", "Zoom", "Google Meet", "BYOD"];
const PLATFORM_KEY: Record<string, string> = { "Microsoft Teams": "teams", Zoom: "zoom", "Google Meet": "meet", BYOD: "byod" };

// One catalogue card; "Enquire" opens the form below with the device picked in "Interested in"
const card = (
  slug: string,
  title: string,
  tag: string,
  type: string,
  rooms: string[],
  platforms: string[],
  image: string,
  description: string,
  room: string,
): FilterProduct => ({
  id: slug,
  tag,
  title,
  description,
  image: `${IMG}/${image}`,
  href: `${STORE}/${slug}`,
  specs: [
    { label: "Platforms", value: platforms.join(", ") },
    { label: "Room", value: room },
  ],
  filters: { ty: [type], rm: rooms, pl: platforms.map((p) => PLATFORM_KEY[p]) },
  enquireHref: enq("rooms", { src: `Catalogue: ${title}`, fields: { interest: title } }),
});

export const catalogueData: FilterCatalogueData = {
  tag: "Neat video conferencing range",
  heading: "Neat video conferencing\n product range",
  highlightLast: 2,
  subhead: "Every device below is available through GS IT. Not sure which fits? We confirm it during the room survey.",
  sidebarTitle: "Filters",
  noun: "devices",
  emptyText: "No Neat device matches these filters. Clear a filter, or ask our team.",
  linkLabel: "View product",
  enquireLabel: "Enquire",
  groups: [
    {
      key: "ty",
      title: "Device type",
      options: [
        { value: "bar", label: "Video bars" },
        { value: "board", label: "All-in-one boards" },
        { value: "pad", label: "Controllers and scheduling" },
        { value: "companion", label: "Companion devices" },
      ],
    },
    {
      key: "rm",
      title: "Room size",
      options: [
        { value: "personal", label: "Focus room or desk" },
        { value: "small", label: "Small room" },
        { value: "medium", label: "Medium room" },
        { value: "large", label: "Large room" },
      ],
    },
    {
      key: "pl",
      title: "Platform",
      options: [
        { value: "teams", label: "Microsoft Teams" },
        { value: "zoom", label: "Zoom" },
        { value: "meet", label: "Google Meet" },
        { value: "byod", label: "BYOD" },
      ],
    },
  ],
  products: [
    card("bar-gen-2", "Neat Bar Gen 2", "Video bar", "bar", ["small", "medium"], ALL, "neat-bar-gen-2-buy-1.webp",
      "All-in-one video bar for small and medium rooms of 2 to 10 people.", "Small and medium rooms, 2 to 10 people"),
    card("bar-pro", "Neat Bar Pro", "Video bar", "bar", ["medium", "large"], ALL, "neat-bar-pro-buy-1.webp",
      "Dual 50 MP camera video bar for medium to large rooms, with 10 m reach.", "Medium to large rooms, 10 m reach"),
    card("board-32", "Neat Board 32", "All-in-one board", "board", ["personal", "small"], ALL, "neat-board-32-buy-1.webp",
      "32-inch 4K touchscreen with camera and audio for focus rooms and desks.", "Focus rooms and personal desks, 2 to 5 people"),
    card("board-50", "Neat Board 50", "All-in-one board", "board", ["small", "medium"], ALL, "neat-board-50-front.webp",
      "50-inch 4K touchscreen with camera, audio and marker for rooms of up to 10.", "Small and medium rooms, up to about 10 people"),
    card("board-pro", "Neat Board Pro", "All-in-one board", "board", ["medium", "large"], ALL, "neat-board-pro-front.webp",
      "65-inch 4K board with dual 50 MP cameras and 10 m reach for larger rooms.", "Medium to large rooms, 10 m reach"),
    card("pad-gen-2", "Neat Pad Gen 2", "Controller and scheduler", "pad", ["personal", "small", "medium", "large"],
      ["Microsoft Teams", "Zoom", "Google Meet"], "neat-pad-gen-2-table.webp",
      "8-inch PoE touch controller or room booking panel for any Neat room.", "Any Neat room: in-room controller or outside-room scheduler"),
    card("pad-pro", "Neat Pad Pro", "Controller and scheduler", "pad", ["personal", "small", "medium", "large"],
      ["Microsoft Teams", "Zoom", "Google Meet"], "neat-pad-pro-buy.webp",
      "10-inch controller and scheduling display with dual mics and edge AI.", "Any Neat room: in-room controller or outside-room scheduler"),
    card("center", "Neat Center", "360° companion device", "companion", ["medium", "large"], ["Microsoft Teams", "Zoom"],
      "neat-center-front.webp",
      "360° camera and 16-mic companion for the middle of wider tables.", "Medium and large rooms, paired with a Neat Bar or Board"),
  ],
};

export const featuresData: FeatureGridData = {
  tag: "Key features",
  heading: "What every Neat room\n has in common",
  highlightLast: 3,
  subhead: "Shared across the Neat range, from a Board 32 on a desk to a Bar Pro in the boardroom.",
  data: [
    {
      icon: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
      title: "50 MP cameras",
      description: "Wide-angle 50 MP cameras with automatic people framing; Pro models add a 70° telephoto lens and 16x hybrid zoom.",
    },
    {
      icon: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
      title: "Room-sized audio",
      description: "End-fire and beamforming microphone arrays with echo cancellation and noise suppression, from 2 m to 10 m reach.",
    },
    {
      icon: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M10 17h4"/>',
      title: "One-tap join",
      description: "A Neat Pad or the board's own touchscreen shows the day's meetings. Tap once to join and share.",
    },
    {
      icon: '<path d="M12 3v14M8 7l4-4 4 4M7 13v2a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2M12 17v4"/>',
      title: "BYOD over USB-C",
      description: "Plug in a laptop to use the room camera and audio for any platform.",
    },
    {
      icon: '<path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 0 1 17.5 18z"/>',
      title: "Neat Pulse management",
      description: "Remote settings, updates and monitoring for every Neat device in one console.",
    },
    {
      icon: '<path d="M12 3v10"/><circle cx="12" cy="16" r="4"/><path d="M16 6h3M16 9h2"/>',
      title: "Room insights",
      description: "Sensors in boards and Pads report air quality, temperature and humidity.",
    },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Neat video conferencing\n questions answered",
  highlightLast: 2,
  faqData: [
    {
      question: "Which Neat device should we choose for each room?",
      answer:
        "Focus rooms and desks suit the Neat Board 32. Rooms of up to about 10 people suit the Neat Bar Gen 2 or Board 50. Larger rooms suit the Neat Bar Pro or Board Pro, with a Neat Center for wide tables. Use the filters, and we confirm the fit during the room survey.",
    },
    {
      question: "Neat Bar or Neat Board?",
      answer:
        "Choose a Neat Bar if the room already has a good screen, or needs two or three displays. Choose a Neat Board if you want the screen, camera, audio and whiteboard in one touch device.",
    },
    {
      question: "Do Neat rooms need a licence?",
      answer:
        "Yes, for native Microsoft Teams Rooms or Zoom Rooms, which are bought from Microsoft or Zoom. BYOD mode, where a laptop runs the meeting, does not need a room licence.",
    },
    {
      question: "Can we mix Neat devices across the office?",
      answer:
        "Yes. Bars, boards and Pads share the same interface and are managed together in Neat Pulse, so most offices use several Neat models matched to room size.",
    },
  ],
};

const PRODUCTS = catalogueData.products.map((p) => p.title);

// "Get started" form: one tab (no picker), "Interested in" filled by each card's Enquire link
export const enquiryData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Plan your Neat rooms\n with GS IT",
  highlightLast: 3,
  steps: [
    "Tell us how many rooms you have and how they are used.",
    "We survey the rooms and match each one to a Neat device.",
    "You get a per-room proposal. Nothing is ordered until you agree.",
  ],
  note: "Clicked Enquire on a device? The form is already filled in with what you picked.",
  legend: "What do you need?",
  tabs: [{ value: "rooms", label: "Neat rooms", title: "Tell us about your rooms", pickName: "Neat rooms", doneName: "Neat" }],
  fields: [
    {
      name: "interest",
      label: "Interested in",
      type: "select",
      show: ["rooms"],
      empty: "Not sure yet",
      groups: [
        { label: "Categories", options: ["Neat video bars", "Neat all-in-one boards", "Neat controllers and scheduling", "Neat companion devices"] },
        { label: "Products", options: PRODUCTS },
      ],
    },
    {
      name: "rooms",
      label: "Number of rooms",
      type: "select",
      show: ["rooms"],
      empty: "Not sure yet",
      options: ["1 room", "2 to 5 rooms", "6 to 15 rooms", "16+ rooms"],
    },
  ],
  linkFields: ["interest"],
  detailsTitle: "Your details",
  messageLabel: "Message (optional)",
  messagePlaceholder: "Room sizes, platform (Teams, Zoom or Google Meet), timeline",
  page: "neat-video-conferencing",
  hidden: { source: "Neat category page" },
  formKey: "neat_enquiry",
  image: `${IMG}/neat-video-conferencing-cta-banner.webp`,
  endpoint: "/api/lets-talk",
  submitText: "Submit enquiry",
  sendingText: "Sending…",
  smallText: "A GS IT AV specialist will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call us on ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "AV specialist",
  againText: "Send another request",
};

export const footNote =
  "Neat, Neat Bar, Neat Board, Neat Pad, Neat Center, Neat Pulse and Neat Open are trademarks of Neat.no AS. Microsoft Teams, Zoom and Google Meet are trademarks of their respective owners.";

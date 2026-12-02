import { portfolioData } from "@/app/components/common/data";
import { yealinkBadge } from "@/app/components/YealinkVideoConferencing/data";
import { yealinkProducts } from "@/app/components/YealinkProduct/products";
import { STORE } from "@/app/components/YealinkProduct/shared";
import type { CataloguePhone } from "@/app/components/common/Sections/PhoneCatalogue";

const DEMO_URL = "/yealink-product-demo";
const CONTACT_URL = "/contact-it-services-dubai";

export const bannerData = {
  badge: yealinkBadge,
  crumbs: [{ label: "Yealink", href: "/yealink-partner-dubai" }, { label: "Room scheduling" }],
  tag: "Yealink Gold Video Conferencing Partner",
  heading: "Yealink Room Scheduling\nin Dubai",
  highlightLast: 2,
  description:
    "Booking panels outside every meeting room, and sensors inside that release rooms nobody is using. GS IT supplies, installs and supports Yealink room scheduling across the UAE.",
  backgroundImage: "/assets/images/yealink-partner-dubai/banner.webp",
  mobbanner: "/assets/images/yealink-partner-dubai/banner.webp",
  buttons: [
    { text: "Explore products", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#catalogue" },
    { text: "Contact us", icon: "", bgButton: "bg-white", dark: false, href: CONTACT_URL },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "delivering IT and AV in the UAE" },
    { value: `${portfolioData.clients}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: `${portfolioData.google_score}`, desc: "Google rating" },
  ],
};

export const waysData = {
  tag: "Choose by room",
  heading: "Which device\n fits each room",
  highlightLast: 3,
  subhead: "Most offices put a panel at every door and add sensors where no-show meetings waste rooms.",
  data: [
    {
      kicker: "Standard meeting rooms",
      title: "RoomPanel E2",
      text: "An 8-inch booking panel with LED status bars, PoE and Bluetooth for room sensors.",
      points: ["8-inch touch screen", "Teams, Zoom and more", "Electrical box or glass mount"],
      link: { text: "View the RoomPanel E2 →", href: `${STORE}/yealink-roompanel-e2` },
    },
    {
      dark: true,
      kicker: "Large rooms and glass walls",
      title: "RoomPanel Plus E2",
      text: "A 10.1-inch panel with mullion mounting and a built-in gateway for room sensors.",
      points: ["10.1-inch touch screen", "Sensor gateway built in", "Mullion, wall or glass"],
      link: { text: "View the RoomPanel Plus E2 →", href: `${STORE}/yealink-roompanel-plus-e2` },
    },
    {
      kicker: "Automatic check-in and release",
      title: "RoomSensor and RoomSensor Pro",
      text: "Sensors that tell the booking system whether the room is really in use.",
      points: ["Battery PIR sensor (RoomSensor)", "AI people counting (Pro)", "Temperature, humidity, light"],
      link: { text: "View the RoomSensor →", href: `${STORE}/yealink-roomsensor` },
    },
  ],
};

// Catalogue cards come from the product registry: room scheduling devices carry a `phoneListing` with a panel or sensor series
const ROOM_SCHEDULING_SERIES = ["panel", "sensor"];
const devices: CataloguePhone[] = Object.values(yealinkProducts)
  .filter((p) => p.phoneListing && !p.phoneListing.disable && [p.phoneListing.series].flat().some((s) => ROOM_SCHEDULING_SERIES.includes(s)))
  .sort((a, b) => a.phoneListing!.order - b.phoneListing!.order)
  .map((p) => {
    const l = p.phoneListing!;
    return { tag: l.tag, title: p.name, text: l.text, image: p.image, href: `${STORE}/${p.slug}`, pills: l.pills, bestFor: l.bestFor, series: l.series, features: l.features };
  });

export const catalogueData = {
  tag: "Yealink room scheduling",
  heading: "Booking panels\n and sensors",
  highlightLast: 2,
  subhead: "The current Yealink room scheduling range, all available through GS IT.",
  filters: {
    seriesTitle: "Type",
    featuresTitle: "Features",
    series: [
      { key: "panel", label: "Booking panels" },
      { key: "sensor", label: "Room sensors" },
    ],
    features: [
      { key: "poe", label: "PoE powered" },
      { key: "battery", label: "Battery powered" },
      { key: "gateway", label: "Sensor gateway" },
    ],
  },
  countLabel: "products",
  bestForLabel: "Best for",
  empty: { text: "No product matches these filters.", link: "Ask us", href: CONTACT_URL },
  data: devices,
};

export const featuresData = {
  tag: "Key features",
  heading: "Rooms that\n manage themselves",
  highlightLast: 2,
  subhead: "What the Yealink room scheduling range gives you.",
  data: [
    { icon: "CalendarCheck", title: "Book at the door", description: "Touch screens to book ad hoc meetings, check in and extend, on Android 13." },
    { icon: "Lightbulb", title: "Status you can see", description: "Full RGB LED bars show free or busy from down the corridor." },
    {
      icon: "LayoutGrid",
      title: "Your booking platform",
      description: "Microsoft Teams, Zoom, Gingco, GoBright, Flowscape, Space Connect and Appspace on both panels.",
    },
    { icon: "EthernetPort", title: "PoE installation", description: "Panels and the RoomSensor Pro run on one network cable." },
    { icon: "Nfc", title: "NFC and RFID", description: "Both panels read badges for check-in, where the booking app supports it." },
    { icon: "MonitorCog", title: "Central management", description: "Yealink Management Cloud Service for the panels and the RoomSensor." },
  ],
};

// The design's copy for this section was carried over from the headsets page (desks, softphones, busylights); rewritten for room scheduling
export const procedureData = {
  tag: "Deployment procedure",
  heading: "See it working at your doors\n before you buy anything",
  highlightLast: 4,
  subhead: "Procurement starts only after you have seen the demo and agreed the proposal.",
  data: [
    { title: "Floor survey", text: "Rooms, booking platform, network and PoE, and where each panel and sensor would go." },
    { title: "On-site demo", text: "A panel and sensor working with your own booking platform and calendars.", highlight: true },
    { title: "Proposal", text: "Panels and sensors per room type, scope and timeline. Procurement begins only on your approval." },
    { title: "Installation", text: "Mounting, cabling, room accounts, booking app and sensor pairing, then testing." },
    { title: "Handover and support", text: "User walkthrough, documentation and ongoing support." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Yealink room scheduling\n questions answered",
  highlightLast: 2,
  faqData: [
    {
      question: "Which booking platforms do the Yealink panels support?",
      answer: "Both panels support Microsoft Teams, Zoom, Gingco, GoBright, Flowscape, Space Connect and Appspace. The RoomPanel E2 datasheet also lists RingCentral. We confirm your platform before ordering.",
    },
    {
      question: "Do we need sensors?",
      answer: "No, panels work on their own. Sensors add automatic check-in and release, so rooms booked but not used go back on the schedule.",
    },
    {
      question: "What is the difference between RoomSensor and RoomSensor Pro?",
      answer: "The RoomSensor detects occupancy with passive infrared and runs on a battery for up to 4 years. The RoomSensor Pro counts people with Yealink AI and is powered by PoE.",
    },
    {
      question: "How are the panels installed?",
      answer: "On walls, glass or electrical boxes, flat or at 20°, powered by PoE. The RoomPanel Plus E2 also mounts on a mullion.",
    },
    {
      question: "Can we see them working before we buy?",
      answer: "Yes. We bring demo units to your office or show them working at ours, and order only after you approve the proposal.",
    },
    {
      question: "Is GS IT an authorized Yealink partner in Dubai?",
      answer: "Yes. GS IT is a Yealink Gold Video Conferencing Partner for 2026. We supply genuine Yealink products with manufacturer warranty, and support them across the UAE.",
    },
  ],
};

export const ctaData = {
  tag: "Get started",
  heading: "Plan room booking\n for your floor",
  highlightLast: 3,
  image: "/assets/images/yealink/products/yealink-roompanel-plus-e2/overview.webp",
  steps: [
    "Tell us how many rooms you have and which booking platform you use.",
    "We walk the floor and plan panel and sensor positions.",
    "You get a proposal per room type. Nothing is ordered until you agree.",
  ],
  button: { text: "Book demo", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: DEMO_URL },
};

export const footNote =
  "Yealink is a trademark of Yealink Network Technology Co., Ltd. Microsoft Teams, Zoom and other platform names are trademarks of their respective owners.";

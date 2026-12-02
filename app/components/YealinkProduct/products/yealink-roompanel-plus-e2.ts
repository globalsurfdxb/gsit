import type { YealinkProductData } from "../Index";
import { STORE, heroButtons, roomSchedulingCrumbs } from "../shared";

const IMG = "/assets/images/yealink/products/yealink-roompanel-plus-e2";
const DATASHEET = "https://support.yealink.com/document-detail/51e856f79d05413bad45458c87899bd0";

// Generated from yealink-roompanel-plus-e2.html
export const roompanelPlusE2: YealinkProductData = {
  slug: "yealink-roompanel-plus-e2",
  seo: {
    title: "Yealink RoomPanel Plus E2 Room Booking Panel Dubai | 10.1-inch | GS IT",
    description: "A 10.1-inch Android 13 booking panel with full RGB LED bars, NFC/RFID and a built-in gateway for room sensors. For larger rooms, busy corridors and glass wall",
  },
  name: "Yealink RoomPanel Plus E2",
  image: `${IMG}/gallery-1.webp`,
  listing: { disable: false, order: 410, tag: "Room scheduling", text: "10.1-inch room booking panel with a built-in sensor gateway.", platforms: [], rooms: [] },
  phoneListing: { disable: false, order: 20, series: "panel", features: ["poe", "gateway"], tag: "Android 13", text: "10.1-inch booking panel with LED bars, NFC/RFID, mullion mounting and a built-in sensor gateway.", pills: ["10.1-inch", "Gateway"], bestFor: "large rooms and glass walls" },
  heroData: {
    crumbs: [...roomSchedulingCrumbs, { label: "RoomPanel Plus E2" }],
    gallery: [1, 2, 3, 4].map((n) => ({ src: `${IMG}/gallery-${n}.webp`, alt: `Yealink RoomPanel Plus E2, image ${n}` })),
    tag: "Room booking panel",
    heading: "Yealink RoomPanel Plus E2\n 10.1-inch meeting room booking panel",
    highlightLast: 5,
    description: "A 10.1-inch Android 13 booking panel with full RGB LED bars, NFC/RFID and a built-in gateway for room sensors. For larger rooms, busy corridors and glass walls.",
    pills: ["In stock", "Teams and Zoom", "PoE"],
    meta: [{ label: "Brand", value: "Yealink" }, { label: "Model", value: "RoomPanel Plus E2" }, { label: "Warranty", value: "Standard 2-year warranty" }],
    aboutTitle: "About this item",
    about: [
      { label: "Display", text: "10.1-inch 1280 × 800 multi-touch screen, ±90° viewing angle." },
      { label: "Gateway", text: "acts as a stand-alone gateway for RoomSensor." },
      { label: "Mounting", text: "wall, glass or mullion, flat or at 20°." },
      { label: "Power", text: "PoE (802.3af) or DC 12 V." },
    ],
    buttons: heroButtons,
    datasheet: { text: "View the Yealink datasheet", href: DATASHEET },
  },
  featuresData: {
    tag: "Features",
    heading: "Key features of the\n RoomPanel Plus E2",
    highlightLast: 3,
    subhead: "What the RoomPanel Plus E2 does in the room.",
    data: [
      {
        icon: "TabletSmartphone",
        title: "10.1-inch multi-touch screen",
        description: "A larger screen to book rooms or check in and out, with anti-fingerprint coating.",
      },
      { icon: "Lightbulb", title: "Full RGB LED bars", description: "Show room status from all around the panel." },
      {
        icon: "Router",
        title: "Built-in sensor gateway",
        description: "Connects room sensors over Bluetooth and updates the schedule automatically.",
      },
      {
        icon: "SunMedium",
        title: "Ambient light and TOF proximity sensors",
        description: "Adjusts brightness and wakes the screen as people approach.",
      },
      { icon: "Nfc", title: "RFID and NFC reader", description: "Badge-based check-in and attendee tracking, where the booking app supports it." },
      { icon: "Move", title: "Mullion, wall or glass", description: "Mounts flat, at 20° or on a mullion, in portrait or landscape." },
    ],
  },
  storyData: {
    tag: "Overview",
    heading: "Book the room\n from the corridor",
    highlightLast: 3,
    paragraphs: [
      "The RoomPanel Plus E2 is the larger Yealink booking panel. Its 10.1-inch screen is easier to read from a distance, and it acts as a gateway for Yealink room sensors, so the room can be checked in or released automatically based on who is actually there.",
      "GS IT demos it in your own room first, then installs, configures and supports it after go-live.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Yealink RoomPanel Plus E2",
  },
  specsData: {
    tag: "Specifications",
    heading: "RoomPanel Plus E2\n technical specifications",
    highlightLast: 2,
    subhead: "Open a group to see the details.",
    columns: [
      [
        {
          title: "Basic",
          rows: [
            { label: "Operating system", value: "Android 13" },
            { label: "Power", value: "PoE (IEEE 802.3af) or DC 12 V/1.25 A" },
          ],
        },
        {
          title: "Display",
          rows: [
            { label: "Size", value: "10.1-inch LCD" },
            { label: "Resolution", value: "1280 × 800" },
            { label: "Touch", value: "multi-point capacitive, anti-fingerprint coating" },
            { label: "Contrast", value: "1000:1" },
            { label: "Viewing angle", value: "±90°" },
          ],
        },
        { title: "Sensors", rows: [{ value: "Ambient light sensor" }, { value: "TOF proximity sensor" }] },
        {
          title: "Connectivity",
          rows: [
            { label: "Ethernet", value: "1 × Fast Ethernet port, 10/100 Mbps" },
            { label: "802.1X", value: "EAP-MD5, EAP-TLS, EAP-PEAP/MSCHAPv2, EAP-TTLS/EAP-MSCHAPv2" },
            { label: "Wi-Fi", value: "802.11a/b/g/n/ac" },
            { label: "Bluetooth", value: "5.0" },
            { label: "RFID/NFC", value: "13.56 MHz" },
            { label: "USB", value: "1 × USB-A" },
            { label: "Button", value: "1 × reset pinhole" },
          ],
        },
      ],
      [
        {
          title: "Audio",
          rows: [
            { label: "Microphones", value: "2" },
            { label: "Speakers", value: "2" },
          ],
        },
        {
          title: "Mounting",
          rows: [
            { label: "Angle", value: "flat or 20° inclination" },
            { label: "Method", value: "wall, glass or side mount" },
            { label: "Brackets", value: "0°, 20° and mullion mount" },
          ],
        },
        {
          title: "Supported platforms",
          rows: [{ value: "Microsoft Teams, Zoom, Gingco, GoBright, Flowscape, Space Connect, Appspace" }],
        },
        {
          title: "Physical",
          rows: [
            { label: "Display size", value: "247.6 × 166.36 mm" },
            { label: "Weight", value: "0.627 kg" },
            { label: "Operating temperature", value: "0 to 40°C" },
            { label: "Operating humidity", value: "10 to 95%, non-condensing" },
          ],
        },
      ],
    ],
    datasheet: { text: "View the Yealink datasheet", href: DATASHEET },
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "RoomPanel Plus E2\n questions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Which booking platforms does the RoomPanel Plus E2 support?",
        answer: "Microsoft Teams, Zoom, Gingco, GoBright, Flowscape, Space Connect and Appspace, according to the Yealink datasheet. We confirm your platform before ordering.",
      },
      {
        question: "Does the RoomPanel Plus E2 need a separate gateway for sensors?",
        answer: "No. It acts as a stand-alone gateway, connecting to room sensors over Bluetooth and updating the schedule automatically.",
      },
      {
        question: "How is it powered?",
        answer: "By Power over Ethernet (IEEE 802.3af) or a DC 12 V/1.25 A adapter.",
      },
      {
        question: "Can it be mounted on a glass wall or mullion?",
        answer: "Yes. Brackets are available for flat, 20° and mullion mounting on wall, glass or side surfaces.",
      },
      {
        question: "How is it different from the RoomPanel E2?",
        answer: "It has a larger 10.1-inch screen, a ±90° viewing angle, a TOF proximity sensor and a mullion mount, and works as a sensor gateway.",
      },
      {
        question: "Can I see the RoomPanel Plus E2 before buying?",
        answer: "Yes. GS IT is a Yealink Gold Video Conferencing Partner and demos it in your own room. We order only after you approve the proposal.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n other Yealink room scheduling devices",
    highlightLast: 5,
    subhead: "Other Yealink room booking panels and sensors.",
    linkLabel: "View product",
    items: [
      {
        title: "RoomSensor",
        image: "/assets/images/yealink/products/yealink-roomsensor/gallery-1.webp",
        href: `${STORE}/yealink-roomsensor`,
      },
      {
        title: "RoomPanel E2",
        image: "/assets/images/yealink/products/yealink-roompanel-e2/gallery-1.webp",
        href: `${STORE}/yealink-roompanel-e2`,
      },
      {
        title: "RoomSensor Pro",
        image: "/assets/images/yealink/products/yealink-roomsensor-pro/gallery-1.webp",
        href: `${STORE}/yealink-roomsensor-pro`,
      },
    ],
  },
  enquiry: { text: "Share your details and a GS IT specialist will contact you about the RoomPanel Plus E2, availability and an on-site demo." },
};

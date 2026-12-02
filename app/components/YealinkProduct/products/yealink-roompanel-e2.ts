import type { YealinkProductData } from "../Index";
import { STORE, heroButtons, roomSchedulingCrumbs } from "../shared";

const IMG = "/assets/images/yealink/products/yealink-roompanel-e2";
const DATASHEET = "https://support.yealink.com/document-detail/695d160c6a944f3aa62de466cdef4c1f";

// Generated from yealink-roompanel-e2.html
export const roompanelE2: YealinkProductData = {
  slug: "yealink-roompanel-e2",
  seo: {
    title: "Yealink RoomPanel E2 Room Booking Panel Dubai | 8-inch Scheduling Display | GS IT",
    description: "An 8-inch Android 13 panel for outside the meeting room door. Book, check in and release rooms on the touch screen, with full RGB LED bars that show room stat",
  },
  name: "Yealink RoomPanel E2",
  image: `${IMG}/gallery-1.webp`,
  listing: { disable: false, order: 400, tag: "Room scheduling", text: "8-inch room booking panel for outside the meeting room.", platforms: [], rooms: [] },
  phoneListing: { disable: false, order: 10, series: "panel", features: ["poe"], tag: "Android 13", text: "8-inch booking panel with full RGB LED bars, NFC/RFID and Bluetooth for room sensors.", pills: ["8-inch", "PoE"], bestFor: "standard meeting rooms and huddles" },
  heroData: {
    crumbs: [...roomSchedulingCrumbs, { label: "RoomPanel E2" }],
    gallery: [1, 2, 3, 4].map((n) => ({ src: `${IMG}/gallery-${n}.webp`, alt: `Yealink RoomPanel E2, image ${n}` })),
    tag: "Room booking panel",
    heading: "Yealink RoomPanel E2\n 8-inch meeting room booking panel",
    highlightLast: 5,
    description: "An 8-inch Android 13 panel for outside the meeting room door. Book, check in and release rooms on the touch screen, with full RGB LED bars that show room status from down the corridor.",
    pills: ["In stock", "Teams and Zoom", "PoE"],
    meta: [{ label: "Brand", value: "Yealink" }, { label: "Model", value: "RoomPanel E2" }, { label: "Warranty", value: "Standard 2-year warranty" }],
    aboutTitle: "About this item",
    about: [
      { label: "Display", text: "8-inch 1280 × 800 multi-touch screen with anti-fingerprint coating." },
      { label: "Room status", text: "full RGB LED bars visible from all around." },
      { label: "Sensors", text: "connects to RoomSensor over Bluetooth without an extra gateway." },
      { label: "Power", text: "PoE (802.3af) or a 12 V adapter." },
    ],
    buttons: heroButtons,
    datasheet: { text: "View the Yealink datasheet", href: DATASHEET },
  },
  featuresData: {
    tag: "Features",
    heading: "Key features of the\n RoomPanel E2",
    highlightLast: 2,
    subhead: "What the RoomPanel E2 does in the room.",
    data: [
      {
        icon: "TabletSmartphone",
        title: "8-inch multi-touch screen",
        description: "Book a room or check in and out at the door. The anti-fingerprint coating keeps the screen clean.",
      },
      { icon: "Lightbulb", title: "Full RGB LED bars", description: "Show whether the room is free or busy, visible from all around." },
      {
        icon: "SunMedium",
        title: "Ambient light and proximity sensors",
        description: "Adjust brightness automatically and wake the screen when someone approaches.",
      },
      {
        icon: "Bluetooth",
        title: "Works with RoomSensor",
        description: "Bluetooth 5.0 connects room sensors directly, for automatic check-in and release.",
      },
      { icon: "Nfc", title: "RFID and NFC reader", description: "Badge-based check-in and attendee tracking, where the booking app supports it." },
      {
        icon: "EthernetPort",
        title: "PoE or DC power",
        description: "One network cable for power and data, with mounts for walls, glass and electrical boxes.",
      },
    ],
  },
  storyData: {
    tag: "Overview",
    heading: "Room status\n at a glance",
    highlightLast: 3,
    paragraphs: [
      "The RoomPanel E2 sits outside a meeting room and shows its schedule. People book ad hoc meetings or check in at the door, and the LED bars tell everyone down the corridor whether the room is free. It runs Microsoft Teams, Zoom and other booking platforms, and pairs with Yealink RoomSensor for automatic check-in and release.",
      "GS IT demos it in your own room first, then installs, configures and supports it after go-live.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Yealink RoomPanel E2",
  },
  specsData: {
    tag: "Specifications",
    heading: "RoomPanel E2\n technical specifications",
    highlightLast: 2,
    subhead: "Open a group to see the details.",
    columns: [
      [
        { title: "Basic", rows: [{ label: "Operating system", value: "Android 13" }] },
        {
          title: "Display",
          rows: [
            { label: "Size", value: "8-inch LCD, 16:10" },
            { label: "Resolution", value: "1280 × 800" },
            { label: "Contrast", value: "1000:1" },
            { label: "Viewing angle", value: "±80° horizontal and vertical" },
            { label: "Touch", value: "multi-point capacitive, anti-fingerprint coating" },
            { label: "Brightness", value: "320 nits (typical)" },
            { label: "Sensors", value: "proximity, ambient light" },
          ],
        },
        {
          title: "Connectivity",
          rows: [
            { label: "Ethernet", value: "1 × Fast Ethernet port, 10/100 Mbps" },
            { label: "802.1X", value: "EAP-MD5, EAP-TLS, EAP-PEAP/MSCHAPv2, EAP-TTLS/EAP-MSCHAPv2" },
            { label: "Wi-Fi", value: "802.11a/b/g/n/ac" },
            { label: "Bluetooth", value: "5.0" },
            { label: "RFID/NFC", value: "13.56 MHz" },
            { label: "USB", value: "1 × USB-C" },
            { label: "Button", value: "1 × reset pinhole" },
          ],
        },
        {
          title: "Audio",
          rows: [
            { label: "Microphones", value: "2 × array microphones" },
            { label: "Speakers", value: "2" },
          ],
        },
      ],
      [
        {
          title: "Power",
          rows: [
            { label: "Power over Ethernet", value: "IEEE 802.3af" },
            { label: "Power adapter", value: "12 V" },
          ],
        },
        {
          title: "Mounting options",
          rows: [
            { value: "Surface mount for 2-gang US electrical box" },
            { value: "20° tilt mount kit for wall or glass" },
            { value: "Flush mount kit for wall or glass" },
            { value: "Mount kit for glass" },
          ],
        },
        {
          title: "Supported platforms",
          rows: [{ value: "Microsoft Teams, Zoom, RingCentral, Gingco, GoBright, Flowscape, Space Connect, Appspace" }],
        },
        {
          title: "Physical",
          rows: [
            { label: "Display size", value: "209 × 146 mm" },
            { label: "Weight", value: "0.53 kg" },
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
    heading: "RoomPanel E2\n questions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Which booking platforms does the RoomPanel E2 support?",
        answer: "Microsoft Teams, Zoom, RingCentral, Gingco, GoBright, Flowscape, Space Connect and Appspace, according to the Yealink datasheet. We confirm your platform before ordering.",
      },
      {
        question: "How is the RoomPanel E2 powered?",
        answer: "By Power over Ethernet (IEEE 802.3af) or a 12 V power adapter.",
      },
      {
        question: "Can the RoomPanel E2 release rooms automatically?",
        answer: "Yes, with a Yealink RoomSensor. The panel connects to the sensor over Bluetooth 5.0 without an extra gateway, and the booking app can check in or release the room. Exact behaviour depends on the app.",
      },
      {
        question: "How is it mounted?",
        answer: "On a 2-gang US electrical box, flush or at 20° on a wall or glass, or with a glass mount kit.",
      },
      {
        question: "How is the RoomPanel E2 different from the RoomPanel Plus E2?",
        answer: "The Plus E2 has a larger 10.1-inch screen, a ±90° viewing angle, a mullion mount option and can act as a stand-alone gateway for room sensors.",
      },
      {
        question: "Can I see the RoomPanel E2 before buying?",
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
        title: "RoomPanel Plus E2",
        image: "/assets/images/yealink/products/yealink-roompanel-plus-e2/gallery-1.webp",
        href: `${STORE}/yealink-roompanel-plus-e2`,
      },
      {
        title: "RoomSensor",
        image: "/assets/images/yealink/products/yealink-roomsensor/gallery-1.webp",
        href: `${STORE}/yealink-roomsensor`,
      },
      {
        title: "RoomSensor Pro",
        image: "/assets/images/yealink/products/yealink-roomsensor-pro/gallery-1.webp",
        href: `${STORE}/yealink-roomsensor-pro`,
      },
    ],
  },
  enquiry: { text: "Share your details and a GS IT specialist will contact you about the RoomPanel E2, availability and an on-site demo." },
};

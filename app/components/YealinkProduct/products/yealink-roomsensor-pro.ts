import type { YealinkProductData } from "../Index";
import { STORE, heroButtons, roomSchedulingCrumbs } from "../shared";

const IMG = "/assets/images/yealink/products/yealink-roomsensor-pro";
const DATASHEET = "https://support.yealink.com/document-detail/e86903fe14cc46879b7ac54ee9f881ad";

// Generated from yealink-roomsensor-pro.html
export const roomsensorPro: YealinkProductData = {
  slug: "yealink-roomsensor-pro",
  seo: {
    title: "Yealink RoomSensor Pro People Counting Sensor Dubai | GS IT",
    description: "A ceiling sensor that counts people with Yealink AI and measures temperature, humidity and light, for automatic reservation, release and room analytics.",
  },
  name: "Yealink RoomSensor Pro",
  image: `${IMG}/gallery-1.webp`,
  listing: { disable: false, order: 430, tag: "Room scheduling", text: "AI people counting sensor for room automation and analytics.", platforms: [], rooms: [] },
  phoneListing: { disable: false, order: 40, series: "sensor", features: ["poe"], tag: "PoE", text: "Ceiling sensor with AI people counting and environmental detection.", pills: ["People counting", "PoE"], bestFor: "occupancy data and room analytics" },
  heroData: {
    crumbs: [...roomSchedulingCrumbs, { label: "RoomSensor Pro" }],
    gallery: [1, 2, 3, 4].map((n) => ({ src: `${IMG}/gallery-${n}.webp`, alt: `Yealink RoomSensor Pro, image ${n}` })),
    tag: "People counting sensor",
    heading: "Yealink RoomSensor Pro\n AI people counting sensor",
    highlightLast: 4,
    description: "A ceiling sensor that counts people with Yealink AI and measures temperature, humidity and light, for automatic reservation, release and room analytics.",
    pills: ["In stock", "People counting", "PoE"],
    meta: [{ label: "Brand", value: "Yealink" }, { label: "Model", value: "RoomSensor Pro" }, { label: "Warranty", value: "Standard 2-year warranty" }],
    aboutTitle: "About this item",
    about: [
      { label: "People counting", text: "4 m radius at 3 m height." },
      { label: "Environment", text: "temperature, humidity and illuminance." },
      { label: "Custom zones", text: "draw detection areas to avoid false alarms." },
      { label: "Power", text: "PoE (802.3af) or DC 5 V." },
    ],
    buttons: heroButtons,
    datasheet: { text: "View the Yealink datasheet", href: DATASHEET },
  },
  featuresData: {
    tag: "Features",
    heading: "Key features of the\n RoomSensor Pro",
    highlightLast: 2,
    subhead: "What the RoomSensor Pro does in the room.",
    data: [
      { icon: "Users", title: "AI people counting", description: "Yealink AI identifies people and counts them, not just motion." },
      {
        icon: "SquareDashed",
        title: "Custom detection areas",
        description: "Draw the zones to monitor, for high accuracy without false alarms or missed detections.",
      },
      { icon: "Thermometer", title: "Temperature, humidity and light", description: "Environmental data for comfort and building automation." },
      {
        icon: "CalendarCheck",
        title: "Automatic reservation and release",
        description: "Reports to Yealink gateway devices over Bluetooth for room automation.",
      },
      { icon: "EthernetPort", title: "PoE powered", description: "One Ethernet cable for power and data, or a DC 5 V adapter." },
      { icon: "Wrench", title: "Detachable base", description: "Base and body separate for easy installation and maintenance." },
    ],
  },
  storyData: {
    tag: "Overview",
    heading: "How many people\n are really in the room",
    highlightLast: 5,
    paragraphs: [
      "The RoomSensor Pro counts the people in a room rather than just detecting movement. That gives facilities teams real occupancy data, and lets booking systems release rooms that are empty or flag rooms that are too small for the people using them.",
      "GS IT demos it in your own room first, then installs, configures and supports it after go-live.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Yealink RoomSensor Pro",
  },
  specsData: {
    tag: "Specifications",
    heading: "RoomSensor Pro\n technical specifications",
    highlightLast: 2,
    subhead: "Open a group to see the details.",
    columns: [
      [
        { title: "Detection", rows: [{ value: "People counting, temperature, humidity, illuminance" }] },
        {
          title: "People counting",
          rows: [
            { label: "Detection range", value: "4 m radius circular area at 3 m installation height" },
            { label: "Detection distance", value: "up to 5 m" },
          ],
        },
        {
          title: "Environment",
          rows: [
            { label: "Temperature", value: "0 to 40°C, resolution 0.1°C, accuracy -2 to +3°C" },
            { label: "Humidity", value: "10 to 95% RH, resolution 0.5% RH, accuracy ±10%" },
            { label: "Illuminance", value: "five ranges from 0 to above 20,000 lux, accuracy ±10%" },
          ],
        },
      ],
      [
        {
          title: "Connectivity",
          rows: [
            { label: "Power", value: "PoE (IEEE 802.3af) or DC 5 V/1.2 A" },
            { label: "Ethernet", value: "1 × 10/100 Mbps" },
            { label: "Bluetooth", value: "5.2" },
            { label: "USB", value: "1 × USB-A" },
            { label: "LEDs", value: "USB, system" },
            { label: "Button", value: "reset" },
          ],
        },
        {
          title: "Installation",
          rows: [
            { label: "Method", value: "ceiling" },
            { label: "Height", value: "up to 3 m; 2.7 to 3 m recommended" },
          ],
        },
        {
          title: "Physical",
          rows: [
            { label: "Size", value: "98 × 98 × 30.5 mm" },
            { label: "Weight", value: "187.5 g" },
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
    heading: "RoomSensor Pro\n questions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "How is the RoomSensor Pro different from the RoomSensor?",
        answer: "The RoomSensor Pro counts people with Yealink AI and is powered by PoE. The RoomSensor detects occupancy with passive infrared and runs on a battery.",
      },
      {
        question: "How large an area does it cover?",
        answer: "A 4 m radius circle when installed at 3 m, with a detection distance of up to 5 m.",
      },
      {
        question: "How is it installed?",
        answer: "On the ceiling, ideally between 2.7 m and 3 m high. The base and body detach for easy installation.",
      },
      {
        question: "How is it powered?",
        answer: "By Power over Ethernet (IEEE 802.3af) or a DC 5 V/1.2 A adapter.",
      },
      {
        question: "What can it automate?",
        answer: "It reports to Yealink gateway devices over Bluetooth, supporting automatic reservation, automatic release and IoT device coordination.",
      },
      {
        question: "Can I see the RoomSensor Pro before buying?",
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
        title: "RoomPanel Plus E2",
        image: "/assets/images/yealink/products/yealink-roompanel-plus-e2/gallery-1.webp",
        href: `${STORE}/yealink-roompanel-plus-e2`,
      },
      {
        title: "RoomPanel E2",
        image: "/assets/images/yealink/products/yealink-roompanel-e2/gallery-1.webp",
        href: `${STORE}/yealink-roompanel-e2`,
      },
    ],
  },
  enquiry: { text: "Share your details and a GS IT specialist will contact you about the RoomSensor Pro, availability and an on-site demo." },
};
